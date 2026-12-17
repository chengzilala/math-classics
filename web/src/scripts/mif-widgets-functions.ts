// 代数 · 函数章 的原页交互小部件（原生 DOM / Canvas 重写，Pointer Events 支持鼠标与触屏）：
// - line-grapher：照原页 algebra/images/function-graph.js v1.196（参数 fn0=mx+b、xmin/xmax/ymin/ymax、varm/varb）
// - line-slope：照原页 geometry/images/geom-line-equn.js v0.9（mode=slope）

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

function mkBtn(text: string, style: string, onClick: () => void): HTMLButtonElement {
  const b = el('button', style, text);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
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

/* ---------------- 坐标轴公共工具（照原页两段 JS 里的 Coords / Graph） ---------------- */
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

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));
const round1 = (v: number): number => Math.round(v * 10) / 10;
const round2 = (v: number): number => Math.round(v * 100) / 100;

/* ---------------- 函数图象（原页 algebra/images/function-graph.js v1.196） ---------------- */
type CompiledFn = ((x: number, m: number, b: number) => number) | null;

/** alias：把自定义字母（如 P、r）映射到内部参数位 m、b */
function compileFn(src: string, alias?: Record<string, string>): CompiledFn {
  let s = src.trim();
  if (!s) return null;
  if (alias) {
    for (const k of Object.keys(alias)) {
      s = s.replace(new RegExp(`\\b${k}\\b`, 'g'), alias[k]);
    }
  }
  s = s.replace(/[−–—]/g, '-').replace(/[×·]/g, '*').replace(/\^/g, '**');
  s = s.replace(/([0-9.])([a-zA-Z(])/g, '$1*$2');
  s = s.replace(/\)([0-9a-zA-Z(])/g, ')*$1');
  s = s.replace(/([mbx])(?=[mbx])/g, '$1*');
  try {
    const f = new Function(
      'x',
      'm',
      'b',
      `const pi = Math.PI; with (Math) { return (${s}); }`,
    ) as (x: number, m: number, b: number) => number;
    const sample = f(0, 1, 1);
    if (typeof sample !== 'number') return null;
    return f;
  } catch {
    return null;
  }
}

type GrapherVar = { ch: string; key: 'm' | 'b'; val: number; min: number; max: number };
type GrapherOpts = {
  fns: string[];
  plane: { xStt: number; xEnd: number; yStt: number; yEnd: number };
  vars: GrapherVar[];
  alias?: Record<string, string>;
};

function buildFunctionGrapher(box: Box, opts: GrapherOpts): void {
  const W = 600;
  const H = 560;
  const compileWithVars = (src: string): CompiledFn => compileFn(src, opts.alias);
  const GW = 598;
  const GH = 340;
  const fnColors = [
    'oklch(0.72 0.15 70)',
    'oklch(0.45 0.13 250)',
    'oklch(0.65 0.12 210)',
    'oklch(0.60 0.14 165)',
    'oklch(0.50 0.18 30)',
  ];

  const inner = el('div', 'background:#fff;color:#111;font:14px Arial,sans-serif;overflow:hidden;');

  // 函数输入行
  const fnsWrap = el('div', 'position:relative;padding-top:4px;min-height:36px;');
  inner.appendChild(fnsWrap);

  // Zoom 行
  const zoomRow = el('div', 'position:relative;margin-top:4px;text-align:center;white-space:nowrap;');
  zoomRow.appendChild(el('span', 'display:inline-block;vertical-align:middle;font:14px Arial;', 'Zoom: '));
  const zoom = el('input', 'z-index:2;width:200px;height:20px;vertical-align:middle;') as HTMLInputElement;
  zoom.type = 'range';
  zoom.min = '0';
  zoom.max = '1';
  zoom.step = '.01';
  zoom.value = '0.5';
  zoom.setAttribute('aria-label', 'Zoom');
  zoomRow.appendChild(zoom);
  zoomRow.appendChild(el('span', 'display:inline-block;width:6px;', ''));
  const resetBtn = mkBtn(
    'Reset',
    'font:13px Arial;padding:3px 10px;border:1px solid #8899bb;border-radius:5px;background:#eef2ff;cursor:pointer;vertical-align:middle;',
    () => zoomReset(),
  );
  zoomRow.appendChild(resetBtn);
  inner.appendChild(zoomRow);

  // 画布
  const canvasWrap = el('div', `position:relative;height:${GH}px;margin-top:2px;`);
  const can = el('canvas', 'position:absolute;left:0;top:0;z-index:1;touch-action:none;') as HTMLCanvasElement;
  can.width = GW * 2;
  can.height = GH * 2;
  can.style.width = `${GW}px`;
  can.style.height = `${GH}px`;
  canvasWrap.appendChild(can);
  inner.appendChild(canvasWrap);
  const g = can.getContext('2d')!;
  g.setTransform(2, 0, 0, 2, 0, 0);

  // 变量滑块（m、b）
  const varsWrap = el('div', '');
  inner.appendChild(varsWrap);

  // 提示与版权
  inner.appendChild(
    el('div', 'margin-top:4px;text-align:center;font:11px Arial;color:#555;', 'Caution: only accurate to the pixel level'),
  );
  inner.appendChild(
    el('div', 'position:absolute;right:5px;bottom:-3px;font:10px Arial;color:#6600cc;', '© 2026 Rod Pierce  v1.196'),
  );

  // 初始坐标（原页 query 参数 xmin/xmax/ymin/ymax）
  const initialPlane = (): Plane => {
    const p: Plane = {
      wd: GW,
      ht: GH,
      xStt: opts.plane.xStt,
      xEnd: opts.plane.xEnd,
      yStt: opts.plane.yStt,
      yEnd: opts.plane.yEnd,
      xScale: 1,
      yScale: 1,
    };
    calcScale(p);
    return p;
  };
  let initCoords = initialPlane();
  let zoomBase: Plane = { ...initCoords };
  let coords: Plane = { ...initCoords };

  type FnItem = { str: string; color: string };
  let funcs: FnItem[] = opts.fns.map((str, i) => ({ str, color: fnColors[i % fnColors.length] }));
  let compiled: CompiledFn[] = funcs.map((fn) => compileWithVars(fn.str));
  const varVals: Record<string, number> = {};
  opts.vars.forEach((v) => {
    varVals[v.key] = v.val;
  });

  const refreshCompiled = (i: number): void => {
    compiled[i] = compileWithVars(funcs[i]?.str ?? '');
  };

  const buildFnRows = (): void => {
    fnsWrap.innerHTML = '';
    funcs.forEach((fn, i) => {
      const row = el('div', 'text-align:center;margin-bottom:5px;');
      row.appendChild(el('span', `display:inline-block;color:${fn.color};font:bold 20px Arial;`, 'y = '));
      const inp = el(
        'input',
        `color:${fn.color};text-align:center;font:bold 18px Arial;width:60%;max-width:500px;box-sizing:border-box;padding:2px 4px;border:1px solid #bbb;border-radius:4px;`,
      ) as HTMLInputElement;
      inp.type = 'text';
      inp.value = fn.str;
      inp.setAttribute('aria-label', `y = `);
      inp.addEventListener('input', () => {
        funcs[i].str = inp.value;
        refreshCompiled(i);
        redraw();
      });
      inp.addEventListener('keyup', (ev) => {
        if (ev.key === 'Enter') redraw();
      });
      row.appendChild(inp);
      row.appendChild(el('span', 'display:inline-block;width:4px;', ''));
      const minus = mkBtn(
        '−',
        'font:15px Arial;margin-left:3px;padding:1px 8px;border:1px solid #9aa;border-radius:4px;background:#f2f4f8;cursor:pointer;',
        () => fnsChange('sub', i),
      );
      const plus = mkBtn(
        '+',
        'font:15px Arial;margin-left:3px;padding:1px 8px;border:1px solid #9aa;border-radius:4px;background:#f2f4f8;cursor:pointer;',
        () => fnsChange('add', i),
      );
      minus.setAttribute('aria-label', '删除这个函数');
      plus.setAttribute('aria-label', '添加函数');
      row.appendChild(minus);
      row.appendChild(plus);
      fnsWrap.appendChild(row);
    });
  };

  const fnsChange = (type: 'add' | 'sub', n: number): void => {
    if (type === 'add' && funcs.length < 5) {
      funcs.splice(n + 1, 0, { str: '', color: '' });
    } else if (type === 'sub' && funcs.length > 1) {
      funcs.splice(n, 1);
    }
    funcs.forEach((fn, i) => {
      fn.color = fnColors[i % fnColors.length];
    });
    funcs = [...funcs];
    compiled = funcs.map((fn) => compileWithVars(fn.str));
    buildFnRows();
    redraw();
  };

  // 变量滑块（照原页 Var：如 m、b，或 P、r）
  type VarItem = { ch: string; slider: HTMLInputElement; label: HTMLElement };
  const varItems: VarItem[] = [];
  const buildVarRow = (v: GrapherVar): void => {
    const key = v.key;
    const row = el(
      'div',
      'margin:6px auto;padding:3px;width:390px;max-width:96%;border-radius:9px;font:20px Arial;box-shadow:0px 0px 6px 0px #2a5db0;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:10px;',
    );
    row.appendChild(
      el('div', 'font:20px Arial;color:#2a5db0;width:50px;padding-right:10px;text-align:right;flex:none;', `${v.ch}:`),
    );
    const slider = el('input', 'z-index:2;width:200px;height:10px;border:none;flex:none;') as HTMLInputElement;
    slider.type = 'range';
    slider.min = String(v.min);
    slider.max = String(v.max);
    slider.step = '.01';
    slider.value = String(varVals[key]);
    slider.setAttribute('aria-label', v.ch);
    const label = el('div', 'width:50px;font:20px Arial;color:#2a5db0;text-align:center;flex:none;', varVals[key].toPrecision(3));
    slider.addEventListener('input', () => {
      varVals[key] = parseFloat(slider.value);
      label.textContent = varVals[key].toPrecision(3);
      redraw();
    });
    slider.addEventListener('change', () => {
      const val = parseFloat(slider.value);
      varVals[key] = val;
      // 原页 Var.reset(val, 80)：拖动结束后把滑块范围重新居中到当前值
      const spread = Math.max(Math.abs(val) * 0.8, 1.0);
      slider.min = String(val - spread);
      slider.max = String(val + spread);
      slider.step = String(spread / 100);
      slider.value = String(val);
      label.textContent = val.toPrecision(3);
      redraw();
    });
    row.appendChild(slider);
    row.appendChild(label);
    varsWrap.appendChild(row);
    varItems.push({ ch: v.ch, slider, label });
  };
  opts.vars.forEach((v) => buildVarRow(v));

  // —— 绘图与缩放逻辑在下段补齐 ——
  let redraw = (): void => {};
  const zoomReset = (): void => {
    coords = { ...initCoords };
    zoomBase = { ...initCoords };
    zoom.value = '0.5';
    redraw();
  };

  zoom.addEventListener('input', () => {
    const v = parseFloat(zoom.value);
    const factor = Math.max(v / 0.5, 0.02);
    const cx = (zoomBase.xStt + zoomBase.xEnd) / 2;
    const cy = (zoomBase.yStt + zoomBase.yEnd) / 2;
    const xs = (zoomBase.xEnd - zoomBase.xStt) / factor;
    const ys = (zoomBase.yEnd - zoomBase.yStt) / factor;
    coords = {
      ...zoomBase,
      xStt: cx - xs / 2,
      xEnd: cx + xs / 2,
      yStt: cy - ys / 2,
      yEnd: cy + ys / 2,
    };
    calcScale(coords);
    redraw();
  });
  zoom.addEventListener('change', () => {
    // 原页松手后把已缩放的范围作为新基准，滑块回到中点
    zoomBase = { ...coords };
    zoom.value = '0.5';
  });

  // 下面由第二段代码接管真正的绘图实现
  installLineGrapherDraw({
    g,
    GW,
    GH,
    funcs,
    getCompiled: () => compiled,
    varVals,
    getCoords: () => coords,
    setRedraw: (fn) => {
      redraw = fn;
    },
  });

  buildFnRows();
  fitScaled(box, inner, W, H);
  redraw();
}

/* 直线方程：y = mx + b（algebra/linear-functions 等页） */
function buildLineGrapher(box: Box): void {
  buildFunctionGrapher(box, {
    fns: ['mx+b'],
    plane: { xStt: -5.294, xEnd: 5.259, yStt: -1.447, yEnd: 4.553 },
    vars: [
      { ch: 'm', key: 'm', val: 1, min: -5, max: 5 },
      { ch: 'b', key: 'b', val: 1, min: -5, max: 5 },
    ],
  });
}

/* 单利 vs 复利（money/interest.html）：fn0=P*(1+r*x)、fn1=P*((1+r)^x)、varP=1|0|5、varr=0.1|0|1 */
function buildInterestGrapher(box: Box): void {
  buildFunctionGrapher(box, {
    fns: ['P*(1+r*x)', 'P*((1+r)^x)'],
    plane: { xStt: -1.9, xEnd: 21, yStt: -1.5, yEnd: 12 },
    vars: [
      { ch: 'P', key: 'm', val: 1, min: 0, max: 5 },
      { ch: 'r', key: 'b', val: 0.1, min: 0, max: 1 },
    ],
    alias: { P: 'm', r: 'b' },
  });
}

type GrapherCtx = {
  g: CanvasRenderingContext2D;
  GW: number;
  GH: number;
  funcs: Array<{ str: string; color: string }>;
  getCompiled: () => CompiledFn[];
  varVals: Record<string, number>;
  getCoords: () => Plane;
  setRedraw: (fn: () => void) => void;
};

/** 照原页 Graph.drawGraph / drawPlot：画网格、红 y 轴、蓝 x 轴、刻度与各函数曲线 */
function installLineGrapherDraw(ctx: GrapherCtx): void {
  const { g, GW, GH, funcs, getCompiled, varVals, getCoords, setRedraw } = ctx;
  const clr = {
    fg: 'oklch(0.28 0 0)',
    grid: 'oklch(0.30 0.15 250)',
    axisX: 'oklch(0.60 0.15 250)',
    axisY: 'oklch(0.55 0.23 25)',
  };

  const redraw = (): void => {
    const c = getCoords();
    g.clearRect(0, 0, GW, GH);

    // 外框
    g.lineWidth = 1;
    g.strokeStyle = clr.fg;
    g.beginPath();
    g.rect(0.5, 0.5, c.wd - 1, c.ht - 1);
    g.stroke();

    // 1. 坐标轴在画布上的位置
    let hzAxisY = toYPix(c, 0);
    if (hzAxisY < 0) hzAxisY = 0;
    if (hzAxisY > c.ht) hzAxisY = c.ht;
    let hzNumsY = hzAxisY + 14;
    if (hzAxisY > c.ht - 10) hzNumsY = c.ht - 3;

    let vtAxisX = toXPix(c, 0);
    if (vtAxisX < 0) vtAxisX = 0;
    if (vtAxisX > c.wd) vtAxisX = c.wd;
    let vtNumsX = vtAxisX - 5;
    let vtNumsAlign: CanvasTextAlign = 'right';
    if (vtAxisX < 30) {
      vtNumsX = vtAxisX + 4;
      vtNumsAlign = 'left';
      if (vtAxisX < 0) vtNumsX = 6;
    }

    // 2. 竖向网格线 + 红色 y 轴
    const xTicks = getTicks(c.xStt, c.xEnd - c.xStt);
    xTicks.forEach(([xVal, lvl]) => {
      g.lineWidth = lvl === 0 ? 0.3 : 0.1;
      g.strokeStyle = clr.grid;
      const xPix = toXPix(c, xVal);
      g.beginPath();
      g.moveTo(xPix, toYPix(c, c.yStt));
      g.lineTo(xPix, toYPix(c, c.yEnd));
      g.stroke();
    });
    g.lineWidth = 1.5;
    g.strokeStyle = '#ff0000';
    g.beginPath();
    g.moveTo(vtAxisX, toYPix(c, c.yStt));
    g.lineTo(vtAxisX, toYPix(c, c.yEnd));
    g.stroke();
    g.fillStyle = g.strokeStyle;
    g.beginPath();
    drawArrow(g, vtAxisX, toYPix(c, c.yEnd), 15, 2, 20, 10, Math.PI / 2, 10);
    g.fill();

    // 3. 横向网格线 + 蓝色 x 轴
    const yTicks = getTicks(c.yStt, c.yEnd - c.yStt);
    yTicks.forEach(([yVal, lvl]) => {
      g.lineWidth = lvl === 0 ? 0.3 : 0.1;
      g.strokeStyle = clr.grid;
      const yPix = toYPix(c, yVal);
      g.beginPath();
      g.moveTo(toXPix(c, c.xStt), yPix);
      g.lineTo(toXPix(c, c.xEnd), yPix);
      g.stroke();
    });
    g.lineWidth = 2;
    g.strokeStyle = '#0000ff';
    g.beginPath();
    g.moveTo(toXPix(c, c.xStt), hzAxisY);
    g.lineTo(toXPix(c, c.xEnd), hzAxisY);
    g.stroke();
    g.fillStyle = g.strokeStyle;
    g.beginPath();
    drawArrow(g, toXPix(c, c.xEnd), hzAxisY, 15, 2, 20, 10, 0, 10);
    g.fill();

    // 4. 刻度数字
    g.font = 'bold 12px Verdana';
    g.fillStyle = clr.axisX;
    g.textAlign = 'center';
    xTicks.forEach(([xVal, lvl]) => {
      if (lvl !== 0) return;
      g.fillText(xVal.toString(), toXPix(c, xVal), hzNumsY);
    });
    g.fillStyle = clr.axisY;
    g.textAlign = vtNumsAlign;
    yTicks.forEach(([yVal, lvl]) => {
      if (lvl !== 0) return;
      g.fillText(yVal.toString(), vtNumsX, toYPix(c, yVal) + 5);
    });

    // 5. 各函数曲线（逐像素采样；空值/非有限值处断开）
    const compiled = getCompiled();
    funcs.forEach((fn, i) => {
      const f = compiled[i];
      if (!f) return;
      g.strokeStyle = fn.color;
      g.lineWidth = 1.5;
      g.beginPath();
      let penDown = false;
      for (let px = 0; px <= c.wd; px++) {
        const xVal = toXVal(c, px);
        let yVal: number;
        try {
          yVal = f(xVal, varVals.m, varVals.b);
        } catch {
          penDown = false;
          continue;
        }
        if (typeof yVal !== 'number' || !Number.isFinite(yVal)) {
          penDown = false;
          continue;
        }
        const yPix = toYPix(c, yVal);
        if (yPix < -100000 || yPix > 100000) {
          penDown = false;
          continue;
        }
        if (!penDown) {
          g.moveTo(px, yPix);
          penDown = true;
        } else {
          g.lineTo(px, yPix);
        }
      }
      g.stroke();
    });
  };

  setRedraw(redraw);
}

export function initFunctionsWidget(box: HTMLElement, kind: string): boolean {
  if (kind === 'line-grapher') {
    buildLineGrapher(box);
    return true;
  }
  if (kind === 'interest-grapher') {
    buildInterestGrapher(box);
    return true;
  }
  if (kind === 'line-slope') {
    buildLineSlope(box);
    return true;
  }
  if (kind === 'waves-grapher') {
    buildFunctionGrapher(box, {
      fns: ['sin(x)+sin(2x)'],
      plane: { xStt: -10, xEnd: 10, yStt: -5, yEnd: 5 },
      vars: [],
    });
    return true;
  }
  return false;
}

/** 斜率小部件：照原页 geometry/images/geom-line-equn.js v0.9（mode=slope） */
function buildLineSlope(box: Box): void {
  const minW = 300;
  const maxW = 600;
  const wd = clamp(box.clientWidth || maxW, minW, maxW);
  const ht = 320;

  const main = el(
    'div',
    `position:relative;width:${wd}px;height:${ht}px;border:1px solid blue;box-sizing:content-box;background:#fff;`,
  );

  const can = el('canvas', 'position:absolute;left:0;top:0;z-index:10;touch-action:none;display:block;') as HTMLCanvasElement;
  can.width = wd * 2;
  can.height = ht * 2;
  can.style.width = `${wd}px`;
  can.style.height = `${ht}px`;
  main.appendChild(can);

  const descr = el(
    'div',
    `position:absolute;left:0px;top:10px;width:${wd}px;font:bold 30px Arial;text-align:center;z-index:1;pointer-events:none;`,
  );
  main.appendChild(descr);

  let coordsQ = true;
  const coordsBtn = el(
    'button',
    'z-index:2;font:13px Arial;padding:4px 10px;margin-left:4px;border:1px solid #7d8fb3;border-radius:6px;cursor:pointer;',
    'Coords',
  ) as HTMLButtonElement;
  coordsBtn.type = 'button';
  const resetBtn = el(
    'button',
    'z-index:2;font:13px Arial;padding:4px 10px;margin-left:4px;border:1px solid #7d8fb3;border-radius:6px;background:#f6f6f6;cursor:pointer;',
    'Reset',
  ) as HTMLButtonElement;
  resetBtn.type = 'button';
  coordsBtn.style.background = '#dfe8ff';
  const btns = el('div', 'position:absolute;right:3px;bottom:5px;z-index:20;');
  btns.appendChild(coordsBtn);
  btns.appendChild(resetBtn);
  main.appendChild(btns);

  main.appendChild(
    el(
      'div',
      'font:10px arial;color:#6600cc;position:absolute;left:6px;bottom:-3px;z-index:20;',
      '© 2025 Rod Pierce v0.9',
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

  type Dot = { x: number; y: number; rad: number; shadQ: boolean; inQ: boolean; xVal?: number; yVal?: number };
  let shapes: Dot[] = [];

  const makeShapes = (): void => {
    const xys: Array<[number, number]> = [
      [3, 4],
      [11, 8],
    ];
    shapes = xys.map(([xv, yv]) => ({
      x: toXPix(plane, xv),
      y: toYPix(plane, yv),
      rad: 9,
      shadQ: false,
      inQ: false,
    }));
  };

  const dotColors = {
    main: 'rgba(120,160,255,.8)',
    hi: 'rgba(50,60,200,.8)',
    mid: 'rgba(0,0,0,1)',
    txt: 'rgba(120,120,255,1)',
  };

  const drawGraph = (): void => {
    // drawLinesX
    const xAxisPos = toYPix(plane, 0);
    const yAxisPos = toXPix(plane, 0);
    g.lineWidth = 1;
    const xTicks = getTicks(plane.xStt, plane.xEnd - plane.xStt);
    for (const [xVal, lvl] of xTicks) {
      g.strokeStyle = lvl === 0 ? 'rgba(0,0,256,0.3)' : 'rgba(0,0,256,0.1)';
      const xPix = toXPix(plane, xVal);
      g.beginPath();
      g.moveTo(xPix, toYPix(plane, plane.yStt));
      g.lineTo(xPix, toYPix(plane, plane.yEnd));
      g.stroke();
      if (lvl === 0) {
        g.fillStyle = '#0000ff';
        g.font = '12px Verdana';
        g.textAlign = 'center';
        g.fillText(fmtNum(xVal), xPix, xAxisPos + 15);
      }
    }
    if (yAxisPos >= 0 && yAxisPos < plane.wd) {
      g.lineWidth = 2;
      g.strokeStyle = 'rgba(256,0,0,0.4)';
      g.beginPath();
      g.moveTo(yAxisPos, toYPix(plane, plane.yStt));
      g.lineTo(yAxisPos, toYPix(plane, plane.yEnd));
      g.stroke();
      g.beginPath();
      g.fillStyle = g.strokeStyle;
      drawArrow(g, yAxisPos, toYPix(plane, plane.yEnd), 15, 2, 20, 10, Math.PI / 2, 10);
      g.stroke();
      g.fill();
      g.font = 'bold 24px Arial';
      g.fillText('y', yAxisPos + 12, toYPix(plane, plane.yEnd) + 15);
    }

    // drawLinesY
    g.lineWidth = 1;
    const yTicks = getTicks(plane.yStt, plane.yEnd - plane.yStt);
    for (const [yVal, lvl] of yTicks) {
      g.strokeStyle = lvl === 0 ? 'rgba(0,0,256,0.3)' : 'rgba(0,0,256,0.1)';
      const yPix = toYPix(plane, yVal);
      g.beginPath();
      g.moveTo(toXPix(plane, plane.xStt), yPix);
      g.lineTo(toXPix(plane, plane.xEnd), yPix);
      g.stroke();
      if (lvl === 0) {
        g.fillStyle = '#ff0000';
        g.font = '12px Verdana';
        g.textAlign = 'right';
        g.fillText(fmtNum(yVal), yAxisPos - 5, yPix + 5);
      }
    }
    if (xAxisPos >= 0 && xAxisPos < plane.ht) {
      g.lineWidth = 2;
      g.strokeStyle = 'rgba(0,0,256,0.4)';
      g.beginPath();
      g.moveTo(toXPix(plane, plane.xStt), xAxisPos);
      g.lineTo(toXPix(plane, plane.xEnd), xAxisPos);
      g.stroke();
      g.beginPath();
      g.fillStyle = g.strokeStyle;
      drawArrow(g, toXPix(plane, plane.xEnd), xAxisPos, 15, 2, 20, 10, 0, 10);
      g.stroke();
      g.fill();
      g.font = 'bold 24px Arial';
      g.fillText('x', toXPix(plane, plane.xEnd) - 5, xAxisPos - 7);
    }
  };

  const ptDraw = (pt: Dot, lblQ: boolean, lbl: string): void => {
    if (pt.shadQ) {
      g.strokeStyle = 'hsla(60,100%,50%,0.5)';
      g.beginPath();
      g.arc(pt.x, pt.y, 11, 0, 2 * Math.PI, false);
      g.closePath();
      g.stroke();
    }
    g.fillStyle = pt.inQ ? dotColors.hi : dotColors.main;
    g.beginPath();
    g.arc(pt.x, pt.y, 10, 0, 2 * Math.PI, false);
    g.closePath();
    g.fill();
    g.fillStyle = dotColors.mid;
    g.beginPath();
    g.arc(pt.x, pt.y, 2, 0, 2 * Math.PI, false);
    g.closePath();
    g.fill();
    g.fillStyle = dotColors.txt;
    g.font = '16px Arial';
    g.textAlign = 'left';
    if (lblQ) {
      g.fillText(lbl, pt.x + 8, pt.y - 4);
    } else {
      g.font = 'bold 15px Arial';
      const txt = `(${round1(toXVal(plane, pt.x))},${round1(toYVal(plane, pt.y))})`;
      g.fillText(txt, pt.x + 14, pt.y + 3);
    }
  };

  const ptsDraw = (): void => {
    g.lineWidth = 2;

    // dx 水平蓝线、dy 竖直红线
    g.strokeStyle = 'blue';
    g.beginPath();
    g.moveTo(shapes[0].x, shapes[0].y);
    g.lineTo(shapes[1].x, shapes[0].y);
    g.stroke();
    g.strokeStyle = 'red';
    g.beginPath();
    g.moveTo(shapes[1].x, shapes[0].y);
    g.lineTo(shapes[1].x, shapes[1].y);
    g.stroke();

    // 过两点的绿色直线（从中点向两侧延长到 1500px）
    const a = shapes[0];
    const b = shapes[1];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    let s = '';
    if (len > 0.0001) {
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const hx = ((a.x - mx) * 1500) / len;
      const hy = ((a.y - my) * 1500) / len;
      g.strokeStyle = 'rgba(0, 150, 0, 0.8)';
      g.beginPath();
      g.moveTo(mx + hx, my + hy);
      g.lineTo(mx - hx, my - hy);
      g.stroke();
    }

    const pt0x = round1(toXVal(plane, a.x));
    const pt0y = round1(toYVal(plane, a.y));
    const pt1x = round1(toXVal(plane, b.x));
    const pt1y = round1(toYVal(plane, b.y));
    const dx = pt1x - pt0x;
    const dy = pt1y - pt0y;

    if (pt0x === pt1x) {
      s = pt0y === pt1y ? 'Need 2 different points' : '?';
    } else {
      const slope = dy / dx;
      s =
        'slope = ' +
        '<span class="mc-orig-intbl"><em style="color:red;">' +
        round2(dy) +
        '</em><strong style="color:blue;">' +
        round2(dx) +
        '</strong></span> = ' +
        round2(slope);
      g.fillStyle = 'blue';
      g.textAlign = 'center';
      g.fillText(round2(dx).toString(), (a.x + b.x) / 2, a.y + 20);
      g.fillStyle = 'red';
      g.textAlign = 'left';
      g.fillText(round2(dy).toString(), b.x + 5, (a.y + b.y) / 2);
    }
    descr.innerHTML = s;

    for (let i = 0; i < shapes.length; i++) {
      ptDraw(shapes[i], !coordsQ, String.fromCharCode(65 + i));
    }
  };

  const redraw = (): void => {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, can.width, can.height);
    g.setTransform(2, 0, 0, 2, 0, 0);
    drawGraph();
    ptsDraw();
  };

  const toggleCoords = (): void => {
    coordsQ = !coordsQ;
    coordsBtn.style.background = coordsQ ? '#dfe8ff' : '#f6f6f6';
    redraw();
  };
  const reset = (): void => {
    makeShapes();
    redraw();
  };
  coordsBtn.addEventListener('click', toggleCoords);
  resetBtn.addEventListener('click', reset);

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
  const hitFind = (m: { x: number; y: number }): number => {
    for (let i = 0; i < shapes.length; i++) if (hitTest(shapes[i], m)) return i;
    return -1;
  };

  const drag = { n: -1, onQ: false, holdX: 0, holdY: 0, prevX: 0, prevY: 0 };

  const doPointer = (m: { x: number; y: number }): void => {
    let hitQ = false;
    let changed = false;
    for (const shp of shapes) {
      const was = shp.inQ;
      shp.inQ = hitTest(shp, m);
      if (shp.inQ) hitQ = true;
      if (shp.inQ !== was) changed = true;
    }
    can.style.cursor = hitQ ? 'pointer' : 'default';
    if (changed) redraw();
  };

  const onDown = (ev: PointerEvent): void => {
    const m = mousePos(ev);
    drag.onQ = true;
    drag.n = hitFind(m);
    if (drag.n >= 0) {
      const pt = shapes[drag.n];
      drag.holdX = m.x - pt.x;
      drag.holdY = m.y - pt.y;
      pt.shadQ = true;
      redraw();
    }
    drag.prevX = m.x;
    drag.prevY = m.y;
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
      doPointer(m);
      return;
    }
    if (drag.n >= 0) {
      const shape = shapes[drag.n];
      shape.x = m.x - drag.holdX;
      shape.y = m.y - drag.holdY;
      redraw();
    } else {
      const moveX = drag.prevX - m.x;
      const moveY = m.y - drag.prevY;
      if (Math.abs(moveX) > 1 || Math.abs(moveY) > 1) {
        // 拖动空白处：平移坐标系
        for (const shp of shapes) {
          shp.xVal = toXVal(plane, shp.x);
          shp.yVal = toYVal(plane, shp.y);
        }
        plane.xStt += moveX * plane.xScale;
        plane.xEnd += moveX * plane.xScale;
        plane.yStt += moveY * plane.yScale;
        plane.yEnd += moveY * plane.yScale;
        calcScale(plane);
        for (const shp of shapes) {
          shp.x = toXPix(plane, shp.xVal!);
          shp.y = toYPix(plane, shp.yVal!);
        }
        redraw();
      }
      drag.prevX = m.x;
      drag.prevY = m.y;
      can.style.cursor = hitFind(m) >= 0 ? 'pointer' : 'default';
    }
    ev.preventDefault();
  };

  const onUp = (ev: PointerEvent): void => {
    if (drag.onQ && drag.n >= 0) shapes[drag.n].shadQ = false;
    drag.onQ = false;
    drag.n = -1;
    can.style.cursor = 'default';
    redraw();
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

  makeShapes();
  fitScaled(box, main, wd + 2, ht + 2);
  redraw();
}
