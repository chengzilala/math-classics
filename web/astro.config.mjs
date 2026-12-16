import { defineConfig } from 'astro/config';

// 纯静态站：零后端、零账号。构建产物在 web/dist/。
export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  // 主题总览已并入「趣味数学」栏目，旧地址保留跳转，避免外链和搜索引擎 404。
  redirects: {
    '/topics': '/fun/',
    // 一原页多主题合并：重复主题不再单独成页，旧地址跳到保留页。
    '/topics/numbers/decimal-operations': '/topics/numbers/decimals/',
    '/topics/numbers/percent-problems': '/topics/numbers/percent/',
    '/topics/algebra/inverse-proportion': '/topics/algebra/direct-inverse/',
    '/topics/geometry/circle-circumference': '/topics/geometry/circles/',
    '/topics/geometry/quadrants': '/topics/geometry/coordinate-plane/',
    '/topics/geometry/inscribed-angle': '/topics/geometry/circle-theorems/',
  },
});
