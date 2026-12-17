---
id: surface-area
title: 表面积
faithful: true
seo_title: "表面积是什么意思？立体图形表面总面积的定义与例子"
section: geometry
chapter: solids
category: 几何
level: 小学
summary: "表面积是立体图形表面的总面积；例如正方体的表面积就是它全部 6 个面面积相加的总和。"
interaction: rect-area
interaction_note: "拖动长方形的顶点改变长和宽，下面实时显示面积变化（表面积就是各个面的面积加起来）。"
examples:
  - question: "一个正方体的棱长是 2，它的表面积是多少？"
    answer: "24"
    note: "正方体有 6 个正方形面，每个面面积 2 × 2 = 4，表面积 = 6 × 4 = 24。"
  - question: "一个正方体的棱长是 5，它的表面积是多少？"
    answer: "150"
    note: "6 × 5² = 6 × 25 = 150。"
  - question: "一个长方体长 4、宽 3、高 2，它的表面积是多少？"
    answer: "52"
    note: "六个面两两相同：2 × (4×3 + 4×2 + 3×2) = 2 × (12 + 8 + 6) = 52。"
  - question: "一个半径 3 的球，它的表面积是多少（结果保留 π）？"
    answer: "36π"
    note: "球表面积 = 4 × π × r² = 4 × π × 9 = 36π。"
exercises:
  - kind: concept
    question: "表面积指的是什么？"
    options:
      - 立体图形表面的总面积
      - 立体图形所占空间的大小
      - 立体图形最长的一条棱
      - 立体图形绕一圈的长度
    answer: 0
    hint: "「表面」就是立体图形所有面的外面那一层。"
    note: "表面积是立体图形表面的总面积；所占空间的大小叫体积。"
  - kind: calc
    question: "一个正方体的棱长是 2，它的表面积是多少？"
    options:
      - "24"
      - "8"
      - "12"
      - "16"
    answer: 0
    hint: "正方体有 6 个相同的正方形面。"
    note: "每个面 2 × 2 = 4，6 个面共 6 × 4 = 24。"
  - kind: transfer
    question: "一个长方体长 4、宽 3、高 2，它的表面积是多少？"
    options:
      - "52"
      - "24"
      - "26"
      - "48"
    answer: 0
    hint: "表面积 = 2 × (长×宽 + 长×高 + 宽×高)。"
    note: "2 × (4×3 + 4×2 + 3×2) = 2 × (12 + 8 + 6) = 52。"
checks:
  - label: 棱长 2 的正方体表面积
    value: "6*2**2"
    expect: "24"
  - label: 棱长 5 的正方体表面积
    value: "6*5**2"
    expect: "150"
  - label: 长 4 宽 3 高 2 的长方体表面积
    value: "2*(4*3 + 4*2 + 3*2)"
    expect: "52"
  - label: 半径 3 的球表面积
    value: "4*pi*3**2"
    expect: "36*pi"
updated: "2026-12-17"
---

<div class="mc-orig-defpage__top">
<div class="mc-orig-defpage__defof">……的定义</div>
<div class="mc-orig-defpage__word">表面积</div>
<div class="mc-orig-defpage__more"><a href="https://www.mathsisfun.com/geometry/area.html" target="_blank" rel="noopener">更多……</a></div>
</div>

<div class="mc-orig-defpage__mid">
<div class="mc-orig-float-rt"><img src="/images/geometry/poly-cube.svg" width="88" height="88" alt="表面积"></div>
<div class="mc-orig-defpage__text">
<p>立体图形表面的总面积。</p>
<p><b>例子：</b>正方体的表面积就是它全部 6 个面的面积相加的总和。</p>
</div>
</div>
<div style="clear:both"></div>

<div class="mc-orig-defpage__bot"><img src="/images/geometry/cube-net.svg" width="146" height="194" alt="表面积"></div>
<div class="mc-orig-defpage__see">另见：<a href="https://www.mathsisfun.com/definitions/area.html" target="_blank" rel="noopener">面积</a>，<a href="https://www.mathsisfun.com/definitions/three-dimensional.html" target="_blank" rel="noopener">三维图形</a>，<a href="https://www.mathsisfun.com/definitions/cube.html" target="_blank" rel="noopener">正方体</a></div>
<div style="clear:both"></div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/area.html" target="_blank" rel="noopener">什么是面积？</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
