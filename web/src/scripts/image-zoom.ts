// 正文图片点击放大：在当前页面内放大 / 缩回（不弹全屏遮罩）
// 约束：只接管正文里没被链接包裹的图片；卡片 / 缩略图链接（<a><img>）保留原跳转。
// 交互面板（[data-mif-widget]）里由脚本生成的图不接管；小图标、本来就撑满版心的图不接管。

const MIN_SIDE = 48;
const zoomed = new Set<HTMLImageElement>();

function isStandalone(img: HTMLImageElement): boolean {
  if (img.closest('[data-no-zoom], [data-mif-widget]')) return false;
  if (img.closest('a[href], button, select, label')) return false;
  return !!img.closest('main');
}

function isUsableBox(el: HTMLElement): boolean {
  const cs = getComputedStyle(el);
  if (cs.float !== 'none') return false;
  if (cs.display.startsWith('inline')) return false;
  return true;
}

// 图片放大后能用的最大宽度：取最近一个非浮动、块级祖先的内容宽度（跳过浮动与行内元素），且不超过视口
function availableWidth(img: HTMLImageElement): number {
  let el: HTMLElement | null = img.parentElement;
  let width = 0;
  while (el && el !== document.documentElement) {
    if (isUsableBox(el)) {
      const cs = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      const w = rect.width - pad;
      if (w > 0) {
        width = w;
        break;
      }
    }
    el = el.parentElement;
  }
  if (!width) width = document.documentElement.clientWidth;
  return Math.min(width, window.innerWidth - 24);
}

function isZoomable(img: HTMLImageElement): boolean {
  if (!isStandalone(img)) return false;
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  if (!w || !h) return false;
  if (Math.max(w, h) < MIN_SIDE) return false;
  const shown = img.getBoundingClientRect().width || img.width;
  return shown > 0 && shown < availableWidth(img) - 16;
}

function markImage(img: HTMLImageElement): void {
  if (img.dataset.imgzoom === 'ok' || img.dataset.imgzoom === 'no') return;
  if (isZoomable(img)) {
    img.dataset.imgzoom = 'ok';
    img.classList.add('mc-zoomable');
    if (!img.hasAttribute('tabindex')) {
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
    }
    img.setAttribute('aria-pressed', 'false');
    img.setAttribute('aria-label', `放大图片：${img.alt || '点击放大'}`);
  } else if (img.complete) {
    img.dataset.imgzoom = 'no';
  }
}

function markAll(): void {
  document.querySelectorAll<HTMLImageElement>('main img').forEach((img) => {
    if (img.complete) {
      markImage(img);
    } else {
      img.addEventListener('load', () => markImage(img), { once: true });
    }
  });
}

function setZoom(img: HTMLImageElement, on: boolean): void {
  if (on) {
    img.dataset.zoomPrevStyle = img.getAttribute('style') ?? '';
    img.style.setProperty('width', `${Math.round(availableWidth(img))}px`, 'important');
    img.style.setProperty('height', 'auto', 'important');
    img.style.setProperty('max-width', 'none', 'important');
    img.classList.add('is-zoomed');
    img.setAttribute('aria-pressed', 'true');
    img.setAttribute('aria-label', `缩回图片：${img.alt || '点击缩回'}`);
    zoomed.add(img);
    return;
  }
  const prev = img.dataset.zoomPrevStyle ?? '';
  if (prev) img.setAttribute('style', prev);
  else img.removeAttribute('style');
  delete img.dataset.zoomPrevStyle;
  img.classList.remove('is-zoomed');
  img.setAttribute('aria-pressed', 'false');
  img.setAttribute('aria-label', `放大图片：${img.alt || '点击放大'}`);
  zoomed.delete(img);
}

function toggleZoom(img: HTMLImageElement): void {
  setZoom(img, !zoomed.has(img));
}

function onResize(): void {
  zoomed.forEach((img) => {
    if (!img.isConnected) {
      zoomed.delete(img);
      return;
    }
    img.style.setProperty('width', `${Math.round(availableWidth(img))}px`, 'important');
  });
}

function onClick(event: MouseEvent): void {
  const target = event.target as Element | null;
  const img = target?.closest?.('img') as HTMLImageElement | null;
  if (!img || img.dataset.imgzoom !== 'ok') return;
  event.preventDefault();
  event.stopPropagation();
  toggleZoom(img);
}

function onImageKey(event: KeyboardEvent): void {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const target = event.target as HTMLElement | null;
  if (!(target instanceof HTMLImageElement) || target.dataset.imgzoom !== 'ok') return;
  event.preventDefault();
  toggleZoom(target);
}

export function initImageZoom(): void {
  markAll();
  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onImageKey);
  window.addEventListener('resize', onResize);
}
