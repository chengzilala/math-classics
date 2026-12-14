#!/usr/bin/env node
/**
 * 无 Cookie 统计：直接读 Caddy 的 JSON 访问日志，不依赖前端脚本。
 * 用法：node scripts/log-stats.mjs [日志路径] [--days N]
 * 线上：ssh -i ~/.ssh/chesterlee_web ubuntu@43.136.92.125 'node /srv/chesterlee/math-tools/log-stats.mjs'
 *
 * 口径：只数 GET 页面请求（过滤静态资源与爬虫）；UV 按「日期 + IP + UA」哈希去重，只在内存里算，不落盘。
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const args = process.argv.slice(2);
const logPath = args.find((arg) => !arg.startsWith('--')) || '/var/log/caddy/math-access.log';
const daysArg = args.indexOf('--days');
const daysLimit = daysArg >= 0 ? Number(args[daysArg + 1]) || 14 : 14;

const ASSET_RE = /^\/(?:_astro\/|assets\/|favicon\.svg$|og\.png$|ps-auth\.js$|robots\.txt$|sitemap\.xml$)/;
const BOT_RE = /bot|crawler|spider|headless|preview|curl|wget|python-requests|httpclient|slurp|bingpreview/i;

const dir = path.dirname(logPath);
const base = path.basename(logPath);
const files = fs.existsSync(dir)
  ? fs.readdirSync(dir).filter((name) => name === base || (name.startsWith(base.replace(/\.log$/, '')) && name.endsWith('.log')))
  : [];

const days = new Map(); // day -> { pv, visitors:Set }
const pages = new Map(); // path -> count
const refs = new Map(); // host -> count
let parsed = 0;
let counted = 0;

const dayKey = (ts) => new Date((ts + 480 * 60) * 1000).toISOString().slice(0, 10);

for (const name of files) {
  const lines = fs.readFileSync(path.join(dir, name), 'utf8').split('\n');
  for (const line of lines) {
    if (!line.trim()) continue;
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      continue;
    }
    parsed++;
    const req = entry.request;
    if (!req || (req.method !== 'GET' && req.method !== 'HEAD')) continue;
    if (typeof entry.status !== 'number' || entry.status >= 400) continue;
    if (BOT_RE.test(req.headers?.['User-Agent']?.[0] || '')) continue;

    let uri = (req.uri || '/').split('?')[0];
    if (ASSET_RE.test(uri)) continue;
    if (uri.endsWith('/index.html')) uri = uri.slice(0, -'index.html'.length);

    counted++;
    const day = dayKey(entry.ts || 0);
    if (!days.has(day)) days.set(day, { pv: 0, visitors: new Set() });
    const slot = days.get(day);
    slot.pv++;
    const visitor = crypto
      .createHash('sha1')
      .update(`${day}|${req.remote_ip || ''}|${req.headers?.['User-Agent']?.[0] || ''}`)
      .digest('hex')
      .slice(0, 12);
    slot.visitors.add(visitor);

    pages.set(uri, (pages.get(uri) || 0) + 1);
    const ref = req.headers?.Referer?.[0];
    if (ref) {
      try {
        const host = new URL(ref).host;
        if (host && host !== 'math.chesterlee.cn') refs.set(host, (refs.get(host) || 0) + 1);
      } catch {
        /* 忽略畸形来源 */
      }
    }
  }
}

const sortedDays = [...days.keys()].sort().slice(-daysLimit);
const top = (map, n) => [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);

console.log(`日志：${files.join(', ') || '（未找到）'}｜解析 ${parsed} 行，计入页面访问 ${counted} 次`);
console.log(`\n日期         PV    UV`);
for (const day of sortedDays) {
  const slot = days.get(day);
  console.log(`${day}  ${String(slot.pv).padStart(5)}  ${String(slot.visitors.size).padStart(4)}`);
}
const weekPv = sortedDays.slice(-7).reduce((sum, day) => sum + days.get(day).pv, 0);
const weekV = new Set(sortedDays.slice(-7).flatMap((day) => [...days.get(day).visitors])).size;
console.log(`\n近 7 天：PV ${weekPv} ｜ 去重访客 ${weekV}（按 日期+IP+UA 哈希近似）`);

console.log('\n最热页面 Top 10');
for (const [uri, count] of top(pages, 10)) console.log(`${String(count).padStart(5)}  ${uri}`);
if (refs.size) {
  console.log('\n站外来源 Top 5');
  for (const [host, count] of top(refs, 5)) console.log(`${String(count).padStart(5)}  ${host}`);
}
