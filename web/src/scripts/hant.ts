// 繁体字模式：只在显示层用 OpenCC 把简体文字转成繁体，源码与内容数据保持简体不变
import * as OpenCC from 'opencc-js';

const SKIP_SELECTOR = 'script,style,textarea,noscript,code,pre,[data-no-convert]';
const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
const HAN = /[\u4e00-\u9fff]/;

export function initHant() {
  const convert = OpenCC.Converter({ from: 'cn', to: 'tw' });

  const convertText = (node: Text) => {
    const parent = node.parentElement;
    if (!parent || parent.closest(SKIP_SELECTOR)) return;
    const value = node.nodeValue;
    if (!value || !HAN.test(value)) return;
    const next = convert(value);
    if (next !== value) node.nodeValue = next;
  };

  const convertAttrs = (el: Element) => {
    for (const name of ATTRS) {
      const value = el.getAttribute(name);
      if (!value || !HAN.test(value)) continue;
      const next = convert(value);
      if (next !== value) el.setAttribute(name, next);
    }
  };

  const convertTree = (root: Node) => {
    if (root.nodeType === Node.TEXT_NODE) {
      convertText(root as Text);
      return;
    }
    if (root.nodeType === Node.ELEMENT_NODE) {
      const el = root as Element;
      if (el.matches(SKIP_SELECTOR)) return;
      convertAttrs(el);
    }
    root.childNodes.forEach((child) => convertTree(child));
  };

  // 标题与描述不在 body 里，单独转
  document.title = convert(document.title);
  const desc = document.querySelector('meta[name="description"]');
  const descContent = desc?.getAttribute('content');
  if (desc && descContent && HAN.test(descContent)) {
    desc.setAttribute('content', convert(descContent));
  }

  convertTree(document.body);

  // 交互面板、JSXGraph 标签等后续插入的文字也一并转
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'childList') {
        m.addedNodes.forEach((node) => convertTree(node));
      } else if (m.type === 'characterData') {
        convertText(m.target as Text);
      } else if (m.type === 'attributes' && m.attributeName) {
        const el = m.target as Element;
        if (!el.closest(SKIP_SELECTOR)) convertAttrs(el);
      }
    }
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRS,
  });

  document.documentElement.classList.remove('mc-hant-loading');
}
