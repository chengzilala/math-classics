// 几何 · 圆进阶 + 圆锥曲线 两章的原页交互小部件（Canvas + Pointer Events，鼠标与触屏都能用）
// 对应原页脚本：
//   circle-prop.js?mode=inscribe|inscribe2|thales → geom-circle-inscribe / geom-circle-inscribe2 / geom-circle-thales
//   circle-prop.js?mode=sector|segment|arclen → geom-circle-sector / geom-circle-segment / geom-circle-arclen
//   geom-ellipse.js?mode=foci|axes|semiaxes|tangent → geom-ellipse-foci / geom-ellipse-axes / geom-ellipse-semiaxes / geom-ellipse-tangent
//   equation-graph.js（椭圆）→ geom-ellipse-graph
//   parabola-ball.js?mode=ball → geom-parabola-ball
//   geom-locus.js?mode=parabola → geom-parabola-locus
//   hyperbola.js → geom-hyperbola
//   equation-graph.js（双曲线）→ geom-hyperbola-graph
type Box = HTMLElement;
type Pt2 = { x: number; y: number };

function el<K extends keyof HTMLElementTagNameMap>(tag: K, style = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (style) node.style.cssText = style;
  if (text) node.textContent = text;
  return node;
}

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

function mkCanvas(inner: HTMLElement, w: number, h: number, style = ''): { can: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const can = el('canvas', `position:absolute;left:0;top:0;width:${w}px;height:${h}px;touch-action:none;${style}`);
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

function drawDot(ctx: CanvasRenderingContext2D, p: Pt2, rad = 8, active = false): void {
  ctx.fillStyle = active ? 'rgba(50,60,200,0.9)' : 'rgba(120,160,255,0.9)';
  ctx.beginPath();
  ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
  ctx.fill();
}

function label(ctx: CanvasRenderingContext2D, p: Pt2, text: string, color = '#1a1a8a', dx = 8, dy = -6): void {
  ctx.fillStyle = color;
  ctx.font = 'bold 15px Arial,sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(text, p.x + dx, p.y + dy);
}

function titleBar(inner: HTMLElement, text: string): HTMLDivElement {
  const t = el(
    'div',
    'position:absolute;left:0;top:6px;width:100%;text-align:center;font:bold 17px Arial,sans-serif;color:#1a1a8a;pointer-events:none;',
    text,
  );
  inner.appendChild(t);
  return t;
}

function infoBar(inner: HTMLElement, top = 30): HTMLDivElement {
  const t = el(
    'div',
    `position:absolute;left:0;top:${top}px;width:100%;text-align:center;font:14px Arial,sans-serif;color:#333;pointer-events:none;`,
  );
  inner.appendChild(t);
  return t;
}

function rangeRow(
  inner: HTMLElement,
  labelText: string,
  min: number,
  max: number,
  step: number,
  value: number,
  fmt: (v: number) => string,
  onInput: (v: number) => void,
  style = 'left:8px;bottom:8px;',
): { input: HTMLInputElement; val: HTMLSpanElement } {
  const wrap = el(
    'div',
    `position:absolute;z-index:6;display:flex;align-items:center;gap:4px;padding:2px 6px;border-radius:8px;background:rgba(255,255,255,0.85);font:13px Arial,sans-serif;color:#1a1a8a;${style}`,
  );
  const lab = el('span', '', labelText);
  const input = el('input', 'width:110px;accent-color:#2f78d8;touch-action:manipulation;');
  input.type = 'range';
  input.min = String(min);
  input.max = String(max);
  input.step = String(step);
  input.value = String(value);
  const val = el('span', 'min-width:44px;font-weight:bold;', fmt(value));
  input.addEventListener('input', () => {
    const v = Number(input.value);
    val.textContent = fmt(v);
    onInput(v);
  });
  wrap.append(lab, input, val);
  inner.appendChild(wrap);
  return { input, val };
}

/* ---------------- 圆周角 / 圆心角 / 半圆上的角（原页 circle-prop.js?mode=inscribe|inscribe2|thales） ---------------- */
function buildCircleAngles(box: Box, mode: 'inscribe' | 'inscribe2' | 'thales'): void {
  const W = 520;
  const H = 300;
  const inner = el('div', 'background:hsla(240,100%,70%,8%);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);
  const CX = 260;
  const CY = 168;
  const R = 112;

  const onCircle = (ang: number): Pt2 => ({ x: CX + R * Math.cos(ang), y: CY + R * Math.sin(ang) });
  let angA = (-140 * Math.PI) / 180;
  let angC = (-40 * Math.PI) / 180;
  let angB = (-90 * Math.PI) / 180;
  let drag = -1;

  const info = infoBar(inner, 8);

  const angAt = (p: Pt2, v: Pt2, q: Pt2): number => {
    const a1 = Math.atan2(p.y - v.y, p.x - v.x);
    const a2 = Math.atan2(q.y - v.y, q.x - v.x);
    let d = Math.abs(a2 - a1);
    if (d > Math.PI) d = 2 * Math.PI - d;
    return d;
  };
  const norm = (a: number): number => {
    let x = a % (Math.PI * 2);
    if (x < 0) x += Math.PI * 2;
    return x;
  };

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    // 圆
    ctx.strokeStyle = '#3a5bd9';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(CX, CY, R, 0, Math.PI * 2);
    ctx.stroke();

    const A = onCircle(angA);
    const B = mode === 'thales' ? { x: CX - R, y: CY } : onCircle(angB);
    const C = mode === 'thales' ? { x: CX + R, y: CY } : onCircle(angC);

    // 两条边 BA、BC
    ctx.strokeStyle = '#cc7700';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(B.x, B.y);
    ctx.lineTo(A.x, A.y);
    ctx.moveTo(B.x, B.y);
    ctx.lineTo(C.x, C.y);
    ctx.stroke();

    // 弦 AC（若有）
    ctx.strokeStyle = 'rgba(0,120,180,0.85)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(A.x, A.y);
    ctx.lineTo(C.x, C.y);
    ctx.stroke();

    if (mode === 'inscribe2') {
      // 圆心与两条半径
      ctx.strokeStyle = 'rgba(0,160,80,0.9)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(CX, CY);
      ctx.lineTo(A.x, A.y);
      ctx.moveTo(CX, CY);
      ctx.lineTo(C.x, C.y);
      ctx.stroke();
    }

    const deg = (angAt(A, B, C) * 180) / Math.PI;

    // 角弧
    const arcAt = (v: Pt2, p: Pt2, q: Pt2, rad: number, txt: string, color: string): void => {
      const a1 = Math.atan2(p.y - v.y, p.x - v.x);
      const a2 = Math.atan2(q.y - v.y, q.x - v.x);
      let d = a2 - a1;
      while (d > Math.PI) d -= 2 * Math.PI;
      while (d < -Math.PI) d += 2 * Math.PI;
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(v.x, v.y, rad, a1, a1 + d, d < 0);
      ctx.stroke();
      const mid = a1 + d / 2;
      ctx.fillStyle = color;
      ctx.font = 'bold 15px Arial,sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(txt, v.x + (rad + 18) * Math.cos(mid), v.y + (rad + 18) * Math.sin(mid) + 5);
    };

    const bDeg = Math.round(deg);
    if (mode === 'inscribe2') {
      // 圆心角取不含 B 的那段弧 AC 所对
      let arcAC = norm(angC - angA);
      const bOff = norm(angB - angA);
      if (bOff < arcAC) arcAC = 2 * Math.PI - arcAC;
      const centralDeg = (arcAC * 180) / Math.PI;
      // 用圆心角弧线画 2a
      const s1 = angA;
      const s2 = angC;
      const ccw = arcAC > Math.PI;
      ctx.strokeStyle = '#00a050';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(CX, CY, 38, s1, s2, !ccw);
      ctx.stroke();
      const mid = ccw ? s1 + arcAC / 2 : s1 - arcAC / 2;
      ctx.fillStyle = '#00a050';
      ctx.font = 'bold 15px Arial,sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`2a = ${Math.round(centralDeg)}°`, CX + 68 * Math.cos(mid), CY + 68 * Math.sin(mid) + 5);
      arcAt(B, A, C, 26, `a = ${bDeg}°`, '#cc5500');
      info.textContent = `圆周角 a = ${bDeg}°，圆心角 2a = ${Math.round(centralDeg)}°（拖动点 B）`;
    } else if (mode === 'thales') {
      arcAt(B, A, C, 24, `${bDeg}°`, '#cc5500');
      // 直角记号
      info.textContent = `∠ABC = ${bDeg}°（拖动圆周上的点 B，看它是否总是 90°）`;
    } else {
      arcAt(B, A, C, 24, `${bDeg}°`, '#cc5500');
      info.textContent = `圆周角 ∠ABC = ${bDeg}°（可拖动 A、B、C）`;
    }

    // 点与标签
    drawDot(ctx, A, 8, drag === 0);
    drawDot(ctx, B, 8, drag === 1);
    drawDot(ctx, C, 8, drag === 2);
    label(ctx, A, 'A');
    label(ctx, B, 'B');
    label(ctx, C, 'C');
    if (mode === 'inscribe2') {
      drawDot(ctx, { x: CX, y: CY }, 6);
      label(ctx, { x: CX, y: CY }, 'O');
    }
  };

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    const pts: Pt2[] = mode === 'thales'
      ? [onCircle(angB)]
      : [onCircle(angA), onCircle(angB), onCircle(angC)];
    let best = -1;
    let bd = 24;
    pts.forEach((p, i) => {
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    if (best < 0) return;
    drag = mode === 'thales' ? 1 : best;
    if (mode === 'inscribe2' && best !== 1) drag = 1;
    ev.preventDefault();
    can.setPointerCapture(ev.pointerId);
  });
  can.addEventListener('pointermove', (ev) => {
    if (drag < 0) return;
    const [x, y] = localPos(can, ev, W, H);
    const ang = Math.atan2(y - CY, x - CX);
    if (mode === 'thales' || drag === 1) angB = ang;
    else if (drag === 0) angA = ang;
    else if (drag === 2) angC = ang;
    draw();
  });
  const end = (): void => {
    drag = -1;
    draw();
  };
  can.addEventListener('pointerup', end);
  can.addEventListener('pointercancel', end);

  draw();
}

/* ---------------- 扇形 / 弓形 / 弧长（原页 circle-prop.js?mode=sector|segment|arclen） ---------------- */
function buildCircleSlice(box: Box, mode: 'sector' | 'segment' | 'arclen'): void {
  const W = 480;
  const H = 330;
  const inner = el('div', 'background:hsla(240,100%,70%,8%);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);
  const CX = 210;
  const CY = 182;

  let rUnits = 4;
  let deg = 90;
  let drag = false;

  const info = infoBar(inner, 8);
  rangeRow(inner, '半径 r', 2, 6, 0.5, rUnits, (v) => v.toFixed(1), (v) => { rUnits = v; draw(); });
  rangeRow(inner, '圆心角 θ', 15, 345, 5, deg, (v) => `${Math.round(v)}°`, (v) => { deg = v; draw(); }, 'right:8px;bottom:8px;');

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    const R = rUnits * 26;
    const th = (deg * Math.PI) / 180;
    const rad = th / 2;
    const a0 = -rad;
    const a1 = rad;
    const P0 = { x: CX + R * Math.cos(a0), y: CY + R * Math.sin(a0) };
    const P1 = { x: CX + R * Math.cos(a1), y: CY + R * Math.sin(a1) };

    // 完整圆（淡）
    ctx.strokeStyle = 'rgba(80,110,200,0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(CX, CY, R, 0, Math.PI * 2);
    ctx.stroke();

    // 扇形填充
    ctx.beginPath();
    ctx.moveTo(CX, CY);
    ctx.arc(CX, CY, R, a0, a1);
    ctx.closePath();
    ctx.fillStyle = mode === 'segment' ? 'rgba(120,150,255,0.18)' : 'rgba(120,150,255,0.5)';
    ctx.fill();

    if (mode === 'segment') {
      // 弓形区域
      ctx.beginPath();
      ctx.arc(CX, CY, R, a0, a1);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255,150,60,0.55)';
      ctx.fill();
      // 三角形
      ctx.beginPath();
      ctx.moveTo(CX, CY);
      ctx.lineTo(P0.x, P0.y);
      ctx.lineTo(P1.x, P1.y);
      ctx.closePath();
      ctx.fillStyle = 'rgba(120,150,255,0.45)';
      ctx.fill();
      ctx.strokeStyle = '#cc7700';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(P0.x, P0.y);
      ctx.lineTo(P1.x, P1.y);
      ctx.stroke();
    }

    // 两条半径
    ctx.strokeStyle = '#2f5bd8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(CX, CY);
    ctx.lineTo(P0.x, P0.y);
    ctx.moveTo(CX, CY);
    ctx.lineTo(P1.x, P1.y);
    ctx.stroke();

    // 弧加粗
    ctx.strokeStyle = '#d04000';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(CX, CY, R, a0, a1);
    ctx.stroke();

    drawDot(ctx, CX, 5);
    drawDot(ctx, P1, 8, drag);
    label(ctx, CX, 'O');
    label(ctx, P1, 'B', '#1a1a8a', -18, 18);

    const areaSector = (th / 2) * rUnits * rUnits;
    const areaSegment = ((th - Math.sin(th)) / 2) * rUnits * rUnits;
    const arcLen = th * rUnits;
    if (mode === 'sector') {
      info.textContent = `θ = ${deg}° = ${th.toFixed(2)} 弧度，扇形面积 = θ/2 × r² = ${areaSector.toFixed(2)}`;
    } else if (mode === 'segment') {
      info.textContent = `弓形面积 = (θ − sin θ)/2 × r² = ${areaSegment.toFixed(2)}（蓝色三角形已被减去）`;
    } else {
      info.textContent = `弧长 L = θ × r = ${th.toFixed(2)} × ${rUnits} = ${arcLen.toFixed(2)}（θ 用弧度）`;
    }
  };

  const setFromPointer = (ev: PointerEvent): void => {
    const [x, y] = localPos(can, ev, W, H);
    let ang = Math.atan2(y - CY, x - CX);
    // 取与正右方夹角，换算 15..345
    let d = Math.abs((ang * 180) / Math.PI);
    if (d > 180) d = 360 - d;
    deg = Math.max(15, Math.min(345, d * 2));
    draw();
  };

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    const R = rUnits * 26;
    const P1 = { x: CX + R * Math.cos((deg * Math.PI) / 360), y: CY + R * Math.sin((deg * Math.PI) / 360) };
    if (Math.hypot(P1.x - x, P1.y - y) < 30) {
      drag = true;
      ev.preventDefault();
      can.setPointerCapture(ev.pointerId);
    }
  });
  can.addEventListener('pointermove', (ev) => {
    if (drag) setFromPointer(ev);
  });
  const end = (): void => {
    drag = false;
    draw();
  };
  can.addEventListener('pointerup', end);
  can.addEventListener('pointercancel', end);

  draw();
}

/* ---------------- 椭圆（原页 geom-ellipse.js?mode=foci|axes|semiaxes|tangent） ---------------- */
function buildEllipse(box: Box, mode: 'foci' | 'axes' | 'semiaxes' | 'tangent'): void {
  const W = 520;
  const H = 330;
  const inner = el('div', 'background:hsla(240,100%,70%,8%);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);
  const CX = 260;
  const CY = 190;
  const K = 34;

  let a = 4;
  let b = 2.5;
  let theta = -0.9;
  let drag = false;
  let rowB: { input: HTMLInputElement; val: HTMLSpanElement };

  const info = infoBar(inner, 8);
  rangeRow(inner, '长半轴 a', 1.8, 5, 0.1, a, (v) => v.toFixed(1), (v) => {
    a = v;
    if (b > a - 0.3) {
      b = a - 0.3;
      rowB.input.value = b.toFixed(1);
      rowB.val.textContent = b.toFixed(1);
    }
    draw();
  });
  rowB = rangeRow(inner, '短半轴 b', 0.5, 4.5, 0.1, b, (v) => v.toFixed(1), (v) => {
    b = Math.min(v, a - 0.3);
    if (b !== v) {
      rowB.input.value = b.toFixed(1);
      rowB.val.textContent = b.toFixed(1);
    }
    draw();
  }, 'right:8px;bottom:8px;');

  const pt = (t: number): Pt2 => ({ x: CX + a * K * Math.cos(t), y: CY - b * K * Math.sin(t) });
  const paramFrom = (x: number, y: number): number => Math.atan2(-(y - CY) / (b * K), (x - CX) / (a * K));

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    // 坐标轴（淡）
    ctx.strokeStyle = 'rgba(90,110,170,0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(CX - a * K - 30, CY);
    ctx.lineTo(CX + a * K + 30, CY);
    ctx.moveTo(CX, CY - b * K - 26);
    ctx.lineTo(CX, CY + b * K + 26);
    ctx.stroke();

    // 椭圆
    ctx.strokeStyle = '#2f5bd8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const p = pt((i / 120) * Math.PI * 2);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.closePath();
    ctx.stroke();

    const c = Math.sqrt(Math.max(0, a * a - b * b));
    const F1: Pt2 = { x: CX - c * K, y: CY };
    const F2: Pt2 = { x: CX + c * K, y: CY };

    if (mode === 'axes') {
      ctx.strokeStyle = '#d03030';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(CX - a * K, CY);
      ctx.lineTo(CX + a * K, CY);
      ctx.stroke();
      ctx.strokeStyle = '#00a050';
      ctx.beginPath();
      ctx.moveTo(CX, CY - b * K);
      ctx.lineTo(CX, CY + b * K);
      ctx.stroke();
      label(ctx, { x: CX + a * K, y: CY }, '长轴', '#d03030', 2, 18);
      label(ctx, { x: CX, y: CY - b * K }, '短轴', '#00a050', 8, -5);
      drawDot(ctx, F1, 7);
      drawDot(ctx, F2, 7);
      label(ctx, F1, 'F', '#1a1a8a', -20, -4);
      label(ctx, F2, 'G', '#1a1a8a', 8, -4);
      info.textContent = `长轴 = 2a = ${(2 * a).toFixed(1)}，短轴 = 2b = ${(2 * b).toFixed(1)}`;
    } else if (mode === 'semiaxes') {
      ctx.strokeStyle = '#d03030';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(CX, CY);
      ctx.lineTo(CX + a * K, CY);
      ctx.stroke();
      ctx.strokeStyle = '#00a050';
      ctx.beginPath();
      ctx.moveTo(CX, CY);
      ctx.lineTo(CX, CY - b * K);
      ctx.stroke();
      label(ctx, { x: CX + (a * K) / 2, y: CY }, `a = ${a.toFixed(1)}`, '#d03030', -18, 20);
      label(ctx, { x: CX, y: CY - (b * K) / 2 }, `b = ${b.toFixed(1)}`, '#00a050', 10, 5);
      drawDot(ctx, F1, 7);
      drawDot(ctx, F2, 7);
      label(ctx, F1, 'F', '#1a1a8a', -20, -4);
      label(ctx, F2, 'G', '#1a1a8a', 8, -4);
      info.textContent = `a 是中心到长轴端点的距离，b 是中心到短轴端点的距离（c² = a² − b² = ${(c * c).toFixed(2)}）`;
    } else {
      const P = pt(theta);
      ctx.strokeStyle = '#cc7700';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(P.x, P.y);
      ctx.lineTo(F1.x, F1.y);
      ctx.moveTo(P.x, P.y);
      ctx.lineTo(F2.x, F2.y);
      ctx.stroke();
      if (mode === 'tangent') {
        const dx = -a * K * Math.sin(theta);
        const dy = -b * K * Math.cos(theta);
        const len = Math.hypot(dx, dy) || 1;
        const L = 130;
        ctx.strokeStyle = '#00a050';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(P.x - (dx / len) * L, P.y - (dy / len) * L);
        ctx.lineTo(P.x + (dx / len) * L, P.y + (dy / len) * L);
        ctx.stroke();
      }
      drawDot(ctx, F1, 7);
      drawDot(ctx, F2, 7);
      drawDot(ctx, P, 8, drag);
      label(ctx, F1, 'F', '#1a1a8a', -20, -4);
      label(ctx, F2, 'G', '#1a1a8a', 8, -4);
      label(ctx, P, 'P', '#1a1a8a', 10, -8);
      const PF = Math.hypot(P.x - F1.x, P.y - F1.y) / K;
      const PG = Math.hypot(P.x - F2.x, P.y - F2.y) / K;
      info.textContent = mode === 'tangent'
        ? `PF = ${PF.toFixed(2)}，PG = ${PG.toFixed(2)}（切线与 PF、PG 的两夹角相等）`
        : `PF = ${PF.toFixed(2)}，PG = ${PG.toFixed(2)}，PF + PG = ${(PF + PG).toFixed(2)} = 2a（拖动点 P）`;
    }
  };

  const setP = (ev: PointerEvent): void => {
    const [x, y] = localPos(can, ev, W, H);
    theta = paramFrom(x, y);
    draw();
  };
  can.addEventListener('pointerdown', (ev) => {
    if (mode !== 'foci' && mode !== 'tangent') return;
    drag = true;
    ev.preventDefault();
    can.setPointerCapture(ev.pointerId);
    setP(ev);
  });
  can.addEventListener('pointermove', (ev) => {
    if (drag) setP(ev);
  });
  const end = (): void => {
    drag = false;
    draw();
  };
  can.addEventListener('pointerup', end);
  can.addEventListener('pointercancel', end);

  draw();
}

/* ---------------- 方程图像：椭圆 / 双曲线（原页 equation-graph.js） ---------------- */
function buildConicGraph(box: Box, kind: 'ellipse' | 'hyperbola'): void {
  const W = 520;
  const H = 360;
  const inner = el('div', 'background:hsla(240,100%,70%,8%);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { ctx } = mkCanvas(inner, W, H);
  const CX = 260;
  const CY = 176;
  const K = 42;

  let a = kind === 'ellipse' ? 3 : 2;
  let b = 2;

  const info = infoBar(inner, 8);
  rangeRow(inner, 'a', 0.5, 5, 0.5, a, (v) => v.toFixed(1), (v) => {
    a = v;
    draw();
  });
  rangeRow(inner, 'b', 0.5, 3, 0.5, b, (v) => v.toFixed(1), (v) => {
    b = v;
    draw();
  }, 'right:8px;bottom:8px;');

  const drawBranch = (sign: number, tMin: number, tMax: number, color: string): void => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const t = tMin + ((tMax - tMin) * i) / 120;
      const x = kind === 'ellipse' ? a * Math.cos(t) : sign * a * Math.cosh(t);
      const y = kind === 'ellipse' ? b * Math.sin(t) : b * Math.sinh(t);
      if (i === 0) ctx.moveTo(CX + x * K, CY - y * K);
      else ctx.lineTo(CX + x * K, CY - y * K);
    }
    ctx.stroke();
  };

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    // 网格
    ctx.strokeStyle = 'rgba(90,110,170,0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = CX % K; x < W; x += K) {
      ctx.moveTo(x, 30);
      ctx.lineTo(x, H - 34);
    }
    for (let y = CY % K; y < H - 34; y += K) {
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
    }
    ctx.stroke();
    // 坐标轴
    ctx.strokeStyle = 'rgba(40,60,130,0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, CY);
    ctx.lineTo(W, CY);
    ctx.moveTo(CX, 30);
    ctx.lineTo(CX, H - 34);
    ctx.stroke();

    if (kind === 'ellipse') {
      drawBranch(1, 0, Math.PI * 2, '#2f5bd8');
      const c = Math.sqrt(Math.max(0, a * a - b * b));
      drawDot(ctx, { x: CX - c * K, y: CY }, 6);
      drawDot(ctx, { x: CX + c * K, y: CY }, 6);
      info.textContent = `x²/${a.toFixed(1)}² + y²/${b.toFixed(1)}² = 1`;
    } else {
      // 渐近线
      ctx.strokeStyle = 'rgba(200,60,60,0.7)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(CX - 280, CY - 280 * (b / a));
      ctx.lineTo(CX + 280, CY + 280 * (b / a));
      ctx.moveTo(CX - 280, CY + 280 * (b / a));
      ctx.lineTo(CX + 280, CY - 280 * (b / a));
      ctx.stroke();
      ctx.setLineDash([]);
      drawBranch(1, -2.2, 2.2, '#2f5bd8');
      drawBranch(-1, -2.2, 2.2, '#2f5bd8');
      const c = Math.sqrt(a * a + b * b);
      drawDot(ctx, { x: CX - c * K, y: CY }, 6);
      drawDot(ctx, { x: CX + c * K, y: CY }, 6);
      info.textContent = `x²/${a.toFixed(1)}² − y²/${b.toFixed(1)}² = 1（虚线是渐近线 y = ±(b/a)x）`;
    }
  };

  draw();
}

/* ---------------- 踢足球的抛物线（原页 parabola-ball.js?mode=ball） ---------------- */
function buildParabolaBall(box: Box): void {
  const W = 520;
  const H = 320;
  const inner = el('div', 'background:hsla(240,100%,70%,8%);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);
  const GY = 268;
  const OX = 60;
  const S = 4.4;
  const g = 9.8;

  let v = 20;
  let deg = 45;
  let t0 = performance.now();
  let drag = false;
  let rowDeg: { input: HTMLInputElement; val: HTMLSpanElement };

  const info = infoBar(inner, 8);
  const restart = (): void => {
    t0 = performance.now();
  };
  rangeRow(inner, '初速度', 10, 30, 1, v, (x) => `${x} 米/秒`, (x) => {
    v = x;
    restart();
  });
  rowDeg = rangeRow(inner, '角度', 25, 80, 5, deg, (x) => `${Math.round(x)}°`, (x) => {
    deg = x;
    restart();
  }, 'right:8px;bottom:8px;');
  inner.appendChild(mkBtn('重新踢', restart, 'position:absolute;left:8px;top:36px;z-index:6;'));

  const pos = (t: number): Pt2 => {
    const th = (deg * Math.PI) / 180;
    const x = v * Math.cos(th) * t;
    const y = v * Math.sin(th) * t - 0.5 * g * t * t;
    return { x: OX + x * S, y: GY - y * S };
  };

  const draw = (now: number): void => {
    if (!can.isConnected) return;
    ctx.clearRect(0, 0, W, H);
    // 地面
    ctx.strokeStyle = '#7a8a55';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, GY);
    ctx.lineTo(W - 20, GY);
    ctx.stroke();
    // 轨迹
    const T = (2 * v * Math.sin((deg * Math.PI) / 180)) / g;
    ctx.strokeStyle = '#2f5bd8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const p = pos((T * i) / 80);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    // 球
    const elapsed = ((now - t0) / 1000) % (T + 0.8);
    const p = pos(Math.min(elapsed, T));
    ctx.fillStyle = '#e07020';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2b2b2b';
    ctx.font = 'bold 13px Arial,sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('踢出点', OX - 22, GY + 18);

    const range = (v * v * Math.sin((2 * deg * Math.PI) / 180)) / g;
    const maxH = Math.pow(v * Math.sin((deg * Math.PI) / 180), 2) / (2 * g);
    info.textContent = `射程 ≈ ${range.toFixed(1)} 米，最大高度 ≈ ${maxH.toFixed(1)} 米（拖动画面可调发射角度）`;
    requestAnimationFrame(draw);
  };

  const setAim = (ev: PointerEvent): void => {
    const [x, y] = localPos(can, ev, W, H);
    const a = Math.atan2(GY - y, Math.max(1, x - OX));
    deg = Math.max(25, Math.min(80, Math.round(((a * 180) / Math.PI) / 5) * 5));
    rowDeg.input.value = String(deg);
    rowDeg.val.textContent = `${deg}°`;
    restart();
  };
  can.addEventListener('pointerdown', (ev) => {
    drag = true;
    ev.preventDefault();
    can.setPointerCapture(ev.pointerId);
    setAim(ev);
  });
  can.addEventListener('pointermove', (ev) => {
    if (drag) setAim(ev);
  });
  const end = (): void => {
    drag = false;
  };
  can.addEventListener('pointerup', end);
  can.addEventListener('pointercancel', end);

  requestAnimationFrame(draw);
}

/* ---------------- 抛物线的定义：到焦点与到准线距离相等（原页 geom-locus.js?mode=parabola） ---------------- */
function buildParabolaLocus(box: Box): void {
  const W = 520;
  const H = 340;
  const inner = el('div', 'background:hsla(240,100%,70%,8%);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);
  const CX = 260;
  const CY = 200;
  const P0 = 60;

  let dx = 110;
  let drag = false;
  const info = infoBar(inner, 8);
  const titleBarEl = titleBar(inner, '到焦点 F 的距离 = 到准线的距离（拖动点 P）');
  titleBarEl.style.top = '30px';
  info.style.top = '54px';

  const F: Pt2 = { x: CX, y: CY - P0 };
  const directrixY = CY + P0;
  const onParabola = (u: number): Pt2 => ({ x: CX + u, y: CY - (u * u) / (4 * P0) });

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    // 准线
    ctx.strokeStyle = '#7a7a7a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(30, directrixY);
    ctx.lineTo(W - 30, directrixY);
    ctx.stroke();
    label(ctx, { x: W - 80, y: directrixY }, '准线', '#555', 0, 20);

    // 抛物线
    ctx.strokeStyle = '#2f5bd8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let u = -150; u <= 150; u += 3) {
      const p = onParabola(u);
      if (u === -150) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    const P = onParabola(dx);
    const Q: Pt2 = { x: P.x, y: directrixY };

    // PF 与 PQ
    ctx.strokeStyle = '#cc7700';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(P.x, P.y);
    ctx.lineTo(F.x, F.y);
    ctx.moveTo(P.x, P.y);
    ctx.lineTo(Q.x, Q.y);
    ctx.stroke();

    drawDot(ctx, F, 8);
    drawDot(ctx, P, 8, drag);
    drawDot(ctx, Q, 5);
    label(ctx, F, 'F', '#1a1a8a', 10, -6);
    label(ctx, P, 'P', '#1a1a8a', 10, -8);
    label(ctx, Q, 'Q', '#555', 10, 16);

    const PF = Math.hypot(P.x - F.x, P.y - F.y);
    const PQ = Math.abs(Q.y - P.y);
    info.textContent = `PF = ${PF.toFixed(1)}，PQ = ${PQ.toFixed(1)}（两者总是相等）`;
  };

  const setP = (ev: PointerEvent): void => {
    const [x] = localPos(can, ev, W, H);
    dx = Math.max(-150, Math.min(150, x - CX));
    draw();
  };
  can.addEventListener('pointerdown', (ev) => {
    drag = true;
    ev.preventDefault();
    can.setPointerCapture(ev.pointerId);
    setP(ev);
  });
  can.addEventListener('pointermove', (ev) => {
    if (drag) setP(ev);
  });
  const end = (): void => {
    drag = false;
    draw();
  };
  can.addEventListener('pointerup', end);
  can.addEventListener('pointercancel', end);

  draw();
}

/* ---------------- 双曲线的定义：到两焦点距离之差为常数（原页 hyperbola.js） ---------------- */
function buildHyperbola(box: Box): void {
  const W = 520;
  const H = 340;
  const inner = el('div', 'background:hsla(240,100%,70%,8%);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);
  const CX = 260;
  const CY = 190;
  const K = 25;
  const A = 3 * K;
  const B = 4 * K;
  const C = 5 * K;

  let side = 1;
  let t = 0.9;
  let drag = false;

  const info = infoBar(inner, 34);
  titleBar(inner, '双曲线：到两个焦点的距离之差始终是 2a');

  const onBranch = (sgn: number, u: number): Pt2 => ({
    x: CX + sgn * A * Math.cosh(u),
    y: CY - B * Math.sinh(u),
  });
  const acosh = (x: number): number => Math.log(x + Math.sqrt(x * x - 1));
  const asinh = (x: number): number => Math.log(x + Math.sqrt(x * x + 1));

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    // 渐近线
    ctx.strokeStyle = 'rgba(200,60,60,0.7)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(CX - 280, CY - 280 * (B / A));
    ctx.lineTo(CX + 280, CY + 280 * (B / A));
    ctx.moveTo(CX - 280, CY + 280 * (B / A));
    ctx.lineTo(CX + 280, CY - 280 * (B / A));
    ctx.stroke();
    ctx.setLineDash([]);

    // 两支
    ctx.strokeStyle = '#2f5bd8';
    ctx.lineWidth = 2.5;
    for (const sgn of [-1, 1]) {
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const u = -1.7 + (3.4 * i) / 100;
        const p = onBranch(sgn, u);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }

    const F1: Pt2 = { x: CX - C, y: CY };
    const F2: Pt2 = { x: CX + C, y: CY };
    const P = onBranch(side, t);
    ctx.strokeStyle = '#cc7700';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(P.x, P.y);
    ctx.lineTo(F1.x, F1.y);
    ctx.moveTo(P.x, P.y);
    ctx.lineTo(F2.x, F2.y);
    ctx.stroke();

    drawDot(ctx, F1, 7);
    drawDot(ctx, F2, 7);
    drawDot(ctx, P, 8, drag);
    label(ctx, F1, 'F₁', '#1a1a8a', -28, -6);
    label(ctx, F2, 'F₂', '#1a1a8a', 8, -6);
    label(ctx, P, 'P', '#1a1a8a', 10, -8);

    const PF1 = Math.hypot(P.x - F1.x, P.y - F1.y) / K;
    const PF2 = Math.hypot(P.x - F2.x, P.y - F2.y) / K;
    info.textContent = `PF₁ = ${PF1.toFixed(2)}，PF₂ = ${PF2.toFixed(2)}，|PF₁ − PF₂| = ${Math.abs(PF1 - PF2).toFixed(2)} = 2a`;
  };

  const setP = (ev: PointerEvent): void => {
    const [x, y] = localPos(can, ev, W, H);
    side = x >= CX ? 1 : -1;
    const tx = acosh(Math.max(1, Math.abs(x - CX) / A));
    const ty = asinh(-(y - CY) / B);
    if (Math.abs(ty) > tx) t = ty;
    else t = (ty < 0 ? -1 : 1) * tx;
    t = Math.max(-1.7, Math.min(1.7, t));
    draw();
  };
  can.addEventListener('pointerdown', (ev) => {
    drag = true;
    ev.preventDefault();
    can.setPointerCapture(ev.pointerId);
    setP(ev);
  });
  can.addEventListener('pointermove', (ev) => {
    if (drag) setP(ev);
  });
  const end = (): void => {
    drag = false;
    draw();
  };
  can.addEventListener('pointerup', end);
  can.addEventListener('pointercancel', end);

  draw();
}

/* ---------------- 统一入口 ---------------- */
export function initGeometryConicsWidget(box: HTMLElement, kind: string): boolean {
  switch (kind) {
    case 'geom-circle-inscribe':
      buildCircleAngles(box, 'inscribe');
      return true;
    case 'geom-circle-inscribe2':
      buildCircleAngles(box, 'inscribe2');
      return true;
    case 'geom-circle-thales':
      buildCircleAngles(box, 'thales');
      return true;
    case 'geom-circle-sector':
      buildCircleSlice(box, 'sector');
      return true;
    case 'geom-circle-segment':
      buildCircleSlice(box, 'segment');
      return true;
    case 'geom-circle-arclen':
      buildCircleSlice(box, 'arclen');
      return true;
    case 'geom-ellipse-foci':
      buildEllipse(box, 'foci');
      return true;
    case 'geom-ellipse-axes':
      buildEllipse(box, 'axes');
      return true;
    case 'geom-ellipse-semiaxes':
      buildEllipse(box, 'semiaxes');
      return true;
    case 'geom-ellipse-tangent':
      buildEllipse(box, 'tangent');
      return true;
    case 'geom-ellipse-graph':
      buildConicGraph(box, 'ellipse');
      return true;
    case 'geom-parabola-ball':
      buildParabolaBall(box);
      return true;
    case 'geom-parabola-locus':
      buildParabolaLocus(box);
      return true;
    case 'geom-hyperbola':
      buildHyperbola(box);
      return true;
    case 'geom-hyperbola-graph':
      buildConicGraph(box, 'hyperbola');
      return true;
    default:
      return false;
  }
}
