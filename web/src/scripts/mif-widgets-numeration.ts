// 数制与数系章的原页交互小部件（照原页脚本用原生 DOM / Canvas 重写，支持鼠标与触屏）：
// - roman-converter：照原页 numbers/images/roman.js v0.83（罗马数字 ⇄ 阿拉伯数字）
// - number-odometer：照原页 numbers/images/number-odometer.js v0.84（任意进制 2–16 的位值里程表）
// - clock-write：照原页 measure/images/clock-write.js v0.61（手写当前时刻动画）
// - fibonacci-blocks：照原页 numbers/images/fibo.js v0.5（输入两个起始数，列出 a、b、b/a 比值表）
// - golden-ratio：照原页 numbers/images/golden-ratio.js v0.91（滑块调比例，比对两个比值与黄金矩形）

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

function makeButton(text: string, style: string, onClick: () => void): HTMLButtonElement {
  const b = el('button', style, text);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}

/* ---------------- 1. 罗马数字转换工具（原页 numbers/images/roman.js v0.83） ---------------- */
function buildRomanConverter(box: Box): void {
  const W = 364;
  const H = 92;
  const inner = el('div', '');
  const frame = el(
    'div',
    'position:absolute;left:0;top:0;width:364px;height:68px;box-sizing:border-box;background:#def;border:2px solid #ddeeff;border-radius:10px;font:bold 16px Arial,"Microsoft YaHei",sans-serif;color:#000;',
  );

  const input = el(
    'input',
    'position:absolute;left:58px;top:10px;width:240px;height:28px;box-sizing:border-box;font-size:20px;line-height:26px;text-align:center;border:1px solid #999;border-radius:3px;background:#fff;color:#000;',
  ) as HTMLInputElement;
  input.type = 'text';
  input.autocomplete = 'off';
  input.setAttribute('aria-label', '输入数字或罗马数字');

  const msg = el(
    'div',
    'position:absolute;left:2px;top:70px;width:360px;height:18px;line-height:18px;text-align:center;font:12px Arial,"Microsoft YaHei",sans-serif;color:#c00;',
  );
  const copy = el(
    'div',
    'position:absolute;right:10px;bottom:9px;font:10px Arial,sans-serif;color:#555;',
    '© 2022 Rod Pierce v0.83',
  );

  const convertBtn = makeButton(
    '转换',
    'position:absolute;left:6px;bottom:4px;padding:2px 10px;font-size:14px;',
    () => convert(),
  );

  frame.appendChild(input);
  frame.appendChild(convertBtn);
  frame.appendChild(copy);
  inner.appendChild(frame);
  inner.appendChild(msg);

  // 原页 levels：I/V/X、X/L/C、C/D/M
  const levels: Array<[string, string, string]> = [
    ['I', 'V', 'X'],
    ['X', 'L', 'C'],
    ['C', 'D', 'M'],
  ];

  const calcDigit = (d: number, l: number): string => {
    if (l > 2) {
      let str = '';
      const times = d * Math.pow(10, l - 3);
      for (let m = 1; m <= times; m++) str += 'M';
      return str;
    }
    if (l < 0) return '';
    const [i, v, x] = levels[l];
    switch (d) {
      case 1:
        return i;
      case 2:
        return i + i;
      case 3:
        return i + i + i;
      case 4:
        return i + v;
      case 5:
        return v;
      case 6:
        return v + i;
      case 7:
        return v + i + i;
      case 8:
        return v + i + i + i;
      case 9:
        return i + x;
      default:
        return '';
    }
  };

  const toRoman = (n: string): string => {
    let r = '';
    for (let c = 0; c < n.length; c++) r += calcDigit(Number(n.charAt(c)), n.length - c - 1);
    return r;
  };

  const toArabic = (raw: string): number => {
    const num = raw.toUpperCase();
    let arabic = 0;
    let lastDigit = 1000;
    for (let i = 0; i < num.length; i++) {
      const ch = num.charAt(i);
      let digit = 0;
      if (ch === 'I') digit = 1;
      else if (ch === 'V') digit = 5;
      else if (ch === 'X') digit = 10;
      else if (ch === 'L') digit = 50;
      else if (ch === 'C') digit = 100;
      else if (ch === 'D') digit = 500;
      else if (ch === 'M') digit = 1000;
      if (lastDigit < digit) arabic -= 2 * lastDigit;
      lastDigit = digit;
      arabic += lastDigit;
    }
    return arabic;
  };

  function convert(): void {
    msg.textContent = '';
    const str = input.value.replace(/[, ]+/g, '').trim();
    if (str === '') {
      msg.textContent = '请输入数字（如 1984），或罗马数字（如 MCMLXXXIV）';
      return;
    }
    if (/^\d+$/.test(str)) {
      input.value = toRoman(str);
      return;
    }
    if (/^[ivxlcdm]+$/i.test(str)) {
      input.value = String(toArabic(str));
      return;
    }
    msg.textContent = '请输入整数，或只输入字母 I、V、X、L、C、D、M';
  }

  convertBtn.addEventListener('click', convert);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      convert();
    }
  });

  fitScaled(box, inner, W, H);
}

/* ---------------- 2. 数位里程表（原页 numbers/images/number-odometer.js v0.84，?mode=2） ---------------- */
function buildNumberOdometer(box: Box): void {
  const W = 460;
  const H = 240;
  const FRAME_W = W + 4;
  const FRAME_H = H + 4;
  const MIN = 2;
  const MAX = 16;
  const DIGIT_MAX = 8;
  let base = 2;
  let playQ = false;
  let numBalls = 0;
  let prev = performance.now();
  let rafId = 0;
  let playColor = '#ffff80';

  const inner = el('div', '');
  const frame = el(
    'div',
    `position:absolute;left:0;top:0;width:${FRAME_W}px;height:${FRAME_H}px;box-sizing:border-box;border:2px solid lightblue;border-radius:10px;font-family:Arial,"Microsoft YaHei",sans-serif;color:#000;`,
  );

  const can = el(
    'canvas',
    `position:absolute;left:0;top:0;width:${W}px;height:${H}px;z-index:1;border-radius:0;`,
  ) as HTMLCanvasElement;
  const ratio = 4;
  can.width = W * ratio;
  can.height = H * ratio;
  const g = can.getContext('2d')!;
  g.setTransform(ratio, 0, 0, ratio, 0, 0);
  frame.appendChild(can);

  frame.appendChild(
    el('div', 'position:absolute;top:22px;left:24px;font:18px/22px Arial,"Microsoft YaHei",sans-serif;', '进制：'),
  );

  const baseInput = el(
    'input',
    'color:#0000ff;position:absolute;top:20px;left:80px;width:44px;height:28px;box-sizing:border-box;background:#fff;text-align:center;padding-left:4px;font-size:20px;border-radius:10px;border:1px solid #767676;',
  ) as HTMLInputElement;
  baseInput.type = 'text';
  baseInput.autocomplete = 'off';
  baseInput.value = String(base);
  baseInput.setAttribute('aria-label', '进制（2 到 16）');
  frame.appendChild(baseInput);

  const expUpBtn = makeButton(
    '▲',
    'position:absolute;top:6px;left:128px;z-index:3;padding:0 6px;line-height:1;font-size:11px;',
    () => expUp(),
  );
  const expDnBtn = makeButton(
    '▼',
    'position:absolute;top:30px;left:128px;z-index:3;padding:0 6px;line-height:1;font-size:11px;',
    () => expDn(),
  );
  frame.appendChild(expUpBtn);
  frame.appendChild(expDnBtn);

  const quick = (label: string, top: number, n: number): HTMLButtonElement =>
    makeButton(
      label,
      `position:absolute;top:${top}px;left:2px;padding:0;border:0;background:none;font-size:13px;line-height:16px;cursor:pointer;color:#0000cc;text-decoration:underline;`,
      () => doBase(n),
    );
  frame.appendChild(quick('十六进制', 48, 16));
  frame.appendChild(quick('十进制', 66, 10));
  frame.appendChild(quick('二进制', 84, 2));

  const restartBtn = makeButton(
    '⟲',
    'position:absolute;left:200px;top:15px;font-size:180%;height:40px;padding:0 10px;line-height:1;z-index:3;',
    () => restart(),
  );
  restartBtn.setAttribute('aria-label', '重新开始');
  frame.appendChild(restartBtn);

  // 播放 / 暂停按钮（原页 playHTML：50px 圆钮，黄色三角 / 双竖条，悬停变黑）
  const playBtn = el(
    'button',
    'position:relative;width:50px;height:50px;border-radius:10em;padding:0;overflow:hidden;',
  ) as HTMLButtonElement;
  playBtn.type = 'button';
  playBtn.addEventListener('click', () => playToggle());
  let playTri: HTMLSpanElement | null = null;
  let playBars: HTMLSpanElement[] = [];
  const renderPlay = (playing: boolean): void => {
    playBtn.innerHTML = '';
    playBtn.setAttribute('aria-label', playing ? '暂停' : '播放');
    if (playing) {
      playBars = [];
      for (const left of [14.5, 30]) {
        const bar = el(
          'span',
          `position:absolute;left:${left}px;top:14px;width:9.5px;height:24.5px;background:${playColor};`,
        );
        playBars.push(bar);
        playBtn.appendChild(bar);
      }
      playTri = null;
    } else {
      playTri = el(
        'span',
        `position:absolute;left:20px;top:11px;width:0;height:0;border:15px solid transparent;border-left-width:20px;border-left-color:${playColor};`,
      );
      playBars = [];
      playBtn.appendChild(playTri);
    }
  };
  const setPlayColor = (clr: string): void => {
    playColor = clr;
    if (playTri) playTri.style.borderLeftColor = clr;
    for (const bar of playBars) bar.style.background = clr;
  };
  playBtn.addEventListener('pointerenter', () => setPlayColor('#000000'));
  playBtn.addEventListener('pointerleave', () => setPlayColor('#ffff80'));
  const playWrap = el('div', 'position:absolute;top:10px;left:250px;z-index:3;');
  playWrap.appendChild(playBtn);
  frame.appendChild(playWrap);

  // 8 个数位方块（左起为高位）与对应的位值标签
  const digits: HTMLDivElement[] = [];
  const labels: HTMLDivElement[] = [];
  for (let k = 0; k < DIGIT_MAX; k++) {
    const left = 265 - 35 * k;
    const dig = el(
      'div',
      `text-align:center;position:absolute;top:175px;left:${left}px;width:20px;height:20px;box-sizing:content-box;border:1px solid blue;padding:5px;color:black;background-color:#ddeeff;font:bold 16px/20px Arial,Tahoma,sans-serif;`,
      '0',
    );
    const txt = el(
      'div',
      `text-align:left;position:absolute;top:75px;left:${left - 26}px;width:200px;box-sizing:content-box;border:none;padding:5px;font:16px/20px Arial,Tahoma,sans-serif;transform:rotate(-50deg);`,
      '?',
    );
    digits[k] = dig;
    labels[k] = txt;
    frame.appendChild(dig);
    frame.appendChild(txt);
  }

  frame.appendChild(
    el('div', 'position:absolute;left:5px;bottom:3px;font:10px Arial,sans-serif;color:#555;', '© 2023 Rod Pierce v0.84'),
  );

  inner.appendChild(frame);
  fitScaled(box, inner, FRAME_W, FRAME_H);

  const drawBalls = (n: number): void => {
    let xPos = 320;
    let yPos = 200;
    n = Math.min(n, 200);
    for (let i = 0; i < n; i++) {
      g.beginPath();
      g.fillStyle = '#4488ff';
      g.arc(xPos, yPos, 5, 0, Math.PI * 2, true);
      g.closePath();
      g.fill();
      xPos += 12;
      if (xPos > 430) {
        xPos = 320;
        yPos -= 12;
      }
    }
  };

  const restart = (): void => {
    for (let i = 0; i < DIGIT_MAX; i++) {
      digits[i].textContent = '0';
      digits[i].style.backgroundColor = '#ddeeff';
      labels[i].innerHTML = `${Math.pow(base, i)} = <b>${base}<sup>${i}</sup></b>`;
    }
    numBalls = 0;
    prev = performance.now();
    g.clearRect(0, 0, W, H);
  };

  const incr = (n: number): void => {
    if (n > DIGIT_MAX) return;
    const div = digits[n - 1];
    let val = parseInt(div.textContent || '0', 16) + 1;
    if (val >= base) {
      val = 0;
      incr(n + 1);
    }
    div.style.backgroundColor = val === 0 ? '#ffff00' : '#ddeeff';
    div.textContent = val.toString(16).toUpperCase();
  };

  const incr1 = (): void => {
    incr(1);
    numBalls++;
    drawBalls(numBalls);
  };

  const anim = (): void => {
    if (!playQ) return;
    if (performance.now() - prev > 500) {
      incr1();
      prev = performance.now();
    }
    rafId = requestAnimationFrame(anim);
  };

  const startPlay = (): void => {
    prev = performance.now();
    if (playQ) return;
    playQ = true;
    renderPlay(true);
    anim();
  };

  const stopPlay = (): void => {
    playQ = false;
    cancelAnimationFrame(rafId);
    renderPlay(false);
  };

  const playToggle = (): void => {
    if (playQ) stopPlay();
    else startPlay();
  };

  const getExp = (): number => {
    let num = parseInt(baseInput.value.replace(/,/g, ''), 10);
    if (Number.isNaN(num)) num = 0;
    if (num > MAX) num = MAX;
    if (num < MIN) num = MIN;
    baseInput.value = String(num);
    return num;
  };

  const setBase = (num: number): void => {
    const n = Math.max(MIN, Math.min(num, MAX));
    baseInput.value = String(n);
    base = n;
    restart();
    startPlay();
  };

  const doBase = (num: number): void => {
    setBase(num);
  };

  const expUp = (): void => {
    const num = getExp();
    if (num < MAX) setBase(num + 1);
  };

  const expDn = (): void => {
    const num = getExp();
    if (num > MIN) setBase(num - 1);
  };

  baseInput.addEventListener('change', () => setBase(getExp()));
  baseInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      setBase(getExp());
    }
  });

  renderPlay(false);
  restart();
}

/* ---------------- 3. 手写时钟动画（原页 measure/images/clock-write.js v0.61） ---------------- */
// 原页 loadChars() 里的笔画坐标（这里只保留时钟用到的 0–9、冒号、空格）
const CLOCK_CHARS: Record<string, number[][]> = {
  '1': [[4, -13, 1], [11, -18], [15, -23], [13, -12], [12, -5], [11, 5]],
  '2': [[0, -15, 1], [5, -20], [11, -22], [15, -18], [14, -7], [8, 0], [1, 3], [9, 1], [15, 3], [22, 5]],
  '3': [[0, -13, 1], [7, -18], [13, -22], [17, -17], [14, -9], [8, -5], [14, -6], [20, -4], [17, 3], [12, 7], [5, 7], [0, 3]],
  '4': [[11, -21, 1], [8, -13], [7, -6], [4, -1], [0, 5], [5, 1], [12, -1], [20, -1], [14, -10, 1], [14, 2], [12, 9]],
  '5': [[7, -21, 1], [5, -10], [14, -10], [18, -5], [14, 2], [8, 6], [0, 3], [7, -21, 1], [12, -20], [18, -21]],
  '6': [[14, -21, 1], [11, -20], [5, -16], [3, -9], [0, -2], [1, 5], [7, 6], [12, 2], [15, -5], [9, -7], [3, -6]],
  '7': [[0, -21, 1], [8, -20], [20, -21], [18, -14], [13, -6], [8, -1], [4, 4]],
  '8': [[18, -21, 1], [11, -21], [5, -19], [6, -14], [11, -10], [15, -5], [15, 3], [9, 8], [3, 6], [0, 1], [5, -5], [10, -10], [16, -15], [19, -20], [11, -21]],
  '9': [[0, 6, 1], [5, 4], [9, 0], [13, -4], [16, -12], [19, -17], [16, -22], [9, -22], [5, -19], [4, -14], [8, -9], [13, -7]],
  '0': [[14, -18, 1], [9, -19], [4, -16], [1, -10], [0, -4], [1, 3], [5, 7], [10, 5], [16, 0], [17, -6], [18, -12], [14, -20]],
  ':': [[2, 0, 1], [0, 2], [2, 4], [4, 2], [2, 0], [2, -10, 1], [0, -12], [2, -14], [4, -12], [2, -10]],
  ' ': [[0, -9, 1], [0, -9]],
};

function buildClockWrite(box: Box): void {
  const W = 250;
  const H = 100;
  const FRAME_W = W + 2;
  const FRAME_H = H + 2;
  const inner = el('div', '');
  const frame = el(
    'div',
    `position:absolute;left:0;top:0;width:${FRAME_W}px;height:${FRAME_H}px;box-sizing:border-box;background:#fff;border:1px solid #000;border-radius:10px;`,
  );

  const can = el(
    'canvas',
    `z-index:1;position:absolute;left:0;top:0;width:${W}px;height:${H}px;border-radius:0;`,
  ) as HTMLCanvasElement;
  const ratio = 4;
  can.width = W * ratio;
  can.height = H * ratio;
  const g = can.getContext('2d')!;
  g.setTransform(ratio, 0, 0, ratio, 0, 0);

  const pencilEl = el(
    'img',
    `z-index:3;position:absolute;top:${H}px;left:0;pointer-events:none;`,
  ) as HTMLImageElement;
  pencilEl.src = '/images/style/pencil.gif';
  pencilEl.alt = '';
  const brushEl = el(
    'img',
    `z-index:3;position:absolute;top:${H}px;left:0;pointer-events:none;`,
  ) as HTMLImageElement;
  brushEl.src = '/images/style/paint-brush.gif';
  brushEl.alt = '';

  const ampmEl = el(
    'div',
    `font:20px Arial;color:#660066;position:absolute;left:0;bottom:15px;width:${W}px;text-align:center;visibility:hidden;`,
    'AM',
  );

  const ampmBtn = makeButton(
    '24 Hour',
    'z-index:2;position:absolute;left:1px;bottom:1px;font-size:11px;padding:2px 7px;',
    () => toggleampm(),
  );
  ampmBtn.classList.add('is-on');
  const secBtn = makeButton(
    'Seconds',
    'z-index:2;position:absolute;right:1px;bottom:1px;font-size:11px;padding:2px 7px;',
    () => togglesec(),
  );
  secBtn.classList.add('is-on');

  const copy = el(
    'div',
    `position:absolute;left:5px;bottom:3px;width:${W}px;text-align:center;font:9px Arial,sans-serif;color:#555;pointer-events:none;`,
    '© 2024 Rod Pierce v0.61',
  );

  frame.appendChild(can);
  frame.appendChild(pencilEl);
  frame.appendChild(brushEl);
  frame.appendChild(ampmBtn);
  frame.appendChild(secBtn);
  frame.appendChild(ampmEl);
  frame.appendChild(copy);
  inner.appendChild(frame);
  fitScaled(box, inner, FRAME_W, FRAME_H);

  let zoom = 1.2;
  let strokedQ = true;
  let ampmQ = false;
  let secQ = true;
  let playQ = true;
  let shapeNo = 0;
  let shapes: string[] = [];
  let queue: Array<[string, { x: number; y: number }]> = [];
  let timeStr = '';
  let lastTimeStr = '';

  // 原页 my.poss：时、分、秒各字符的 x 偏移
  const poss = [
    { x: 0, y: 0 },
    { x: 25, y: 0 },
    { x: 50, y: 0 },
    { x: 60, y: 0 },
    { x: 85, y: 0 },
    { x: 115, y: 0 },
    { x: 125, y: 0 },
    { x: 150, y: 0 },
  ];

  const getTimeStr = (): string => {
    const time = new Date();
    let hours: number | string = time.getHours();
    if (ampmQ) {
      if (hours > 12) hours -= 12;
      if (hours === 0) hours = '12';
      else if (hours < 10) hours = ' ' + hours;
    } else if (hours < 10) {
      hours = ' ' + hours;
    }
    let minutes = time.getMinutes().toString();
    if (minutes.length === 1) minutes = '0' + minutes;
    let seconds = time.getSeconds().toString();
    if (seconds.length === 1) seconds = '0' + seconds;
    if (secQ) return hours + ':' + minutes + ':' + seconds;
    return hours + ':' + minutes + '   ';
  };

  const toggleampm = (): void => {
    ampmQ = !ampmQ;
    if (ampmQ) {
      ampmBtn.classList.remove('is-on');
      ampmBtn.textContent = 'AM/PM';
      ampmEl.style.visibility = 'visible';
    } else {
      ampmBtn.classList.add('is-on');
      ampmBtn.textContent = '24 Hour';
      ampmEl.style.visibility = 'hidden';
    }
  };

  const togglesec = (): void => {
    secQ = !secQ;
    if (secQ) secBtn.classList.add('is-on');
    else secBtn.classList.remove('is-on');
  };

  const placeBrush = (typ: string, x: number, y: number): void => {
    if (typ === 'pencil') {
      pencilEl.style.left = `${Math.trunc(x)}px`;
      pencilEl.style.top = `${Math.trunc(y)}px`;
      pencilEl.style.visibility = 'visible';
      brushEl.style.visibility = 'hidden';
    } else if (typ === 'brush') {
      brushEl.style.left = `${Math.trunc(x)}px`;
      brushEl.style.top = `${Math.trunc(y) - 50}px`;
      brushEl.style.visibility = 'visible';
      pencilEl.style.visibility = 'hidden';
    } else {
      pencilEl.style.visibility = 'hidden';
      brushEl.style.visibility = 'hidden';
    }
  };

  // 把字符笔画点列展开成 line / curve3 形状序列（照原页 expandShapes）
  const expandShapes = (c: string, x0: number, y0: number): void => {
    let j = shapes.length;
    let x1 = 0;
    let x2 = 0;
    let x3 = 0;
    let y1 = 0;
    let y2 = 0;
    let y3 = 0;
    const charArr = CLOCK_CHARS[c];
    if (!charArr) return;
    let pnts = 0;
    for (let k = 0; k < charArr.length; k++) {
      if (charArr[k][2] === 1) {
        if (pnts > 1) {
          shapes[j] = `line_${(x2 + x3) / 2}_${(y2 + y3) / 2}_${x3}_${y3}`;
          j++;
        }
        pnts = 0;
      }
      x1 = x2;
      y1 = y2;
      x2 = x3;
      y2 = y3;
      x3 = charArr[k][0] + x0;
      y3 = charArr[k][1] + y0;
      pnts++;
      if (pnts === 2) {
        shapes[j] = `line_${x2}_${y2}_${(x2 + x3) / 2}_${(y2 + y3) / 2}`;
        j++;
      }
      if (pnts > 2) {
        shapes[j] = `curve3_${(x1 + x2) / 2}_${(y1 + y2) / 2}_${x2}_${y2}_${(x2 + x3) / 2}_${(y2 + y3) / 2}`;
        j++;
      }
      if (pnts > 1) {
        shapes[j] = `line_${(x2 + x3) / 2}_${(y2 + y3) / 2}_${x3}_${y3}`;
        j++;
      }
    }
  };

  const drawIt = (shapeStr: string): void => {
    const shapeData = shapeStr.split('_');
    const shapeType = shapeData[0];
    if (shapeType !== 'curve3' && !strokedQ) {
      g.stroke();
      strokedQ = true;
    }
    if (shapeType === 'line') {
      g.beginPath();
      g.moveTo(Number(shapeData[1]) * zoom, Number(shapeData[2]) * zoom);
      g.lineTo(Number(shapeData[3]) * zoom, Number(shapeData[4]) * zoom);
      placeBrush('pencil', Number(shapeData[3]) * zoom, Number(shapeData[4]) * zoom);
      strokedQ = false;
    } else if (shapeType === 'rect') {
      g.beginPath();
      g.fillStyle = 'white';
      g.rect(
        Number(shapeData[1]) * zoom,
        Number(shapeData[2]) * zoom,
        Number(shapeData[3]) * zoom,
        Number(shapeData[4]) * zoom,
      );
      g.fill();
    } else if (shapeType === 'curve3') {
      if (!strokedQ) {
        g.beginPath();
        g.moveTo(Number(shapeData[1]) * zoom, Number(shapeData[2]) * zoom);
      } else {
        g.lineTo(Number(shapeData[1]) * zoom, Number(shapeData[2]) * zoom);
      }
      g.quadraticCurveTo(
        Number(shapeData[3]) * zoom,
        Number(shapeData[4]) * zoom,
        Number(shapeData[5]) * zoom,
        Number(shapeData[6]) * zoom,
      );
      g.stroke();
    }
  };

  const anim = (): void => {
    if (!playQ) return;
    if (!document.body.contains(can)) return;
    if (shapeNo < shapes.length) {
      drawIt(shapes[shapeNo]);
      shapeNo++;
    } else {
      g.stroke();
      if (queue.length > 0) {
        while (queue.length > 100) queue.pop();
        const item = queue.shift()!;
        shapeNo = 0;
        const x = 15 + item[1].x;
        const y = 34 + item[1].y;
        shapes = [];
        shapes.push(`rect_${x - 1}_${y - 29}_${24}_${40}`);
        expandShapes(item[0], x, y);
      } else {
        lastTimeStr = timeStr;
        timeStr = getTimeStr();
        if (timeStr !== lastTimeStr) {
          for (let i = 0; i < timeStr.length; i++) {
            if (timeStr[i] !== lastTimeStr[i]) queue.push([timeStr[i], poss[i]]);
          }
          if (ampmQ) ampmEl.textContent = new Date().getHours() < 12 ? 'AM' : 'PM';
        }
      }
    }
    requestAnimationFrame(anim);
  };

  const startIt = (): void => {
    const t = getTimeStr();
    queue = [];
    for (let i = 0; i < t.length; i++) queue.push([t[i], poss[i]]);
    shapeNo = 0;
    g.clearRect(0, 0, W, H);
    g.lineWidth = 1.9;
    g.strokeStyle = 'blue';
    anim();
  };

  timeStr = getTimeStr();
  lastTimeStr = '';
  startIt();
}

/* ---------------- 4. 斐波那契比值表（原页 numbers/images/fibo.js v0.5） ---------------- */
function buildFibonacciBlocks(box: Box): void {
  const W = 490;
  const H = 420;
  const inner = el('div', '');
  const main = el(
    'div',
    'position:absolute;left:0;top:0;width:490px;height:420px;box-sizing:border-box;padding-top:8px;border:none;border-radius:9px;font-family:Arial,"Microsoft YaHei",sans-serif;color:#000;',
  );

  const row = el('div', 'text-align:center;font-size:16px;line-height:24px;');
  const inputStyle =
    'width:120px;box-sizing:border-box;padding:2px 4px;font:16px Arial,"Microsoft YaHei",sans-serif;text-align:center;border:1px solid #999;border-radius:3px;background:#fff;color:#000;';
  const aInput = el('input', inputStyle) as HTMLInputElement;
  aInput.type = 'text';
  aInput.autocomplete = 'off';
  aInput.value = '0';
  aInput.setAttribute('aria-label', '起始数 a');
  const bInput = el('input', inputStyle) as HTMLInputElement;
  bInput.type = 'text';
  bInput.autocomplete = 'off';
  bInput.value = '1';
  bInput.setAttribute('aria-label', '起始数 b');
  row.appendChild(aInput);
  row.appendChild(document.createTextNode(' 和 '));
  row.appendChild(bInput);

  const result = el('div', 'margin-top:20px;text-align:center;');

  const copy = el(
    'div',
    'position:absolute;left:5px;bottom:3px;font:0.7rem Arial,sans-serif;color:#d98a2b;',
    '© 2025 Rod Pierce v0.5',
  );

  main.appendChild(row);
  main.appendChild(result);
  main.appendChild(copy);
  inner.appendChild(main);
  fitScaled(box, inner, W, H);

  const formatNum = (n: number): string => {
    if (Number.isInteger(n)) return String(n);
    return n.toFixed(6).replace(/\.?0+$/, '');
  };

  const update = (): void => {
    let a = parseFloat(aInput.value);
    let b = parseFloat(bInput.value);
    if (Number.isNaN(a) || Number.isNaN(b)) return;

    const table = el(
      'table',
      'margin:0 auto;border-collapse:collapse;font:15px Arial,"Microsoft YaHei",sans-serif;',
    );
    const headRow = document.createElement('tr');
    for (const head of ['a', 'b', 'b / a']) {
      headRow.appendChild(el('th', 'border:1px solid #ccc;padding:4px;', head));
    }
    table.appendChild(headRow);
    for (let i = 0; i < 11; i++) {
      const rat = b / a;
      const tr = document.createElement('tr');
      for (const val of [a, b, rat]) {
        tr.appendChild(el('td', 'border:1px solid #ccc;padding:4px;', formatNum(val)));
      }
      table.appendChild(tr);
      const c = a + b;
      a = b;
      b = c;
    }
    result.innerHTML = '';
    result.appendChild(table);
    result.appendChild(
      el(
        'div',
        'font:15px Arial,"Microsoft YaHei",sans-serif;',
        '……依此类推（只显示 6 位小数）',
      ),
    );
  };

  aInput.addEventListener('input', update);
  bInput.addEventListener('input', update);
  update();
}

/* ---------------- 5. 黄金比例滑块（原页 numbers/images/golden-ratio.js v0.91） ---------------- */
function buildGoldenRatio(box: Box): void {
  const FW = 444;
  const FH = 582;
  const W = 440;
  const PHI = 1.6180339887498948482;
  const aClr = '#0000ff';
  const bClr = '#FF8C00';
  const tClr = '#000088';
  const goldClr = '#FFD700';
  const notClr = '#778899';
  const blue1 = '#d3def0';
  const btnStyle =
    'text-align:center;margin:2px;padding:0 8px;text-decoration:none;font:bold 16px/28px Arial,"Microsoft YaHei",sans-serif;color:#4a62d9;border:1px solid #4a62d9;border-radius:0.6rem;cursor:pointer;background:linear-gradient(to top right,#d3def0 0%,#d3def0 30%,#b0c3e8 100%);outline:none;user-select:none;';

  let landQ = true;

  const inner = el('div', '');
  const frame = el(
    'div',
    `position:absolute;left:0;top:0;width:${FW}px;height:${FH}px;box-sizing:border-box;border:2px solid ${blue1};border-radius:1.5rem;background:#fff;font:16px Verdana,Arial,"Microsoft YaHei",sans-serif;color:#000;user-select:none;`,
  );

  const numInput = el(
    'input',
    'position:absolute;left:170px;top:6px;width:100px;height:32px;box-sizing:border-box;text-align:center;margin-bottom:2px;border:2px inset #4a62d9;border-radius:0.6rem;padding:3px;outline:none;font:1.2rem Arial,"Microsoft YaHei",sans-serif;background-color:#b0c3e8;color:#000;',
  ) as HTMLInputElement;
  numInput.type = 'text';
  numInput.autocomplete = 'off';
  numInput.value = '100';
  numInput.setAttribute('aria-label', '总长');
  frame.appendChild(numInput);

  const arrowsCan = el(
    'canvas',
    'position:absolute;left:0;top:40px;width:440px;height:52px;border-radius:0;',
  ) as HTMLCanvasElement;
  arrowsCan.width = 440 * 2;
  arrowsCan.height = 52 * 2;
  const gArrows = arrowsCan.getContext('2d')!;
  gArrows.setTransform(2, 0, 0, 2, 0, 0);
  frame.appendChild(arrowsCan);

  const slider = el(
    'input',
    'position:absolute;left:13px;top:96px;width:414px;height:17px;z-index:2;margin:0;border:none;',
  ) as HTMLInputElement;
  slider.type = 'range';
  slider.min = '0';
  slider.max = '100';
  slider.step = '.01';
  slider.value = '72';
  slider.setAttribute('aria-label', '调整长段比例');
  frame.appendChild(slider);

  const ctrlStyle =
    'position:absolute;top:124px;height:50px;width:170px;padding:0.3rem;box-sizing:content-box;border-radius:0.6rem;background:linear-gradient(to bottom right,#eef1f8 0%,#d3def0 100%);';
  const box1 = el('div', ctrlStyle + 'left:38px;');
  const box2 = el('div', ctrlStyle + 'left:222px;');

  const f2tEl = el('div', `position:absolute;left:10px;top:5px;min-width:60px;text-align:center;color:${tClr};`);
  const f2aEl = el(
    'div',
    `position:absolute;left:10px;top:29px;min-width:60px;text-align:center;color:${aClr};border-top:2px solid darkblue;`,
  );
  const f2El = el(
    'div',
    `position:absolute;left:100px;top:14px;text-align:center;font-size:1.2em;color:${tClr};`,
  );
  box1.appendChild(f2tEl);
  box1.appendChild(f2aEl);
  box1.appendChild(el('div', 'position:absolute;left:80px;top:19px;text-align:center;font:bold 13pt Arial,sans-serif;', '='));
  box1.appendChild(f2El);

  const f1aEl = el('div', `position:absolute;left:10px;top:5px;min-width:60px;text-align:center;color:${aClr};`);
  const f1bEl = el(
    'div',
    `position:absolute;left:10px;top:29px;min-width:60px;text-align:center;color:${bClr};border-top:2px solid darkblue;`,
  );
  const f1El = el(
    'div',
    `position:absolute;left:100px;top:14px;text-align:center;font-size:1.2em;color:${aClr};`,
  );
  box2.appendChild(f1aEl);
  box2.appendChild(f1bEl);
  box2.appendChild(el('div', 'position:absolute;left:80px;top:19px;text-align:center;font:bold 13pt Arial,sans-serif;', '='));
  box2.appendChild(f1El);
  frame.appendChild(box1);
  frame.appendChild(box2);

  const instrRow = el('div', 'position:absolute;left:0;top:190px;width:440px;text-align:center;line-height:1.4;');
  const instr = el('span', `display:inline-block;width:165px;vertical-align:middle;color:${notClr};`);
  const phiBtn = makeButton('\u00a0=\u00a0', btnStyle + 'vertical-align:middle;z-index:2;', () => makePhi());
  instrRow.appendChild(instr);
  instrRow.appendChild(phiBtn);
  frame.appendChild(instrRow);

  const landRow = el('div', 'position:absolute;left:0;top:242px;width:440px;text-align:center;');
  const landBtn = makeButton('横向', btnStyle + 'z-index:2;', () => toggleLand());
  landRow.appendChild(landBtn);
  frame.appendChild(landRow);

  const rectWrap = el('div', 'position:absolute;left:0;top:282px;width:440px;height:250px;');
  const rectCan = el(
    'canvas',
    'position:absolute;left:0;top:0;width:440px;height:250px;border-radius:0;',
  ) as HTMLCanvasElement;
  rectCan.width = 440 * 2;
  rectCan.height = 250 * 2;
  const gRect = rectCan.getContext('2d')!;
  gRect.setTransform(2, 0, 0, 2, 0, 0);
  const outStyle =
    'position:absolute;color:#000;background-color:#f6f2e2;border:1px solid #b0c3e8;border-radius:0.6rem;padding:3px;font:1.2rem Arial,"Microsoft YaHei",sans-serif;text-align:center;';
  const rectw = el('div', outStyle);
  const recth = el('div', outStyle);
  rectWrap.appendChild(rectCan);
  rectWrap.appendChild(rectw);
  rectWrap.appendChild(recth);
  frame.appendChild(rectWrap);

  frame.appendChild(
    el(
      'div',
      'position:absolute;left:0;top:538px;width:440px;text-align:center;font-size:0.7rem;',
      '注意：只显示前几位数字',
    ),
  );
  frame.appendChild(
    el(
      'div',
      'position:absolute;left:0;top:556px;width:440px;text-align:center;font:0.7rem Arial,sans-serif;color:#6600cc;',
      '© 2021 MathsIsFun.com v0.91',
    ),
  );

  inner.appendChild(frame);
  fitScaled(box, inner, FW, FH);

  const fmt = (num: number, digits = 15): number | string => {
    if (num === Number.POSITIVE_INFINITY) return 'undefined';
    if (num === Number.NEGATIVE_INFINITY) return 'undefined';
    const n = Number(num.toPrecision(digits));
    return Math.abs(n) < 1e-15 ? 0 : n;
  };

  const setDiv = (target: HTMLElement, txt: string, x: number, y: number): void => {
    target.style.left = `${x}px`;
    target.style.top = `${y}px`;
    target.textContent = txt;
  };

  const drawArrow = (
    g: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    totLen: number,
    shaftHt: number,
    headLen: number,
    headHt: number,
    angle: number,
    sweep = 0,
    invertQ = false,
  ): void => {
    const pts: Array<[number, number]> = [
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
  };

  const go = (): void => {
    let v = Number(slider.value) / 100;
    const drawScale = 400;
    let phiQ = false;
    if (Math.abs(v - (PHI - 1)) < 0.002) {
      v = PHI - 1;
      phiQ = true;
    }

    const showScale = numInput.value;
    const t = String(showScale);
    const a = fmt(v * Number(showScale), 4);
    const b = fmt(Number(showScale) - Number(a), 4);

    f1aEl.textContent = String(a);
    f1bEl.textContent = String(b);
    let f1: number | string = fmt(v / (1 - v), 4);
    if (f1 === Number.POSITIVE_INFINITY) f1 = 'Undefined';
    f1El.textContent = String(f1);

    f2tEl.textContent = t;
    f2aEl.textContent = String(a);
    let f2: number | string = fmt(1 / v, 4);
    if (f2 === Number.POSITIVE_INFINITY) f2 = 'Undefined';
    f2El.textContent = String(f2);

    if (phiQ) {
      f1El.style.color = goldClr;
      f2El.style.color = goldClr;
      instr.style.color = goldClr;
      instr.innerHTML = '它们是一样的！<br>这就是黄金比例！';
    } else {
      f1El.style.color = notClr;
      f2El.style.color = notClr;
      instr.style.color = notClr;
      instr.innerHTML = '试着让<br>这两个比值相同。';
    }

    // 画黄金矩形
    gRect.clearRect(0, 0, W, 250);
    const rectX = 80;
    const rectY = 4;
    if (phiQ) {
      gRect.strokeStyle = goldClr;
      gRect.fillStyle = '#f1f1be';
    } else {
      gRect.strokeStyle = '#000000';
      gRect.fillStyle = '#bbddff';
    }
    gRect.beginPath();
    gRect.font = 'bold 11pt Verdana';
    gRect.lineWidth = 3;
    if (landQ) {
      const wd = 240;
      const ht = wd * v;
      gRect.rect(100, rectY, wd, ht);
      gRect.stroke();
      gRect.fill();
      setDiv(rectw, t, rectX + wd / 2, rectY + 5);
      setDiv(recth, String(a), 103, rectY + ht / 2 - 10);
    } else {
      const ht = 240;
      const wd = ht * v;
      gRect.rect((W - wd) / 2, rectY, wd, ht);
      gRect.stroke();
      gRect.fill();
      setDiv(rectw, t, W / 2 - 20, rectY + 5);
      setDiv(recth, String(fmt(Number(t) / v, 4)), (W - wd) / 2 + 3, rectY + 110);
    }

    // 画箭头尺
    gArrows.clearRect(0, 0, W, 52);
    const abHt = 30;
    const tHt = 8;
    const lt = 20;

    // a
    gArrows.lineWidth = 2;
    gArrows.strokeStyle = aClr;
    gArrows.fillStyle = aClr;
    gArrows.beginPath();
    gArrows.moveTo(lt, abHt);
    gArrows.lineTo(lt + v * drawScale, abHt);
    drawArrow(gArrows, lt, abHt, 20, 2, 20, 10, Math.PI);
    drawArrow(gArrows, lt + v * drawScale, abHt, 20, 2, 20, 10, 0);
    gArrows.stroke();
    gArrows.fill();
    gArrows.font = '12pt Verdana';
    gArrows.fillText(String(a), (v / 2) * drawScale, abHt + 20);

    // b
    gArrows.lineWidth = 2;
    gArrows.strokeStyle = bClr;
    gArrows.fillStyle = bClr;
    gArrows.beginPath();
    gArrows.moveTo(lt + v * drawScale, abHt);
    gArrows.lineTo(lt + drawScale, abHt);
    drawArrow(gArrows, lt + v * drawScale, abHt, 20, 2, 20, 10, Math.PI);
    drawArrow(gArrows, lt + drawScale, abHt, 20, 2, 20, 10, 0);
    gArrows.stroke();
    gArrows.fill();
    gArrows.font = '12pt Verdana';
    gArrows.fillText(String(b), ((v + 1) / 2) * drawScale, abHt + 20);

    // c（全长）
    gArrows.lineWidth = 2;
    gArrows.strokeStyle = tClr;
    gArrows.fillStyle = tClr;
    gArrows.beginPath();
    gArrows.moveTo(lt, tHt);
    gArrows.lineTo(lt + drawScale, tHt);
    drawArrow(gArrows, lt, tHt, 20, 2, 20, 10, Math.PI);
    drawArrow(gArrows, lt + drawScale, tHt, 20, 2, 20, 10, 0);
    gArrows.stroke();
    gArrows.fill();
  };

  const makePhi = (): void => {
    slider.value = String((PHI - 1) * 100);
    go();
  };

  const toggleLand = (): void => {
    landQ = !landQ;
    landBtn.textContent = landQ ? '横向' : '纵向';
    go();
  };

  numInput.addEventListener('input', go);
  numInput.addEventListener('change', go);
  slider.addEventListener('input', go);
  slider.addEventListener('change', go);

  go();
}

export function initNumerationWidget(box: HTMLElement, kind: string): boolean {
  if (kind === 'roman-converter') {
    buildRomanConverter(box);
    return true;
  }
  if (kind === 'number-odometer') {
    buildNumberOdometer(box);
    return true;
  }
  if (kind === 'clock-write') {
    buildClockWrite(box);
    return true;
  }
  if (kind === 'fibonacci-blocks') {
    buildFibonacciBlocks(box);
    return true;
  }
  if (kind === 'golden-ratio') {
    buildGoldenRatio(box);
    return true;
  }
  return false;
}
