#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""数学乐学习进度同步 API。

只用 Python 标准库（http.server + sqlite3），不引第三方依赖：
  python3 server/progress-api.py                    # 默认 127.0.0.1:8791
  MC_DB=/srv/chesterlee/math-data/math.db MC_PORT=8791 python3 server/progress-api.py

鉴权：前端把账户中心的 ps_token 放在 Authorization: Bearer <token>，
本服务调用 account-center 的 action=me 换 uid，按 token 哈希缓存 60 秒。
本地联调可设 MC_DEV_UID=test，并用 Authorization: Bearer dev。

接口：
  GET    /api/health          健康检查
  GET    /api/reading         取当前账户的全部学习进度
  POST   /api/reading/sync    上传并合并（{ "docs": [...] }），返回合并后的记录
  DELETE /api/reading         清除当前账户的全部学习进度
只存进度与学习时间点，不存正文，不存昵称 / 邮箱等账户资料。
"""

import hashlib
import json
import os
import re
import sqlite3
import threading
import time
import urllib.error
import urllib.request
from contextlib import closing
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.environ.get("MC_DB") or os.path.join(ROOT, "data", "math.db")
HOST = os.environ.get("MC_HOST") or "127.0.0.1"
PORT = int(os.environ.get("MC_PORT") or "8791")
ACCOUNT_BASE = (os.environ.get("MC_ACCOUNT_BASE") or "https://account.chesterlee.cn").rstrip("/")
DEV_UID = os.environ.get("MC_DEV_UID") or ""
TOKEN_TTL = 60
MAX_BODY = 256 * 1024
MAX_DOCS_PER_REQ = 200
MAX_DOCS_PER_USER = 500
MAX_SESSIONS_KEEP = 200

SLUG_RE = re.compile(r"^[a-z0-9][a-z0-9-]{0,79}$")
SID_RE = re.compile(r"[^A-Za-z0-9._-]")
HREF_RE = re.compile(r"^/[A-Za-z0-9/_.-]{0,199}$")

TOKEN_LOCK = threading.Lock()
TOKEN_CACHE = {}
RL_LOCK = threading.Lock()
RL_HITS = {}


class ApiError(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status
        self.message = message


class AuthError(ApiError):
    def __init__(self, status, message):
        super().__init__(status, message)


def now_iso():
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def db():
    conn = sqlite3.connect(DB_PATH, timeout=10)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL")
    return conn


SCHEMA = """
CREATE TABLE IF NOT EXISTS reading_docs (
  uid TEXT NOT NULL,
  doc_key TEXT NOT NULL,
  slug TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL DEFAULT '',
  section TEXT NOT NULL DEFAULT '',
  href TEXT NOT NULL DEFAULT '',
  percent REAL NOT NULL DEFAULT 0,
  finished INTEGER NOT NULL DEFAULT 0,
  manual INTEGER NOT NULL DEFAULT 0,
  manual_at INTEGER NOT NULL DEFAULT 0,
  first_at INTEGER NOT NULL DEFAULT 0,
  last_at INTEGER NOT NULL DEFAULT 0,
  total_sec INTEGER NOT NULL DEFAULT 0,
  mins INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (uid, doc_key)
);
CREATE TABLE IF NOT EXISTS reading_sessions (
  uid TEXT NOT NULL,
  sid TEXT NOT NULL,
  doc_key TEXT NOT NULL,
  started_at INTEGER NOT NULL DEFAULT 0,
  ended_at INTEGER NOT NULL DEFAULT 0,
  seconds INTEGER NOT NULL DEFAULT 0,
  p_start REAL NOT NULL DEFAULT 0,
  p_end REAL NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  PRIMARY KEY (uid, sid)
);
CREATE INDEX IF NOT EXISTS idx_msess_uid_doc ON reading_sessions(uid, doc_key, started_at);
"""


def init_db():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    with closing(db()) as conn, conn:
        conn.executescript(SCHEMA)


def token_hash(token):
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


def account_me(token):
    payload = json.dumps({"action": "me"}, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        ACCOUNT_BASE + "/accountCenter",
        data=payload,
        method="POST",
        headers={"Content-Type": "application/json", "Authorization": "Bearer " + token},
    )
    try:
        with urllib.request.urlopen(req, timeout=5) as res:
            body = json.loads(res.read().decode("utf-8", "replace"))
    except urllib.error.HTTPError as e:
        raise AuthError(401, "账户凭证已失效（HTTP %d）" % e.code)
    except (urllib.error.URLError, TimeoutError, ValueError):
        raise AuthError(503, "账户服务暂时不可用")
    data = (body or {}).get("data") or {}
    uid = str(data.get("uid") or "")
    if not (body or {}).get("ok") or not uid:
        raise AuthError(401, "请先登录")
    return {"uid": uid}


def verify_token(token):
    if DEV_UID and token == "dev":
        return {"uid": DEV_UID}
    if not token:
        raise AuthError(401, "请先登录")
    key = token_hash(token)
    now = time.time()
    with TOKEN_LOCK:
        hit = TOKEN_CACHE.get(key)
        if hit and hit[0] > now:
            return hit[1]
    user = account_me(token)
    with TOKEN_LOCK:
        TOKEN_CACHE[key] = (now + TOKEN_TTL, user)
    return user


def rate_limit(key, limit, window):
    now = time.time()
    with RL_LOCK:
        if len(RL_HITS) > 5000:
            for k in [k for k, v in RL_HITS.items() if not v or v[-1] < now - 3600]:
                RL_HITS.pop(k, None)
        hits = [t for t in RL_HITS.get(key, []) if t > now - window]
        if len(hits) >= limit:
            raise ApiError(429, "操作太频繁，请稍后再试")
        hits.append(now)
        RL_HITS[key] = hits


def clamp01(v):
    try:
        f = float(v)
    except (TypeError, ValueError):
        return 0.0
    if f != f:
        return 0.0
    return max(0.0, min(1.0, f))


def ms_int(v, default=0):
    try:
        n = int(v)
    except (TypeError, ValueError):
        return default
    if n < 0 or n > 4102444800000:
        return default
    return n


def clean_str(v, limit):
    s = str(v or "").replace("\x00", "").strip()
    return s[:limit]


def validate_doc(raw):
    if not isinstance(raw, dict):
        raise ApiError(400, "学习记录格式不对")
    slug = clean_str(raw.get("slug"), 80)
    if not SLUG_RE.match(slug):
        raise ApiError(400, "学习记录 slug 不合法")
    doc_key = "topic-" + slug
    if raw.get("id") and str(raw.get("id")) != doc_key:
        raise ApiError(400, "学习记录 id 与 slug 不一致")

    try:
        manual = int(raw.get("manual") or 0)
    except (TypeError, ValueError):
        manual = 0
    if manual not in (-1, 0, 1):
        manual = 0

    href = clean_str(raw.get("href"), 199)
    if href and not HREF_RE.match(href):
        href = ""

    sessions, seen = [], set()
    raw_sessions = raw.get("sessions")
    if isinstance(raw_sessions, list):
        for s in raw_sessions[-400:]:
            if not isinstance(s, dict):
                continue
            sid = SID_RE.sub("", str(s.get("id") or ""))[:64]
            if not sid or sid in seen:
                continue
            st, en = ms_int(s.get("s")), ms_int(s.get("e"))
            if not st or not en or en < st:
                continue
            wall = (en - st) // 1000
            sec = int(max(0, min(float(s.get("sec") or 0), wall, 7200)))
            seen.add(sid)
            sessions.append({
                "id": sid,
                "s": st,
                "e": en,
                "sec": sec,
                "p0": round(clamp01(s.get("p0")), 4),
                "p1": round(clamp01(s.get("p1")), 4),
            })

    return {
        "id": doc_key,
        "slug": slug,
        "title": clean_str(raw.get("title"), 120),
        "section": clean_str(raw.get("section"), 60),
        "href": href,
        "percent": round(clamp01(raw.get("percent")), 4),
        "finished": 1 if raw.get("finished") else 0,
        "manual": manual,
        "manualAt": ms_int(raw.get("manualAt")),
        "firstAt": ms_int(raw.get("firstAt")),
        "lastAt": ms_int(raw.get("lastAt")),
        "totalSec": int(max(0, min(float(raw.get("totalSec") or 0), 86400000))),
        "mins": int(max(0, min(float(raw.get("mins") or 0), 600))),
        "sessions": sessions[-MAX_SESSIONS_KEEP:],
    }


def doc_row(conn, uid, key, sessions=None):
    row = conn.execute(
        "SELECT * FROM reading_docs WHERE uid=? AND doc_key=?", (uid, key)
    ).fetchone()
    if not row:
        return None
    if sessions is None:
        sessions = conn.execute(
            "SELECT * FROM reading_sessions WHERE uid=? AND doc_key=? "
            "ORDER BY started_at DESC, sid DESC LIMIT ?",
            (uid, key, MAX_SESSIONS_KEEP),
        ).fetchall()
        sessions = list(reversed(sessions))
    return {
        "id": row["doc_key"],
        "slug": row["slug"],
        "title": row["title"],
        "section": row["section"],
        "href": row["href"],
        "percent": row["percent"] or 0,
        "finished": bool(row["finished"]),
        "manual": row["manual"] or 0,
        "manualAt": row["manual_at"] or 0,
        "firstAt": row["first_at"] or 0,
        "lastAt": row["last_at"] or 0,
        "totalSec": row["total_sec"] or 0,
        "mins": row["mins"] or 0,
        "sessions": [
            {
                "id": s["sid"],
                "s": s["started_at"],
                "e": s["ended_at"],
                "sec": s["seconds"],
                "p0": s["p_start"],
                "p1": s["p_end"],
            }
            for s in sessions
        ],
    }


def apply_doc(conn, uid, doc):
    ts = now_iso()
    for s in doc["sessions"]:
        wall = max(0, (s["e"] - s["s"]) // 1000)
        conn.execute(
            "INSERT OR IGNORE INTO reading_sessions"
            "(uid, sid, doc_key, started_at, ended_at, seconds, p_start, p_end, created_at) "
            "VALUES(?,?,?,?,?,?,?,?,?)",
            (uid, s["id"], doc["id"], s["s"], s["e"], min(s["sec"], wall), s["p0"], s["p1"], ts),
        )

    row = conn.execute(
        "SELECT * FROM reading_docs WHERE uid=? AND doc_key=?", (uid, doc["id"])
    ).fetchone()
    if not row:
        conn.execute(
            "INSERT INTO reading_docs"
            "(uid, doc_key, slug, title, section, href, percent, finished, manual, manual_at, "
            " first_at, last_at, total_sec, mins, updated_at) "
            "VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
            (uid, doc["id"], doc["slug"], doc["title"], doc["section"], doc["href"],
             doc["percent"], doc["finished"], doc["manual"], doc["manualAt"],
             doc["firstAt"], doc["lastAt"], doc["totalSec"], doc["mins"], ts),
        )
    else:
        first_at = row["first_at"] or 0
        if doc["firstAt"] and (not first_at or doc["firstAt"] < first_at):
            first_at = doc["firstAt"]
        last_at = max(row["last_at"] or 0, doc["lastAt"])
        percent = max(row["percent"] or 0, doc["percent"])
        title = doc["title"] or row["title"] or ""
        section = doc["section"] or row["section"] or ""
        href = doc["href"] or row["href"] or ""
        mins = max(row["mins"] or 0, doc["mins"])

        manual = row["manual"] or 0
        manual_at = row["manual_at"] or 0
        finished = row["finished"] or 0
        if doc["manualAt"] > manual_at:
            manual_at = doc["manualAt"]
            manual = doc["manual"]
            finished = 1 if manual > 0 else (0 if manual < 0 else (1 if doc["finished"] else 0))
        elif not manual and not doc["manual"] and doc["finished"]:
            finished = 1

        conn.execute(
            "UPDATE reading_docs SET title=?, section=?, href=?, percent=?, finished=?, "
            "manual=?, manual_at=?, first_at=?, last_at=?, mins=?, updated_at=? "
            "WHERE uid=? AND doc_key=?",
            (title, section, href, percent, finished, manual, manual_at, first_at, last_at,
             mins, ts, uid, doc["id"]),
        )

    total = conn.execute(
        "SELECT COALESCE(SUM(seconds),0) AS sec FROM reading_sessions WHERE uid=? AND doc_key=?",
        (uid, doc["id"]),
    ).fetchone()["sec"]
    row = conn.execute(
        "SELECT total_sec FROM reading_docs WHERE uid=? AND doc_key=?", (uid, doc["id"])
    ).fetchone()
    total_sec = max(total, row["total_sec"] or 0)
    if doc["totalSec"] > total_sec and not doc["sessions"]:
        total_sec = doc["totalSec"]
    conn.execute(
        "UPDATE reading_docs SET total_sec=? WHERE uid=? AND doc_key=?",
        (total_sec, uid, doc["id"]),
    )

    conn.execute(
        "DELETE FROM reading_sessions WHERE uid=? AND sid IN ("
        " SELECT sid FROM reading_sessions WHERE uid=? AND doc_key=?"
        " ORDER BY started_at DESC, sid DESC LIMIT -1 OFFSET ?)",
        (uid, uid, doc["id"], MAX_SESSIONS_KEEP),
    )
    return doc_row(conn, uid, doc["id"])


class Handler(BaseHTTPRequestHandler):
    server_version = "math-progress/1.0"

    def log_message(self, fmt, *args):
        line = "%s %s" % (datetime.now().strftime("%Y-%m-%d %H:%M:%S"), fmt % args)
        try:
            with open(os.environ.get("MC_LOG") or "/var/log/math-progress.log", "a") as f:
                f.write(line + "\n")
        except OSError:
            pass

    def _json(self, status, payload):
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def _auth(self):
        h = self.headers.get("Authorization") or ""
        if not h.startswith("Bearer "):
            raise AuthError(401, "请先登录")
        return verify_token(h[7:].strip())

    def _read_json(self):
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            length = 0
        if length <= 0:
            raise ApiError(400, "请求内容为空")
        if length > MAX_BODY:
            raise ApiError(413, "请求内容太大")
        raw = self.rfile.read(length)
        try:
            body = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, ValueError):
            raise ApiError(400, "请求格式不对")
        if not isinstance(body, dict):
            raise ApiError(400, "请求格式不对")
        return body

    def _handle(self, method):
        parsed = urlparse(self.path)
        path = parsed.path
        if method == "OPTIONS":
            self.send_response(204)
            self.send_header("Allow", "GET, POST, DELETE, OPTIONS")
            self.end_headers()
            return
        if path == "/api/health" and method == "GET":
            return self._json(200, {"ok": True})
        if path == "/api/reading" and method == "GET":
            user = self._auth()
            with closing(db()) as conn, conn:
                rows = conn.execute(
                    "SELECT doc_key FROM reading_docs WHERE uid=? ORDER BY last_at DESC LIMIT ?",
                    (user["uid"], MAX_DOCS_PER_USER),
                ).fetchall()
                docs = [doc_row(conn, user["uid"], r["doc_key"]) for r in rows]
            return self._json(200, {"ok": True, "docs": [d for d in docs if d]})
        if path == "/api/reading/sync" and method == "POST":
            user = self._auth()
            body = self._read_json()
            docs = body.get("docs")
            if not isinstance(docs, list) or not docs:
                raise ApiError(400, "没有要同步的学习记录")
            if len(docs) > MAX_DOCS_PER_REQ:
                raise ApiError(400, "一次最多同步 %d 篇" % MAX_DOCS_PER_REQ)
            rate_limit("sync:" + user["uid"], 180, 600)
            parsed_docs = [validate_doc(x) for x in docs]
            out = []
            with closing(db()) as conn, conn:
                count = conn.execute(
                    "SELECT COUNT(*) AS n FROM reading_docs WHERE uid=?", (user["uid"],)
                ).fetchone()["n"]
                for doc in parsed_docs:
                    exists = conn.execute(
                        "SELECT 1 FROM reading_docs WHERE uid=? AND doc_key=?",
                        (user["uid"], doc["id"]),
                    ).fetchone()
                    if not exists and count >= MAX_DOCS_PER_USER:
                        continue
                    merged = apply_doc(conn, user["uid"], doc)
                    if merged:
                        out.append(merged)
                    if not exists:
                        count += 1
            return self._json(200, {"ok": True, "docs": out})
        if path == "/api/reading" and method == "DELETE":
            user = self._auth()
            with closing(db()) as conn, conn:
                conn.execute("DELETE FROM reading_sessions WHERE uid=?", (user["uid"],))
                conn.execute("DELETE FROM reading_docs WHERE uid=?", (user["uid"],))
            return self._json(200, {"ok": True})
        raise ApiError(404, "接口不存在")

    def _run(self, method):
        try:
            self._handle(method)
        except ApiError as e:
            self._json(e.status, {"ok": False, "error": e.message})
        except BrokenPipeError:
            pass
        except Exception:
            try:
                self._json(500, {"ok": False, "error": "服务器暂时出错了"})
            except Exception:
                pass

    def do_GET(self):
        self._run("GET")

    def do_POST(self):
        self._run("POST")

    def do_DELETE(self):
        self._run("DELETE")

    def do_OPTIONS(self):
        self._run("OPTIONS")


def main():
    init_db()
    srv = ThreadingHTTPServer((HOST, PORT), Handler)
    srv.daemon_threads = True
    print("math-progress api on %s:%s db=%s" % (HOST, PORT, DB_PATH), flush=True)
    srv.serve_forever()


if __name__ == "__main__":
    main()
