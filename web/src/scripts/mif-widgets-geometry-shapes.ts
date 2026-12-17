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
