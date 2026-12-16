// 数学乐原页计数系列的 4 个交互小部件（照原页行为用原生 DOM / Canvas 重写）：
// number-chart（数字表涂色）、skip-two（按 2 数赛跑）、skip-drag（拖弹珠）、number-blocks（数字积木）。
// 支持鼠标与触屏（统一用 Pointer Events）。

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
  });
}
