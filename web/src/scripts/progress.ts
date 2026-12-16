// 本机进度：只存在浏览器 localStorage，不上传、不识别用户。
// 键与结构见 plan/RPD_需求文档.md 的 F6：{ "<命题id>": { done: true, at: "ISO 日期" } }
export const PROGRESS_KEY = 'mc:progress:v1';

// 本机阅读进度：{ "<主题id>": { percent: 0-100, at: "ISO 日期" } }，首页「继续阅读」读这里。
export const READING_KEY = 'mc:reading:v1';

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

export function readReading(): ReadingMap {
  try {
    const raw = localStorage.getItem(READING_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as ReadingMap;
  } catch {
    return {};
  }
}

// 记录一篇主题的阅读百分比：取历史最大值（回头重读不会把进度退回去），
// at 每次都刷新，用来判断「继续阅读」最近看的是哪一篇。
export function recordReading(id: string, percent: number): ReadingMap {
  const reading = readReading();
  const next = Math.min(100, Math.max(0, Math.round(percent)));
  const prev = reading[id];
  const kept = prev ? Math.max(prev.percent, next) : next;
  reading[id] = { percent: kept, at: new Date().toISOString() };
  try {
    localStorage.setItem(READING_KEY, JSON.stringify(reading));
  } catch {
    // 同上。
  }
  return reading;
}

export function clearProgress(): void {
  try {
    localStorage.removeItem(PROGRESS_KEY);
    localStorage.removeItem(READING_KEY);
  } catch {
    // 同上。
  }
}
