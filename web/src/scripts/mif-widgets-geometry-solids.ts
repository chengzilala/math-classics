// 几何 · 立体图形（solids）章节的原页交互小部件（原生 DOM / Canvas 重写，Pointer Events 支持鼠标与触屏）
// 对应原页脚本：
//   images/prism-grow.js → geom-prism-grow
//   images/geom-oblique-3d.js?mode=pri4|cyl|cone|sphere → geom-oblique-pri4 / geom-oblique-cyl / geom-oblique-cone / geom-oblique-sphere
//   images/volume-demo.js?mode=mix → geom-volume-demo
//   images/poly-gl.js?mode=cylinder|cone|sphere → geom-solid-cylinder / geom-solid-cone / geom-solid-sphere
//   images/cone-sweep.js → geom-cone-sweep
//   images/balloon.js → geom-balloon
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

function round1(v: number): number {
  return Math.round(v * 10) / 10;
}

/* ---------------- 棱柱生长（原页 prism-grow.js） ---------------- */
function buildPrismGrow(box: Box): void {
  const W = 220;
  const H = 310;
  const inner = el('div', 'background:hsla(240,100%,70%,8%);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);

  const aPts: [number, number][] = [[19, 125], [151, 102], [74, 13]];
  let frame = 0;
  let playing = false;
  let raf = 0;

  const shape = (pts: [number, number][]) => {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.closePath();
  };

  const draw = () => {
    const len = frame;
    const xMv = len / 4;
    const yMv = len;
    const bPts: [number, number][] = aPts.map(([x, y]) => [x + xMv, y + yMv]);

    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    ctx.fillStyle = 'rgba(100,100,0,0.5)';
    shape(aPts);
    ctx.fill();
    ctx.fillStyle = 'rgba(200,100,0,0.5)';
    shape(bPts);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,255,0.8)';
    shape([aPts[0], aPts[2], bPts[2], bPts[0]]);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,0,0.8)';
    shape([aPts[1], aPts[2], bPts[2], bPts[1]]);
    ctx.fill();
  };

  const animate = () => {
    if (!playing) return;
    frame++;
    if (frame > 180) {
      frame = 0;
      playing = false;
      playBtn.textContent = '播放';
      draw();
      return;
    }
    draw();
    raf = requestAnimationFrame(animate);
  };

  const playBtn = mkBtn('播放', () => {
    if (playing) {
      playing = false;
      cancelAnimationFrame(raf);
      playBtn.textContent = '播放';
    } else {
      playing = true;
      playBtn.textContent = '暂停';
      animate();
    }
  }, 'position:absolute;right:6px;top:6px;z-index:2;');
  inner.appendChild(playBtn);
  inner.appendChild(
    el('div', 'position:absolute;left:6px;bottom:4px;font:10px Arial;color:#6600cc;', '© 2021 MathsIsFun.com'),
  );
  draw();
}

/* ---------------- 斜/直立体图形（原页 geom-oblique-3d.js，mode=pri4|cyl|cone|sphere） ---------------- */
type ObliqueMode = 'pri4' | 'cyl' | 'cone' | 'sphere';

function buildOblique(box: Box, mode: ObliqueMode): void {
  const W = 520;
  const H = 340;
  const inner = el('div', 'background:hsla(240,100%,70%,6%);border-radius:10px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);

  const midX = 250;
  const bt = 300;
  const midY = 180;

  const names: Record<ObliqueMode, string> = {
    pri4: '棱柱',
    cyl: '圆柱',
    cone: '圆锥',
    sphere: '球',
  };

  let pts: Pt2[] = [];
  let dragIdx = -1;

  const initPts = (): Pt2[] => {
    if (mode === 'sphere') return [{ x: midX + 90, y: midY }];
    if (mode === 'cone') return [{ x: midX + 80, y: 70 }, { x: midX + 60, y: bt }];
    if (mode === 'cyl') return [{ x: midX + 50, y: 70 }, { x: midX + 70, y: bt }];
    return [{ x: midX + 80, y: 70 }, { x: midX + 70, y: bt }];
  };
  pts = initPts();

  const state: { title: string; descr: string } = { title: names[mode], descr: '' };

  const drawEllipse = (cx: number, cy: number, rx: number, ry: number, sx = 0, sy = 0, sw = Math.PI * 2) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.max(1, rx), Math.max(1, ry), 0, sx, sy, false);
    if (sw !== Math.PI * 2 && mode === 'cone') {
      ctx.ellipse(cx, cy, Math.max(1, rx), Math.max(1, ry), 0, sy, sx, true);
    }
  };

  const drawPrism = () => {
    const dx = pts[0].x - midX;
    const topY = Math.max(30, Math.min(bt - 60, pts[0].y));
    const h = bt - topY;
    const w = 80;
    const d = 34;
    const lean = Math.max(-120, Math.min(160, dx));
    const topShift = lean * (h / 230);
    ctx.strokeStyle = 'hsla(240,100%,50%,1)';
    ctx.lineWidth = 1;
    // 后面
    const backBottom: [number, number] = [midX + w / 2 - d, bt - d * 0.6];
    ctx.fillStyle = 'hsla(240,100%,80%,0.45)';
    // 底面
    ctx.beginPath();
    ctx.moveTo(midX - w / 2, bt);
    ctx.lineTo(midX + w / 2, bt);
    ctx.lineTo(midX + w / 2 - d, bt - d * 0.6);
    ctx.lineTo(midX - w / 2 - d, bt - d * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // 顶面（按斜度平移）
    const topQuad: [number, number][] = [
      [midX - w / 2 + topShift, topY],
      [midX + w / 2 + topShift, topY],
      [midX + w / 2 - d + topShift, topY - d * 0.6],
      [midX - w / 2 - d + topShift, topY - d * 0.6],
    ];
    ctx.fillStyle = 'hsla(240,100%,80%,0.7)';
    ctx.beginPath();
    topQuad.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // 四个侧面
    const side = (i: number, j: number, alpha: number) => {
      ctx.fillStyle = `hsla(210,100%,80%,${alpha})`;
      ctx.beginPath();
      ctx.moveTo(i === 0 ? midX - w / 2 : i === 1 ? midX + w / 2 : midX + w / 2 - d, i < 2 ? bt : bt - d * 0.6);
      ctx.lineTo(i === 0 ? midX - w / 2 : i === 1 ? midX + w / 2 : midX + w / 2 - d, i < 2 ? bt : bt - d * 0.6);
      ctx.lineTo(topQuad[j][0], topQuad[j][1]);
      ctx.lineTo(topQuad[i][0], topQuad[i][1]);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };
    side(0, 1, 0.45);
    side(1, 2, 0.35);
    side(2, 3, 0.3);

    const shaper = round1((w + d) / 80);
    const shapeWd = round1(w / 27);
    const shapeDp = round1(d / 27);
    const shapeHt = round1(h / 27);
    state.descr = `体积 = ${shapeWd} × ${shapeDp} × ${shapeHt} ≈ ${round1(shaper * shapeHt * 3)}`;
    void shaper;
    state.title = mode === 'pri4' ? (Math.abs(dx) < 6 ? '直棱柱' : '斜棱柱') : names[mode];
  };

  const drawCyl = () => {
    const dx = pts[0].x - midX;
    const topY = Math.max(40, Math.min(bt - 60, pts[0].y));
    const h = bt - topY;
    const r = Math.max(20, Math.min(120, pts[1].x - midX));
    const ry = r / 4;
    const lean = Math.max(-120, Math.min(160, dx));
    const topShift = lean * (h / 230);
    ctx.lineWidth = 1;
    // 侧面
    ctx.fillStyle = 'hsla(210,100%,80%,0.55)';
    ctx.beginPath();
    ctx.moveTo(midX - r, bt);
    ctx.lineTo(midX - r + topShift, topY);
    ctx.ellipse(midX + topShift, topY, r, ry, 0, Math.PI, 0, true);
    ctx.lineTo(midX + r, bt);
    ctx.ellipse(midX, bt, r, ry, 0, 0, Math.PI, false);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // 底面
    ctx.fillStyle = 'hsla(240,100%,85%,0.6)';
    drawEllipse(midX, bt, r, ry);
    ctx.fill();
    ctx.stroke();
    // 顶面
    ctx.fillStyle = 'hsla(240,100%,90%,0.7)';
    drawEllipse(midX + topShift, topY, r, ry);
    ctx.fill();
    ctx.stroke();
    // 高（虚线）
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    ctx.lineTo(pts[0].x, bt);
    ctx.stroke();
    ctx.setLineDash([]);
    // 半径
    ctx.beginPath();
    ctx.moveTo(midX, bt);
    ctx.lineTo(midX + r, bt);
    ctx.stroke();

    const shaper = round1(r / 10);
    const shapeHt = round1(h / 10);
    const vol = round1(Math.PI * shaper * shaper * shapeHt);
    state.descr = `体积 = π × ${shaper}² × ${shapeHt} ≈ ${vol}`;
    state.title = '直圆柱与斜圆柱';
    state.title = Math.abs(dx) < 6 ? '直圆柱' : '斜圆柱';
  };

  const drawCone = () => {
    const dx = pts[0].x - midX;
    const topY = Math.max(30, Math.min(bt - 40, pts[0].y));
    const h = bt - topY;
    const r = Math.max(20, Math.min(140, pts[1].x - midX));
    const ry = r / 4;
    ctx.lineWidth = 1;
    // 底面
    ctx.fillStyle = 'hsla(240,100%,90%,0.6)';
    ctx.strokeStyle = 'hsla(240,100%,50%,1)';
    ctx.beginPath();
    ctx.ellipse(midX, bt, r, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // 侧面
    ctx.fillStyle = 'hsla(210,100%,80%,0.6)';
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    ctx.lineTo(midX - r, bt);
    ctx.ellipse(midX, bt, r, ry, 0, Math.PI, 0, true);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // 高（虚线）
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    ctx.lineTo(pts[0].x, bt);
    ctx.stroke();
    ctx.setLineDash([]);
    // 半径
    ctx.beginPath();
    ctx.moveTo(midX, bt);
    ctx.lineTo(midX + r, bt);
    ctx.stroke();

    const shaper = round1(r / 10);
    const shapeHt = round1(h / 10);
    const vol = round1((Math.PI * shaper * shaper * shapeHt) / 3);
    state.descr = `体积 = 1/3 × π × ${shaper}² × ${shapeHt} ≈ ${vol}`;
    state.title = Math.abs(dx) < 6 ? '直圆锥' : '斜圆锥';
  };

  const drawSphere = () => {
    const r = Math.max(20, Math.min(140, pts[0].x - midX));
    const shaper = round1(r / 10);
    const area = round1(4 * Math.PI * shaper * shaper);
    const vol = round1((4 / 3) * Math.PI * shaper * shaper * shaper);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'hsla(240,100%,50%,1)';
    ctx.beginPath();
    ctx.arc(midX, midY, r, 0, Math.PI * 2);
    ctx.fillStyle = 'hsla(210,100%,82%,0.6)';
    ctx.fill();
    ctx.stroke();
    // 赤道椭圆与半径
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.ellipse(midX, midY, r, r / 4, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(midX, midY);
    ctx.lineTo(midX + r, midY);
    ctx.stroke();
    ctx.fillStyle = '#2255aa';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('r', midX + r / 2, midY - 6);
    state.descr = `表面积 = 4 × π × ${shaper}² ≈ ${area}　体积 = (4/3) × π × ${shaper}³ ≈ ${vol}`;
    state.title = '球';
  };

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    if (mode === 'sphere') drawSphere();
    else if (mode === 'cyl') drawCyl();
    else if (mode === 'cone') drawCone();
    else drawPrism();

    // 可拖动的点
    pts.forEach((p, i) => {
      ctx.fillStyle = i === dragIdx ? 'rgba(50,60,200,0.9)' : 'rgba(120,160,255,0.85)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#111';
      ctx.font = 'bold 13px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(mode === 'sphere' ? 'A' : i === 0 ? 'A' : 'B', p.x, p.y - 15);
    });

    titleEl.textContent = state.title;
    descrEl.textContent = state.descr;
  };

  const titleEl = el('div', 'position:absolute;left:0;top:6px;width:100%;text-align:center;font:bold 20px Arial,sans-serif;color:#1a1a8a;pointer-events:none;');
  const descrEl = el('div', 'position:absolute;left:0;top:34px;width:100%;text-align:center;font:15px Arial,sans-serif;color:#224488;pointer-events:none;');
  inner.append(titleEl, descrEl);
  const resetBtn = mkBtn('重置', () => { pts = initPts(); draw(); }, 'position:absolute;right:6px;bottom:6px;z-index:3;');
  inner.appendChild(resetBtn);
  inner.appendChild(
    el('div', 'position:absolute;left:6px;bottom:4px;font:10px Arial;color:#6600cc;', '© 2025 Rod Pierce'),
  );

  const hit = (x: number, y: number): number => {
    for (let i = 0; i < pts.length; i++) {
      if (Math.hypot(pts[i].x - x, pts[i].y - y) < 22) return i;
    }
    return -1;
  };

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    dragIdx = hit(x, y);
    if (dragIdx >= 0) {
      can.setPointerCapture(ev.pointerId);
      draw();
    }
  });
  can.addEventListener('pointermove', (ev) => {
    if (dragIdx < 0) return;
    const [x, y] = localPos(can, ev, W, H);
    const p = pts[dragIdx];
    if (mode === 'sphere') {
      p.x = Math.max(midX + 20, Math.min(midX + 140, x));
    } else if (dragIdx === 0) {
      p.x = Math.max(midX - 60, Math.min(W - 30, x));
      p.y = Math.max(40, Math.min(bt - 40, y));
    } else {
      p.x = Math.max(midX + 20, Math.min(W - 30, x));
      p.y = bt;
    }
    draw();
  });
  const endDrag = (ev: PointerEvent) => {
    if (dragIdx >= 0) {
      try { can.releasePointerCapture(ev.pointerId); } catch { /* ignore */ }
    }
    dragIdx = -1;
    draw();
  };
  can.addEventListener('pointerup', endDrag);
  can.addEventListener('pointercancel', endDrag);
  draw();
}

/* ---------------- 体积演示（原页 volume-demo.js，mode=mix） ---------------- */
type TankType = 'cub' | 'cyl' | 'cone';

function buildVolumeDemo(box: Box): void {
  const W = 360;
  const H = 460;
  const inner = el('div', 'background:hsla(240,100%,70%,8%);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);

  const blockW = 20;
  const blockH = 20;
  const tankHt = 10;
  const baseY = 255;

  let typ: TankType = 'cub';
  let a = 3;
  let b = 3;
  let rad = 2;
  let waterHt = 5;

  const setup = () => {
    const pool: TankType[] = ['cub', 'cub', 'cyl', 'cone'];
    typ = pool[Math.floor(Math.random() * pool.length)];
    if (typ === 'cub') {
      a = 1 + Math.floor(Math.random() * 5);
      b = 1 + Math.floor(Math.random() * 5);
    } else if (typ === 'cyl') {
      rad = 1 + Math.floor(Math.random() * 8) / 2;
    } else {
      rad = 1 + Math.floor(Math.random() * 4);
    }
    waterHt = 2 + Math.floor(Math.random() * (tankHt - 1));
    draw();
  };

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const waterH = waterHt * blockH;
    const topY = baseY - waterH;

    ctx.lineWidth = 1.2;
    ctx.strokeStyle = '#3355aa';

    if (typ === 'cub') {
      const w = a * blockW;
      const d = b * blockW;
      const x0 = 30;
      // 水面后侧与顶
      ctx.fillStyle = 'rgba(80,150,255,0.55)';
      ctx.beginPath();
      ctx.moveTo(x0, topY);
      ctx.lineTo(x0 + w, topY);
      ctx.lineTo(x0 + w + d * 0.45, topY - d * 0.45);
      ctx.lineTo(x0 + d * 0.45, topY - d * 0.45);
      ctx.closePath();
      ctx.fill();
      // 正面
      ctx.beginPath();
      ctx.rect(x0, topY, w, waterH);
      ctx.fill();
      ctx.stroke();
      // 顶面边
      ctx.beginPath();
      ctx.moveTo(x0, topY);
      ctx.lineTo(x0 + d * 0.45, topY - d * 0.45);
      ctx.lineTo(x0 + w + d * 0.45, topY - d * 0.45);
      ctx.lineTo(x0 + w, topY);
      ctx.stroke();
      // 侧
      ctx.beginPath();
      ctx.moveTo(x0 + w, topY);
      ctx.lineTo(x0 + w + d * 0.45, topY - d * 0.45);
      ctx.lineTo(x0 + w + d * 0.45, topY - d * 0.45 + waterH);
      ctx.lineTo(x0 + w, baseY);
      ctx.stroke();
      // 空容器轮廓
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(60,80,140,0.5)';
      ctx.beginPath();
      ctx.rect(x0, baseY - tankHt * blockH, w, tankHt * blockH);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (typ === 'cyl') {
      const r = rad * blockW * 1.6;
      const x0 = 150;
      const ry = r / 3.2;
      // 水面顶
      ctx.fillStyle = 'rgba(120,180,255,0.85)';
      ctx.beginPath();
      ctx.ellipse(x0, topY, r, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // 水身
      ctx.fillStyle = 'rgba(80,150,255,0.55)';
      ctx.beginPath();
      ctx.moveTo(x0 - r, topY);
      ctx.lineTo(x0 - r, baseY);
      ctx.ellipse(x0, baseY, r, ry, 0, Math.PI, 0, true);
      ctx.lineTo(x0 + r, topY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // 空容器
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(60,80,140,0.5)';
      ctx.beginPath();
      ctx.moveTo(x0 - r, baseY - tankHt * blockH);
      ctx.lineTo(x0 - r, baseY);
      ctx.ellipse(x0, baseY, r, ry, 0, Math.PI, 0, true);
      ctx.lineTo(x0 + r, baseY - tankHt * blockH);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(x0, baseY - tankHt * blockH, r, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      const r = rad * blockW * 1.6;
      const x0 = 150;
      const ry = r / 3.2;
      const surfR = r * (waterHt / tankHt);
      const surfY = topY;
      // 水（圆台形）
      ctx.fillStyle = 'rgba(80,150,255,0.55)';
      ctx.beginPath();
      ctx.moveTo(x0 - surfR, surfY);
      ctx.ellipse(x0, baseY, r, ry, 0, Math.PI, 0, true);
      ctx.lineTo(x0 + surfR, surfY);
      ctx.ellipse(x0, surfY, surfR, ry * (surfR / r), 0, 0, Math.PI, true);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // 水面
      ctx.fillStyle = 'rgba(120,180,255,0.85)';
      ctx.beginPath();
      ctx.ellipse(x0, surfY, surfR, ry * (surfR / r), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // 容器
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(60,80,140,0.5)';
      ctx.beginPath();
      ctx.moveTo(x0, baseY - tankHt * blockH);
      ctx.lineTo(x0 - r, baseY);
      ctx.ellipse(x0, baseY, r, ry, 0, Math.PI, 0, true);
      ctx.lineTo(x0, baseY - tankHt * blockH);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 读数（与 tumbl 一致：体积、底面积、半径）
    let area = 0;
    let vol = 0;
    let surfaceRad = 0;
    const ht = waterHt;
    if (typ === 'cub') {
      area = a * b;
      vol = a * b * ht;
    } else if (typ === 'cyl') {
      area = Math.PI * rad * rad;
      vol = area * ht;
    } else {
      surfaceRad = rad * (ht / tankHt);
      area = Math.PI * surfaceRad * surfaceRad;
      vol = (area * ht) / 3;
    }
    ctx.fillStyle = '#0000cc';
    ctx.font = 'bold 21px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`体积 = ${vol.toPrecision(3)}`, 26, 42);
    ctx.fillStyle = '#008800';
    ctx.font = '17px Arial';
    ctx.fillText(`底面积 = ${area.toPrecision(3)}`, 26, 66);
    if (typ !== 'cub') {
      ctx.fillStyle = '#3399cc';
      ctx.fillText(`半径 = ${surfaceRad.toPrecision(3)}`, 26, 88);
    }
    ctx.fillStyle = '#555';
    ctx.font = '14px Arial';
    ctx.fillText('上下移动指针改变水位', 26, 448);
  };

  const setFromPointer = (ev: PointerEvent) => {
    const [, y] = localPos(can, ev, W, H);
    let ht = (baseY - y) / blockH;
    ht = Math.max(0, Math.min(tankHt, ht));
    if (Math.abs(Math.round(ht) - ht) < 0.1) ht = Math.round(ht);
    waterHt = ht;
    draw();
  };

  can.addEventListener('pointerdown', (ev) => {
    can.setPointerCapture(ev.pointerId);
    setFromPointer(ev);
  });
  can.addEventListener('pointermove', (ev) => {
    if (ev.buttons > 0 || ev.pointerType === 'touch') {
      if (ev.buttons > 0 || (can as HTMLCanvasElement & { _touchDown?: boolean })._touchDown) setFromPointer(ev);
    }
  });
  can.addEventListener('pointerup', () => {
    (can as HTMLCanvasElement & { _touchDown?: boolean })._touchDown = false;
  });
  can.addEventListener('pointercancel', () => {
    (can as HTMLCanvasElement & { _touchDown?: boolean })._touchDown = false;
  });

  const newBtn = mkBtn('换一个', () => setup(), 'position:absolute;right:6px;top:6px;z-index:3;');
  inner.appendChild(newBtn);
  inner.appendChild(
    el('div', 'position:absolute;left:6px;bottom:4px;font:10px Arial;color:#6600cc;', '© 2021 MathsIsFun.com'),
  );
  setup();
}

/* ---------------- 可旋转的立体图形（原页 poly-gl.js） ---------------- */
type V3 = [number, number, number];
type Face3 = { idx: number[]; par: number };

function solidMesh(mode: 'cylinder' | 'cone' | 'sphere'): { verts: V3[]; faces: Face3[] } {
  const verts: V3[] = [];
  const faces: Face3[] = [];
  let par = 0;
  if (mode === 'sphere') {
    const LAT = 14;
    const LON = 28;
    for (let i = 0; i <= LAT; i++) {
      const th = (i / LAT) * Math.PI;
      for (let j = 0; j < LON; j++) {
        const ph = (j / LON) * Math.PI * 2;
        verts.push([Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)]);
      }
    }
    const idx = (i: number, j: number): number => i * LON + ((j + LON) % LON);
    for (let i = 0; i < LAT; i++) {
      for (let j = 0; j < LON; j++) {
        faces.push({ idx: [idx(i, j), idx(i + 1, j), idx(i + 1, j + 1), idx(i, j + 1)], par: par++ });
      }
    }
  } else if (mode === 'cylinder') {
    const N = 28;
    for (let j = 0; j < N; j++) {
      const a = (j / N) * Math.PI * 2;
      verts.push([Math.cos(a), 1, Math.sin(a)]);
    }
    for (let j = 0; j < N; j++) {
      const a = (j / N) * Math.PI * 2;
      verts.push([Math.cos(a), -1, Math.sin(a)]);
    }
    for (let j = 0; j < N; j++) {
      faces.push({ idx: [j, (j + 1) % N, N + ((j + 1) % N), N + j], par: (j % 2) });
    }
    faces.push({ idx: Array.from({ length: N }, (_, j) => j), par: 0 });
    faces.push({ idx: Array.from({ length: N }, (_, j) => N + j), par: 1 });
  } else {
    const N = 28;
    verts.push([0, 1.15, 0]);
    for (let j = 0; j < N; j++) {
      const a = (j / N) * Math.PI * 2;
      verts.push([Math.cos(a), -0.85, Math.sin(a)]);
    }
    for (let j = 0; j < N; j++) {
      faces.push({ idx: [0, 1 + j, 1 + ((j + 1) % N)], par: j % 2 });
    }
    faces.push({ idx: Array.from({ length: N }, (_, j) => 1 + j), par: 1 });
  }
  return { verts, faces };
}

function hsl(h: number, s: number, l: number): string {
  return `hsl(${((h % 360) + 360) % 360},${s}%,${l}%)`;
}

function solidFaceColor(style: string, f: Face3, i: number, total: number, shade: number): string {
  const l = 30 + shade * 45;
  switch (style) {
    case 'Confetti': {
      const h = (f.par * 137.5 + i * 47) % 360;
      return hsl(h, 85, Math.min(88, l + 12));
    }
    case 'Multi':
      return [hsl(0, 80, l), hsl(120, 70, l), hsl(220, 80, l)][f.par % 3];
    case 'Pattern':
      return f.par % 2 ? hsl(28, 85, l) : hsl(220, 65, l);
    case 'TwoTone':
      return f.par % 2 ? hsl(45, 95, l) : hsl(300, 70, l);
    case 'Rainbow':
    default: {
      const h = (i / Math.max(1, total)) * 360;
      return hsl(h, 80, l);
    }
  }
}

function buildSolid(box: Box, mode: 'cylinder' | 'cone' | 'sphere'): void {
  const SIZE = 450;
  const inner = el('div', 'position:relative;background:#fbfbff;border-radius:10px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, SIZE, SIZE);
  const { can, ctx } = mkCanvas(inner, SIZE, SIZE);
  const mesh = solidMesh(mode);

  let style = 'Rainbow';
  let holes = false;
  let spin = true;
  let yaw = 0.6;
  let pitch = 0.35;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let raf = 0;

  const selCls =
    'position:absolute;z-index:3;font:13px Arial,sans-serif;color:#19667d;border:1px solid #88aaff;border-radius:8px;padding:1px 4px;background:#eef4ff;';
  const spinBtn = mkBtn('停止', () => {
    spin = !spin;
    spinBtn.textContent = spin ? '停止' : '旋转';
  }, 'position:absolute;left:6px;top:6px;z-index:3;');
  inner.appendChild(spinBtn);
  inner.appendChild(el('span', 'position:absolute;left:70px;top:11px;z-index:3;font:13px Arial;color:#333;', '样式：'));
  const sel = el('select', `${selCls}left:120px;top:7px;`);
  for (const [val, label] of [
    ['Rainbow', '彩虹'],
    ['Confetti', '彩纸'],
    ['Multi', '多色'],
    ['Pattern', '图案'],
    ['TwoTone', '双色'],
  ]) {
    const opt = el('option', '', label);
    opt.value = val;
    sel.appendChild(opt);
  }
  sel.addEventListener('change', () => {
    style = sel.value;
  });
  inner.appendChild(sel);

  if (mode === 'sphere') {
    inner.appendChild(el('span', 'position:absolute;left:232px;top:11px;z-index:3;font:13px Arial;color:#333;', '球面：'));
    const sel2 = el('select', `${selCls}left:280px;top:7px;`);
    for (const [val, label] of [
      ['whole', '整体'],
      ['holes', '镂空'],
    ]) {
      const opt = el('option', '', label);
      opt.value = val;
      sel2.appendChild(opt);
    }
    sel2.addEventListener('change', () => {
      holes = sel2.value === 'holes';
    });
    inner.appendChild(sel2);
  }

  const project = (v: V3, cy: number, sy: number, cp: number, sp: number): [number, number, number] => {
    const x1 = v[0] * cy + v[2] * sy;
    const z1 = -v[0] * sy + v[2] * cy;
    const y2 = v[1] * cp - z1 * sp;
    const z2 = v[1] * sp + z1 * cp;
    return [x1, y2, z2];
  };

  const draw = (): void => {
    ctx.clearRect(0, 0, SIZE, SIZE);
    const cx = SIZE / 2;
    const cyc = SIZE / 2 + 8;
    const K = 150;
    const CAM = 3.4;
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const pts = mesh.verts.map((v) => {
      const [x, y, z] = project(v, cy, sy, cp, sp);
      const persp = CAM / (CAM - z);
      return { x: cx + x * K * persp, y: cyc - y * K * persp, z };
    });
    const order = mesh.faces
      .map((f, i) => {
        let zsum = 0;
        for (const k of f.idx) zsum += pts[k].z;
        return { f, i, z: zsum / f.idx.length };
      })
      .sort((a, b) => a.z - b.z);
    const total = mesh.faces.length;
    for (const { f, i } of order) {
      if (holes && f.par % 2 === 0) continue;
      // 法向 → 明暗
      const p0 = pts[f.idx[0]];
      const p1 = pts[f.idx[1]];
      const p2 = pts[f.idx[2]];
      const ax = p1.x - p0.x;
      const ay = p1.y - p0.y;
      const az = p1.z - p0.z;
      const bx = p2.x - p0.x;
      const by = p2.y - p0.y;
      const bz = p2.z - p0.z;
      let nx = ay * bz - az * by;
      let ny = az * bx - ax * bz;
      let nz = ax * by - ay * bx;
      const nl = Math.hypot(nx, ny, nz) || 1;
      nx /= nl;
      ny /= nl;
      nz /= nl;
      const dot = Math.abs(nx * 0.35 + ny * 0.5 + nz * 0.79);
      const shade = 0.25 + 0.75 * dot;
      ctx.beginPath();
      f.idx.forEach((k, j) => {
        if (j === 0) ctx.moveTo(pts[k].x, pts[k].y);
        else ctx.lineTo(pts[k].x, pts[k].y);
      });
      ctx.closePath();
      ctx.fillStyle = solidFaceColor(style, f, i, total, shade);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 0.4;
      ctx.stroke();
    }
  };

  const tick = (): void => {
    if (spin && !dragging) yaw += 0.012;
    draw();
    raf = requestAnimationFrame(tick);
  };

  can.addEventListener('pointerdown', (ev) => {
    dragging = true;
    can.setPointerCapture(ev.pointerId);
    const [x, y] = localPos(can, ev, SIZE, SIZE);
    lastX = x;
    lastY = y;
    can.style.cursor = 'grabbing';
  });
  can.addEventListener('pointermove', (ev) => {
    if (!dragging) return;
    const [x, y] = localPos(can, ev, SIZE, SIZE);
    yaw += (x - lastX) * 0.012;
    pitch = Math.max(-1.2, Math.min(1.2, pitch + (y - lastY) * 0.012));
    lastX = x;
    lastY = y;
  });
  const endDrag = (): void => {
    dragging = false;
    can.style.cursor = 'grab';
  };
  can.addEventListener('pointerup', endDrag);
  can.addEventListener('pointercancel', endDrag);
  can.style.cursor = 'grab';

  inner.appendChild(
    el('div', 'position:absolute;left:5px;bottom:3px;font:10px Arial;color:#6600cc;pointer-events:none;', '© 2022 Rod Pierce'),
  );
  draw();
  raf = requestAnimationFrame(tick);
  // 页面隐藏时暂停循环、显示时恢复
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else raf = requestAnimationFrame(tick);
  });
}

/* ---------------- 三角形旋转扫出圆锥（原页 cone-sweep.js） ---------------- */
function buildConeSweep(box: Box): void {
  const W = 240;
  const H = 280;
  const inner = el('div', 'position:relative;background:#eeeeff;border-radius:20px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);

  const midX = 110;
  const midY = 220;
  const topX = 130;
  const topY = 20;
  const rot = Math.asin((topX - midX) / (topY - midY));

  type P = { x: number; y: number };
  const arcPts: P[] = [];
  const steps = Math.max(1, Math.trunc(Math.PI * 2 * 30));
  for (let i = 0; i <= steps; i++) {
    const rad = (Math.PI * 2 * i) / steps;
    arcPts.push({ x: midX + Math.cos(rad) * 90, y: midY - Math.sin(rad) * 40 });
  }
  const cr = Math.cos(rot);
  const sr = Math.sin(rot);
  const pts: P[] = arcPts.map((p) => {
    const x = p.x - midX;
    const y = p.y - midY;
    return { x: x * cr + y * sr + midX, y: -x * sr + y * cr + midY };
  });

  let frame = 0;
  let playQ = false;
  let raf = 0;

  const step = (): void => {
    // 淡出上一帧（与原页相同的半透明擦除）
    ctx.fillStyle = 'rgba(238,238,255,0.04)';
    ctx.fillRect(0, 0, W, H);
    frame = (frame + 1) % pts.length;
    const pt = pts[frame];
    ctx.strokeStyle = 'blue';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.fillStyle = 'rgba(0,0,255,0.4)';
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.lineTo(midX, midY);
    ctx.lineTo(pt.x, pt.y);
    ctx.closePath();
    ctx.stroke();
    ctx.fill();
    if (playQ) raf = requestAnimationFrame(step);
  };

  const playBtn = mkBtn(
    '▶',
    () => {
      playQ = !playQ;
      playBtn.textContent = playQ ? '❚❚' : '▶';
      if (playQ) raf = requestAnimationFrame(step);
    },
    'position:absolute;right:6px;top:6px;z-index:2;font-size:20px;padding:0 10px;',
  );
  inner.appendChild(playBtn);
}

/* ---------------- 吹气球（原页 balloon.js） ---------------- */
function buildBalloon(box: Box): void {
  const W = 250;
  const H = 250;
  const inner = el('div', 'position:relative;background:#fff;border-radius:20px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);

  const imgs: HTMLImageElement[] = [];
  for (let i = 1; i <= 6; i++) {
    const im = el(
      'img',
      'position:absolute;left:0;top:0;height:230px;opacity:0;transition:all 1s;',
    );
    im.src = `/images/geometry/balloon${i}.svg`;
    im.alt = '';
    inner.appendChild(im);
    imgs.push(im);
  }

  const can = el('canvas', 'position:absolute;left:0;top:0;border:none;z-index:1;opacity:0;transition:opacity .15s;');
  can.width = W * 2;
  can.height = H * 2;
  can.style.width = `${W}px`;
  can.style.height = `${H}px`;
  const ctx = can.getContext('2d')!;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  inner.appendChild(can);

  const drawPuff = (): void => {
    ctx.clearRect(0, 0, W, H);
    const yStt = 102;
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'white';
    ctx.beginPath();
    ctx.moveTo(20, yStt + 10);
    ctx.quadraticCurveTo(90, yStt + 10, 90, yStt - 20);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(14, yStt + 15);
    ctx.quadraticCurveTo(120, yStt + 10, 130, yStt);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(18, yStt + 20);
    ctx.quadraticCurveTo(86, yStt + 20, 90, yStt + 30);
    ctx.stroke();
  };

  let degrees = 0;
  let playQ = true;
  let puffQ = true;
  let raf = 0;

  const playBtn = mkBtn(
    '暂停',
    () => {
      if (playQ) {
        playQ = false;
        puffQ = true;
        playBtn.textContent = '播放';
      } else {
        if (degrees === 359) degrees = 0;
        playQ = true;
        playBtn.textContent = '暂停';
      }
      incrFrame();
    },
    'position:absolute;left:3px;bottom:3px;z-index:2;font-size:16px;',
  );
  inner.appendChild(playBtn);
  inner.appendChild(
    el('div', 'position:absolute;right:3px;bottom:3px;z-index:0;font:10px Arial;color:#6600cc;', ' © 2021 MathsIsFun.com v1.1'),
  );

  const incrFrame = (): void => {
    if (!playQ) return;
    degrees += 1;
    if (degrees === 359) {
      playQ = true;
      playBtn.click();
    }
    const imgNo = Math.min(6, Math.trunc(1 + degrees / 60));
    for (let i = 1; i <= 6; i++) {
      imgs[i - 1].style.opacity = i === imgNo ? '1' : '0';
    }
    if (degrees % 30 === 0) {
      puffQ = !puffQ;
      can.style.opacity = puffQ ? '1' : '0';
    }
    if (playQ) raf = requestAnimationFrame(incrFrame);
  };

  drawPuff();
  puffQ = true;
  raf = requestAnimationFrame(incrFrame);
  void raf;
}

export function initGeometrySolidsWidget(box: HTMLElement, kind: string): boolean {
  switch (kind) {
    case 'geom-prism-grow':
      buildPrismGrow(box);
      return true;
    case 'geom-oblique-pri4':
      buildOblique(box, 'pri4');
      return true;
    case 'geom-oblique-cyl':
      buildOblique(box, 'cyl');
      return true;
    case 'geom-oblique-cone':
      buildOblique(box, 'cone');
      return true;
    case 'geom-oblique-sphere':
      buildOblique(box, 'sphere');
      return true;
    case 'geom-volume-demo':
      buildVolumeDemo(box);
      return true;
    case 'geom-solid-cylinder':
      buildSolid(box, 'cylinder');
      return true;
    case 'geom-solid-cone':
      buildSolid(box, 'cone');
      return true;
    case 'geom-solid-sphere':
      buildSolid(box, 'sphere');
      return true;
    case 'geom-cone-sweep':
      buildConeSweep(box);
      return true;
    case 'geom-balloon':
      buildBalloon(box);
      return true;
    default:
      return false;
  }
}
