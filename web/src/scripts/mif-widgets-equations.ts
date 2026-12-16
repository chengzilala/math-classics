// 代数 · 方程章的原页交互小部件（照原页行为用原生 DOM / Canvas 重写）：
// balance-scale（原页 algebra/images/balance.js 天平与等式）、
// equation-graph（原页 algebra/images/equation-graph.js 二元一次方程组图像）。
// 支持鼠标与触屏（统一用 Pointer Events）。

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

/* ---------------- 天平与等式（原页 algebra/images/balance.js） ---------------- */
function buildBalanceScale(box: Box): void {
  const W = 490;
  const H = 460;
  const IMG = '/images/algebra/';
  const inner = el(
    'div',
    'background-color:hsl(240,100%,92%);border-radius:9px;overflow:hidden;font-family:Arial,sans-serif;',
  );
  fitScaled(box, inner, W, H);

  const bowlWts: [number, number][] = [
    [1, 0],
    [0, 2],
  ];

  // 天平本体：横梁、立柱、左右秤盘（原页用同一组 gif 素材）
  const arm = el(
    'div',
    `position:absolute;left:100px;top:70px;width:301px;height:87px;background:url(${IMG}balance-arm.gif);transition:transform 0.3s ease-in-out;z-index:150;`,
  );
  const col = el(
    'div',
    `position:absolute;left:203px;top:55px;width:96px;height:204px;background:url(${IMG}balance-column.gif);z-index:100;`,
  );
  const bowlLt = el(
    'div',
    `position:absolute;left:48px;top:120px;width:132px;height:122px;background:url(${IMG}balance-bowl.gif);transition:top 0.3s ease-in-out;z-index:10;`,
  );
  const bowlRt = el(
    'div',
    `position:absolute;left:318px;top:120px;width:132px;height:122px;background:url(${IMG}balance-bowl.gif);transition:top 0.3s ease-in-out;z-index:100;`,
  );

  // 左上角加减按钮
  const btns = el(
    'div',
    'position:absolute;left:3px;top:3px;background-color:#ffd;border-radius:10px;padding:5px;z-index:200;line-height:1.15;',
  );
  const mkBtn = (label: string, title: string, onClick: () => void): HTMLButtonElement => {
    const b = el(
      'button',
      'font:bold 20px Arial,sans-serif;padding:2px 8px;border:1px solid #99c;border-radius:6px;background:#fff;color:#224;cursor:pointer;',
      label,
    );
    b.type = 'button';
    b.title = title;
    b.addEventListener('click', onClick);
    return b;
  };
  btns.appendChild(mkBtn('+x', '两边都加上 x', () => chg(0, 1)));
  btns.appendChild(document.createTextNode(' '));
  btns.appendChild(mkBtn('+1', '两边都加上 1', () => chg(1, 1)));
  btns.appendChild(el('br'));
  btns.appendChild(mkBtn('−x', '两边都减去 x', () => chg(0, -1)));
  btns.appendChild(document.createTextNode(' '));
  btns.appendChild(mkBtn('−1', '两边都减去 1', () => chg(1, -1)));

  const newBtn = mkBtn('新方程', '换一个新的方程', () => newEq());
  newBtn.style.cssText =
    'position:absolute;right:3px;top:3px;font:bold 16px Arial,sans-serif;padding:4px 10px;border:1px solid #99c;border-radius:6px;background:#fff;color:#224;cursor:pointer;z-index:200;';

  const success = el(
    'div',
    'position:absolute;left:0;top:80px;width:100%;font:bold 40px Arial,sans-serif;text-align:center;color:blue;text-shadow:-2px 0 white, 0 2px white, 2px 0 white, 0 -2px white;z-index:200;opacity:0;transition:opacity 0.2s;pointer-events:none;',
    '做得好！',
  );

  const tick = el('img', 'position:absolute;left:50%;margin-left:-24px;top:330px;z-index:180;opacity:0;transition:opacity 0.2s;');
  tick.setAttribute('src', '/images/style/tick.png');
  tick.setAttribute('alt', '答对了');
  tick.setAttribute('width', '48');
  tick.setAttribute('height', '48');

  // 方程显示区
  const eqBox = el(
    'div',
    'position:absolute;left:30px;top:386px;width:430px;padding:5px 0;text-align:center;font:bold 28px Arial,sans-serif;color:#123;',
  );
  const eqLt = el('div', 'display:inline-block;width:40%;padding:5px;');
  const eqEq = el('div', 'display:inline-block;width:10%;padding:5px;', '=');
  const eqRt = el('div', 'display:inline-block;width:40%;padding:5px;');
  eqBox.appendChild(eqLt);
  eqBox.appendChild(eqEq);
  eqBox.appendChild(eqRt);

  const copy = el(
    'div',
    'position:absolute;left:0;bottom:2px;width:100%;font:11px Arial,sans-serif;color:#888;text-align:center;',
    '© 2022 Rod Pierce v0.82',
  );

  [arm, col, bowlLt, bowlRt, btns, newBtn, success, tick, eqBox, copy].forEach((n) => inner.appendChild(n));

  const getRandomInt = (min: number, max: number): number =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  const placeWts = (): void => {
    const bowls = [bowlLt, bowlRt];
    for (let b = 0; b < 2; b++) {
      const html: string[] = [];
      const w = bowlWts[b];
      // 数字 1 的砝码
      for (let i = 0; i < -w[1]; i++) {
        html.push(
          `<img src="${IMG}balance-up1.gif" alt="" style="position:absolute;left:${64 + i * 6}px;top:46px;">`,
        );
      }
      for (let i = 0; i < w[1]; i++) {
        html.push(
          `<img src="${IMG}balance-wt1.gif" alt="" style="position:absolute;left:68px;top:${82 - i * 12}px;">`,
        );
      }
      // x 砝码
      for (let i = 0; i < -w[0]; i++) {
        html.push(
          `<img src="${IMG}balance-upx.gif" alt="" style="position:absolute;left:${10 + i * 6}px;top:46px;">`,
        );
      }
      for (let i = 0; i < w[0]; i++) {
        html.push(
          `<img src="${IMG}balance-wtx.gif" alt="" style="position:absolute;left:24px;top:${77 - i * 18}px;">`,
        );
      }
      bowls[b].innerHTML = html.join('');
    }
  };

  const eqFmt = (a: number[]): string => {
    let s = '';
    [0, 1].forEach((k) => {
      let v = a[k];
      if (v === 0) return;
      if (v < 0) {
        s += s.length === 0 ? '−' : ' − ';
        v = -v;
      } else if (s.length > 0) {
        s += ' + ';
      }
      if (k === 0) {
        if (v !== 1) s += v;
        s += 'x';
      } else {
        s += v;
      }
    });
    return s.length === 0 ? '0' : s;
  };

  const tiltScale = (deg: number): void => {
    arm.style.transform = `rotate(${1.625 * deg}deg)`;
    bowlLt.style.top = `${120 - 4 * deg}px`;
    bowlRt.style.top = `${120 + 4 * deg}px`;
  };

  const chg = (typ: number, n: number): void => {
    bowlWts[0][typ] += n;
    bowlWts[1][typ] += n;
    placeWts();

    tiltScale(2);
    window.setTimeout(() => tiltScale(-2), 300);
    window.setTimeout(() => tiltScale(0), 600);

    eqLt.innerHTML = eqFmt(bowlWts[0]);
    eqRt.innerHTML = eqFmt(bowlWts[1]);

    const okQ = bowlWts[0][0] === 1 && bowlWts[0][1] === 0;
    const opacity = okQ ? '1' : '0';
    tick.style.opacity = opacity;
    success.style.opacity = opacity;
  };

  const newEq = (): void => {
    const xIs = getRandomInt(2, 6);
    bowlWts[0] = [1, 0];
    bowlWts[1] = [0, xIs];
    for (let typ = 0; typ < 2; typ++) {
      let amnt = getRandomInt(1, 4);
      if (getRandomInt(0, 1) === 1) amnt = -amnt;
      bowlWts[0][typ] += amnt;
      bowlWts[1][typ] += amnt;
    }
    placeWts();
    chg(0, 0);
  };

  newEq();
}

/* ---------------- 二元一次方程组的图像（原页 algebra/images/equation-graph.js） ---------------- */
// 原页参数：fn0=x+y=6、fn1=-3x+y=2、xmin=-4.294、xmax=9、ymin=-1、ymax=7
function buildEquationGraph(box: Box): void {
  const W = 470;
  const H = 520;
  const inner = el('div', 'font-family:Arial,sans-serif;');
  fitScaled(box, inner, W, H);

  const X_MIN = -4.294;
  const X_MAX = 9;
  const Y_MIN = -1;
  const Y_MAX = 7;

  const head = el(
    'div',
    'position:absolute;left:0;top:4px;width:100%;text-align:center;font:bold 16px Arial,sans-serif;color:#123;',
  );
  const fnA = el(
    'div',
    'position:absolute;left:14px;top:48px;font:16px Arial,sans-serif;color:#1f4fd0;',
    'x + y = 6',
  );
  const fnB = el(
    'div',
    'position:absolute;left:14px;top:70px;font:16px Arial,sans-serif;color:#d11f1f;',
    '−3x + y = 2',
  );
  const readout = el(
    'div',
    'position:absolute;left:0;bottom:4px;width:100%;text-align:center;font:15px Arial,sans-serif;color:#123;',
  );
  const copy = el(
    'div',
    'position:absolute;right:6px;bottom:4px;font:10px Arial,sans-serif;color:#555;',
    '© 2024 Rod Pierce',
  );

  const can = el(
    'canvas',
    'position:absolute;left:0;top:100px;width:470px;height:390px;touch-action:none;cursor:crosshair;background:#fff;border:1px solid #cde;border-radius:8px;',
  );
  const CW = 470;
  const CH = 390;
  can.width = CW * 2;
  can.height = CH * 2;
  const ctx = can.getContext('2d')!;
  ctx.setTransform(2, 0, 0, 2, 0, 0);

  [head, fnA, fnB, can, readout, copy].forEach((n) => inner.appendChild(n));

  const PAD = 34;
  const px = (x: number): number => PAD + ((x - X_MIN) / (X_MAX - X_MIN)) * (CW - PAD * 2);
  const py = (y: number): number => CH - PAD - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * (CH - PAD * 2);

  let cursorX = 1;

  const fmt = (v: number): string => {
    const r = Math.round(v * 100) / 100;
    return String(r);
  };

  const drawLine = (f: (x: number) => number, color: string): void => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    let started = false;
    const steps = 500;
    for (let i = 0; i <= steps; i++) {
      const x = X_MIN + ((X_MAX - X_MIN) * i) / steps;
      const y = f(x);
      if (y < Y_MIN - 2 || y > Y_MAX + 2) {
        started = false;
        continue;
      }
      const sx = px(x);
      const sy = py(y);
      if (!started) {
        ctx.moveTo(sx, sy);
        started = true;
      } else {
        ctx.lineTo(sx, sy);
      }
    }
    ctx.stroke();
  };

  const draw = (): void => {
    ctx.clearRect(0, 0, CW, CH);

    // 网格
    ctx.strokeStyle = '#e6eef8';
    ctx.lineWidth = 1;
    for (let x = Math.ceil(X_MIN); x <= Math.floor(X_MAX); x++) {
      ctx.beginPath();
      ctx.moveTo(px(x), py(Y_MIN));
      ctx.lineTo(px(x), py(Y_MAX));
      ctx.stroke();
    }
    for (let y = Math.ceil(Y_MIN); y <= Math.floor(Y_MAX); y++) {
      ctx.beginPath();
      ctx.moveTo(px(X_MIN), py(y));
      ctx.lineTo(px(X_MAX), py(y));
      ctx.stroke();
    }

    // 坐标轴
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(px(X_MIN), py(0));
    ctx.lineTo(px(X_MAX), py(0));
    ctx.moveTo(px(0), py(Y_MIN));
    ctx.lineTo(px(0), py(Y_MAX));
    ctx.stroke();

    // 刻度数字
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let x = Math.ceil(X_MIN); x <= Math.floor(X_MAX); x++) {
      if (x === 0) continue;
      ctx.fillText(String(x), px(x), py(0) + 4);
    }
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let y = Math.ceil(Y_MIN); y <= Math.floor(Y_MAX); y++) {
      if (y === 0) continue;
      ctx.fillText(String(y), px(0) - 5, py(y));
    }
    ctx.textAlign = 'left';
    ctx.fillText('x', px(X_MAX) - 10, py(0) + 6);
    ctx.fillText('y', px(0) + 6, py(Y_MAX));

    // 两条直线：x + y = 6 → y = 6 − x；−3x + y = 2 → y = 3x + 2
    drawLine((x) => 6 - x, '#1f4fd0');
    drawLine((x) => 3 * x + 2, '#d11f1f');

    // 可拖动的竖线：显示两条线上对应的 y
    const cx = px(cursorX);
    ctx.strokeStyle = '#999';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx, py(Y_MIN));
    ctx.lineTo(cx, py(Y_MAX));
    ctx.stroke();
    ctx.setLineDash([]);

    const yA = 6 - cursorX;
    const yB = 3 * cursorX + 2;
    const dot = (y: number, color: string) => {
      if (y < Y_MIN || y > Y_MAX) return;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(cx, py(y), 5, 0, Math.PI * 2);
      ctx.fill();
    };
    dot(yA, '#1f4fd0');
    dot(yB, '#d11f1f');

    // 交点 (1, 5)
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(px(1), py(5), 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('(1, 5)', px(1) + 7, py(5) - 6);

    const near = Math.abs(cursorX - 1) < 0.06;
    readout.style.color = near ? '#0a7a2a' : '#123';
    readout.innerHTML = near
      ? 'x = 1.00，两条线的 y 都是 5 → <b>交点是 (1, 5)</b>'
      : `x = ${fmt(cursorX)}：蓝线 y = ${fmt(yA)}，红线 y = ${fmt(yB)}`;
    head.textContent = near ? '找到交点了：x = 1，y = 5' : '拖动竖线，找两条直线的交点';
  };

  const moveTo = (clientX: number): void => {
    const rect = can.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * CW;
    cursorX = X_MIN + ((x - PAD) / (CW - PAD * 2)) * (X_MAX - X_MIN);
    cursorX = Math.max(-3, Math.min(8, cursorX));
    draw();
  };

  let dragging = false;
  can.addEventListener('pointerdown', (ev) => {
    dragging = true;
    can.setPointerCapture(ev.pointerId);
    moveTo(ev.clientX);
  });
  can.addEventListener('pointermove', (ev) => {
    if (!dragging) return;
    moveTo(ev.clientX);
  });
  const stop = (ev: PointerEvent): void => {
    dragging = false;
    if (can.hasPointerCapture(ev.pointerId)) can.releasePointerCapture(ev.pointerId);
  };
  can.addEventListener('pointerup', stop);
  can.addEventListener('pointercancel', stop);

  draw();
}

/* ---------------- 入口 ---------------- */
export function initEquationsWidget(box: HTMLElement, kind: string): boolean {
  if (kind === 'balance-scale') {
    buildBalanceScale(box);
    return true;
  }
  if (kind === 'equation-graph') {
    buildEquationGraph(box);
    return true;
  }
  return false;
}
