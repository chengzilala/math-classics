// 跨设备同步：登录统一账户后，把学习进度（mc:reading:v2）同步到服务端 /api/reading*。
// 默认本机优先：未登录或关闭自动同步时完全不发请求；登录后拉取并合并，写新进度时防抖推送。
// 合并规则与服务端 server/progress-api.py 一致：进度取最大、manualAt 决定学完/取消、会话按 id 去重。
import {
  loadReadingStore,
  readDirty,
  removeDirty,
  saveReadingStore,
  type ReadingDoc,
  type ReadingSession,
} from './progress';

const TOKEN_KEY = 'ps_token';
const SYNC_OFF_KEY = 'mc:sync:off';
const PULL_AT_KEY = 'mc:sync:last-pull';
const PUSH_DELAY = 12000;
const PULL_MIN_GAP = 60000;
const BATCH = 20;
const MAX_SESSIONS = 200;

export type SyncState = 'idle' | 'syncing' | 'ok' | 'error' | 'off' | 'out';

export interface SyncStatus {
  state: SyncState;
  text: string;
  at: number;
}

let status: SyncStatus = { state: 'idle', text: '', at: 0 };
const listeners = new Set<(s: SyncStatus) => void>();

export function getSyncStatus(): SyncStatus {
  return status;
}

export function onSyncStatus(cb: (s: SyncStatus) => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function setStatus(state: SyncState, text: string): void {
  status = { state, text, at: Date.now() };
  listeners.forEach((cb) => {
    try {
      cb(status);
    } catch {
      // 单个回调出错不影响同步
    }
  });
  try {
    window.dispatchEvent(new CustomEvent('mc-sync-status', { detail: status }));
  } catch {
    // 非浏览器环境忽略
  }
}

function timeLabel(ts = Date.now()): string {
  const d = new Date(ts);
  const pad = (n: number): string => String(n).padStart(2, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function getToken(): string {
  try {
    return localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function isLoggedIn(): boolean {
  return !!getToken();
}

export function syncEnabled(): boolean {
  try {
    return localStorage.getItem(SYNC_OFF_KEY) !== '1';
  } catch {
    return true;
  }
}

export function setSyncEnabled(on: boolean): void {
  try {
    if (on) localStorage.removeItem(SYNC_OFF_KEY);
    else localStorage.setItem(SYNC_OFF_KEY, '1');
  } catch {
    // 隐私模式下忽略
  }
  if (on) {
    syncAll().catch(() => {});
  } else {
    setStatus('off', '自动同步已关闭');
  }
}

function apiBase(): string {
  if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && location.port !== '8791') {
    return 'http://127.0.0.1:8791';
  }
  return '';
}

class SyncError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function api(path: string, method = 'GET', body?: unknown): Promise<Record<string, unknown>> {
  const token = getToken();
  if (!token) throw new SyncError('请先登录', 401);
  const res = await fetch(apiBase() + path, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok || data.ok === false) {
    throw new SyncError(String(data.error || `HTTP ${res.status}`), res.status);
  }
  return data;
}

function payload(doc: ReadingDoc): Record<string, unknown> {
  return {
    id: doc.id,
    slug: doc.slug,
    title: doc.title || '',
    section: doc.section || '',
    href: doc.href || '',
    percent: doc.percent || 0,
    finished: !!doc.finished,
    manual: doc.manual || 0,
    manualAt: doc.manualAt || 0,
    firstAt: doc.firstAt || 0,
    lastAt: doc.lastAt || 0,
    totalSec: doc.totalSec || 0,
    mins: doc.mins || 0,
    sessions: (doc.sessions || [])
      .filter((s) => !s.up)
      .map((s) => ({ id: s.id, s: s.s, e: s.e, sec: s.sec, p0: s.p0, p1: s.p1 })),
  };
}

function blankDocFrom(sd: Record<string, unknown>): ReadingDoc {
  const id = String(sd.id || '');
  return {
    id,
    slug: String(sd.slug || id.replace(/^topic-/, '')),
    title: String(sd.title || ''),
    section: String(sd.section || ''),
    href: String(sd.href || ''),
    percent: 0,
    finished: false,
    manual: 0,
    manualAt: 0,
    firstAt: 0,
    lastAt: 0,
    totalSec: 0,
    mins: 0,
    sessions: [],
  };
}

// 把服务端记录合进本机记录（只增不减：进度取最大、会话按 id 去重、manualAt 新者说了算）
function mergeServerDoc(local: ReadingDoc, raw: Record<string, unknown>): void {
  const seen = new Set((local.sessions || []).map((s) => s.id));
  for (const item of (raw.sessions || []) as Partial<ReadingSession>[]) {
    if (!item || !item.id || seen.has(String(item.id))) continue;
    seen.add(String(item.id));
    local.sessions.push({
      id: String(item.id),
      s: Number(item.s) || 0,
      e: Number(item.e) || 0,
      sec: Number(item.sec) || 0,
      p0: Number(item.p0) || 0,
      p1: Number(item.p1) || 0,
      up: 1,
    });
  }
  local.sessions.sort((a, b) => a.s - b.s);
  if (local.sessions.length > MAX_SESSIONS) local.sessions = local.sessions.slice(-MAX_SESSIONS);

  local.percent = Math.max(local.percent || 0, Number(raw.percent) || 0);
  const sdFirst = Number(raw.firstAt) || 0;
  local.firstAt = local.firstAt ? (sdFirst ? Math.min(local.firstAt, sdFirst) : local.firstAt) : sdFirst;
  local.lastAt = Math.max(local.lastAt || 0, Number(raw.lastAt) || 0);

  const sdManualAt = Number(raw.manualAt) || 0;
  const sdManual = Number(raw.manual) || 0;
  if (local.manual && sdManualAt <= (local.manualAt || 0)) {
    local.finished = local.manual > 0;
  } else if (sdManualAt > (local.manualAt || 0) && sdManual) {
    local.manualAt = sdManualAt;
    local.manual = sdManual;
    local.finished = sdManual > 0;
  } else if (!local.manual && !sdManual && raw.finished) {
    local.finished = true;
  }

  if (!local.title && raw.title) local.title = String(raw.title);
  if (!local.section && raw.section) local.section = String(raw.section);
  if (!local.href && raw.href) local.href = String(raw.href);
  local.mins = Math.max(local.mins || 0, Number(raw.mins) || 0);
  local.totalSec = Math.max(local.totalSec || 0, Number(raw.totalSec) || 0);
}

function reportError(err: unknown): void {
  const e = err as SyncError;
  if (e && (e.status === 401 || e.status === 403)) {
    setStatus('out', '登录已失效，请重新登录后再同步');
  } else if (e && e.status === 429) {
    setStatus('error', '同步太频繁了，稍后会自动重试');
  } else {
    setStatus('error', '同步失败，点「立即同步」重试');
  }
}

function savePullTime(): void {
  try {
    localStorage.setItem(PULL_AT_KEY, String(Date.now()));
  } catch {
    // 忽略
  }
}

// 推送一批记录，成功后合并服务端返回并把已推送的会话标为已同步
async function pushDocs(docs: ReadingDoc[]): Promise<void> {
  const marks = readDirty();
  const res = await api('/api/reading/sync', 'POST', { docs: docs.map(payload) });
  const byId = new Map<string, Record<string, unknown>>();
  for (const raw of (res.docs || []) as Record<string, unknown>[]) {
    if (raw && raw.id) byId.set(String(raw.id), raw);
  }
  const latest = loadReadingStore();
  for (const sent of docs) {
    const local = latest.docs[sent.id];
    if (!local) continue;
    const sentIds = new Set(
      (sent.sessions || []).filter((s) => !s.up).map((s) => s.id),
    );
    for (const s of local.sessions || []) {
      if (sentIds.has(s.id)) s.up = 1;
    }
    const raw = byId.get(sent.id);
    if (raw) mergeServerDoc(local, raw);
    if (raw && readDirty()[sent.id] === marks[sent.id]) removeDirty(sent.id);
  }
  saveReadingStore(latest);
}

export async function pushDoc(id: string): Promise<boolean> {
  if (!getToken() || !syncEnabled()) return false;
  const store = loadReadingStore();
  const doc = store.docs[id];
  if (!doc) {
    removeDirty(id);
    return true;
  }
  try {
    await pushDocs([doc]);
    savePullTime();
    setStatus('ok', `已同步 · ${timeLabel()}`);
    return true;
  } catch (err) {
    reportError(err);
    return false;
  }
}

export async function syncAll(): Promise<boolean> {
  if (!getToken()) {
    setStatus('out', '未登录');
    return false;
  }
  if (!syncEnabled()) {
    setStatus('off', '自动同步已关闭');
    return false;
  }
  setStatus('syncing', '正在同步…');
  try {
    const store = loadReadingStore();
    const ids = Object.keys(readDirty()).filter((id) => !!store.docs[id]);
    for (let i = 0; i < ids.length; i += BATCH) {
      const chunk = loadReadingStore();
      const docs = ids
        .slice(i, i + BATCH)
        .map((id) => chunk.docs[id])
        .filter(Boolean);
      if (docs.length) await pushDocs(docs);
    }
    // 再拉一次云端，把别的设备学过的记录合进本机
    const res = await api('/api/reading');
    const latest = loadReadingStore();
    for (const raw of (res.docs || []) as Record<string, unknown>[]) {
      if (!raw || !raw.id) continue;
      const id = String(raw.id);
      let doc = latest.docs[id];
      if (!doc) {
        doc = blankDocFrom(raw);
        latest.docs[id] = doc;
      }
      mergeServerDoc(doc, raw);
    }
    saveReadingStore(latest);
    savePullTime();
    setStatus('ok', `已同步 · ${timeLabel()}`);
    return true;
  } catch (err) {
    reportError(err);
    return false;
  }
}

export async function deleteCloud(): Promise<boolean> {
  if (!getToken()) return false;
  try {
    await api('/api/reading', 'DELETE');
    return true;
  } catch {
    return false;
  }
}

// ---------- 自动同步：写进度后防抖推送；页面隐藏 / 关闭时用 keepalive 兜底 ----------
const pending = new Set<string>();
let pushTimer: number | null = null;

function autoPushAllowed(): boolean {
  return !!getToken() && syncEnabled();
}

async function flushAutoPush(): Promise<void> {
  pushTimer = null;
  const ids = Array.from(pending);
  pending.clear();
  if (!ids.length || !autoPushAllowed()) return;
  const store = loadReadingStore();
  const docs = ids.map((id) => store.docs[id]).filter(Boolean);
  if (!docs.length) return;
  setStatus('syncing', '正在同步…');
  try {
    await pushDocs(docs.slice(0, BATCH));
    savePullTime();
    setStatus('ok', `已同步 · ${timeLabel()}`);
  } catch (err) {
    reportError(err);
  }
}

function queuePush(id: string): void {
  if (!autoPushAllowed()) return;
  pending.add(id);
  if (pushTimer !== null) window.clearTimeout(pushTimer);
  pushTimer = window.setTimeout(() => {
    void flushAutoPush();
  }, PUSH_DELAY);
}

function keepalivePush(): void {
  if (!autoPushAllowed()) return;
  const store = loadReadingStore();
  const ids = Object.keys(readDirty()).filter((id) => !!store.docs[id]);
  if (!ids.length) return;
  const docs = ids.slice(0, BATCH).map((id) => store.docs[id]);
  try {
    fetch(apiBase() + '/api/reading/sync', {
      method: 'POST',
      keepalive: true,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify({ docs: docs.map(payload) }),
    }).catch(() => {});
  } catch {
    // 页面关闭时失败不影响下次同步
  }
}

let inited = false;
let lastAutoRun = 0;

function maybeAutoSync(force = false): void {
  if (!getToken()) return;
  if (!syncEnabled()) {
    setStatus('off', '自动同步已关闭');
    return;
  }
  const now = Date.now();
  if (!force) {
    let lastPull = 0;
    try {
      lastPull = Number(localStorage.getItem(PULL_AT_KEY) || 0);
    } catch {
      lastPull = 0;
    }
    if (now - lastPull < PULL_MIN_GAP || now - lastAutoRun < PULL_MIN_GAP) return;
  }
  lastAutoRun = now;
  void syncAll();
}

// 挂在每个页面（Base.astro）：监听本机进度变化、登录态变化、页面重新可见
export function initProgressSync(): void {
  if (inited || typeof window === 'undefined') return;
  inited = true;

  window.addEventListener('mc:reading-changed', (event) => {
    const id = (event as CustomEvent<{ id?: string }>).detail?.id;
    if (typeof id === 'string') queuePush(id);
  });
  window.addEventListener('mc-auth-changed', () => {
    if (getToken()) maybeAutoSync(true);
    else setStatus('out', '未登录');
  });
  window.addEventListener('pagehide', keepalivePush);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) maybeAutoSync();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') keepalivePush();
    else maybeAutoSync();
  });
  window.addEventListener('storage', (event) => {
    if (event.key === TOKEN_KEY && getToken()) maybeAutoSync(true);
    if (event.key === SYNC_OFF_KEY) {
      if (syncEnabled()) maybeAutoSync(true);
      else setStatus('off', '自动同步已关闭');
    }
  });

  maybeAutoSync();
}
