// 几何 · 坐标与变换 一章的原页交互小部件（原生 DOM / Canvas 重写，Pointer Events 支持鼠标与触屏）
// 对应原页脚本：
//   dist2pts.js → geom-dist2pts
//   geom-line-equn.js?mode=mid → geom-line-mid
//   translate.js → geom-translate
//   rotate-example.js → geom-rotate-example
//   rotate-drag.js → geom-rotate-drag
//   rotate.js → geom-rotate
//   reflect.js → geom-reflect
//   resize.js → geom-resize
type Box = HTMLElement;
type Pt2 = { x: number; y: number };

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

/** 把固定宽高的小部件按容器宽度等比缩放（窄屏不溢出、坐标不变） */
function fitScaled(box: Box, inner: HTMLElement, w: number, h: number): void {
  const wrap = el('div', `position:relative;width:100%;max-width:${w}px;margin:0 auto;`);
  inner.style.position = 'absolute';
  inner.style.left = '0';
  inner.style.top = '0';
  inner.style.width = `${w}px`;
  inner.style.height = `${h}px`;
  inner.style.transformOrigin = 'top left';
  wrap.appendChild(inner);
  box.appendChild(wrap);
  const apply = () => {
    const avail = Math.min(w, box.clientWidth || w);
    const scale = avail / w;
    inner.style.transform = `scale(${scale})`;
    wrap.style.height = `${h * scale}px`;
  };
  requestAnimationFrame(apply);
  window.addEventListener('resize', apply);
}

function mkCanvas(
  inner: HTMLElement,
  w: number,
  h: number,
  style = '',
): { can: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const can = el(
    'canvas',
    `position:absolute;left:0;top:0;width:${w}px;height:${h}px;touch-action:none;${style}`,
  );
  can.width = w * 2;
  can.height = h * 2;
  const ctx = can.getContext('2d')!;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  inner.appendChild(can);
  return { can, ctx };
}

function mkBtn(text: string, onClick: () => void, style = ''): HTMLButtonElement {
  const b = el(
    'button',
    `cursor:pointer;border:1px solid #88aaff;border-radius:10px;padding:2px 10px;margin:2px;font:bold 13px/20px Arial,sans-serif;color:#19667d;background:linear-gradient(to top right,rgba(170,190,255,1) 0%,rgba(255,255,255,1) 100%);${style}`,
    text,
  );
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}

function localPos(can: HTMLCanvasElement, ev: PointerEvent, w: number, h: number): [number, number] {
  const r = can.getBoundingClientRect();
  return [((ev.clientX - r.left) / r.width) * w, ((ev.clientY - r.top) / r.height) * h];
}

function dist(a: Pt2, b: Pt2): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function fmt(v: number): string {
  return String(Math.round(v * 100) / 100);
}

/** 带上下步进按钮的数字输入框（对应原页 upDownHTML） */
function mkNumField(
  label: string,
  value: number,
  step: number,
  min: number,
  max: number,
  onChg: (v: number) => void,
  width = 64,
): HTMLElement {
  const wrap = el('div', 'display:flex;align-items:center;gap:3px;font:13px Arial,sans-serif;color:#333;');
  wrap.appendChild(el('span', 'min-width:52px;text-align:right;', label));
  const inp = el(
    'input',
    `width:${width}px;font:bold 13px Arial,sans-serif;text-align:center;border:1px solid #88aaff;border-radius:6px;padding:1px 2px;background:#e8f4ff;`,
  );
  inp.type = 'number';
  inp.value = String(value);
  inp.min = String(min);
  inp.max = String(max);
  inp.step = String(step);
  const set = (v: number): void => {
    const nv = Math.max(min, Math.min(max, Math.round(v * 100) / 100));
    inp.value = String(nv);
    onChg(nv);
  };
  inp.addEventListener('change', () => {
    const v = parseFloat(inp.value);
    if (Number.isFinite(v)) set(v);
    else inp.value = String(value);
  });
  const dn = mkBtn('▼', () => set((parseFloat(inp.value) || 0) - step), 'padding:0 6px;font-size:10px;margin:0;');
  const up = mkBtn('▲', () => set((parseFloat(inp.value) || 0) + step), 'padding:0 6px;font-size:10px;margin:0;');
  wrap.append(inp, dn, up);
  return wrap;
}

/* ---------------- 坐标网格（dist2pts / line-mid 共用） ---------------- */
type View = { xmin: number; ymin: number; xmax: number; ymax: number };

function makeMap(view: View, W: number, H: number) {
  const sx = W / (view.xmax - view.xmin);
  const sy = H / (view.ymax - view.ymin);
  return {
    toX: (v: number): number => (v - view.xmin) * sx,
    toY: (v: number): number => H - (v - view.ymin) * sy,
    toWX: (px: number): number => view.xmin + px / sx,
    toWY: (py: number): number => view.ymin + (H - py) / sy,
  };
}

function drawGrid(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  view: View,
  map: ReturnType<typeof makeMap>,
): void {
  ctx.save();
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(120,150,210,0.28)';
  for (let x = Math.ceil(view.xmin); x <= Math.floor(view.xmax); x++) {
    const px = map.toX(x);
    ctx.beginPath();
    ctx.moveTo(px, 0);
    ctx.lineTo(px, H);
    ctx.stroke();
  }
  for (let y = Math.ceil(view.ymin); y <= Math.floor(view.ymax); y++) {
    const py = map.toY(y);
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(W, py);
    ctx.stroke();
  }
  const hasXAxis = view.ymin <= 0 && view.ymax >= 0;
  const hasYAxis = view.xmin <= 0 && view.xmax >= 0;
  ctx.strokeStyle = '#556';
  ctx.lineWidth = 1.5;
  if (hasXAxis) {
    const py = map.toY(0);
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(W, py);
    ctx.stroke();
  }
  if (hasYAxis) {
    const px = map.toX(0);
    ctx.beginPath();
    ctx.moveTo(px, 0);
    ctx.lineTo(px, H);
    ctx.stroke();
  }
  ctx.fillStyle = '#445';
  ctx.font = '11px Arial';
  const axisY = hasXAxis ? map.toY(0) : H;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  for (let x = Math.ceil(view.xmin); x <= Math.floor(view.xmax); x++) {
    if (x === 0) continue;
    ctx.fillText(String(x), map.toX(x), Math.min(H - 14, axisY + 3));
  }
  const axisX = hasYAxis ? map.toX(0) : 0;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let y = Math.ceil(view.ymin); y <= Math.floor(view.ymax); y++) {
    if (y === 0) continue;
    ctx.fillText(String(y), Math.max(16, axisX - 4), map.toY(y));
  }
  ctx.restore();
}

/* ---------------- 两点间的距离（原页 dist2pts.js） ---------------- */
function buildDist2Pts(box: Box): void {
  const W = 540;
  const H = 360;
  const inner = el('div', 'background:#def;border-radius:20px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);
  const view: View = { xmin: -1, ymin: -2.2, xmax: 11, ymax: 7.5 };
  const map = makeMap(view, W, H);
  const INIT: Pt2[] = [{ x: 4, y: 3 }, { x: 9, y: 4.5 }];
  let pts: Pt2[] = INIT.map((p) => ({ ...p }));
  let coordsQ = true;
  let guidesQ = false;
  let dragIdx = -1;

  const btnBar = el('div', 'position:absolute;right:4px;bottom:14px;z-index:5;');
  const coordsBtn = mkBtn('坐标', () => {
    coordsQ = !coordsQ;
    coordsBtn.classList.toggle('is-on', coordsQ);
    draw();
  });
  coordsBtn.classList.toggle('is-on', coordsQ);
  const guidesBtn = mkBtn('辅助线', () => {
    guidesQ = !guidesQ;
    guidesBtn.classList.toggle('is-on', guidesQ);
    draw();
  });
  const resetBtn = mkBtn('重置', () => {
    pts = INIT.map((p) => ({ ...p }));
    draw();
  });
  btnBar.append(coordsBtn, guidesBtn, resetBtn);
  inner.appendChild(btnBar);

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    drawGrid(ctx, W, H, view, map);
    const p0 = { x: map.toX(pts[0].x), y: map.toY(pts[0].y) };
    const p1 = { x: map.toX(pts[1].x), y: map.toY(pts[1].y) };

    if (guidesQ) {
      ctx.save();
      ctx.strokeStyle = 'rgba(0,140,0,0.7)';
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.5;
      const c = { x: p1.x, y: p0.y };
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(c.x, c.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(0,120,0,0.9)';
      ctx.font = '13px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`x 相差 ${fmt(Math.abs(pts[1].x - pts[0].x))}`, (p0.x + c.x) / 2, p0.y + (p1.y < p0.y ? 14 : -14));
      ctx.fillText(`y 相差 ${fmt(Math.abs(pts[1].y - pts[0].y))}`, p1.x + 30, (c.y + p1.y) / 2);
      ctx.restore();
    }

    ctx.save();
    ctx.strokeStyle = 'orange';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.stroke();
    ctx.restore();

    const drawPt = (p: Pt2, lbl: string): void => {
      ctx.save();
      ctx.fillStyle = 'rgba(120,160,255,0.95)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3355aa';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      if (coordsQ) {
        ctx.fillStyle = '#1a1a8a';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillText(lbl, p.x + 9, p.y - 6);
      }
      ctx.restore();
    };
    drawPt(p0, `(${fmt(pts[0].x)}, ${fmt(pts[0].y)})`);
    drawPt(p1, `(${fmt(pts[1].x)}, ${fmt(pts[1].y)})`);

    const d = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    ctx.save();
    ctx.fillStyle = '#1a1a8a';
    ctx.font = 'bold 15px Arial';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      `d = √((${fmt(pts[1].x)} − ${fmt(pts[0].x)})² + (${fmt(pts[1].y)} − ${fmt(pts[0].y)})²)`,
      12,
      10,
    );
    ctx.fillStyle = 'orange';
    ctx.fillText(`≈ ${fmt(d)}`, 12, 32);
    ctx.restore();
  };

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    let best = -1;
    let bd = 24;
    for (let i = 0; i < 2; i++) {
      const dd = Math.hypot(map.toX(pts[i].x) - x, map.toY(pts[i].y) - y);
      if (dd < bd) {
        bd = dd;
        best = i;
      }
    }
    if (best < 0) return;
    dragIdx = best;
    ev.preventDefault();
    can.setPointerCapture(ev.pointerId);
  });
  can.addEventListener('pointermove', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    if (dragIdx < 0) {
      let near = false;
      for (let i = 0; i < 2; i++) {
        if (Math.hypot(map.toX(pts[i].x) - x, map.toY(pts[i].y) - y) < 20) near = true;
      }
      can.style.cursor = near ? 'grab' : 'default';
      return;
    }
    const wx = Math.max(view.xmin + 0.1, Math.min(view.xmax - 0.1, Math.round(map.toWX(x) * 4) / 4));
    const wy = Math.max(view.ymin + 0.1, Math.min(view.ymax - 0.1, Math.round(map.toWY(y) * 4) / 4));
    pts[dragIdx] = { x: wx, y: wy };
    draw();
  });
  const endDrag = (): void => {
    dragIdx = -1;
  };
  can.addEventListener('pointerup', endDrag);
  can.addEventListener('pointercancel', endDrag);

  draw();
}

/* ---------------- 线段的中点（原页 geom-line-equn.js?mode=mid） ---------------- */
function buildLineMid(box: Box): void {
  const W = 560;
  const H = 400;
  const inner = el('div', 'background:#fff;border:1px solid #ccd;border-radius:16px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);
  const view: View = { xmin: -2, ymin: -1.9, xmax: 15, ymax: 11.5 };
  const map = makeMap(view, W, H);
  const INIT: Pt2[] = [{ x: 3, y: 4 }, { x: 11, y: 8 }];
  let pts: Pt2[] = INIT.map((p) => ({ ...p }));
  let coordsQ = true;
  let dragIdx = -1;

  const btnBar = el('div', 'position:absolute;right:4px;bottom:12px;z-index:5;');
  const coordsBtn = mkBtn('坐标', () => {
    coordsQ = !coordsQ;
    coordsBtn.classList.toggle('is-on', coordsQ);
    draw();
  });
  coordsBtn.classList.toggle('is-on', coordsQ);
  const resetBtn = mkBtn('重置', () => {
    pts = INIT.map((p) => ({ ...p }));
    draw();
  });
  btnBar.append(coordsBtn, resetBtn);
  inner.appendChild(btnBar);

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    drawGrid(ctx, W, H, view, map);
    const p0 = { x: map.toX(pts[0].x), y: map.toY(pts[0].y) };
    const p1 = { x: map.toX(pts[1].x), y: map.toY(pts[1].y) };
    const mx = (pts[0].x + pts[1].x) / 2;
    const my = (pts[0].y + pts[1].y) / 2;
    const pm = { x: map.toX(mx), y: map.toY(my) };

    ctx.save();
    ctx.strokeStyle = 'rgba(0,0,180,0.75)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.stroke();

    const dot = (p: Pt2, fill: string): void => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
      ctx.fill();
    };
    dot(p0, 'rgba(120,160,255,0.95)');
    dot(p1, 'rgba(120,160,255,0.95)');
    dot(pm, 'rgba(255,80,80,0.95)');

    ctx.font = 'bold 14px Arial';
    ctx.fillStyle = '#1a1a8a';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    if (coordsQ) {
      ctx.fillText(`(${fmt(pts[0].x)}, ${fmt(pts[0].y)})`, p0.x + 9, p0.y - 6);
      ctx.fillText(`(${fmt(pts[1].x)}, ${fmt(pts[1].y)})`, p1.x + 9, p1.y - 6);
    }
    ctx.font = 'bold 19px Arial';
    ctx.fillStyle = '#111';
    ctx.textBaseline = 'middle';
    ctx.fillText(`M = (${fmt(mx)}, ${fmt(my)})`, pm.x + 10, pm.y - 14);
    ctx.restore();
  };

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    let best = -1;
    let bd = 24;
    for (let i = 0; i < 2; i++) {
      const dd = Math.hypot(map.toX(pts[i].x) - x, map.toY(pts[i].y) - y);
      if (dd < bd) {
        bd = dd;
        best = i;
      }
    }
    if (best < 0) return;
    dragIdx = best;
    ev.preventDefault();
    can.setPointerCapture(ev.pointerId);
  });
  can.addEventListener('pointermove', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    if (dragIdx < 0) {
      let near = false;
      for (let i = 0; i < 2; i++) {
        if (Math.hypot(map.toX(pts[i].x) - x, map.toY(pts[i].y) - y) < 20) near = true;
      }
      can.style.cursor = near ? 'grab' : 'default';
      return;
    }
    const wx = Math.max(view.xmin + 0.1, Math.min(view.xmax - 0.1, Math.round(map.toWX(x) * 4) / 4));
    const wy = Math.max(view.ymin + 0.1, Math.min(view.ymax - 0.1, Math.round(map.toWY(y) * 4) / 4));
    pts[dragIdx] = { x: wx, y: wy };
    draw();
  });
  const endDrag = (): void => {
    dragIdx = -1;
  };
  can.addEventListener('pointerup', endDrag);
  can.addEventListener('pointercancel', endDrag);

  draw();
}

/* ---------------- 变换类通用图形（translate / rotate / resize 共用） ---------------- */
const TRANSFORM_SHAPES: Pt2[][] = [
  [{ x: 120, y: -90 }, { x: 10, y: -50 }, { x: 90, y: 0 }],
  [{ x: 120, y: 50 }, { x: -40, y: 50 }, { x: -40, y: -20 }, { x: 120, y: -20 }],
  [{ x: 0, y: 0 }, { x: 130, y: 0 }, { x: 130, y: -30 }, { x: 30, y: -30 }, { x: 30, y: -90 }, { x: 0, y: -90 }],
  [{ x: 60, y: -40 }, { x: 120, y: -40 }, { x: 140, y: -90 }, { x: 90, y: -130 }, { x: 40, y: -90 }],
];

/** 画一个带箭头的图钉（可拖动的旋转 / 缩放中心） */
function drawPin(ctx: CanvasRenderingContext2D, p: Pt2, dragging: boolean): void {
  ctx.save();
  ctx.fillStyle = dragging ? '#cc2222' : '#e04040';
  ctx.strokeStyle = '#7a1010';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(p.x, p.y - 12, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(p.x - 3, p.y - 6);
  ctx.lineTo(p.x, p.y + 8);
  ctx.lineTo(p.x + 3, p.y - 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.beginPath();
  ctx.arc(p.x - 3, p.y - 15, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawGridLines(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  step = 20,
  color = 'rgba(150,180,230,0.55)',
): void {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y <= H; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.restore();
}

/** 画多边形（自动首尾闭合） */
function tracePoly(
  ctx: CanvasRenderingContext2D,
  pts: Pt2[],
  ox: number,
  oy: number,
): void {
  ctx.beginPath();
  pts.forEach((p, i) => {
    const px = ox + p.x;
    const py = oy + p.y;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();
}

/* ---------------- 平移（原页 translate.js） ---------------- */
function buildTranslate(box: Box): void {
  const W = 400;
  const H = 500;
  const TOP = 110;
  const CH = H - TOP;
  const inner = el('div', 'background:#def;border-radius:20px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, CH, `top:${TOP}px;background:#fff;`);
  const midX = 200;
  const midY = 200;
  let shapeNo = 0;
  let ang = 30;
  let dlen = 50;
  let ctrX = 30;
  let ctrY = 40;
  let polarQ = true;
  let playQ = false;
  let t = 1;
  let timer: number | null = null;

  const offset = (): Pt2 => {
    if (polarQ) {
      const a = (ang * Math.PI) / 180;
      return { x: dlen * Math.cos(a), y: -dlen * Math.sin(a) };
    }
    return { x: ctrX, y: -ctrY };
  };

  const polarBox = el('div', 'position:absolute;left:140px;top:34px;display:flex;flex-direction:column;gap:4px;z-index:5;');
  polarBox.append(
    mkNumField('角度', ang, 15, -360, 360, (v) => {
      ang = v;
      draw();
    }),
    mkNumField('距离', dlen, 10, -300, 300, (v) => {
      dlen = v;
      draw();
    }),
  );
  const cartBox = el('div', 'position:absolute;left:140px;top:34px;display:none;flex-direction:column;gap:4px;z-index:5;');
  cartBox.append(
    mkNumField('X', ctrX, 10, -300, 300, (v) => {
      ctrX = v;
      draw();
    }),
    mkNumField('Y', ctrY, 10, -300, 300, (v) => {
      ctrY = v;
      draw();
    }),
  );
  inner.append(polarBox, cartBox);

  const modeBtn = mkBtn(
    '角度、距离',
    () => {
      polarQ = !polarQ;
      polarBox.style.display = polarQ ? 'flex' : 'none';
      cartBox.style.display = polarQ ? 'none' : 'flex';
      modeBtn.textContent = polarQ ? '角度、距离' : '水平、竖直';
      draw();
    },
    'position:absolute;left:215px;top:4px;z-index:6;min-width:96px;',
  );
  inner.appendChild(modeBtn);

  const nextBtn = mkBtn(
    '换个图形',
    () => {
      shapeNo = (shapeNo + 1) % TRANSFORM_SHAPES.length;
      t = 1;
      draw();
    },
    'position:absolute;left:5px;top:6px;z-index:6;',
  );
  inner.appendChild(nextBtn);

  const playBtn = mkBtn(
    '播放',
    () => {
      if (playQ) {
        playQ = false;
        if (timer !== null) {
          window.clearInterval(timer);
          timer = null;
        }
        playBtn.textContent = '播放';
        return;
      }
      playQ = true;
      playBtn.textContent = '暂停';
      t = 0;
      timer = window.setInterval(() => {
        t += 0.05;
        if (t > 1.25) {
          t = 0;
          shapeNo = (shapeNo + 1) % TRANSFORM_SHAPES.length;
        }
        draw();
      }, 50);
    },
    'position:absolute;left:96px;top:46px;z-index:6;',
  );
  inner.appendChild(playBtn);

  const draw = (): void => {
    ctx.clearRect(0, 0, W, CH);
    drawGridLines(ctx, W, CH);
    const shape = TRANSFORM_SHAPES[shapeNo];
    const off = offset();
    const tt = Math.min(1, t);

    ctx.save();
    // 原图形
    tracePoly(ctx, shape, midX, midY);
    ctx.fillStyle = 'rgba(120,160,255,0.35)';
    ctx.fill();
    ctx.strokeStyle = '#4455cc';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 平移中的图形
    const ox = off.x * tt;
    const oy = off.y * tt;
    tracePoly(ctx, shape, midX + ox, midY + oy);
    ctx.fillStyle = 'rgba(255,200,80,0.55)';
    ctx.fill();
    ctx.strokeStyle = '#cc6600';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 平移箭头
    if (Math.hypot(ox, oy) > 4) {
      ctx.strokeStyle = '#cc6600';
      ctx.fillStyle = '#cc6600';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(midX, midY);
      ctx.lineTo(midX + ox, midY + oy);
      ctx.stroke();
      const a = Math.atan2(oy, ox);
      ctx.beginPath();
      ctx.moveTo(midX + ox, midY + oy);
      ctx.lineTo(midX + ox - 10 * Math.cos(a - 0.4), midY + oy - 10 * Math.sin(a - 0.4));
      ctx.lineTo(midX + ox - 10 * Math.cos(a + 0.4), midY + oy - 10 * Math.sin(a + 0.4));
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  };

  draw();
}

/* ---------------- 旋转示例：每个点画出一个圆（原页 rotate-example.js） ---------------- */
function buildRotateExample(box: Box): void {
  const W = 300;
  const H = 300;
  const inner = el('div', 'background:#def;border-radius:20px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);
  const mid: Pt2 = { x: 140, y: 140 };
  const PTSS: Pt2[][] = [
    [{ x: 120, y: 50 }, { x: -40, y: 50 }, { x: -40, y: -20 }, { x: 120, y: -20 }],
    [{ x: 90, y: 80 }, { x: 10, y: 50 }, { x: 60, y: 20 }],
  ];
  let shapeNo = 0;
  let frame = 0;
  let ang = 0;
  let playQ = true;
  let rafId = 0;

  const playBtn = mkBtn(
    '暂停',
    () => {
      playQ = !playQ;
      playBtn.textContent = playQ ? '暂停' : '播放';
      if (playQ) start();
    },
    'position:absolute;right:5px;top:5px;z-index:5;',
  );
  inner.appendChild(playBtn);

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.fillStyle = '#999';
    ctx.beginPath();
    ctx.arc(mid.x, mid.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const shape = PTSS[shapeNo];
    const cos = Math.cos(ang);
    const sin = Math.sin(ang);
    const cur = shape.map((p) => ({
      x: mid.x + p.x * cos - p.y * sin,
      y: mid.y + p.x * sin + p.y * cos,
    }));

    ctx.save();
    tracePoly(ctx, cur, 0, 0);
    ctx.fillStyle = 'rgba(120,160,255,0.4)';
    ctx.fill();
    ctx.strokeStyle = '#3355cc';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    const drawCircleFor = (i: number): void => {
      const p = cur[i];
      const r = dist(mid, p);
      ctx.save();
      ctx.strokeStyle = 'rgba(90,150,220,0.8)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(mid.x, mid.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'orange';
      ctx.fillStyle = 'orange';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(mid.x, mid.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      const a = Math.atan2(p.y - mid.y, p.x - mid.x);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - 9 * Math.cos(a - 0.4), p.y - 9 * Math.sin(a - 0.4));
      ctx.lineTo(p.x - 9 * Math.cos(a + 0.4), p.y - 9 * Math.sin(a + 0.4));
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    if (frame >= 200 && frame < 500) drawCircleFor(0);
    if (frame >= 500) {
      for (let i = 0; i < cur.length; i++) drawCircleFor(i);
    }
  };

  const loop = (): void => {
    if (!playQ) return;
    frame = (frame + 1) % 800;
    ang -= 0.02;
    if (frame === 0) shapeNo = (shapeNo + 1) % PTSS.length;
    draw();
    rafId = requestAnimationFrame(loop);
  };
  const start = (): void => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(loop);
  };

  draw();
  start();
}

/* ---------------- 旋转：拖动图钉（原页 rotate-drag.js） ---------------- */
function buildRotateDrag(box: Box): void {
  const W = 360;
  const H = 360;
  const inner = el('div', 'background:#def;border-radius:20px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);
  const SHAPES: Pt2[][] = [
    [{ x: 120, y: 50 }, { x: -40, y: 50 }, { x: -40, y: -20 }, { x: 120, y: -20 }],
    [{ x: 90, y: 80 }, { x: 10, y: 50 }, { x: 60, y: 20 }],
    [{ x: 40, y: -70 }, { x: 110, y: -30 }, { x: 30, y: 10 }, { x: 100, y: 60 }],
  ];
  let shapeNo = 0;
  let pin: Pt2 = { x: 140, y: 140 };
  let ang = 0;
  let playQ = false;
  let circlesQ = false;
  let dragging = false;
  let rafId = 0;

  const shapeBtn = mkBtn(
    '换个图形',
    () => {
      shapeNo = (shapeNo + 1) % SHAPES.length;
      draw();
    },
    'position:absolute;left:6px;top:6px;z-index:5;',
  );
  const circlesBtn = mkBtn(
    '圆形',
    () => {
      circlesQ = !circlesQ;
      circlesBtn.classList.toggle('is-on', circlesQ);
      draw();
    },
    'position:absolute;left:90px;top:6px;z-index:5;',
  );
  const playBtn = mkBtn(
    '播放',
    () => {
      playQ = !playQ;
      playBtn.textContent = playQ ? '暂停' : '播放';
      if (playQ) start();
    },
    'position:absolute;right:6px;top:6px;z-index:5;',
  );
  inner.append(shapeBtn, circlesBtn, playBtn);

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    const shape = SHAPES[shapeNo];
    const cos = Math.cos(ang);
    const sin = Math.sin(ang);
    const cur = shape.map((p) => ({
      x: pin.x + p.x * cos + p.y * sin,
      y: pin.y - p.x * sin + p.y * cos,
    }));
    const showCircles = circlesQ || dragging;

    if (showCircles) {
      ctx.save();
      ctx.strokeStyle = 'rgba(90,150,220,0.75)';
      ctx.lineWidth = 1.5;
      cur.forEach((p) => {
        ctx.beginPath();
        ctx.arc(pin.x, pin.y, dist(pin, p), 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();
    }

    ctx.save();
    tracePoly(ctx, cur, 0, 0);
    ctx.fillStyle = 'rgba(120,160,255,0.4)';
    ctx.fill();
    ctx.strokeStyle = '#3355cc';
    ctx.lineWidth = 2;
    ctx.stroke();
    if (showCircles) {
      ctx.strokeStyle = 'orange';
      ctx.fillStyle = 'orange';
      ctx.lineWidth = 1.5;
      cur.forEach((p) => {
        ctx.beginPath();
        ctx.moveTo(pin.x, pin.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    ctx.restore();

    drawPin(ctx, pin, dragging);
    ctx.save();
    ctx.fillStyle = '#666';
    ctx.font = '14px Arial';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('拖动图钉！', 10, H - 10);
    ctx.restore();
  };

  const loop = (): void => {
    if (!playQ) return;
    ang += 0.015;
    draw();
    rafId = requestAnimationFrame(loop);
  };
  const start = (): void => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(loop);
  };

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    if (Math.hypot(x - pin.x, y - pin.y) < 36) {
      dragging = true;
      ev.preventDefault();
      can.setPointerCapture(ev.pointerId);
      draw();
    }
  });
  can.addEventListener('pointermove', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    if (!dragging) {
      can.style.cursor = Math.hypot(x - pin.x, y - pin.y) < 30 ? 'grab' : 'default';
      return;
    }
    pin = { x: Math.max(18, Math.min(W - 18, x)), y: Math.max(18, Math.min(H - 18, y)) };
    draw();
  });
  const endDrag = (): void => {
    if (dragging) {
      dragging = false;
      draw();
    }
  };
  can.addEventListener('pointerup', endDrag);
  can.addEventListener('pointercancel', endDrag);

  draw();
}

/* ---------------- 旋转：选择角度逐点转（原页 rotate.js） ---------------- */
function buildRotate(box: Box): void {
  const W = 400;
  const H = 500;
  const TOP = 110;
  const CH = H - TOP;
  const inner = el('div', 'background:#def;border-radius:20px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, CH, `top:${TOP}px;background:#fff;`);
  let shapeNo = 0;
  let ang = 0;
  let spin = 0;
  let pin: Pt2 = { x: 200, y: 220 };
  let playQ = false;
  let dragging = false;
  let timer: number | null = null;

  const angField = mkNumField('角度', ang, 15, -360, 360, (v) => {
    ang = v;
    spin = 0;
    draw();
  });
  angField.style.position = 'absolute';
  angField.style.left = '130px';
  angField.style.top = '30px';
  angField.style.zIndex = '5';
  inner.appendChild(angField);
  const inp = angField.querySelector('input') as HTMLInputElement;

  const nextBtn = mkBtn(
    '换个图形',
    () => {
      shapeNo = (shapeNo + 1) % TRANSFORM_SHAPES.length;
      draw();
    },
    'position:absolute;left:5px;top:5px;z-index:5;',
  );
  const playBtn = mkBtn(
    '播放',
    () => {
      if (playQ) {
        playQ = false;
        if (timer !== null) {
          window.clearInterval(timer);
          timer = null;
        }
        let next = ((ang + spin + 180) % 360 + 360) % 360 - 180;
        if (next === -180 && ang + spin > 0) next = 180;
        ang = Math.round(next * 100) / 100;
        spin = 0;
        inp.value = String(ang);
        playBtn.textContent = '播放';
        draw();
        return;
      }
      playQ = true;
      playBtn.textContent = '暂停';
      timer = window.setInterval(() => {
        spin += 3;
        draw();
      }, 50);
    },
    'position:absolute;left:96px;top:46px;z-index:5;',
  );
  inner.append(nextBtn, playBtn);

  const draw = (): void => {
    ctx.clearRect(0, 0, W, CH);
    drawGridLines(ctx, W, CH);
    const total = ang + spin;
    const rad = (total * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const shape = TRANSFORM_SHAPES[shapeNo];
    const cur = shape.map((p) => ({
      x: pin.x + p.x * cos + p.y * sin,
      y: pin.y - p.x * sin + p.y * cos,
    }));

    ctx.save();
    // 原图形（虚线）
    tracePoly(ctx, shape, pin.x, pin.y);
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(120,140,200,0.85)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);

    // 旋转后的图形
    tracePoly(ctx, cur, 0, 0);
    ctx.fillStyle = 'rgba(120,160,255,0.35)';
    ctx.fill();
    ctx.strokeStyle = '#3355cc';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 半径线与端点
    ctx.strokeStyle = 'orange';
    ctx.fillStyle = 'orange';
    ctx.lineWidth = 1.5;
    cur.forEach((p) => {
      ctx.beginPath();
      ctx.moveTo(pin.x, pin.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // 第一个顶点的旋转弧线
    const p0 = shape[0];
    const q0 = { x: p0.x * cos + p0.y * sin, y: -p0.x * sin + p0.y * cos };
    const r0 = Math.min(Math.hypot(p0.x, p0.y) * 0.55, 70);
    if (Math.abs(total) > 1 && r0 > 10) {
      ctx.strokeStyle = '#cc2222';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pin.x, pin.y, r0, Math.atan2(p0.y, p0.x), Math.atan2(q0.y, q0.x), total > 0);
      ctx.stroke();
    }
    ctx.restore();

    drawPin(ctx, pin, dragging);
    ctx.save();
    ctx.fillStyle = '#666';
    ctx.font = '14px Arial';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('拖动图钉！', 10, CH - 10);
    ctx.restore();
  };

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, CH);
    if (Math.hypot(x - pin.x, y - pin.y) < 36) {
      dragging = true;
      ev.preventDefault();
      can.setPointerCapture(ev.pointerId);
      draw();
    }
  });
  can.addEventListener('pointermove', (ev) => {
    const [x, y] = localPos(can, ev, W, CH);
    if (!dragging) {
      can.style.cursor = Math.hypot(x - pin.x, y - pin.y) < 30 ? 'grab' : 'default';
      return;
    }
    pin = { x: Math.max(18, Math.min(W - 18, x)), y: Math.max(18, Math.min(CH - 18, y)) };
    draw();
  });
  const endDrag = (): void => {
    if (dragging) {
      dragging = false;
      draw();
    }
  };
  can.addEventListener('pointerup', endDrag);
  can.addEventListener('pointercancel', endDrag);

  draw();
}

/* ---------------- 反射（原页 reflect.js） ---------------- */
const REFLECT_SHAPES: Pt2[][] = [
  [{ x: 120, y: -90 }, { x: 10, y: -50 }, { x: 90, y: 0 }],
  [{ x: 120, y: -60 }, { x: 100, y: -100 }, { x: -20, y: -40 }, { x: 0, y: 0 }],
  [{ x: 0, y: 0 }, { x: 130, y: 0 }, { x: 130, y: -30 }, { x: 30, y: -30 }, { x: 30, y: -90 }, { x: 0, y: -90 }],
  [{ x: 60, y: -40 }, { x: 120, y: -40 }, { x: 140, y: -90 }, { x: 90, y: -130 }, { x: 40, y: -90 }],
];
const REFLECT_CLRS = [
  '#8888ff', '#ffff00', '#ff9900', '#660066', '#00ff00', '#99ff00', '#0099ff', '#00ff99', '#9900ff', '#ff0099',
  '#006666', '#666600', '#990000', '#009999', '#999900', '#003399', '#ff00ff', '#993333', '#330099',
];

function hexAlpha(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

function buildReflect(box: Box): void {
  const W = 400;
  const H = 480;
  const TOP = 80;
  const CH = H - TOP;
  const midX = 200;
  const midY = 200;
  const inner = el('div', 'background:#def;border-radius:20px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, CH, `top:${TOP}px;background:#def;`);

  let shapeNo = 0;
  let typ: 'horiz' | 'vert' | 'diag' = 'vert';
  let linesQ = true;
  let ptr: Pt2 = { x: 200, y: 200 };

  const form = el(
    'div',
    'position:absolute;left:9px;top:9px;text-align:left;padding:5px;font:bold 13px Arial,sans-serif;color:#6600cc;background:rgba(200,220,256,0.7);border-radius:9px;z-index:3;',
  );
  for (const [val, label] of [
    ['horiz', '水平反射'],
    ['vert', '竖直反射'],
    ['diag', '对角线反射'],
  ] as const) {
    const row = el('label', 'display:block;cursor:pointer;line-height:20px;');
    const r = el('input');
    r.type = 'radio';
    r.name = 'mc-reflect-type';
    r.value = val;
    r.checked = val === 'vert';
    r.addEventListener('change', () => {
      if (r.checked) {
        typ = val;
        draw();
      }
    });
    row.append(r, document.createTextNode(' ' + label));
    form.appendChild(row);
  }
  inner.appendChild(form);

  inner.appendChild(
    mkBtn(
      '换个图形',
      () => {
        shapeNo = (shapeNo + 1) % REFLECT_SHAPES.length;
        draw();
      },
      'position:absolute;right:9px;top:9px;z-index:3;font-size:14px;',
    ),
  );

  const linesBtn = mkBtn(
    '辅助线',
    () => {
      linesQ = !linesQ;
      linesBtn.style.background = linesQ
        ? 'linear-gradient(to top right,rgba(120,150,255,1) 0%,rgba(190,210,255,1) 100%)'
        : 'linear-gradient(to top right,rgba(170,190,255,1) 0%,rgba(255,255,255,1) 100%)';
      draw();
    },
    'position:absolute;left:200px;top:25px;z-index:3;',
  );
  inner.appendChild(linesBtn);

  const reflectPt = (p: Pt2, val: number): Pt2 => {
    if (typ === 'horiz') return { x: p.x, y: (val - 200) * 2 - p.y };
    if (typ === 'vert') return { x: (val - 200) * 2 - p.x, y: p.y };
    return { x: val - 400 - p.y, y: val - 400 - p.x };
  };

  const draw = (): void => {
    ctx.clearRect(0, 0, W, CH);
    drawGridLines(ctx, W, CH, 40);
    const pts = REFLECT_SHAPES[shapeNo];
    const clr = REFLECT_CLRS[shapeNo % REFLECT_CLRS.length];

    // 原图形
    tracePoly(ctx, pts, midX, midY);
    ctx.fillStyle = hexAlpha(clr, 0.3);
    ctx.fill();
    ctx.strokeStyle = 'blue';
    ctx.lineWidth = 1;
    ctx.stroke();

    // 镜子线与反射图形
    let val: number;
    ctx.strokeStyle = 'grey';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (typ === 'horiz') {
      val = ptr.y;
      ctx.moveTo(0, ptr.y);
      ctx.lineTo(W, ptr.y);
    } else if (typ === 'diag') {
      val = ptr.x + ptr.y;
      const offset = ptr.x + ptr.y - 400;
      ctx.moveTo(W, offset);
      ctx.lineTo(offset, CH);
    } else {
      val = ptr.x;
      ctx.moveTo(ptr.x, 0);
      ctx.lineTo(ptr.x, CH);
    }
    ctx.stroke();

    const rpts = pts.map((p) => reflectPt(p, val));
    tracePoly(ctx, rpts, midX, midY);
    ctx.fillStyle = hexAlpha(clr, 0.15);
    ctx.fill();
    ctx.strokeStyle = 'steelblue';
    ctx.lineWidth = 1;
    ctx.stroke();

    if (linesQ) {
      pts.forEach((p, i) => {
        const p2 = rpts[i];
        const pm = { x: (p.x + p2.x) / 2, y: (p.y + p2.y) / 2 };
        ctx.strokeStyle = 'orange';
        ctx.fillStyle = 'orange';
        ctx.beginPath();
        ctx.arc(midX + p.x, midY + p.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'orange';
        ctx.beginPath();
        ctx.moveTo(midX + p.x, midY + p.y);
        ctx.lineTo(midX + pm.x, midY + pm.y);
        ctx.stroke();
        ctx.strokeStyle = '#ffcc44';
        ctx.beginPath();
        ctx.moveTo(midX + pm.x, midY + pm.y);
        ctx.lineTo(midX + p2.x, midY + p2.y);
        ctx.stroke();
        ctx.fillStyle = '#ffcc44';
        ctx.beginPath();
        ctx.arc(midX + p2.x, midY + p2.y, 4, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  };

  const setPtr = (ev: PointerEvent): void => {
    const [x, y] = localPos(can, ev, W, CH);
    ptr = { x: Math.max(0, Math.min(W, x)), y: Math.max(0, Math.min(CH, y)) };
    draw();
  };
  can.addEventListener('pointerdown', (ev) => {
    can.setPointerCapture(ev.pointerId);
    setPtr(ev);
  });
  can.addEventListener('pointermove', (ev) => {
    if (ev.buttons > 0 || ev.pointerType === 'touch') setPtr(ev);
  });
  inner.appendChild(
    el('div', 'position:absolute;right:8px;bottom:3px;font:10px Arial;color:#6600cc;', '© 2022 Rod Pierce v0.82'),
  );

  draw();
}

/* ---------------- 放大 / 缩小（原页 resize.js） ---------------- */
const RESIZE_SHAPES: Pt2[][] = [
  [{ x: 120, y: -90 }, { x: 10, y: -50 }, { x: 90, y: 0 }],
  [{ x: 120, y: 50 }, { x: -40, y: 50 }, { x: -40, y: -20 }, { x: 120, y: -20 }],
  [{ x: 0, y: 0 }, { x: 130, y: 0 }, { x: 130, y: -30 }, { x: 30, y: -30 }, { x: 30, y: -90 }, { x: 0, y: -90 }],
  [{ x: 60, y: -40 }, { x: 120, y: -40 }, { x: 140, y: -90 }, { x: 90, y: -130 }, { x: 40, y: -90 }],
];

function buildResize(box: Box): void {
  const W = 400;
  const H = 500;
  const TOP = 110;
  const CH = H - TOP;
  const midX = 200;
  const midY = 200;
  const inner = el('div', 'background:#fff;border-radius:20px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, CH, `top:${TOP}px;background:#fff;`);

  let shapeNo = 0;
  let pts: Pt2[] = RESIZE_SHAPES[0].map((p) => ({ ...p }));
  let curScale = 1;
  let targetScale = 1.5;
  let sttPts: Pt2[] = [];
  let frame = 0;
  let playQ = false;
  let animFactor = 1;
  let raf = 0;
  let pin: Pt2 = { x: 250, y: 220 };
  let dragging = false;

  const drawPinLocal = (): void => {
    ctx.save();
    ctx.fillStyle = dragging ? '#cc2222' : '#e04040';
    ctx.strokeStyle = '#7a1010';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(pin.x, pin.y - 30, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pin.x - 4, pin.y - 22);
    ctx.lineTo(pin.x, pin.y - 4);
    ctx.lineTo(pin.x + 4, pin.y - 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };

  const drawShape = (): void => {
    const clr = REFLECT_CLRS[shapeNo % REFLECT_CLRS.length];
    tracePoly(ctx, pts, midX, midY);
    ctx.fillStyle = hexAlpha(clr, 0.3);
    ctx.fill();
    ctx.strokeStyle = 'blue';
    ctx.lineWidth = 1;
    ctx.stroke();
  };

  const drawMoves = (n: number, factor: number): void => {
    const pinRel = { x: pin.x - midX, y: pin.y - midY };
    ctx.fillStyle = 'blue';
    ctx.strokeStyle = 'blue';
    ctx.beginPath();
    ctx.arc(pin.x, pin.y, 4, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < Math.min(n, sttPts.length); i++) {
      const sp = sttPts[i];
      const endPt = { x: pinRel.x + (sp.x - pinRel.x) * factor, y: pinRel.y + (sp.y - pinRel.y) * factor };
      ctx.strokeStyle = 'orange';
      ctx.fillStyle = 'orange';
      ctx.beginPath();
      ctx.arc(midX + sp.x, midY + sp.y, 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(midX + endPt.x, midY + endPt.y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(pin.x, pin.y);
      ctx.lineTo(midX + sp.x, midY + sp.y);
      ctx.moveTo(midX + sp.x, midY + sp.y);
      ctx.lineTo(midX + endPt.x, midY + endPt.y);
      ctx.stroke();
    }
  };

  const redraw = (): void => {
    ctx.clearRect(0, 0, W, CH);
    drawGridLines(ctx, W, CH, 25);
    drawShape();
    drawPinLocal();
  };

  const scalePts = (base: Pt2[], factor: number): Pt2[] => {
    const pinRel = { x: pin.x - midX, y: pin.y - midY };
    return base.map((p) => ({
      x: pinRel.x + (p.x - pinRel.x) * factor,
      y: pinRel.y + (p.y - pinRel.y) * factor,
    }));
  };

  const doFrame = (): void => {
    frame++;
    ctx.clearRect(0, 0, W, CH);
    drawGridLines(ctx, W, CH, 25);
    if (frame < 200) {
      const f = 1 + (animFactor - 1) * 0;
      drawMoves((sttPts.length / 200) * frame, 1);
      pts = scalePts(sttPts, f);
      drawShape();
    } else if (frame < 300) {
      const pct = (frame - 200) / 100;
      const f = 1 + (animFactor - 1) * pct;
      drawMoves(sttPts.length, animFactor);
      pts = scalePts(sttPts, f);
      drawShape();
    } else if (frame < 400) {
      drawMoves(sttPts.length, animFactor);
      pts = scalePts(sttPts, animFactor);
      drawShape();
    } else {
      pts = scalePts(sttPts, animFactor);
      curScale = targetScale;
      drawShape();
      playQ = false;
      playBtn.textContent = '▶';
      frame = 0;
    }
    drawPinLocal();
    if (playQ) raf = requestAnimationFrame(doFrame);
  };

  const playBtn = mkBtn(
    '▶',
    () => {
      if (playQ) {
        playQ = false;
        playBtn.textContent = '▶';
        cancelAnimationFrame(raf);
        return;
      }
      playQ = true;
      playBtn.textContent = '❚❚';
      frame = 0;
      sttPts = pts.map((p) => ({ ...p }));
      animFactor = targetScale / (curScale || 1);
      raf = requestAnimationFrame(doFrame);
    },
    'position:absolute;left:85px;top:50px;z-index:5;width:46px;height:46px;border-radius:50%;font-size:18px;padding:0;',
  );
  inner.appendChild(playBtn);

  inner.appendChild(
    mkBtn(
      '换个图形',
      () => {
        shapeNo = (shapeNo + 1) % RESIZE_SHAPES.length;
        pts = RESIZE_SHAPES[shapeNo].map((p) => ({ ...p }));
        curScale = 1;
        redraw();
      },
      'position:absolute;left:5px;top:5px;z-index:5;',
    ),
  );

  const field = mkNumField(
    '相对大小',
    targetScale,
    0.25,
    -2.25,
    5,
    (v) => {
      targetScale = v;
    },
    56,
  );
  field.style.position = 'absolute';
  field.style.left = '150px';
  field.style.top = '18px';
  field.style.zIndex = '5';
  inner.appendChild(field);

  const hitPin = (x: number, y: number): boolean => Math.hypot(x - pin.x, y - (pin.y - 26)) < 34;
  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, CH);
    if (hitPin(x, y)) {
      dragging = true;
      can.setPointerCapture(ev.pointerId);
      redraw();
    }
  });
  can.addEventListener('pointermove', (ev) => {
    const [x, y] = localPos(can, ev, W, CH);
    if (dragging) {
      pin = { x: Math.max(24, Math.min(W - 24, x)), y: Math.max(24, Math.min(CH - 10, y)) };
      redraw();
    } else {
      can.style.cursor = hitPin(x, y) ? 'grab' : 'default';
    }
  });
  const endDrag = (): void => {
    if (dragging) {
      dragging = false;
      redraw();
    }
  };
  can.addEventListener('pointerup', endDrag);
  can.addEventListener('pointercancel', endDrag);

  inner.appendChild(
    el('div', 'position:absolute;left:5px;bottom:3px;font:10px Arial;color:#6600cc;', '© 2022 Rod Pierce  v0.82'),
  );
  redraw();
  void curScale;
}

export function initGeometryCoordsWidget(box: HTMLElement, kind: string): boolean {
  switch (kind) {
    case 'geom-dist2pts':
      buildDist2Pts(box);
      return true;
    case 'geom-line-mid':
      buildLineMid(box);
      return true;
    case 'geom-translate':
      buildTranslate(box);
      return true;
    case 'geom-rotate-example':
      buildRotateExample(box);
      return true;
    case 'geom-rotate-drag':
      buildRotateDrag(box);
      return true;
    case 'geom-rotate':
      buildRotate(box);
      return true;
    case 'geom-reflect':
      buildReflect(box);
      return true;
    case 'geom-resize':
      buildResize(box);
      return true;
    default:
      return false;
  }
}
