// 主题页学习追踪（对齐 Dan Koe 模式）：
// 记录滚动进度、学习时长（页面可见 + 有操作才计时，120 秒无操作暂停，单次最长 60 分钟）、
// 每次学习时间点；读完判定 = 进度 ≥95% 且停留 ≥ 估算时长的 30%，也可以手动标记学完。
// 数据先存本机 localStorage（见 scripts/progress.ts），登录统一账户后由 scripts/progress-sync.ts 自动同步。
import {
  commitReadingSession,
  ensureReadingDoc,
  fmtMinutes,
  getReadingDoc,
  saveReadingProgress,
  setReadingFinished,
  type ReadingMeta,
  type ReadingSession,
} from './progress';

const TICK = 15000;
const IDLE = 120000;
const MAX_SESSION = 3600000;
const MIN_SEC = 30;

interface TrackerSession {
  id: string;
  s: number;
  t: number;
  e: number;
  sec: number;
  p0: number;
  p1: number;
}

function makeSessionId(now: number): string {
  return `s${now.toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

export function initReadingTracker(): void {
  const article = document.querySelector<HTMLElement>('[data-topic-id]');
  const topicId = article?.dataset.topicId;
  if (!article || !topicId) return;

  const bar = document.querySelector<HTMLElement>('[data-reading-bar]');
  const meta: ReadingMeta = {
    slug: bar?.dataset.topicSlug || '',
    title: bar?.dataset.topicTitle || '',
    section: bar?.dataset.topicSection || '',
    href: bar?.dataset.topicHref || '',
  };

  const computePercent = (): number => {
    const rect = article.getBoundingClientRect();
    const viewport = window.innerHeight;
    const top = rect.top + window.scrollY;
    const start = top;
    const end = top + rect.height - viewport;
    let percent: number;
    if (end <= start) {
      // 整篇一屏放得下：看到大半就算读完
      const visible =
        Math.min(top + rect.height, window.scrollY + viewport) -
        Math.max(top, window.scrollY);
      percent = visible >= rect.height * 0.6 ? 100 : (visible / Math.max(rect.height, 1)) * 100;
    } else {
      percent = ((window.scrollY - start) / (end - start)) * 100;
    }
    return Math.min(100, Math.max(0, Math.round(percent)));
  };

  // 估算读完这篇需要几分钟（按正文字数）
  const textLen = (article.innerText || '').length;
  const mins = Math.max(3, Math.round(textLen / 350));
  meta.mins = mins;

  ensureReadingDoc(topicId, meta);

  const statusEl = bar?.querySelector<HTMLElement>('[data-reading-status]');
  const finishBtn = bar?.querySelector<HTMLButtonElement>('[data-reading-finish]');

  const paint = (): void => {
    const doc = getReadingDoc(topicId);
    if (!statusEl) return;
    const has = !!(
      doc &&
      ((doc.percent || 0) > 0.005 || (doc.sessions && doc.sessions.length) || doc.finished)
    );
    if (!has || !doc) {
      statusEl.textContent = '尚未开始记录';
      if (finishBtn) finishBtn.hidden = true;
      return;
    }
    const pct = Math.round((doc.percent || 0) * 100);
    statusEl.textContent = `已读 ${pct}% · 累计约 ${fmtMinutes(doc.totalSec)}`;
    if (finishBtn) {
      finishBtn.hidden = false;
      finishBtn.textContent = doc.finished ? '取消已学完' : '标记学完';
      finishBtn.setAttribute('aria-pressed', doc.finished ? 'true' : 'false');
    }
  };

  // 打开即记一条（保留旧版「打开过就出现在继续阅读」的行为）
  const initial = Math.max(1, computePercent());
  saveReadingProgress(topicId, initial / 100, meta);
  paint();

  let lastPercent = initial;
  let ticking = false;
  const saveScroll = (): void => {
    const percent = computePercent();
    if (percent <= lastPercent) return;
    lastPercent = percent;
    saveReadingProgress(topicId, percent / 100, meta);
    paint();
  };
  const onScroll = (): void => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      saveScroll();
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  finishBtn?.addEventListener('click', () => {
    const doc = getReadingDoc(topicId);
    const next = !(doc && doc.finished);
    // 先落一次当前进度，避免手动标记学时把最近的阅读位置丢掉
    saveReadingProgress(topicId, computePercent() / 100, meta);
    setReadingFinished(topicId, next, meta);
    paint();
  });

  // ---------- 学习时长计时 ----------
  let session: TrackerSession | null = null;
  let lastAct = Date.now();

  const startSession = (now: number): void => {
    const p = computePercent() / 100;
    session = { id: makeSessionId(now), s: now, t: now, e: now, sec: 0, p0: p, p1: p };
  };

  const commit = (now: number): void => {
    if (!session) return;
    const s = session;
    session = null;
    s.e = now || Date.now();
    if (s.sec < MIN_SEC) return;
    const rec: ReadingSession = {
      id: s.id,
      s: s.s,
      e: s.e,
      sec: Math.round(s.sec),
      p0: Math.round(s.p0 * 1000) / 1000,
      p1: Math.round(s.p1 * 1000) / 1000,
    };
    commitReadingSession(topicId, rec, computePercent() / 100, meta);
    paint();
  };

  const tick = (): void => {
    if (!session) return;
    const now = Date.now();
    if (document.visibilityState !== 'visible') {
      session.t = now;
      session.e = now;
      return;
    }
    const gap = now - session.t;
    if (gap > MAX_SESSION || now - session.s > MAX_SESSION) {
      commit(now - gap);
      startSession(now);
      return;
    }
    if (now - lastAct <= IDLE) {
      const add = Math.min(gap, TICK) / 1000;
      if (add > 0) session.sec += add;
    }
    session.t = now;
    session.e = now;
    session.p1 = computePercent() / 100;
  };

  const activity = (): void => {
    lastAct = Date.now();
    if (!session) startSession(lastAct);
  };
  ['scroll', 'pointerdown', 'keydown', 'touchstart'].forEach((type) => {
    window.addEventListener(type, activity, { passive: true });
  });

  startSession(lastAct);
  setInterval(tick, TICK);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      commit(Date.now());
    } else {
      lastAct = Date.now();
      if (!session) startSession(lastAct);
    }
  });
  window.addEventListener('pagehide', () => {
    saveScroll();
    commit(Date.now());
  });
}
