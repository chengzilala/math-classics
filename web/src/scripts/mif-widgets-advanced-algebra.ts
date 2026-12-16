// 代数 · 进阶代数章 的原页交互小部件（原生 DOM / Canvas 重写，Pointer Events 支持鼠标与触屏）：
// - vector-widget：照原页 geometry/images/geom-vector.js v0.94（mode=vector）
// - vector-xy：照原页 geometry/images/geom-vector.js v0.94（mode=xy）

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

/* ---------------- 坐标轴公共工具（照原页 geom-vector.js 里的 Coords / Graph） ---------------- */
function fmtNum(num: number): string {
  if (!Number.isFinite(num)) return 'undefined';
  let s = num.toPrecision(14);
  s = s.replace(/0+$/, '');
  if (s.charAt(s.length - 1) === '.') s = s.slice(0, -1);
  if (Math.abs(Number(s)) < 1e-15) s = '0';
  return s;
}

function tickInterval(span: number, majorQ: boolean): number {
  const pow10 = Math.pow(10, Math.floor(Math.log(span) * Math.LOG10E));
  const mantissa = span / pow10;
  if (mantissa >= 5) return (majorQ ? 5 : 2) * pow10;
  if (mantissa >= 2) return (majorQ ? 2 : 1) * pow10;
  if (mantissa >= 1) return (majorQ ? 1 : 0.2) * pow10;
  return (majorQ ? 1 : 0.2) * pow10;
}

function getTicks(stt: number, span: number): Array<[number, number]> {
  const ticks: Array<[number, number]> = [];
  let inter = tickInterval(span / 5, false);
  const tickStt = Math.ceil(stt / inter) * inter;
  let i = 0;
  let tick = 0;
  do {
    tick = Number((i * inter).toPrecision(5));
    ticks.push([tickStt + tick, 1]);
    i++;
  } while (tick < span);
  inter = tickInterval(span / 4, true);
  for (let j = 0; j < ticks.length; j++) {
    const t = ticks[j][0];
    if (Math.abs(Math.round(t / inter) - t / inter) < 0.001) ticks[j][1] = 0;
  }
  return ticks;
}

function drawArrow(
  g: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  totLen: number,
  shaftHt: number,
  headLen: number,
  headHt: number,
  angle: number,
  sweep: number,
): void {
  const pts = [
    [0, 0],
    [-headLen, -headHt / 2],
    [-headLen + sweep, -shaftHt / 2],
    [-totLen, -shaftHt / 2],
    [-totLen, shaftHt / 2],
    [-headLen + sweep, shaftHt / 2],
    [-headLen, headHt / 2],
    [0, 0],
  ];
  const cosa = Math.cos(-angle);
  const sina = Math.sin(-angle);
  for (let i = 0; i < pts.length; i++) {
    const xPos = pts[i][0] * cosa + pts[i][1] * sina;
    const yPos = pts[i][0] * sina - pts[i][1] * cosa;
    if (i === 0) g.moveTo(x0 + xPos, y0 + yPos);
    else g.lineTo(x0 + xPos, y0 + yPos);
  }
}

type Plane = {
  wd: number;
  ht: number;
  xStt: number;
  yStt: number;
  xEnd: number;
  yEnd: number;
  xScale: number;
  yScale: number;
};

/** 照原页 Coords.calcScale（uniScaleQ=true：x、y 取同一比例） */
function calcScale(c: Plane): void {
  if (c.xStt > c.xEnd) [c.xStt, c.xEnd] = [c.xEnd, c.xStt];
  if (c.yStt > c.yEnd) [c.yStt, c.yEnd] = [c.yEnd, c.yStt];
  let xSpan = c.xEnd - c.xStt;
  if (xSpan <= 0) xSpan = 0.1;
  let ySpan = c.yEnd - c.yStt;
  if (ySpan <= 0) ySpan = 0.1;
  c.xScale = xSpan / c.wd;
  c.yScale = ySpan / c.ht;
  const newScale = Math.max(c.xScale, c.yScale);
  c.xScale = newScale;
  const xSpan2 = newScale * c.wd;
  const xMid = (c.xStt + c.xEnd) / 2;
  c.xStt = xMid - xSpan2 / 2;
  c.xEnd = xMid + xSpan2 / 2;
  c.yScale = newScale;
  const ySpan2 = newScale * c.ht;
  const yMid = (c.yStt + c.yEnd) / 2;
  c.yStt = yMid - ySpan2 / 2;
  c.yEnd = yMid + ySpan2 / 2;
}

const toXPix = (c: Plane, v: number): number => (v - c.xStt) / c.xScale;
const toYPix = (c: Plane, v: number): number => (c.yEnd - v) / c.yScale;
const toXVal = (c: Plane, pix: number): number => c.xStt + pix * c.xScale;
const toYVal = (c: Plane, pix: number): number => c.yEnd - pix * c.yScale;

export function initAdvancedAlgebraWidget(box: HTMLElement, kind: string): boolean {
  if (kind === 'vector-widget') {
    buildVectorWidget(box, 'vector');
    return true;
  }
  if (kind === 'vector-xy') {
    buildVectorWidget(box, 'xy');
    return true;
  }
  return false;
}

/** 向量小部件：照原页 geometry/images/geom-vector.js v0.94（mode=vector 或 xy） */
function buildVectorWidget(box: Box, mode: 'vector' | 'xy'): void {
  const wd = 540;
  const ht = 360;

  const main = el(
    'div',
    `position:relative;width:${wd}px;height:${ht}px;border:1px solid blue;border-radius:9px;box-sizing:content-box;background:#fff;`,
  );

  const can = el('canvas', 'position:absolute;left:0;top:0;z-index:10;touch-action:none;display:block;') as HTMLCanvasElement;
  can.width = wd * 2;
  can.height = ht * 2;
  can.style.width = `${wd}px`;
  can.style.height = `${ht}px`;
  main.appendChild(can);

  let coordsQ = false;
  const coordsBtn = el(
    'button',
    'z-index:2;font:13px Arial;padding:4px 10px;border:1px solid #7d8fb3;border-radius:6px;cursor:pointer;background:#f6f6f6;',
    'Coords',
  ) as HTMLButtonElement;
  coordsBtn.type = 'button';
  const resetBtn = el(
    'button',
    'z-index:2;font:13px Arial;padding:4px 10px;margin-left:4px;border:1px solid #7d8fb3;border-radius:6px;background:#f6f6f6;cursor:pointer;',
    'Reset',
  ) as HTMLButtonElement;
  resetBtn.type = 'button';
  const btns = el('div', 'position:absolute;right:3px;bottom:3px;z-index:20;');
  btns.appendChild(coordsBtn);
  btns.appendChild(resetBtn);
  main.appendChild(btns);

  main.appendChild(
    el(
      'div',
      'font:10px Arial;color:#6600cc;position:absolute;left:5px;bottom:3px;z-index:20;',
      '© 2023 Rod Pierce v0.94',
    ),
  );

  const g = can.getContext('2d')!;

  const plane: Plane = {
    wd,
    ht,
    xStt: -2,
    yStt: -1.9,
    xEnd: 15,
    yEnd: 11,
    xScale: 1,
    yScale: 1,
  };
  calcScale(plane);

  type Dot = { x: number; y: number; rad: number };
  let shapes: Dot[] = [];

  const makeShapes = (): void => {
    const xys: Array<[number, number]> = [
      [150, 220],
      [350, 150],
    ];
    shapes = xys.map(([x, y]) => ({ x, y, rad: 9 }));
  };

  const drawDim = (
    pta1: { x: number; y: number },
    pta2: { x: number; y: number },
    clr: string,
    lbl: string,
  ): void => {
    const pt1 = pta1.x < pta2.x ? { x: pta1.x, y: pta1.y } : { x: pta2.x, y: pta2.y };
    const pt2 = pta1.x < pta2.x ? { x: pta2.x, y: pta2.y } : { x: pta1.x, y: pta1.y };

    const xVal = pt2.x - pt1.x;
    const yVal = pt2.y - pt1.y;
    const ang = Math.atan2(yVal, xVal);
    const mag = Math.sqrt(xVal * xVal + yVal * yVal);

    g.strokeStyle = clr;
    g.fillStyle = clr;

    g.save();
    g.translate(pt1.x, pt1.y);
    g.rotate(ang);
    g.textAlign = 'center';
    g.beginPath();

    g.moveTo(0, 30);
    g.lineTo(mag, 30);

    g.moveTo(0, 10);
    g.lineTo(0, 40);

    g.moveTo(mag, 10);
    g.lineTo(mag, 40);

    drawArrow(g, 0, 30, 15, 2, 15, 7, -Math.PI, 0);
    drawArrow(g, mag, 30, 15, 2, 15, 7, 0, 0);

    g.fillText(lbl + Math.round(plane.xScale * mag * 10) / 10, mag / 2, 27);
    g.stroke();
    g.restore();
  };

  const drawVec = (pt1: { x: number; y: number }, pt2: { x: number; y: number }, clr: string): void => {
    g.beginPath();
    g.strokeStyle = clr;
    g.moveTo(pt1.x, pt1.y);
    g.lineTo(pt2.x, pt2.y);
    g.stroke();

    g.fillStyle = clr;
    const xVal = pt2.x - pt1.x;
    const yVal = pt2.y - pt1.y;
    let ang = Math.atan2(yVal, xVal);
    const mag = Math.sqrt(xVal * xVal + yVal * yVal);

    if (mag < 0) ang += Math.PI;
    drawArrow(g, pt2.x, pt2.y, 20, 2, 30, 15, -ang, 0);
    g.fill();
  };

  const drawGraph = (): void => {
    let hzAxisY = toYPix(plane, 0);
    if (hzAxisY < 0) hzAxisY = 0;
    if (hzAxisY > ht) hzAxisY = ht;
    let hzNumsY = hzAxisY + 14;
    if (hzAxisY > ht - 10) hzNumsY = ht - 3;

    let vtAxisX = toXPix(plane, 0);
    if (vtAxisX < 0) vtAxisX = 0;
    if (vtAxisX > wd) vtAxisX = wd;
    let vtNumsX = vtAxisX - 5;
    if (vtAxisX < 10) vtNumsX = 20;

    // 横线（y 刻度）
    g.lineWidth = 1;
    for (const [yVal, tickLevel] of getTicks(plane.yStt, plane.yEnd - plane.yStt)) {
      g.strokeStyle = tickLevel === 0 ? 'rgba(0,0,256,0.2)' : 'rgba(0,0,256,0.1)';
      const yPix = toYPix(plane, yVal);
      g.beginPath();
      g.moveTo(toXPix(plane, plane.xStt), yPix);
      g.lineTo(toXPix(plane, plane.xEnd), yPix);
      g.stroke();

      if (coordsQ && tickLevel === 0) {
        g.fillStyle = '#ff0000';
        g.font = '12px Verdana';
        g.textAlign = 'right';
        g.fillText(fmtNum(yVal), vtNumsX, yPix + 5);
      }
    }

    // X 轴（蓝）
    if (coordsQ) {
      g.lineWidth = 2;
      g.strokeStyle = '#0000ff';
      g.beginPath();
      g.moveTo(toXPix(plane, plane.xStt), hzAxisY);
      g.lineTo(toXPix(plane, plane.xEnd), hzAxisY);
      g.stroke();

      g.beginPath();
      g.fillStyle = g.strokeStyle;
      drawArrow(g, toXPix(plane, plane.xEnd), hzAxisY, 15, 2, 20, 10, 0, 10);
      g.stroke();
      g.fill();
    }

    // 竖线（x 刻度）
    g.lineWidth = 1;
    for (const [xVal, tickLevel] of getTicks(plane.xStt, plane.xEnd - plane.xStt)) {
      g.strokeStyle = tickLevel === 0 ? 'rgba(0,0,256,0.2)' : 'rgba(0,0,256,0.1)';
      const xPix = toXPix(plane, xVal);
      g.beginPath();
      g.moveTo(xPix, toYPix(plane, plane.yStt));
      g.lineTo(xPix, toYPix(plane, plane.yEnd));
      g.stroke();

      if (coordsQ && tickLevel === 0) {
        g.fillStyle = '#0000ff';
        g.font = '12px Verdana';
        g.textAlign = 'center';
        g.fillText(fmtNum(xVal), xPix, hzNumsY);
      }
    }

    // Y 轴（红）
    if (coordsQ) {
      g.lineWidth = 1.5;
      g.strokeStyle = '#ff0000';
      g.beginPath();
      g.moveTo(vtAxisX, toYPix(plane, plane.yStt));
      g.lineTo(vtAxisX, toYPix(plane, plane.yEnd));
      g.stroke();

      g.beginPath();
      g.fillStyle = g.strokeStyle;
      drawArrow(g, vtAxisX, toYPix(plane, plane.yEnd), 15, 2, 20, 10, Math.PI / 2, 10);
      g.stroke();
      g.fill();
    }
  };

  const drawPts = (): void => {
    g.strokeStyle = 'rgba(0, 0, 255, 0.5)';
    g.fillStyle = 'rgba(255, 255, 100, 0.5)';
    g.lineWidth = 2;

    const pt1 = shapes[0];
    const pt2 = shapes[1];

    // 虚线延长线（照原页 Line.setLen(1500, true)）
    const x0 = pt2.x - pt1.x;
    const y0 = pt2.y - pt1.y;
    const len0 = Math.sqrt(x0 * x0 + y0 * y0);
    if (len0 > 0.0001) {
      const mx = (pt1.x + pt2.x) / 2;
      const my = (pt1.y + pt2.y) / 2;
      const hx = ((pt1.x - mx) * 1500) / len0;
      const hy = ((pt1.y - my) * 1500) / len0;
      g.beginPath();
      g.setLineDash([5, 15]);
      g.strokeStyle = '#aaa';
      g.lineWidth = 1;
      g.moveTo(mx + hx, my + hy);
      g.lineTo(mx - hx, my - hy);
      g.stroke();
      g.setLineDash([]);
    }

    // direction 文字
    g.fillStyle = '#aaa';
    g.font = '14px Arial';
    const midX = (pt1.x + pt2.x) / 2;
    const midY = (pt1.y + pt2.y) / 2;
    const dx = pt2.x - midX;
    const dy = pt2.y - midY;
    const ang = Math.atan2(dy, dx);
    g.save();
    g.translate(pt2.x, pt2.y);
    g.rotate(ang);
    g.beginPath();
    g.fillText('direction \u2192', 90, -3);
    g.restore();

    if (mode === 'vector') {
      drawDim(pt1, pt2, '#8af', 'Magnitude = ');
    }

    if (mode === 'xy') {
      g.font = 'bold 18px Arial';
      g.fillStyle = 'darkorange';
      g.fillText('Vector components x and y', 15, 27);
      g.fill();

      const ptxy = { x: pt2.x - 0.01, y: pt1.y };
      g.lineWidth = 2;
      drawVec(pt1, ptxy, '#aaf');
      drawVec(ptxy, pt2, '#faa');
      g.lineWidth = 1;
      drawDim(pt1, ptxy, '#aaf', 'x = ');
      drawDim(ptxy, pt2, '#faa', 'y = ');
    }

    g.lineWidth = 3;
    drawVec(pt1, pt2, 'red');

    for (let i = 0; i < shapes.length; i++) {
      // 圆点
      g.fillStyle = 'hsla(240, 100%, 70%, 0.6)';
      g.beginPath();
      g.arc(shapes[i].x, shapes[i].y, shapes[i].rad, 0, 2 * Math.PI, false);
      g.closePath();
      g.fill();

      // 中心小点
      g.fillStyle = 'hsla(240, 100%, 70%, 1)';
      g.beginPath();
      g.arc(shapes[i].x, shapes[i].y, 2, 0, 2 * Math.PI, false);
      g.closePath();
      g.fill();

      g.textAlign = 'left';
      if (coordsQ) {
        g.font = 'bold 14px Arial';
        const txt = `(${toXVal(plane, shapes[i].x).toFixed(1)},${toYVal(plane, shapes[i].y).toFixed(1)})`;
        g.fillText(txt, shapes[i].x + 5, shapes[i].y - 9);
      } else {
        g.font = '14px Arial';
        g.fillText(String.fromCharCode(65 + i), shapes[i].x + 5, shapes[i].y - 9);
      }
    }
  };

  const redraw = (): void => {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, can.width, can.height);
    g.setTransform(2, 0, 0, 2, 0, 0);
    drawGraph();
    drawPts();
  };

  coordsBtn.addEventListener('click', () => {
    coordsQ = !coordsQ;
    coordsBtn.style.background = coordsQ ? '#dfe8ff' : '#f6f6f6';
    redraw();
  });
  resetBtn.addEventListener('click', () => {
    makeShapes();
    redraw();
  });

  const mousePos = (ev: PointerEvent): { x: number; y: number } => {
    const r = can.getBoundingClientRect();
    return {
      x: (ev.clientX - r.left) * (wd / r.width),
      y: (ev.clientY - r.top) * (ht / r.height),
    };
  };
  const hitTest = (shp: Dot, m: { x: number; y: number }): boolean => {
    const dx = m.x - shp.x;
    const dy = m.y - shp.y;
    return dx * dx + dy * dy < shp.rad * shp.rad;
  };

  const drag = { onQ: false, n: -1, holdX: 0, holdY: 0 };

  const onDown = (ev: PointerEvent): void => {
    const m = mousePos(ev);
    let highest = -1;
    for (let i = 0; i < shapes.length; i++) {
      if (hitTest(shapes[i], m) && i > highest) {
        drag.holdX = m.x - shapes[i].x;
        drag.holdY = m.y - shapes[i].y;
        drag.n = i;
        highest = i;
      }
    }
    drag.onQ = highest >= 0;
    try {
      can.setPointerCapture(ev.pointerId);
    } catch {
      /* 忽略 */
    }
    ev.preventDefault();
  };

  const onMove = (ev: PointerEvent): void => {
    const m = mousePos(ev);
    if (!drag.onQ) {
      let hitQ = false;
      for (const shp of shapes) if (hitTest(shp, m)) hitQ = true;
      can.style.cursor = hitQ ? 'pointer' : 'default';
      return;
    }
    if (drag.n < 0) return;
    const shp = shapes[drag.n];
    const rad = shp.rad;
    let posX = m.x - drag.holdX;
    let posY = m.y - drag.holdY;
    posX = posX < rad ? rad : posX > wd - rad ? wd - rad : posX;
    posY = posY < rad ? rad : posY > ht - rad ? ht - rad : posY;
    shp.x = posX;
    shp.y = posY;
    redraw();
    ev.preventDefault();
  };

  const onUp = (ev: PointerEvent): void => {
    drag.onQ = false;
    drag.n = -1;
    can.style.cursor = 'default';
    try {
      can.releasePointerCapture(ev.pointerId);
    } catch {
      /* 忽略 */
    }
  };

  can.addEventListener('pointerdown', onDown);
  can.addEventListener('pointermove', onMove);
  can.addEventListener('pointerup', onUp);
  can.addEventListener('pointercancel', onUp);
  can.addEventListener('pointerleave', () => {
    if (!drag.onQ) can.style.cursor = 'default';
  });

  makeShapes();
  fitScaled(box, main, wd + 2, ht + 2);
  redraw();
}
