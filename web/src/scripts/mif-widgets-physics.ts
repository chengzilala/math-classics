// 物理（physics）力学章节的原页交互小部件（原生 DOM / Canvas 重写，支持鼠标与触屏）
// 对应原页脚本：
//   calculus/images/deriv-integ.js（v0.83，mode=1&topic=walking）→ deriv-integ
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

/** 原页 CanvasRenderingContext2D.prototype.drawArrow */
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
  invertQ: boolean,
): void {
  const pts: [number, number][] = [
    [0, 0],
    [-headLen, -headHt / 2],
    [-headLen + sweep, -shaftHt / 2],
    [-totLen, -shaftHt / 2],
    [-totLen, shaftHt / 2],
    [-headLen + sweep, shaftHt / 2],
    [-headLen, headHt / 2],
    [0, 0],
  ];
  if (invertQ) {
    pts.push([0, -headHt / 2], [-totLen, -headHt / 2], [-totLen, headHt / 2], [0, headHt / 2]);
  }
  const cosa = Math.cos(-angle);
  const sina = Math.sin(-angle);
  for (let i = 0; i < pts.length; i++) {
    const xPos = pts[i][0] * cosa + pts[i][1] * sina;
    const yPos = pts[i][0] * sina - pts[i][1] * cosa;
    if (i === 0) g.moveTo(x0 + xPos, y0 + yPos);
    else g.lineTo(x0 + xPos, y0 + yPos);
  }
}

/* ---------------- 坐标系与坐标轴（照 deriv-integ.js 的 Coords / Graph 移植） ---------------- */
class Coords {
  width: number;
  height: number;
  xStt: number;
  yStt: number;
  xEnd: number;
  yEnd: number;
  xScale = 1;
  yScale = 1;

  constructor(width: number, height: number, xStt: number, yStt: number, xEnd: number, yEnd: number) {
    this.width = width;
    this.height = height;
    this.xStt = xStt;
    this.yStt = yStt;
    this.xEnd = xEnd;
    this.yEnd = yEnd;
    this.calcScale();
  }

  calcScale(): void {
    let temp: number;
    if (this.xStt > this.xEnd) {
      temp = this.xStt;
      this.xStt = this.xEnd;
      this.xEnd = temp;
    }
    if (this.yStt > this.yEnd) {
      temp = this.yStt;
      this.yStt = this.yEnd;
      this.yEnd = temp;
    }
    let xSpan = this.xEnd - this.xStt;
    if (xSpan <= 0) xSpan = 1e-9;
    this.xScale = xSpan / this.width;
    let ySpan = this.yEnd - this.yStt;
    if (ySpan <= 0) ySpan = 1e-9;
    this.yScale = ySpan / this.height;
  }

  scale(factor: number, xMid?: number, yMid?: number): void {
    if (typeof xMid === 'undefined') xMid = (this.xStt + this.xEnd) / 2;
    this.xStt = xMid - (xMid - this.xStt) * factor;
    this.xEnd = xMid + (this.xEnd - xMid) * factor;
    if (typeof yMid === 'undefined') yMid = (this.yStt + this.yEnd) / 2;
    this.yStt = yMid - (yMid - this.yStt) * factor;
    this.yEnd = yMid + (this.yEnd - yMid) * factor;
    this.calcScale();
  }

  drag(xPix: number, yPix: number): void {
    this.xStt += xPix * this.xScale;
    this.xEnd += xPix * this.xScale;
    this.yStt += yPix * this.yScale;
    this.yEnd += yPix * this.yScale;
    this.calcScale();
  }

  fitToPts(pts: { x: number; y: number }[], borderFactor: number): void {
    for (let i = 0; i < pts.length; i++) {
      const pt = pts[i];
      if (i === 0) {
        this.xStt = pt.x;
        this.xEnd = pt.x;
        this.yStt = pt.y;
        this.yEnd = pt.y;
      } else {
        this.xStt = Math.min(this.xStt, pt.x);
        this.xEnd = Math.max(this.xEnd, pt.x);
        this.yStt = Math.min(this.yStt, pt.y);
        this.yEnd = Math.max(this.yEnd, pt.y);
      }
    }
    const xMid = (this.xStt + this.xEnd) / 2;
    const xhalfspan = (borderFactor * (this.xEnd - this.xStt)) / 2;
    this.xStt = xMid - xhalfspan;
    this.xEnd = xMid + xhalfspan;
    const yMid = (this.yStt + this.yEnd) / 2;
    const yhalfspan = (borderFactor * (this.yEnd - this.yStt)) / 2;
    this.yStt = yMid - yhalfspan;
    this.yEnd = yMid + yhalfspan;
    this.calcScale();
  }

  toXPix(val: number): number {
    return (val - this.xStt) / this.xScale;
  }

  toYPix(val: number): number {
    return (this.yEnd - val) / this.yScale;
  }

  toXVal(pix: number): number {
    return this.xStt + pix * this.xScale;
  }

  getTicks(stt: number, span: number, ratio = 5): [number, number][] {
    const ticks: [number, number][] = [];
    let inter = this.tickInterval(span / ratio, false);
    const tickStt = Math.ceil(stt / inter) * inter;
    let i = 0;
    let tick = 1;
    do {
      tick = tickStt + i * inter;
      tick = Number(tick.toPrecision(8));
      ticks.push([tick, 1]);
      i++;
    } while (tick < stt + span);
    inter = this.tickInterval(span / ratio, true);
    for (i = 0; i < ticks.length; i++) {
      const t = ticks[i][0];
      if (Math.abs(Math.round(t / inter) - t / inter) < 0.001) ticks[i][1] = 0;
    }
    return ticks;
  }

  tickInterval(span: number, majorQ: boolean): number {
    const pow10 = Math.pow(10, Math.floor(Math.log(span) * Math.LOG10E));
    const mantissa = span / pow10;
    const ints = [
      { mantissa: 5, maj: 5, min: 1 },
      { mantissa: 3, maj: 2, min: 0.2 },
      { mantissa: 1.4, maj: 0.5, min: 0.2 },
      { mantissa: 0.8, maj: 0.5, min: 0.1 },
      { mantissa: 0, maj: 0.2, min: 0.1 },
    ];
    for (let i = 0; i < ints.length; i++) {
      const int = ints[i];
      if (mantissa >= int.mantissa) {
        return (majorQ ? int.maj : int.min) * pow10;
      }
    }
    return 1;
  }
}

/** 照原页 Graph.drawGraph / drawHzLines / drawVtLines 的顺序与配色绘制坐标网格、坐标轴与标题 */
function drawGraph(
  g: CanvasRenderingContext2D,
  coords: Coords,
  w: number,
  h: number,
  titleX: string,
  titleY: string,
): void {
  let hzAxisY = coords.toYPix(0);
  if (hzAxisY < 0) hzAxisY = 0;
  if (hzAxisY > h) hzAxisY = h;
  let hzNumsY = hzAxisY + 14;
  if (hzAxisY > h - 10) hzNumsY = h - 3;
  let vtAxisX = coords.toXPix(0);
  if (vtAxisX < 0) vtAxisX = 0;
  if (vtAxisX > w) vtAxisX = w;
  let vtNumsX = vtAxisX - 5;
  let vtNumsAlign: CanvasTextAlign = 'right';
  if (vtAxisX < 30) {
    vtNumsX = vtAxisX + 4;
    vtNumsAlign = 'left';
    if (vtAxisX < 0) vtNumsX = 6;
  }

  // 横向网格线 + y 刻度数字（原页 .graphClr 未赋值，保持画布默认黑色描边）
  const yTicks = coords.getTicks(coords.yStt, coords.yEnd - coords.yStt, h / 100);
  for (let i = 0; i < yTicks.length; i++) {
    const yVal = yTicks[i][0];
    const tickLevel = yTicks[i][1];
    g.lineWidth = tickLevel === 0 ? 0.3 : 0.1;
    const yPix = coords.toYPix(yVal);
    g.beginPath();
    g.moveTo(coords.toXPix(coords.xStt), yPix);
    g.lineTo(coords.toXPix(coords.xEnd), yPix);
    g.stroke();
    if (tickLevel === 0) {
      g.fillStyle = '#ff0000';
      g.font = 'bold 12px Verdana';
      g.textAlign = vtNumsAlign;
      g.fillText(yVal.toString(), vtNumsX, yPix + 5);
    }
  }
  // x 轴（蓝）
  g.lineWidth = 2;
  g.strokeStyle = '#0000ff';
  g.beginPath();
  g.moveTo(coords.toXPix(coords.xStt), hzAxisY);
  g.lineTo(coords.toXPix(coords.xEnd), hzAxisY);
  g.stroke();
  g.beginPath();
  g.fillStyle = g.strokeStyle;
  drawArrow(g, coords.toXPix(coords.xEnd), hzAxisY, 15, 2, 20, 10, 0, 10, false);
  g.stroke();
  g.fill();
  if (titleX.length > 0) {
    g.fillStyle = '#0000ff';
    g.font = '20px Arial';
    g.textAlign = 'right';
    g.fillText(titleX, coords.toXPix(coords.xEnd) - 10, hzAxisY - 10);
  }

  // 纵向网格线 + x 刻度数字（此时描边仍为上一段的蓝色，与原页一致）
  const xTicks = coords.getTicks(coords.xStt, coords.xEnd - coords.xStt, w / 100);
  for (let i = 0; i < xTicks.length; i++) {
    const xVal = xTicks[i][0];
    const tickLevel = xTicks[i][1];
    g.lineWidth = tickLevel === 0 ? 0.3 : 0.1;
    const xPix = coords.toXPix(xVal);
    g.beginPath();
    g.moveTo(xPix, coords.toYPix(coords.yStt));
    g.lineTo(xPix, coords.toYPix(coords.yEnd));
    g.stroke();
    if (tickLevel === 0) {
      g.fillStyle = '#0000ff';
      g.font = 'bold 12px Verdana';
      g.textAlign = 'center';
      g.fillText(xVal.toString(), xPix, hzNumsY);
    }
  }
  // y 轴（红）
  g.lineWidth = 1.5;
  g.strokeStyle = '#ff0000';
  g.beginPath();
  g.moveTo(vtAxisX, coords.toYPix(coords.yStt));
  g.lineTo(vtAxisX, coords.toYPix(coords.yEnd));
  g.stroke();
  g.beginPath();
  g.fillStyle = g.strokeStyle;
  drawArrow(g, vtAxisX, coords.toYPix(coords.yEnd), 15, 2, 20, 10, Math.PI / 2, 10, false);
  g.stroke();
  g.fill();
  if (titleY.length > 0) {
    g.save();
    g.translate(vtAxisX + 20, coords.toYPix(coords.yEnd) + 10);
    g.rotate(-Math.PI / 2);
    g.fillStyle = '#ff0000';
    g.font = '20px Arial';
    g.textAlign = 'right';
    g.fillText(titleY, 0, 0);
    g.restore();
  }
}

interface Pt {
  x: number;
  y: number;
  xp: number;
  slope: number;
}

function binSrch(x: number, xys: Pt[]): number {
  if (xys.length === 0) return -2;
  if (x < xys[0].x) return -1;
  if (x > xys[xys.length - 1].x) return -1;
  let lo = 0;
  let hi = xys.length - 2;
  let n = 0;
  while (lo <= hi && n < 10) {
    const mid = Math.floor((lo + hi) / 2);
    const xy = xys[mid];
    const aboveQ = x >= xy.x;
    const belowQ = x < xy.xp;
    if (aboveQ && belowQ) return mid;
    if (aboveQ) lo = mid + 1;
    if (belowQ) hi = mid - 1;
    n++;
  }
  return -2;
}

/* ---------------- 导数 vs 积分：走动图像（原页 deriv-integ.js v0.83，mode=1&topic=walking） ---------------- */
function buildDerivInteg(box: Box): void {
  const W = 520;
  const GW = 500;
  const GH = 240;
  const IH = 612;

  const inner = el(
    'div',
    'box-sizing:border-box;border:2px solid hsl(214,100%,84%);border-radius:12px;background:#fff;padding:4px;',
  );

  const deltas = [
    { name: 'Δx=1', val: 1 },
    { name: 'Δx=0.5', val: 0.5 },
    { name: 'Δx=0.2', val: 0.2 },
    { name: 'Δx=0.1', val: 0.1 },
    { name: 'dx', val: 0 },
  ];
  let deltaIdx = 0;

  // 原页 mode=1 隐藏了 Topic / 函数输入两栏，只留 Delta、Zoom、Fit 与两幅图
  const deltaRow = el('div', 'display:flex;align-items:center;gap:6px;padding:2px 4px;font:19px Arial;');
  const deltaLbl = el('label', '', 'Delta: ');
  const deltaSld = el('input', 'width:160px;');
  deltaSld.type = 'range';
  deltaSld.min = '0';
  deltaSld.max = String(deltas.length - 1);
  deltaSld.step = '1';
  deltaSld.value = '0';
  const deltaVal = el('span', 'display:inline-block;text-align:left;width:100px;font:19px Arial;', deltas[0].name);
  deltaRow.append(deltaLbl, deltaSld, deltaVal);
  inner.appendChild(deltaRow);

  const zoomRow = el('div', 'display:flex;align-items:center;gap:6px;padding:2px 4px;font:19px Arial;');
  const zoomLbl = el('label', '', 'Zoom: ');
  const zoomSld = el('input', 'width:160px;');
  zoomSld.type = 'range';
  zoomSld.min = '0.1';
  zoomSld.max = '2';
  zoomSld.step = '0.01';
  zoomSld.value = '1';
  const fitBtn = el('button', 'font:16px Arial;padding:1px 10px;border:1px solid #2a5db0;border-radius:9px;background:linear-gradient(to top right,#eaf4ff,#cfe4fb);color:#2a5db0;cursor:pointer;', 'Fit');
  fitBtn.type = 'button';
  zoomRow.append(zoomLbl, zoomSld, fitBtn);
  inner.appendChild(zoomRow);

  const makeGraph = (): { wrap: HTMLElement; can: HTMLCanvasElement; g: CanvasRenderingContext2D } => {
    const wrap = el('div', `position:relative;height:${GH}px;`);
    const can = el(
      'canvas',
      `position:absolute;left:5px;top:0;margin-left:5px;width:${GW}px;height:${GH}px;background:#fff;border:1px solid #000;border-radius:0;`,
    ) as HTMLCanvasElement;
    can.width = GW * 2;
    can.height = GH * 2;
    const g = can.getContext('2d')!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    wrap.appendChild(can);
    inner.appendChild(wrap);
    return { wrap, can, g };
  };
  const top = makeGraph();
  const midTxt = el('div', 'font:24px Arial;padding:2px 4px;', '');
  inner.appendChild(midTxt);
  const bot = makeGraph();
  const copy = el('div', 'margin-top:3px;font:13px Arial;color:#666;text-align:center;', '© 2022 Rod Pierce v0.83');
  inner.appendChild(copy);

  fitScaled(box, inner, W, IH);

  // 原页 Walking 数据：时间（hours）→ 距离（km）
  const xys: Pt[] = [
    { x: 0, y: 0 },
    { x: 1, y: 4 },
    { x: 2, y: 6 },
    { x: 3, y: 6 },
    { x: 4, y: 10 },
    { x: 5, y: 11 },
  ].map((pt) => ({ x: pt.x, y: pt.y, xp: 0, slope: 0 }));

  const coords = new Coords(GW, GH, -2, 12, 8, -2);
  let prevZoom = 1;
  const drag = { n: -1, onQ: false, hold: { x: 0, y: 0 }, prev: { x: 0, y: 0 } };

  function redraw(): void {
    top.g.clearRect(0, 0, GW, GH);
    drawGraph(top.g, coords, GW, GH, 'hours', 'Distance (km)');
    bot.g.clearRect(0, 0, GW, GH);
    drawGraph(bot.g, coords, GW, GH, 'hours', 'Speed (km/hr)');

    const dxQ = deltas[deltaIdx].val === 0;
    midTxt.innerHTML = `&uarr; ${dxQ ? 'integral' : 'sum'} &nbsp; &darr; ${dxQ ? 'derivative' : 'slope'}`;

    // 上图：距离折线
    const g = top.g;
    g.strokeStyle = 'black';
    g.lineWidth = 1;
    g.beginPath();
    for (let i = 0; i < xys.length; i++) {
      const xp = coords.toXPix(xys[i].x);
      const yp = coords.toYPix(xys[i].y);
      if (i === 0) g.moveTo(xp, yp);
      else g.lineTo(xp, yp);
    }
    g.stroke();

    // 各段斜率
    for (let i = 0; i < xys.length - 1; i++) {
      const pt0 = xys[i];
      const pt1 = xys[i + 1];
      pt0.xp = pt1.x;
      pt0.slope = (pt1.y - pt0.y) / (pt1.x - pt0.x);
    }
    // 下图：每段速度（斜率）台阶折线
    const g2 = bot.g;
    g2.strokeStyle = 'black';
    g2.lineWidth = 1;
    g2.beginPath();
    for (let i = 0; i < xys.length - 1; i++) {
      const xy = xys[i];
      const xp = coords.toXPix(xy.x);
      const xpp = coords.toXPix(xy.xp);
      const yp = coords.toYPix(xy.slope);
      if (i === 0) g2.moveTo(xp, coords.toYPix(0));
      g2.lineTo(xp, yp);
      g2.lineTo(xpp, yp);
      if (i === xys.length - 2) g2.lineTo(xpp, coords.toYPix(0));
    }
    g2.stroke();
  }

  function fit(): void {
    const pts: { x: number; y: number }[] = xys.map((p) => ({ x: p.x, y: p.y }));
    pts.push({ x: 0, y: -1 });
    coords.fitToPts(pts, 1.4);
    redraw();
  }

  function hitFind(xVal: number, mouseY: number, type: 'ht' | 'slope'): number {
    const n = binSrch(xVal, xys);
    if (n < 0) return -1;
    const pt0 = xys[n];
    let yVal: number;
    if (type === 'ht') {
      const pt1 = xys[n + 1];
      yVal = ((pt1.x - xVal) * pt0.y + (xVal - pt0.x) * pt1.y) / (pt1.x - pt0.x);
    } else {
      yVal = pt0.slope;
    }
    return Math.abs(coords.toYPix(yVal) - mouseY) < 10 ? n : -1;
  }

  function toGraph(ev: PointerEvent, can: HTMLCanvasElement): { x: number; y: number } {
    const r = can.getBoundingClientRect();
    return {
      x: (ev.clientX - r.left) * (GW / r.width),
      y: (ev.clientY - r.top) * (GH / r.height),
    };
  }

  function attach(can: HTMLCanvasElement, type: 'ht' | 'slope'): void {
    can.addEventListener('pointerdown', (ev) => {
      const mouse = toGraph(ev, can);
      drag.onQ = false;
      drag.n = hitFind(coords.toXVal(mouse.x), mouse.y, type);
      if (drag.n >= 0) drag.hold = { x: mouse.x, y: mouse.y };
      drag.prev = { x: mouse.x, y: mouse.y };
      drag.onQ = true;
      can.setPointerCapture(ev.pointerId);
      ev.preventDefault();
    });
    can.addEventListener('pointermove', (ev) => {
      const mouse = toGraph(ev, can);
      if (!drag.onQ) {
        can.style.cursor = hitFind(coords.toXVal(mouse.x), mouse.y, type) >= 0 ? 'pointer' : 'default';
        return;
      }
      if (drag.n >= 0) {
        const dy = mouse.y - drag.hold.y;
        if (dy !== 0) {
          if (type === 'ht') {
            const xy0 = xys[drag.n];
            const xy1 = xys[drag.n + 1];
            const xRatio = (coords.toXVal(drag.hold.x) - xy0.x) / (xy1.x - xy0.x);
            if (xRatio < 0.3) {
              xy0.y += -dy * coords.yScale;
            } else if (xRatio > 0.7) {
              xy1.y += -dy * coords.yScale;
            } else {
              xy0.y += -dy * coords.yScale;
              xy1.y += -dy * coords.yScale;
            }
            xy0.y = Math.max(0, xy0.y);
            xy1.y = Math.max(0, xy1.y);
            drag.hold.y = mouse.y;
            redraw();
          } else {
            xys[drag.n].slope += -dy * coords.yScale;
            for (let i = 0; i < xys.length - 1; i++) {
              const pt0 = xys[i];
              const pt1 = xys[i + 1];
              pt1.y = pt0.y + pt0.slope * (pt1.x - pt0.x);
              pt1.y = Math.max(0, pt1.y);
            }
            drag.hold.y = mouse.y;
            redraw();
          }
        }
      } else {
        const moveX = drag.prev.x - mouse.x;
        const moveY = mouse.y - drag.prev.y;
        if (Math.abs(moveX) > 1 || Math.abs(moveY) > 1) {
          coords.drag(moveX, moveY);
          redraw();
          drag.prev = { x: mouse.x, y: mouse.y };
        }
      }
    });
    const up = () => {
      drag.onQ = false;
      can.style.cursor = 'default';
    };
    can.addEventListener('pointerup', up);
    can.addEventListener('pointercancel', up);
  }
  attach(top.can, 'ht');
  attach(bot.can, 'slope');

  deltaSld.addEventListener('input', () => {
    deltaIdx = Number(deltaSld.value);
    deltaVal.textContent = deltas[deltaIdx].name;
    redraw();
  });

  zoomSld.addEventListener('input', () => {
    const v = Number(zoomSld.value);
    const scaleBy = v / prevZoom;
    prevZoom = v;
    coords.scale(scaleBy);
    redraw();
  });
  // 原页在 change 时把滑块与 prevZoom 复位为 1（图像保持缩放结果）
  zoomSld.addEventListener('change', () => {
    prevZoom = 1;
    zoomSld.value = '1';
  });

  fitBtn.addEventListener('click', () => {
    fit();
  });

  // 初始：按数据自动取景
  fit();
}

export function initPhysicsWidget(box: Box, kind: string): boolean {
  if (kind === 'deriv-integ') {
    buildDerivInteg(box);
    return true;
  }
  return false;
}
