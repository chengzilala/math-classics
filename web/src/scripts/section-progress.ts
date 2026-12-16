// 目录层学习进度：在分类页 / 课程目录里展示本机学习进度。
// 只读 mc:reading:v2（与 /progress/ 同一份数据），不写数据、不新开存储。
import { fmtMinutes, getAllReading, type ReadingDoc } from './progress';

interface ChapterData {
  slug?: string;
  title: string;
  topics: string[];
}

interface Summary {
  count: number;
  tracked: number;
  done: number;
  reading: number;
  sec: number;
  pct: number;
}

const keyOf = (slug: string) => `topic-${slug}`;

function stateOf(doc?: ReadingDoc): 'none' | 'reading' | 'done' {
  if (!doc) return 'none';
  if (doc.finished) return 'done';
  return (doc.percent || 0) > 0.002 || (doc.totalSec || 0) > 0 ? 'reading' : 'none';
}

function pctOf(doc?: ReadingDoc): number {
  if (!doc) return 0;
  if (doc.finished) return 100;
  return Math.max(0, Math.min(100, Math.round((doc.percent || 0) * 100)));
}

function summarize(slugs: string[], docs: Record<string, ReadingDoc>): Summary {
  let done = 0;
  let reading = 0;
  let tracked = 0;
  let sec = 0;
  let pctSum = 0;
  for (const slug of slugs) {
    const doc = docs[keyOf(slug)];
    const state = stateOf(doc);
    if (state === 'none') continue;
    tracked += 1;
    if (state === 'done') done += 1;
    else reading += 1;
    sec += doc?.totalSec || 0;
    pctSum += pctOf(doc);
  }
  const count = slugs.length;
  return { count, tracked, done, reading, sec, pct: count ? Math.round(pctSum / count) : 0 };
}

function textStat(s: Summary): string {
  if (!s.tracked) return `还没开始 · 0/${s.count}`;
  const parts = [`已学完 ${s.done}/${s.count}`];
  if (s.reading) parts.push(`在读 ${s.reading}`);
  if (s.sec >= 60) parts.push(`累计约 ${fmtMinutes(s.sec)}`);
  return parts.join(' · ');
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function parseChapters(box: HTMLElement): ChapterData[] {
  try {
    const raw = JSON.parse(box.dataset.chapters || '[]');
    return Array.isArray(raw) ? (raw as ChapterData[]) : [];
  } catch {
    return [];
  }
}

// 大类页顶部的「我的学习进度」汇总条（含 numbers 复刻页）。
export function initSectionMine(): void {
  const boxes = Array.from(document.querySelectorAll<HTMLElement>('[data-section-mine]'));
  if (!boxes.length) return;
  const docs = getAllReading();

  for (const box of boxes) {
    const chapters = parseChapters(box).filter((chapter) => chapter.topics?.length);
    if (!chapters.length) continue;
    const total = summarize(
      chapters.flatMap((chapter) => chapter.topics),
      docs,
    );
    if (!total.tracked) continue;

    box.innerHTML = '';
    box.hidden = false;

    const head = el('div', 'mc-mine__head');
    head.append(el('span', 'mc-mine__label', '我的学习进度'));
    head.append(el('span', 'mc-mine__stat', textStat(total)));
    const link = el('a', 'mc-mine__link', '学习进度 →');
    link.href = '/progress/';
    head.append(link);
    box.append(head);

    const bar = el('div', 'mc-mine__bar');
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-label', '我的学习进度');
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', '100');
    bar.setAttribute('aria-valuenow', String(total.pct));
    const fill = el('i', 'mc-mine__fill');
    fill.style.width = `${total.pct}%`;
    bar.append(fill);
    box.append(bar);

    const list = el('ul', 'mc-mine__chapters');
    for (const chapter of chapters) {
      const s = summarize(chapter.topics, docs);
      const li = el('li', 'mc-mine__chapter');
      li.dataset.state = s.tracked && s.done === s.count ? 'done' : s.tracked ? 'reading' : 'none';
      li.title = textStat(s);
      li.append(el('span', 'mc-mine__chapter-name', chapter.title));
      li.append(el('span', 'mc-mine__chapter-num', `${s.done}/${s.count}`));
      const cbar = el('span', 'mc-mine__chapter-bar');
      const cfill = el('i', '');
      cfill.style.width = `${s.pct}%`;
      cbar.append(cfill);
      li.append(cbar);
      list.append(li);
    }
    box.append(list);
  }
}

// 分类页章节列表：每章汇总 + 每篇状态胶囊。
export function initChapterMine(): void {
  const chapters = Array.from(document.querySelectorAll<HTMLElement>('[data-mine-chapter]'));
  if (!chapters.length) return;
  const docs = getAllReading();

  for (const chapter of chapters) {
    const links = Array.from(chapter.querySelectorAll<HTMLAnchorElement>('.mc-chapter__link[data-topic-slug]'));
    if (!links.length) continue;

    let done = 0;
    let reading = 0;
    let tracked = 0;
    let sec = 0;
    let pctSum = 0;

    for (const link of links) {
      const doc = docs[keyOf(link.dataset.topicSlug || '')];
      const state = stateOf(doc);
      if (state === 'none') continue;
      const pct = pctOf(doc);
      tracked += 1;
      pctSum += pct;
      sec += doc?.totalSec || 0;
      if (state === 'done') done += 1;
      else reading += 1;
      link.classList.add(state === 'done' ? 'is-mine-done' : 'is-mine-reading');
      const pill = el('span', 'mc-mine-pill', state === 'done' ? '已学完' : `已读 ${pct}%`);
      const level = link.querySelector('.mc-chapter__level');
      if (level) link.insertBefore(pill, level);
      else link.append(pill);
    }

    if (!tracked) continue;

    const head = chapter.querySelector<HTMLElement>('.mc-chapter__head');
    if (!head) continue;
    const count = links.length;
    const pct = Math.round(pctSum / count);
    const mine = el('div', 'mc-chapter__mine');
    mine.dataset.state = done === count ? 'done' : 'reading';
    const parts = [`已学完 ${done}/${count}`];
    if (reading) parts.push(`在读 ${reading}`);
    if (sec >= 60) parts.push(`累计约 ${fmtMinutes(sec)}`);
    mine.append(el('span', 'mc-chapter__mine-text', `我的进度：${parts.join(' · ')}`));
    const bar = el('span', 'mc-chapter__mine-bar');
    const fill = el('i', '');
    fill.style.width = `${pct}%`;
    bar.append(fill);
    mine.append(bar);
    head.insertAdjacentElement('afterend', mine);
  }
}

// 课程目录（首页 / /fun/）：大类卡片「我的进度」+ 章节标签上的进度徽标。
export function initHubMine(): void {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-hub-section]'));
  if (!sections.length) return;
  const docs = getAllReading();

  for (const sec of sections) {
    const chapters = parseChapters(sec).filter((chapter) => chapter.topics?.length);
    if (!chapters.length) continue;

    const all = chapters.flatMap((chapter) => chapter.topics);
    const total = summarize(all, docs);
    const mineLine = sec.querySelector<HTMLElement>('[data-hub-section-mine]');
    if (mineLine && total.tracked) {
      const parts = [`我的进度：已学完 ${total.done}/${total.count}`];
      if (total.reading) parts.push(`在读 ${total.reading}`);
      mineLine.textContent = parts.join(' · ');
      mineLine.hidden = false;
    }

    for (const chapter of chapters) {
      if (!chapter.slug) continue;
      const chip = sec.querySelector<HTMLAnchorElement>(
        `[data-hub-chapter][data-chapter-slug="${chapter.slug}"]`,
      );
      if (!chip) continue;
      const s = summarize(chapter.topics, docs);
      if (!s.tracked) continue;
      const badge = chip.querySelector<HTMLElement>('[data-hub-chapter-mine]');
      if (badge) {
        badge.textContent = s.done === s.count ? '已学完' : `我 ${s.done}/${s.count}`;
        badge.hidden = false;
      }
      chip.classList.add(s.done === s.count ? 'is-mine-done' : 'is-mine-reading');
      chip.title = `我的进度：${textStat(s)}`;
    }
  }
}
