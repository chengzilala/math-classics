// 数学乐原页计数系列的 4 个交互小部件（照原页行为用原生 DOM / Canvas 重写）：
// number-chart（数字表涂色）、skip-two（按 2 数赛跑）、skip-drag（拖弹珠）、number-blocks（数字积木）。
// 支持鼠标与触屏（统一用 Pointer Events）。

import { initAlgebraBasicsWidget } from './mif-widgets-algebra-basics';
import { initEquationsWidget } from './mif-widgets-equations';
import { initFunctionsWidget } from './mif-widgets-functions';
import { initInequalitiesWidget } from './mif-widgets-inequalities';
import { initPolynomialsWidget } from './mif-widgets-polynomials';
import { initExponentsRootsWidget } from './mif-widgets-exponents-roots';
import { initAdvancedAlgebraWidget } from './mif-widgets-advanced-algebra';
import { initNumerationWidget } from './mif-widgets-numeration';
import { initGeometryShapesWidget } from './mif-widgets-geometry-shapes';
import { initGeometryTrianglesWidget } from './mif-widgets-geometry-triangles';
import { initGeometrySolidsWidget } from './mif-widgets-geometry-solids';
import { initGeometryCoordsWidget } from './mif-widgets-geometry-coords';
import { initGeometryConicsWidget } from './mif-widgets-geometry-conics';
import { initMeasurementWidget } from './mif-widgets-measurement';
import { initDataWidget } from './mif-widgets-data';
import { initCalculusWidget } from './mif-widgets-calculus';
import { initPhysicsWidget } from './mif-widgets-physics';
import { initPhysicsWavesWidget } from './mif-widgets-physics-waves';
import { initActivitiesWidget } from './mif-widgets-activities';

type Box = HTMLElement;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  style = '',
  text = '',
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (style) node.style.cssText = style;
  if (text) node.textContent = text;
  return node;
}

function btn(text: string, style: string, onClick: () => void): HTMLButtonElement {
  const b = el('button', style, text);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}

function copyLine(): HTMLElement {
  const c = el('div', 'margin-top:4px;color:#555;font-size:10px;text-align:center;', '© 2021 MathsIsFun.com');
  return c;
}

/** 把固定宽高的小部件按容器宽度等比缩放（窄屏不溢出、坐标不变） */
function fitScaled(box: Box, inner: HTMLElement, w: number, h: number): () => number {
  const wrap = el('div', `position:relative;width:100%;max-width:${w}px;margin:0 auto;`);
  inner.style.position = 'absolute';
  inner.style.left = '0';
  inner.style.top = '0';
  inner.style.width = `${w}px`;
  inner.style.height = `${h}px`;
  inner.style.transformOrigin = 'top left';
  wrap.appendChild(inner);
  box.appendChild(wrap);
  let scale = 1;
  const apply = () => {
    const avail = Math.min(w, box.clientWidth || w);
    scale = avail / w;
    inner.style.transform = `scale(${scale})`;
    wrap.style.height = `${h * scale}px`;
  };
  requestAnimationFrame(apply);
  window.addEventListener('resize', apply);
  return () => scale;
}

function hexLightness(hex: string): number {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!m) return 0.5;
  const r = parseInt(m[1], 16);
  const g = parseInt(m[2], 16);
  const b = parseInt(m[3], 16);
  return (0.3 * r + 0.59 * g + 0.11 * b) / 255;
}

function textColor(bg: string): string {
  return hexLightness(bg) > 0.5 ? '#000000' : '#ffffff';
}

/* ---------------- 1. 可涂色的数字表（number-clr.js） ---------------- */
function buildNumberChart(box: Box) {
  const colors: [string, string][] = [
    ['蓝色', '#0000FF'], ['红色', '#FF0000'], ['绿色', '#00cc00'], ['白色', '#ffffff'],
    ['黑色', '#000000'], ['紫罗兰', '#EE82EE'], ['橙色', '#FFA500'], ['黄色', '#FFFF00'],
    ['粉色', '#FFC0CB'], ['珊瑚', '#FF7F50'], ['青柠', '#00FF00'], ['浅绿', '#98FB98'],
    ['春绿', '#00FF7F'], ['鸭绿', '#008080'], ['热粉', '#FF69B4'], ['黄', '#ffff00'],
    ['水蓝', '#00ffff'], ['金色', '#ffd700'], ['卡其', '#F0E68C'], ['蓟紫', '#D8BFD8'],
    ['中紫', '#aa00aa'], ['浅蓝', '#ADD8E6'], ['藏青', '#000080'], ['紫色', '#800080'],
    ['小麦', '#F5DEB3'], ['褐黄', '#D2B48C'], ['古董白', '#FAEBD7'], ['银色', '#C0C0C0'],
  ];
  const ranges = ['1-100', '0-99', '100-1', '99-0', '1-100 Up'];
  const widths = ['4', '5', '6', '7', '8', '9', '10', '12', '16'];

  let cells: string[] = new Array(101).fill('#ffffff');
  let pen = 'gold';
  let colMax = 10;
  let range = '1-100';
  let autoNum = 0;

  const wrap = el('div', 'display:flex;flex-wrap:wrap;align-items:flex-start;gap:10px;justify-content:center;');
  const grid = el('div', 'display:grid;flex:1 1 300px;max-width:420px;min-width:220px;border:1px solid #feb;');
  const tools = el('div', 'flex:1 1 260px;max-width:340px;min-width:220px;');

  const clrs = el('div', 'display:flex;flex-wrap:wrap;gap:1px;');
  colors.forEach(([name, hex], i) => {
    const b = el('button', `width:38px;height:30px;padding:0;border:0;border-radius:0;background:${hex};color:${textColor(hex)};font-size:10px;overflow:hidden;`, name);
    b.type = 'button';
    b.title = name;
    b.addEventListener('click', () => {
      pen = hex;
      clrs.querySelectorAll('button').forEach((x) => x.style.outline = '');
      b.style.outline = '3px solid #2f78d8';
    });
    if (hex === 'gold') b.style.outline = '3px solid #2f78d8';
    clrs.appendChild(b);
  });
  tools.appendChild(clrs);

  const controls = el('div', 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:6px;font-size:13px;');
  const select = (label: string, opts: string[], def: string, onChange: (v: string) => void) => {
    const box2 = el('label', 'font-size:13px;');
    box2.appendChild(document.createTextNode(label));
    const s = el('select', 'font-size:13px;padding:1px 4px;border-radius:6px;border:1px solid #99c;background:#eef;color:#6600cc;');
    opts.forEach((o) => {
      const op = el('option', '', o);
      op.value = o;
      if (o === def) op.selected = true;
      s.appendChild(op);
    });
    s.addEventListener('change', () => onChange(s.value));
    box2.appendChild(s);
    return box2;
  };
  controls.appendChild(select('数字表：', ranges, '1-100', (v) => { range = v; drawGrid(); }));
  controls.appendChild(select('自动涂色：', ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], '0', (v) => { autoNum = Math.round(Number(v)); }));
  controls.appendChild(select('宽度：', widths, '10', (v) => { colMax = Number(v); drawGrid(); }));
  tools.appendChild(controls);

  const actions = el('div', 'margin-top:6px;display:flex;gap:6px;');
  actions.appendChild(btn('清空', 'font-size:13px;', () => {
    cells = new Array(101).fill('#ffffff');
    drawGrid();
  }));
  actions.appendChild(btn('打印', 'font-size:13px;', () => {
    const w = window.open('', 'PRINT', 'height=800,width=900');
    if (!w) return;
    w.document.write(`<html><head><title>${document.title}</title></head><body><h1>${document.title}</h1>${grid.outerHTML}</body></html>`);
    w.document.close();
    w.print();
    w.close();
  }));
  tools.appendChild(actions);
  tools.appendChild(copyLine());

  wrap.appendChild(grid);
  wrap.appendChild(tools);
  box.appendChild(wrap);

  const gridNumbers = (): number[] => {
    const out: number[] = [];
    if (range === '1-100') { for (let i = 1; i <= 100; i++) out.push(i); return out; }
    if (range === '0-99') { for (let i = 0; i <= 99; i++) out.push(i); return out; }
    if (range === '100-1') { for (let i = 100; i >= 1; i--) out.push(i); return out; }
    if (range === '99-0') { for (let i = 99; i >= 0; i--) out.push(i); return out; }
    // 1-100 Up：1 在最下一行，往上逐行变大
    const rows = Math.ceil(100 / colMax);
    for (let r = 0; r < rows; r++) {
      const rowIdx = rows - 1 - r;
      for (let c = 0; c < colMax; c++) {
        const n = rowIdx * colMax + c + 1;
        if (n >= 1 && n <= 100) out.push(n);
      }
    }
    return out.slice(0, 100);
  };

  const drawGrid = () => {
    grid.style.gridTemplateColumns = `repeat(${colMax}, minmax(0, 1fr))`;
    grid.innerHTML = '';
    gridNumbers().forEach((n) => {
      const bg = cells[n];
      const cell = el('div', `display:flex;align-items:center;justify-content:center;aspect-ratio:40/33;border:0.5px solid #feb;background:${bg};color:${textColor(bg)};font-size:clamp(10px,2.6vw,17px);cursor:pointer;`, String(n));
      cell.dataset.n = String(n);
      grid.appendChild(cell);
    });
  };

  grid.addEventListener('pointerdown', (ev) => {
    const target = (ev.target as HTMLElement).closest<HTMLElement>('[data-n]');
    if (!target) return;
    ev.preventDefault();
    const paint = (n: number) => {
      if (n < 0 || n > 100) return;
      cells[n] = pen;
      const c = grid.querySelector<HTMLElement>(`[data-n="${n}"]`);
      if (c) {
        c.style.background = pen;
        c.style.color = textColor(pen);
      }
    };
    const n = Number(target.dataset.n);
    paint(n);
    if (autoNum > 0) {
      for (let i = n + autoNum; i <= 100; i += autoNum) paint(i);
    }
  });

  drawGrid();
}

/* ---------------- 2. 按 2 数赛跑（skip-count-2.js） ---------------- */
function buildSkipTwo(box: Box) {
  const W = 460;
  const H = 302;
  const inner = el('div', 'font:20px Arial,sans-serif;');
  const top = 10;

  const label = (left: number, y: number, text: string, width = 180) =>
    el('div', `position:absolute;left:${left}px;top:${y}px;width:${width}px;text-align:center;z-index:3;`, text);

  inner.appendChild(label(230, 1, '按 1 数'));
  const row1 = el('div', `position:absolute;left:0;top:${top}px;width:${W}px;height:120px;z-index:1;`);
  inner.appendChild(row1);
  const ans1 = el('div', 'position:absolute;right:3px;top:35px;width:80px;font:bold 38px/42px Arial,sans-serif;text-align:center;z-index:3;', '0');
  inner.appendChild(ans1);

  inner.appendChild(el('div', `position:absolute;left:0;top:${top + 134}px;width:${W}px;height:2px;background:lightblue;`));

  const goBtn = btn('开始', 'position:absolute;left:160px;top:118px;font:30px/36px Arial;padding:2px 16px;z-index:3;', () => go());
  inner.appendChild(goBtn);

  inner.appendChild(label(230, 150, '按 2 数', 210));
  const row2 = el('div', `position:absolute;left:0;top:${top + 150}px;width:${W}px;height:120px;z-index:1;`);
  inner.appendChild(row2);
  const ans2 = el('div', 'position:absolute;right:3px;top:185px;width:80px;font:bold 38px/42px Arial,sans-serif;text-align:center;z-index:3;', '0');
  inner.appendChild(ans2);

  const win = el('div', 'position:absolute;left:30px;top:165px;width:180px;padding:5px;border-radius:10px;color:gold;font:bold 38px Arial,sans-serif;text-align:center;z-index:4;visibility:hidden;', '赢了！');
  inner.appendChild(win);
  inner.appendChild(copyLine());

  const MARBLE = 25;
  const makeRow = (row: HTMLElement, prefix: string) => {
    const list: HTMLImageElement[] = [];
    for (let i = 0; i < 24; i++) {
      const img = el('img', `position:absolute;left:0;top:0;width:${MARBLE}px;transition:all 1s ease-in-out;`);
      img.src = `/images/numbers/marbles/marble${i % 8}.gif`;
      img.alt = '';
      img.draggable = false;
      row.appendChild(img);
      list.push(img);
    }
    return list;
  };
  const m1 = makeRow(row1, 'm1');
  const m2 = makeRow(row2, 'm2');

  // 左侧 14 颗弹珠的蛇形坐标（3 列 × 4 行）
  const leftSpots: { x: number; y: number }[] = [];
  {
    let x = 3;
    let y = 3;
    let dir = 1;
    for (let i = 0; i < 14; i++) {
      leftSpots.push({ x, y });
      y += MARBLE * dir;
      if (y + MARBLE > 100 || y < 0) {
        dir *= -1;
        y += MARBLE * dir;
        x += MARBLE;
        y += 4;
      }
    }
  }
  const place = (list: HTMLImageElement[], nLt: number, nRt: number) => {
    for (let i = 0; i < 14; i++) {
      const img = list[i];
      if (i < nLt) {
        img.style.opacity = '1';
        img.style.left = `${leftSpots[i].x}px`;
        img.style.top = `${leftSpots[i].y}px`;
      } else if (i < nLt + nRt) {
        const j = i - nLt;
        img.style.opacity = '1';
        img.style.left = `${W / 2 + 3 + (j % 8) * MARBLE}px`;
        img.style.top = `${j < 8 ? 3 : 3 + MARBLE}px`;
      } else {
        img.style.opacity = '0';
      }
    }
  };

  const toCount = 14;
  let lt1 = toCount, rt1 = 0, lt2 = toCount, rt2 = 0;
  let running = false;

  const render = () => {
    place(m1, lt1, rt1);
    place(m2, lt2, rt2);
    ans1.textContent = String(rt1);
    ans2.textContent = String(rt2);
  };

  const advance = () => {
    if (lt1 > 0) { lt1 -= 1; rt1 += 1; }
    if (lt2 > 0) {
      const move = Math.min(lt2, 2);
      lt2 -= move;
      rt2 += move;
    }
    render();
    // 「按 2 数」先到终点就立刻显示「赢了！」
    if (rt2 >= toCount) win.style.visibility = 'visible';
  };

  const go = () => {
    if (running) return;
    if (lt1 === 0) {
      lt1 = toCount; rt1 = 0; lt2 = toCount; rt2 = 0;
    }
    running = true;
    goBtn.style.visibility = 'hidden';
    win.style.visibility = 'hidden';
    // 每次点击先走一步，之后每 1 秒一步
    advance();
    const step = () => {
      if (lt1 === 0) {
        running = false;
        goBtn.style.visibility = 'visible';
        win.style.visibility = 'visible';
        return;
      }
      advance();
      window.setTimeout(step, 1000);
    };
    if (lt1 > 0) window.setTimeout(step, 1000);
    else {
      running = false;
      goBtn.style.visibility = 'visible';
      win.style.visibility = 'visible';
    }
  };

  render();
  fitScaled(box, inner, W, H);
}

/* ---------------- 3. 拖弹珠（skip-count.js） ---------------- */
function buildSkipDrag(box: Box) {
  const W = 460;
  const H = 266;
  const MARBLE = 25;
  const inner = el('div', 'font:15px Arial,sans-serif;');

  const title = el('div', 'position:absolute;left:86px;top:5px;font:27px Arial,sans-serif;z-index:2;', '按 3 数');
  inner.appendChild(title);

  const mk = (text: string, style: string, fn: () => void) => {
    const b = btn(text, style, fn);
    b.style.zIndex = '3';
    inner.appendChild(b);
    return b;
  };
  const newBtn = mk('换一组', 'position:absolute;left:3px;top:5px;', () => reset());
  const upBtn = mk('▲', 'position:absolute;left:274px;top:5px;font-size:12px;', () => { skipN = Math.min(10, skipN + 1); title.textContent = `按 ${skipN} 数`; });
  mk('▼', 'position:absolute;left:244px;top:5px;font-size:12px;', () => { skipN = Math.max(1, skipN - 1); title.textContent = `按 ${skipN} 数`; });
  void newBtn;

  const layer = el('div', 'position:absolute;left:0;top:0;width:100%;height:100%;z-index:1;');
  inner.appendChild(layer);

  const ans = el('div', 'position:absolute;right:53px;top:22px;width:80px;font:bold 38px/42px Arial,sans-serif;text-align:center;z-index:3;', '0');
  inner.appendChild(ans);

  const drop = el('div', 'position:absolute;left:287px;top:65px;width:150px;height:180px;border-radius:20px;background:lightblue;z-index:0;');
  inner.appendChild(drop);

  const done = el('div', 'position:absolute;left:3px;top:45px;width:220px;padding:5px;border-radius:10px;color:gold;font:bold 34px Arial,sans-serif;text-align:center;z-index:4;visibility:hidden;', '完成！');
  inner.appendChild(done);
  const again = mk('再来', 'position:absolute;left:65px;top:100px;font:24px/30px Arial;visibility:hidden;padding:2px 14px;', () => reset());

  const copy = el('div', 'position:absolute;left:3px;bottom:2px;color:#555;font-size:10px;', '© 2021 MathsIsFun.com');
  copy.style.zIndex = '4';
  inner.appendChild(copy);

  let skipN = 3;
  let total = 0;
  let moved = 0;
  const marbles: { img: HTMLImageElement; side: 'L' | 'R' }[] = [];
  for (let i = 0; i < 30; i++) {
    const img = el('img', `position:absolute;width:${MARBLE}px;left:0;top:0;z-index:2;transition:left 0.35s ease,top 0.35s ease;cursor:grab;opacity:0;touch-action:none;`);
    img.src = `/images/numbers/marbles/marble${i % 8}.gif`;
    img.alt = '';
    img.draggable = false;
    layer.appendChild(img);
    marbles.push({ img, side: 'L' });
  }

  const leftSlots: { x: number; y: number }[] = [];
  {
    let x = 5;
    let y = 62;
    let dir = 1;
    for (let i = 0; i < 30; i++) {
      leftSlots.push({ x, y });
      y += MARBLE * dir;
      if (y + MARBLE > 236 || y < 50) {
        dir *= -1;
        y += MARBLE * dir;
        x += MARBLE + 2;
        y = 62;
        if (x + MARBLE > 230) break;
      }
    }
  }
  const rightSlots: { x: number; y: number }[] = [];
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 5; c++) {
      rightSlots.push({ x: 246 + c * MARBLE, y: 62 + r * MARBLE });
    }
  }

  const layout = () => {
    let li = 0;
    let ri = 0;
    marbles.forEach((m, i) => {
      if (i >= total) {
        m.img.style.opacity = '0';
        return;
      }
      m.img.style.opacity = '1';
      if (m.side === 'L') {
        const p = leftSlots[Math.min(li++, leftSlots.length - 1)];
        m.img.style.left = `${p.x}px`;
        m.img.style.top = `${p.y}px`;
      } else {
        const p = rightSlots[Math.min(ri++, rightSlots.length - 1)];
        m.img.style.left = `${p.x}px`;
        m.img.style.top = `${p.y}px`;
      }
    });
    ans.textContent = String(moved);
  };

  const reset = () => {
    total = Math.floor(Math.random() * 11) + 10;
    moved = 0;
    marbles.forEach((m) => { m.side = 'L'; });
    done.style.visibility = 'hidden';
    again.style.visibility = 'hidden';
    layout();
  };

  const scale = fitScaled(box, inner, W, H);

  // 拖拽：按住左侧一颗弹珠拖到右侧蓝框，就把这一颗和它后面的 skipN 颗一起滑到右边
  marbles.forEach((m, idx) => {
    m.img.addEventListener('pointerdown', (ev) => {
      if (m.side !== 'L' || idx < moved || idx >= total) return;
      ev.preventDefault();
      const rect = inner.getBoundingClientRect();
      const s = scale();
      const startX = ev.clientX;
      const startY = ev.clientY;
      const origLeft = parseFloat(m.img.style.left) || 0;
      const origTop = parseFloat(m.img.style.top) || 0;
      m.img.style.transition = 'none';
      m.img.style.cursor = 'grabbing';
      m.img.style.zIndex = '5';

      const move = (e: PointerEvent) => {
        m.img.style.left = `${origLeft + (e.clientX - startX) / s}px`;
        m.img.style.top = `${origTop + (e.clientY - startY) / s}px`;
      };
      const up = (e: PointerEvent) => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        m.img.style.transition = '';
        m.img.style.cursor = 'grab';
        m.img.style.zIndex = '2';
        const x = (e.clientX - rect.left) / s;
        const leftList = marbles.slice(moved, total).filter((x2) => x2.side === 'L');
        const pos = leftList.indexOf(m);
        if (x > 250 && pos >= 0) {
          // 把被拖的这颗排到剩余弹珠的最前面，再一起滑 skipN 颗到右边
          if (pos > 0) {
            const rest = marbles.slice(moved, total);
            rest.splice(pos, 1);
            rest.unshift(m);
            rest.forEach((r, i) => { marbles[moved + i] = r; });
          }
          const take = Math.min(skipN, total - moved);
          for (let i = 0; i < take; i++) marbles[moved + i].side = 'R';
          moved += take;
        }
        layout();
        if (moved >= total && total > 0) {
          done.style.visibility = 'visible';
          again.style.visibility = 'visible';
        }
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    });
  });

  reset();
}

/* ---------------- 4. 数字积木自由玩（number-blocks.js） ---------------- */
function buildNumberBlocks(box: Box) {
  const W = 600;
  const H = 380;
  const TOP = 36;
  const SZ = 20;
  const PALETTE = ['#330099', '#ff9900', '#cece88', '#ccff33', '#993399', '#ff0000', '#00ff00', '#0000ff', '#00ffff', '#ffff00', '#ff00ff', '#006600'];
  const TXT = ['#ff9900', '#330099', '#cc3366', '#993399', '#ccff33', '#00ffff', '#00ff00', '#0000ff', '#000000', '#ff00ff', '#006600', '#ffff00'];

  interface Block { value: number; x: number; y: number; sel: boolean; }
  let blocks: Block[] = [];
  let nHt = 5;
  let pushQ = true;
  let snapQ = false;

  const inner = el('div', 'font:14px Arial,sans-serif;');

  const bar = el('div', `position:absolute;left:3px;top:2px;display:flex;flex-wrap:nowrap;align-items:center;gap:3px;z-index:10;`);
  const addBtn = btn('添加', 'padding:1px 7px;', () => addBlock());
  const numShow = el('span', 'display:inline-block;min-width:26px;padding:1px 8px;text-align:center;font:20px Arial;background:#00bfff;color:#000;', String(nHt));
  const dn = btn('▼', 'font-size:13px;padding:0 6px;', () => { nHt = Math.max(1, nHt - 1); numShow.textContent = String(nHt); });
  const up = btn('▲', 'font-size:13px;padding:0 6px;', () => { nHt = Math.min(10, nHt + 1); numShow.textContent = String(nHt); });
  const sep = el('span', 'margin:0 2px;', '|');
  const delBtn = btn('删除', 'padding:1px 7px;', () => { blocks = blocks.filter((b) => !b.sel); draw(); });
  const joinBtn = btn('合并', 'padding:1px 7px;', () => joinSelected());
  const breakBtn = btn('拆分', 'padding:1px 7px;', () => breakSelected());
  const resetBtn = btn('重置', 'padding:1px 7px;', () => resetBlocks());
  const sep2 = el('span', 'margin:0 2px;', '|');
  const pushBtn = btn('推挤', 'padding:1px 7px;', () => { pushQ = !pushQ; pushBtn.classList.toggle('is-on', pushQ); });
  pushBtn.classList.add('is-on');
  const snapBtn = btn('吸附', 'padding:1px 7px;', () => { snapQ = !snapQ; snapBtn.classList.toggle('is-on', snapQ); });
  bar.append(addBtn, numShow, dn, up, sep, delBtn, joinBtn, breakBtn, resetBtn, sep2, pushBtn, snapBtn);
  inner.appendChild(bar);

  const canvas = el('canvas');
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.cssText = `position:absolute;left:0;top:${TOP}px;width:${W}px;height:${H}px;border-radius:10px;background:#fff;cursor:default;`;
  const ctx = canvas.getContext('2d')!;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  inner.appendChild(canvas);

  const copy = el('div', `position:absolute;left:5px;bottom:0;color:#555;font-size:10px;`, '© 2022 Rod Pierce');
  inner.appendChild(copy);

  fitScaled(box, inner, W, H + TOP + 16);

  const colorOf = (v: number) => PALETTE[v % PALETTE.length];
  const textOf = (v: number) => TXT[v % TXT.length];

  const draw = (selRect?: { x: number; y: number; w: number; h: number }) => {
    ctx.clearRect(0, 0, W, H);
    if (snapQ) {
      ctx.fillStyle = 'rgba(0,0,255,0.35)';
      for (let x = 0; x < W; x += SZ) {
        for (let y = 0; y < H; y += SZ) {
          ctx.beginPath();
          ctx.arc(x + 6, y + 5, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    blocks.forEach((b) => {
      const w = SZ;
      const h = b.value * SZ;
      ctx.fillStyle = colorOf(b.value);
      ctx.fillRect(b.x, b.y, w, h);
      ctx.strokeStyle = b.sel ? '#0055ff' : '#333';
      ctx.lineWidth = b.sel ? 2.5 : 1;
      ctx.strokeRect(b.x + 0.5, b.y + 0.5, w - 1, h - 1);
      if (b.sel) {
        ctx.fillStyle = 'rgba(0,85,255,0.18)';
        ctx.fillRect(b.x, b.y, w, h);
      }
      ctx.fillStyle = textOf(b.value);
      ctx.font = `bold ${Math.min(15, Math.max(10, b.value * 2))}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(b.value), b.x + w / 2, b.y + h / 2);
    });
    if (selRect) {
      ctx.strokeStyle = '#0000ff';
      ctx.lineWidth = 1;
      ctx.strokeRect(selRect.x, selRect.y, selRect.w, selRect.h);
      ctx.fillStyle = 'rgba(0,0,255,0.08)';
      ctx.fillRect(selRect.x, selRect.y, selRect.w, selRect.h);
    }
  };

  const baseY = H - 10;
  const makeInitial = () => {
    blocks = [];
    for (let i = 1; i <= 10; i++) {
      blocks.push({ value: i, x: 24 + (i - 1) * 30, y: baseY - i * SZ, sel: false });
    }
  };

  const resetBlocks = () => {
    makeInitial();
    draw();
  };

  const addBlock = () => {
    // 从左上往右下找一个 20×nHt*20 的空位
    const h = nHt * SZ;
    let spot = { x: 20, y: 20 };
    outer: for (let y = 10; y + h <= H - 5; y += SZ) {
      for (let x = 10; x + SZ <= W - 10; x += SZ) {
        const test = { x, y };
        if (!blocks.some((b) => test.x < b.x + SZ && test.x + SZ > b.x && test.y < b.y + b.value * SZ && test.y + h > b.y)) {
          spot = test;
          break outer;
        }
      }
    }
    blocks.push({ value: nHt, x: spot.x, y: spot.y, sel: false });
    draw();
  };

  const joinSelected = () => {
    const sels = blocks.filter((b) => b.sel);
    if (sels.length < 2) return;
    const total = sels.reduce((s, b) => s + b.value, 0);
    const anchorX = Math.min(...sels.map((b) => b.x));
    const bottom = Math.max(...sels.map((b) => b.y + b.value * SZ));
    blocks = blocks.filter((b) => !b.sel);
    // 合并后自动按 10 切开
    let rest = total;
    let x = anchorX;
    while (rest > 0) {
      const v = Math.min(10, rest);
      blocks.push({ value: v, x, y: bottom - v * SZ, sel: true });
      x += SZ + 2;
      rest -= v;
    }
    draw();
  };

  const breakSelected = () => {
    const sels = blocks.filter((b) => b.sel);
    if (sels.length === 0) return;
    blocks = blocks.filter((b) => !b.sel);
    sels.forEach((b) => {
      if (b.value <= 1) {
        blocks.push(b);
        return;
      }
      const bottom = b.y + b.value * SZ;
      for (let i = 0; i < b.value; i++) {
        blocks.push({ value: 1, x: b.x + i * (SZ + 1), y: bottom - SZ, sel: true });
      }
    });
    draw();
  };

  const point = (ev: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    return { x: ((ev.clientX - rect.left) / rect.width) * W, y: ((ev.clientY - rect.top) / rect.height) * H };
  };

  const hit = (p: { x: number; y: number }) => {
    for (let i = blocks.length - 1; i >= 0; i--) {
      const b = blocks[i];
      if (p.x >= b.x && p.x <= b.x + SZ && p.y >= b.y && p.y <= b.y + b.value * SZ) return b;
    }
    return null;
  };

  canvas.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    canvas.setPointerCapture(ev.pointerId);
    const p0 = point(ev);
    const b = hit(p0);
    if (b) {
      if (!b.sel) {
        blocks.forEach((x) => { x.sel = false; });
        b.sel = true;
      } else if (ev.shiftKey) {
        b.sel = false;
      }
      const offX = p0.x - b.x;
      const offY = p0.y - b.y;
      const moving = b;
      const move = (e: PointerEvent) => {
        const p = point(e);
        moving.x = Math.max(0, Math.min(W - SZ, p.x - offX));
        moving.y = Math.max(0, Math.min(H - moving.value * SZ, p.y - offY));
        draw();
      };
      const up = () => {
        canvas.removeEventListener('pointermove', move);
        canvas.removeEventListener('pointerup', up);
        canvas.removeEventListener('pointercancel', up);
        if (snapQ) {
          moving.x = Math.round(moving.x / SZ) * SZ;
          moving.y = Math.round(moving.y / SZ) * SZ;
        }
        // 推挤：落点与别的积木重叠时，把被压住的积木往右推开
        if (pushQ) {
          let guard = 0;
          let pushed = true;
          while (pushed && guard++ < 40) {
            pushed = false;
            for (const o of blocks) {
              if (o === moving) continue;
              if (moving.x < o.x + SZ && moving.x + SZ > o.x && moving.y < o.y + o.value * SZ && moving.y + moving.value * SZ > o.y) {
                o.x = Math.min(W - SZ, moving.x + SZ + 2);
                pushed = true;
              }
            }
          }
        }
        draw();
      };
      canvas.addEventListener('pointermove', move);
      canvas.addEventListener('pointerup', up);
      canvas.addEventListener('pointercancel', up);
      draw();
    } else {
      // 在空白处拉出矩形，框选积木
      const start = p0;
      let rect = { x: start.x, y: start.y, w: 0, h: 0 };
      const move = (e: PointerEvent) => {
        const p = point(e);
        rect = {
          x: Math.min(start.x, p.x),
          y: Math.min(start.y, p.y),
          w: Math.abs(p.x - start.x),
          h: Math.abs(p.y - start.y),
        };
        draw(rect);
      };
      const up = () => {
        canvas.removeEventListener('pointermove', move);
        canvas.removeEventListener('pointerup', up);
        canvas.removeEventListener('pointercancel', up);
        blocks.forEach((bb) => {
          bb.sel = bb.x + SZ > rect.x && bb.x < rect.x + rect.w && bb.y + bb.value * SZ > rect.y && bb.y < rect.y + rect.h;
        });
        draw();
      };
      canvas.addEventListener('pointermove', move);
      canvas.addEventListener('pointerup', up);
      canvas.addEventListener('pointercancel', up);
    }
  });

  makeInitial();
  draw();
}

/* ---------------- 5. 有理数滑块（rational.js） ---------------- */
function buildRationalSlider(box: Box) {
  const inner = el('div');
  const state = { numer: 1, denom: 3 };

  const fmt = (num: number): string => {
    if (num === Number.POSITIVE_INFINITY || num === Number.NEGATIVE_INFINITY) return 'undefined';
    let s = num.toPrecision(14);
    s = s.replace(/0+$/, '');
    if (s.charAt(s.length - 1) === '.') s = s.slice(0, -1);
    if (Math.abs(Number(s)) < 1e-15) s = '0';
    return s;
  };

  const result = el('div', 'position:absolute;left:93px;top:45px;text-align:left;font:22px arial;width:250px;');

  const update = () => {
    let rat = fmt(state.numer / state.denom);
    if (rat.length > 10) rat = rat.slice(0, rat.length - 1) + '...';
    result.textContent = state.denom === 0 ? 'not rational!' : `= ${rat}`;
  };

  (['numer', 'denom'] as const).forEach((key, i) => {
    const top = i === 0 ? 33 : 84;
    const val = el('div', `position:absolute;left:9px;top:${top - 20}px;width:60px;font:26px arial;text-align:center;`, String(state[key]));
    const range = el('input', `position:absolute;left:80px;top:${top - 14}px;width:200px;height:17px;border:none;padding:2px;`);
    range.type = 'range';
    range.min = '-40';
    range.max = '40';
    range.step = '1';
    range.value = String(state[key]);
    range.addEventListener('input', () => {
      state[key] = Number(range.value);
      val.textContent = range.value;
      update();
    });
    range.addEventListener('change', () => {
      state[key] = Number(range.value);
      val.textContent = range.value;
      update();
    });
    inner.appendChild(val);
    inner.appendChild(range);
  });

  inner.appendChild(el('div', 'position:absolute;left:10px;top:53px;width:60px;border-top:3px solid;'));
  inner.appendChild(result);

  fitScaled(box, inner, 360, 110);
  box.appendChild(copyLine());
  update();
}

/* ---------------- 6. 分数选择器（ani-frac-pick.js） ---------------- */
let fracPickerSeq = 0;

function buildFractionPicker(box: Box) {
  const CX = 92;
  const CY = 92;
  const RAD = 90;
  let shape: 'pizza' | 'circle' | 'square' = 'pizza';
  let denom = 8;
  const sectors: boolean[] = [true];

  const root = el('div', 'position:relative;margin:0 auto;max-width:380px;text-align:center;');

  // 形状切换：披萨 / 圆 / 正方形
  const radioBar = el('div', 'display:inline-block;border:1px solid #fff;border-radius:5px;padding:3px;margin:3px;background:rgba(255,255,255,.5);');
  const group = `mc-frac-typ-${++fracPickerSeq}`;
  const shapeList: ['pizza' | 'circle' | 'square', string][] = [
    ['pizza', '披萨'],
    ['circle', '圆'],
    ['square', '正方形'],
  ];
  shapeList.forEach(([val, label], i) => {
    const radio = el('input');
    radio.type = 'radio';
    radio.name = group;
    radio.id = `${group}-${i}`;
    radio.value = val;
    radio.addEventListener('change', () => {
      shape = val;
      clickLbl.style.visibility = 'hidden';
      update();
    });
    const lab = el('label', '', `${label} `);
    lab.htmlFor = radio.id;
    radioBar.appendChild(radio);
    radioBar.appendChild(lab);
  });
  root.appendChild(radioBar);

  // 图形区（披萨底图 + 可点击切片的画布）
  const shapeWrap = el('div', 'position:relative;display:inline-block;vertical-align:top;width:182px;height:182px;');
  const pizzaImg = el('img', `position:absolute;left:${CX - RAD}px;top:${CY - RAD}px;width:${RAD * 2}px;height:${RAD * 2}px;`);
  pizzaImg.src = '/images/fractions/pizza.svg';
  pizzaImg.alt = '披萨';
  const clickLbl = el('div', 'font:italic 18px Arial;color:#000;position:absolute;left:0;top:0;text-align:right;background-color:#ffffaa;z-index:22;', '点击披萨 ↓');
  const shapeCanvas = el('canvas', 'position:absolute;left:0;top:0;z-index:20;');
  shapeWrap.appendChild(pizzaImg);
  shapeWrap.appendChild(shapeCanvas);
  shapeWrap.appendChild(clickLbl);
  root.appendChild(shapeWrap);

  // 结果分数画布
  const resultWrap = el('div', 'position:relative;display:inline-block;vertical-align:top;width:180px;height:130px;');
  const fracCanvas = el('canvas', 'position:absolute;left:0;top:0;');
  resultWrap.appendChild(fracCanvas);
  root.appendChild(resultWrap);

  // 份数输入 + 上下按钮
  const ctrl = el('div', 'position:relative;display:inline-block;vertical-align:top;height:55px;width:155px;text-align:left;');
  const ctrlLabel = el('div', 'position:absolute;left:5px;top:18px;font:16px arial;color:#6600cc;', '份数：');
  const denInput = el('input', 'position:absolute;left:60px;top:13px;width:45px;text-align:center;font-size:22px;');
  denInput.type = 'text';
  denInput.value = String(denom);
  const upBtn = el('button', 'position:absolute;left:110px;top:0;font-size:14px;z-index:21;', '▲');
  upBtn.type = 'button';
  const dnBtn = el('button', 'position:absolute;left:110px;top:25px;font-size:14px;z-index:21;', '▼');
  dnBtn.type = 'button';
  ctrl.appendChild(ctrlLabel);
  ctrl.appendChild(denInput);
  ctrl.appendChild(upBtn);
  ctrl.appendChild(dnBtn);
  root.appendChild(ctrl);

  const fracWords = el('div', 'font:bold italic 1.2rem Arial;z-index:22;');
  const simpLabel = el('div', 'margin-top:5px;z-index:22;', '最简形式：');
  const simpWords = el('div', 'font:italic 1.2rem Arial;z-index:22;');
  const copy = el('div', 'font:0.7rem Arial;color:#6600cc;margin-top:0.8rem;', '© 2021 MathsIsFun.com v0.852');
  root.appendChild(fracWords);
  root.appendChild(simpLabel);
  root.appendChild(simpWords);
  root.appendChild(copy);
  box.appendChild(root);

  const setupCanvas = (c: HTMLCanvasElement, w: number, h: number) => {
    c.width = w * 2;
    c.height = h * 2;
    c.style.width = `${w}px`;
    c.style.height = `${h}px`;
    const g = c.getContext('2d')!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    return g;
  };
  const shapeCtx = setupCanvas(shapeCanvas, 184, 184);
  const fracCtx = setupCanvas(fracCanvas, 180, 120);

  const cnNum = (n: number): string => {
    const d = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
    if (n < 10) return d[n];
    if (n === 10) return '十';
    if (n < 20) return `十${d[n % 10]}`;
    if (n < 100) {
      const t = Math.floor(n / 10);
      const u = n % 10;
      return `${d[t]}十${u ? d[u] : ''}`;
    }
    return '一百';
  };
  const fracWordsCn = (n: number, d: number): string => {
    if (n === 0) return '零';
    if (d === 1) return `${cnNum(n)}个整块`;
    return `${cnNum(d)}分之${cnNum(n)}`;
  };
  const gcd = (a: number, b: number): number => {
    if (a === 0) return b;
    while (b) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  };

  const readDenom = (): number => {
    const raw = denInput.value.replace(/,/g, '');
    const parsed = parseInt(raw, 10);
    const n = Math.max(1, Math.min(Number.isNaN(parsed) ? 1 : parsed, 100));
    if (raw !== String(n)) denInput.value = String(n);
    return n;
  };

  const drawSectors = (g: CanvasRenderingContext2D, onClr: string, offClr: string): number => {
    let n = 0;
    const dAngle = (2 * Math.PI) / denom;
    let angleNum = 0;
    g.lineWidth = 1;
    g.strokeStyle = 'black';
    for (let k = 0; k < denom; k++) {
      g.beginPath();
      g.moveTo(CX, CY);
      g.arc(CX, CY, RAD, -angleNum, -angleNum - dAngle, true);
      g.lineTo(CX, CY);
      g.stroke();
      if (sectors[k]) {
        g.fillStyle = onClr;
        g.fill();
        n++;
      } else {
        g.fillStyle = offClr;
        g.fill();
      }
      angleNum += dAngle;
    }
    return n;
  };

  const drawRects = (g: CanvasRenderingContext2D, onClr: string, offClr: string): number => {
    let n = 0;
    const lt = CX - RAD;
    const tp = CY - RAD;
    const wd = RAD * 2;
    const dWd = wd / denom;
    g.lineWidth = 1;
    g.strokeStyle = 'black';
    for (let k = 0; k < denom; k++) {
      g.beginPath();
      g.rect(lt + k * dWd, tp, dWd, wd);
      g.stroke();
      if (sectors[k]) {
        g.fillStyle = onClr;
        g.fill();
        n++;
      } else {
        g.fillStyle = offClr;
        g.fill();
      }
    }
    return n;
  };

  const drawFrac = (numer: number, den: number) => {
    const g = fracCtx;
    g.clearRect(0, 0, 180, 120);
    const xp = 105;
    const yp = 60;
    const sz = 50;
    g.fillStyle = '#def';
    g.fillRect(xp - 35, 0, 70, 120);
    g.textAlign = 'center';
    g.font = `bold ${sz}px Arial`;
    g.fillStyle = 'orange';
    g.fillText(String(numer), xp, yp - sz * 0.2);
    g.fillStyle = 'blue';
    g.fillText(String(den), xp, yp + sz * 0.95);
    g.font = `bold ${sz / 4}px Arial`;
    g.textAlign = 'right';
    g.fillStyle = 'orange';
    const ny = yp - sz * 0.2 - sz / 3;
    g.fillText('已有的', xp - 40, ny - 7);
    g.fillText('份数：', xp - 40, ny + 7);
    g.fillStyle = 'blue';
    const dy = yp + sz * 0.95 - sz / 3;
    g.fillText('总共的', xp - 40, dy - 7);
    g.fillText('份数：', xp - 40, dy + 7);
    g.strokeStyle = 'black';
    g.beginPath();
    g.lineWidth = sz / 14;
    g.moveTo(xp - sz * 0.6, yp);
    g.lineTo(xp + sz * 0.6, yp);
    g.stroke();
  };

  const update = () => {
    denom = readDenom();
    const g = shapeCtx;
    g.clearRect(0, 0, 184, 184);
    let numer = 0;
    if (shape === 'pizza') {
      pizzaImg.style.visibility = 'visible';
      numer = drawSectors(g, 'rgba(255,255,255,0.0)', 'rgba(255,255,255,0.85)');
    } else if (shape === 'circle') {
      pizzaImg.style.visibility = 'hidden';
      numer = drawSectors(g, '#8888ff', 'white');
    } else {
      pizzaImg.style.visibility = 'hidden';
      numer = drawRects(g, 'orange', 'white');
    }
    fracWords.textContent = `"${fracWordsCn(numer, denom)}"`;
    const gg = gcd(numer, denom);
    simpWords.textContent = `"${fracWordsCn(numer / gg, denom / gg)}"`;
    drawFrac(numer, denom);
  };

  shapeCanvas.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    const rect = shapeCanvas.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * 184 - CX;
    const y = ((ev.clientY - rect.top) / rect.height) * 184 - CY;
    if (shape === 'square') {
      if (x < -RAD || x > RAD || y < -RAD || y > RAD) return;
      const wd = (RAD * 2) / denom;
      const index = Math.min(denom - 1, Math.max(0, Math.floor((x + RAD) / wd)));
      sectors[index] = !sectors[index];
    } else {
      if (x * x + y * y >= RAD * RAD) return;
      let angle = Math.atan2(-y, x);
      if (angle < 0) angle += 2 * Math.PI;
      const index = Math.min(denom - 1, Math.floor((denom * angle) / (2 * Math.PI)));
      sectors[index] = !sectors[index];
    }
    clickLbl.style.visibility = 'hidden';
    update();
  });

  denInput.addEventListener('keyup', update);
  denInput.addEventListener('input', update);
  upBtn.addEventListener('click', () => {
    const n = readDenom();
    if (n < 100) {
      denInput.value = String(n + 1);
      update();
    }
  });
  dnBtn.addEventListener('click', () => {
    const n = readDenom();
    if (n > 2) {
      denInput.value = String(n - 1);
      update();
    }
  });

  update();
  clickLbl.style.visibility = 'visible';
}

/* ---------------- 分数化简器（原页 numbers/images/fraction-simplify.js） ---------------- */
function buildFractionSimplify(box: Box): void {
  const wrap = el('div', 'display:flex;flex-direction:column;align-items:center;gap:8px;');
  const table = el('table', 'border-collapse:collapse;background:#e1effb;');
  const row1 = el('tr');
  const row2 = el('tr');
  const mkInput = (readonly = false) => {
    const inp = el('input', 'width:64px;text-align:center;font:18px Verdana,sans-serif;padding:3px 2px;border:1px solid #b9d4f0;background:#fff;');
    inp.type = 'text';
    if (readonly) inp.readOnly = true;
    return inp;
  };
  const in1 = mkInput();
  const in2 = mkInput();
  const ans1 = mkInput(true);
  const ans2 = mkInput(true);
  const td1 = el('td', 'padding:3px 6px;');
  td1.appendChild(in1);
  const td2 = el('td', 'padding:3px 6px;');
  td2.appendChild(in2);
  const tdBtn = el('td', 'padding:3px 6px;vertical-align:middle;');
  const goBtn = el('button', 'padding:4px 10px;font:15px Verdana,sans-serif;', '化简 ⇒');
  goBtn.type = 'button';
  tdBtn.appendChild(goBtn);
  const td3 = el('td', 'padding:3px 6px;');
  td3.appendChild(ans1);
  const td4 = el('td', 'padding:3px 6px;');
  td4.appendChild(ans2);
  row1.appendChild(td1);
  tdBtn.rowSpan = 2;
  row1.appendChild(tdBtn);
  row1.appendChild(td3);
  row2.appendChild(td2);
  row2.appendChild(td4);
  table.appendChild(row1);
  table.appendChild(row2);
  wrap.appendChild(table);

  const out = el('div', 'min-height:48px;text-align:center;color:#333;font-size:15px;');
  wrap.appendChild(out);

  const run = () => {
    const a = parseInt(in1.value, 10);
    const b = parseInt(in2.value, 10);
    if (!a || !b || a < 0 || b < 0 || Number.isNaN(a) || Number.isNaN(b)) return;
    let x = a;
    let y = b;
    let r = y % x;
    let gcd = x;
    if (x > y) {
      const t = x;
      x = y;
      y = t;
      r = y % x;
      gcd = x;
    }
    while (r !== 0 && Number.isFinite(r)) {
      y = x;
      x = r;
      r = y % x;
      gcd = x;
    }
    if (x === 0 || !Number.isFinite(gcd) || gcd === 0) return;
    ans1.value = String(a / gcd);
    ans2.value = String(b / gcd);
    const frac = (u: number, v: number) => `<span class="mc-orig-f"><u>${u}</u><em>${v}</em></span>`;
    let html = `最大公因数是 ${gcd}<br><br>`;
    if (gcd === 1) html += '（已经不能再化简）';
    else html += `这个分数化简如下： ${frac(a, b)} &raquo;&raquo; ${frac(a / gcd, b / gcd)}`;
    out.innerHTML = html;
  };
  goBtn.addEventListener('click', run);
  in1.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') run();
  });
  in2.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') run();
  });
  box.appendChild(wrap);
  const copy = copyLine();
  copy.textContent = '© 2024 MathsIsFun.com';
  box.appendChild(copy);
}

/* ---------------- 笔与纸手写动画（原页 images/player.js 的极简重写） ---------------- */
const PEN_ADD_SCRIPT = `lvl 0

clr 0x000000
thk 3
alp 100
char 78 42 1
line 60 63 116 41
char 88 74 3
char 139 55 +
char 181 44 1
line 174 64 216 48
char 196 77 6
start


clr 0x0000ff
line 71 44 74 42~to 77 39~to 80 37~to 82 35~to 85 33~to 88 31~to 92 29~to 95 27~to 98 26~to 100 26
char 58 29 2
line 82 83 86 81~to 88 77~to 92 74~to 94 71~to 97 70~to 99 68~to 102 67~to 105 66~to 108 64~to 111 63~to 113 61~to 116 60
char 116 82 6
char 251 55 =
char 294 41 2
line 290 62 334 45
char 312 77 6
char 353 50 +
char 386 41 1

line 377 60 419 43
char 402 72 6
char 248 123 =
char 297 115 2
char 320 112 +
char 347 114 1
line 281 122 372 122
char 320 150 6
char 396 123 =
char 444 110 3
line 435 130 484 112
char 461 141 6

clr 0xF0A000
line 434 116 437 114~to 439 111~to 444 109~to 447 106~to 450 104~to 452 102~to 456 100~to 460 98~to 464 96~to 468 95~to 470 94
char 474 94 1
line 450 150 453 147~to 456 144~to 458 141~to 461 139~to 463 138~to 467 137~to 470 133~to 473 132~to 477 129~to 479 128~to 482 126
char 486 133 2
char 520 118 =
char 566 105 1
line 554 124 596 108
char 576 140 2`;

const PEN_MULT_SCRIPT = `clr 0x000000
thk 3
alp 100
char 55 37 1
line 42 48 75 48
char 53 77 2
char 92 51 *
char 134 41 2
line 128 51 128 51
line 128 51 163 51
char 137 79 5
clr 0x0000F0
start

char 194 54 =
line 238 48 351 48
char 258 37 1
char 280 34 *
char 307 37 2
char 256 79 2
char 283 75 *
char 309 81 5
char 360 53 =
line 400 48 451 48
char 418 37 2
char 408 78 1
char 424 77 0
clr 0xF0D000
line 411 41 416 37~to 422 33~to 429 29~to 436 26~to 440 23~to 443 21~to 445 20
char 450 39 1
line 407 81 411 80~to 416 78~to 420 76~to 423 74~to 427 72~to 431 71~to 434 70~to 437 69~to 440 68~to 444 67~to 447 65~to 450 65
char 451 80 5
char 500 53 =
char 551 40 1
line 540 49 573 49
char 547 77 5`;

/* 四舍五入页的两段笔和纸动画（原页 numbers/images/round-tens.txt / round-hundredths.txt，
   坐标照原脚本，气泡文字与位名译为中文） */
const PEN_TENS_SCRIPT = `lvl 0

clr 0x0000ff
thk 2
alp 100
char 30 34 十位
char 108 68 7
char 134 67 1
char 155 65 4
char 108 117 7
char 135 116 1
char 155 117 5
start

lvl 1

clr 0x0000F0
thk 2
line 154 29 148 88
bubble 184 43 165 35 4 小于 5
WAIT 2000
bubble 132 77 170 35 所以 1 不变
WAIT 2000

lvl 0
clr 0xffffff
thk 8
line 165 46 156 72
line 162 80 173 54
line 164 52 173 70
line 156 72 163 64
clr 0x0000F0
thk 2
char 156 65 0

lvl 1
clear 1
clr 0x0000F0
thk 2
line 154 88 146 136
bubble 184 94 145 35 5 或更大
WAIT 2000

bubble 128 128 185 35 所以 1 变成 2

lvl 0

clr 0xffffff
thk 8
line 130 107 147 92
line 139 132 144 96
clr 0x0000F0
thk 2
char 131 117 2
clr 0xffffff
thk 8
line 176 98 160 97
line 162 93 161 114
line 170 120 167 104
line 177 111 156 120
clr 0x0000F0
thk 2
char 156 115 0


WAIT 2000
lvl 1
clear 1`;

const PEN_HUNDREDTHS_SCRIPT = `lvl 0

clr fg
thk 2
alp 100
char 46 37 到百分位
char 109 83 1
char 125 82 .
char 133 82 7
char 156 82 2
char 176 81 4
char 203 82 8
char 109 128 1
char 125 128 .
char 133 128 7
char 156 127 2
char 176 128 5
char 200 126 0
start

lvl 1

clr 0x0000F0
thk 2
line 175 54 167 100
bubble 210 59 165 35 4 小于 5
WAIT 2000

bubble 155 89 170 35 所以 2 不变
lvl 0

clr 0xffffff
thk 8
line 187 54 177 94
line 198 82 179 83
line 191 65 184 95
line 206 94 226 69
line 225 57 201 94
line 216 54 196 88
line 220 60 201 91

WAIT 2000

lvl 1
clear 1
clr 0x0000F0
thk 2
line 176 99 164 154
bubble 210 102 145 35 5 或更大
WAIT 2000

bubble 153 135 185 35 所以 2 变成 3
lvl 0

clr 0xffffff
thk 10
line 155 118 166 108
line 161 136 167 105
line 169 136 175 105
clr 0x0000F0
thk 2
char 155 128 3
clr 0xffffff
thk 8
line 196 107 183 109
line 184 104 182 119
line 191 135 186 108
line 194 129 178 128
line 179 146 186 126
line 199 101 200 138
line 208 139 218 100
line 214 99 201 144
line 217 106 196 116

WAIT 2000

lvl 1
clear 1`;

type PenCmd =
  | { t: 'clr'; color: string }
  | { t: 'thk'; n: number }
  | { t: 'alp'; n: number }
  | { t: 'char'; x: number; y: number; ch: string }
  | { t: 'line'; pts: number[] }
  | { t: 'bubble'; x: number; y: number; w: number; h: number; text: string }
  | { t: 'clear'; lvl: number }
  | { t: 'wait'; ms: number };

type PenStep = { cmd: PenCmd; lv: number };

function parsePenScript(src: string): { pre: PenCmd[]; post: PenStep[] } {
  const pre: PenCmd[] = [];
  const post: PenStep[] = [];
  let started = false;
  let lv = 0;
  for (const raw of src.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('//')) continue;
    const sp = line.indexOf(' ');
    const head = (sp < 0 ? line : line.slice(0, sp)).toLowerCase();
    const rest = sp < 0 ? '' : line.slice(sp + 1).trim();
    if (head === 'start') {
      started = true;
      continue;
    }
    if (head === 'lvl') {
      lv = parseInt(rest, 10) || 0;
      continue;
    }
    let cmd: PenCmd | null = null;
    if (head === 'clr') {
      const raw2 = rest.toLowerCase();
      cmd = { t: 'clr', color: raw2 === 'fg' ? '#000000' : '#' + raw2.replace(/^0x/i, '') };
    } else if (head === 'thk') cmd = { t: 'thk', n: parseFloat(rest) };
    else if (head === 'alp') cmd = { t: 'alp', n: parseFloat(rest) };
    else if (head === 'char') {
      const p = rest.split(/\s+/);
      if (p[2] && p[2] !== 'NaN') cmd = { t: 'char', x: parseFloat(p[0]), y: parseFloat(p[1]), ch: p[2] };
    } else if (head === 'line') {
      const nums = rest.replace(/~to/g, ' ').split(/\s+/).map(parseFloat).filter((n) => !Number.isNaN(n));
      cmd = { t: 'line', pts: nums };
    } else if (head === 'bubble') {
      const p = rest.split(/\s+/);
      cmd = { t: 'bubble', x: parseFloat(p[0]), y: parseFloat(p[1]), w: parseFloat(p[2]), h: parseFloat(p[3]), text: p.slice(4).join(' ') };
    } else if (head === 'clear') cmd = { t: 'clear', lvl: parseInt(rest, 10) || 0 };
    else if (head === 'wait') cmd = { t: 'wait', ms: parseFloat(rest) || 0 };
    if (cmd) {
      if (started) post.push({ cmd, lv });
      else pre.push(cmd);
    }
  }
  return { pre, post };
}

function buildPenPaper(box: Box): void {
  const which = box.dataset.pen || 'add';
  const script =
    which === 'mult' ? PEN_MULT_SCRIPT : which === 'tens' ? PEN_TENS_SCRIPT : which === 'hundredths' ? PEN_HUNDREDTHS_SCRIPT : PEN_ADD_SCRIPT;
  const W = which === 'mult' ? 600 : which === 'add' ? 610 : 360;
  const H = which === 'mult' ? 120 : which === 'add' ? 200 : 210;
  const { pre, post } = parsePenScript(script);
  const inner = el('div', '');
  const cv = el('canvas', `width:${W}px;height:${H}px;border:2px solid #eff;border-radius:23px;background:#fff;`);
  cv.width = W;
  cv.height = H;
  inner.appendChild(cv);
  const bar = el('div', 'display:flex;justify-content:center;margin-top:6px;');
  const play = el('button', 'padding:2px 14px;font:14px Arial,sans-serif;', '▶ 播放');
  play.type = 'button';
  bar.appendChild(play);
  inner.appendChild(bar);
  fitScaled(box, inner, W, H + 34);

  const ctx = cv.getContext('2d')!;
  const drawOne = (c: PenCmd, st: { color: string; thk: number; alp: number }) => {
    if (c.t === 'clr') st.color = c.color;
    else if (c.t === 'thk') st.thk = c.n;
    else if (c.t === 'alp') st.alp = c.n;
    else if (c.t === 'line') {
      ctx.save();
      ctx.globalAlpha = st.alp / 100;
      ctx.strokeStyle = st.color;
      ctx.lineWidth = st.thk;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let i = 0; i + 1 < c.pts.length; i += 2) {
        if (i === 0) ctx.moveTo(c.pts[i], c.pts[i + 1]);
        else ctx.lineTo(c.pts[i], c.pts[i + 1]);
      }
      ctx.stroke();
      ctx.restore();
    } else if (c.t === 'char') {
      ctx.save();
      ctx.globalAlpha = st.alp / 100;
      ctx.fillStyle = st.color;
      ctx.font = 'bold 26px "Comic Sans MS", "Marker Felt", "Segoe Print", "Microsoft YaHei", "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(c.ch === '*' ? '×' : c.ch, c.x, c.y + 8);
      ctx.restore();
    } else if (c.t === 'bubble') {
      ctx.save();
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#bbd';
      ctx.beginPath();
      ctx.roundRect(c.x - 3, c.y + 2, c.w, c.h, 5);
      ctx.fill();
      ctx.beginPath();
      ctx.strokeStyle = '#bbb';
      ctx.fillStyle = '#eef0f8';
      ctx.lineWidth = 0.5;
      ctx.roundRect(c.x - 5, c.y, c.w, c.h, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0000ff';
      ctx.font = '16px Arial, "Microsoft YaHei", "PingFang SC", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      const words = c.text.split(' ');
      let lineN = 1;
      let i = 1;
      while (words.length > 0 && i <= words.length) {
        const str = words.slice(0, i).join(' ');
        if (ctx.measureText(str).width > c.w) {
          if (i === 1) i = 2;
          ctx.fillText(words.slice(0, i - 1).join(' '), c.x - 4, c.y + 21 * lineN);
          lineN++;
          words.splice(0, i - 1);
          i = 1;
        } else {
          i++;
        }
      }
      if (i > 0) ctx.fillText(words.join(' '), c.x - 4, c.y + 21 * lineN);
      ctx.restore();
    }
  };

  let step = 0;
  let timer: number | null = null;
  const baseCmds: PenCmd[] = [];
  const overCmds: PenCmd[] = [];
  const render = () => {
    ctx.clearRect(0, 0, W, H);
    const st = { color: '#000', thk: 3, alp: 100 };
    for (const c of pre) drawOne(c, st);
    for (const c of baseCmds) drawOne(c, st);
    for (const c of overCmds) drawOne(c, st);
  };
  render();
  const stop = () => {
    if (timer !== null) window.clearTimeout(timer);
    timer = null;
  };
  const apply = (s: PenStep): number => {
    const c = s.cmd;
    if (c.t === 'clear') {
      if (c.lvl === 0) baseCmds.length = 0;
      else overCmds.length = 0;
      return 420;
    }
    if (c.t === 'wait') return c.ms;
    if (c.lv === 0) baseCmds.push(c);
    else overCmds.push(c);
    if (c.t === 'bubble') return Math.max(420, 200 * c.text.length);
    return 420;
  };
  const tick = () => {
    if (step >= post.length) {
      stop();
      play.textContent = '↺ 重播';
      return;
    }
    const s = post[step++];
    const delay = apply(s);
    render();
    if (step >= post.length) {
      stop();
      play.textContent = '↺ 重播';
      return;
    }
    timer = window.setTimeout(() => {
      timer = null;
      tick();
    }, delay);
  };
  play.addEventListener('click', () => {
    if (timer !== null) {
      stop();
      play.textContent = '▶ 播放';
      return;
    }
    if (step >= post.length) {
      step = 0;
      baseCmds.length = 0;
      overCmds.length = 0;
      render();
    }
    play.textContent = '⏸ 暂停';
    tick();
  });
}

/* ---------------- 小数变化器（原页 numbers/images/decimal-chg.js） ---------------- */
function buildDecimalChg(box: Box): void {
  const CN_DIGITS = '零一二三四五六七八九';
  const units = ['', '十', '百', '千'];
  const big = ['', '万', '亿', '万亿'];
  const conv4 = (g: string): string => {
    let out = '';
    let zero = false;
    for (let i = 0; i < g.length; i++) {
      const d = Number(g[i]);
      const pos = g.length - 1 - i;
      if (d === 0) zero = true;
      else {
        if (zero && out !== '') out += '零';
        zero = false;
        out += CN_DIGITS[d] + units[pos];
      }
    }
    return out;
  };
  const cnInt = (raw: string): string => {
    const s = raw.replace(/^0+/, '');
    if (s === '') return raw === '' ? '' : '零';
    const groups: string[] = [];
    let rest = s;
    while (rest.length > 0) {
      groups.unshift(rest.slice(-4));
      rest = rest.slice(0, -4);
    }
    let res = '';
    let needZero = false;
    for (let i = 0; i < groups.length; i++) {
      const g = groups[i];
      const gi = groups.length - 1 - i;
      const part = conv4(g);
      if (part === '') {
        if (res !== '') needZero = true;
        continue;
      }
      if (res !== '' && (needZero || /^0/.test(g))) res += '零';
      res += part + (big[gi] || '');
      needZero = false;
    }
    if (res.startsWith('一十')) res = res.slice(1);
    return res;
  };
  const cnRead = (val: string): string => {
    const t = val.trim();
    if (t === '') return '';
    if (isNaN(Number(t))) return '0';
    let neg = '';
    let body = t;
    if (body.startsWith('-')) {
      neg = '负';
      body = body.slice(1);
    }
    const parts = body.split('.');
    const intRaw = parts[0];
    const decRaw = parts.slice(1).join('.');
    let out = cnInt(intRaw);
    if (decRaw.length > 0) {
      out += '点' + [...decRaw].map((c) => (/[0-9]/.test(c) ? CN_DIGITS[Number(c)] : c)).join('');
    }
    return neg + out;
  };

  const root = el('div', 'position:relative;text-align:center;margin:0 auto;max-width:360px;border-radius:20px;padding:4px 0;');
  const input = el('input', 'font-size:1.2rem;width:220px;max-width:80%;z-index:2;color:#0000ff;background-color:#f0f8ff;text-align:center;border-radius:10px;padding:2px 6px;border:1px solid #9cc;');
  input.type = 'text';
  input.value = '3.1416';
  input.setAttribute('aria-label', '输入一个小数');

  const row = el('div', 'position:relative;font:0.7rem Arial;color:#6600cc;margin-top:0.3rem;display:flex;justify-content:center;gap:10px;');
  const words = el('div', 'font:1.2rem Arial,"Microsoft YaHei",sans-serif;margin-top:0.3rem;min-height:1.6em;');
  const copy = el('div', 'font:0.7rem Arial;color:#6600cc;margin-top:0.3rem;', '© 2021 MathsIsFun.com v0.82');

  const update = () => {
    words.textContent = cnRead(input.value);
  };
  const mult10 = () => {
    const was = input.value;
    const bits = was.split('.');
    let s: string;
    if (bits.length <= 1) s = was + '0';
    else if (bits[1].length === 0) s = bits[0] + '0';
    else s = bits[0] + bits[1].charAt(0) + '.' + bits[1].slice(1);
    s = s.replace(/^0+/, '');
    input.value = s;
    update();
  };
  const div10 = () => {
    const was = input.value;
    const bits = was.split('.');
    if (bits[0].length === 0) bits[0] = '0';
    let s: string;
    if (bits.length === 1) s = was.slice(0, was.length - 1) + '.' + was.charAt(was.length - 1);
    else s = bits[0].slice(0, bits[0].length - 1) + '.' + bits[0].charAt(bits[0].length - 1) + bits[1];
    input.value = s;
    update();
  };
  const mulBtn = el('button', 'font-size:14px;', '× 10');
  mulBtn.type = 'button';
  mulBtn.addEventListener('click', mult10);
  const divBtn = el('button', 'font-size:14px;', '÷ 10');
  divBtn.type = 'button';
  divBtn.addEventListener('click', div10);

  row.appendChild(mulBtn);
  row.appendChild(divBtn);
  root.appendChild(input);
  root.appendChild(row);
  root.appendChild(words);
  root.appendChild(copy);
  box.appendChild(root);
  input.addEventListener('input', update);
  update();
}

/* ---------------- 可缩放数轴（原页 numbers/images/number-zoom.js 的重写） ---------------- */
function buildNumberZoom(box: Box): void {
  const H = 140;
  const LN_Y = 40;
  const ARROW = 30;
  const EDGE = 60;
  const a0 = parseFloat(box.dataset.xmin || '');
  const b0 = parseFloat(box.dataset.xmax || '');
  const initA = Number.isFinite(a0) ? a0 : -2;
  const initB = Number.isFinite(b0) ? b0 : 2;
  let a = initA;
  let b = initB;

  let numsQ = true;
  let ticksQ = true;
  let fracsQ = false;
  let zoomIn = true;
  let keyCount = 0;
  let pressing = false;
  let shiftDown = false;
  let currX = 0;
  let raf = 0;
  let zoomCount = 0;
  let moveCount = 0;
  const RED = '#cc0000';
  const BLUE = '#0000cc';

  const root = el('div', 'position:relative;margin:0 auto;text-align:left;');
  root.tabIndex = 0;
  root.style.outline = 'none';
  const stage = el('div', 'position:relative;border-radius:20px;overflow:hidden;');
  const canvas = el('canvas', 'display:block;');
  const ctx = canvas.getContext('2d')!;
  stage.appendChild(canvas);
  root.appendChild(stage);

  // 右下角：keys 计数 + 放大/缩小 + 重置 + 齿轮选项
  const ctrl = el('div', 'position:absolute;right:9px;bottom:8px;display:flex;align-items:center;gap:4px;');
  const keyLbl = el('span', 'font:bold 12px Arial;color:#000;', 'keys: 0');
  const zoomBtn = el('button', '', '放大');
  zoomBtn.type = 'button';
  const resetBtn = el('button', '', '重置');
  resetBtn.type = 'button';
  const gearBtn = el('button', 'padding:1px 3px;border:0;background:transparent;');
  gearBtn.type = 'button';
  gearBtn.setAttribute('aria-label', '选项');
  const gearImg = el('img', 'width:22px;height:22px;vertical-align:middle;');
  gearImg.src = '/images/style/gear.svg';
  gearImg.alt = '选项';
  gearBtn.appendChild(gearImg);
  ctrl.appendChild(keyLbl);
  ctrl.appendChild(zoomBtn);
  ctrl.appendChild(resetBtn);
  ctrl.appendChild(gearBtn);
  stage.appendChild(ctrl);

  const optPop = el('div', 'position:absolute;left:50%;top:70px;transform:translateX(-50%);display:none;gap:4px;padding:5px 8px;border:1px solid #b9d4f0;border-radius:10px;background:rgba(255,255,255,.95);z-index:5;');
  const mkToggle = (txt: string, on: () => boolean, flip: () => void): HTMLButtonElement => {
    const btn = el('button', '', txt);
    btn.type = 'button';
    btn.classList.toggle('is-on', on());
    btn.addEventListener('click', () => {
      flip();
      btn.classList.toggle('is-on', on());
      draw();
    });
    return btn;
  };
  optPop.appendChild(mkToggle('数字', () => numsQ, () => { numsQ = !numsQ; }));
  optPop.appendChild(mkToggle('刻度', () => ticksQ, () => { ticksQ = !ticksQ; }));
  optPop.appendChild(mkToggle('分数', () => fracsQ, () => { fracsQ = !fracsQ; }));
  const closeBtn = el('button', '', '✘');
  closeBtn.type = 'button';
  closeBtn.addEventListener('click', () => { optPop.style.display = 'none'; });
  optPop.appendChild(closeBtn);
  stage.appendChild(optPop);

  const copy = el('div', 'position:absolute;left:8px;bottom:3px;font:11px Arial;color:#333;pointer-events:none;', '© 2026 Rod Pierce v0.805');
  stage.appendChild(copy);
  box.appendChild(root);

  let W = 700;
  const gcdInt = (x: number, y: number): number => {
    let p = Math.abs(x);
    let q = Math.abs(y);
    while (q) {
      const t = p % q;
      p = q;
      q = t;
    }
    return p || 1;
  };
  const fmtTick = (v: number, dec: number): string => {
    if (dec <= 0) return String(Math.round(v));
    let s = v.toFixed(dec);
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    if (s === '-0') s = '0';
    return s;
  };
  const niceStep = (raw: number): { major: number; minor: number } => {
    const exp = Math.floor(Math.log10(raw));
    const base = raw / Math.pow(10, exp);
    let m = 10;
    if (base <= 1) m = 1;
    else if (base <= 2) m = 2;
    else if (base <= 5) m = 5;
    const major = m * Math.pow(10, exp);
    const minor = major / (m === 2 ? 4 : 5);
    return { major, minor };
  };

  // 把小数刻度画成带分数（整数部分 + 竖排分数），照原站「Fractions」选项
  const drawFrac = (v: number, x: number, y: number) => {
    let whole = Math.trunc(v);
    let frac = Math.abs(v - whole);
    const negQ = v < 0;
    if (frac < 1e-9) {
      ctx.fillText(String(whole), x, y + 8);
      return;
    }
    let den = 1000000;
    let num = Math.round(frac * den);
    const g = gcdInt(num, den);
    num /= g;
    den /= g;
    const sx = whole === 0 ? x : x + 10;
    if (whole !== 0) ctx.fillText((negQ ? '-' : '') + Math.abs(whole), x - 14, y + 8);
    ctx.font = '13px Arial';
    ctx.fillText(String(num), sx, y - 1);
    ctx.strokeStyle = ctx.fillStyle;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(sx - 11, y + 2);
    ctx.lineTo(sx + 11, y + 2);
    ctx.stroke();
    ctx.fillText(String(den), sx, y + 13);
    ctx.font = '15px Arial';
  };

  const draw = () => {
    const range = b - a;
    if (!(range > 0) || !Number.isFinite(range)) return;
    ctx.clearRect(0, 0, W, H);
    const px = (v: number) => ((v - a) / range) * W;

    const { major, minor } = niceStep((range * 80) / W);
    const dec = Math.max(0, -Math.floor(Math.log10(major) + 1e-9));
    const decMinor = Math.max(0, -Math.floor(Math.log10(minor) + 1e-9));
    const ratio = Math.round(major / minor);
    const k0 = Math.ceil(a / minor - 1e-9);
    const k1 = Math.floor(b / minor + 1e-9);

    const ticks: { v: number; x: number; major: boolean; str: string }[] = [];
    for (let k = k0; k <= k1 && ticks.length < 400; k++) {
      let v = k * minor;
      if (Math.abs(v) < minor * 1e-9) v = 0;
      const isMajor = ((k % ratio) + ratio) % ratio === 0;
      ticks.push({ v, x: px(v), major: isMajor, str: fmtTick(v, isMajor ? dec : decMinor) });
    }

    let lenSum = 0;
    for (const t of ticks) if (t.major) lenSum += t.str.length;

    let lblUpQ = true;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    let minV = Infinity;
    let maxV = -Infinity;
    let zeroPx = -999;

    for (const t of ticks) {
      if (t.x < ARROW || t.x > W - ARROW) continue;
      if (t.v > maxV) maxV = t.v;
      if (t.v < minV) minV = t.v;
      ctx.font = '15px Arial';
      let clr = t.v < 0 ? RED : BLUE;
      if (t.v === 0) {
        zeroPx = t.x;
        ctx.font = '22px Arial';
        clr = '#111111';
      }
      ctx.strokeStyle = clr;
      ctx.fillStyle = clr;
      let tickHt = 8;
      if (t.major) {
        ctx.lineWidth = 2;
        tickHt = 12;
        if (numsQ) {
          if (lenSum > 50) {
            const lastChr = t.str.replace(/0+$/, '').slice(-1);
            lblUpQ = Number(lastChr) % 2 === 0;
          }
          const txtY = lblUpQ ? 35 : 55;
          if (fracsQ && t.v !== 0 && !Number.isInteger(t.v)) {
            drawFrac(t.v, t.x, LN_Y + (lblUpQ ? 14 : 34));
          } else {
            ctx.fillText(t.str, t.x, LN_Y + txtY);
          }
        }
      } else {
        ctx.lineWidth = 1;
      }
      if (ticksQ) {
        ctx.beginPath();
        ctx.moveTo(t.x, LN_Y - tickHt);
        ctx.lineTo(t.x, LN_Y + tickHt);
        ctx.stroke();
      }
    }

    if (zeroPx === -999) {
      if (maxV < 0) zeroPx = W;
      if (minV > 0) zeroPx = -1;
    }
    const lnLt = ARROW;
    const lnRt = W - ARROW;
    ctx.lineWidth = 5;
    if (zeroPx > lnLt) {
      ctx.strokeStyle = RED;
      ctx.beginPath();
      ctx.moveTo(lnLt, LN_Y);
      ctx.lineTo(Math.min(zeroPx, lnRt), LN_Y);
      ctx.stroke();
    }
    if (zeroPx < lnRt) {
      ctx.strokeStyle = BLUE;
      ctx.beginPath();
      ctx.moveTo(Math.max(zeroPx, lnLt), LN_Y);
      ctx.lineTo(lnRt, LN_Y);
      ctx.stroke();
    }
    ctx.fillStyle = zeroPx > lnLt ? RED : BLUE;
    ctx.beginPath();
    ctx.moveTo(0, LN_Y);
    ctx.lineTo(ARROW, LN_Y - 12.5);
    ctx.lineTo(ARROW, LN_Y + 12.5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = zeroPx > lnRt ? RED : BLUE;
    ctx.beginPath();
    ctx.moveTo(W, LN_Y);
    ctx.lineTo(W - ARROW, LN_Y - 12.5);
    ctx.lineTo(W - ARROW, LN_Y + 12.5);
    ctx.closePath();
    ctx.fill();
  };

  const zoomAt = (rel: number, factor: number) => {
    const r = Math.max(0, Math.min(1, rel));
    const anchor = a + r * (b - a);
    const nr = (b - a) * factor;
    a = anchor - r * nr;
    b = anchor + (1 - r) * nr;
  };
  const moveBy = (frac: number) => {
    const d = (b - a) * frac;
    a += d;
    b += d;
  };

  const step = () => {
    raf = 0;
    let more = false;
    if (pressing) {
      more = true;
      if (currX < EDGE || currX > W - EDGE) {
        moveBy(currX < EDGE ? -(EDGE - currX) * 0.0006 : (currX - (W - EDGE)) * 0.0006);
      } else {
        const rel = (currX - 25) / W;
        zoomAt(rel, shiftDown || !zoomIn ? 1.02 : 0.98);
      }
    }
    if (zoomCount > 0) {
      zoomCount--;
      zoomAt((currX - 25) / W, 1.02);
      more = true;
    } else if (zoomCount < 0) {
      zoomCount++;
      zoomAt((currX - 25) / W, 0.98);
      more = true;
    }
    if (moveCount > 0) {
      moveCount--;
      moveBy(0.015);
      more = true;
    } else if (moveCount < 0) {
      moveCount++;
      moveBy(-0.015);
      more = true;
    }
    draw();
    if (more) raf = requestAnimationFrame(step);
  };
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(step);
  };
  const reset = () => {
    a = initA;
    b = initB;
    keyCount = 0;
    zoomCount = 0;
    moveCount = 0;
    keyLbl.textContent = 'keys: 0';
    draw();
  };

  const cssX = (ev: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    return ((ev.clientX - rect.left) * W) / (rect.width || W);
  };
  canvas.addEventListener('pointerdown', (ev) => {
    canvas.setPointerCapture(ev.pointerId);
    pressing = true;
    shiftDown = ev.shiftKey;
    currX = cssX(ev);
    root.focus({ preventScroll: true });
    kick();
    ev.preventDefault();
  });
  canvas.addEventListener('pointermove', (ev) => {
    currX = cssX(ev);
    shiftDown = ev.shiftKey;
  });
  canvas.addEventListener('pointerup', (ev) => {
    pressing = false;
    shiftDown = ev.shiftKey;
  });
  canvas.addEventListener('pointercancel', () => {
    pressing = false;
  });
  canvas.addEventListener(
    'wheel',
    (ev) => {
      currX = cssX(ev as unknown as PointerEvent);
      zoomCount += ev.deltaY > 0 ? 2 : -2;
      kick();
      ev.preventDefault();
    },
    { passive: false },
  );
  root.addEventListener('keydown', (ev) => {
    let valid = true;
    switch (ev.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        zoomCount = -4;
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        zoomCount = 4;
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        moveCount = -4;
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        moveCount = 4;
        break;
      case '0':
        reset();
        return;
      default:
        valid = false;
    }
    if (valid) {
      keyCount++;
      keyLbl.textContent = `keys: ${keyCount}`;
      ev.preventDefault();
      kick();
    }
  });
  zoomBtn.addEventListener('click', () => {
    zoomIn = !zoomIn;
    zoomBtn.textContent = zoomIn ? '放大' : '缩小';
  });
  resetBtn.addEventListener('click', reset);
  gearBtn.addEventListener('click', () => {
    optPop.style.display = optPop.style.display === 'none' || !optPop.style.display ? 'flex' : 'none';
  });

  const setup = () => {
    W = Math.max(220, Math.min(700, box.clientWidth || 700));
    canvas.width = W * 2;
    canvas.height = H * 2;
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    draw();
  };
  window.addEventListener('resize', setup);
  setup();
}

/* ---------------- 有效数字计算器（原页 numbers/images/round-sig.js） ---------------- */
function buildSigCalc(box: Box): void {
  const maxDig = 15;
  const root = el('div', 'position:relative;text-align:center;margin:0 auto;max-width:360px;');
  const mkLabel = (t: string) => el('span', 'font-size:0.95rem;margin-right:6px;', t);
  const mkInput = (val: string, w: string) => {
    const inp = el(
      'input',
      `width:${w};text-align:center;font-size:1.05rem;color:#0000ff;background-color:#f0f8ff;border:1px solid #9cc;border-radius:10px;padding:2px 6px;`,
    );
    inp.type = 'text';
    inp.value = val;
    return inp;
  };

  const numRow = el('div', 'margin:4px 0;');
  const numIn = mkInput('3.1416', '130px');
  numIn.setAttribute('aria-label', '数字');
  numRow.appendChild(mkLabel('数字：'));
  numRow.appendChild(numIn);

  const sigRow = el('div', 'margin:4px 0;');
  const sigIn = mkInput('2', '60px');
  sigIn.setAttribute('aria-label', '有效数字位数');
  sigRow.appendChild(mkLabel('有效数字：'));
  sigRow.appendChild(sigIn);

  const btnRow = el('div', 'margin:4px 0;');
  const dn = el('button', 'margin:0 6px;padding:2px 12px;font-size:14px;', '▼');
  dn.type = 'button';
  const up = el('button', 'margin:0 6px;padding:2px 12px;font-size:14px;', '▲');
  up.type = 'button';
  btnRow.appendChild(dn);
  btnRow.appendChild(up);

  const ansWrap = el('div', 'margin:8px 0;');
  const ans = el(
    'span',
    'display:inline-block;min-width:160px;padding:2px 10px;font-size:1.3rem;border:1px solid #ccd;border-radius:10px;background:#f8f9ff;',
  );
  ansWrap.appendChild(ans);
  const copy = el('div', 'font:0.7rem Arial;color:#6600cc;margin-top:0.5rem;', '© 2021 MathsIsFun.com v0.77');

  const getNum = (): number => Number(numIn.value.replace(/,/g, ''));
  const getSig = (): number => {
    let n = parseInt(sigIn.value.replace(/,/g, ''), 10);
    if (Number.isNaN(n)) n = 1;
    if (n < 1) n = 1;
    if (n > maxDig) n = maxDig;
    sigIn.value = String(n);
    return n;
  };
  const onChg = () => {
    const v = getNum();
    if (Number.isNaN(v)) {
      ans.textContent = '';
      return;
    }
    let vsig = v.toPrecision(getSig());
    if (vsig.indexOf('e') >= 0) vsig = String(Number(vsig));
    ans.textContent = vsig;
  };
  numIn.addEventListener('input', onChg);
  numIn.addEventListener('change', onChg);
  sigIn.addEventListener('input', onChg);
  sigIn.addEventListener('change', onChg);
  dn.addEventListener('click', () => {
    const n = getSig();
    if (n > 1) {
      sigIn.value = String(n - 1);
      onChg();
    }
  });
  up.addEventListener('click', () => {
    const n = getSig();
    if (n < maxDig) {
      sigIn.value = String(n + 1);
      onChg();
    }
  });

  root.appendChild(numRow);
  root.appendChild(sigRow);
  root.appendChild(btnRow);
  root.appendChild(ansWrap);
  root.appendChild(copy);
  box.appendChild(root);
  onChg();
}

/* ---------------- 百分比方格（原页 ani-pct.js） ---------------- */
function buildAniPct(box: Box): void {
  const WD = 150;
  const HT = 150;
  const R = 2;
  const wrap = el(
    'div',
    'position:relative;width:160px;height:190px;margin:8px auto;border:2px solid #dbe9ff;border-radius:1.4rem;box-sizing:content-box;',
  );
  const can = el('canvas', 'position:absolute;left:0;top:0;width:150px;height:150px;touch-action:none;');
  can.width = WD * R;
  can.height = HT * R;
  const label = el('div', 'position:absolute;top:155px;left:50px;font-size:1.5rem;line-height:1.2;');
  label.textContent = '25%';
  wrap.appendChild(can);
  wrap.appendChild(label);
  box.appendChild(wrap);

  const ctx = can.getContext('2d')!;
  ctx.setTransform(R, 0, 0, R, 0, 0);

  const setPct = (pct: number): void => {
    const p = Math.max(0, Math.min(100, Math.floor(pct)));
    label.textContent = p + '%';
    ctx.clearRect(0, 0, WD, HT);
    const nTen = Math.floor(p / 10);
    const nUnit = p - nTen * 10;
    ctx.beginPath();
    ctx.fillStyle = '#FFFF88';
    ctx.rect(0, 0, WD, (HT * nTen) / 10);
    ctx.rect(0, (HT * nTen) / 10, (WD * nUnit) / 10, HT / 10);
    ctx.fill();
    ctx.beginPath();
    ctx.strokeStyle = '#444444';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      ctx.moveTo((i * WD) / 10, 0);
      ctx.lineTo((i * WD) / 10, HT);
      ctx.moveTo(0, (i * HT) / 10);
      ctx.lineTo(WD, (i * HT) / 10);
    }
    ctx.stroke();
  };

  const onMove = (ev: PointerEvent): void => {
    const rect = can.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    const nUnit = Math.floor(Math.min((10 * x) / WD + 1, 10));
    const nTen = Math.floor(Math.min((10 * y) / HT, 9));
    setPct(nTen * 10 + nUnit);
  };
  can.addEventListener('pointermove', onMove);
  can.addEventListener('pointerdown', (ev) => {
    onMove(ev);
  });

  setPct(25);
}

/* ---------------- 用百分比（原页 percentage.js） ---------------- */
function buildPercentSlider(box: Box): void {
  const W = 440;
  const H = 130;
  const inner = el('div', '');
  fitScaled(box, inner, W, H);

  const row = el('div', 'position:absolute;left:0;top:4px;width:100%;text-align:center;font-size:0.95rem;');
  const lab1 = el('span', 'margin-right:4px;', '当 100% =');
  const origIn = el(
    'input',
    'width:100px;text-align:center;font-size:1.05rem;color:#0000ff;background-color:#f0f8ff;border:1px solid #9cc;border-radius:10px;padding:2px 6px;margin:0 4px;',
  );
  origIn.type = 'text';
  origIn.value = '80';
  origIn.setAttribute('aria-label', '100% 对应的数');
  const lab2 = el('span', 'margin-left:4px;', '则');
  row.appendChild(lab1);
  row.appendChild(origIn);
  row.appendChild(lab2);

  const can = el('canvas', 'position:absolute;left:0;top:30px;width:440px;height:100px;');
  can.width = W * 2;
  can.height = H * 2;
  const ctx = can.getContext('2d')!;
  ctx.setTransform(2, 0, 0, 2, 0, 0);

  const val = el(
    'div',
    'position:absolute;top:49px;left:30px;font:1.2rem Arial;text-align:center;white-space:nowrap;color:#1a1a1a;background-color:hsl(50,100%,95%);border:1px solid hsl(214,100%,84%);border-radius:0.6rem;padding:3px;',
    '',
  );

  const sld = el('input', 'position:absolute;left:20px;top:90px;width:400px;');
  sld.type = 'range';
  sld.min = '0';
  sld.max = '200';
  sld.step = '1';
  sld.value = '75';
  sld.setAttribute('aria-label', '百分比滑块');

  inner.appendChild(row);
  inner.appendChild(can);
  inner.appendChild(val);
  inner.appendChild(sld);

  const fmt = (num: number, digits: number): string => {
    if (num === Number.POSITIVE_INFINITY || num === Number.NEGATIVE_INFINITY) return 'undefined';
    let n = Number(num.toPrecision(digits));
    if (Math.abs(n) < 1e-15) n = 0;
    return String(n);
  };

  const onSldChg = (): void => {
    const origVal = Number(origIn.value);
    const pctVal = Number(sld.value);
    let xpos = pctVal * 2 - 30;
    xpos = Math.max(xpos, 0);
    xpos = Math.min(xpos, 310);
    val.style.left = xpos + 'px';
    val.textContent = pctVal + '% = ' + fmt((pctVal * origVal) / 100, 12);
    ctx.clearRect(0, 0, W, H);
    ctx.beginPath();
    ctx.fillStyle = '#aaccff';
    ctx.rect(25, 80, pctVal * 1.97, 25);
    ctx.fill();
    if (Number.isNaN(origVal) || Number.isNaN(pctVal)) val.textContent = '';
  };
  origIn.addEventListener('input', onSldChg);
  origIn.addEventListener('change', onSldChg);
  sld.addEventListener('input', onSldChg);
  sld.addEventListener('change', onSldChg);

  onSldChg();
}

/* ---------------- 涨跌互换计算器（原页 percent-chg.js v0.83） ---------------- */
function buildPctChg(box: Box): void {
  const digN = 5;
  const inpCss =
    'width:120px;margin:2px;text-align:center;font-size:1rem;color:#0000ff;background-color:#f0f8ff;border:1px solid #9cc;border-radius:10px;padding:2px 6px;';

  const root = el('div', 'position:relative;width:360px;max-width:100%;margin:8px auto 4px;');
  const bold = el('div', 'font:700 16px Arial,sans-serif;text-align:center;');

  const riseIn = el('input', inpCss);
  riseIn.type = 'text';
  riseIn.setAttribute('aria-label', '上涨百分比');
  const fallIn = el('input', inpCss);
  fallIn.type = 'text';
  fallIn.setAttribute('aria-label', '下跌百分比');

  bold.appendChild(document.createTextNode('上涨百分比：'));
  bold.appendChild(riseIn);
  bold.appendChild(el('br'));
  bold.appendChild(document.createTextNode(' 下跌百分比：'));
  bold.appendChild(fallIn);
  bold.appendChild(el('br'));
  bold.appendChild(el('br'));

  const note = el('div', 'font-size:0.85rem;color:#555;text-align:center;', `（保留 ${digN} 位有效数字）`);
  const copy = el('div', 'font:0.7rem Arial;color:#6600cc;text-align:center;margin-top:4px;', '© 2022 Rod Pierce  v0.83');

  root.appendChild(bold);
  root.appendChild(note);
  root.appendChild(copy);
  box.appendChild(root);

  const fmtN = (num: number, n: number): string => {
    if (num === Number.POSITIVE_INFINITY || num === Number.NEGATIVE_INFINITY) return 'undefined';
    const numAsString = num.toString();
    if (numAsString.replace('.', '').length > n) {
      let truncNum = Number(num.toPrecision(n));
      if (truncNum.toString().includes('e')) return truncNum.toFixed(n - 1) + '...';
      return truncNum + '...';
    }
    return numAsString;
  };
  const riseToFall = (): void => {
    const val = parseFloat(riseIn.value);
    fallIn.value = fmtN(val / (1 + val / 100), digN) + '%';
  };
  const fallToRise = (): void => {
    const val = parseFloat(fallIn.value);
    riseIn.value = fmtN(val / (1 - val / 100), digN) + '%';
  };
  riseIn.addEventListener('input', riseToFall);
  riseIn.addEventListener('change', riseToFall);
  fallIn.addEventListener('input', fallToRise);
  fallIn.addEventListener('change', fallToRise);
}

/* ---------------- 比的滑块（原页 numbers/images/ratio-slider.js v0.92） ---------------- */
function buildRatioSlider(box: Box): void {
  const W = 420;
  const H = 270;
  const SLIDER_WD = 360;
  const DRAW_LT = 25;
  const DRAW_TP = 20;
  const BOX_HT = 25;
  const inner = el('div', '');
  fitScaled(box, inner, W, H);

  const can = el('canvas', 'position:absolute;left:0;top:0;width:420px;height:270px;');
  can.width = W * 2;
  can.height = H * 2;
  const ctx = can.getContext('2d')!;
  ctx.setTransform(2, 0, 0, 2, 0, 0);

  const r1 = el('input', 'position:absolute;left:30px;top:5px;width:360px;height:17px;margin:0;z-index:2;');
  r1.type = 'range';
  r1.min = '1';
  r1.max = '360';
  r1.step = '1';
  r1.value = '100';
  r1.setAttribute('aria-label', '横向滑块');

  const r2 = el(
    'input',
    'position:absolute;left:-72px;top:105px;height:17px;width:150px;transform:rotate(90deg);margin-left:10px;z-index:2;',
  );
  r2.type = 'range';
  r2.min = '1';
  r2.max = '6';
  r2.step = '1';
  r2.value = '2';
  r2.setAttribute('aria-label', '纵向滑块');

  const outCss = 'position:absolute;top:6px;font:bold 15px Arial,sans-serif;color:hsl(214,65%,45%);';
  const val1 = el('span', outCss + 'left:0;');
  const val2 = el('span', outCss + 'left:0;');
  const totCss = 'position:absolute;font:bold 15px Arial,sans-serif;color:hsl(214,65%,45%);';
  const tot1 = el('span', totCss);
  const tot2 = el('span', totCss);
  const info = el('div', 'position:absolute;left:0;bottom:30px;width:420px;text-align:center;font:26px Arial,sans-serif;');
  const copy = el(
    'div',
    'position:absolute;left:5px;bottom:3px;font:10px Arial,sans-serif;color:#555;',
    '© 2026 Rod Pierce v0.92',
  );

  inner.appendChild(can);
  inner.appendChild(r1);
  inner.appendChild(r2);
  inner.appendChild(val1);
  inner.appendChild(val2);
  inner.appendChild(tot1);
  inner.appendChild(tot2);
  inner.appendChild(info);
  inner.appendChild(copy);

  const showVal = (): void => {
    const v = Number(r1.value);
    const rowN = Number(r2.value);
    const rat = v / SLIDER_WD;
    let best = { num: 0, den: 0, rat: 0, diff: 2 };
    for (let num = 1; num <= 15; num++) {
      for (let den = num + 1; den <= 16; den++) {
        const testRat = num / den;
        const diff = Math.abs(testRat - rat);
        if (diff < best.diff) best = { den, num, rat: testRat, diff };
      }
    }

    val1.textContent = String(best.num);
    let xpos = (rat * SLIDER_WD) / 2 + DRAW_LT + 2;
    val1.style.left = xpos + 'px';

    tot1.textContent = String(best.num * rowN);
    tot1.style.left = xpos + 'px';
    tot1.style.top = DRAW_TP + (rowN * BOX_HT) / 2 + 12 + 'px';

    val2.textContent = String(best.den - best.num);
    xpos = ((1 + rat) * SLIDER_WD) / 2 + DRAW_LT + 2;
    val2.style.left = xpos + 'px';

    tot2.textContent = String((best.den - best.num) * rowN);
    tot2.style.left = xpos + 'px';
    tot2.style.top = DRAW_TP + (rowN * BOX_HT) / 2 + 12 + 'px';

    ctx.clearRect(0, 0, W, H);
    const boxWd = SLIDER_WD / best.den;
    for (let i = 0; i < best.den; i++) {
      for (let j = 1; j <= rowN; j++) {
        const lt = (i / best.den) * SLIDER_WD + DRAW_LT;
        const tp = j * BOX_HT + DRAW_TP;
        ctx.strokeStyle = 'black';
        ctx.fillStyle = i < best.num ? 'blue' : 'yellow';
        ctx.beginPath();
        ctx.rect(lt, tp, boxWd, BOX_HT);
        ctx.fill();
        ctx.stroke();
      }
    }

    info.textContent =
      `${best.num} : ${best.den - best.num}\u00a0 = \u00a0` +
      `${best.num * rowN} : ${(best.den - best.num) * rowN}`;
  };

  r1.addEventListener('input', showVal);
  r1.addEventListener('change', showVal);
  r2.addEventListener('input', showVal);
  r2.addEventListener('change', showVal);
  showVal();
}

/* ---------------- 等比数轴：拖动一个点，另一个点保持同比例（原页 number-zoom.js pts-mode=ratio） ---------------- */
function buildRatioLine(box: Box): void {
  const W = 700;
  const H = 130;
  const LN_Y = 46;
  const X_MIN = -1;
  const X_MAX = 15;
  const inner = el('div', '');
  fitScaled(box, inner, W, H);

  const can = el('canvas', 'position:absolute;left:0;top:0;width:700px;height:130px;touch-action:none;cursor:grab;');
  can.width = W * 2;
  can.height = H * 2;
  const ctx = can.getContext('2d')!;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  inner.appendChild(can);

  const px = (v: number): number => ((v - X_MIN) / (X_MAX - X_MIN)) * W;
  const valOf = (x: number): number => X_MIN + (x / W) * (X_MAX - X_MIN);

  const pts = [
    { init: 2, val: 2 },
    { init: 3, val: 3 },
  ];
  let dragIdx = -1;

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    // 主线
    ctx.strokeStyle = '#2a4a8c';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(20, LN_Y);
    ctx.lineTo(W - 20, LN_Y);
    ctx.stroke();
    // 箭头
    ctx.beginPath();
    ctx.moveTo(W - 20, LN_Y);
    ctx.lineTo(W - 34, LN_Y - 7);
    ctx.lineTo(W - 34, LN_Y + 7);
    ctx.closePath();
    ctx.fillStyle = '#2a4a8c';
    ctx.fill();
    // 刻度与数字
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    for (let v = X_MIN; v <= X_MAX; v++) {
      const x = px(v);
      ctx.strokeStyle = '#2a4a8c';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x, LN_Y - 5);
      ctx.lineTo(x, LN_Y + 5);
      ctx.stroke();
      ctx.font = v === 0 ? '20px Arial' : '15px Arial';
      ctx.fillStyle = v < 0 ? '#cc0000' : '#0000cc';
      ctx.fillText(String(v), x, LN_Y + 24);
    }
    // 点
    for (const pt of pts) {
      const x = px(pt.val);
      const y = LN_Y;
      const rad = 16;
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 2;
      const grad = ctx.createRadialGradient(x - rad * 0.2, y - rad * 0.2, rad * 0.1, x, y, rad);
      grad.addColorStop(0, '#fdf6e3');
      grad.addColorStop(1, '#e8c88a');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, 2 * Math.PI, false);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }
  };

  const posOf = (ev: PointerEvent): [number, number] => {
    const rect = can.getBoundingClientRect();
    return [(ev.clientX - rect.left) * (W / rect.width), (ev.clientY - rect.top) * (H / rect.height)];
  };

  const hitIdx = (x: number, y: number): number => {
    for (let i = 0; i < pts.length; i++) {
      const dx = px(pts[i].val) - x;
      const dy = LN_Y - y;
      if (dx * dx + dy * dy <= 24 * 24) return i;
    }
    return -1;
  };

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = posOf(ev);
    const idx = hitIdx(x, y);
    if (idx < 0) return;
    ev.preventDefault();
    dragIdx = idx;
    can.setPointerCapture(ev.pointerId);
    can.style.cursor = 'grabbing';
  });
  can.addEventListener('pointermove', (ev) => {
    const [x, y] = posOf(ev);
    if (dragIdx < 0) {
      can.style.cursor = hitIdx(x, y) >= 0 ? 'grab' : 'default';
      return;
    }
    const dragged = pts[dragIdx];
    let scale = valOf(x) / dragged.init;
    const maxInit = Math.max(...pts.map((p) => p.init));
    scale = Math.max(0, Math.min((X_MAX - 0.3) / maxInit, scale));
    for (const pt of pts) pt.val = pt.init * scale;
    draw();
  });
  const endDrag = (): void => {
    dragIdx = -1;
    can.style.cursor = 'grab';
  };
  can.addEventListener('pointerup', endDrag);
  can.addEventListener('pointercancel', endDrag);

  draw();
}

/* ---------------- 比的练习：水果配对比（原页 numbers/images/ratio.js v0.92） ---------------- */
function buildRatioQuiz(box: Box): void {
  const FRUITS = [
    { name: '苹果', img: 'apple.svg', ht: 56 },
    { name: '柠檬', img: 'lemon.svg', ht: 47 },
    { name: '香蕉', img: 'banana.svg', ht: 50 },
    { name: '橙子', img: 'orange.svg', ht: 50 },
    { name: '草莓', img: 'strawberry.svg', ht: 35 },
    { name: '樱桃', img: 'cherry.svg', ht: 60 },
    { name: '梨', img: 'pear.svg', ht: 60 },
  ];
  const ABS = [
    [3, 4],
    [2, 5],
    [4, 2],
    [5, 2],
    [1, 5],
    [2, 6],
    [4, 1],
    [2, 4],
    [5, 1],
  ];

  const root = el('div', 'position:relative;max-width:500px;margin:0 auto;text-align:center;');
  const imgs = el('div', '');
  const success = el('div', 'font:bold 40px Arial,sans-serif;text-align:center;color:gold;', '\u00a0');
  const playBtn = btn('换一组', 'position:relative;z-index:2;margin:4px 0;', () => restart());
  const copy = el('div', 'font:0.7rem Arial,sans-serif;color:#6600cc;', '© 2021 MathsIsFun.com v0.92');
  root.appendChild(imgs);
  root.appendChild(success);
  root.appendChild(playBtn);
  root.appendChild(el('br'));
  root.appendChild(copy);
  box.appendChild(root);

  const inpCss =
    'width:35px;text-align:center;font-size:1.4rem;border:1px solid #9cc;border-radius:6px;background:#f0f8ff;';
  type QRow = { text: string; a: number; b: number; li: HTMLInputElement; ri: HTMLInputElement; res: HTMLImageElement };
  let rows: QRow[] = [];
  let abNum = -1;

  const check = (): void => {
    let failCount = 0;
    for (const row of rows) {
      const aUser = Number(row.li.value) << 0;
      const bUser = Number(row.ri.value) << 0;
      if (aUser === row.a && bUser === row.b) row.res.style.visibility = 'visible';
      else failCount++;
    }
    success.textContent = failCount === 0 ? '做得好！' : '\u00a0';
  };

  const imgsDo = (): void => {
    abNum++;
    if (abNum >= ABS.length) abNum = 0;
    const aCount = ABS[abNum][0];
    const bCount = ABS[abNum][1];

    let fruita = FRUITS[0];
    let fruitb = FRUITS[1];
    if (abNum !== 0) {
      let a = Math.floor(Math.random() * FRUITS.length);
      let b = a;
      while (a === b) b = Math.floor(Math.random() * FRUITS.length);
      fruita = FRUITS[a];
      fruitb = FRUITS[b];
    }

    imgs.innerHTML = '';
    const fruitHost = el('div', '');
    const addFruit = (f: (typeof FRUITS)[number]): void => {
      const im = el('img', `height:${f.ht}px;vertical-align:middle;`);
      im.src = `/images/fruit/${f.img}`;
      im.alt = f.name;
      fruitHost.appendChild(im);
    };
    for (let i = 0; i < aCount; i++) addFruit(fruita);
    for (let i = 0; i < bCount; i++) addFruit(fruitb);

    const defs: [string, string, number, number][] = [
      [fruita.name, fruitb.name, aCount, bCount],
      [fruitb.name, fruita.name, bCount, aCount],
      [fruita.name, '全部水果', aCount, aCount + bCount],
      [fruitb.name, '全部水果', bCount, aCount + bCount],
    ];
    const rowHost = el('div', '');
    rows = defs.map(([n1, n2, a, b]) => {
      const row = el('div', 'position:relative;z-index:3;text-align:right;white-space:nowrap;');
      row.appendChild(el('span', 'font-size:0.9rem;', `${n1} 与 ${n2} 的比是多少？\u00a0 `));
      const li = el('input', inpCss);
      li.type = 'text';
      li.setAttribute('aria-label', `${n1} 与 ${n2} 的比的前项`);
      const ri = el('input', inpCss);
      ri.type = 'text';
      ri.setAttribute('aria-label', `${n1} 与 ${n2} 的比的后项`);
      row.appendChild(li);
      row.appendChild(el('span', 'font-size:1.3rem;padding:0.1rem;', ':'));
      row.appendChild(ri);
      row.appendChild(document.createTextNode(' '));
      const res = el('img', 'width:39px;height:34px;vertical-align:middle;visibility:hidden;');
      res.src = '/images/style/yes.gif';
      res.alt = '对了';
      row.appendChild(res);
      rowHost.appendChild(row);
      li.addEventListener('input', check);
      li.addEventListener('change', check);
      ri.addEventListener('input', check);
      ri.addEventListener('change', check);
      return { text: '', a, b, li, ri, res };
    });
    imgs.appendChild(fruitHost);
    imgs.appendChild(rowHost);
  };

  const restart = (): void => {
    imgsDo();
    check();
  };

  imgsDo();
  check();
}

/* ---------------- 拖动蝴蝶看比例尺（原页 geometry/images/scale.js v0.83） ---------------- */
function buildScaleDrawing(box: Box): void {
  const W = 360;
  const H = 380;
  const CANVAS_TOP = 80;
  const inner = el('div', '');
  fitScaled(box, inner, W, H);

  const descr = el(
    'div',
    'position:absolute;left:10px;top:1px;width:340px;font:17px Arial,sans-serif;text-align:center;',
    '拖动蝴蝶',
  );
  const scl = el(
    'div',
    'position:absolute;left:10px;top:22px;width:340px;font:27px Arial,sans-serif;text-align:center;color:blue;',
    '比例尺 \u00a0 1 : 1',
  );
  const img = el(
    'img',
    'position:absolute;left:100px;top:140px;width:160px;transform-origin:50% 50%;user-select:none;pointer-events:none;',
  );
  img.src = '/images/geometry/butterfly.gif';
  img.alt = '蝴蝶';
  img.draggable = false;
  const hit = el(
    'div',
    `position:absolute;left:0;top:${CANVAS_TOP}px;width:${W}px;height:${H - CANVAS_TOP}px;touch-action:none;cursor:grab;`,
  );
  const copy = el(
    'div',
    'position:absolute;left:5px;bottom:3px;font:10px Arial,sans-serif;color:#555;',
    '© 2022 Rod Pierce v0.83',
  );
  inner.appendChild(descr);
  inner.appendChild(scl);
  inner.appendChild(img);
  inner.appendChild(hit);
  inner.appendChild(copy);

  const MID_X = 180;
  const MID_Y = 160;
  let dragQ = false;
  let scale = 1;
  let scaleStt = 1;
  let sttX = 0;
  let sttY = 0;
  const dist = (dx: number, dy: number): number => Math.sqrt(dx * dx + dy * dy);

  const scaleImg = (s: number): void => {
    if (s > 10 || s < 0.1) return;
    scale = s;
    img.style.transform = `scale(${s}, ${s})`;
    scl.innerHTML =
      s < 1 ? `比例尺 &nbsp;1 : ${Math.round(10 / s) / 10}` : `比例尺 &nbsp;${Math.round(10 * s) / 10} : 1`;
    descr.textContent = '拖动蝴蝶来改变它的比例';
  };

  const pos = (ev: PointerEvent): [number, number] => {
    const rect = hit.getBoundingClientRect();
    return [
      (ev.clientX - rect.left) * (W / rect.width),
      (ev.clientY - rect.top) * ((H - CANVAS_TOP) / rect.height),
    ];
  };

  hit.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    const [x, y] = pos(ev);
    sttX = x;
    sttY = y;
    dragQ = true;
    hit.setPointerCapture(ev.pointerId);
    hit.style.cursor = 'grabbing';
  });
  hit.addEventListener('pointermove', (ev) => {
    if (!dragQ) return;
    const [x, y] = pos(ev);
    const dStt = dist(sttX - MID_X, sttY - MID_Y);
    const dNow = dist(x - MID_X, y - MID_Y);
    if (dStt > 1) scaleImg((scaleStt * dNow) / dStt);
  });
  const end = (): void => {
    dragQ = false;
    scaleStt = scale;
    hit.style.cursor = 'grab';
  };
  hit.addEventListener('pointerup', end);
  hit.addEventListener('pointercancel', end);
  descr.textContent = '拖动蝴蝶来改变它的比例';
}

/* ---------------- 乘方计算器（原页 algebra/images/exponent-calc.js v0.83） ---------------- */
function buildExponentCalc(box: Box): void {
  const W = 360;
  const H = 175;
  const inner = el('div', '');
  const numIn = el(
    'input',
    'position:absolute;top:30px;left:113px;width:74px;height:34px;color:#0000ff;background-color:#eeffee;text-align:right;padding-right:10px;font-size:24px;border-radius:10px;border:1px solid #9c9;',
  );
  numIn.type = 'text';
  numIn.value = '3';
  numIn.setAttribute('aria-label', '底数');
  const expIn = el(
    'input',
    'position:absolute;top:20px;left:200px;width:47px;height:26px;color:#0000ff;background-color:#eeffee;text-align:left;padding-left:5px;font-size:20px;border-radius:10px;border:1px solid #9c9;',
  );
  expIn.type = 'text';
  expIn.value = '4';
  expIn.setAttribute('aria-label', '指数');
  const ans = el(
    'div',
    'position:absolute;top:78px;left:2px;width:346px;min-height:70px;padding:6px 4px;box-sizing:border-box;text-align:center;font-weight:bold;font-size:16px;line-height:1.35;border:1px solid #99c;border-radius:10px;background:#fff;',
  );

  const getNum = (): string => (numIn.value || '').replace(/[,()]/g, '');
  const getExp = (): number => {
    let n = parseInt((expIn.value || '').replace(/,/g, ''), 10);
    if (Number.isNaN(n)) n = 0;
    if (n > 99) n = 99;
    if (n < -99) n = -99;
    expIn.value = String(n);
    return n;
  };
  const sigDigits = (x: number, n: number): string => {
    let s = x.toPrecision(n);
    if (s.indexOf('.') > -1) {
      if (s.toLowerCase().indexOf('e') === -1) s = s.replace(/0+$/, '');
      s = s.replace(/\.+$/, '');
    }
    return s;
  };
  const go = (): void => {
    const base = getNum();
    const exp = getExp();
    let baseStr = base;
    const baseNum = Number(base);
    if (baseNum < 0) {
      baseStr = '(' + base + ')';
      numIn.value = baseStr;
    }
    const preamble = baseStr + '<sup>' + exp + '</sup> = ';
    let val = 1;
    let s = '';
    if (baseNum === 0) {
      if (exp > 0) {
        if (exp === 1) s = '0';
        else {
          for (let i = 0; i < exp; i++) {
            if (s.length > 0) s += ' &times; ';
            s += '0';
          }
          s += ' = 0';
        }
      }
      if (exp === 0) s = '不确定';
      if (exp < 0) s = '除以零';
    } else {
      if (exp > 0) {
        if (exp === 1) s = baseStr;
        else {
          for (let i = 0; i < exp; i++) {
            if (s.length > 0) s += ' &times; ';
            s += baseStr;
            val *= baseNum;
          }
          s += ' = ' + sigDigits(val, 12);
        }
      }
      if (exp === 0) s = '1';
      if (exp < 0) {
        s = '1';
        for (let i = 0; i > exp; i--) {
          s += ' &divide; ';
          s += baseStr;
          val /= baseNum;
        }
        s += ' = ' + sigDigits(val, 12);
      }
    }
    s = s.replace('Infinity', '非常大');
    ans.innerHTML = preamble + s;
  };
  const stepNum = (d: number): void => {
    const n = Number(getNum());
    numIn.value = String(Number.isFinite(n) ? n + d : d);
    go();
  };
  const stepExp = (d: number): void => {
    let n = getExp();
    if (d > 0 && n < 99) {
      n++;
      expIn.value = String(n);
      go();
    } else if (d < 0 && n > -99) {
      n--;
      expIn.value = String(n);
      go();
    }
  };

  inner.appendChild(numIn);
  inner.appendChild(
    btn('▲', 'position:absolute;top:16px;left:80px;font-size:11px;padding:0 5px;line-height:1.1;', () => stepNum(1)),
  );
  inner.appendChild(
    btn('▼', 'position:absolute;top:44px;left:80px;font-size:11px;padding:0 5px;line-height:1.1;', () => stepNum(-1)),
  );
  inner.appendChild(expIn);
  inner.appendChild(
    btn('▲', 'position:absolute;top:2px;left:248px;font-size:11px;padding:0 5px;line-height:1.1;', () => stepExp(1)),
  );
  inner.appendChild(
    btn('▼', 'position:absolute;top:30px;left:248px;font-size:11px;padding:0 5px;line-height:1.1;', () => stepExp(-1)),
  );
  inner.appendChild(ans);
  inner.appendChild(
    el('div', 'position:absolute;left:0;bottom:0;width:100%;text-align:center;font:10px Arial;color:#555;', '© 2021 MathsIsFun.com v0.83'),
  );
  numIn.addEventListener('input', go);
  expIn.addEventListener('input', go);
  fitScaled(box, inner, W, H);
  go();
}

/* ---------------- 平方与平方根滑块（原页 numbers/images/square-root.js v0.92） ---------------- */
function buildSqrtSlider(box: Box): void {
  const W = 440;
  const H = 186;
  const inner = el('div', '');
  const can = el('canvas', 'position:absolute;left:0;top:0;z-index:1;');
  const ratio = 2;
  can.width = W * ratio;
  can.height = 180 * ratio;
  can.style.width = W + 'px';
  can.style.height = '180px';
  const g = can.getContext('2d');
  if (g) {
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    const sqClr = '#edd400';
    const rootClr = '#729fcf';
    g.lineWidth = 3;
    g.strokeStyle = sqClr;
    g.beginPath();
    g.moveTo(180, 150);
    g.quadraticCurveTo(250, 150, 250, 100);
    g.stroke();
    g.moveTo(250, 100);
    g.lineTo(240, 110);
    g.moveTo(250, 100);
    g.lineTo(260, 110);
    g.stroke();
    g.strokeStyle = rootClr;
    g.beginPath();
    g.moveTo(260, 150);
    g.quadraticCurveTo(340, 150, 350, 100);
    g.stroke();
    g.moveTo(260, 150);
    g.lineTo(270, 140);
    g.moveTo(260, 150);
    g.lineTo(270, 160);
    g.stroke();
    g.fillStyle = sqClr;
    g.font = '20px Verdana';
    g.fillText('平方', 160, 120);
    g.fillStyle = rootClr;
    g.font = '20px Verdana';
    g.fillText('平方根', 280, 170);
  }

  const mkSlider = (style: string, val: string, min: string, max: string): HTMLInputElement => {
    const r = el('input', `position:absolute;z-index:2;margin:0;${style}`);
    r.type = 'range';
    r.min = min;
    r.max = max;
    r.step = '.01';
    r.value = val;
    return r;
  };
  const r1 = mkSlider('top:60px;left:20px;width:400px;', '9', '0', '16');
  const r2 = mkSlider('top:140px;left:20px;width:100px;', '3', '0', '4');
  r1.setAttribute('aria-label', '平方数');
  r2.setAttribute('aria-label', '平方根');
  const val1 = el(
    'div',
    'position:absolute;top:29px;left:235px;z-index:3;background:#fff;border:1px solid #ccd;border-radius:6px;padding:0 4px;font-weight:bold;',
  );
  const val2 = el(
    'div',
    'position:absolute;top:109px;left:85px;z-index:3;background:#fff;border:1px solid #ccd;border-radius:6px;padding:0 4px;font-weight:bold;',
  );

  const fmt = (num: number, digits = 15): number | string => {
    if (num === Number.POSITIVE_INFINITY || num === Number.NEGATIVE_INFINITY) return 'undefined';
    let n = Number(num.toPrecision(digits));
    if (Math.abs(n) < 1e-15) n = 0;
    return n;
  };
  const showVal = (n: number, v: string): void => {
    let v1 = 0;
    let v2 = 0;
    let v2Fmt: string | number = '';
    if (n === 1) {
      v1 = parseFloat(v);
      const vn = Math.round(v1);
      if (v1 > vn - 0.02 && v1 < vn + 0.02) v1 = vn;
      v2 = Math.sqrt(v1);
      v2Fmt = fmt(v2, 4);
      if (v2Fmt !== v2) v2Fmt += '...';
      r2.value = String(v2);
    } else {
      v2 = parseFloat(v);
      const vn = Math.round(v2 * 10) / 10;
      if (v2 > vn - 0.02 && v2 < vn + 0.02) v2 = vn;
      v2Fmt = v2;
      const f = fmt(v2 * v2, 12);
      v1 = typeof f === 'number' ? f : 0;
      r1.value = String(v1);
    }
    val1.textContent = String(v1);
    val1.style.left = v1 * 25 + 10 + 'px';
    val2.textContent = String(v2Fmt);
    val2.style.left = v2 * 25 + 10 + 'px';
  };
  r1.addEventListener('input', () => showVal(1, r1.value));
  r2.addEventListener('input', () => showVal(2, r2.value));

  inner.appendChild(can);
  inner.appendChild(r1);
  inner.appendChild(r2);
  inner.appendChild(val1);
  inner.appendChild(val2);
  inner.appendChild(
    el('div', 'position:absolute;left:0;bottom:0;width:100%;text-align:center;font:10px Arial;color:#555;', '© 2026 Rod Pierce v0.92'),
  );
  fitScaled(box, inner, W, H);
  showVal(1, '9');
}

/* ---------------- 科学记数法：数字 → 记数法（原页 numbers/images/sci-notation.js v0.87） ---------------- */
function buildSciNotation(box: Box): void {
  const W = 360;
  const H = 160;
  const inner = el('div', '');
  const examples = [12.34, 0.0067, 5326.6, -1000, 5, 50, 500, 5000, '0.9', '0.09', '0.009', '8000001'];
  let exampleNo = 0;

  inner.appendChild(el('div', 'position:absolute;left:5px;top:14px;font-weight:bold;font-size:14px;', '输入数字：'));
  const number = el('input', 'position:absolute;left:40px;top:36px;width:260px;z-index:2;font-size:19px;text-align:center;');
  number.type = 'text';
  number.value = '3.1416';
  number.setAttribute('aria-label', '输入数字');
  inner.appendChild(number);

  inner.appendChild(el('div', 'position:absolute;left:5px;top:77px;font-weight:bold;font-size:14px;', '科学记数法：'));
  const ans = el('div', 'position:absolute;left:40px;top:98px;width:260px;text-align:center;font-weight:bold;font-size:14px;');
  inner.appendChild(ans);
  inner.appendChild(
    el('div', 'position:absolute;left:0;bottom:0;width:100%;text-align:center;font:10px Arial;color:#555;', '© 2023 Rod Pierce v0.87'),
  );

  const num2sci = (): void => {
    let val = number.value;
    let negQ = false;
    if (val.charAt(0) === '-') {
      val = val.substr(1);
      negQ = true;
    }
    val = val.replace(/^0+(?!\.|$)/, '');
    val = val.replace(/[a-z]/gi, '');
    let newVal = val;
    if (negQ) newVal = '-' + val;
    number.value = newVal;
    val = val.replace(/\s/g, '');
    val = val.replace(/,/g, '');
    let out = '';
    if (Number.isNaN(Number(val)) || val.length === 0) {
      out = '?';
    } else {
      const bits = val.split('.');
      let decPos = bits[0].length;
      let sci = bits.join('');
      if (bits[0] === '') bits[0] = '0';
      if (bits[0] === '0') {
        if (bits.length > 1) {
          let temp = bits[1];
          decPos = 0;
          while (temp.charAt(0) === '0') {
            temp = temp.substr(1);
            decPos--;
          }
          sci = temp;
        } else {
          sci = '0';
        }
      }
      sci = sci.substr(0, 1) + '.' + sci.substr(1);
      if (sci.charAt(sci.length - 1) === '.') sci = sci.substr(0, sci.length - 1);
      sci += ' &times; 10<sup>' + (decPos - 1) + '</sup>';
      out = sci;
      if (negQ) out = '&minus;' + out;
    }
    ans.innerHTML = out;
  };
  number.addEventListener('input', num2sci);
  inner.appendChild(
    btn('例子', 'position:absolute;right:5px;top:5px;font-size:12px;', () => {
      number.value = String(examples[exampleNo]);
      exampleNo = (exampleNo + 1) % examples.length;
      num2sci();
    }),
  );
  fitScaled(box, inner, W, H);
  num2sci();
}

/* ---------------- 科学记数法：记数法 → 数字（原页 numbers/images/sci-notation-num.js v0.88） ---------------- */
function buildSciNotationNum(box: Box): void {
  const W = 360;
  const H = 160;
  const inner = el('div', '');
  const coeff = el(
    'input',
    'position:absolute;left:80px;top:53px;width:145px;z-index:2;font-size:19px;text-align:right;padding-right:8px;border-radius:10px;',
  );
  coeff.type = 'text';
  coeff.value = '3.1416';
  coeff.setAttribute('aria-label', '数字部分');
  const expon = el(
    'input',
    'position:absolute;left:280px;top:39px;width:50px;z-index:2;font-size:17px;text-align:left;padding-left:8px;border-radius:10px;',
  );
  expon.type = 'text';
  expon.value = '2';
  expon.setAttribute('aria-label', '指数');
  const err = el(
    'div',
    'position:absolute;left:5px;top:79px;width:350px;text-align:center;font-weight:bold;font-size:12px;color:#ff0000;',
  );
  const ansnum = el(
    'div',
    'position:absolute;left:80px;top:100px;width:263px;text-align:center;font-weight:bold;font-size:15px;word-wrap:break-word;',
  );

  const moveDec = (val: string, n: string): string => {
    if (Number.isNaN(Number(n))) return val;
    let v = val;
    if (v.charAt(0) === '-') v = v.substr(1);
    let decAt = v.indexOf('.');
    if (decAt === -1) decAt = v.length;
    v = v.replace(/\./gi, '');
    const newDec = decAt + Number(n);
    if (newDec < 0) {
      v = '0.' + '0'.repeat(-newDec) + v;
    } else if (newDec > v.length) {
      v = v + '0'.repeat(newDec - v.length);
    } else {
      v = v.substr(0, newDec) + '.' + v.substr(newDec);
    }
    if (v.charAt(0) === '.') v = '0' + v;
    if (v.charAt(v.length - 1) === '.') v = v.substr(0, v.length - 1);
    return v;
  };

  const sci2num = (): void => {
    const eRaw = Number(expon.value);
    if (eRaw < -99) expon.value = '-99';
    if (eRaw > 99) expon.value = '99';

    let c = String(coeff.value).trim();
    c = c.replace(/^0+(?!\.|$)/, '');
    c = c.replace(/[a-z]/gi, '');
    coeff.value = c;

    let negQ = false;
    if (c.charAt(0) === '-') {
      c = c.substr(1);
      negQ = true;
    }
    let errMsg = '';
    if (c.length === 0) {
      errMsg = '请输入一个数字';
    } else if (c.length === 1) {
      if (Number.isNaN(Number(c))) errMsg = '请输入一个数字';
    } else {
      const leadDig = c.charAt(0);
      const nextDig = c.charAt(1);
      if (!(leadDig >= '1' && leadDig <= '9')) errMsg = '数字部分应在 1 到 9.999…… 之间';
      if (nextDig !== '.') errMsg = '数字部分应在 1 到 9.999…… 之间';
    }
    err.textContent = errMsg;

    let v = moveDec(c, expon.value);
    if (negQ) v = '-' + v;
    ansnum.textContent = v;
  };

  const sciExample = (): void => {
    let c = Math.floor(Math.random() * 9) + 1 + Math.random();
    c = Number(c.toPrecision(Math.floor(Math.random() * 8) + 2));
    const e = Math.floor(Math.random() * 19 + 1) - 7;
    coeff.value = String(c);
    expon.value = String(e);
    sci2num();
  };

  inner.appendChild(el('div', 'position:absolute;left:5px;top:32px;font-weight:bold;font-size:15px;', '科学记数法：'));
  inner.appendChild(coeff);
  inner.appendChild(el('div', 'position:absolute;left:240px;top:55px;font-size:20px;font-weight:bold;', '× 10'));
  inner.appendChild(expon);
  inner.appendChild(err);
  inner.appendChild(el('div', 'position:absolute;left:5px;top:100px;font-weight:bold;font-size:15px;', '数字：'));
  inner.appendChild(ansnum);
  inner.appendChild(
    el('div', 'position:absolute;left:0;bottom:0;width:100%;text-align:center;font:10px Arial;color:#555;', '© 2023 Rod Pierce v0.88'),
  );
  inner.appendChild(btn('例子', 'position:absolute;right:5px;top:5px;font-size:12px;', sciExample));
  coeff.addEventListener('input', sci2num);
  expon.addEventListener('input', sci2num);
  fitScaled(box, inner, W, H);
  sci2num();
}

/* ---------------- 入口 ---------------- */
export function initMifWidgets(): void {
  document.querySelectorAll<HTMLElement>('[data-mif-widget]').forEach((box) => {
    const kind = box.dataset.mifWidget;
    if (kind === 'number-chart') buildNumberChart(box);
    else if (kind === 'skip-two') buildSkipTwo(box);
    else if (kind === 'skip-drag') buildSkipDrag(box);
    else if (kind === 'number-blocks') buildNumberBlocks(box);
    else if (kind === 'rational-slider') buildRationalSlider(box);
    else if (kind === 'fraction-picker') buildFractionPicker(box);
    else if (kind === 'fraction-simplify') buildFractionSimplify(box);
    else if (kind === 'pen-paper') buildPenPaper(box);
    else if (kind === 'decimal-chg') buildDecimalChg(box);
    else if (kind === 'number-zoom') buildNumberZoom(box);
    else if (kind === 'sig-calc') buildSigCalc(box);
    else if (kind === 'ani-pct') buildAniPct(box);
    else if (kind === 'percent-slider') buildPercentSlider(box);
    else if (kind === 'pct-chg') buildPctChg(box);
    else if (kind === 'ratio-slider') buildRatioSlider(box);
    else if (kind === 'ratio-line') buildRatioLine(box);
    else if (kind === 'ratio-quiz') buildRatioQuiz(box);
    else if (kind === 'scale-drawing') buildScaleDrawing(box);
    else if (kind === 'exponent-calc') buildExponentCalc(box);
    else if (kind === 'sqrt-slider') buildSqrtSlider(box);
    else if (kind === 'sci-notation') buildSciNotation(box);
    else if (kind === 'sci-notation-num') buildSciNotationNum(box);
    else if (kind && initAlgebraBasicsWidget(box, kind)) return;
    else if (kind && initEquationsWidget(box, kind)) return;
    else if (kind && initFunctionsWidget(box, kind)) return;
    else if (kind && initInequalitiesWidget(box, kind)) return;
    else if (kind && initPolynomialsWidget(box, kind)) return;
    else if (kind && initExponentsRootsWidget(box, kind)) return;
    else if (kind && initAdvancedAlgebraWidget(box, kind)) return;
    else if (kind && initNumerationWidget(box, kind)) return;
    else if (kind && initGeometryShapesWidget(box, kind)) return;
    else if (kind && initGeometryTrianglesWidget(box, kind)) return;
    else if (kind && initGeometrySolidsWidget(box, kind)) return;
    else if (kind && initGeometryCoordsWidget(box, kind)) return;
    else if (kind && initGeometryConicsWidget(box, kind)) return;
    else if (kind && initMeasurementWidget(box, kind)) return;
    else if (kind && initDataWidget(box, kind)) return;
    else if (kind && initCalculusWidget(box, kind)) return;
    else if (kind && initPhysicsWidget(box, kind)) return;
    else if (kind && initPhysicsWavesWidget(box, kind)) return;
    else if (kind && initActivitiesWidget(box, kind)) return;
  });
}
