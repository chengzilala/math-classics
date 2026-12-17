// 物理 · 波与电章节的原页交互小部件（原生 DOM / Canvas 重写，支持鼠标与触屏）
// 对应原页脚本：
//   physics/images/waves.js（v0.61）→ waves-anim
//   algebra/images/wave-sine.js（v0.84）→ wave-sine
//   physics/images/magnet-wire.js（v0.78）→ magnet-wire
//   physics/images/em-spectrum.js（v0.65）→ em-spectrum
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
  invertQ?: boolean,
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

/** 原页圆形播放/暂停按钮（.playBtn，36px） */
function playBtn36(onClick: () => void): { btn: HTMLButtonElement; setPaused: (paused: boolean) => void } {
  const w = 36;
  const btn = el(
    'button',
    `display:inline-block;position:relative;width:${w}px;height:${w}px;margin-right:${w * 0.2}px;padding:.6em;border:0 solid rgba(208,208,248,1);border-radius:10em;background:linear-gradient(#fff, #ccf), #c9c5c9;cursor:pointer;box-sizing:content-box;`,
  ) as HTMLButtonElement;
  btn.type = 'button';
  const tri = el(
    'span',
    `position:absolute;left:${w * 0.36}px;top:${w * 0.22}px;width:0;height:0;border:${w * 0.3}px solid transparent;border-left-width:${w * 0.4}px;border-left-color:blue;`,
  );
  const bar1 = el(
    'span',
    `position:absolute;left:${w * 0.29}px;top:${w * 0.28}px;width:${w * 0.19}px;height:${w * 0.47}px;background-color:blue;`,
  );
  const bar2 = el(
    'span',
    `position:absolute;left:${w * 0.54}px;top:${w * 0.28}px;width:${w * 0.19}px;height:${w * 0.47}px;background-color:blue;`,
  );
  btn.append(tri, bar1, bar2);
  const setPaused = (paused: boolean) => {
    tri.style.display = paused ? 'block' : 'none';
    bar1.style.display = paused ? 'none' : 'block';
    bar2.style.display = paused ? 'none' : 'block';
  };
  btn.addEventListener('click', onClick);
  return { btn, setPaused };
}

/* ---------------- 波：纵波/横波粒子动画（原页 waves.js v0.61） ---------------- */
function buildWavesAnim(box: Box): void {
  const W = 440;
  const H = 185;
  const inner = el('div', 'background:#fff;');

  const typeWrap = el('div', 'z-index:11;position:absolute;top:5px;left:3px;font:14px Arial;');
  typeWrap.appendChild(el('span', '', 'Wave Type: '));
  const typeSel = el(
    'select',
    'font:15px Arial;color:#6600cc;background:rgba(200,220,256,0.7);padding:1px;border-radius:6px;',
  ) as HTMLSelectElement;
  ['Longitudinal', 'Transverse', 'Both'].forEach((o) => {
    const opt = el('option', 'height:18px;', o);
    opt.value = o;
    typeSel.appendChild(opt);
  });
  typeWrap.appendChild(typeSel);
  inner.appendChild(typeWrap);

  const clrWrap = el('div', 'z-index:11;position:absolute;top:5px;left:190px;font:14px Arial;');
  clrWrap.appendChild(el('span', '', 'Color: '));
  const clrSel = el(
    'select',
    'font:15px Arial;color:#6600cc;background:rgba(200,220,256,0.7);padding:1px;border-radius:6px;',
  ) as HTMLSelectElement;
  ['Blue', 'Multi'].forEach((o) => {
    const opt = el('option', 'height:18px;', o);
    opt.value = o;
    clrSel.appendChild(opt);
  });
  clrWrap.appendChild(clrSel);
  inner.appendChild(clrWrap);

  let playQ = true;
  let frame = 0;
  const { btn, setPaused } = playBtn36(() => {
    if (playQ) {
      playQ = false;
      setPaused(true);
    } else {
      playQ = true;
      setPaused(false);
      requestAnimationFrame(anim);
    }
  });
  setPaused(true); // 原页初始按钮 class="play"（显示三角形），动画同时播放
  const playWrap = el('div', 'position:absolute;top:2px;right:1px;z-index:10;');
  playWrap.appendChild(btn);
  inner.appendChild(playWrap);

  inner.appendChild(
    el('div', 'position:absolute;right:1px;top:170px;z-index:10;font:10px arial;color:#6600cc;', '© 2022 Rod Pierce  v0.61'),
  );

  const can = el(
    'canvas',
    `position:absolute;left:0;top:0;z-index:2;border:none;width:${W}px;height:170px;`,
  ) as HTMLCanvasElement;
  can.width = W * 2;
  can.height = 170 * 2;
  const g = can.getContext('2d')!;
  g.setTransform(2, 0, 0, 2, 0, 0);
  inner.appendChild(can);

  const clrs = [
    ['Blue', '#0000FF'],
    ['Red', '#FF0000'],
    ['Green', '#00cc00'],
    ['Orange', '#FFA500'],
    ['Slate Blue', '#6A5ACD'],
    ['Lime', '#00FF00'],
    ['Spring Green', '#00FF7F'],
    ['Teal', '#008080'],
    ['Gold', '#ffd700'],
    ['Med Purple', '#aa00aa'],
    ['Light Blue', '#ADD8E6'],
    ['Navy', '#000080'],
    ['Purple', '#800080'],
    ['Dark SeaGreen', '#8FBC8F'],
  ];

  let type = 'longitudinal';
  let clrType = 'blue';
  const nx = 31;
  const ny = 6;
  const gap = 15;
  const radius = 5;

  type Ball = { x: number; y: number; midx: number; midy: number; clr: string };
  let balls: Ball[] = [];

  const ballsMake = () => {
    balls = [];
    for (let i = 0; i < ny; i++) {
      for (let j = 0; j < nx; j++) {
        const ball: Ball = {
          x: j * gap - 3,
          y: 70 + i * gap,
          midx: j * gap - 3,
          midy: 70 + i * gap,
          clr: 'blue',
        };
        if (clrType === 'multi') {
          ball.clr = clrs[Math.floor(Math.random() * clrs.length)][1];
        }
        balls.push(ball);
      }
    }
  };

  const ballsMove = () => {
    const r = gap * 0.8;
    for (const ball of balls) {
      const a = 2 * Math.PI * (1 - frame / 100);
      if (type === 'longitudinal') {
        ball.x = ball.midx + Math.sin(a + ball.midx / 30) * r;
      } else if (type === 'transverse') {
        ball.y = ball.midy + Math.sin(a + ball.midx / 30) * r;
      } else if (type === 'both') {
        const cosa = Math.cos(a + ball.midx / 30);
        const sina = Math.sin(a + ball.midx / 30);
        ball.x = ball.midx + r * cosa;
        ball.y = ball.midy + r * sina;
      }
    }
  };

  const ballsDraw = () => {
    g.clearRect(0, 0, W, 170);
    for (const ball of balls) {
      g.beginPath();
      g.fillStyle = ball.clr;
      g.arc(ball.x, ball.y, radius, 0, Math.PI * 2, true);
      g.fill();
      g.closePath();
    }
  };

  let anim = () => {};
  anim = () => {
    frame = (frame + 1) % 100;
    ballsMove();
    ballsDraw();
    if (playQ) requestAnimationFrame(anim);
  };

  typeSel.addEventListener('change', () => {
    type = typeSel.options[typeSel.selectedIndex].text.toLowerCase();
    ballsMake();
  });
  clrSel.addEventListener('change', () => {
    clrType = clrSel.options[clrSel.selectedIndex].text.toLowerCase();
    ballsMake();
  });

  ballsMake();
  requestAnimationFrame(anim);
  fitScaled(box, inner, W, H);
}

/* ---------------- 波长、频率与振幅（原页 algebra/images/wave-sine.js v0.84，mode=std） ---------------- */
function buildWaveSine(box: Box): void {
  const W = 600;
  const H = 380;
  const inner = el('div', 'background:#fff;');

  const can = el('canvas', 'display:block;width:600px;height:210px;z-index:1;') as HTMLCanvasElement;
  can.width = 1200;
  can.height = 420;
  const g = can.getContext('2d')!;
  g.setTransform(2, 0, 0, 2, 0, 0);
  inner.appendChild(can);

  const circleX = 480;
  const circleY = 110;
  const graphLt = 10;
  const graphWd = 330;
  const graphTp = 10;
  const graphHt = 200;

  let wlen = 100;
  let freq = 20;
  let amp = 80;
  let circleRad = 80;
  let degrees = 0;
  let angle = 0;
  let playQ = true;
  let tThen = Date.now();

  const descr = el(
    'span',
    'position:relative;display:inline-block;margin:5px 5px 10px 5px;width:390px;',
  );

  const setWlen = (raw: number) => {
    let v = raw * 2 + 1;
    v = Number(Math.pow(10, v).toPrecision(3));
    v *= 2;
    wlen = v;
    return v;
  };
  const setFreq = (raw: number) => {
    let v = raw * 2 - 1;
    v = Number(Math.pow(10, v).toPrecision(2));
    freq = v;
    return v;
  };
  const setAmp = (raw: number) => {
    const v = (raw * 100).toPrecision(3);
    amp = Number(v);
    circleRad = amp;
    return v;
  };

  const doDescr = () => {
    descr.innerHTML =
      'Wave Speed = ' + wlen + 'm &times; ' + freq + '/s = ' + (freq * wlen).toPrecision(4) + ' m/s';
  };

  type Prop = {
    label: string;
    color: string;
    def: number;
    apply: (v: number) => string;
  };
  const props: Prop[] = [
    { label: 'Amplitude', color: '#0000ff', def: 0.8, apply: setAmp },
    { label: 'Wavelength', color: '#6600cc', def: 0.6, apply: setWlen },
    { label: 'Frequency', color: 'orangered', def: 0.35, apply: setFreq },
  ];

  for (const p of props) {
    const row = el(
      'div',
      `margin:6px auto;padding:3px;width:390px;border-radius:9px;font:20px Arial;box-shadow:0px 0px 6px 0px ${p.color};`,
    );
    row.appendChild(
      el(
        'div',
        `display:inline-block;font:15px Arial;color:${p.color};width:100px;text-align:right;`,
        `${p.label}:`,
      ),
    );
    const slider = el('input', 'z-index:2;width:200px;height:10px;border:none;') as HTMLInputElement;
    slider.type = 'range';
    slider.min = '0';
    slider.max = '1';
    slider.step = '.01';
    slider.setAttribute('aria-label', p.label);
    const valDiv = el(
      'div',
      `display:inline-block;width:50px;font:20px Arial;color:${p.color};text-align:center;`,
    );
    slider.addEventListener('input', () => {
      valDiv.textContent = p.apply(Number(slider.value));
      doDescr();
    });
    slider.addEventListener('change', () => {
      valDiv.textContent = p.apply(Number(slider.value));
      doDescr();
    });
    row.appendChild(slider);
    row.appendChild(valDiv);
    inner.appendChild(row);
    // 原页：设默认值后立即执行一次 onXChg
    slider.value = String(p.def);
    valDiv.textContent = p.apply(p.def);
  }
  inner.appendChild(descr);
  doDescr();

  const { btn, setPaused } = playBtn36(() => {
    if (playQ) {
      playQ = false;
      setPaused(true);
    } else {
      playQ = true;
      setPaused(false);
      tThen = Date.now();
      anim();
    }
  });
  setPaused(false); // 原页 init 里调用 playToggle() → 初始显示暂停条
  const playWrap = el('div', 'position:absolute;top:2px;right:1px;z-index:10;');
  playWrap.appendChild(btn);
  inner.appendChild(playWrap);

  inner.appendChild(
    el(
      'div',
      'position:absolute;left:5px;bottom:3px;font:10px arial;color:#6600cc;',
      '© 2021 MathsIsFun.com  v0.84',
    ),
  );

  const drawAngle = () => {
    const sinClr = '#44dd44';
    const cirClr = '#ff00ff';
    const lowClr = '#aaaaaa';

    const angleSnap = Math.floor((angle * 180) / Math.PI);
    angle = (angleSnap * Math.PI) / 180;

    const cX = Math.cos(angle) * circleRad;
    const cY = -Math.sin(angle) * circleRad;

    g.lineJoin = 'round';

    // radius
    g.beginPath();
    g.lineWidth = 2;
    g.strokeStyle = lowClr;
    g.moveTo(circleX, circleY);
    g.lineTo(circleX + cX, circleY + cY);
    g.stroke();

    // axes
    g.beginPath();
    g.lineWidth = 1;
    g.strokeStyle = cirClr;
    g.moveTo(circleX, circleY + circleRad + 10);
    g.lineTo(circleX, circleY - circleRad - 10);
    g.moveTo(circleX + circleRad + 10, circleY);
    g.lineTo(circleX - circleRad - 10, circleY);
    g.stroke();

    // sin（绿色竖线）
    g.beginPath();
    g.lineWidth = 2;
    g.strokeStyle = sinClr;
    g.moveTo(circleX + cX, circleY);
    g.lineTo(circleX + cX, circleY + cY);
    g.stroke();
    g.closePath();

    // connect（把圆周上的点连到波形右端）
    g.beginPath();
    g.lineWidth = 1;
    g.strokeStyle = '#ffaa77';
    g.moveTo(circleX + cX, circleY + cY);
    g.lineTo(circleX - 140, circleY + cY);
    g.arc(circleX - 140, circleY + cY, 4, 0, Math.PI * 2);
    g.stroke();
    g.closePath();
  };

  const drawRing = () => {
    g.fillStyle = '#FF0000';
    g.arc(circleX, circleY, circleRad, 0, 2 * Math.PI);
    g.stroke();
  };

  const drawSine = () => {
    // graph box
    g.beginPath();
    g.lineWidth = 1;
    g.strokeStyle = '#ffa500';
    g.rect(graphLt, graphTp, graphWd, graphHt);
    g.moveTo(graphLt, circleY);
    g.lineTo(graphLt + graphWd, circleY);
    g.stroke();
    g.closePath();

    g.beginPath();
    g.lineWidth = 2;
    g.strokeStyle = '#ff4444';

    const mult = 8.6 / wlen;
    const shift = angle - mult * (graphLt + graphWd - 1) + Math.PI;

    for (let i = graphLt; i < graphLt + graphWd; i++) {
      const sine = Math.sin(mult * i + shift);
      const yPos = sine * circleRad + circleY;
      g.lineTo(i, yPos);
    }
    g.stroke();
    g.closePath();
  };

  const update = () => {
    g.clearRect(0, 0, W, 210);
    drawAngle();
    drawRing();
    drawSine();
  };

  const anim = () => {
    if (!playQ) return;
    const tNow = Date.now();
    const elapsed = tNow - tThen;
    tThen = tNow;
    degrees += (360 / 1000) * freq * elapsed;
    if (degrees > 360) degrees -= 360;
    angle = (degrees / 180) * Math.PI;
    update();
    requestAnimationFrame(anim);
  };

  update();
  requestAnimationFrame(anim);
  fitScaled(box, inner, W, H);
}

/* ---------------- 电：磁铁经过导线（原页 physics/images/magnet-wire.js v0.78） ---------------- */
function buildMagnetWire(box: Box): void {
  const W = 360;
  const H = 230; // 原页 wrap min-height: h(130) + 100
  const w = 360;
  const h = 130;
  const ratio = 3;
  const inner = el('div', 'background:#fff;');

  const can1 = el('canvas', 'position:absolute;left:0;top:0;z-index:2;border:none;') as HTMLCanvasElement;
  const can2 = el('canvas', 'position:absolute;left:0;top:0;z-index:3;border:none;') as HTMLCanvasElement;
  for (const c of [can1, can2]) {
    c.width = w * ratio;
    c.height = h * ratio;
    c.style.width = `${w}px`;
    c.style.height = `${h}px`;
  }
  inner.append(can1, can2);
  const g1 = can1.getContext('2d')!;
  g1.setTransform(ratio, 0, 0, ratio, 0, 0);
  const g2 = can2.getContext('2d')!;
  g2.setTransform(ratio, 0, 0, ratio, 0, 0);

  const moveBtn = el(
    'button',
    'position:absolute;left:0;top:4px;font:15px Arial;height:24px;vertical-align:middle;z-index:10;cursor:pointer;',
    'Move',
  ) as HTMLButtonElement;
  moveBtn.type = 'button';
  inner.appendChild(moveBtn);

  const magImg = el('img', 'position:absolute;left:80px;top:-60px;z-index:5;cursor:pointer;') as HTMLImageElement;
  magImg.src = '/images/physics/magnet2.svg';
  magImg.alt = 'magnet';
  inner.appendChild(magImg);

  const xStt = 0;
  const xFin = w;
  const yStt = 60;
  const yFin = 110;
  const atomRad = 7;

  type Pt = { x: number; y: number; n: number };
  type Move = [number, number, number, number, number];
  let pts: Pt[] = [];
  let moves: Move[] = [];
  let mag = 0;
  const magYMin = -60;
  const magYMax = 120;
  let magY = magYMin;

  const drawsoftCircle = (x: number, y: number, r: number, wd: number) => {
    const widths = [1, 0.8, 0.6, 0.4, 0.2];
    const alphas = [0.2, 0.4, 0.6, 0.8, 1];
    const a = 0.2;
    let previousAlpha = 0;
    for (let pass = 0; pass < widths.length; pass++) {
      g1.beginPath();
      g1.lineWidth = wd * widths[pass];
      const alpha = alphas[pass] * a;
      const deltaAlpha = 1 - (1 - alpha) / (1 - previousAlpha);
      g1.strokeStyle = `rgba(0,0,255,${deltaAlpha})`;
      g1.arc(x, y, r, 0, 2 * Math.PI);
      g1.stroke();
      previousAlpha = alpha;
    }
  };

  const drawAtom = (x: number, y: number) => {
    drawsoftCircle(x, y, atomRad * 0.7, atomRad);
    g1.fillStyle = 'red';
    g1.beginPath();
    g1.arc(x, y, 1, 0, Math.PI * 2);
    g1.fill();
  };

  const dist = (a: Pt, b: Pt) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const drawBG = () => {
    g1.strokeStyle = 'black';
    g1.fillStyle = 'rgba(255,255,255,0.9)';
    g1.beginPath();
    g1.rect(-10, yStt, xFin - xStt + 20, yFin - yStt);
    g1.fill();
    g1.stroke();

    pts = [];
    let prevPt = { x: -100, y: 0 };
    let pt: Pt;
    while (prevPt.x < xFin + 100) {
      do {
        const xp = prevPt.x + Math.random() * atomRad * 2;
        const yp = yStt + atomRad + Math.random() * (yFin - yStt - atomRad * 2);
        pt = { x: xp, y: yp, n: 1 };
      } while (
        (() => {
          let d = 100;
          for (let i = 0; i < pts.length; i++) d = Math.min(d, dist(pts[i], pt));
          return d < atomRad * 2.4;
        })()
      );
      pts.push(pt);
      prevPt = pt;
    }
    for (let i = 0; i < pts.length; i++) drawAtom(pts[i].x, pts[i].y);
  };

  const getRandomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

  const addMove = (magQ: boolean, sttN?: number) => {
    let stt = sttN ?? 0;
    let moveN: number;
    if (magQ) {
      const midN = Math.floor(pts.length * 0.4);
      stt = stt || getRandomInt(midN - 18, midN + 18);
      moveN = getRandomInt(1, 8) * mag;
      if (stt + moveN < 0 || stt + moveN > pts.length - 1) moveN = -moveN;
    } else {
      stt = stt || getRandomInt(0, pts.length - 1);
      moveN = getRandomInt(-8, 8);
      if (moveN === 0) return;
      if (pts[stt].n < 1) return;
      if (stt + moveN < 0 || stt + moveN > pts.length - 1) moveN = -moveN;
    }
    pts[stt].n--;
    pts[stt + moveN].n++;
    moves.push([stt, 0, stt + moveN, 0, 30]);
  };

  const drawMove = (move: Move) => {
    const frPt = pts[move[0]];
    const toPt = pts[move[2]];
    let ang = -Math.atan2(toPt.y - frPt.y, toPt.x - frPt.x);
    const xFr = frPt.x + Math.cos(ang + Math.PI / 2) * atomRad * 0.7;
    const yFr = frPt.y + Math.sin(ang + Math.PI / 2) * atomRad * 0.7;
    const xTo = toPt.x + Math.cos(ang - Math.PI / 2) * atomRad * 0.7;
    const yTo = toPt.y + Math.sin(ang - Math.PI / 2) * atomRad * 0.7;

    g2.strokeStyle = 'blue';
    g2.fillStyle = 'blue';
    ang = -Math.atan2(yTo - yFr, xTo - xFr);
    g2.beginPath();
    g2.moveTo(xFr, yFr);
    g2.lineTo(xTo, yTo);
    g2.stroke();

    g2.beginPath();
    // 原页未传 sweep（undefined → NaN，lineTo 被忽略）
    drawArrow(g2, xTo, yTo, 8, 2, 10, 6, ang, NaN);
    g2.fill();
  };

  const moveMag = () => {
    mag = mag === 0 ? 1 : -mag;
    magY += mag;
  };

  const doFrame = () => {
    if (Math.random() < 0.04) addMove(false);

    g2.clearRect(0, 0, w, h);
    for (let i = 0; i < moves.length; i++) {
      drawMove(moves[i]);
      moves[i][4]--;
    }

    let movingQ = false;
    if ((mag > 0 && magY < magYMax) || (mag < 0 && magY > magYMin)) {
      movingQ = true;
      magY += mag * 2;
      magImg.style.top = `${magY}px`;
    }
    if (movingQ) addMove(true);

    for (let i = 0; i < moves.length; i++) {
      if (moves[i][4] <= 0) {
        if (Math.random() < 0.7) addMove(mag !== 0, moves[i][2]);
      }
    }
    moves = moves.filter((item) => item[4] > 0);
  };

  const animate = () => {
    doFrame();
    requestAnimationFrame(animate);
  };

  moveBtn.addEventListener('click', moveMag);
  magImg.addEventListener('click', moveMag);

  drawBG();
  animate();
  fitScaled(box, inner, W, H);
}

/* ---------------- 光：电磁波谱（原页 physics/images/em-spectrum.js v0.65） ---------------- */
function buildEmSpectrum(box: Box): void {
  const W = 700;
  const H = 270;
  const ratio = 2;
  const inner = el('div', 'background:#fff;');

  const can1 = el('canvas', 'position:absolute;left:0;top:0;z-index:20;border:none;') as HTMLCanvasElement;
  const can2 = el('canvas', 'position:absolute;left:0;top:0;z-index:19;border:none;') as HTMLCanvasElement;
  for (const c of [can1, can2]) {
    c.width = W * ratio;
    c.height = H * ratio;
    c.style.width = `${W}px`;
    c.style.height = `${H}px`;
  }
  inner.append(can1, can2);
  const g1 = can1.getContext('2d')!;
  g1.setTransform(ratio, 0, 0, ratio, 0, 0);
  const g2 = can2.getContext('2d')!;
  g2.setTransform(ratio, 0, 0, ratio, 0, 0);

  const dirBtn = el(
    'button',
    'position:absolute;left:250px;top:-4px;font-size:30px;z-index:29;padding-bottom:5px;cursor:pointer;',
    '→',
  ) as HTMLButtonElement;
  dirBtn.type = 'button';
  inner.appendChild(dirBtn);

  const descrWrap = el('div', 'display:block;position:absolute;left:0;top:105px;z-index:10;width:100%;');
  const descr = el(
    'div',
    'display:block;position:relative;font:bold 15px arial;text-align:center;padding:5px;border-radius:10px;z-index:10;',
  );
  descrWrap.appendChild(descr);
  inner.appendChild(descrWrap);

  const imgDefs = [
    { name: 'radio', lt: 55, tp: 53 },
    { name: 'microwave', lt: 215, tp: 63 },
    { name: 'rays', lt: 545, tp: 53 },
  ];
  const imgs = imgDefs.map((d) => {
    const im = el(
      'img',
      `position:absolute;top:${d.tp}px;left:${d.lt}px;z-index:10;`,
    ) as HTMLImageElement;
    im.src = `/images/physics/em-${d.name}.svg`;
    im.alt = d.name;
    inner.appendChild(im);
    return { ...d, el: im };
  });

  inner.appendChild(
    el('div', 'position:absolute;left:5px;bottom:3px;font:10px arial;color:#6600cc;', '© 2023 Rod Pierce  v0.65'),
  );

  type Em = { name: string; hi: number; lo: number; nudge: number };
  const ems: Em[] = [
    { name: 'Radio', hi: 4, lo: -1, nudge: 0 },
    { name: 'Microwave', hi: -1, lo: -3, nudge: 0 },
    { name: 'Infrared', hi: -3, lo: -6.12, nudge: 0 },
    { name: 'Light', hi: -6.12, lo: -6.42, nudge: 0 },
    { name: 'UV', hi: -6.42, lo: -8, nudge: 0 },
    { name: 'X-Rays', hi: -8, lo: -11, nudge: 0 },
    { name: 'Gamma', hi: -11, lo: -13, nudge: 9 },
  ];
  type Regn = { name: string; clr: string; top: number; rtQ: boolean; dir?: number };
  const regns: Regn[] = [
    { name: 'Energy', clr: '200,200,0', top: 0, rtQ: true },
    { name: 'Frequency (Hz)', clr: '124,192,0', top: 135, rtQ: true, dir: 1 },
    { name: 'Wavelength (m)', clr: '20,84,195', top: 200, rtQ: false, dir: 0 },
  ];
  const ltWave = 3.5;
  const rtWave = -12.5;
  const fStt = 5;
  const fFin = 21;
  let rtQ = true;

  const hsvToRgb = (h: number, s: number, v: number) => {
    const i = Math.floor(h * 6);
    const f = h * 6 - i;
    const p = v * (1 - s);
    const q = v * (1 - f * s);
    const t = v * (1 - (1 - f) * s);
    let r = 0;
    let gg = 0;
    let b = 0;
    switch (i % 6) {
      case 0:
        r = v;
        gg = t;
        b = p;
        break;
      case 1:
        r = q;
        gg = v;
        b = p;
        break;
      case 2:
        r = p;
        gg = v;
        b = t;
        break;
      case 3:
        r = p;
        gg = q;
        b = v;
        break;
      case 4:
        r = t;
        gg = p;
        b = v;
        break;
      case 5:
        r = v;
        gg = p;
        b = q;
        break;
    }
    return { r: Math.round(r * 255), g: Math.round(gg * 255), b: Math.round(b * 255) };
  };
  const rainbow = (p: number) => {
    const rgb = hsvToRgb(p * 0.85, 1.0, 1.0);
    return `rgb(${rgb.r},${rgb.g},${rgb.b})`;
  };

  const drawRainbow = (g: CanvasRenderingContext2D, frPx: number, toPx: number, yStt: number, yFin: number) => {
    g.lineWidth = 1;
    for (let i = frPx; i < toPx; i++) {
      const pr = rtQ ? (i - frPx) / (toPx - frPx) : (toPx - i) / (toPx - frPx);
      g.strokeStyle = rainbow(pr);
      g.beginPath();
      g.moveTo(i, yStt);
      g.lineTo(i, yFin);
      g.stroke();
    }
  };

  const drawLight = (sttY: number) => {
    const sttExp = ems[3].hi;
    const finExp = ems[3].lo;
    const sttPx = (W * (rtQ ? sttExp - ltWave : rtWave - finExp)) / (rtWave - ltWave);
    const finPx = (W * (rtQ ? finExp - ltWave : rtWave - sttExp)) / (rtWave - ltWave);
    drawRainbow(g2, sttPx, finPx, sttY, sttY + 60);
  };

  const drawEMNames = () => {
    const top = 25;
    g2.strokeStyle = 'blue';
    g2.fillStyle = 'blue';
    for (let i = 0; i < ems.length; i++) {
      const em = ems[i];
      const waveMid = (em.hi + em.lo) / 2;
      let r = (waveMid - ltWave) / (rtWave - ltWave);
      if (!rtQ) r = 1 - r;
      const nudge = em.nudge * (rtQ ? -1 : 1);
      g2.textAlign = 'center';
      g2.font = '16px Arial';
      g2.fillText(em.name, W * r + nudge, top + 21);
    }
  };

  const drawWave = () => {
    const top = 53;
    const ht = 50;
    g2.strokeStyle = 'blue';
    g2.lineWidth = 1.5;
    g2.beginPath();
    const fact = 3;
    for (let i = 0; i < W * fact; i++) {
      const xp = i / fact;
      const xval = rtQ ? xp / W : (W - xp) / W;
      const yval = -Math.sin(Math.pow(10, xval * 2.15));
      const yp = top + ht / 2 + (yval * ht) / 2;
      if (i === 0) g2.moveTo(xp, yp);
      else g2.lineTo(xp, yp);
    }
    g2.stroke();
  };

  const drawEM = () => {
    const ftop = 135;
    const wtop = 200;
    const barHt = 30;
    const arrWd = 150;

    for (let i = 0; i < regns.length; i++) {
      const regn = regns[i];
      g2.fillStyle = `rgba(${regn.clr},0.15)`;
      g2.beginPath();
      g2.rect(0, regn.top, W, barHt);
      g2.fill();

      g2.fillStyle = `rgba(${regn.clr},1)`;
      g2.font = '22px Arial';
      if (regn.rtQ === rtQ) {
        g2.textAlign = 'right';
        g2.fillText(regn.name, W - arrWd * 1.09, regn.top + 22);
      } else {
        g2.textAlign = 'left';
        g2.fillText(regn.name, arrWd * 1.09, regn.top + 22);
      }

      g2.beginPath();
      g2.strokeStyle = g2.fillStyle;
      if (regn.rtQ === rtQ) {
        drawArrow(g2, W * 0.99, regn.top + barHt / 2, arrWd, 7, 40, 20, 0, 10, false);
      } else {
        drawArrow(g2, W * 0.01, regn.top + barHt / 2, arrWd, 7, 40, 20, Math.PI, 10, false);
      }
      g2.stroke();
      g2.fill();
    }

    const waves = [
      '1 km',
      '100 m',
      '10 m',
      '1 m',
      '100 mm',
      '10 mm',
      '1 mm',
      '100 um',
      '10 um',
      '1 um',
      '100 nm',
      '10 nm',
      '1 nm',
      '100 pm',
      '10 pm',
      '1 pm',
      '?',
    ];

    let regn = regns[1];
    for (let i = fStt; i <= fFin; i++) {
      g2.strokeStyle = `rgba(${regn.clr},1)`;
      g2.fillStyle = g2.strokeStyle;
      const xp = rtQ ? (W * (i - fStt)) / (fFin - fStt) : (W * (fFin - i)) / (fFin - fStt);
      g2.beginPath();
      g2.moveTo(xp, regn.top + barHt);
      g2.lineTo(xp, regn.top + barHt + 10);
      g2.stroke();

      let nudge = 0;
      if (i === fStt) nudge = rtQ ? 5 : -13;
      if (i === fFin) nudge = rtQ ? -17 : 6;

      g2.textAlign = 'center';
      g2.font = '12px Arial';
      g2.fillText('10', xp + nudge, ftop + barHt + 20);
      g2.textAlign = 'left';
      g2.font = '9px Arial';
      g2.fillText(i.toString(), xp + nudge + 6, ftop + barHt + 15);
    }

    regn = regns[2];
    for (let i = fStt; i <= fFin; i++) {
      g2.strokeStyle = `rgba(${regn.clr},1)`;
      g2.fillStyle = g2.strokeStyle;
      const log3 = 0.48;
      const xp = rtQ
        ? (W * (i - fStt + log3)) / (fFin - fStt)
        : (W * (fFin - i - log3)) / (fFin - fStt);
      g2.beginPath();
      g2.moveTo(xp, regn.top + barHt);
      g2.lineTo(xp, regn.top + barHt + 10);
      g2.stroke();

      g2.textAlign = 'center';
      g2.font = '12px Arial';
      g2.fillText(waves[i - 5], xp, wtop + barHt + 20);
    }
  };

  const redraw = () => {
    g1.clearRect(0, 0, W, H);
    g2.clearRect(0, 0, W, H);
    drawWave();
    drawLight(50);
    drawEMNames();
    drawEM();
    dirBtn.innerHTML = rtQ ? '&rarr;' : '&larr;';
    for (let i = 0; i < imgs.length; i++) {
      const img = imgs[i];
      const lt = rtQ ? img.lt : W - img.lt - 60;
      img.el.style.left = `${lt}px`;
    }
  };

  const mouseNum = (x0: number) => {
    const rat = rtQ ? x0 / W : (W - x0) / W;
    const fexp = fStt + rat * (fFin - fStt);
    let html = '';
    g1.clearRect(0, 0, W, H);

    // 原页 drawSlider：黄色竖带 + 白色竖线（滑块指针）
    g1.fillStyle = 'rgba(255, 255, 0, 0.3)';
    g1.beginPath();
    g1.rect(x0 - 10, 0, 20, H);
    g1.closePath();
    g1.fill();
    g1.fillStyle = 'rgba(255, 255, 255, 0.6)';
    g1.beginPath();
    g1.rect(x0 - 2, 0, 4, H);
    g1.closePath();
    g1.fill();

    for (let i = 0; i < ems.length; i++) {
      const em = ems[i];
      const sttExp = em.hi;
      const finExp = em.lo;
      const sttPx = (W * (rtQ ? sttExp - ltWave : rtWave - finExp)) / (rtWave - ltWave);
      const finPx = (W * (rtQ ? finExp - ltWave : rtWave - sttExp)) / (rtWave - ltWave);
      if (x0 > sttPx && x0 < finPx) {
        html += `${em.name}: `;
        if (i === 3) {
          drawRainbow(g1, 320, 540, 1, 30);
          g1.lineWidth = 2;
          g1.strokeStyle = 'hsl(0,0,180)';
          g1.beginPath();
          g1.moveTo(320, 30);
          g1.lineTo(sttPx, 50);
          g1.stroke();
          g1.beginPath();
          g1.moveTo(finPx, 50);
          g1.lineTo(540, 30);
          g1.stroke();
        }
      }
    }

    const fpow10 = fexp << 0;
    const fdig = Math.pow(10, fexp - fpow10) << 0;
    html += `Frequency = ${fdig} &times; 10<sup>${fpow10}</sup> Hz`;
    html += ', ';
    let wpow10 = 8 - fpow10;
    let wdig = 3 / fdig;
    if (wdig < 1) {
      wdig *= 10;
      wpow10 -= 1;
    }
    const wdigStr = wdig.toPrecision(2);
    html += `Wavelength = ${wdigStr} &times; 10<sup>${wpow10}</sup> m`;
    descr.innerHTML = html;
  };

  const toX = (clientX: number): number => {
    const rect = can1.getBoundingClientRect();
    if (!rect.width) return 0;
    return ((clientX - rect.left) * W) / rect.width;
  };
  can1.addEventListener('touchmove', (e) => {
    const touch = (e as TouchEvent).targetTouches[0];
    if (!touch) return;
    mouseNum(toX(touch.clientX));
    e.preventDefault();
  });
  can1.addEventListener(
    'mousemove',
    (e) => {
      mouseNum(toX((e as MouseEvent).clientX));
    },
  );

  dirBtn.addEventListener('click', () => {
    rtQ = !rtQ;
    redraw();
  });

  redraw();
  fitScaled(box, inner, W, H);
}

export function initPhysicsWavesWidget(box: Box, kind: string): boolean {
  if (kind === 'waves-anim') {
    buildWavesAnim(box);
    return true;
  }
  if (kind === 'wave-sine') {
    buildWaveSine(box);
    return true;
  }
  if (kind === 'magnet-wire') {
    buildMagnetWire(box);
    return true;
  }
  if (kind === 'em-spectrum') {
    buildEmSpectrum(box);
    return true;
  }
  return false;
}
