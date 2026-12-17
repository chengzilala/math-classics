// 测量（measurement）章节的原页交互小部件（原生 DOM / Canvas 重写，Pointer Events 支持鼠标与触屏）
// 对应原页脚本：
//   measure/images/clock-digital.js?w=200&mode=am → clock-digital
//   measure/images/time-am-pm.js → time-am-pm
//   measure/images/thermometer.js?mode=boxes → thermometer-convert
//   measure/images/clock-drag.js?w=300 → clock-drag
//   measure/images/clock-write.js → clock-write（已在 mif-widgets-numeration.ts 实现，复用）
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

function localPos(can: HTMLCanvasElement, ev: PointerEvent, w: number, h: number): [number, number] {
  const r = can.getBoundingClientRect();
  return [((ev.clientX - r.left) / r.width) * w, ((ev.clientY - r.top) / r.height) * h];
}

/* ---------------- 数字时钟（原页 clock-digital.js，w=200 mode=am） ---------------- */
function buildClockDigital(box: Box): void {
  const W = 200;
  const H = 100;
  const inner = el('div', '');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(
    inner,
    W,
    H,
    'background:#222;border-radius:10px;border:2px solid black;box-sizing:border-box;',
  );

  const numHt = W * 0.3;
  const numWd = numHt * 0.45;
  const numGap = numHt * 0.2;
  const midX = W / 2;
  const midY = H / 2;

  const numbers: Record<string, number[]> = {
    '0': [1, 1, 1, 0, 1, 1, 1],
    '1': [0, 0, 1, 0, 0, 1, 0],
    '2': [1, 0, 1, 1, 1, 0, 1],
    '3': [1, 0, 1, 1, 0, 1, 1],
    '4': [0, 1, 1, 1, 0, 1, 0],
    '5': [1, 1, 0, 1, 0, 1, 1],
    '6': [0, 1, 0, 1, 1, 1, 1],
    '7': [1, 0, 1, 0, 0, 1, 0],
    '8': [1, 1, 1, 1, 1, 1, 1],
    '9': [1, 1, 1, 1, 0, 1, 1],
  };

  const bar = (x: number, y: number, w: number, h: number): void => {
    if (h < w) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y);
      ctx.lineTo(x + w + h / 2, y + h / 2);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.lineTo(x - h / 2, y + h / 2);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w / 2, y - w / 2);
      ctx.lineTo(x + w, y);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x + w / 2, y + h + w / 2);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
    }
  };
  const setClr = (on: boolean): void => {
    if (on) {
      ctx.shadowColor = 'rgb(100,255,0)';
      ctx.shadowBlur = 33;
      ctx.fillStyle = 'rgb(100,255,0)';
    } else {
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgb(50,50,0)';
    }
  };
  const segment = (x: number, y: number, on: boolean, position: number): void => {
    setClr(on);
    const m = numHt / 11;
    let wd: number;
    let ht: number;
    if (position === 0 || position === 3 || position === 6) {
      wd = numHt / 2.75;
      ht = numHt / 11;
    } else {
      wd = numHt / 11;
      ht = numHt / 2.75;
    }
    switch (position) {
      case 0:
        bar(x + m, y, wd, ht);
        break;
      case 1:
        bar(x, y + m, wd, ht);
        break;
      case 2:
        bar(x + wd + ht, y + m, wd, ht);
        break;
      case 3:
        bar(x + m, y + wd + ht, wd, ht);
        break;
      case 4:
        bar(x, y + m + wd + ht, wd, ht);
        break;
      case 5:
        bar(x + wd + ht, y + m + wd + ht, wd, ht);
        break;
      case 6:
        bar(x + m, y + 2 * wd + ht + m, wd, ht);
        break;
    }
  };
  const drawNum = (pos: number, arr: number[]): void => {
    let xShift = (pos - 3) * numWd + numGap * pos;
    xShift += Math.floor(pos / 2) * numGap * 2;
    for (let i = 0; i < arr.length; i++) {
      segment(midX + xShift - numWd * 0.2, midY - numHt / 2, !!arr[i], i);
    }
  };
  const colon = (s: number): void => {
    const height = numHt * 0.15;
    const width = height / 2;
    const margin = height / 3;
    if (s % 2) ctx.fillStyle = 'rgb(0,255,0)';
    else ctx.fillStyle = 'rgb(50,50,0)';
    ctx.shadowBlur = 0;
    bar(midX, midY - margin - height, width, height);
    bar(midX, midY + margin, width, height);
  };

  let raf = 0;
  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    const time = new Date();
    let hours = String(time.getHours());
    if (hours === '0') hours = '12';
    else if (hours.length === 1) hours = '0' + hours;
    let minutes = String(time.getMinutes());
    if (minutes.length === 1) minutes = '0' + minutes;
    const seconds = time.getSeconds();
    const str = hours + minutes;
    ctx.shadowBlur = 0;
    for (let i = 0; i < str.length; i++) drawNum(i, numbers[str[i]]);
    colon(seconds);
    raf = requestAnimationFrame(draw);
  };
  raf = requestAnimationFrame(draw);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else raf = requestAnimationFrame(draw);
  });
}

/* ---------------- 24 小时制 ⇄ AM/PM（原页 time-am-pm.js） ---------------- */
function buildTimeAmPm(box: Box): void {
  const W = 490;
  const H = 120;
  const sliderWd = 430;
  const inner = el('div', 'font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);
  const { ctx } = mkCanvas(inner, W, H, 'border-radius:10px;');

  const lbl24 = el(
    'div',
    'font-size:17px;color:#000;position:absolute;top:15px;left:25px;text-align:center;z-index:2;',
    '24 小时',
  );
  const lblAm = el(
    'div',
    'font-size:17px;color:#000;position:absolute;top:84px;left:25px;text-align:center;z-index:2;',
    'AM/PM',
  );
  const val1 = el(
    'span',
    'position:absolute;top:9px;left:0;font-size:17px;z-index:3;border:none;border-radius:9px;padding:6px;background-color:#ffff88;',
  );
  const val2 = el(
    'span',
    'position:absolute;top:79px;left:0;font-size:17px;z-index:3;border:none;border-radius:9px;padding:6px;background-color:#ffff88;',
  );
  const slider = el(
    'input',
    `-webkit-appearance:auto;z-index:2;position:absolute;top:50px;left:20px;width:${sliderWd}px;height:17px;border:none;`,
  );
  slider.type = 'range';
  slider.min = '0';
  slider.max = '288';
  slider.step = '1';
  slider.value = '168';
  inner.append(lbl24, lblAm, val1, val2, slider);

  const lerp = (a: number[], b: number[], t: number): number[] => [
    Math.trunc(t * b[0] + (1 - t) * a[0]),
    Math.trunc(t * b[1] + (1 - t) * a[1]),
    Math.trunc(t * b[2] + (1 - t) * a[2]),
  ];

  const update = (): void => {
    const timeVal = Number(slider.value);
    let hr = Math.trunc(timeVal / 12);
    const mn = (timeVal - hr * 12) * 5;
    if (hr === 24) hr = 0;
    let xpos = timeVal * (sliderWd / 288) - 10;
    xpos = Math.max(xpos, 0);
    xpos = Math.min(xpos, sliderWd - 30);
    val1.style.left = `${xpos}px`;
    const mnStr = mn < 10 ? '0' + mn : String(mn);
    val1.textContent = (hr < 10 ? '0' + hr : String(hr)) + ':' + mnStr;

    let ampm = '';
    if (hr === 0) {
      ampm = '12:' + mnStr + ' AM';
      if (Number(mn) === 0) ampm = '12 午夜';
    }
    if (hr > 0 && hr < 12) ampm = hr + ':' + mnStr + ' AM';
    if (hr === 12) {
      ampm = '12:' + mnStr + ' PM';
      if (Number(mn) === 0) ampm = '12 正午';
    }
    if (hr > 12) ampm = hr - 12 + ':' + mnStr + ' PM';
    val2.style.left = `${xpos - 10}px`;
    val2.textContent = ampm;

    const ratio = timeVal / 288;
    let clr = [255, 255, 220];
    if (ratio < 0.15) clr = [0, 0, 50];
    if (ratio >= 0.15 && ratio < 0.35) clr = lerp([0, 0, 50], [255, 255, 220], (ratio - 0.15) * 5);
    if (ratio >= 0.7 && ratio < 0.9) clr = lerp([255, 255, 220], [0, 0, 50], (ratio - 0.7) * 5);
    if (ratio >= 0.9) clr = [0, 0, 50];
    ctx.fillStyle = `rgb(${clr[0]},${clr[1]},${clr[2]})`;
    ctx.fillRect(0, 0, W, H);
    const txtClr = clr[0] < 70 ? '#ffffff' : '#000000';
    lbl24.style.color = txtClr;
    lblAm.style.color = txtClr;
  };
  slider.addEventListener('input', update);
  slider.addEventListener('change', update);
  update();
}

/* ---------------- 温度换算计（原页 thermometer.js?mode=boxes） ---------------- */
function buildThermometer(box: Box): void {
  const WD = 198;
  const HT = 490;
  const CW = 204;
  const CH = 566;
  const sliderMin = -40;
  const sliderMax = 110;
  const sliderHt = 450;
  const sliderTp = 57;

  const inner = el('div', 'font-family:Verdana,Arial,sans-serif;background:#fff;');
  fitScaled(box, inner, CW, CH);

  const boxes = el('div', 'text-align:right;font:13px Verdana,sans-serif;line-height:24px;');
  const inC = el('input', 'width:110px;font:13px Verdana,sans-serif;');
  const inF = el('input', 'width:110px;font:13px Verdana,sans-serif;');
  inC.value = '0';
  inF.value = '32';
  const rowC = el('label', '', '°C ');
  const rowF = el('label', '', '°F ');
  rowC.appendChild(inC);
  rowF.appendChild(inF);
  boxes.append(rowC, el('br'), rowF);
  inner.appendChild(boxes);

  const holder = el('div', `position:relative;width:${WD}px;height:${HT + 5}px;margin:0 auto;`);
  inner.appendChild(holder);
  const { can, ctx } = mkCanvas(holder, WD, HT + 5, 'z-index:1;');

  const lblC = el(
    'div',
    'font-size:22px;color:#6666ff;position:absolute;top:14px;left:28px;text-align:center;z-index:2;',
    '°C',
  );
  const lblF = el(
    'div',
    'font-size:22px;color:#00aa00;position:absolute;top:14px;left:120px;text-align:center;z-index:2;',
    '°F',
  );
  const slider = el(
    'input',
    `z-index:2;position:absolute;left:-125px;top:294px;width:${sliderHt}px;height:17px;border:none;transform:rotate(270deg);`,
  );
  slider.type = 'range';
  slider.min = String(sliderMin);
  slider.max = String(sliderMax);
  slider.step = '1';
  slider.value = '0';
  const sliderLbl = el(
    'div',
    `font:bold 15px Verdana;z-index:3;position:absolute;left:0;top:0;width:${WD - 4}px;
    border:2px solid white;border-radius:9px;padding:4px 0;background-color:rgba(0,205,0,0.8);text-align:center;`,
  );
  holder.append(lblC, lblF, slider, sliderLbl);

  const cToY = (c: number): number => {
    const fudge = -15;
    return Math.trunc(((sliderMax - c) * ((sliderHt + fudge) / (sliderMax - sliderMin)) + sliderTp) * 100) / 100;
  };
  const fmtNum = (v: number): number => ((v * 1000) << 0) / 1000;

  const thermDraw = (): void => {
    ctx.strokeStyle = '#8888ff';
    ctx.fillStyle = '#6666ff';
    ctx.font = 'bold 14px Verdana';
    ctx.textAlign = 'right';
    for (let i = sliderMin; i <= sliderMax; i++) {
      const xP = 80;
      const yP = cToY(i);
      let tickLen = 5;
      if (i % 5 === 0) tickLen = 10;
      if (i % 10 === 0) tickLen = 20;
      ctx.beginPath();
      ctx.moveTo(xP, yP);
      ctx.lineTo(xP - tickLen, yP);
      ctx.stroke();
      if (i % 10 === 0) ctx.fillText(String(i), xP - 22, yP);
    }
    ctx.strokeStyle = '#00aa00';
    ctx.fillStyle = '#00aa00';
    const fMin = -40;
    const fMax = (sliderMax * 9) / 5 + 32;
    for (let i = fMin; i <= fMax; i += 2) {
      const xP = 100;
      const c = ((i - 32) * 5) / 9;
      const yP = cToY(c);
      let tickLen = 5;
      if (i % 10 === 0) tickLen = 20;
      ctx.beginPath();
      ctx.moveTo(xP, yP);
      ctx.lineTo(xP + tickLen, yP);
      ctx.stroke();
      if (i % 10 === 0) ctx.fillText(String(i), xP + 52, yP);
    }
  };

  let curC = 0;
  let curF: number | string = 32;

  const thermUpdate = (deg?: string | number, degType = ''): void => {
    let sliderVal = 0;
    let f: number | string = 0;
    const degNum = Number(deg);
    if (degType === 'C') {
      sliderVal = degNum;
      f = Number((sliderVal * 1.8 + 32).toPrecision(5));
    } else if (degType === 'F') {
      sliderVal = Number((((degNum - 32) * 5) / 9).toPrecision(7));
      f = degNum;
    } else {
      sliderVal = Number(slider.value);
      f = Number((sliderVal * 1.8 + 32).toPrecision(5));
    }
    slider.value = String(sliderVal);
    sliderLbl.style.top = `${Math.max(2, Math.min(465, cToY(sliderVal) - 20))}px`;
    sliderLbl.innerHTML = `${sliderVal}°&nbsp;C &nbsp;=&nbsp; ${f}°&nbsp;F`;

    curC = sliderVal;
    curF = f;
    ctx.clearRect(80, 0, 20, HT);
    const ypos = cToY(sliderVal);
    ctx.fillStyle = '#ff6666';
    ctx.beginPath();
    ctx.rect(80, ypos, 20, HT - ypos);
    ctx.fill();
    ctx.fillStyle = 'red';
    ctx.beginPath();
    ctx.arc(90, ypos - 1, 11, 0, Math.PI * 2);
    ctx.fill();
  };

  const numeric = (s: string): boolean => {
    const n = parseFloat(s);
    return !isNaN(n) && isFinite(n);
  };

  const cChg = (val: string): void => {
    if (Number(val) < -273.15) inF.value = 'below abs zero';
    else {
      thermUpdate(val, 'C');
      inF.value = numeric(val) ? String(fmtNum((180 / 100) * Number(val) + 32)) : '?';
    }
  };
  const fChg = (val: string): void => {
    if (Number(val) < -459.67) inC.value = 'below abs zero';
    else {
      thermUpdate(val, 'F');
      inC.value = numeric(val) ? String(fmtNum((100 / 180) * (Number(val) - 32))) : '?';
    }
  };

  inC.addEventListener('input', () => cChg(inC.value));
  inC.addEventListener('change', () => cChg(inC.value));
  inF.addEventListener('input', () => fChg(inF.value));
  inF.addEventListener('change', () => fChg(inF.value));
  slider.addEventListener('input', () => {
    thermUpdate();
    inC.value = String(curC);
    inF.value = String(curF);
  });
  slider.addEventListener('change', () => {
    thermUpdate();
    inC.value = String(curC);
    inF.value = String(curF);
  });

  thermDraw();
  thermUpdate();
  void can;
}

/* ---------------- 可拖动指针的时钟（原页 clock-drag.js，w=300） ---------------- */
function buildClockDrag(box: Box): void {
  const W = 300;
  const H = 300;
  const inner = el('div', '');
  fitScaled(box, inner, W, H);
  const { can, ctx } = mkCanvas(inner, W, H);

  const center = { x: W / 2, y: H / 2 };
  const radius = W * (0.5 - 0.15 / 10 - 0.075 / 2);
  const numDist = 0.28;
  const numSz = 0.28;
  const dotDist = 0.9;
  let hh = 0;
  let mm = 0;
  let ss = 0;
  let drag = -1; // 1=分针 2=时针
  let over = -1;
  let currTimeQ = true;

  const norm = (a: number): number => {
    let x = a % (Math.PI * 2);
    if (x < 0) x += Math.PI * 2;
    return x;
  };
  const near = (a: number, b: number, tol: number): boolean => {
    const d = Math.abs(norm(a - b + Math.PI) - Math.PI);
    return d < tol;
  };
  const getSecondAngle = (): number => (Math.PI * 2 * -ss) / 60;
  const getMinuteAngle = (): number => (Math.PI * 2 * -mm) / 60;
  const getHourAngle = (): number => (Math.PI * 2 * -hh) / 12;

  const drawFace = (): void => {
    ctx.clearRect(0, 0, W, H);
    const grad = ctx.createRadialGradient(center.x, center.y, 0, center.x, center.y, radius);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(1, '#ffffee');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(center.x, center.y, radius + radius * 0.075, 0, Math.PI * 2);
    ctx.fill();
    const rim = ctx.createLinearGradient(0, center.y - radius, 0, center.y + radius);
    rim.addColorStop(0, '#f2ede0');
    rim.addColorStop(0.5, '#eeccaa');
    rim.addColorStop(1, '#f2ede0');
    ctx.fillStyle = rim;
    ctx.beginPath();
    ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
    ctx.arc(center.x, center.y, radius + radius * 0.075, 0, Math.PI * 2, true);
    ctx.fill();

    ctx.textAlign = 'center';
    for (let i = 1; i <= 60; i++) {
      const angle = Math.PI * 2 * (-i / 60);
      const dotRad = radius * dotDist;
      const dotX = Math.sin(angle) * dotRad + center.x;
      const dotY = Math.cos(angle) * dotRad + center.y;
      const dotSize = i % 5 ? 1 : 3;
      if (i % 5 === 0) {
        ctx.fillStyle = '#004';
        const numRad = radius * (1 - numDist);
        const numX = Math.sin(angle) * numRad + center.x;
        const numY = Math.cos(angle) * numRad + center.y + radius * 0.09;
        let h = Math.floor(i / 5) + 6;
        if (h > 12) h -= 12;
        ctx.font = `${Math.trunc(radius * numSz)}px Arial`;
        ctx.fillText(String(h), numX, numY);
      }
      ctx.fillStyle = '#444';
      ctx.beginPath();
      ctx.arc(dotX, dotY, dotSize, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const drawHand = (angle: number, clr: string, thickRat: number, foreRad: number, backRad: number, hi: boolean): void => {
    const back = radius * backRad;
    const fore = radius * foreRad;
    const thk = (thickRat * radius) / 2;
    const sina = Math.sin(angle);
    const cosa = Math.cos(angle);
    const pts: [number, number][] = [
      [-thk, back],
      [thk, back],
      [thk, -fore + thk * 2],
      [0, -fore - thk * 2],
      [-thk, -fore + thk * 2],
    ].map(([x, y]) => [x * cosa + y * sina + center.x, -x * sina + y * cosa + center.y]);
    ctx.shadowColor = hi ? 'rgba(255,255,0,1)' : 'rgba(0,0,0,0.8)';
    ctx.shadowBlur = radius * 0.1;
    ctx.shadowOffsetY = radius * 0.05;
    ctx.fillStyle = clr;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
  };

  const drawHands = (): void => {
    drawHand(getHourAngle(), '#4444ff', 0.08, 0.56, 0.2, over === 2);
    drawHand(getMinuteAngle(), 'rgba(255,0,0,1)', 0.06, 0.78, 0.25, over === 1);
    drawHand(getSecondAngle(), '#cd151c', 0.011, 0.92, 0.2, false);
    ctx.fillStyle = '#888';
    ctx.beginPath();
    ctx.arc(center.x, center.y, 4, 0, Math.PI * 2);
    ctx.fill();
  };

  const redraw = (): void => {
    drawFace();
    drawHands();
  };

  const updateTime = (): void => {
    const dt = new Date();
    hh = dt.getHours() + dt.getMinutes() / 60;
    if (hh >= 12) hh -= 12;
    mm = dt.getMinutes() + dt.getSeconds() / 60;
    ss = dt.getSeconds() + dt.getMilliseconds() / 1000;
    redraw();
  };

  let raf = 0;
  const loop = (): void => {
    if (currTimeQ) updateTime();
    else redraw();
    raf = requestAnimationFrame(loop);
  };

  const hitFind = (x: number, y: number): number => {
    let angle = Math.atan2(y - center.y, center.x - x);
    angle -= (3 * Math.PI) / 2;
    if (angle < -2 * Math.PI) angle += 2 * Math.PI;
    if (near(angle, getMinuteAngle(), 0.1)) return 1;
    if (near(angle, getHourAngle(), 0.1)) return 2;
    return -1;
  };

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    drag = hitFind(x, y);
    currTimeQ = drag < 0;
    if (drag > 0) {
      can.setPointerCapture(ev.pointerId);
      can.style.cursor = 'grabbing';
    }
    ev.preventDefault();
  });
  can.addEventListener('pointermove', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    if (drag > 0) {
      const angle1 = Math.atan2(center.y - y, x - center.x);
      if (drag === 2) {
        let hr = 3 - (6 * angle1) / Math.PI;
        if (hr < 0) hr += 12;
        hh = hr;
        mm = (hh - Math.trunc(hh)) * 60;
      } else {
        let mn = 15 - (30 * angle1) / Math.PI;
        if (mn < 0) mn += 60;
        mm = mn;
        const oldHrMin = (hh - Math.trunc(hh)) * 60;
        let diff = mn - oldHrMin;
        if (diff < -30) diff += 60;
        if (diff > 30) diff -= 60;
        hh += diff / 60;
      }
      redraw();
    } else if (drag < 0) {
      over = hitFind(x, y);
      can.style.cursor = over >= 0 ? 'pointer' : 'default';
    }
  });
  const endDrag = (): void => {
    drag = -1;
    over = -1;
    currTimeQ = true;
    can.style.cursor = 'default';
  };
  can.addEventListener('pointerup', endDrag);
  can.addEventListener('pointercancel', endDrag);

  updateTime();
  raf = requestAnimationFrame(loop);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else raf = requestAnimationFrame(loop);
  });
}

export function initMeasurementWidget(box: HTMLElement, kind: string): boolean {
  switch (kind) {
    case 'clock-digital':
      buildClockDigital(box);
      return true;
    case 'time-am-pm':
      buildTimeAmPm(box);
      return true;
    case 'thermometer-convert':
      buildThermometer(box);
      return true;
    case 'clock-drag':
      buildClockDrag(box);
      return true;
    default:
      return false;
  }
}
