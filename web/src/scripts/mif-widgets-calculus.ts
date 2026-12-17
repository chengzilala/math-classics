// 微积分（calculus）章节的原页交互小部件（原生 DOM / Canvas 重写，支持鼠标与触屏）
// 对应原页脚本：
//   calculus/images/limit-runner.js（v0.761）→ limit-runner
//   calculus/images/continuity-examples.js（v1.05）→ continuity-examples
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

/* ---------------- 极限小路跑步人（原页 limit-runner.js v0.761） ---------------- */
function buildLimitRunner(box: Box): void {
  const W = 330;
  const H = 200;
  const inner = el('div', 'position:relative;border-radius:20px;background:#eeeeff;overflow:hidden;');
  const can = el(
    'canvas',
    `position:absolute;left:0;top:0;width:${W}px;height:${H}px;border:none;`,
  ) as HTMLCanvasElement;
  can.width = W * 2;
  can.height = H * 2;
  const g = can.getContext('2d')!;
  g.setTransform(2, 0, 0, 2, 0, 0);
  inner.appendChild(can);

  const notice = el(
    'div',
    'font:bold 60px Arial,sans-serif;color:rgba(0,0,255,.9);position:absolute;left:180px;top:100px;text-align:center;transition:all linear 2s;z-index:100;',
    '\u00a0',
  );
  inner.appendChild(notice);

  const runner = el(
    'img',
    'position:absolute;vertical-align:middle;width:50px;height:65px;',
  ) as HTMLImageElement;
  runner.src = '/images/runner/run0.gif';
  runner.alt = '';
  inner.appendChild(runner);

  inner.appendChild(
    el(
      'div',
      'font:10px Arial,sans-serif;color:#6600cc;position:absolute;right:5px;bottom:3px;',
      '© 2020 MathsIsFun.com  v0.761',
    ),
  );
  fitScaled(box, inner, W, H);

  const sttX = -10;
  const sttY = 180;
  const endX = 350;
  const endY = 60;
  const midX = (sttX + endX) / 2;
  const midY = (sttY + endY) / 2;
  const imgWd = 40;
  const imgHt = 65;
  const perFrame = 0.008;

  let frame = 0;
  let runNo = 0;
  let runWait = 0;
  let currX = 0;
  let currY = 0;
  let wantX = 0;
  let wantY = 0;
  let incX = 0;
  let incY = 0;

  const place = (): void => {
    runner.style.left = `${currX}px`;
    runner.style.top = `${currY}px`;
  };

  const fuzzyCircle = (x: number, y: number, rad: number): void => {
    const grd = g.createRadialGradient(x, y, 0, x, y, rad);
    grd.addColorStop(0, 'rgba(255,255,0,0)');
    grd.addColorStop(0.5, 'rgba(255,255,0,.5)');
    grd.addColorStop(1, 'rgba(255,255,0,0)');
    g.fillStyle = grd;
    g.beginPath();
    g.arc(x, y, rad, 0, 2 * Math.PI);
    g.fill();
  };

  const step = (): void => {
    frame = (frame + 1) % 600;

    if (frame === 2) {
      runNo = 0;
      notice.textContent = '\u00a0';
      runner.style.transform = 'scaleX(1)';
      currX = sttX - imgWd;
      currY = sttY - imgHt;
      place();
      wantX = midX - imgWd;
      wantY = midY - imgHt;
      incX = (wantX - currX) * perFrame;
      incY = (wantY - currY) * perFrame;
      g.clearRect(0, 0, W, H);
      g.beginPath();
      g.strokeStyle = 'black';
      g.moveTo(sttX, sttY);
      g.lineTo(midX - 2, midY + 0.5);
      g.stroke();
      fuzzyCircle(midX, midY, 30);
    }

    if (frame === 160) notice.textContent = '?';

    if (frame === 300) {
      runNo = 2;
      notice.textContent = '\u00a0';
      runner.style.transform = 'scaleX(-1)';
      currX = endX - imgWd;
      currY = endY - imgHt;
      place();
      wantX = midX - imgWd * 0.2;
      wantY = midY - imgHt;
      incX = (wantX - currX) * perFrame;
      incY = (wantY - currY) * perFrame;
      g.beginPath();
      g.strokeStyle = 'black';
      g.moveTo(endX, endY);
      g.lineTo(midX, midY);
      g.stroke();
    }

    if (frame === 460) notice.textContent = '\u2714';

    let moving = false;
    if (Math.abs(currX - wantX) > 1) {
      currX += incX;
      moving = true;
    }
    if (Math.abs(currY - wantY) > 1) {
      currY += incY;
      moving = true;
    }

    if (moving) {
      runWait = (runWait + 1) % 5;
      if (runWait === 0) {
        runNo = (runNo + 1) % 12;
        runner.src = `/images/runner/run${runNo}.gif`;
      }
    }
    place();

    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------------- 连续函数示例绘图器（原页 continuity-examples.js v1.05） ---------------- */
type Cx = {
  left: number; top: number; width: number; height: number;
  xStt: number; yStt: number; xEnd: number; yEnd: number;
  xScale: number; yScale: number; uniScaleQ: boolean;
};

function mkCoords(left: number, top: number, width: number, height: number, xStt: number, yStt: number, xEnd: number, yEnd: number, uniScaleQ: boolean): Cx {
  const c: Cx = { left, top, width, height, xStt, yStt, xEnd, yEnd, xScale: 0, yScale: 0, uniScaleQ };
  calcScaleCoords(c);
  return c;
}

function calcScaleCoords(c: Cx): void {
  if (c.xStt > c.xEnd) { const t = c.xStt; c.xStt = c.xEnd; c.xEnd = t; }
  if (c.yStt > c.yEnd) { const t = c.yStt; c.yStt = c.yEnd; c.yEnd = t; }
  let xSpan = c.xEnd - c.xStt;
  if (xSpan <= 0) xSpan = 1e-9;
  c.xScale = xSpan / c.width;
  let ySpan = c.yEnd - c.yStt;
  if (ySpan <= 0) ySpan = 1e-9;
  c.yScale = ySpan / c.height;
  if (c.uniScaleQ) {
    const newScale = Math.max(c.xScale, c.yScale);
    c.xScale = newScale;
    xSpan = c.xScale * c.width;
    const xMid = (c.xStt + c.xEnd) / 2;
    c.xStt = xMid - xSpan / 2;
    c.xEnd = xMid + xSpan / 2;
    c.yScale = newScale;
    ySpan = c.yScale * c.height;
    const yMid = (c.yStt + c.yEnd) / 2;
    c.yStt = yMid - ySpan / 2;
    c.yEnd = yMid + ySpan / 2;
  }
}

function scaleCoords(c: Cx, factor: number): void {
  const xMid = (c.xStt + c.xEnd) / 2;
  c.xStt = xMid - (xMid - c.xStt) * factor;
  c.xEnd = xMid + (c.xEnd - xMid) * factor;
  const yMid = (c.yStt + c.yEnd) / 2;
  c.yStt = yMid - (yMid - c.yStt) * factor;
  c.yEnd = yMid + (c.yEnd - yMid) * factor;
  calcScaleCoords(c);
}

function dragCoords(c: Cx, xPix: number, yPix: number): void {
  c.xStt += xPix * c.xScale;
  c.xEnd += xPix * c.xScale;
  c.yStt += yPix * c.yScale;
  c.yEnd += yPix * c.yScale;
  calcScaleCoords(c);
}

function newCenterCoords(c: Cx, x: number, y: number): void {
  const xMid = c.xStt + x * c.xScale;
  const xhalf = (c.xEnd - c.xStt) / 2;
  c.xStt = xMid - xhalf;
  c.xEnd = xMid + xhalf;
  const yMid = c.yEnd - y * c.yScale;
  const yhalf = (c.yEnd - c.yStt) / 2;
  c.yStt = yMid - yhalf;
  c.yEnd = yMid + yhalf;
  calcScaleCoords(c);
}

const coordsToXPix = (c: Cx, val: number): number => c.left + (val - c.xStt) / c.xScale;
const coordsToYPix = (c: Cx, val: number): number => c.top + (c.yEnd - val) / c.yScale;

function coordsTickInterval(span: number, majorQ: boolean): number {
  const pow10 = Math.pow(10, Math.floor(Math.log(span) * Math.LOG10E));
  const mantissa = span / pow10;
  if (mantissa >= 5) return majorQ ? 5 * pow10 : 2 * pow10;
  if (mantissa >= 2) return majorQ ? 2 * pow10 : 1 * pow10;
  if (mantissa >= 1) return majorQ ? 1 * pow10 : 0.2 * pow10;
  return majorQ ? 1 * pow10 : 0.2 * pow10;
}

function coordsGetTicks(stt: number, span: number): Array<[number, number]> {
  const ticks: Array<[number, number]> = [];
  let inter = coordsTickInterval(span / 5, false);
  const tickStt = Math.ceil(stt / inter) * inter;
  let i = 0;
  let tick: number;
  do {
    tick = Number((i * inter).toPrecision(5));
    ticks.push([tickStt + tick, 1]);
    i++;
  } while (tick < span);
  inter = coordsTickInterval(span / 4, true);
  for (i = 0; i < ticks.length; i++) {
    const t = ticks[i][0];
    if (Math.abs(Math.round(t / inter) - t / inter) < 0.001) ticks[i][1] = 0;
  }
  return ticks;
}

function fmtTick(num: number): string {
  if (num === Infinity || num === -Infinity) return 'undefined';
  let s = num.toPrecision(14);
  s = s.replace(/0+$/, '');
  if (s.charAt(s.length - 1) === '.') s = s.substr(0, s.length - 1);
  if (Math.abs(Number(s)) < 1e-15) return '0';
  return s;
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x0: number, y0: number, totLen: number, shaftHt: number,
  headLen: number, headHt: number, angle: number, sweep: number,
): void {
  const pts = [
    [0, 0], [-headLen, -headHt / 2], [-headLen + sweep, -shaftHt / 2],
    [-totLen, -shaftHt / 2], [-totLen, shaftHt / 2], [-headLen + sweep, shaftHt / 2],
    [-headLen, headHt / 2], [0, 0],
  ];
  const cosa = Math.cos(-angle);
  const sina = Math.sin(-angle);
  for (let i = 0; i < pts.length; i++) {
    const xPos = pts[i][0] * cosa + pts[i][1] * sina;
    const yPos = pts[i][0] * sina - pts[i][1] * cosa;
    if (i === 0) ctx.moveTo(x0 + xPos, y0 + yPos);
    else ctx.lineTo(x0 + xPos, y0 + yPos);
  }
}

function buildContinuityExamples(box: Box): void {
  const W = 570;
  const H = 510;
  const graphLt = 0;
  const graphTp = 0;
  const graphWd = 550;
  const graphHt = 340;
  const ratio = 3;
  const clrs = ['darkblue', 'orange'];

  const examples: Array<{ label: string; display: string; info: string; gaps: number[]; f: (x: number) => number }> = [
    { label: 'sin(x)', display: 'sin(x)', info: 'Continuous', gaps: [], f: (x) => Math.sin(x) },
    { label: 'x<sup>2</sup>', display: 'x^2', info: 'Continuous', gaps: [], f: (x) => x * x },
    { label: '1/(x-1)', display: '1/(x-1)', info: 'Not continuous: vertical asymptote at x=1', gaps: [1], f: (x) => 1 / (x - 1) },
    { label: '(x<sup>2</sup>-1)/(x-1)', display: '(x^2-1)/(x-1)', info: 'Not continuous: hole at x=1', gaps: [1], f: (x) => (x * x - 1) / (x - 1) },
    { label: 'sign(x-1.5)', display: 'sign(x-1.5)', info: 'Not continuous: jump at x=1.5', gaps: [1.5], f: (x) => (x - 1.5 < 0 ? -1 : 1) },
  ];

  const inner = el('div', `position:relative;border-radius:10px;background-color:#ddeeff;`);

  const btnBar = el('div', 'text-align:center;');
  examples.forEach((ex, i) => {
    const b = el('button', 'font:16px Arial;height:30px;vertical-align:middle;');
    b.innerHTML = ex.label;
    b.addEventListener('click', () => { selectExample(i); });
    btnBar.appendChild(b);
  });
  inner.appendChild(btnBar);

  const f1 = el(
    'div',
    'position:absolute;left:80px;top:40px;color:darkblue;background-color:#eeffee;text-align:center;font:bold 20px Arial;width:420px;border-radius:10px;z-index:2;',
    examples[0].display,
  );
  inner.appendChild(f1);

  const info = el(
    'div',
    'position:absolute;left:90px;top:68px;color:orangered;text-align:center;font:bold 18px Arial;width:420px;border-radius:10px;z-index:2;',
  );
  inner.appendChild(info);

  inner.appendChild(el('div', 'position:absolute;left:135px;top:98px;color:black;font:13px Arial;z-index:2;', 'Zoom:'));

  const r1 = el(
    'input',
    'z-index:2;position:absolute;top:96px;left:170px;width:200px;height:17px;border:none;',
  ) as HTMLInputElement;
  r1.type = 'range';
  r1.min = '0';
  r1.max = '1';
  r1.step = '.01';
  r1.value = '0.5';
  inner.appendChild(r1);

  const resetBtn = el('button', 'font:12px Arial;position:absolute;left:380px;top:96px;', 'Reset');
  inner.appendChild(resetBtn);

  const can = el(
    'canvas',
    'position:absolute;left:5px;top:52px;z-index:1;margin-top:70px;margin-left:5px;background-color:#ffffff;border:1px solid black;',
  ) as HTMLCanvasElement;
  can.width = graphWd * ratio;
  can.height = graphHt * ratio;
  can.style.width = `${graphWd}px`;
  can.style.height = `${graphHt}px`;
  inner.appendChild(can);

  inner.appendChild(
    el(
      'div',
      'font:bold 10px Arial;color:#6600cc;position:absolute;left:5px;bottom:3px;',
      '\u00a9 2015 MathsIsFun.com  v1.05',
    ),
  );
  fitScaled(box, inner, W, H);

  const g = can.getContext('2d')!;
  g.setTransform(ratio, 0, 0, ratio, 0, 0);
  g.translate(0.5, 0.5);

  let coords = mkCoords(graphLt, graphTp, graphWd, graphHt, -5, -3, 5, 3, true);
  let gaps: number[] = [];
  let currentF: (x: number) => number = examples[0].f;
  let currZoom = 1;

  const drawLinesX = (): void => {
    const xAxisPos = coordsToYPix(coords, 0);
    const yAxisPos = coordsToXPix(coords, 0);
    g.lineWidth = 1;
    const ticks = coordsGetTicks(coords.xStt, coords.xEnd - coords.xStt);
    for (let i = 0; i < ticks.length; i++) {
      const xVal = ticks[i][0];
      const tickLevel = ticks[i][1];
      g.strokeStyle = tickLevel === 0 ? 'rgba(0,0,256,0.3)' : 'rgba(0,0,256,0.1)';
      const xPix = coordsToXPix(coords, xVal);
      g.beginPath();
      g.moveTo(xPix, coordsToYPix(coords, coords.yStt));
      g.lineTo(xPix, coordsToYPix(coords, coords.yEnd));
      g.stroke();
      if (tickLevel === 0) {
        g.fillStyle = '#0000ff';
        g.font = 'bold 12px Verdana';
        g.textAlign = 'center';
        g.fillText(fmtTick(xVal), xPix, xAxisPos + 15);
      }
    }
    if (yAxisPos >= 0 && yAxisPos < coords.width) {
      g.lineWidth = 1.5;
      g.strokeStyle = 'red';
      g.beginPath();
      g.moveTo(yAxisPos, coordsToYPix(coords, coords.yStt));
      g.lineTo(yAxisPos, coordsToYPix(coords, coords.yEnd));
      g.stroke();
      g.beginPath();
      g.fillStyle = g.strokeStyle;
      drawArrow(g, yAxisPos, coordsToYPix(coords, coords.yEnd), 15, 2, 20, 10, Math.PI / 2, 10);
      g.stroke();
      g.fill();
    }
  };

  const drawLinesY = (): void => {
    const xAxisPos = coordsToYPix(coords, 0);
    const yAxisPos = coordsToXPix(coords, 0);
    g.lineWidth = 1;
    const ticks = coordsGetTicks(coords.yStt, coords.yEnd - coords.yStt);
    for (let i = 0; i < ticks.length; i++) {
      const yVal = ticks[i][0];
      const tickLevel = ticks[i][1];
      g.strokeStyle = tickLevel === 0 ? 'rgba(0,0,256,0.3)' : 'rgba(0,0,256,0.1)';
      const yPix = coordsToYPix(coords, yVal);
      g.beginPath();
      g.moveTo(coordsToXPix(coords, coords.xStt), yPix);
      g.lineTo(coordsToXPix(coords, coords.xEnd), yPix);
      g.stroke();
      if (tickLevel === 0) {
        g.fillStyle = '#ff0000';
        g.font = 'bold 12px Verdana';
        g.textAlign = 'right';
        g.fillText(fmtTick(yVal), yAxisPos - 5, yPix + 5);
      }
    }
    if (xAxisPos >= 0 && xAxisPos < coords.height) {
      g.lineWidth = 2;
      g.strokeStyle = '#8888ff';
      g.beginPath();
      g.moveTo(coordsToXPix(coords, coords.xStt), xAxisPos);
      g.lineTo(coordsToXPix(coords, coords.xEnd), xAxisPos);
      g.stroke();
      g.beginPath();
      g.fillStyle = g.strokeStyle;
      drawArrow(g, coordsToXPix(coords, coords.xEnd), xAxisPos, 15, 2, 20, 10, 0, 10);
      g.stroke();
      g.fill();
    }
  };

  const drawPlot = (): void => {
    const gapsQ = gaps.length > 0;
    let breakQ = true;
    let prevxPix = -1;
    let prevyPix = -1;
    let yState = 9;
    const ptNumMax = coords.width;
    const line: Array<number | [number, number]> = [];
    let prevxVal = -Infinity;
    for (let ptNum = 0; ptNum <= ptNumMax; ptNum++) {
      const xPix = ptNum;
      const xVal = coords.xStt + xPix * coords.xScale;
      let yVal = currentF(xVal);
      const prevbreakQ = breakQ;
      breakQ = false;
      const prevyState = yState;
      yState = 0;
      if (yVal < coords.yStt) yState = -1;
      if (yVal > coords.yEnd) yState = 1;
      if (yVal === -Infinity) {
        yState = -1;
        yVal = coords.yStt - coords.yScale * 10;
      }
      if (yVal === Infinity) {
        yState = 1;
        yVal = coords.yEnd + coords.yScale * 10;
      }
      breakQ = prevyState * yState !== 0;
      if (isNaN(yVal)) {
        yState = 9;
        breakQ = true;
      }
      if (gapsQ) {
        for (let gapn = 0; gapn < gaps.length; gapn++) {
          if (prevxVal <= gaps[gapn] && xVal >= gaps[gapn]) {
            yState = 9;
            breakQ = true;
          }
        }
      }
      yVal = Math.min(Math.max(coords.yStt - coords.yScale * 10, yVal), coords.yEnd + coords.yScale * 10);
      const yPix = (coords.yEnd - yVal) / coords.yScale;
      if (breakQ) {
        if (prevbreakQ) {
          // do nothing
        } else if (yState < 9) {
          line.push([xPix, yPix]);
        }
      } else if (prevbreakQ) {
        if (prevyState < 9) {
          line.push(0);
          line.push([prevxPix, prevyPix]);
          line.push([xPix, yPix]);
        } else {
          line.push(0);
          line.push([xPix, yPix]);
        }
      } else {
        line.push([xPix, yPix]);
      }
      prevxVal = xVal;
      prevxPix = xPix;
      prevyPix = yPix;
    }
    let sttQ = true;
    g.beginPath();
    for (let i = 0, len = line.length; i < len; i++) {
      const pt = line[i];
      if (pt === 0) {
        g.stroke();
        sttQ = true;
      } else {
        const p = pt as [number, number];
        if (sttQ) {
          g.beginPath();
          g.moveTo(p[0], p[1]);
          sttQ = false;
        } else {
          g.lineTo(p[0], p[1]);
        }
      }
    }
    g.stroke();
  };

  const doGraph = (): void => {
    g.clearRect(0, 0, can.width, can.height);
    drawLinesX();
    drawLinesY();
    g.strokeStyle = clrs[0];
    g.lineWidth = 1.5;
    drawPlot();
    g.fillStyle = '#000000';
    g.strokeStyle = '#000000';
    g.font = 'bold 14px Verdana';
    g.textAlign = 'center';
  };

  const selectExample = (n: number): void => {
    const ex = examples[n];
    f1.innerHTML = ex.display;
    info.innerHTML = ex.info;
    gaps = ex.gaps;
    currentF = ex.f;
    doGraph();
  };

  const onZoomChg = (n: number, v: number): void => {
    const scaleBy = (v * 2 + 0.01) / currZoom;
    scaleCoords(coords, scaleBy);
    currZoom *= scaleBy;
    if (n === 1) {
      currZoom = 1;
      r1.value = '0.5';
    }
    doGraph();
  };

  r1.addEventListener('input', () => onZoomChg(0, Number(r1.value)));
  r1.addEventListener('change', () => onZoomChg(1, Number(r1.value)));
  resetBtn.addEventListener('click', () => {
    coords = mkCoords(graphLt, graphTp, graphWd, graphHt, -5, -3, 5, 3, true);
    doGraph();
  });

  let dragging = false;
  let downX = 0;
  let downY = 0;
  let prevX = 0;
  let prevY = 0;

  const toCx = (clientX: number, clientY: number): [number, number] => {
    const bRect = can.getBoundingClientRect();
    const mouseX = (clientX - bRect.left) * (can.width / ratio / bRect.width);
    const mouseY = (clientY - bRect.top) * (can.height / ratio / bRect.height);
    return [mouseX, mouseY];
  };

  const onDown = (clientX: number, clientY: number): void => {
    const [mouseX, mouseY] = toCx(clientX, clientY);
    downX = mouseX;
    downY = mouseY;
    prevX = mouseX;
    prevY = mouseY;
    dragging = true;
  };

  const onMove = (clientX: number, clientY: number): void => {
    const [mouseX, mouseY] = toCx(clientX, clientY);
    if (dragging) {
      const moveX = prevX - mouseX;
      const moveY = mouseY - prevY;
      if (Math.abs(moveX) > 1 || Math.abs(moveY) > 1) {
        dragCoords(coords, moveX, moveY);
        doGraph();
        prevX = mouseX;
        prevY = mouseY;
      }
    }
  };

  const onUp = (clientX: number, clientY: number): void => {
    const [mouseX, mouseY] = toCx(clientX, clientY);
    if (Math.abs(mouseX - downX) < 2 && Math.abs(mouseY - downY) < 2) {
      newCenterCoords(coords, mouseX, mouseY);
      doGraph();
    }
    dragging = false;
  };

  can.addEventListener('mousedown', (evt) => {
    evt.preventDefault();
    onDown(evt.clientX, evt.clientY);
  });
  window.addEventListener('mousemove', (evt) => onMove(evt.clientX, evt.clientY));
  window.addEventListener('mouseup', (evt) => onUp(evt.clientX, evt.clientY));

  can.addEventListener('touchstart', (evt) => {
    const touch = evt.targetTouches[0];
    if (!touch) return;
    onDown(touch.clientX, touch.clientY);
  }, { passive: true });
  window.addEventListener('touchmove', (evt) => {
    const touch = evt.targetTouches[0];
    if (!touch) return;
    onMove(touch.clientX, touch.clientY);
    evt.preventDefault();
  }, { passive: false });
  window.addEventListener('touchend', () => { dragging = false; });

  selectExample(0);
}

export function initCalculusWidget(box: Box, kind: string): boolean {
  if (kind === 'limit-runner') {
    buildLimitRunner(box);
    return true;
  }
  if (kind === 'continuity-examples') {
    buildContinuityExamples(box);
    return true;
  }
  return false;
}
