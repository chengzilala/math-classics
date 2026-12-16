// 代数 · 指数与根式章 的原页交互小部件：
// graph-exponent（照原页 algebra/images/graph-exponent.js v0.82 用原生 DOM + Canvas 重写，支持鼠标与触屏）。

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

/* ---------------- 分数指数图象（原页 algebra/images/graph-exponent.js v0.82） ---------------- */
function buildGraphExponent(box: Box): void {
  const W = 610;
  const H = 365;
  const inner = el(
    'div',
    'background:#fff;border:1px solid #0000ff;border-radius:6px;overflow:hidden;color:#222;',
  );

  const title = el(
    'div',
    'position:absolute;left:8px;top:12px;width:254px;text-align:center;font:1.5rem Arial,sans-serif;',
  );
  title.innerHTML = 'Graph of y = x<sup>(m/n)</sup>';

  const val1 = el(
    'div',
    'position:absolute;top:56px;left:20px;font:1rem Arial,sans-serif;white-space:nowrap;',
    'm = 1',
  );
  const r1 = el(
    'input',
    'position:absolute;top:90px;left:10px;width:200px;height:17px;border:none;margin:0;padding:0;',
  ) as HTMLInputElement;
  r1.type = 'range';
  r1.min = '-4';
  r1.max = '4';
  r1.step = '.1';
  r1.value = '1';
  r1.setAttribute('aria-label', 'm');

  const val2 = el(
    'div',
    'position:absolute;top:122px;left:20px;font:1rem Arial,sans-serif;white-space:nowrap;',
    'n = 2',
  );
  const r2 = el(
    'input',
    'position:absolute;top:156px;left:10px;width:200px;height:17px;border:none;margin:0;padding:0;',
  ) as HTMLInputElement;
  r2.type = 'range';
  r2.min = '-4';
  r2.max = '4';
  r2.step = '.1';
  r2.value = '2';
  r2.setAttribute('aria-label', 'n');

  const copy = el(
    'div',
    'position:absolute;left:264px;top:2px;font:0.7rem Arial,sans-serif;color:#6600cc;',
    '© 2021 MathsIsFun.com v0.82',
  );

  const can = el(
    'canvas',
    'position:absolute;left:265px;top:15px;width:340px;height:340px;',
  ) as HTMLCanvasElement;
  const ratio = 2;
  can.width = 340 * ratio;
  can.height = 340 * ratio;
  const g = can.getContext('2d');

  const equn = el(
    'div',
    'position:absolute;left:330px;top:40px;width:170px;text-align:left;padding-left:40px;font:1.6rem Arial,sans-serif;box-sizing:border-box;',
  );

  inner.appendChild(title);
  inner.appendChild(val1);
  inner.appendChild(r1);
  inner.appendChild(val2);
  inner.appendChild(r2);
  inner.appendChild(copy);
  inner.appendChild(can);
  inner.appendChild(equn);

  // 原页 Coords：left=20, top=10, width=300, height=300, x:0..5, y:0..5
  const graphLt = 20;
  const graphTp = 10;
  const graphWd = 300;
  const graphHt = 300;
  const graphClr = '#33f';
  const xScale = 5 / graphWd;
  const yScale = 5 / graphHt;

  const toXPix = (v: number): number => graphLt + v / xScale;
  const toYPix = (v: number): number => graphTp + (5 - v) / yScale;

  const tickInterval = (span: number, majorQ: boolean): number => {
    const pow10 = Math.pow(10, Math.floor(Math.log(span) * Math.LOG10E));
    const mantissa = span / pow10;
    if (mantissa >= 5) return (majorQ ? 5 : 2) * pow10;
    if (mantissa >= 2) return (majorQ ? 2 : 1) * pow10;
    if (mantissa >= 1) return (majorQ ? 1 : 0.2) * pow10;
    return (majorQ ? 1 : 0.2) * pow10;
  };

  const getTicks = (stt: number, span: number): Array<[number, number]> => {
    const ticks: Array<[number, number]> = [];
    let inter = tickInterval(span / 5, false);
    const tickStt = Math.ceil(stt / inter) * inter;
    let i = 0;
    let tick = 0;
    do {
      tick = i * inter;
      tick = Number(tick.toPrecision(5));
      ticks.push([tickStt + tick, 1]);
      i++;
    } while (tick < span);
    inter = tickInterval(span / 4, true);
    for (let k = 0; k < ticks.length; k++) {
      const t = ticks[k][0];
      if (Math.abs(Math.round(t / inter) - t / inter) < 0.001) ticks[k][1] = 0;
    }
    return ticks;
  };

  const drawGraph = (): void => {
    if (!g) return;
    const ticks = getTicks(0, 5);
    const xAxisPos = toYPix(0);
    const yAxisPos = toXPix(0);
    // 竖向网格线 + x 刻度值
    for (let k = 0; k < ticks.length; k++) {
      const xVal = ticks[k][0];
      const major = ticks[k][1] === 0;
      g.lineWidth = major ? 0.8 : 0.4;
      g.strokeStyle = graphClr;
      const xPix = toXPix(xVal);
      g.beginPath();
      g.moveTo(xPix, toYPix(0));
      g.lineTo(xPix, toYPix(5));
      g.stroke();
      if (major) {
        g.fillStyle = '#0000ff';
        g.font = 'bold 12px Verdana';
        g.textAlign = 'center';
        g.fillText(String(xVal), xPix, xAxisPos + 15);
      }
    }
    // 横向网格线 + y 刻度值
    for (let k = 0; k < ticks.length; k++) {
      const yVal = ticks[k][0];
      const major = ticks[k][1] === 0;
      g.lineWidth = major ? 0.8 : 0.4;
      g.strokeStyle = graphClr;
      const yPix = toYPix(yVal);
      g.beginPath();
      g.moveTo(toXPix(0), yPix);
      g.lineTo(toXPix(5), yPix);
      g.stroke();
      if (major) {
        g.fillStyle = '#ff0000';
        g.font = 'bold 12px Verdana';
        g.textAlign = 'right';
        g.fillText(String(yVal), yAxisPos - 5, yPix + 5);
      }
    }
    // 外框
    g.beginPath();
    g.lineWidth = 1;
    g.strokeStyle = '#000000';
    g.rect(graphLt, graphTp, graphWd, graphHt);
    g.stroke();
  };

  const drawExp = (exp: number): void => {
    if (!g) return;
    drawGraph();
    g.beginPath();
    g.lineWidth = 2;
    g.strokeStyle = '#0000ff';
    for (let i = 0; i < graphWd; i++) {
      const xVal = i * xScale;
      const yVal = Math.pow(xVal, exp);
      const yPos = toYPix(yVal);
      if (yPos > -200 && yPos < 500) {
        g.lineTo(graphLt + i, yPos);
      }
    }
    g.stroke();
  };

  const showVal = (): void => {
    const m = Number(Number(r1.value).toPrecision(5));
    const n = Number(Number(r2.value).toPrecision(5));
    val1.textContent = `m = ${m}`;
    val1.style.left = `${10 + ((m + 4) * 200) / 8 - 10}px`;
    val2.textContent = `n = ${n}`;
    val2.style.left = `${10 + ((n + 4) * 200) / 8 - 10}px`;

    if (g) g.clearRect(0, 0, can.width, can.height);
    drawExp(m / n);

    let exp: number | string = Number((m / n).toPrecision(6));
    if (!Number.isFinite(exp as number)) exp = '?';
    equn.innerHTML = `y = x<sup>(${m}/${n})</sup> <br>&nbsp; &nbsp;= x<sup>${exp}</sup>`;
  };

  r1.addEventListener('input', showVal);
  r1.addEventListener('change', showVal);
  r2.addEventListener('input', showVal);
  r2.addEventListener('change', showVal);

  if (g) g.setTransform(ratio, 0, 0, ratio, 0, 0);
  fitScaled(box, inner, W, H);
  showVal();
}

export function initExponentsRootsWidget(box: HTMLElement, kind: string): boolean {
  if (kind === 'exponent-graph') {
    buildGraphExponent(box);
    return true;
  }
  return false;
}
