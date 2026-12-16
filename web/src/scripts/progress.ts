// 本机学习进度：默认只存在浏览器 localStorage；登录统一账户后由 scripts/progress-sync.ts 同步到服务端。
// 练习完成：{ "<主题id>": { done: true, at: "ISO 日期" } }，键与结构见 plan/RPD_需求文档.md 的 F6。
export const PROGRESS_KEY = 'mc:progress:v1';

// 旧版阅读进度（只记百分比）：{ "<主题id>": { percent: 0-100, at: "ISO 日期" } }，读到时自动迁移到 v2。
export const READING_KEY = 'mc:reading:v1';

// 学习进度 v2（2026-12-16，对齐 Dan Koe 模式）：记录每篇读到哪、每次学了多久、哪几天学过。
export const READING_V2_KEY = 'mc:reading:v2';

// 待同步的学习记录：{ "<主题id>": 最后修改时间戳 }，由 progress-sync.ts 推送成功后按时间戳清除。
export const READING_DIRTY_KEY = 'mc:sync:dirty';

export interface ProgressEntry {
  done: true;
  at: string;
}

export type ProgressMap = Record<string, ProgressEntry>;

export interface ReadingEntry {
  percent: number;
  at: string;
}

export type ReadingMap = Record<string, ReadingEntry>;

export interface ReadingSession {
  /** 单次学习时间：s 开始、e 结束（毫秒），sec 计入的秒数，p0 / p1 起止进度（0-1） */
  id: string;
  s: number;
  e: number;
  sec: number;
  p0: number;
  p1: number;
  /** 1 = 已同步到服务端（本机标记，不上传） */
  up?: 1;
}

export interface ReadingDoc {
  id: string;
  slug: string;
  title: string;
  section: string;
  href: string;
  /** 0-1 */
  percent: number;
  finished: boolean;
  /** 1 = 手动标记学完，-1 = 手动取消，0 = 未手动 */
  manual: number;
  manualAt: number;
  firstAt: number;
  lastAt: number;
  totalSec: number;
  /** 估算读完这篇需要多少分钟（用于自动判定学完） */
  mins: number;
  sessions: ReadingSession[];
}

export interface ReadingStore {
  v: 2;
  docs: Record<string, ReadingDoc>;
}

export interface ReadingMeta {
  slug?: string;
  title?: string;
  section?: string;
  href?: string;
  mins?: number;
}

export function readProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as ProgressMap;
  } catch {
    return {};
  }
}

export function markDone(id: string): ProgressMap {
  const progress = readProgress();
  if (progress[id]?.done) return progress;
  progress[id] = { done: true, at: new Date().toISOString() };
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // 隐私模式或空间满时静默失败，不打断阅读。
  }
  return progress;
}

export function readDirty(): Record<string, number> {
  try {
    const raw = localStorage.getItem(READING_DIRTY_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as Record<string, number>;
  } catch {
    return {};
  }
}

function writeDirty(map: Record<string, number>): void {
  try {
    localStorage.setItem(READING_DIRTY_KEY, JSON.stringify(map));
  } catch {
    // 同上。
  }
}

export function removeDirty(id: string): void {
  const map = readDirty();
  if (!(id in map)) return;
  delete map[id];
  writeDirty(map);
}

export function clearDirty(): void {
  try {
    localStorage.removeItem(READING_DIRTY_KEY);
  } catch {
    // 同上。
  }
}

// 每次写学习记录都标记「待同步」，并广播事件给 progress-sync.ts（未初始化时无人监听，不影响本机使用）。
function touchDoc(id: string): void {
  const map = readDirty();
  map[id] = Date.now();
  writeDirty(map);
  try {
    window.dispatchEvent(new CustomEvent('mc:reading-changed', { detail: { id } }));
  } catch {
    // 非浏览器环境忽略。
  }
}

function slugFromId(id: string): string {
  return id.startsWith('topic-') ? id.slice(6) : id;
}

function blankDoc(id: string, meta?: ReadingMeta): ReadingDoc {
  const slug = meta?.slug || slugFromId(id);
  return {
    id,
    slug,
    title: meta?.title || '',
    section: meta?.section || '',
    href: meta?.href || '',
    percent: 0,
    finished: false,
    manual: 0,
    manualAt: 0,
    firstAt: 0,
    lastAt: 0,
    totalSec: 0,
    mins: meta?.mins || 0,
    sessions: [],
  };
}

function fillMeta(doc: ReadingDoc, meta?: ReadingMeta): void {
  if (!meta) return;
  if (meta.slug) doc.slug = meta.slug;
  if (meta.title) doc.title = meta.title;
  if (meta.section) doc.section = meta.section;
  if (meta.href) doc.href = meta.href;
  if (meta.mins) doc.mins = meta.mins;
}

function migrateV1(): ReadingStore {
  const store: ReadingStore = { v: 2, docs: {} };
  try {
    const raw = localStorage.getItem(READING_KEY);
    if (raw) {
      const old = JSON.parse(raw) as unknown;
      if (old && typeof old === 'object') {
        for (const [id, value] of Object.entries(old as Record<string, unknown>)) {
          const entry = value as Partial<ReadingEntry> | null;
          if (!entry || typeof entry.percent !== 'number' || entry.percent <= 0) continue;
          const at = Date.parse(String(entry.at || '')) || Date.now();
          const doc = blankDoc(id);
          doc.percent = Math.min(1, Math.max(0, entry.percent / 100));
          doc.firstAt = at;
          doc.lastAt = at;
          store.docs[id] = doc;
        }
      }
      localStorage.removeItem(READING_KEY);
      for (const id of Object.keys(store.docs)) touchDoc(id);
    }
  } catch {
    // 迁移失败就按空记录开始，不影响正常阅读。
  }
  return store;
}

export function loadReadingStore(): ReadingStore {
  try {
    const raw = localStorage.getItem(READING_V2_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ReadingStore> | null;
      if (parsed && parsed.v === 2 && parsed.docs && typeof parsed.docs === 'object') {
        return { v: 2, docs: parsed.docs as Record<string, ReadingDoc> };
      }
    }
  } catch {
    // 损坏时重建
  }
  const migrated = migrateV1();
  saveReadingStore(migrated);
  return migrated;
}

export function saveReadingStore(store: ReadingStore): void {
  try {
    localStorage.setItem(READING_V2_KEY, JSON.stringify(store));
  } catch {
    // 隐私模式或空间满时静默失败，不打断阅读。
  }
}

export function ensureReadingDoc(id: string, meta?: ReadingMeta): ReadingDoc {
  const store = loadReadingStore();
  let doc = store.docs[id];
  if (!doc) {
    doc = blankDoc(id, meta);
    store.docs[id] = doc;
  }
  fillMeta(doc, meta);
  if (!doc.firstAt) doc.firstAt = Date.now();
  saveReadingStore(store);
  touchDoc(id);
  return doc;
}

export function getReadingDoc(id: string): ReadingDoc | null {
  const store = loadReadingStore();
  return store.docs[id] || null;
}

export function getAllReading(): Record<string, ReadingDoc> {
  return loadReadingStore().docs;
}

// 记录一篇主题的阅读百分比：取历史最大值（回头重读不会把进度退回去），
// at 每次都刷新，用来判断「继续阅读」最近看的是哪一篇。
export function saveReadingProgress(id: string, percent: number, meta?: ReadingMeta): ReadingDoc {
  const store = loadReadingStore();
  let doc = store.docs[id];
  if (!doc) {
    doc = blankDoc(id, meta);
    store.docs[id] = doc;
  }
  fillMeta(doc, meta);
  const next = Math.min(1, Math.max(0, percent));
  doc.percent = Math.max(doc.percent || 0, next);
  const now = Date.now();
  doc.lastAt = now;
  if (!doc.firstAt) doc.firstAt = now;
  autoFinish(doc);
  saveReadingStore(store);
  touchDoc(id);
  return doc;
}

function autoFinish(doc: ReadingDoc): void {
  if (doc.manual) return;
  if (doc.finished) return;
  const need = doc.mins ? doc.mins * 60 * 0.3 : 0;
  if (doc.percent >= 0.95 && (!need || doc.totalSec >= need)) doc.finished = true;
}

export function commitReadingSession(
  id: string,
  session: ReadingSession,
  percent: number,
  meta?: ReadingMeta,
): ReadingDoc {
  const store = loadReadingStore();
  let doc = store.docs[id];
  if (!doc) {
    doc = blankDoc(id, meta);
    store.docs[id] = doc;
  }
  fillMeta(doc, meta);
  const next = Math.min(1, Math.max(0, percent));
  doc.sessions.push(session);
  doc.totalSec = (doc.totalSec || 0) + session.sec;
  doc.lastAt = session.e;
  if (!doc.firstAt) doc.firstAt = session.s;
  doc.percent = Math.max(doc.percent || 0, next);
  autoFinish(doc);
  saveReadingStore(store);
  touchDoc(id);
  return doc;
}

export function setReadingFinished(id: string, finished: boolean, meta?: ReadingMeta): ReadingDoc {
  const store = loadReadingStore();
  let doc = store.docs[id];
  if (!doc) {
    doc = blankDoc(id, meta);
    store.docs[id] = doc;
  }
  fillMeta(doc, meta);
  doc.manual = finished ? 1 : -1;
  doc.manualAt = Date.now();
  doc.finished = finished;
  doc.lastAt = Date.now();
  if (!doc.firstAt) doc.firstAt = doc.lastAt;
  saveReadingStore(store);
  touchDoc(id);
  return doc;
}

// 兼容旧调用：返回 { "<主题id>": { percent: 0-100, at: ISO } } 形状。
export function readReading(): ReadingMap {
  const docs = getAllReading();
  const out: ReadingMap = {};
  for (const [id, doc] of Object.entries(docs)) {
    if (!doc) continue;
    if (!(doc.percent > 0) && !(doc.sessions && doc.sessions.length) && !doc.finished) continue;
    out[id] = {
      percent: Math.round((doc.percent || 0) * 100),
      at: new Date(doc.lastAt || doc.firstAt || Date.now()).toISOString(),
    };
  }
  return out;
}

// 兼容旧调用：按百分比写进 v2 存储。
export function recordReading(id: string, percent: number): ReadingMap {
  saveReadingProgress(id, Math.round(percent) / 100);
  return readReading();
}

export function clearProgress(): void {
  try {
    localStorage.removeItem(PROGRESS_KEY);
    localStorage.removeItem(READING_KEY);
    localStorage.removeItem(READING_V2_KEY);
    localStorage.removeItem(READING_DIRTY_KEY);
  } catch {
    // 同上。
  }
}

export function clearReading(): void {
  try {
    localStorage.removeItem(READING_V2_KEY);
  } catch {
    // 同上。
  }
}

export function fmtMinutes(sec: number): string {
  const s = Math.max(0, Math.round(sec || 0));
  if (!s || s < 60) return '不到 1 分钟';
  return `${Math.round(s / 60)} 分钟`;
}

export function fmtDuration(sec: number): string {
  const s = Math.max(0, Math.round(sec || 0));
  if (!s) return '0 分钟';
  if (s < 3600) return `${Math.max(1, Math.round(s / 60))} 分钟`;
  const h = s / 3600;
  return `${h >= 10 ? Math.round(h) : Math.round(h * 10) / 10} 小时`;
}
