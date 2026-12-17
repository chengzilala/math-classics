// 几何 · 图形认识 + 角 两章的原页交互小部件（原生 DOM / Canvas 重写，Pointer Events 支持鼠标与触屏）
// 对应原页脚本：
//   triangle.js(mode=type|angles|perim|area) → geom-tri-type / geom-tri-angles / geom-tri-perim / geom-tri-area
//   geom-quad.js?mode=choose → geom-quad-choose
//   circle-prop.js?mode=radius → geom-circle-prop
//   angle-drag.js → geom-angle-drag
//   construct.js?mode=pro50|pro110 → geom-construct-pro50 / geom-construct-pro110
//   protractor-angle.js → geom-protractor-angle
//   geom-comp-supp.js?mode=comp → geom-comp-supp
//   geom-parallel.js → geom-parallel
//   parallel-pair.js → geom-parallel-pair
//   geom-line-para.js?mode=corr → geom-line-para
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

/** 角 a-v-c 的弧度值（0..π） */
function angleAt(a: Pt2, v: Pt2, c: Pt2): number {
  const a1 = Math.atan2(a.y - v.y, a.x - v.x);
  const a2 = Math.atan2(c.y - v.y, c.x - v.x);
  let d = Math.abs(a2 - a1);
  if (d > Math.PI) d = 2 * Math.PI - d;
  return d;
}

function round1(v: number): number {
  return Math.round(v * 10) / 10;
}

function round2(v: number): number {
  return Math.round(v * 100) / 100;
}

function drawDot(ctx: CanvasRenderingContext2D, p: Pt2, rad = 10, inQ = false): void {
  ctx.fillStyle = inQ ? 'rgba(50,60,200,0.8)' : 'rgba(120,160,255,0.8)';
  ctx.beginPath();
  ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,1)';
  ctx.beginPath();
  ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
  ctx.fill();
}

function drawPointLabel(ctx: CanvasRenderingContext2D, p: Pt2, lbl: string): void {
  ctx.fillStyle = 'rgba(120,120,255,1)';
  ctx.font = '16px Arial';
  ctx.textAlign = 'left';
  ctx.fillText(lbl, p.x + 8, p.y - 4);
}

/* ---------------- 三角形（原页 triangle.js，mode=type|angles|perim|area） ---------------- */
function buildTriWidget(box: Box, mode: 'type' | 'angles' | 'perim' | 'area'): void {
  const W = 600;
  const H = 320;
  const inner = el('div', 'background:hsla(240,100%,70%,8%);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);

  const X_MIN = -2, X_MAX = 15, Y_MIN = -1, Y_MAX = 11;
  const toX = (v: number) => ((v - X_MIN) / (X_MAX - X_MIN)) * W;
  const toY = (v: number) => H - ((v - Y_MIN) / (Y_MAX - Y_MIN)) * H;

  const initPos: Pt2[] = [
    { x: toX(8.6), y: toY(7.6) },
    { x: toX(1.7), y: toY(4) },
    { x: toX(10.4), y: toY(2.5) },
  ];
  let pts: Pt2[] = initPos.map((p) => ({ ...p }));
  let anglesQ = mode === 'type' || mode === 'angles';
  let sidesQ = mode === 'perim' || mode === 'area';
  let dragIdx = -1;

  const title = el('div', 'position:absolute;left:0;top:4px;width:100%;text-align:center;font:bold 21px Arial,sans-serif;color:#1a1a8a;pointer-events:none;');
  const descr = el('div', 'position:absolute;left:0;top:32px;width:100%;text-align:center;font:15px Arial,sans-serif;color:#333;pointer-events:none;');
  inner.appendChild(title);
  inner.appendChild(descr);

  const btnBar = el('div', 'position:absolute;right:6px;bottom:6px;z-index:5;');
  const anglesBtn = mkBtn('角', () => { anglesQ = !anglesQ; anglesBtn.classList.toggle('is-on', anglesQ); draw(); });
  const sidesBtn = mkBtn('边', () => { sidesQ = !sidesQ; sidesBtn.classList.toggle('is-on', sidesQ); draw(); });
  const resetBtn = mkBtn('重置', () => { pts = initPos.map((p) => ({ ...p })); draw(); });
  anglesBtn.classList.toggle('is-on', anglesQ);
  sidesBtn.classList.toggle('is-on', sidesQ);
  btnBar.append(anglesBtn, sidesBtn, resetBtn);
  inner.appendChild(btnBar);

  const getAngles = (): number[] => {
    const a0 = Math.round((angleAt(pts[1], pts[0], pts[2]) * 180) / Math.PI);
    const a1 = Math.round((angleAt(pts[0], pts[1], pts[2]) * 180) / Math.PI);
    return [a0, a1, 180 - a0 - a1];
  };

  const drawAngles = (): void => {
    const angs = getAngles();
    for (let i = 0; i < 3; i++) {
      const v = pts[i];
      const p = pts[(i + 1) % 3];
      const q = pts[(i + 2) % 3];
      const a1 = Math.atan2(p.y - v.y, p.x - v.x);
      let a2 = Math.atan2(q.y - v.y, q.x - v.x);
      let diff = a2 - a1;
      while (diff <= -Math.PI) diff += Math.PI * 2;
      while (diff > Math.PI) diff -= Math.PI * 2;
      const ang = Math.abs(diff);
      if (angs[i] === 90) {
        // 直角小方块
        const s = 20;
        const ux = Math.cos(a1), uy = Math.sin(a1);
        const vx = Math.cos(a2), vy = Math.sin(a2);
        ctx.strokeStyle = 'rgba(0,0,255,0.8)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(v.x + ux * s, v.y + uy * s);
        ctx.lineTo(v.x + ux * s + vx * s, v.y + uy * s + vy * s);
        ctx.lineTo(v.x + vx * s, v.y + vy * s);
        ctx.stroke();
      } else {
        const d = angs[i] > 90 ? Math.max(18, 30 - (angs[i] - 90) / 6) : 30;
        ctx.fillStyle = 'rgba(120,120,255,0.45)';
        ctx.strokeStyle = 'rgba(120,120,255,0.9)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(v.x, v.y);
        if (diff >= 0) ctx.arc(v.x, v.y, d, a1, a1 + ang, false);
        else ctx.arc(v.x, v.y, d, a1 - ang, a1, false);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      const mid = a1 + (diff >= 0 ? ang / 2 : -ang / 2);
      const d = angs[i] > 90 ? Math.max(18, 30 - (angs[i] - 90) / 6) : 30;
      ctx.fillStyle = 'rgba(0,0,255,1)';
      ctx.font = 'bold 15px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`${angs[i]}°`, v.x + (d + 16) * Math.cos(mid), v.y + (d + 16) * Math.sin(mid) + 5);
    }
  };

  const drawSides = (): void => {
    const centroid = {
      x: (pts[0].x + pts[1].x + pts[2].x) / 3,
      y: (pts[0].y + pts[1].y + pts[2].y) / 3,
    };
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'orange';
    for (let i = 0; i < 3; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % 3];
      const len = dist(a, b);
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const nx = -(b.y - a.y) / (len || 1);
      const ny = (b.x - a.x) / (len || 1);
      let sign = 1;
      if ((centroid.x - mid.x) * nx + (centroid.y - mid.y) * ny > 0) sign = -1;
      ctx.fillText(String(round1(len)), mid.x + sign * 24 * nx, mid.y + sign * 24 * ny + 5);
    }
  };

  const drawAltitude = (): { base: number; ht: number } => {
    const a = pts[0], b = pts[1], c = pts[2];
    const dx = c.x - b.x, dy = c.y - b.y;
    const len2 = dx * dx + dy * dy || 1;
    const t = ((a.x - b.x) * dx + (a.y - b.y) * dy) / len2;
    const foot = { x: b.x + t * dx, y: b.y + t * dy };
    // 超出线段时画延长线
    if (t < 0 || t > 1) {
      const ext = { x: foot.x, y: foot.y };
      ctx.strokeStyle = 'rgba(120,120,255,0.9)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (t < 0) { ctx.moveTo(b.x, b.y); } else { ctx.moveTo(c.x, c.y); }
      ctx.lineTo(ext.x, ext.y);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(120,120,255,0.9)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(foot.x, foot.y);
    ctx.stroke();
    // 直角小方块
    const ht = Math.hypot(a.x - foot.x, a.y - foot.y) || 1;
    const ux = (a.x - foot.x) / ht, uy = (a.y - foot.y) / ht;
    const vl = Math.hypot(dx, dy) || 1;
    const vx = dx / vl, vy = dy / vl;
    const s = 10;
    ctx.beginPath();
    ctx.moveTo(foot.x + ux * s, foot.y + uy * s);
    ctx.lineTo(foot.x + ux * s + vx * s, foot.y + uy * s + vy * s);
    ctx.lineTo(foot.x + vx * s, foot.y + vy * s);
    ctx.stroke();
    const base = dist(b, c);
    if (ht > 4) {
      ctx.fillStyle = '#1a1a8a';
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(String(Math.round(ht)), (a.x + foot.x) / 2 + 6, (a.y + foot.y) / 2 + 14);
    }
    return { base, ht };
  };

  const classify = (angs: number[]): [string, string] => {
    const hasObtuse = angs.some((a) => a > 90);
    const hasRight = angs.some((a) => a === 90);
    const hasSame = angs[0] === angs[1] || angs[1] === angs[2] || angs[0] === angs[2];
    const all60 = angs.every((a) => a === 60);
    if (hasObtuse) {
      return hasSame
        ? ['钝角等腰三角形', '有一个角大于 90°，并且有两个相等的角和两条相等的边']
        : ['钝角三角形', '有一个角大于 90°'];
    }
    if (hasRight) {
      return hasSame
        ? ['等腰直角三角形', '有一个直角（90°），并且有两个相等的角和两条相等的边']
        : ['直角三角形', '有一个直角（90°）'];
    }
    if (hasSame) {
      return all60
        ? ['等边三角形', '三条边相等，三个角都是 60°']
        : ['锐角等腰三角形', '所有角都小于 90°，并且有两条相等的边和两个相等的角'];
    }
    return ['锐角三角形', '所有角都小于 90°'];
  };

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    // 三角形
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.fillStyle = 'hsla(240,100%,70%,10%)';
    ctx.strokeStyle = 'rgba(40,40,180,1)';
    ctx.moveTo(pts[2].x, pts[2].y);
    for (let i = 0; i < 3; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    for (let i = 0; i < 3; i++) {
      drawDot(ctx, pts[i], 10);
      drawPointLabel(ctx, pts[i], String.fromCharCode(65 + i));
    }
    if (anglesQ) drawAngles();
    if (sidesQ && mode !== 'area') drawSides();

    if (mode === 'type') {
      const [t, d] = classify(getAngles());
      title.textContent = t;
      descr.textContent = d;
    } else if (mode === 'angles') {
      const angs = getAngles();
      title.textContent = `${angs[0]}° + ${angs[1]}° + ${angs[2]}° = 180°`;
      descr.textContent = '';
    } else if (mode === 'perim') {
      const s = [dist(pts[0], pts[1]), dist(pts[1], pts[2]), dist(pts[2], pts[0])].map((v) => Math.round(v));
      title.textContent = `周长 = ${s[0]} + ${s[1]} + ${s[2]} = ${s[0] + s[1] + s[2]}`;
      descr.textContent = '';
    } else if (mode === 'area') {
      const { base, ht } = drawAltitude();
      if (base < 0.3 || ht < 0.3) {
        title.textContent = '这是个三角形吗？';
      } else {
        title.textContent = `面积 = ½ × ${Math.round(base)} × ${Math.round(ht)} = ${round2(0.5 * Math.round(base) * Math.round(ht))}`;
      }
      descr.textContent = '';
    }
  };

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    let best = -1, bd = 30;
    for (let i = 0; i < 3; i++) {
      const d = Math.hypot(pts[i].x - x, pts[i].y - y);
      if (d < bd) { bd = d; best = i; }
    }
    if (best < 0) return;
    dragIdx = best;
    ev.preventDefault();
    can.setPointerCapture(ev.pointerId);
    can.style.cursor = 'grabbing';
  });
  can.addEventListener('pointermove', (ev) => {
    if (dragIdx < 0) {
      const [x, y] = localPos(can, ev, W, H);
      let near = false;
      for (let i = 0; i < 3; i++) if (Math.hypot(pts[i].x - x, pts[i].y - y) < 24) near = true;
      can.style.cursor = near ? 'grab' : 'default';
      return;
    }
    const [x, y] = localPos(can, ev, W, H);
    pts[dragIdx].x = Math.max(16, Math.min(W - 16, x));
    pts[dragIdx].y = Math.max(46, Math.min(H - 16, y));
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

/* ---------------- 四边形（原页 geom-quad.js?mode=choose） ---------------- */
function buildQuadChoose(box: Box): void {
  const W = 600;
  const H = 320;
  const inner = el('div', 'border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);

  const title = el('div', 'position:absolute;left:0;top:12px;width:100%;text-align:center;font:bold 19px Arial,sans-serif;color:#1a1a8a;pointer-events:none;');
  const descr = el('div', 'position:absolute;left:0;top:36px;width:100%;text-align:center;font:14px Arial,sans-serif;color:#333;pointer-events:none;');
  inner.appendChild(title);
  inner.appendChild(descr);

  type QType = 'any' | 'parallelogram' | 'square' | 'rectangle' | 'rhombus' | 'trapezoid' | 'kite';
  const typeNames: [QType, string, string, string][] = [
    ['any', '任意', '四边形', ''],
    ['parallelogram', '平行四边形', '平行四边形', '对边平行'],
    ['square', '正方形', '正方形', '四边相等，四个角都是直角'],
    ['rectangle', '长方形', '长方形', '四个角都是直角'],
    ['rhombus', '菱形', '菱形', '四边相等'],
    ['trapezoid', '梯形', '梯形（英国称 Trapezium）', '只有一组对边平行'],
    ['kite', '风筝形', '风筝形', '两组邻边分别相等'],
  ];
  const posMap: Record<QType, Pt2[]> = {
    any: [{ x: 300, y: 60 }, { x: 393, y: 210 }, { x: 243, y: 244 }, { x: 226, y: 86 }],
    parallelogram: [{ x: 330, y: 64 }, { x: 418, y: 201 }, { x: 238, y: 235 }, { x: 150, y: 98 }],
    square: [{ x: 300, y: 50 }, { x: 420, y: 170 }, { x: 300, y: 290 }, { x: 180, y: 170 }],
    rectangle: [],
    rhombus: [],
    trapezoid: [{ x: 254, y: 113 }, { x: 380, y: 124 }, { x: 391, y: 217 }, { x: 173, y: 198 }],
    kite: [{ x: 359, y: 155 }, { x: 301, y: 75 }, { x: 208, y: 110 }, { x: 245, y: 258 }],
  };
  posMap.rectangle = [{ x: 200, y: 70 }, { x: 460, y: 70 }, { x: 460, y: 250 }, { x: 200, y: 250 }];
  posMap.rhombus = [{ x: 330, y: 50 }, { x: 470, y: 160 }, { x: 330, y: 270 }, { x: 190, y: 160 }];

  let typ: QType = 'any';
  let pts: Pt2[] = posMap.any.map((p) => ({ ...p }));
  let anglesQ = false;
  let sidesQ = true;
  let diagsQ = false;
  let dragIdx = -1;

  // 左上角类型选择
  const form = el(
    'div',
    'position:absolute;left:6px;top:6px;z-index:6;font:bold 13px Arial,sans-serif;background:rgba(255,255,240,0.92);border-radius:9px;padding:4px 8px;line-height:1.35;',
  );
  typeNames.forEach(([id, name], i) => {
    const lab = el('label', `display:block;cursor:pointer;${i >= 2 && i <= 4 ? 'padding-left:16px;' : ''}`);
    const inp = el('input');
    inp.type = 'radio';
    inp.name = `mc-quad-type-${Math.random().toString(36).slice(2, 7)}`;
    inp.value = id;
    inp.checked = i === 0;
    inp.style.cssText = 'vertical-align:middle;margin-right:4px;';
    inp.addEventListener('change', () => {
      typ = id;
      pts = posMap[typ].map((p) => ({ ...p }));
      draw();
    });
    lab.append(inp, document.createTextNode(name));
    form.appendChild(lab);
  });
  inner.appendChild(form);

  const btnBar = el('div', 'position:absolute;right:6px;bottom:6px;z-index:6;');
  const anglesBtn = mkBtn('角', () => { anglesQ = !anglesQ; anglesBtn.classList.toggle('is-on', anglesQ); draw(); });
  const sidesBtn = mkBtn('边', () => { sidesQ = !sidesQ; sidesBtn.classList.toggle('is-on', sidesQ); draw(); });
  const diagsBtn = mkBtn('对角线', () => { diagsQ = !diagsQ; diagsBtn.classList.toggle('is-on', diagsQ); draw(); });
  const resetBtn = mkBtn('重置', () => { pts = posMap[typ].map((p) => ({ ...p })); draw(); });
  anglesBtn.classList.toggle('is-on', anglesQ);
  sidesBtn.classList.toggle('is-on', sidesQ);
  diagsBtn.classList.toggle('is-on', diagsQ);
  btnBar.append(anglesBtn, sidesBtn, diagsBtn, resetBtn);
  inner.appendChild(btnBar);

  const clampPt = (p: Pt2): void => {
    p.x = Math.max(16, Math.min(W - 16, p.x));
    p.y = Math.max(16, Math.min(H - 16, p.y));
  };

  const reflectAcross = (p: Pt2, a: Pt2, b: Pt2): Pt2 => {
    const dx = b.x - a.x, dy = b.y - a.y;
    const len2 = dx * dx + dy * dy || 1;
    const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2;
    const fx = a.x + t * dx, fy = a.y + t * dy;
    return { x: 2 * fx - p.x, y: 2 * fy - p.y };
  };

  const applyConstraint = (i: number): void => {
    const next = (i + 1) % 4;
    const opp = (i + 2) % 4;
    const prev = (i + 3) % 4;
    if (typ === 'parallelogram') {
      pts[opp] = { x: pts[next].x + pts[prev].x - pts[i].x, y: pts[next].y + pts[prev].y - pts[i].y };
    } else if (typ === 'trapezoid') {
      if (i === 0 || i === 1) {
        pts[3] = { x: pts[2].x - (pts[1].x - pts[0].x), y: pts[2].y - (pts[1].y - pts[0].y) };
      } else {
        pts[1] = { x: pts[0].x + (pts[2].x - pts[3].x), y: pts[0].y + (pts[2].y - pts[3].y) };
      }
    } else if (typ === 'kite') {
      if (i === 1) pts[3] = reflectAcross(pts[1], pts[0], pts[2]);
      else if (i === 3) pts[1] = reflectAcross(pts[3], pts[0], pts[2]);
      else pts[3] = reflectAcross(pts[1], pts[0], pts[2]);
    } else if (typ === 'square' || typ === 'rectangle' || typ === 'rhombus') {
      const cx = (pts[next].x + pts[prev].x) / 2;
      const cy = (pts[next].y + pts[prev].y) / 2;
      const dx = pts[i].x - cx, dy = pts[i].y - cy;
      if (typ === 'rectangle') {
        const hw = Math.max(25, Math.abs(dx));
        const hh = Math.max(25, Math.abs(dy));
        const sx = dx >= 0 ? 1 : -1;
        const sy = dy >= 0 ? 1 : -1;
        pts[i] = { x: cx + sx * hw, y: cy + sy * hh };
        pts[next] = { x: cx - sx * hw, y: cy + sy * hh };
        pts[opp] = { x: cx - sx * hw, y: cy - sy * hh };
        pts[prev] = { x: cx + sx * hw, y: cy - sy * hh };
      } else {
        const r = Math.max(30, Math.hypot(dx, dy));
        const base = Math.atan2(dy, dx);
        if (typ === 'square') {
          for (let k = 0; k < 4; k++) {
            const ang = base + (k * Math.PI) / 2;
            const idx = (i + k) % 4;
            pts[idx] = { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang) };
          }
        } else {
          const b = Math.max(25, r * 0.6);
          pts[i] = { x: cx + dx, y: cy + dy };
          pts[opp] = { x: cx - dx, y: cy - dy };
          pts[next] = { x: cx - Math.sin(base) * b, y: cy + Math.cos(base) * b };
          pts[prev] = { x: cx + Math.sin(base) * b, y: cy - Math.cos(base) * b };
        }
      }
    }
    for (const p of pts) clampPt(p);
  };

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    // 淡蓝网格
    ctx.lineWidth = 1;
    for (let i = 0; i < 10; i++) {
      ctx.strokeStyle = i % 2 ? 'rgba(0,0,255,0.2)' : 'rgba(0,0,255,0.1)';
      ctx.beginPath();
      ctx.moveTo(i * 60, 0);
      ctx.lineTo(i * 60, H);
      ctx.stroke();
    }
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = i % 2 ? 'rgba(0,0,255,0.2)' : 'rgba(0,0,255,0.1)';
      ctx.beginPath();
      ctx.moveTo(0, i * 60);
      ctx.lineTo(W, i * 60);
      ctx.stroke();
    }

    // 四边形
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.fillStyle = 'hsla(240,100%,70%,10%)';
    ctx.strokeStyle = 'rgba(40,40,180,1)';
    ctx.moveTo(pts[3].x, pts[3].y);
    for (let i = 0; i < 4; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (diagsQ) {
      ctx.strokeStyle = 'rgba(120,120,255,0.7)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.lineTo(pts[2].x, pts[2].y);
      ctx.moveTo(pts[1].x, pts[1].y);
      ctx.lineTo(pts[3].x, pts[3].y);
      ctx.stroke();
    }

    for (let i = 0; i < 4; i++) {
      drawDot(ctx, pts[i], 9);
      drawPointLabel(ctx, pts[i], String.fromCharCode(65 + i));
    }

    if (sidesQ) {
      const centroid = {
        x: (pts[0].x + pts[1].x + pts[2].x + pts[3].x) / 4,
        y: (pts[0].y + pts[1].y + pts[2].y + pts[3].y) / 4,
      };
      ctx.fillStyle = 'orange';
      ctx.font = 'bold 13px Arial';
      ctx.textAlign = 'center';
      for (let i = 0; i < 4; i++) {
        const a = pts[i], b = pts[(i + 1) % 4];
        const len = dist(a, b);
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        const nx = -(b.y - a.y) / (len || 1), ny = (b.x - a.x) / (len || 1);
        let sign = 1;
        if ((centroid.x - mid.x) * nx + (centroid.y - mid.y) * ny > 0) sign = -1;
        ctx.fillText(String(Math.round(len)), mid.x + sign * 20 * nx, mid.y + sign * 20 * ny + 4);
      }
    }

    if (anglesQ) {
      for (let i = 0; i < 4; i++) {
        const v = pts[i], p = pts[(i + 1) % 4], q = pts[(i + 3) % 4];
        const rad = angleAt(p, v, q);
        const deg = Math.round((rad * 180) / Math.PI);
        const a1 = Math.atan2(p.y - v.y, p.x - v.x);
        let a2 = Math.atan2(q.y - v.y, q.x - v.x);
        let diff = a2 - a1;
        while (diff <= -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;
        const ang = Math.abs(diff);
        const d = deg === 90 ? 20 : 26;
        ctx.fillStyle = 'rgba(120,120,255,0.4)';
        ctx.strokeStyle = 'rgba(120,120,255,0.9)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(v.x, v.y);
        ctx.arc(v.x, v.y, d, a1, a1 + ang, diff < 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        const mid = a1 + (diff >= 0 ? ang / 2 : -ang / 2);
        ctx.fillStyle = 'rgba(0,0,255,1)';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`${deg}°`, v.x + (d + 14) * Math.cos(mid), v.y + (d + 14) * Math.sin(mid) + 5);
      }
    }

    const info = typeNames.find((t) => t[0] === typ)!;
    title.textContent = info[2];
    descr.textContent = info[3];
  };

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    let best = -1, bd = 24;
    for (let i = 0; i < 4; i++) {
      const d = Math.hypot(pts[i].x - x, pts[i].y - y);
      if (d < bd) { bd = d; best = i; }
    }
    if (best < 0) return;
    dragIdx = best;
    ev.preventDefault();
    can.setPointerCapture(ev.pointerId);
    can.style.cursor = 'grabbing';
  });
  can.addEventListener('pointermove', (ev) => {
    if (dragIdx < 0) {
      const [x, y] = localPos(can, ev, W, H);
      let near = false;
      for (let i = 0; i < 4; i++) if (Math.hypot(pts[i].x - x, pts[i].y - y) < 22) near = true;
      can.style.cursor = near ? 'grab' : 'default';
      return;
    }
    const [x, y] = localPos(can, ev, W, H);
    pts[dragIdx] = { x, y };
    clampPt(pts[dragIdx]);
    applyConstraint(dragIdx);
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

/* ---------------- 圆：半径（原页 circle-prop.js?mode=radius） ---------------- */
function buildCircleProp(box: Box): void {
  const W = 280;
  const H = 260;
  const inner = el('div', 'background:rgba(255,255,255,0.6);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);

  const cx = 140, cy = 140;
  let rad = 100;
  let ang = -Math.PI / 4;
  let dragIdx = -1;

  const hint = el('div', 'position:absolute;left:8px;top:6px;font:bold 14px Arial,sans-serif;color:#333;pointer-events:none;', '拖动一个点！');
  inner.appendChild(hint);

  const ptAt = (): Pt2 => ({ x: cx + rad * Math.cos(ang), y: cy + rad * Math.sin(ang) });

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    // 圆
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fillStyle = 'hsla(240,100%,70%,10%)';
    ctx.fill();
    ctx.strokeStyle = 'orange';
    ctx.lineWidth = 2;
    ctx.stroke();
    // 圆心
    ctx.fillStyle = 'rgba(0,0,0,0.85)';
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
    // 半径
    const p = ptAt();
    ctx.strokeStyle = 'blue';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    // 半径字样
    ctx.fillStyle = 'blue';
    ctx.font = 'bold 15px Arial';
    ctx.textAlign = 'center';
    const mx = (cx + p.x) / 2, my = (cy + p.y) / 2;
    const nx = -(p.y - cy) / (rad || 1), ny = (p.x - cx) / (rad || 1);
    ctx.fillText('半径', mx + nx * 14, my + ny * 14 + 5);
    drawDot(ctx, p, 10, dragIdx >= 0);
  };

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    const p = ptAt();
    if (Math.hypot(p.x - x, p.y - y) < 26) {
      dragIdx = 0;
      ev.preventDefault();
      can.setPointerCapture(ev.pointerId);
      draw();
    }
  });
  can.addEventListener('pointermove', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    if (dragIdx < 0) {
      const p = ptAt();
      can.style.cursor = Math.hypot(p.x - x, p.y - y) < 26 ? 'grab' : 'default';
      return;
    }
    const dx = x - cx, dy = y - cy;
    rad = Math.max(24, Math.min(118, Math.hypot(dx, dy)));
    ang = Math.atan2(dy, dx);
    draw();
  });
  const end = (): void => {
    dragIdx = -1;
    draw();
  };
  can.addEventListener('pointerup', end);
  can.addEventListener('pointercancel', end);
  draw();
}

/* ---------------- 角的动态演示（原页 angle-drag.js） ---------------- */
function buildAngleDrag(box: Box): void {
  const W = 400;
  const H = 280;
  const inner = el('div', 'background:rgba(255,255,255,0.6);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);

  const cx = 140, cy = 140, rad = 100;
  let deg = 45;
  let circleQ = true;

  const nameOf = (d: number): string => {
    if (d === 90) return '直角';
    if (d === 180) return '平角';
    if (d === 360) return '周角';
    if (d < 90) return '锐角';
    if (d > 180) return '优角';
    return '钝角';
  };

  const snap = (v: number): number => {
    let d = (v * 180) / Math.PI;
    if (d < 1 || d > 359) d = 360;
    if (d > 89 && d < 91) d = 90;
    if (d > 179 && d < 181) d = 180;
    return Math.floor(d);
  };

  const drawBox = (x: number, y: number, s: number): void => {
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.lineTo(x + s, y - s);
    ctx.lineTo(x + s, y);
    ctx.stroke();
  };

  const drawDegreesRing = (): void => {
    ctx.strokeStyle = '#888';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, rad - 3, 0, Math.PI * 2);
    ctx.stroke();
    for (let d = 0; d < 360; d += 10) {
      const a = (-d * Math.PI) / 180;
      const long = d % 90 === 0;
      const r1 = rad - 3;
      const r2 = r1 - (long ? 12 : d % 30 === 0 ? 8 : 4);
      ctx.beginPath();
      ctx.moveTo(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a));
      ctx.lineTo(cx + r2 * Math.cos(a), cy + r2 * Math.sin(a));
      ctx.stroke();
      if (long) {
        ctx.fillStyle = '#555';
        ctx.font = '11px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(String(d), cx + (r2 - 12) * Math.cos(a), cy + (r2 - 12) * Math.sin(a) + 4);
      }
    }
  };

  const toggleBtn = mkBtn('度数', () => {
    circleQ = !circleQ;
    toggleBtn.textContent = circleQ ? '度数' : '圆';
    draw();
  }, 'position:absolute;right:8px;bottom:8px;z-index:3;');
  inner.appendChild(toggleBtn);

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    if (circleQ) {
      ctx.strokeStyle = 'orange';
      ctx.fillStyle = 'hsla(240,100%,70%,10%)';
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      drawDegreesRing();
    }
    const a = (deg * Math.PI) / 180;
    const px = cx + rad * Math.cos(a);
    const py = cy - rad * Math.sin(a);
    ctx.beginPath();
    ctx.moveTo(cx + rad, cy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0000ff';
    ctx.stroke();
    ctx.fillStyle = 'blue';
    ctx.font = '24px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`${deg}°`, 160, 110);
    ctx.font = 'bold 22px Arial';
    ctx.fillText(nameOf(deg), 240, 60);
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#0000ff';
    ctx.beginPath();
    if (deg === 90) {
      drawBox(cx, cy, 25);
    } else if (deg === 360) {
      ctx.arc(cx, cy, 30, 0, Math.PI * 2);
    } else {
      ctx.arc(cx, cy, 30, -a, 0);
    }
    ctx.stroke();
  };

  const moveTo = (x: number, y: number): void => {
    let r = Math.atan2(-(y - cy), x - cx);
    if (r < 0) r += 2 * Math.PI;
    deg = snap(r);
    draw();
  };

  let down = false;
  can.addEventListener('pointerdown', (ev) => {
    down = true;
    ev.preventDefault();
    can.setPointerCapture(ev.pointerId);
    const [x, y] = localPos(can, ev, W, H);
    moveTo(x, y);
  });
  can.addEventListener('pointermove', (ev) => {
    if (ev.pointerType !== 'mouse' && !down) return;
    const [x, y] = localPos(can, ev, W, H);
    moveTo(x, y);
  });
  const end = (): void => { down = false; };
  can.addEventListener('pointerup', end);
  can.addEventListener('pointercancel', end);
  draw();
}

/* ---------------- 用量角器和直尺画角（原页 construct.js?mode=pro50|pro110） ---------------- */
function buildConstruct(box: Box, angleDeg: 50 | 110): void {
  const W = 560;
  const H = 360;
  const inner = el('div', 'background:rgba(255,255,255,0.6);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);

  const is50 = angleDeg === 50;
  const A: Pt2 = is50 ? { x: 390, y: 280 } : { x: 170, y: 280 };
  const baseEnd: Pt2 = is50 ? { x: 60, y: 280 } : { x: 520, y: 280 };
  const theta = ((is50 ? 180 - angleDeg : angleDeg) * Math.PI) / 180;
  const rayLen = 185;
  const B: Pt2 = { x: A.x + rayLen * Math.cos(theta), y: A.y - rayLen * Math.sin(theta) };

  const pImg = new Image();
  let pReady = false;
  pImg.onload = () => { pReady = true; draw(); };
  pImg.src = '/images/geometry/protractor.svg';

  let t0 = performance.now();
  const DUR = 4600;
  let raf = 0;
  let alive = true;

  const lerp = (a: number, b: number, t: number): number => a + (b - a) * Math.max(0, Math.min(1, t));

  const drawRuler = (alpha: number, along: number, offset: number): void => {
    // 沿 AB 方向的一条直尺
    const ux = Math.cos(theta), uy = -Math.sin(theta);
    const nx = -uy, ny = ux;
    const len = rayLen + 50;
    const half = 14;
    const ox = offset * nx, oy = offset * ny;
    const cx = A.x + ox, cy = A.y + oy;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(cx - 20 * ux, cy - 20 * uy);
    ctx.lineTo(cx - 20 * ux + len * ux, cy - 20 * uy + len * uy);
    ctx.lineTo(cx - 20 * ux + len * ux + 2 * half * nx, cy - 20 * uy + len * uy + 2 * half * ny);
    ctx.lineTo(cx - 20 * ux + 2 * half * nx, cy - 20 * uy + 2 * half * ny);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,235,150,0.92)';
    ctx.fill();
    ctx.strokeStyle = '#a08020';
    ctx.lineWidth = 1;
    ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const p = 10 + i * 16;
      if (p > along) break;
      const bx = cx - 20 * ux + p * ux;
      const by = cy - 20 * uy + p * uy;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + (i % 2 ? 7 : 12) * nx, by + (i % 2 ? 7 : 12) * ny);
      ctx.stroke();
    }
    ctx.restore();
  };

  const draw = (): void => {
    const p = Math.max(0, Math.min(1, (performance.now() - t0) / DUR));
    ctx.clearRect(0, 0, W, H);

    // 1) 底边射线
    const g1 = Math.min(1, p / 0.1);
    ctx.strokeStyle = '#1a1a8a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(A.x, A.y);
    ctx.lineTo(lerp(A.x, baseEnd.x, g1), lerp(A.y, baseEnd.y, g1));
    ctx.stroke();
    drawDot(ctx, A, 7);
    ctx.fillStyle = 'black';
    ctx.font = 'bold 17px Arial';
    ctx.fillText('A', A.x + 7, A.y + 18);

    // 2) 量角器
    let prX = A.x - 134;
    let prY = A.y - 128;
    let prAlpha = 0;
    if (p >= 0.1 && p < 0.72) {
      prAlpha = 1;
      if (p < 0.28) {
        const q = (p - 0.1) / 0.18;
        prX += (1 - q) * (is50 ? 90 : 90);
      } else if (p > 0.6) {
        prX += ((p - 0.6) / 0.12) * 150;
        prAlpha = 1 - Math.max(0, (p - 0.66) / 0.06);
      }
    }
    if (prAlpha > 0) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, prAlpha));
      if (pReady) {
        ctx.drawImage(pImg, prX, prY, 262, 153);
      } else {
        ctx.strokeStyle = '#88a';
        ctx.beginPath();
        ctx.arc(A.x, A.y, 128, Math.PI, 0);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3) 铅笔与点 B
    const gB = Math.min(1, Math.max(0, (p - 0.28) / 0.17));
    if (p >= 0.28) {
      const startX = A.x + 110, startY = A.y + 90;
      const px = lerp(startX, B.x, gB), py = lerp(startY, B.y, gB);
      // 铅笔
      if (gB < 1) {
        ctx.fillStyle = '#f4c430';
        ctx.beginPath();
        ctx.arc(px + 8, py + 8, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (gB >= 1) {
      drawDot(ctx, B, 7);
      ctx.fillStyle = 'black';
      ctx.font = 'bold 17px Arial';
      ctx.fillText('B', B.x - 18, B.y - 8);
    }

    // 4) 直尺与画出的射线
    if (p >= 0.45 && p < 0.72) {
      const q = (p - 0.45) / 0.27;
      const along = rayLen * Math.min(1, q * 1.6);
      const off = p > 0.6 ? ((p - 0.6) / 0.12) * 40 : 0;
      const alpha = p > 0.65 ? Math.max(0, 1 - (p - 0.65) / 0.07) : 1;
      drawRuler(alpha, along, off);
      ctx.strokeStyle = '#1a1a8a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(A.x + along * Math.cos(theta), A.y - along * Math.sin(theta));
      ctx.stroke();
    } else if (p >= 0.72) {
      ctx.strokeStyle = '#1a1a8a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(B.x, B.y);
      ctx.stroke();
    }

    // 5) 弧与度数
    if (p >= 0.8) {
      const q = Math.min(1, (p - 0.8) / 0.15);
      const r = 38;
      const baseAng = is50 ? Math.PI : 0;
      const a1 = baseAng;
      const a2 = theta;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      if (is50) ctx.arc(A.x, A.y, r, a1, a1 - (a1 - a2) * q, true);
      else ctx.arc(A.x, A.y, r, a1, a1 + (a2 - a1) * q, true);
      ctx.closePath();
      ctx.fillStyle = 'rgba(120,120,255,0.35)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(60,60,200,0.9)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      if (q >= 0.99) {
        const mid = is50 ? (Math.PI + theta) / 2 : theta / 2;
        ctx.fillStyle = '#1a1a8a';
        ctx.font = 'bold 20px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`${angleDeg}°`, A.x + (r + 30) * Math.cos(mid), A.y - (r + 30) * Math.sin(mid) + 7);
      }
    }
  };

  const play = mkBtn('▶ 播放', () => {
    t0 = performance.now();
    if (!raf) tick();
  }, 'position:absolute;right:10px;bottom:10px;z-index:3;');
  inner.appendChild(play);

  const tick = (): void => {
    if (!alive) return;
    draw();
    if (performance.now() - t0 < DUR + 100) {
      raf = requestAnimationFrame(tick);
    } else {
      raf = 0;
    }
  };
  raf = requestAnimationFrame(tick);
}

/* ---------------- 用量角器量三角形各角（原页 protractor-angle.js） ---------------- */
function buildProtractorAngle(box: Box): void {
  const W = 510;
  const H = 360;
  const inner = el('div', 'background:rgba(255,255,255,0.6);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  inner.tabIndex = 0;
  inner.style.outline = 'none';
  fitScaled(box, inner, W, H);

  const topBar = el('div', 'position:absolute;left:0;top:2px;width:100%;text-align:center;z-index:4;font:bold 14px Arial,sans-serif;color:#222;');
  const info = el('div', 'position:absolute;left:10%;top:40px;width:80%;text-align:center;font:bold 20px Arial,sans-serif;color:#b8860b;z-index:3;pointer-events:none;');
  const using = el('div', 'position:absolute;left:6px;bottom:4px;font:13px Arial,sans-serif;color:green;z-index:3;pointer-events:none;white-space:pre-line;', '拖动量角器\n用方向键旋转');

  const inputs: HTMLInputElement[] = [];
  const labels = ['角 A', '角 B', '角 C'];
  labels.forEach((lb, i) => {
    const sp = el('span', 'margin:0 8px;');
    sp.append(document.createTextNode(`${lb}：`));
    const inp = el('input', 'width:58px;font:bold 14px Arial,sans-serif;text-align:center;border:1px solid #88a;border-radius:6px;padding:1px 3px;');
    inp.type = 'number';
    inp.min = '0';
    inp.max = '180';
    inp.addEventListener('input', () => go());
    inputs.push(inp);
    sp.appendChild(inp);
    topBar.appendChild(sp);
  });

  const { can, ctx } = mkCanvas(inner, W, H);
  inner.prepend(topBar);
  inner.append(info, using);

  // 量角器图片
  const prot = el('img', 'position:absolute;left:0;top:0;width:262px;height:153px;transform-origin:134px 128px;z-index:5;touch-action:none;cursor:grab;user-select:none;') as HTMLImageElement;
  prot.src = '/images/geometry/protractor.svg';
  prot.alt = '量角器';
  prot.draggable = false;
  inner.appendChild(prot);

  let protX = 210, protY = 100, protRot = 0;

  const tri: Pt2[] = [
    { x: 120, y: 100 },
    { x: 330, y: 95 },
    { x: 230, y: 280 },
  ];

  const angAt = (i: number): number => {
    const v = tri[i], p = tri[(i + 1) % 3], q = tri[(i + 2) % 3];
    return (angleAt(p, v, q) * 180) / Math.PI;
  };

  let done = false;

  const drawArcs = (): void => {
    for (let i = 0; i < 3; i++) {
      const v = tri[i], p = tri[(i + 1) % 3], q = tri[(i + 2) % 3];
      const s1 = Math.atan2(p.y - v.y, p.x - v.x);
      const s2 = Math.atan2(q.y - v.y, q.x - v.x);
      let diff = s2 - s1;
      while (diff <= -Math.PI) diff += Math.PI * 2;
      while (diff > Math.PI) diff -= Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(v.x, v.y);
      ctx.arc(v.x, v.y, 26, s1, s1 + diff, diff < 0);
      ctx.closePath();
      ctx.fillStyle = 'rgba(120,120,255,0.3)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(60,60,200,0.9)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      const mid = s1 + diff / 2;
      ctx.fillStyle = 'blue';
      ctx.font = 'bold 15px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`${Math.round(angAt(i))}°`, v.x + 42 * Math.cos(mid), v.y + 42 * Math.sin(mid) + 5);
    }
  };

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.fillStyle = 'rgba(255,255,220,1)';
    ctx.strokeStyle = 'rgba(96,126,204,1)';
    tri.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'left';
    ctx.fillStyle = 'black';
    tri.forEach((pt, i) => ctx.fillText(String.fromCharCode(65 + i), pt.x - 5, pt.y - 6));
    if (done) drawArcs();
    prot.style.left = `${protX}px`;
    prot.style.top = `${protY}px`;
    prot.style.transform = `rotate(${protRot}deg)`;
  };

  const go = (): void => {
    let yes = 0;
    for (let i = 0; i < 3; i++) {
      const user = Math.round(Number(inputs[i].value) || 0);
      if (Math.abs(user - Math.round(angAt(i))) < 6) yes += 1;
    }
    let msg = '';
    if (yes < 3) {
      done = false;
      msg = yes === 0 ? '用量角器找出这些角（误差 5° 以内）' : yes === 1 ? '你量对了 1 个角。' : '你量对了 2 个角，再对一个！';
    } else {
      done = true;
      msg = '太棒了！';
    }
    info.textContent = msg;
    draw();
  };

  const newTriangle = (): void => {
    const rnd = (a: number, b: number): number => a + Math.random() * (b - a);
    // 生成一个角度适中的三角形
    for (let tries = 0; tries < 50; tries++) {
      tri[0] = { x: rnd(40, 230), y: rnd(70, 160) };
      tri[1] = { x: rnd(280, 470), y: rnd(80, 210) };
      tri[2] = { x: rnd(140, 360), y: rnd(250, 340) };
      const a0 = angAt(0), a1 = angAt(1), a2 = angAt(2);
      if (a0 > 30 && a1 > 30 && a2 > 30 && a0 < 110 && a1 < 110 && a2 < 110) break;
    }
    inputs.forEach((inp) => (inp.value = '0'));
    done = false;
    go();
  };

  const rotate = (d: number): void => {
    protRot += d;
    draw();
  };

  inner.appendChild(mkBtn('⟲', () => rotate(-3), 'position:absolute;right:150px;bottom:8px;z-index:6;font-size:18px;'));
  inner.appendChild(mkBtn('⟳', () => rotate(3), 'position:absolute;right:108px;bottom:8px;z-index:6;font-size:18px;'));
  inner.appendChild(mkBtn('再换一题！', () => newTriangle(), 'position:absolute;right:8px;bottom:8px;z-index:6;'));

  // 拖动量角器
  let dragDx = 0, dragDy = 0, dragging = false;
  prot.addEventListener('pointerdown', (ev) => {
    dragging = true;
    dragDx = ev.clientX - protX;
    dragDy = ev.clientY - protY;
    prot.setPointerCapture(ev.pointerId);
    prot.style.cursor = 'grabbing';
    inner.focus();
    ev.preventDefault();
  });
  prot.addEventListener('pointermove', (ev) => {
    if (!dragging) return;
    protX = Math.max(-130, Math.min(W - 130, ev.clientX - dragDx));
    protY = Math.max(-80, Math.min(H - 20, ev.clientY - dragDy));
    draw();
  });
  const endProt = (): void => {
    dragging = false;
    prot.style.cursor = 'grab';
  };
  prot.addEventListener('pointerup', endProt);
  prot.addEventListener('pointercancel', endProt);

  // 方向键旋转
  inner.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowLeft') { rotate(-1); ev.preventDefault(); }
    else if (ev.key === 'ArrowRight') { rotate(1); ev.preventDefault(); }
    else if (ev.key === 'ArrowUp') { rotate(-8); ev.preventDefault(); }
    else if (ev.key === 'ArrowDown') { rotate(8); ev.preventDefault(); }
  });

  newTriangle();
}

/* ---------------- 余角与补角（原页 geom-comp-supp.js?mode=comp） ---------------- */
function buildCompSupp(box: Box): void {
  const W = 450;
  const H = 310;
  const inner = el('div', 'position:relative;background:rgba(255,255,255,0.6);border:1px solid blue;border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);

  const title = el('div', 'position:absolute;left:0;top:12px;width:100%;text-align:center;font:bold 18px Arial,sans-serif;color:#0000ff;z-index:5;pointer-events:none;');
  inner.appendChild(title);

  // 类型选择
  const form = el('div', 'position:absolute;left:5px;top:5px;z-index:5;font:bold 13px Arial,sans-serif;color:#6600cc;background:rgba(200,220,256,0.75);padding:4px 7px;border-radius:9px;line-height:1.5;');
  let sumDeg = 90;
  const mkRadio = (label: string, val: number, checked: boolean): void => {
    const lab = el('label', 'display:block;cursor:pointer;');
    const inp = el('input', 'vertical-align:middle;margin-right:3px;');
    inp.type = 'radio';
    inp.name = `mc-cs-${Math.random().toString(36).slice(2, 7)}`;
    inp.value = String(val);
    inp.checked = checked;
    inp.addEventListener('change', () => {
      sumDeg = Number(inp.value);
      sync(0);
    });
    lab.append(inp, document.createTextNode(label));
    form.appendChild(lab);
  };
  mkRadio('互余', 90, true);
  mkRadio('互补', 180, false);
  inner.appendChild(form);

  const pts: Pt2[] = [
    { x: 80, y: 100 },  // A
    { x: 160, y: 200 }, // B（第一个顶点）
    { x: 200, y: 70 },  // C
    { x: 250, y: 110 }, // D
    { x: 300, y: 210 }, // E（第二个顶点）
    { x: 380, y: 130 }, // F
  ];
  const initPts = pts.map((p) => ({ ...p }));
  let dragIdx = -1;

  const norm2pi = (a: number): number => {
    let r = a % (Math.PI * 2);
    if (r < 0) r += Math.PI * 2;
    return r;
  };
  const angY = (v: Pt2, p: Pt2): number => Math.atan2(-(p.y - v.y), p.x - v.x);

  // 在顶点 v，从方向 p 逆时针（屏幕上看是顺时针）扫过 sweep 弧度画扇形
  const fillAngle = (v: Pt2, p: Pt2, sweep: number, label: string): void => {
    const s1 = Math.atan2(p.y - v.y, p.x - v.x);
    ctx.beginPath();
    ctx.moveTo(v.x, v.y);
    ctx.arc(v.x, v.y, 32, s1, s1 - sweep, true);
    ctx.closePath();
    ctx.fillStyle = 'rgba(120,150,255,0.35)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(60,60,200,0.8)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    const mid = s1 - sweep / 2;
    ctx.fillStyle = 'blue';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(label, v.x + 46 * Math.cos(mid), v.y + 46 * Math.sin(mid) + 5);
  };

  const draw = (a1Rad: number, a2Rad: number, ok: boolean, d1: number, d2: number): void => {
    ctx.clearRect(0, 0, W, H);
    // 淡蓝网格
    ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
      ctx.strokeStyle = i % 2 ? 'rgba(0,0,255,0.15)' : 'rgba(0,0,255,0.08)';
      ctx.beginPath();
      ctx.moveTo(i * 60, 0);
      ctx.lineTo(i * 60, H);
      ctx.stroke();
    }
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = i % 2 ? 'rgba(0,0,255,0.15)' : 'rgba(0,0,255,0.08)';
      ctx.beginPath();
      ctx.moveTo(0, i * 60);
      ctx.lineTo(W, i * 60);
      ctx.stroke();
    }
    // 两组角
    const pairs: [Pt2, Pt2, Pt2][] = [[pts[0], pts[1], pts[2]], [pts[3], pts[4], pts[5]]];
    ctx.strokeStyle = '#884400';
    ctx.lineWidth = 1.5;
    for (const [p, v, q] of pairs) {
      ctx.beginPath();
      ctx.moveTo(v.x, v.y);
      ctx.lineTo(p.x, p.y);
      ctx.moveTo(v.x, v.y);
      ctx.lineTo(q.x, q.y);
      ctx.stroke();
    }
    fillAngle(pts[1], pts[0], a1Rad, `${d1}°`);
    if (ok) fillAngle(pts[4], pts[3], a2Rad, `${d2}°`);
    for (let i = 0; i < 6; i++) {
      drawDot(ctx, pts[i], 8, i === dragIdx);
      ctx.fillStyle = 'rgba(0,0,180,0.9)';
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(String.fromCharCode(65 + i), pts[i].x + 8, pts[i].y - 6);
    }
    title.style.color = ok ? '#0000ff' : '#ff0000';
    title.textContent = ok ? `${d1}° + ${d2}° = ${sumDeg}°` : `不是${sumDeg === 90 ? '互余' : '互补'}`;
  };

  const clampPt = (p: Pt2): void => {
    p.x = Math.max(14, Math.min(W - 14, p.x));
    p.y = Math.max(14, Math.min(H - 14, p.y));
  };

  // active: 0 = 第一组角驱动，1 = 第二组角驱动
  const sync = (active: 0 | 1): void => {
    const sumRad = (sumDeg * Math.PI) / 180;
    const P: [Pt2, Pt2, Pt2] = active === 0 ? [pts[0], pts[1], pts[2]] : [pts[3], pts[4], pts[5]];
    const a1 = norm2pi(angY(P[1], P[2]) - angY(P[1], P[0]));
    let ok = true;
    let a2 = sumRad - a1;
    if (a2 < 0) {
      a2 = 0;
      ok = false;
    }
    let d1 = Math.floor((a1 * 180) / Math.PI);
    let d2 = sumDeg - d1;
    if (d2 < 0) d2 = 0;
    const a1r = (d1 * Math.PI) / 180;
    const a2r = (d2 * Math.PI) / 180;

    if (active === 0) {
      // 第二组角跟随
      const E = pts[4];
      const lenF = Math.hypot(pts[5].x - E.x, pts[5].y - E.y) || 120;
      const angD = angY(E, pts[3]);
      const target = angD + a2r;
      pts[5] = { x: E.x + lenF * Math.cos(target), y: E.y - lenF * Math.sin(target) };
      clampPt(pts[5]);
    } else {
      // 第一组角跟随
      const B = pts[1];
      const lenC = Math.hypot(pts[2].x - B.x, pts[2].y - B.y) || 120;
      const angA = angY(B, pts[0]);
      const target = angA + a1r;
      pts[2] = { x: B.x + lenC * Math.cos(target), y: B.y - lenC * Math.sin(target) };
      clampPt(pts[2]);
    }
    draw(a1r, a2r, ok, d1, d2);
  };

  inner.appendChild(mkBtn('重置', () => {
    initPts.forEach((p, i) => { pts[i] = { ...p }; });
    sync(0);
  }, 'position:absolute;right:6px;bottom:6px;z-index:6;'));

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    let best = -1, bd = 22;
    for (let i = 0; i < 6; i++) {
      const d = Math.hypot(pts[i].x - x, pts[i].y - y);
      if (d < bd) { bd = d; best = i; }
    }
    if (best < 0) return;
    dragIdx = best;
    ev.preventDefault();
    can.setPointerCapture(ev.pointerId);
    can.style.cursor = 'grabbing';
  });
  can.addEventListener('pointermove', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    if (dragIdx < 0) {
      let near = false;
      for (let i = 0; i < 6; i++) if (Math.hypot(pts[i].x - x, pts[i].y - y) < 20) near = true;
      can.style.cursor = near ? 'grab' : 'default';
      return;
    }
    pts[dragIdx] = { x, y };
    clampPt(pts[dragIdx]);
    sync(dragIdx >= 3 ? 1 : 0);
  });
  const endDrag = (): void => {
    dragIdx = -1;
    can.style.cursor = 'grab';
  };
  can.addEventListener('pointerup', endDrag);
  can.addEventListener('pointercancel', endDrag);

  sync(0);
}

/* ---------------- 画平行线（原页 geom-parallel.js） ---------------- */
function buildGeomParallel(box: Box): void {
  const W = 360;
  const H = 300;
  const inner = el('div', 'background:rgba(255,255,255,0.6);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);

  let exerA: Pt2 = { x: 180, y: 150 };
  let exerAngle = 0;
  let exerLen = 320;
  const userA: Pt2 = { x: 0, y: 0 };
  const userB: Pt2 = { x: 0, y: 0 };
  let dragging = false;
  let hasUser = false;
  let msg = '';

  const linePts = (): [Pt2, Pt2] => {
    const dx = Math.cos(exerAngle) * exerLen, dy = Math.sin(exerAngle) * exerLen;
    return [{ x: exerA.x - dx, y: exerA.y - dy }, { x: exerA.x + dx, y: exerA.y + dy }];
  };

  const isParallel = (): boolean => {
    const lenU = Math.hypot(userB.x - userA.x, userB.y - userA.y);
    if (lenU < 10) return false;
    const ux = (userB.x - userA.x) / lenU, uy = (userB.y - userA.y) / lenU;
    const ex = Math.cos(exerAngle), ey = Math.sin(exerAngle);
    return Math.abs(ux * ey - uy * ex) < 0.06;
  };

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    // 网格
    ctx.lineWidth = 1;
    for (let i = 0; i < 7; i++) {
      ctx.strokeStyle = 'rgba(0,0,255,0.18)';
      ctx.beginPath();
      ctx.moveTo(i * 60, 0);
      ctx.lineTo(i * 60, H);
      ctx.stroke();
    }
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = 'rgba(0,0,255,0.18)';
      ctx.beginPath();
      ctx.moveTo(0, i * 60);
      ctx.lineTo(W, i * 60);
      ctx.stroke();
    }
    // 题目给出的直线
    const [l1, l2] = linePts();
    ctx.strokeStyle = 'hsla(240,100%,70%,1)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(l1.x, l1.y);
    ctx.lineTo(l2.x, l2.y);
    ctx.stroke();
    // 用户画的线段
    if (hasUser) {
      ctx.strokeStyle = isParallel() ? 'gold' : 'rgba(0,0,256,1)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(userA.x, userA.y);
      ctx.lineTo(userB.x, userB.y);
      ctx.stroke();
    }
    // 文字
    ctx.textAlign = 'center';
    ctx.font = 'bold 16px Arial';
    ctx.fillStyle = 'hsla(240,100%,60%,1)';
    ctx.fillText('画一条与这条线平行的线段', W / 2, 22);
    if (msg === 'ok') {
      ctx.fillStyle = 'gold';
      ctx.font = 'bold 24px Arial';
      ctx.fillText('对了，它们是平行的！', W / 2, 50);
      ctx.fillStyle = 'hsla(240,100%,70%,1)';
      ctx.font = '15px Arial';
      ctx.fillText('再做几次，或者按「下一题」', W / 2, 72);
    } else if (msg === 'bad') {
      ctx.fillStyle = 'red';
      ctx.font = '16px Arial';
      ctx.fillText('哎呀，不对。再试一次。', W / 2, 50);
    }
  };

  const next = (): void => {
    exerA = { x: W / 2 + (Math.random() * 50 - 25), y: H / 2 + (Math.random() * 50 - 25) };
    exerAngle = Math.random() * Math.PI * 2;
    exerLen = 320;
    hasUser = false;
    msg = '';
    userA.x = 0; userA.y = 0; userB.x = 0; userB.y = 0;
    draw();
  };

  const check = (): void => {
    if (!hasUser) return;
    msg = isParallel() ? 'ok' : 'bad';
    draw();
  };

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    userA.x = x; userA.y = y;
    userB.x = x; userB.y = y;
    hasUser = true;
    dragging = true;
    msg = '';
    ev.preventDefault();
    can.setPointerCapture(ev.pointerId);
    draw();
  });
  can.addEventListener('pointermove', (ev) => {
    if (!dragging) return;
    const [x, y] = localPos(can, ev, W, H);
    userB.x = x; userB.y = y;
    draw();
  });
  const end = (): void => {
    if (dragging) {
      dragging = false;
      check();
    }
  };
  can.addEventListener('pointerup', end);
  can.addEventListener('pointercancel', end);

  inner.appendChild(mkBtn('下一题', next, 'position:absolute;right:6px;bottom:22px;z-index:5;'));
  next();
}

/* ---------------- 角的对：平行线与截线（原页 parallel-pair.js） ---------------- */
function buildParallelPair(box: Box): void {
  const W = 420;
  const H = 280;
  const inner = el('div', 'position:relative;width:100%;max-width:420px;margin:0 auto;');
  const stage = el('div', 'position:relative;background:#e8f8ff;border-radius:20px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(inner, stage, W, H);
  box.appendChild(inner);

  const img = el('img', 'position:absolute;left:190px;top:0;width:230px;height:280px;z-index:1;') as HTMLImageElement;
  img.src = '/images/geometry/parallel-line-pairs.gif';
  img.alt = '平行线与截线形成的 8 个角（标着 a 到 h）';
  const { can, ctx } = mkCanvas(stage, 230, 280);
  can.style.left = '190px';
  can.style.zIndex = '2';
  stage.append(img, can);

  const info = el('div', 'position:absolute;left:0;top:236px;width:190px;text-align:center;font:bold 24px Arial,sans-serif;color:green;z-index:4;background:rgba(232,248,255,0.9);');
  stage.appendChild(info);

  const shows: { name: string; angNums: number[][]; descr: string }[] = [
    { name: '截线', angNums: [[0, 1, 2, 3, 4, 5, 6, 7]], descr: '' },
    { name: '平行线', angNums: [[0], [1], [2], [3], [4], [5], [6], [7]], descr: '' },
    { name: '对顶角', angNums: [[0, 3], [1, 2], [4, 7], [5, 6]], descr: '' },
    { name: '同位角', angNums: [[0, 4], [1, 5], [2, 6], [3, 7]], descr: '' },
    { name: '内错角', angNums: [[2, 5], [3, 4]], descr: '' },
    { name: '外错角', angNums: [[0, 7], [1, 6]], descr: '' },
    { name: '同旁内角', angNums: [[2, 4], [3, 5]], descr: '两角之和为 180°' },
  ];
  const hiPts: [string, number, number][] = [
    ['a', 106, 30], ['b', 188, 40], ['c', 90, 112], ['d', 172, 114],
    ['e', 38, 173], ['f', 124, 178], ['g', 24, 254], ['h', 113, 258],
  ];
  const ltr = (n: number): string => String.fromCharCode(97 + n);

  let showNo = 0;
  let animNum = 0;
  let timer = 0;

  const draw = (): void => {
    ctx.clearRect(0, 0, 230, 280);
    const show = shows[showNo];
    let descr = '';
    if (show.name === '截线') {
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#ff0';
      ctx.beginPath();
      ctx.moveTo(177, -2);
      ctx.lineTo(39, 282);
      ctx.stroke();
    } else if (show.name === '平行线') {
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#ff0';
      ctx.beginPath();
      ctx.moveTo(0, 77);
      ctx.lineTo(230, 77);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 215);
      ctx.lineTo(230, 215);
      ctx.stroke();
    } else {
      const nums = show.angNums[animNum % show.angNums.length];
      const isCon = show.name === '同旁内角';
      descr = isCon ? `${ltr(nums[0])} + ${ltr(nums[1])} = 180°` : nums.length === 2 ? `${ltr(nums[0])} = ${ltr(nums[1])}` : '';
      ctx.fillStyle = '#ff0';
      for (const n of nums) {
        const [, hx, hy] = hiPts[n];
        ctx.beginPath();
        ctx.arc(hx, hy, 20, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    info.textContent = descr;
  };

  const select = (i: number): void => {
    showNo = i;
    animNum = 0;
    btns.forEach((b, k) => b.classList.toggle('is-on', k === i));
    draw();
  };

  const btns: HTMLButtonElement[] = [];
  const header = el('div', 'position:absolute;left:6px;top:4px;font:13px Arial,sans-serif;color:#333;z-index:3;', '选一个：');
  stage.appendChild(header);
  shows.forEach((s, i) => {
    const b = mkBtn(s.name, () => select(i), 'position:absolute;left:6px;z-index:3;min-width:120px;text-align:left;font-size:13px;');
    b.style.top = `${24 + i * 30}px`;
    stage.appendChild(b);
    btns.push(b);
  });

  select(0);
  timer = window.setInterval(() => {
    const show = shows[showNo];
    if (show.angNums.length > 1) {
      animNum = (animNum + 1) % show.angNums.length;
      draw();
    }
  }, 1500);
  void timer;
}

/* ---------------- 角与平行线互动图（原页 geom-line-para.js?mode=corr） ---------------- */
function buildLinePara(box: Box): void {
  const W = 540;
  const H = 360;
  const inner = el('div', 'position:relative;background:#fff;border-radius:9px;box-shadow:0 0 19px 10px rgba(0,0,68,0.46);overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);

  const shows = [
    { id: 'all', name: '全部角', angNums: [[0, 1, 2, 3, 4, 5, 6, 7]], descr: '' },
    { id: 'corr', name: '同位角', angNums: [[0, 4], [1, 5], [2, 6], [3, 7]], descr: '' },
    { id: 'altint', name: '内错角', angNums: [[2, 5], [3, 4]], descr: '' },
    { id: 'altext', name: '外错角', angNums: [[0, 7], [1, 6]], descr: '' },
    { id: 'conint', name: '同旁内角', angNums: [[2, 4], [3, 5]], descr: '两角之和为 180°' },
    { id: 'vert', name: '对顶角', angNums: [[0, 3], [1, 2], [4, 7], [5, 6]], descr: '' },
    { id: 'ones', name: '一次一个', angNums: [[0], [1], [2], [3], [4], [5], [6], [7]], descr: '' },
  ];
  let showNo = 1; // mode=corr
  let animNum = 0;
  let paraQ = true;
  let dragIdx = -1;

  const initXY: [number, number][] = [
    [86, 135], [312, 100], [321, 203], [95, 238], [233, 50], [174, 295],
  ];
  let pts: Pt2[] = initXY.map(([x, y]) => ({ x, y }));

  // 顶栏：角类型选择
  const selWrap = el('div', 'position:absolute;right:5px;top:5px;z-index:12;font:13px Arial,sans-serif;');
  selWrap.append(document.createTextNode('角：'));
  const sel = el('select', 'font:13px Arial,sans-serif;padding:1px 3px;');
  shows.forEach((s, i) => {
    const o = el('option', '', s.name);
    o.value = String(i);
    sel.appendChild(o);
  });
  sel.value = String(showNo);
  sel.addEventListener('change', () => {
    showNo = Number(sel.value);
    animNum = 0;
    draw();
  });
  selWrap.appendChild(sel);
  inner.appendChild(selWrap);

  const descrEl = el('div', 'position:absolute;right:0;top:34px;width:230px;text-align:center;font:20px Arial,sans-serif;color:#000;z-index:5;pointer-events:none;');
  inner.appendChild(descrEl);

  const makeParallel = (): void => {
    if (dragIdx < 0 || dragIdx >= 4) return;
    const seqs = [
      [0, 1, 2, 3],
      [1, 0, 3, 2],
      [3, 2, 1, 0],
      [3, 2, 1, 0],
    ];
    const [ia, ib, ic, id] = seqs[dragIdx];
    const A = pts[ia], B = pts[ib], C = pts[ic];
    pts[id] = { x: C.x + (A.x - B.x), y: C.y + (A.y - B.y) };
  };

  const clipLine = (a: Pt2, b: Pt2): [Pt2, Pt2] => {
    const dx = b.x - a.x, dy = b.y - a.y;
    const hits: Pt2[] = [];
    const add = (t: number): void => {
      if (t < -100 || t > 100) return;
      const p = { x: a.x + t * dx, y: a.y + t * dy };
      if (p.x >= -0.5 && p.x <= W + 0.5 && p.y >= -0.5 && p.y <= H + 0.5) hits.push(p);
    };
    if (dx !== 0) { add(-a.x / dx); add((W - a.x) / dx); }
    if (dy !== 0) { add(-a.y / dy); add((H - a.y) / dy); }
    if (hits.length < 2) return [a, b];
    hits.sort((p, q) => Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y));
    return [hits[0], hits[hits.length - 1]];
  };

  const lineIntersect = (a: Pt2, b: Pt2, c: Pt2, d: Pt2): Pt2 => {
    const a1 = b.y - a.y, b1 = a.x - b.x;
    const c1 = a1 * a.x + b1 * a.y;
    const a2 = d.y - c.y, b2 = c.x - d.x;
    const c2 = a2 * c.x + b2 * c.y;
    const det = a1 * b2 - a2 * b1;
    if (Math.abs(det) < 1e-9) return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    return { x: (b2 * c1 - b1 * c2) / det, y: (a1 * c2 - a2 * c1) / det };
  };

  const drawAngle = (v: Pt2, p1: Pt2, p2: Pt2, fill: boolean, label: boolean): void => {
    const s1 = Math.atan2(p1.y - v.y, p1.x - v.x);
    const s2 = Math.atan2(p2.y - v.y, p2.x - v.x);
    let diff = s2 - s1;
    while (diff <= -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    const r = 30;
    ctx.beginPath();
    ctx.moveTo(v.x, v.y);
    ctx.arc(v.x, v.y, r, s1, s1 + diff, diff < 0);
    ctx.closePath();
    ctx.fillStyle = fill ? 'rgba(120,150,255,0.45)' : 'rgba(120,150,255,0.1)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(60,60,200,0.9)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    if (label) {
      const deg = Math.round((Math.abs(diff) * 180) / Math.PI);
      const mid = s1 + diff / 2;
      ctx.fillStyle = 'blue';
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`${deg}°`, v.x + (r + 18) * Math.cos(mid), v.y + (r + 18) * Math.sin(mid) + 5);
    }
  };

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    if (paraQ) makeParallel();
    const ln0 = clipLine(pts[0], pts[1]);
    const ln1 = clipLine(pts[2], pts[3]);
    const ln2 = clipLine(pts[4], pts[5]);
    // 直线
    ctx.strokeStyle = 'rgba(0,0,150,0.85)';
    ctx.lineWidth = 2;
    for (const [a, b] of [ln0, ln1, ln2]) {
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    // 交点
    const ip0 = lineIntersect(pts[0], pts[1], pts[4], pts[5]);
    const ip1 = lineIntersect(pts[2], pts[3], pts[4], pts[5]);
    ctx.fillStyle = 'rgba(0,0,0,0.8)';
    for (const ip of [ip0, ip1]) {
      ctx.beginPath();
      ctx.arc(ip.x, ip.y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    // 8 个角的射线组合
    const rayDefs: [Pt2, Pt2, Pt2][] = [
      [ln0[0], ip0, ln2[0]],
      [ln2[0], ip0, ln0[1]],
      [ln2[1], ip0, ln0[0]],
      [ln0[1], ip0, ln2[1]],
      [ln1[0], ip1, ln2[0]],
      [ln2[0], ip1, ln1[1]],
      [ln2[1], ip1, ln1[0]],
      [ln1[1], ip1, ln2[1]],
    ];
    const show = shows[showNo];
    const nums = show.angNums[animNum % show.angNums.length];
    for (const n of nums) {
      const [p1, v, p2] = rayDefs[n];
      drawAngle(v, p1, p2, show.id !== 'all' && show.id !== 'ones', true);
    }
    // 可拖动点
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i === dragIdx ? 'rgba(50,60,200,0.85)' : 'rgba(0,0,255,0.35)';
      ctx.beginPath();
      ctx.arc(pts[i].x, pts[i].y, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    descrEl.textContent = show.id === 'conint' && paraQ ? show.descr : '';
  };

  const paraBtn = mkBtn('平行', () => {
    paraQ = !paraQ;
    paraBtn.classList.toggle('is-on', paraQ);
    draw();
  }, 'position:absolute;right:72px;bottom:5px;z-index:12;');
  paraBtn.classList.toggle('is-on', paraQ);
  inner.append(paraBtn, mkBtn('重置', () => {
    pts = initXY.map(([x, y]) => ({ x, y }));
    draw();
  }, 'position:absolute;right:5px;bottom:5px;z-index:12;'));

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    let best = -1, bd = 18;
    for (let i = 0; i < 6; i++) {
      const d = Math.hypot(pts[i].x - x, pts[i].y - y);
      if (d < bd) { bd = d; best = i; }
    }
    if (best < 0) return;
    dragIdx = best;
    ev.preventDefault();
    can.setPointerCapture(ev.pointerId);
    draw();
  });
  can.addEventListener('pointermove', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    if (dragIdx < 0) {
      let near = false;
      for (let i = 0; i < 6; i++) if (Math.hypot(pts[i].x - x, pts[i].y - y) < 16) near = true;
      can.style.cursor = near ? 'grab' : 'default';
      return;
    }
    pts[dragIdx] = {
      x: Math.max(12, Math.min(W - 12, x)),
      y: Math.max(12, Math.min(H - 12, y)),
    };
    draw();
  });
  const endDrag = (): void => {
    if (dragIdx >= 0) {
      dragIdx = -1;
      draw();
    }
  };
  can.addEventListener('pointerup', endDrag);
  can.addEventListener('pointercancel', endDrag);

  window.setInterval(() => {
    const show = shows[showNo];
    if (show.angNums.length > 1) {
      animNum = (animNum + 1) % show.angNums.length;
      draw();
    }
  }, 1500);
  draw();
}

/* ---------------- 对外入口（由 mif-widgets.ts 统一接线） ---------------- */
export function initGeometryShapesWidget(box: HTMLElement, kind: string): boolean {
  switch (kind) {
    case 'geom-tri-type': buildTriWidget(box, 'type'); return true;
    case 'geom-tri-angles': buildTriWidget(box, 'angles'); return true;
    case 'geom-tri-perim': buildTriWidget(box, 'perim'); return true;
    case 'geom-tri-area': buildTriWidget(box, 'area'); return true;
    case 'geom-quad-choose': buildQuadChoose(box); return true;
    case 'geom-circle-prop': buildCircleProp(box); return true;
    case 'geom-angle-drag': buildAngleDrag(box); return true;
    case 'geom-construct-pro50': buildConstruct(box, 50); return true;
    case 'geom-construct-pro110': buildConstruct(box, 110); return true;
    case 'geom-protractor-angle': buildProtractorAngle(box); return true;
    case 'geom-comp-supp': buildCompSupp(box); return true;
    case 'geom-parallel': buildGeomParallel(box); return true;
    case 'geom-parallel-pair': buildParallelPair(box); return true;
    case 'geom-line-para': buildLinePara(box); return true;
    default: return false;
  }
}
