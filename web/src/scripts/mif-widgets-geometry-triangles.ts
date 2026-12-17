// 几何 · 三角形进阶 + 周长与面积 两章的原页交互小部件（原生 DOM / Canvas 重写，Pointer Events 支持鼠标与触屏）
// 对应原页脚本：
//   pyth1.js → pythagoras-demo
//   circle-triangle.js → trig-circle-triangle
//   circle-sine.js → trig-circle-sine
//   perimeter-ruler.js → perimeter-ruler
//   geom-quad.js?mode=rectangle|parallelogram|trapezoid → quad-rectangle / quad-parallelogram / quad-trapezoid
//   circle-dia-circ.js → circle-dia-circ
type Box = HTMLElement;
type Pt2 = { x: number; y: number };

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

function mkBtn(text: string, onClick: () => void, style = ''): HTMLButtonElement {
  const b = el(
    'button',
    `cursor:pointer;border:1px solid #88aaff;border-radius:10px;padding:2px 10px;margin:2px;font:bold 13px/20px Arial,sans-serif;color:#19667d;background:linear-gradient(to top right,rgba(170,190,255,1) 0%,rgba(255,255,255,1) 100%);${style}`,
    text,
  );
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

function copyRight(inner: HTMLElement, text: string, style = ''): void {
  inner.appendChild(
    el(
      'div',
      `position:absolute;${style || 'left:5px;bottom:3px;'}font:10px Arial,sans-serif;color:#555;pointer-events:none;`,
      text,
    ),
  );
}

/* ---------------- 勾股定理演示（pyth1.js） ---------------- */
function buildPythagorasDemo(box: Box): void {
  const W = 300;
  const H = 330;
  const inner = el('div', 'position:relative;overflow:hidden;');
  const { can, ctx } = mkCanvas(inner, W, H);

  const x0 = 100;
  const y0 = 200;
  const f = 27;
  const hypAng = Math.atan(3 / 4);
  const frameTot = 440;
  let frameN = 0;
  let firstRunQ = true;
  let raf = 0;
  let running = false;

  type Sq = { x: number; y: number; wd: number; ht: number; ang: number; clr: string };
  let r3: Sq = { x: 0, y: 0, wd: 3, ht: 3, ang: 0, clr: '#af4' };
  let r4: Sq = { x: 0, y: 0, wd: 4, ht: 4, ang: 0, clr: '#90d' };
  let r5: Sq = { x: 0, y: 0, wd: 5, ht: 5, ang: 0, clr: '#e00' };

  const drawRect = (x: number, y: number, wd: number, ln: number, ang: number, clr: string): void => {
    const wx = wd * Math.cos(ang);
    const wy = wd * Math.sin(ang);
    const lx = ln * Math.cos(ang + Math.PI / 2);
    const ly = ln * Math.sin(ang + Math.PI / 2);
    ctx.fillStyle = clr;
    ctx.strokeStyle = 'grey';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + wx, y + wy);
    ctx.lineTo(x + wx + lx, y + wy + ly);
    ctx.lineTo(x + lx, y + ly);
    ctx.closePath();
    ctx.stroke();
    ctx.fill();
  };
  const drawTri = (x: number, y: number, wd: number, ht: number): void => {
    ctx.fillStyle = '#ae0';
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + wd, y);
    ctx.lineTo(x, y + ht);
    ctx.closePath();
    ctx.stroke();
    ctx.fill();
  };
  const drawSq = (s: Sq): void => {
    drawRect(s.x, s.y, s.wd * f, s.ht * f, s.ang, s.clr);
  };

  const go = (): void => {
    goBtn.style.visibility = 'hidden';
    r3 = { x: x0, y: y0 - 3 * f, wd: 3, ht: 3, ang: Math.PI / 2, clr: '#af4' };
    r4 = { x: x0 + 4 * f, y: y0, wd: 4, ht: 4, ang: Math.PI / 2, clr: '#90d' };
    r5 = { x: x0 + 4 * f, y: y0, wd: 5, ht: 5, ang: hypAng + Math.PI, clr: '#e00' };
    frameN = 0;
    if (!running) {
      running = true;
      requestAnimationFrame(animate);
    }
  };

  const doFrame = (): void => {
    ctx.clearRect(0, 0, W, H);
    drawTri(x0, y0, 4 * f, -3 * f);
    ctx.strokeStyle = 'grey';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x0 + 20, y0);
    ctx.lineTo(x0 + 20, y0 - 20);
    ctx.lineTo(x0, y0 - 20);
    ctx.stroke();
    ctx.fillStyle = 'grey';
    ctx.font = '13px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('直角', x0 + 22, y0 - 20);
    ctx.fillText('三角形', x0 + 22, y0 - 5);

    if (frameN > 110) drawSq(r5);
    if (frameN > 80) drawSq(r4);
    if (frameN > 50) drawSq(r3);

    if (frameN >= 160 && frameN < 160 + 60) {
      r4.ang += hypAng / 60;
      r4.x += (5 / 60) * f * Math.sin(hypAng);
      r4.y -= (5 / 60) * f * Math.cos(hypAng);
    }
    if (frameN >= 230 && frameN < 230 + 60) {
      r4.wd += 1 / 60;
      r4.ht = 16 / r4.wd;
    }
    if (frameN >= 300 && frameN < 300 + 60) {
      r3.ang -= (Math.PI / 2 - hypAng) / 60;
      r3.x += (5 / 60) * f * Math.sin(hypAng);
      r3.y -= (5 / 60) * f * Math.cos(hypAng);
    }
    if (frameN >= 370 && frameN < 370 + 60) {
      r3.ht += 2 / 60;
      r3.wd = 9 / r3.ht;
    }
  };

  const animate = (): void => {
    doFrame();
    frameN = (frameN + 1) % frameTot;
    if (frameN === 120 && firstRunQ) {
      firstRunQ = false;
      frameN = frameTot - 1;
    }
    if (frameN === 0) {
      goBtn.style.visibility = 'visible';
      running = false;
      return;
    }
    raf = requestAnimationFrame(animate);
  };
  window.addEventListener('pagehide', () => cancelAnimationFrame(raf));

  const goBtn = mkBtn('开始', go, 'position:absolute;left:5px;top:5px;height:30px;z-index:10;font:14px Arial;');
  inner.appendChild(goBtn);
  copyRight(inner, '© 2022 Rod Pierce v0.81');
  fitScaled(box, inner, W, H);
  go();
}

/* ---------------- 圆的几个量互算（circle-dia-circ.js） ---------------- */
function buildCircleDiaCirc(box: Box): void {
  const W = 280;
  const H = 360;
  const inner = el('div', 'position:relative;overflow:hidden;font:13px Arial,sans-serif;');
  const { ctx } = mkCanvas(inner, W, H, 'top:0;left:0;');

  // 画示意图：圆、半径、直径
  const cx = 140;
  const cy = 215;
  const R = 76;
  ctx.strokeStyle = '#3465a4';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#000';
  ctx.beginPath();
  ctx.moveTo(cx - R, cy);
  ctx.lineTo(cx + R, cy);
  ctx.stroke();
  ctx.strokeStyle = '#4e9a06';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + R * 0.7071, cy - R * 0.7071);
  ctx.stroke();
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(cx, cy, 3, 0, Math.PI * 2);
  ctx.fill();
  const addLabel = (text: string, color: string, top: number): void => {
    inner.appendChild(
      el(
        'div',
        `position:absolute;left:8px;top:${top}px;font:bold 14px Arial,sans-serif;color:${color};z-index:2;`,
        text,
      ),
    );
  };
  addLabel('周长', '#3465a4', 8);
  addLabel('直径', '#000000', 131);
  addLabel('半径', '#4e9a06', 188);
  addLabel('面积', '#ce5c00', 308);

  const inputStyle = (color: string, top: number): string =>
    `position:absolute;left:145px;top:${top}px;width:118px;font-size:16px;text-align:center;border:1px solid #9ab;border-radius:8px;padding:2px 4px;color:${color};background:#f0f8ff;z-index:2;box-sizing:border-box;`;
  const circIn = el('input', inputStyle('#3465a4', 2));
  const diaIn = el('input', inputStyle('#000000', 125));
  const radIn = el('input', inputStyle('#4e9a06', 180));
  const areaIn = el('input', inputStyle('#ce5c00', 300));
  [circIn, diaIn, radIn, areaIn].forEach((i) => {
    i.type = 'text';
    i.inputMode = 'decimal';
    inner.appendChild(i);
  });

  const splitNum = (text: string, wantNumQ: boolean): string => {
    let splitCol = 0;
    let isAllNumQ = true;
    for (let i = 0; i < text.length; i++) {
      const c = text.charCodeAt(i);
      const isNumQ = (c === 45 && i === 0) || c === 46 || (c >= 48 && c <= 57);
      if (!isNumQ) {
        isAllNumQ = false;
        splitCol = i;
        break;
      }
    }
    if (wantNumQ) return isAllNumQ ? text : text.slice(0, splitCol);
    return isAllNumQ ? '' : text.slice(splitCol).trim();
  };
  const fmtNum = (val: number, unit: string, exp = 1): string => {
    let s = '';
    if (unit.length > 0) {
      if (unit.charAt(unit.length - 1) === '²') unit = unit.slice(0, -1);
      s = `${val.toPrecision(7)} ${unit}`;
      if (exp === 2) s += '²';
    } else {
      s = val.toPrecision(10);
    }
    return s;
  };
  const chgCirc = (v: string): void => {
    const circ = Number(splitNum(v, true));
    const unit = splitNum(v, false);
    if (!Number.isFinite(circ)) return;
    const radi = circ / (2 * Math.PI);
    radIn.value = fmtNum(radi, unit);
    diaIn.value = fmtNum(radi * 2, unit);
    areaIn.value = fmtNum(radi * radi * Math.PI, unit, 2);
  };
  const chgRad = (v: string): void => {
    const radi = Number(splitNum(v, true));
    const unit = splitNum(v, false);
    if (!Number.isFinite(radi)) return;
    diaIn.value = fmtNum(radi * 2, unit);
    circIn.value = fmtNum(radi * 2 * Math.PI, unit);
    areaIn.value = fmtNum(radi * radi * Math.PI, unit, 2);
  };
  const chgDia = (v: string): void => {
    const diam = Number(splitNum(v, true));
    const unit = splitNum(v, false);
    if (!Number.isFinite(diam)) return;
    radIn.value = fmtNum(diam / 2, unit);
    circIn.value = fmtNum(diam * Math.PI, unit);
    areaIn.value = fmtNum((diam * diam * Math.PI) / 4, unit, 2);
  };
  const chgArea = (v: string): void => {
    const area = Number(splitNum(v, true));
    const unit = splitNum(v, false);
    if (!Number.isFinite(area)) return;
    const radi = Math.sqrt(area / Math.PI);
    radIn.value = fmtNum(radi, unit);
    diaIn.value = fmtNum(radi * 2, unit);
    circIn.value = fmtNum(radi * 2 * Math.PI, unit);
  };
  circIn.addEventListener('input', () => chgCirc(circIn.value));
  diaIn.addEventListener('input', () => chgDia(diaIn.value));
  radIn.addEventListener('input', () => chgRad(radIn.value));
  areaIn.addEventListener('input', () => chgArea(areaIn.value));

  copyRight(inner, '© 2021 MathsIsFun.com v0.87', 'right:8px;bottom:1px;color:blue;font:10px Arial;');
  fitScaled(box, inner, W, H);
  diaIn.value = '1';
  chgDia('1');
}

/* ---------------- 单位圆与三角形（circle-triangle.js） ---------------- */
function buildTrigCircleTriangle(box: Box): void {
  const W = 440;
  const H = 510;
  const inner = el('div', 'position:relative;overflow:hidden;');
  const { can, ctx } = mkCanvas(inner, W, H, 'z-index:1;');

  const circleRad = W / 2 - 45;
  const circleX = W / 2;
  const circleY = circleX + 65;
  let angle = 1.0;
  let angleSnap = 0;
  let degQ = true;
  let circleQ = true;
  let coordsQ = false;
  let quadQ = false;
  let anglesQ = false;
  let fs: (number | string)[] = [0, 0, 0];

  const to3Dig = (x: number): number => Math.floor(x * 1000 + 0.5) / 1000;
  const angleDeg = (rad: number): number => {
    let a = (rad * 180.0) / Math.PI;
    if (a <= 1 || a >= 359) a = 360;
    if (a >= 89 && a < 92) a = 90;
    if (a >= 179 && a < 182) a = 180;
    if (a >= 269 && a < 272) a = 270;
    return a;
  };
  const anglesCalc = (): void => {
    angleSnap = Math.floor(angleDeg(angle));
    angle = (angleSnap * Math.PI) / 180;
    fs = [to3Dig(Math.sin(angle)), to3Dig(Math.cos(angle)), to3Dig(Math.tan(angle))];
    if (angleSnap % 90 === 0) {
      if (angleSnap === 0) fs = [0, 1, 0];
      if (angleSnap === 90) fs = [1, 0, 'undefined'];
      if (angleSnap === 180) fs = [0, -1, 0];
      if (angleSnap === 270) fs = [-1, 0, 'undefined'];
      if (angleSnap === 360) fs = [0, 1, 0];
    }
  };

  const TICK_DEG = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];

  const drawRing = (): void => {
    if (circleQ) {
      ctx.strokeStyle = '#88aaff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(circleX, circleY, circleRad, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.strokeStyle = '#aaa';
      ctx.lineWidth = 1;
      for (let d = 0; d < 360; d += 10) {
        const a = (d * Math.PI) / 180;
        const long = d % 30 === 0;
        const r1 = circleRad - (long ? 8 : 4);
        ctx.beginPath();
        ctx.moveTo(circleX + Math.cos(a) * r1, circleY - Math.sin(a) * r1);
        ctx.lineTo(circleX + Math.cos(a) * (circleRad + 5), circleY - Math.sin(a) * (circleRad + 5));
        ctx.stroke();
        if (long && d % 90 === 0) {
          ctx.fillStyle = '#666';
          ctx.font = '12px Arial';
          ctx.textAlign = 'center';
          ctx.fillText(String(d), circleX + Math.cos(a) * (circleRad + 20), circleY - Math.sin(a) * (circleRad + 20) + 4);
        }
      }
    }
  };

  const lineDraw = (x: number, y: number, dx: number, dy: number, clr: string, txtY: number, lbl: string): void => {
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = clr;
    ctx.moveTo(circleX + x, circleY + y);
    ctx.lineTo(circleX + x + dx, circleY + y + dy);
    ctx.stroke();
    if (!lbl) return;
    ctx.font = '18px Arial';
    ctx.textAlign = 'center';
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#fff';
    ctx.strokeText(lbl, circleX + x + dx / 2, circleY + y + dy / 2 + txtY);
    ctx.fillStyle = clr;
    ctx.fillText(lbl, circleX + x + dx / 2, circleY + y + dy / 2 + txtY);
  };

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    anglesCalc();
    drawRing();
    const cX = Math.cos(angle) * circleRad;
    const cY = -Math.sin(angle) * circleRad;
    const tanLen = -Math.tan(angle) * circleRad;
    const angDisplay = degQ ? `${angleSnap}°` : `${to3Dig(angle)}`;
    ctx.font = '18px Arial';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#0000ff';
    ctx.fillText(`cos(${angDisplay}) = ${fs[1]}`, circleX, 20);
    ctx.fillStyle = '#44aa44';
    ctx.fillText(`sin(${angDisplay}) = ${fs[0]}`, circleX, 45);
    ctx.fillStyle = '#aaaaaa';
    ctx.fillText(`tan(${angDisplay}) = ${fs[2]}`, circleX, 70);

    // 半径与坐标轴
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#aaaaaa';
    ctx.moveTo(circleX, circleY);
    ctx.lineTo(circleX + cX, circleY + cY);
    ctx.stroke();
    ctx.beginPath();
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#ff00ff';
    ctx.moveTo(circleX, circleY + circleRad + 10);
    ctx.lineTo(circleX, circleY - circleRad - 10);
    ctx.moveTo(circleX + circleRad + 10, circleY);
    ctx.lineTo(circleX - circleRad - 10, circleY);
    ctx.stroke();
    ctx.strokeStyle = '#ff00ff';
    if (angleSnap === 90) {
      ctx.strokeRect(circleX, circleY - 25, 25, 25);
    } else if (angleSnap === 360) {
      ctx.beginPath();
      ctx.arc(circleX, circleY, 30, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(circleX, circleY, 30, 0, -angle, true);
      ctx.stroke();
    }

    lineDraw(0, 0, cX, 0, '#0000ff', -3, String(fs[1]));
    lineDraw(cX, 0, 0, cY, '#44aa44', 0, String(fs[0]));
    const tanLbl = typeof fs[2] === 'number' && Math.abs(fs[2]) < 2 ? String(fs[2]) : '';
    lineDraw(cX, cY, -tanLen * Math.sin(angle), -cY, '#aaaaaa', 0, tanLbl);

    if (quadQ) {
      ctx.font = '29px Arial';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#aaaaaa';
      const quads = [
        ['I', 1, 1],
        ['II', -1, 1],
        ['III', -1, -1],
        ['IV', 1, -1],
      ];
      quads.forEach(([lbl, sx, sy]) => {
        ctx.fillText(String(lbl), circleX + Number(sx) * 50, circleY - Number(sy) * 50);
      });
    }
    if (anglesQ) {
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#aa3300';
      TICK_DEG.forEach((d) => {
        const a = (d * Math.PI) / 180;
        ctx.fillText(`${d}°`, circleX + Math.cos(a) * (circleRad - 22), circleY - Math.sin(a) * (circleRad - 22) + 4);
      });
    }
    if (coordsQ) {
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#aa3300';
      TICK_DEG.forEach((d) => {
        const a = (d * Math.PI) / 180;
        const c = Math.round(Math.cos(a) * 100) / 100;
        const s = Math.round(Math.sin(a) * 100) / 100;
        if (d % 45 === 0 || d % 30 === 0) {
          ctx.fillText(`(${c},${s})`, circleX + Math.cos(a) * (circleRad + 24), circleY - Math.sin(a) * (circleRad + 24) + 4);
        }
      });
    }
  };

  // 按钮
  const btnRow = el(
    'div',
    'position:absolute;left:0;top:92px;width:100%;text-align:center;z-index:3;pointer-events:none;',
  );
  const mkToggle = (text: string, onClick: () => void): HTMLButtonElement => {
    const b = mkBtn(text, onClick, 'width:95px;pointer-events:auto;');
    b.classList.add('mc-mif-tg');
    btnRow.appendChild(b);
    return b;
  };
  const mark = (b: HTMLButtonElement, on: boolean): void => {
    b.style.background = on
      ? 'linear-gradient(to top right,rgba(255,221,120,1) 0%,rgba(255,255,255,1) 100%)'
      : 'linear-gradient(to top right,rgba(170,190,255,1) 0%,rgba(255,255,255,1) 100%)';
  };
  const circleBtn = mkToggle('圆', () => {
    circleQ = !circleQ;
    circleBtn.textContent = circleQ ? '圆' : '角';
    mark(circleBtn, circleQ);
    draw();
  });
  mark(circleBtn, true);
  const coordBtn = mkToggle('坐标', () => {
    coordsQ = !coordsQ;
    mark(coordBtn, coordsQ);
    draw();
  });
  const quadBtn = mkToggle('象限', () => {
    quadQ = !quadQ;
    mark(quadBtn, quadQ);
    draw();
  });
  const angBtn = mkToggle('角度', () => {
    anglesQ = !anglesQ;
    mark(angBtn, anglesQ);
    draw();
  });
  const degBtn = mkToggle('度数', () => {
    degQ = !degQ;
    degBtn.textContent = degQ ? '度数' : '弧度';
    draw();
  });
  inner.appendChild(btnRow);
  inner.appendChild(
    el(
      'div',
      'position:absolute;left:0;top:128px;width:100%;text-align:center;font:bold 10pt Arial;color:#6600cc;pointer-events:none;',
      '数值只保留 3 位小数',
    ),
  );
  copyRight(inner, '© 2025 Rod Pierce v0.852');

  const setAngleFromEvent = (ev: PointerEvent): void => {
    const [x, y] = localPos(can, ev, W, H);
    const x0 = x - circleX;
    const y0 = y - circleY;
    angle = Math.atan2(-y0, x0);
    if (angle < 0) angle += 2 * Math.PI;
    draw();
  };
  can.addEventListener('pointermove', (ev) => setAngleFromEvent(ev));
  can.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    setAngleFromEvent(ev);
  });

  fitScaled(box, inner, W, H);
  draw();
}

/* ---------------- 单位圆与正弦（circle-sine.js） ---------------- */
function buildTrigCircleSine(box: Box): void {
  const W = 640;
  const H = 360;
  const inner = el('div', 'position:relative;overflow:hidden;');
  const { can, ctx } = mkCanvas(inner, W, H, 'z-index:1;');

  const circleX = 530;
  const circleY = H / 2;
  const circleRad = 100;
  const graphLt = 10;
  const graphWd = 380;
  const graphTp = circleY - circleRad;
  const graphHt = circleRad * 2;
  const sinClr = '#ff8888';
  const cosClr = '#0000ff';
  const tanClr = '#88dd88';
  const lineClr = '#aaaaff';

  let degrees = 0;
  let paused = false;
  let raf = 0;

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    const angle = (degrees / 180) * Math.PI;
    const cX = Math.cos(angle) * circleRad;
    const cY = -Math.sin(angle) * circleRad;

    // 圆与坐标轴
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#88aaff';
    ctx.arc(circleX, circleY, circleRad, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.lineWidth = 1;
    ctx.strokeStyle = lineClr;
    ctx.moveTo(circleX, circleY + circleRad + 10);
    ctx.lineTo(circleX, circleY - circleRad - 10);
    ctx.moveTo(circleX + circleRad + 10, circleY);
    ctx.lineTo(circleX - circleRad - 10, circleY);
    ctx.stroke();
    ctx.strokeStyle = '#ff00ff';
    ctx.beginPath();
    ctx.arc(circleX, circleY, 30, 0, -angle, true);
    ctx.stroke();

    // 半径
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = tanClr;
    ctx.moveTo(circleX, circleY);
    ctx.lineTo(circleX + cX, circleY + cY);
    ctx.stroke();
    // cos
    ctx.beginPath();
    ctx.strokeStyle = cosClr;
    ctx.moveTo(circleX, circleY);
    ctx.lineTo(circleX + cX, circleY);
    ctx.stroke();
    // sin
    ctx.beginPath();
    ctx.strokeStyle = sinClr;
    ctx.moveTo(circleX + cX, circleY);
    ctx.lineTo(circleX + cX, circleY + cY);
    ctx.stroke();
    // 连到正弦图
    ctx.beginPath();
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#ffaa77';
    ctx.moveTo(circleX + cX, circleY + cY);
    ctx.lineTo(circleX - 140, circleY + cY);
    ctx.arc(circleX - 140, circleY + cY, 4, 0, Math.PI * 2);
    ctx.stroke();

    // 正弦曲线
    ctx.beginPath();
    ctx.lineWidth = 1;
    ctx.strokeStyle = lineClr;
    ctx.rect(graphLt, graphTp, graphWd, graphHt);
    ctx.moveTo(graphLt, circleY);
    ctx.lineTo(graphLt + graphWd, circleY);
    ctx.stroke();
    ctx.fillStyle = 'orange';
    ctx.font = '20px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('+1', graphLt + graphWd + 2, graphTp + 14);
    ctx.fillText('−1', graphLt + graphWd + 2, graphTp + graphHt);
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = sinClr;
    for (let i = graphLt; i < graphLt + graphWd; i++) {
      const sine = Math.sin(i / 25 + angle + 0.15);
      const yPos = sine * circleRad + circleY;
      ctx.lineTo(i, yPos);
    }
    ctx.stroke();
  };

  const tick = (): void => {
    if (!paused) {
      degrees += 0.74;
      if (degrees > 360) degrees -= 360;
    }
    draw();
    raf = requestAnimationFrame(tick);
  };

  const pauseAt = (ev: PointerEvent): void => {
    paused = true;
    const [x, y] = localPos(can, ev, W, H);
    const x0 = x - circleX;
    const y0 = y - circleY;
    let a = Math.atan2(-y0, x0);
    if (a < 0) a += 2 * Math.PI;
    degrees = Math.floor((a * 180.0) / Math.PI);
    draw();
  };
  can.addEventListener('pointermove', pauseAt);
  can.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    pauseAt(ev);
  });
  can.addEventListener('pointerleave', () => {
    paused = false;
  });
  window.addEventListener('pagehide', () => cancelAnimationFrame(raf));

  copyRight(inner, '© 2026 Rod Pierce v0.861');
  fitScaled(box, inner, W, H);
  tick();
}

/* ---------------- 量周长（perimeter-ruler.js） ---------------- */
function buildPerimeterRuler(box: Box): void {
  const W = 510;
  const H = 360;
  const CM = 12.2; // 每厘米对应的像素
  const inner = el('div', 'position:relative;overflow:hidden;background-color:rgba(0,255,255,0.6);');
  const { can, ctx } = mkCanvas(inner, W, H, 'z-index:2;');

  let pts: { x: number; y: number; len: number }[] = [];
  let doneQ = false;

  const rnd = (min: number, max: number): number => min + Math.random() * (max - min);
  const loopIdx = (i: number): number => ((i % 3) + 3) % 3;

  const measure = (): { len: number[]; perim: number } => {
    const len: number[] = [];
    let perim = 0;
    for (let i = 0; i < 3; i++) {
      const j = loopIdx(i + 1);
      const dx = pts[j].x - pts[i].x;
      const dy = pts[j].y - pts[i].y;
      const d = Math.sqrt(dx * dx + dy * dy) / CM;
      pts[i].len = d;
      len.push(d);
      perim += d;
    }
    return { len, perim };
  };

  // 尺子：位置与旋转角（度）
  let ruler = { x: 100, y: 150, rot: 0 };
  let drag = { on: false, holdX: 0, holdY: 0 };

  // 输入框：周长 = a + b + c
  const inputRow = el('div', 'position:absolute;top:2px;left:3px;width:100%;text-align:center;z-index:3;font:13px Arial;');
  inputRow.appendChild(el('span', 'margin-right:4px;', '周长：'));
  const inputs: HTMLInputElement[] = [];
  for (let i = 0; i < 4; i++) {
    if (i > 0) inputRow.appendChild(el('span', 'margin:0 3px;', i === 3 ? '=' : '+'));
    const inp = el('input', 'width:60px;font:13px Arial;text-align:center;border:1px solid #89a;border-radius:4px;');
    inp.type = 'text';
    inp.inputMode = 'decimal';
    if (i < 3) inp.addEventListener('input', () => go());
    inputs.push(inp);
    inputRow.appendChild(inp);
  }
  inner.appendChild(inputRow);

  const info = el(
    'div',
    'position:absolute;left:10%;top:39px;width:80%;font:bold 21px Arial,sans-serif;color:#8a6a00;text-align:center;pointer-events:none;z-index:3;',
  );
  inner.appendChild(info);
  inner.appendChild(
    el(
      'div',
      'position:absolute;left:3px;bottom:3px;font:14px Arial,sans-serif;color:blue;text-align:left;pointer-events:none;z-index:3;',
      '拖动尺子\n用方向键或按钮旋转',
    ),
  );

  const btnWrap = el('div', 'position:absolute;right:3px;bottom:14px;z-index:4;');
  const rotBtnStyle = 'font-size:24px;';
  btnWrap.appendChild(mkBtn('⟲', () => rotate(-2), rotBtnStyle));
  btnWrap.appendChild(mkBtn('⟳', () => rotate(2), rotBtnStyle));
  btnWrap.appendChild(mkBtn('换一题', () => gameNew()));
  inner.appendChild(btnWrap);
  copyRight(inner, '© 2022 Rod Pierce v0.891', 'right:105px;bottom:3px;color:grey;z-index:4;');

  const go = (): void => {
    if (!pts.length) return;
    const lens = pts.map((p) => p.len);
    let userPerim = 0;
    let yesN = 0;
    for (let i = 0; i < 3; i++) {
      const userVal = Number(inputs[i].value);
      if (Number.isFinite(userVal)) userPerim += userVal;
      for (let j = 0; j < lens.length; j++) {
        if (Math.abs(userVal - lens[j]) < 1.1) {
          yesN += 1;
          lens.splice(j, 1);
          break;
        }
      }
    }
    inputs[3].value = Number.isFinite(userPerim) ? String(Math.round(userPerim * 100) / 100) : '';
    let s = '';
    if (yesN < 3) {
      doneQ = false;
      if (yesN === 0) s = '用尺子量出周长';
      else if (yesN === 1) s = '你有 1 条边量对了。';
      else s = `你有 ${yesN} 条边量对了。`;
    } else {
      doneQ = true;
      s = `做得好！周长是 ${Math.round(userPerim * 100) / 100}`;
    }
    info.textContent = s;
    draw();
  };

  const gameNew = (): void => {
    doneQ = false;
    let okQ = false;
    let tries = 0;
    while (!okQ && tries < 200) {
      tries++;
      okQ = true;
      pts = [];
      let ang = 0;
      for (let i = 0; i < 3; i++) {
        ang += (2 * Math.PI) / 3 + rnd(-2 / 3, 2 / 3);
        const xn = rnd(W / 5, W / 2 - 20) * Math.cos(ang);
        const yn = rnd((H - 40) / 5, (H - 40) / 2 - 20) * Math.sin(ang);
        pts.push({ x: W / 2 + xn, y: 40 + (H - 40) / 2 + yn, len: 0 });
      }
      for (let i = 0; i < 3; i++) {
        const nxt = loopIdx(i + 1);
        const d = Math.hypot(pts[nxt].x - pts[i].x, pts[nxt].y - pts[i].y);
        if (d < 20 || d > 350) okQ = false;
      }
    }
    measure();
    inputs.forEach((inp) => {
      inp.value = '';
    });
    info.textContent = '用尺子量出周长';
    go();
  };

  const rotate = (dir: number): void => {
    ruler.rot += 2 * dir;
    draw();
  };

  const drawRuler = (): void => {
    ctx.save();
    ctx.translate(ruler.x, ruler.y);
    ctx.rotate((ruler.rot * Math.PI) / 180);
    // 尺身
    ctx.beginPath();
    ctx.rect(0, 0, 387, 45);
    ctx.fillStyle = '#fff6c8';
    ctx.strokeStyle = '#8a6a2a';
    ctx.lineWidth = 1.5;
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#333';
    ctx.strokeStyle = '#333';
    ctx.font = '9px Arial';
    ctx.textAlign = 'center';
    ctx.beginPath();
    for (let cm = 0; cm <= Math.floor(387 / CM); cm++) {
      const x = cm * CM;
      const h = cm % 5 === 0 ? 14 : 8;
      ctx.moveTo(x, 45);
      ctx.lineTo(x, 45 - h);
      if (cm % 5 === 0) ctx.fillText(String(cm), x, 24);
    }
    ctx.stroke();
    // 半厘米刻度
    ctx.strokeStyle = '#999';
    ctx.beginPath();
    for (let cm = 0; cm < Math.floor(387 / CM); cm++) {
      const x = (cm + 0.5) * CM;
      ctx.moveTo(x, 45);
      ctx.lineTo(x, 39);
    }
    ctx.stroke();
    ctx.restore();
  };

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    if (!pts.length) return;
    // 三角形
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.fillStyle = 'rgba(255,255,220,1)';
    ctx.strokeStyle = 'rgba(96,126,204,1)';
    ctx.moveTo(pts[0].x, pts[0].y);
    ctx.lineTo(pts[1].x, pts[1].y);
    ctx.lineTo(pts[2].x, pts[2].y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.font = 'bold 18px Arial';
    ctx.fillStyle = 'black';
    ctx.textAlign = 'left';
    for (let i = 0; i < 3; i++) {
      ctx.fillText(String.fromCharCode(65 + i), pts[i].x - 5, pts[i].y - 5);
    }
    if (doneQ) {
      // 完成后标出各角
      ctx.font = '16px Arial';
      ctx.fillStyle = '#aa3300';
      for (let i = 0; i < 3; i++) {
        const prev = pts[loopIdx(i + 2)];
        const p = pts[i];
        const next = pts[loopIdx(i + 1)];
        const a1 = Math.atan2(prev.y - p.y, prev.x - p.x);
        const a2 = Math.atan2(next.y - p.y, next.x - p.x);
        let d = a2 - a1;
        while (d > Math.PI) d -= 2 * Math.PI;
        while (d < -Math.PI) d += 2 * Math.PI;
        const deg = Math.round((Math.abs(d) * 180) / Math.PI);
        const mid = a1 + d / 2;
        ctx.fillText(`${deg}°`, p.x + 34 * Math.cos(mid) - 8, p.y + 34 * Math.sin(mid) + 5);
      }
    }
    drawRuler();
  };

  // 点击是否落在尺子上（反向旋转坐标）
  const hitRuler = (x: number, y: number): boolean => {
    const a = (-ruler.rot * Math.PI) / 180;
    const dx = x - ruler.x;
    const dy = y - ruler.y;
    const lx = dx * Math.cos(a) - dy * Math.sin(a);
    const ly = dx * Math.sin(a) + dy * Math.cos(a);
    return lx >= 0 && lx <= 387 && ly >= 0 && ly <= 45;
  };

  let hovering = false;
  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    if (hitRuler(x, y)) {
      drag = { on: true, holdX: x - ruler.x, holdY: y - ruler.y };
      ev.preventDefault();
      can.setPointerCapture(ev.pointerId);
    }
  });
  can.addEventListener('pointermove', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    if (drag.on) {
      ruler.x = Math.max(-200, Math.min(W + 50, x - drag.holdX));
      ruler.y = Math.max(-100, Math.min(H + 30, y - drag.holdY));
      draw();
    } else {
      hovering = hitRuler(x, y);
    }
  });
  const endDrag = (ev: PointerEvent): void => {
    drag.on = false;
    if (can.hasPointerCapture(ev.pointerId)) can.releasePointerCapture(ev.pointerId);
  };
  can.addEventListener('pointerup', endDrag);
  can.addEventListener('pointercancel', endDrag);
  inner.tabIndex = 0;
  inner.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowLeft') {
      ruler.rot -= 1;
      draw();
      ev.preventDefault();
    } else if (ev.key === 'ArrowRight') {
      ruler.rot += 1;
      draw();
      ev.preventDefault();
    } else if (ev.key === 'ArrowUp') {
      ruler.rot -= 8;
      draw();
      ev.preventDefault();
    } else if (ev.key === 'ArrowDown') {
      ruler.rot += 8;
      draw();
      ev.preventDefault();
    }
  });
  can.addEventListener('pointerdown', () => inner.focus());

  fitScaled(box, inner, W, H);
  gameNew();
  draw();
  void hovering;
}

/* ---------------- 四边形拖动（geom-quad.js：rectangle / parallelogram / trapezoid） ---------------- */
function buildQuad(box: Box, mode: 'rectangle' | 'parallelogram' | 'trapezoid'): void {
  const W = 600;
  const H = 320;
  const inner = el('div', 'position:relative;overflow:hidden;');
  const { can, ctx } = mkCanvas(inner, W, H, 'z-index:4;');

  const title = el(
    'div',
    'position:absolute;top:14px;left:20px;width:560px;text-align:center;font:bold 12pt Arial,sans-serif;pointer-events:none;z-index:5;',
  );
  const descr = el(
    'div',
    'position:absolute;top:35px;left:20px;width:560px;text-align:center;font:bold 10pt Arial,sans-serif;pointer-events:none;z-index:5;',
  );
  inner.appendChild(title);
  inner.appendChild(descr);

  const initPos: Record<string, [number, number][]> = {
    any: [
      [200, 60],
      [293, 210],
      [143, 244],
      [126, 86],
    ],
    parallelogram: [
      [230, 64],
      [318, 201],
      [138, 235],
      [50, 98],
    ],
    trapezoid: [
      [154, 113],
      [280, 124],
      [291, 217],
      [73, 198],
    ],
  };
  const titleMap = {
    rectangle: '长方形',
    parallelogram: '平行四边形',
    trapezoid: '梯形（英国：Trapezium）',
  };
  const descrMap = {
    rectangle: '所有角都是直角',
    parallelogram: '对边平行',
    trapezoid: '有一组对边平行',
  };

  type QPt = { x: number; y: number; inQ: boolean };
  let pts: QPt[] = [];
  let dragIdx = -1;
  let dragQ = false;
  let holdX = 0;
  let holdY = 0;
  let anglesQ = false;
  let sidesQ = true;
  let diagsQ = false;
  let dragNo = 0;

  const dist = (x: number, y: number): number => Math.hypot(x, y);
  const norm = (i: number): number => ((i % 4) + 4) % 4;

  const resetPts = (): void => {
    const src = mode === 'parallelogram' || mode === 'trapezoid' ? initPos[mode] : initPos.any;
    pts = src.map(([x, y]) => ({ x, y, inQ: false }));
  };

  const applyConstraint = (idx: number): void => {
    if (mode === 'parallelogram') {
      const A = pts[norm(idx)];
      const B = pts[norm(idx + 1)];
      const C = pts[norm(idx + 2)];
      const D = pts[norm(idx + 3)];
      D.x = C.x + (A.x - B.x);
      D.y = C.y + (A.y - B.y);
    } else if (mode === 'rectangle') {
      const A = pts[norm(idx - 1)];
      const B = pts[norm(idx)];
      const C = pts[norm(idx + 1)];
      const D = pts[norm(idx + 2)];
      const ang = Math.atan2(A.y - B.y, A.x - B.x);
      const AD = dist(D.x - A.x, D.y - A.y);
      C.x = B.x + AD * Math.cos(ang - Math.PI / 2);
      C.y = B.y + AD * Math.sin(ang - Math.PI / 2);
      D.x = A.x + AD * Math.cos(ang - Math.PI / 2);
      D.y = A.y + AD * Math.sin(ang - Math.PI / 2);
    } else {
      const A = pts[0];
      const B = pts[1];
      const C = pts[2];
      const D = pts[3];
      if (idx === 0) {
        const ang = Math.atan2(A.y - B.y, A.x - B.x);
        const CD = dist(D.x - C.x, D.y - C.y);
        D.x = C.x + CD * Math.cos(ang);
        D.y = C.y + CD * Math.sin(ang);
      } else if (idx === 1) {
        const ang = Math.atan2(B.y - A.y, B.x - A.x);
        const CD = dist(D.x - C.x, D.y - C.y);
        C.x = D.x + CD * Math.cos(ang);
        C.y = D.y + CD * Math.sin(ang);
      } else if (idx === 2) {
        const ang = Math.atan2(C.y - D.y, C.x - D.x);
        const AB = dist(A.x - B.x, A.y - B.y);
        B.x = A.x + AB * Math.cos(ang);
        B.y = A.y + AB * Math.sin(ang);
      } else {
        const ang = Math.atan2(D.y - C.y, D.x - C.x);
        const AB = dist(A.x - B.x, A.y - B.y);
        A.x = B.x + AB * Math.cos(ang);
        A.y = B.y + AB * Math.sin(ang);
      }
    }
  };

  const drawBG = (): void => {
    ctx.lineWidth = 1;
    for (let i = 0; i < 10; i++) {
      ctx.beginPath();
      ctx.strokeStyle = i % 2 ? 'rgba(0,0,256,0.2)' : 'rgba(0,0,256,0.1)';
      ctx.moveTo(i * 60, 0);
      ctx.lineTo(i * 60, H);
      ctx.stroke();
    }
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.strokeStyle = i % 2 ? 'rgba(0,0,256,0.2)' : 'rgba(0,0,256,0.1)';
      ctx.moveTo(0, i * 60);
      ctx.lineTo(W, i * 60);
      ctx.stroke();
    }
  };

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    drawBG();

    // 多边形
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#8888cc';
    ctx.moveTo(pts[3].x, pts[3].y);
    for (let i = 0; i < 4; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    ctx.fillStyle = 'rgba(240,240,255,0.6)';
    ctx.fill();
    ctx.stroke();

    // 顶点
    for (let i = 0; i < 4; i++) {
      const p = pts[i];
      ctx.fillStyle = p.inQ ? 'rgba(50,60,200,0.9)' : 'rgba(120,160,255,0.85)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '16px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(String.fromCharCode(65 + i), p.x + 8, p.y - 4);
    }

    // 边长
    if (sidesQ) {
      const cx = (pts[0].x + pts[1].x + pts[2].x + pts[3].x) / 4;
      const cy = (pts[0].y + pts[1].y + pts[2].y + pts[3].y) / 4;
      ctx.font = 'bold 12px Arial';
      ctx.textAlign = 'left';
      for (let i = 0; i < 4; i++) {
        const a = pts[i];
        const b = pts[norm(i + 1)];
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        const ox = mx + (mx - cx) * 0.22;
        const oy = my + (my - cy) * 0.22;
        const len = Math.round(Math.hypot(b.x - a.x, b.y - a.y));
        ctx.fillStyle = '#333';
        ctx.fillText(String(len), ox - 10, oy + 5);
      }
    }

    // 角
    if (anglesQ) {
      let angSum = 0;
      ctx.font = 'bold 12px Arial';
      ctx.textAlign = 'center';
      for (let i = 0; i < 4; i++) {
        const p = pts[i];
        const prev = pts[norm(i - 1)];
        const next = pts[norm(i + 1)];
        const a1 = Math.atan2(prev.y - p.y, prev.x - p.x);
        const a2 = Math.atan2(next.y - p.y, next.x - p.x);
        let d = a2 - a1;
        while (d > Math.PI) d -= 2 * Math.PI;
        while (d < -Math.PI) d += 2 * Math.PI;
        const angDeg = Math.round((Math.abs(d) * 180) / Math.PI);
        const rad = 26;
        if (i < 3) {
          angSum += angDeg;
        }
        const shown = i < 3 ? angDeg : (() => {
          let v = 360 - angSum;
          if (v < 0) v += 360;
          return v;
        })();
        ctx.fillStyle = 'rgba(255,180,120,0.45)';
        ctx.strokeStyle = 'rgba(200,120,60,0.9)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.arc(p.x, p.y, rad, a1, a1 + d, d < 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        const mid = a1 + d / 2;
        ctx.fillStyle = '#aa3300';
        ctx.fillText(`${shown}°`, p.x + (rad + 18) * Math.cos(mid), p.y + (rad + 18) * Math.sin(mid) + 5);
      }
    }

    // 对角线
    if (diagsQ) {
      ctx.strokeStyle = '#cc66cc';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.lineTo(pts[2].x, pts[2].y);
      ctx.moveTo(pts[1].x, pts[1].y);
      ctx.lineTo(pts[3].x, pts[3].y);
      ctx.stroke();
    }

    title.textContent = titleMap[mode];
    descr.textContent = descrMap[mode];
  };

  const setup = (): void => {
    resetPts();
    dragNo = 0;
    applyConstraint(dragNo);
    draw();
  };

  // 按钮
  const btnWrap = el('div', 'position:absolute;right:5px;bottom:3px;z-index:5;');
  const markToggle = (b: HTMLButtonElement, on: boolean): void => {
    b.style.background = on
      ? 'linear-gradient(to top right,rgba(255,221,120,1) 0%,rgba(255,255,255,1) 100%)'
      : 'linear-gradient(to top right,rgba(170,190,255,1) 0%,rgba(255,255,255,1) 100%)';
  };
  const mkToggle = (text: string, on: boolean, onClick: () => void): HTMLButtonElement => {
    const b = mkBtn(text, onClick);
    markToggle(b, on);
    return b;
  };
  const angBtn = mkToggle('角', anglesQ, () => {
    anglesQ = !anglesQ;
    markToggle(angBtn, anglesQ);
    draw();
  });
  const sideBtn = mkToggle('边', sidesQ, () => {
    sidesQ = !sidesQ;
    markToggle(sideBtn, sidesQ);
    draw();
  });
  const diagBtn = mkToggle('对角线', diagsQ, () => {
    diagsQ = !diagsQ;
    markToggle(diagBtn, diagsQ);
    draw();
  });
  btnWrap.appendChild(angBtn);
  btnWrap.appendChild(sideBtn);
  btnWrap.appendChild(diagBtn);
  btnWrap.appendChild(mkBtn('重置', setup));
  inner.appendChild(btnWrap);
  copyRight(inner, '© 2025 Rod Pierce v0.871', 'left:5px;bottom:3px;z-index:5;');

  const hitTest = (p: QPt, x: number, y: number): boolean => Math.hypot(x - p.x, y - p.y) < 12;

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    let best = -1;
    let bestD = 1e9;
    for (let i = 0; i < 4; i++) {
      if (hitTest(pts[i], x, y)) {
        // 若重叠，取最上层的（后者）
        const dx = x - pts[i].x;
        const dy = y - pts[i].y;
        const dd = dx * dx + dy * dy;
        if (dd <= bestD) {
          bestD = dd;
          best = i;
        }
      }
    }
    if (best < 0) return;
    dragIdx = best;
    dragNo = best;
    dragQ = true;
    holdX = x - pts[best].x;
    holdY = y - pts[best].y;
    ev.preventDefault();
    can.setPointerCapture(ev.pointerId);
  });
  can.addEventListener('pointermove', (ev) => {
    const [x, y] = localPos(can, ev, W, H);
    if (!dragQ) {
      let near = false;
      for (let i = 0; i < 4; i++) {
        pts[i].inQ = hitTest(pts[i], x, y);
        if (pts[i].inQ) near = true;
      }
      can.style.cursor = near ? 'pointer' : 'default';
      if (near) draw();
      return;
    }
    const p = pts[dragIdx];
    p.x = Math.max(10, Math.min(W - 10, x - holdX));
    p.y = Math.max(10, Math.min(H - 10, y - holdY));
    applyConstraint(dragIdx);
    draw();
  });
  const endDrag = (ev: PointerEvent): void => {
    dragQ = false;
    dragIdx = -1;
    if (can.hasPointerCapture(ev.pointerId)) can.releasePointerCapture(ev.pointerId);
  };
  can.addEventListener('pointerup', endDrag);
  can.addEventListener('pointercancel', endDrag);

  fitScaled(box, inner, W, H);
  setup();
}

/* ---------------- 入口 ---------------- */
export function initGeometryTrianglesWidget(box: HTMLElement, kind: string): boolean {
  if (kind === 'pythagoras-demo') {
    buildPythagorasDemo(box);
    return true;
  }
  if (kind === 'circle-dia-circ') {
    buildCircleDiaCirc(box);
    return true;
  }
  if (kind === 'trig-circle-triangle') {
    buildTrigCircleTriangle(box);
    return true;
  }
  if (kind === 'trig-circle-sine') {
    buildTrigCircleSine(box);
    return true;
  }
  if (kind === 'perimeter-ruler') {
    buildPerimeterRuler(box);
    return true;
  }
  if (kind === 'quad-rectangle') {
    buildQuad(box, 'rectangle');
    return true;
  }
  if (kind === 'quad-parallelogram') {
    buildQuad(box, 'parallelogram');
    return true;
  }
  if (kind === 'quad-trapezoid') {
    buildQuad(box, 'trapezoid');
    return true;
  }
  return false;
}
