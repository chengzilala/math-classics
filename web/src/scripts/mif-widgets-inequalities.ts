// 代数 · 不等式章的原页交互小部件（原生 DOM / Canvas 重写，Pointer Events 支持鼠标与触屏）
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

/* ---------------- 等比数轴（原页 number-zoom.js：xmin=-14;xmax=14;pts=3|0~7|0;pts-mode=ratio） ---------------- */
function buildInequalityRatioLine(box: Box): void {
  const W = 700;
  const H = 130;
  const PAD = 24;
  const LN_Y = 46;
  const X_MIN = -14;
  const X_MAX = 14;
  const inner = el('div', '');
  fitScaled(box, inner, W, H);

  const can = el(
    'canvas',
    'position:absolute;left:0;top:0;width:700px;height:130px;touch-action:none;cursor:grab;',
  );
  can.width = W * 2;
  can.height = H * 2;
  const ctx = can.getContext('2d')!;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  inner.appendChild(can);

  const px = (v: number): number => PAD + ((v - X_MIN) / (X_MAX - X_MIN)) * (W - PAD * 2);
  const valOf = (x: number): number => X_MIN + ((x - PAD) / (W - PAD * 2)) * (X_MAX - X_MIN);

  const pts = [
    { init: 3, val: 3 },
    { init: 7, val: 7 },
  ];
  let dragIdx = -1;

  const fmt = (v: number): string => {
    const r = Math.round(v * 100) / 100;
    return Number.isInteger(r) ? String(r) : String(r);
  };

  const draw = (): void => {
    ctx.clearRect(0, 0, W, H);
    // 主线与箭头
    ctx.strokeStyle = '#2a4a8c';
    ctx.fillStyle = '#2a4a8c';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(PAD, LN_Y);
    ctx.lineTo(W - PAD, LN_Y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(W - PAD + 12, LN_Y);
    ctx.lineTo(W - PAD - 2, LN_Y - 7);
    ctx.lineTo(W - PAD - 2, LN_Y + 7);
    ctx.closePath();
    ctx.fill();

    // 刻度与数字
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    for (let v = X_MIN; v <= X_MAX; v++) {
      const x = px(v);
      ctx.strokeStyle = '#2a4a8c';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x, LN_Y - 5);
      ctx.lineTo(x, LN_Y + 5);
      ctx.stroke();
      ctx.font = v === 0 ? 'bold 17px Arial' : '13px Arial';
      ctx.fillStyle = v < 0 ? '#cc0000' : v > 0 ? '#0000cc' : '#000000';
      ctx.fillText(String(v), x, LN_Y + 24);
    }

    // 可拖动的点（圆内显示当前值）
    for (const pt of pts) {
      if (pt.val < X_MIN || pt.val > X_MAX) continue;
      const x = px(pt.val);
      const y = LN_Y;
      const rad = 16;
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 2;
      const grad = ctx.createRadialGradient(x - rad * 0.2, y - rad * 0.2, rad * 0.1, x, y, rad);
      grad.addColorStop(0, '#fdf6e3');
      grad.addColorStop(1, '#e8c88a');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, 2 * Math.PI, false);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#000000';
      ctx.font = 'bold 15px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(fmt(pt.val), x, y + 1);
    }
  };

  const posOf = (ev: PointerEvent): [number, number] => {
    const rect = can.getBoundingClientRect();
    return [(ev.clientX - rect.left) * (W / rect.width), (ev.clientY - rect.top) * (H / rect.height)];
  };

  const hitIdx = (x: number, y: number): number => {
    for (let i = 0; i < pts.length; i++) {
      if (pts[i].val < X_MIN || pts[i].val > X_MAX) continue;
      const dx = px(pts[i].val) - x;
      const dy = LN_Y - y;
      if (dx * dx + dy * dy <= 24 * 24) return i;
    }
    return -1;
  };

  can.addEventListener('pointerdown', (ev) => {
    const [x, y] = posOf(ev);
    const idx = hitIdx(x, y);
    if (idx < 0) return;
    ev.preventDefault();
    dragIdx = idx;
    can.setPointerCapture(ev.pointerId);
    can.style.cursor = 'grabbing';
  });
  can.addEventListener('pointermove', (ev) => {
    const [x, y] = posOf(ev);
    if (dragIdx < 0) {
      can.style.cursor = hitIdx(x, y) >= 0 ? 'grab' : 'default';
      return;
    }
    const dragged = pts[dragIdx];
    const v = Math.max(X_MIN, Math.min(X_MAX, valOf(x)));
    dragged.val = v;
    const scale = v / dragged.init;
    for (let i = 0; i < pts.length; i++) {
      if (i !== dragIdx) pts[i].val = pts[i].init * scale;
    }
    draw();
  });
  const endDrag = (): void => {
    dragIdx = -1;
    can.style.cursor = 'grab';
  };
  can.addEventListener('pointerup', endDrag);
  can.addEventListener('pointercancel', endDrag);

  draw();
}

export function initInequalitiesWidget(box: HTMLElement, kind: string): boolean {
  if (kind === 'ineq-ratio-line') {
    buildInequalityRatioLine(box);
    return true;
  }
  return false;
}
