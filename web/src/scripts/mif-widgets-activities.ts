// 数学活动章节的原页交互小部件（原生 DOM 重写，支持鼠标与触屏）
// 对应原页：
//   games/magic-square-game.html（内嵌 Flash 游戏 images/magic-square.swf，用 Ruffle 播放）→ magic-square
type Box = HTMLElement;

const RUFFLE_SRC = 'https://unpkg.com/@ruffle-rs/ruffle@0.8.0/ruffle.js';
const MAGIC_SQUARE_SWF = '/images/activities/magic-square.swf';

function loadRuffle(onLoad: () => void, onError: () => void): void {
  const w = window as unknown as { RufflePlayer?: { newest?: () => unknown } };
  if (w.RufflePlayer && typeof w.RufflePlayer.newest === 'function') {
    onLoad();
    return;
  }
  const s = document.createElement('script');
  s.src = RUFFLE_SRC;
  s.async = true;
  s.onload = onLoad;
  s.onerror = onError;
  document.head.appendChild(s);
}

function buildMagicSquare(box: Box): void {
  const outer = document.createElement('div');
  outer.className = 'mc-orig-center';
  outer.style.cssText = 'padding: 10px 18px 4px 4px;';
  const container = document.createElement('div');
  container.id = 'mc-magic-square-container';
  container.style.cssText = 'width:520px; max-width:100%; height:390px; margin:auto; overflow:auto;';
  outer.appendChild(container);
  box.appendChild(outer);

  loadRuffle(
    () => {
      const w = window as unknown as {
        RufflePlayer?: {
          config?: unknown;
          newest: () => { createPlayer: () => HTMLElement & { load: (url: string) => void } };
        };
      };
      if (!w.RufflePlayer) return;
      w.RufflePlayer.config = { warnOnUnsupportedContent: false, scale: 'exactfit' };
      const ruffle = w.RufflePlayer.newest();
      const player = ruffle.createPlayer();
      player.style.width = '520px';
      player.style.height = '390px';
      container.appendChild(player);
      player.load(MAGIC_SQUARE_SWF);
    },
    () => {
      container.innerHTML =
        '<p class="mc-orig-center" style="padding-top:160px;">游戏加载失败：<a href="https://www.mathsisfun.com/games/magic-square-game.html" target="_blank" rel="noopener">在原站打开</a></p>';
    },
  );
}

// ---------- 「击中坐标」（原页 data/click-coordinate.html → data/images/click-coord.js）----------
// 原页是一个 canvas 小游戏：按提示点击坐标点，离目标越近得分越高。

interface CCoords {
  width: number;
  height: number;
  xStt: number;
  yStt: number;
  xEnd: number;
  yEnd: number;
  xScale: number;
  yScale: number;
}

function makeCoords(width: number, height: number, xStt: number, yStt: number, xEnd: number, yEnd: number): CCoords {
  // 与原页 Coords.calcScale 一致：x / y 等比例缩放并居中
  let xs = xStt;
  let xe = xEnd;
  let ys = yStt;
  let ye = yEnd;
  if (xs > xe) [xs, xe] = [xe, xs];
  if (ys > ye) [ys, ye] = [ye, ys];
  let xSpan = xe - xs;
  if (xSpan <= 0) xSpan = 1e-9;
  let ySpan = ye - ys;
  if (ySpan <= 0) ySpan = 1e-9;
  const scale = Math.max(xSpan / width, ySpan / height);
  const xs2 = xs + xSpan / 2 - (scale * width) / 2;
  const xe2 = xs + xSpan / 2 + (scale * width) / 2;
  const ys2 = ys + ySpan / 2 - (scale * height) / 2;
  const ye2 = ys + ySpan / 2 + (scale * height) / 2;
  return { width, height, xStt: xs2, yStt: ys2, xEnd: xe2, yEnd: ye2, xScale: scale, yScale: scale };
}

function tickInterval(span: number, majorQ: boolean): number {
  const pow10 = Math.pow(10, Math.floor(Math.log(span) * Math.LOG10E));
  const mantissa = span / pow10;
  if (mantissa >= 5) return majorQ ? 5 * pow10 : 1 * pow10;
  if (mantissa >= 3) return majorQ ? 2 * pow10 : 0.2 * pow10;
  if (mantissa >= 1.4) return majorQ ? 0.5 * pow10 : 0.2 * pow10;
  if (mantissa >= 0.8) return majorQ ? 0.5 * pow10 : 0.1 * pow10;
  return majorQ ? 0.2 * pow10 : 0.1 * pow10;
}

function getTicks(stt: number, span: number, ratio: number): [number, number][] {
  const ticks: [number, number][] = [];
  let inter = tickInterval(span / ratio, false);
  const tickStt = Math.ceil(stt / inter) * inter;
  let i = 0;
  let tick = tickStt;
  do {
    tick = Number((tickStt + i * inter).toPrecision(8));
    ticks.push([tick, 1]);
    i++;
  } while (tick < stt + span);
  inter = tickInterval(span / ratio, true);
  for (let j = 0; j < ticks.length; j++) {
    const t = ticks[j][0];
    if (Math.abs(Math.round(t / inter) - t / inter) < 0.001) ticks[j][1] = 0;
  }
  return ticks;
}

function drawArrowPath(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  totLen: number,
  shaftHt: number,
  headLen: number,
  headHt: number,
  angle: number,
  sweep: number,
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
  const cosa = Math.cos(-angle);
  const sina = Math.sin(-angle);
  for (let i = 0; i < pts.length; i++) {
    const px = pts[i][0];
    const py = pts[i][1];
    const xPos = px * cosa + py * sina;
    const yPos = px * sina - py * cosa;
    if (i === 0) ctx.moveTo(x0 + xPos, y0 + yPos);
    else ctx.lineTo(x0 + xPos, y0 + yPos);
  }
}

function drawTargetRings(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'red';
  for (const r of [2, 8, 14]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.stroke();
  }
}

function drawCoordinateGraph(ctx: CanvasRenderingContext2D, c: CCoords, graphWd: number, graphHt: number): void {
  const toXPix = (v: number) => (v - c.xStt) / c.xScale;
  const toYPix = (v: number) => (c.yEnd - v) / c.yScale;

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.restore();

  let hzAxisY = toYPix(0);
  if (hzAxisY < 0) hzAxisY = 0;
  if (hzAxisY > c.height) hzAxisY = c.height;
  const hzNumsY = hzAxisY > c.height - 10 ? c.height - 3 : hzAxisY + 14;
  let vtAxisX = toXPix(0);
  if (vtAxisX < 0) vtAxisX = 0;
  if (vtAxisX > c.width) vtAxisX = c.width;
  let vtNumsX = vtAxisX - 5;
  let vtNumsAlign: CanvasTextAlign = 'right';
  if (vtAxisX < 30) {
    vtNumsX = vtAxisX + 4;
    vtNumsAlign = 'left';
  }

  // 横向网格线 + y 刻度数字 + 蓝色 x 轴
  let ticks = getTicks(c.yStt, c.yEnd - c.yStt, graphHt / 100);
  ctx.lineWidth = 1;
  for (const [yVal, level] of ticks) {
    ctx.strokeStyle = level === 0 ? 'rgba(0,0,256,0.3)' : 'rgba(0,0,256,0.1)';
    const yPix = toYPix(yVal);
    ctx.beginPath();
    ctx.moveTo(toXPix(c.xStt), yPix);
    ctx.lineTo(toXPix(c.xEnd), yPix);
    ctx.stroke();
    if (level === 0) {
      ctx.fillStyle = '#ff0000';
      ctx.font = 'bold 12px Verdana';
      ctx.textAlign = vtNumsAlign;
      ctx.fillText(yVal.toString(), vtNumsX, yPix + 5);
    }
  }
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#0000ff';
  ctx.beginPath();
  ctx.moveTo(toXPix(c.xStt), hzAxisY);
  ctx.lineTo(toXPix(c.xEnd), hzAxisY);
  ctx.stroke();
  ctx.beginPath();
  ctx.fillStyle = '#0000ff';
  drawArrowPath(ctx, toXPix(c.xEnd), hzAxisY, 15, 2, 20, 10, 0, 10);
  ctx.stroke();
  ctx.fill();

  // 纵向网格线 + x 刻度数字 + 红色 y 轴
  ticks = getTicks(c.xStt, c.xEnd - c.xStt, graphWd / 100);
  ctx.lineWidth = 1;
  for (const [xVal, level] of ticks) {
    ctx.strokeStyle = level === 0 ? 'rgba(0,0,256,0.3)' : 'rgba(0,0,256,0.1)';
    const xPix = toXPix(xVal);
    ctx.beginPath();
    ctx.moveTo(xPix, toYPix(c.yStt));
    ctx.lineTo(xPix, toYPix(c.yEnd));
    ctx.stroke();
    if (level === 0) {
      ctx.fillStyle = '#0000ff';
      ctx.font = 'bold 12px Verdana';
      ctx.textAlign = 'center';
      ctx.fillText(xVal.toString(), xPix, hzNumsY);
    }
  }
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#ff0000';
  ctx.beginPath();
  ctx.moveTo(vtAxisX, toYPix(c.yStt));
  ctx.lineTo(vtAxisX, toYPix(c.yEnd));
  ctx.stroke();
  ctx.beginPath();
  ctx.fillStyle = '#ff0000';
  drawArrowPath(ctx, vtAxisX, toYPix(c.yEnd), 15, 2, 20, 10, Math.PI / 2, 10);
  ctx.stroke();
  ctx.fill();
}

function arrowCursor(clr: string): string {
  const c = document.createElement('canvas');
  c.width = 24;
  c.height = 24;
  const ctx = c.getContext('2d');
  if (!ctx) return 'auto';
  ctx.strokeStyle = clr;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.moveTo(2, 18);
  ctx.lineTo(2, 2);
  ctx.lineTo(18, 2);
  ctx.moveTo(2, 2);
  ctx.lineTo(24, 24);
  ctx.stroke();
  return 'url(' + c.toDataURL() + '), auto';
}

interface CoordinateMode {
  name: string;
  xMin: number;
  yMin: number;
  xMax: number;
  yMax: number;
}

const COORD_MODES: CoordinateMode[] = [
  { name: '入门', xMin: -1, yMin: 0, xMax: 9, yMax: 6 },
  { name: '简单', xMin: -1, yMin: 0, xMax: 31, yMax: 18 },
  { name: '中等', xMin: -1, yMin: 0, xMax: 51, yMax: 30 },
  { name: '第二象限', xMin: -31, yMin: 0, xMax: 1, yMax: 20 },
  { name: '第三象限', xMin: -31, yMin: -20, xMax: 1, yMax: 1 },
  { name: '第四象限', xMin: -1, yMin: -20, xMax: 31, yMax: 1 },
  { name: '四个象限', xMin: -32, yMin: -20, xMax: 32, yMax: 20 },
];

function buildCoordinateGame(box: Box): void {
  const STT_X = 10;
  const STT_Y = 80;
  const GRAPH_WD = 420;
  const GRAPH_HT = 310;
  const WD = 430;
  const RATIO = 3;

  const wrap = document.createElement('div');
  wrap.className = 'mc-orig-center';
  wrap.style.cssText = 'max-width:100%; overflow-x:auto; margin: 0 auto;';

  const main = document.createElement('div');
  main.style.cssText =
    'position:relative; border-radius:10px; width:' +
    WD +
    'px; height:420px; margin:auto; display:block; padding:10px; box-sizing:content-box; text-align:left;';

  const tools = document.createElement('div');
  tools.style.cssText = 'position:absolute; left:' + STT_X + 'px; top:6px; text-align:left; z-index:5;';
  const sel = document.createElement('select');
  sel.style.cssText =
    'font: 13px Arial; color: #6600cc; background: rgba(200,220,256,0.7); padding: 1px; border-radius: 6px;';
  for (const mode of COORD_MODES) {
    const opt = document.createElement('option');
    opt.value = mode.name;
    opt.textContent = mode.name;
    sel.appendChild(opt);
  }
  tools.appendChild(sel);
  tools.appendChild(document.createElement('br'));
  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.textContent = '下一题';
  nextBtn.style.cssText =
    'margin-top:4px; padding:2px 10px; border:1px solid #9bb; border-radius:6px; background:#f4f8fb; cursor:pointer; font: 13px Arial;';
  tools.appendChild(nextBtn);

  const canvas = document.createElement('canvas');
  canvas.style.cssText =
    'position:absolute; left:' + STT_X + 'px; top:' + STT_Y + 'px; z-index:1; background-color:#ffffff; border:1px solid black;';
  canvas.width = GRAPH_WD * RATIO;
  canvas.height = GRAPH_HT * RATIO;
  canvas.style.width = GRAPH_WD + 'px';
  canvas.style.height = GRAPH_HT + 'px';
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(RATIO, 0, 0, RATIO, 0, 0);
  ctx.translate(0.5, 0.5);
  canvas.style.cursor = arrowCursor('gold');

  const resultEl = document.createElement('div');
  resultEl.style.cssText =
    'position:absolute; font: bold 24px Verdana; color:blue; left:0px; top:170px; z-index:10; text-align:left; visibility:hidden;';

  const instr = document.createElement('div');
  instr.style.cssText =
    'position:absolute; left:' +
    (WD / 2 - 60) +
    'px; top:5px; height:50px; font: bold 18px Verdana; color:darkblue; width:110px; padding:10px; border-radius:5px; box-sizing:content-box; z-index:5;';

  const scoreWrap = document.createElement('div');
  scoreWrap.style.cssText =
    'position:absolute; right:10px; top:5px; width:100px; height:60px; padding:5px; border-radius:5px; z-index:5;';
  const scoreLabel = document.createElement('div');
  scoreLabel.style.cssText = 'font: 14px Verdana;';
  scoreLabel.textContent = '得分：';
  const scoreEl = document.createElement('div');
  scoreEl.style.cssText = 'font: 30px Verdana;';
  scoreEl.textContent = '0';
  scoreWrap.appendChild(scoreLabel);
  scoreWrap.appendChild(scoreEl);

  const arrow = document.createElement('img');
  arrow.src = '/images/style/arrow-fletch.gif';
  arrow.alt = '';
  arrow.style.cssText =
    'position:absolute; left:0px; top:0px; z-index:1; pointer-events:none; visibility:hidden;';

  const copy = document.createElement('div');
  copy.textContent = '© 2022 Rod Pierce  v0.73';
  copy.style.cssText = 'font: 11px arial; color: blue; position:absolute; right:10px; bottom:3px;';

  main.appendChild(tools);
  main.appendChild(canvas);
  main.appendChild(resultEl);
  main.appendChild(instr);
  main.appendChild(scoreWrap);
  main.appendChild(arrow);
  main.appendChild(copy);
  wrap.appendChild(main);
  box.appendChild(wrap);

  let gameIdx = 0;
  let score = 0;
  let resultQ = false;
  let gap = 1;
  let tgtx = 0;
  let tgty = 0;
  let hiliteTimer: number | undefined;
  let newTimer: number | undefined;
  let coords: CCoords = makeCoords(GRAPH_WD, GRAPH_HT, COORD_MODES[0].xMin, COORD_MODES[0].yMin, COORD_MODES[0].xMax, COORD_MODES[0].yMax);

  const toXPix = (v: number) => (v - coords.xStt) / coords.xScale;
  const toYPix = (v: number) => (coords.yEnd - v) / coords.yScale;

  function randInt(min: number, max: number): number {
    // 含两端（与原页 getRandomInt 一致）
    return Math.floor(Math.random() * (max - min + 1) + min);
  }

  function doResult(xVal: number, yVal: number): void {
    if (resultQ) return;
    resultQ = true;

    const userx = Math.round(xVal);
    const usery = Math.round(yVal);

    arrow.style.left = toXPix(userx) + STT_X + 'px';
    arrow.style.top = toYPix(usery) + STT_Y + 'px';
    arrow.style.visibility = 'visible';

    drawTargetRings(ctx, toXPix(tgtx), toYPix(tgty));

    const d = Math.sqrt((tgtx - userx) * (tgtx - userx) + (tgty - usery) * (tgty - usery));
    let sc = 0;
    if (d === 0) sc = 5;
    else if (d <= gap) sc = 3;
    else if (d <= gap * 2) sc = 1;

    resultEl.textContent = '+' + sc;
    resultEl.style.left = toXPix(userx) + STT_X + 20 + 'px';
    resultEl.style.top = toYPix(usery) + STT_Y - 18 + 'px';
    resultEl.style.visibility = 'visible';

    score += sc;
    scoreEl.textContent = String(score);

    newTimer = window.setTimeout(newGame, 2000);
  }

  function newGame(): void {
    resultQ = false;
    if (newTimer !== undefined) {
      window.clearTimeout(newTimer);
      newTimer = undefined;
    }
    resultEl.textContent = '';
    resultEl.style.visibility = 'hidden';
    arrow.style.visibility = 'hidden';

    const g = COORD_MODES[gameIdx];
    coords = makeCoords(GRAPH_WD, GRAPH_HT, g.xMin, g.yMin, g.xMax, g.yMax);
    drawCoordinateGraph(ctx, coords, GRAPH_WD, GRAPH_HT);

    gap = Math.max((g.xMax - g.xMin) * 0.035, 1);
    tgtx = randInt(g.xMin + gap, g.xMax - gap);
    tgty = randInt(g.yMin + gap, g.yMax - gap);

    instr.innerHTML = '目标：<br>(' + tgtx + ',' + tgty + ')';
    instr.style.background = 'lightblue';
    if (hiliteTimer !== undefined) window.clearTimeout(hiliteTimer);
    hiliteTimer = window.setTimeout(() => {
      instr.style.background = '#cdf';
    }, 1000);
  }

  const pick = (clientX: number, clientY: number): void => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = clientX - rect.left;
    const mouseY = clientY - rect.top;
    doResult(coords.xStt + mouseX * coords.xScale, coords.yEnd - mouseY * coords.yScale);
  };

  canvas.addEventListener('mousedown', (ev) => {
    pick(ev.clientX, ev.clientY);
    ev.preventDefault();
  });
  canvas.addEventListener(
    'touchstart',
    (ev) => {
      const t = ev.touches[0] ?? ev.changedTouches[0];
      if (!t) return;
      pick(t.clientX, t.clientY);
      ev.preventDefault();
    },
    { passive: false },
  );
  canvas.addEventListener('touchmove', (ev) => ev.preventDefault(), { passive: false });

  sel.addEventListener('change', () => {
    gameIdx = sel.selectedIndex;
    newGame();
  });
  nextBtn.addEventListener('click', () => newGame());

  newGame();
}

export function initActivitiesWidget(box: Box, kind: string): boolean {
  if (kind === 'magic-square') {
    buildMagicSquare(box);
    return true;
  }
  if (kind === 'coordinate-game') {
    buildCoordinateGame(box);
    return true;
  }
  return false;
}
