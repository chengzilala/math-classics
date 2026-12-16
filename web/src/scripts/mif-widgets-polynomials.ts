// 代数 · 整式与因式分解章的原页交互小部件。
// expanding / special-products 原页用 images/player.js 播放逐步展开动画；
// 这里移植成原生 DOM 的「点一下走一步」版本（鼠标、触屏均可）。

type Step = { main: string; sub?: string };

const BLUE = 'color:#0000f0;font-weight:700;';
const RED = 'color:#f00000;font-weight:700;';
const PURPLE = 'color:#a84ea8;font-weight:700;';
const ORANGE = 'color:#e08a00;font-weight:700;';
const GOLD = 'color:#c79a00;font-weight:700;';
const DEEP = 'color:#000080;font-weight:700;';

const b = (style: string, text: string): string => `<span style="${style}">${text}</span>`;

const WIDGETS: Record<string, Step[]> = {
  // a(b + c) = ab + ac
  'expand-abc': [
    { main: 'a(b + c) =' },
    { main: `a(b + c) = ${b(BLUE, 'ab')}` },
    { main: `a(b + c) = ${b(BLUE, 'ab')} + ${b(RED, 'ac')}` },
  ],
  // 3(x + 6) = 3x + 3·6 = 3x + 18
  'expand-3x6': [
    { main: '3(x + 6) =' },
    { main: `3(x + 6) = ${b(BLUE, '3x')} +` },
    { main: `3(x + 6) = ${b(BLUE, '3x')} + ${b(RED, '3 · 6')}` },
    { main: `3(x + 6) = ${b(BLUE, '3x')} + ${b(RED, '18')}` },
  ],
  // −3(a − 5) = −3a + −3·−5 = −3a + 15
  'expand-3am5': [
    { main: '−3(a − 5) =' },
    {
      main: `−3(a − 5) = ${b(BLUE, '−3a')} + ${b(RED, '−3 · −5')}`,
      sub: '−3 · −5 = +15',
    },
    { main: `−3(a − 5) = ${b(BLUE, '−3a')} + ${b(RED, '15')}` },
  ],
  // 2x(x − a) = 2x·x + 2x·−a = 2x² − 2ax
  'expand-2x-xa': [
    { main: '2x(x − a) =' },
    { main: `2x(x − a) = ${b(BLUE, '2x · x')} +` },
    { main: `2x(x − a) = ${b(BLUE, '2x · x')} + ${b(RED, '2x · −a')}` },
    { main: `2x(x − a) = ${b(BLUE, '2x<sup>2</sup>')} ${b(RED, '− 2ax')}` },
  ],
  // a(2 − b + c) = 2a + a·−b + ac = 2a − ab + ac
  'expand-a-2bc': [
    { main: 'a(2 − b + c) =' },
    { main: `a(2 − b + c) = ${b(BLUE, '2a')} +` },
    { main: `a(2 − b + c) = ${b(BLUE, '2a')} + ${b(RED, 'a · −b')} +` },
    { main: `a(2 − b + c) = ${b(BLUE, '2a')} + ${b(RED, 'a · −b')} + ${b(DEEP, 'ac')}` },
    { main: `a(2 − b + c) = ${b(BLUE, '2a')} ${b(RED, '− ab')} ${b(DEEP, '+ ac')}` },
  ],
  // (a + b)(a + b) = a² + ab + ab + b² = a² + 2ab + b²
  'binom-prod-a': [
    { main: '(a + b)(a + b) =' },
    {
      main: `(a + b)(a + b) = ${b(GOLD, 'a<sup>2</sup>')} ${b(PURPLE, '+ ab')} ${b(BLUE, '+ ab')} ${b(ORANGE, '+ b<sup>2</sup>')}`,
    },
    { main: `(a + b)(a + b) = a<sup>2</sup> + ${b(BLUE, '2ab')} + b<sup>2</sup>` },
  ],
  // (a − b)(a − b) = a² − ab − ab + b² = a² − 2ab + b²
  'binom-prod-b': [
    { main: '(a − b)(a − b) =' },
    { main: `(a − b)(a − b) = a<sup>2</sup> ${b(PURPLE, '− ab')} ${b(BLUE, '− ab')} + b<sup>2</sup>` },
    { main: `(a − b)(a − b) = a<sup>2</sup> + ${b(BLUE, '− 2ab')} + b<sup>2</sup>` },
  ],
  // (a + b)(a − b) = a² − ab + ab − b² = a² + 0 − b² = a² − b²
  'binom-prod-c': [
    { main: '(a + b)(a − b) =' },
    { main: `(a + b)(a − b) = a<sup>2</sup> ${b(PURPLE, '− ab')} ${b(BLUE, '+ ab')} − b<sup>2</sup>` },
    { main: `(a + b)(a − b) = a<sup>2</sup> + ${b(BLUE, '0')} − b<sup>2</sup>` },
    { main: `(a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup>` },
  ],
};

export function initPolynomialsWidget(box: HTMLElement, kind: string): boolean {
  const steps = WIDGETS[kind];
  if (!steps) return false;
  box.innerHTML = '';

  const card = document.createElement('div');
  card.style.cssText =
    'border:2px solid #e3e9f5;border-radius:22px;background:#fff;padding:10px 12px 8px;box-sizing:border-box;';

  const stage = document.createElement('div');
  stage.style.cssText =
    'min-height:66px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px 6px;font-size:21px;line-height:1.5;text-align:center;color:#111;cursor:pointer;user-select:none;';
  stage.setAttribute('role', 'button');
  stage.setAttribute('aria-live', 'polite');

  const controls = document.createElement('div');
  controls.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:8px;padding:2px 0 4px;';

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.textContent = '上一步';
  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.textContent = '下一步';
  const resetBtn = document.createElement('button');
  resetBtn.type = 'button';
  resetBtn.textContent = '重来';
  const counter = document.createElement('span');
  counter.style.cssText = 'color:#666;font-size:12px;margin-left:4px;';

  let idx = 0;
  const render = (): void => {
    const step = steps[idx];
    stage.innerHTML = `<div>${step.main}</div>` + (step.sub ? `<div style="font-size:17px;color:#555;">${step.sub}</div>` : '');
    counter.textContent = `${idx + 1} / ${steps.length}`;
    prevBtn.disabled = idx === 0;
    resetBtn.disabled = idx === 0;
    nextBtn.disabled = idx === steps.length - 1;
  };
  const go = (delta: number): void => {
    const next = Math.max(0, Math.min(steps.length - 1, idx + delta));
    if (next === idx) return;
    idx = next;
    render();
  };

  prevBtn.addEventListener('click', () => go(-1));
  nextBtn.addEventListener('click', () => go(1));
  resetBtn.addEventListener('click', () => {
    idx = 0;
    render();
  });
  stage.addEventListener('click', () => go(1));

  controls.append(prevBtn, nextBtn, resetBtn);
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:6px;padding-bottom:2px;';
  row.appendChild(controls);
  row.appendChild(counter);

  card.append(stage, row);
  box.appendChild(card);
  render();
  return true;
}
