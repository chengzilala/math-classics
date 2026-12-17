---
id: angle-sum
title: 三角形内角和
faithful: true
seo_title: "内角是什么？内角与外角、补角的关系图文讲解"
section: geometry
chapter: triangles-advanced
category: 几何
level: 小学
summary: "内角是图形里面的角；内角和与它对应的外角加起来是一个平角 180°，所以它们互为补角。"
interaction: triangle-classify
interaction_note: 拖动两个角的滑块，看第三个角和三角形的类型怎样变化。
examples:
  - question: "内角和外角在什么位置？"
    answer: "内角在图形里面，外角在顶点外侧"
    note: "把一条边延长，延长线与另一条边之间的角就是外角。"
  - question: "一个内角是 120°，它对应的外角是多少度？"
    answer: "60°"
    note: "内角和外角加起来是平角 180°，180° − 120° = 60°。"
  - question: "三角形三个内角相加是多少度？"
    answer: "180°"
    note: "三角形有三个内角，内角和是 180°；多边形的内角和取决于边数。"
exercises:
  - kind: concept
    question: "「内角」指的是什么？"
    options:
      - 图形里面的角
      - 图形外面的角
      - 两条边延长后形成的角
    answer: 0
    hint: 看「内」这个字：在图形内部。
    note: "内角是图形里面的角；外角则在顶点外侧。"
  - kind: calc
    question: "一个内角是 70°，它对应的外角是多少度？"
    options:
      - "110°"
      - "70°"
      - "290°"
      - "20°"
    answer: 0
    hint: 内角与外角相加是 180°。
    note: "180° − 70° = 110°。"
  - kind: transfer
    question: "把一个三角形的外角和它的内角加起来，得到什么角？"
    options:
      - 平角 180°
      - 直角 90°
      - 周角 360°
    answer: 0
    hint: 内角与外角并排组成一条直线。
    note: "内角和对应外角加起来正好是平角 180°，所以叫补角。"
checks:
  - label: 内角 120° 对应的外角
    value: "180 - 120"
    expect: "60"
  - label: 内角 70° 对应的外角
    value: "180 - 70"
    expect: "110"
  - label: 内角 80° 对应的外角
    value: "180 - 80"
    expect: "100"
  - label: 三角形内角和
    value: "80 + 70 + 30"
    expect: "180"
  - label: 内角 90° 对应的外角
    value: "180 - 90"
    expect: "90"
updated: "2026-12-17"
---

<p class="mc-orig-center mc-orig-large">内角是图形里面的角</p>
<p class="mc-orig-center"><img src="/images/interior-exterior-angles.svg" alt="多边形的顶点，沿延长边标出内角和外角" height="125" width="315"></p>
<p>再看一个例子：</p>
<p class="mc-orig-center"><img src="/images/interior-exterior-angles2.svg" alt="内角和外角并排，组成一条 180 度的直线" height="182" width="310"></p>
<p>当我们把内角和它对应的外角加起来，就得到一个<a href="https://www.mathsisfun.com/geometry/straight-angle.html" target="_blank" rel="noopener">平角</a> <span class="mc-orig-large">（180°）</span>，所以它们叫做<a href="https://www.mathsisfun.com/geometry/supplementary-angles.html" target="_blank" rel="noopener">「补角」</a>。</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-float-lt"><img src="/images/interior-angles-quad.svg" alt="三角形内角标着 80°、70° 和 30°" height="140" width="140"></div>
<p>内角出现在所有多边形里，从三角形到复杂的图形都有。</p>
<p>一个图形的内角总和取决于它有几条边。</p>
<p>更多信息请看<a href="https://www.mathsisfun.com/geometry/interior-angles-polygons.html" target="_blank" rel="noopener">多边形的内角</a>。</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/interior-angles-polygons.html" target="_blank" rel="noopener">多边形的内角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/exterior-angles.html" target="_blank" rel="noopener">外角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/supplementary-angles.html" target="_blank" rel="noopener">补角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/complementary-angles.html" target="_blank" rel="noopener">余角</a></li>
<li><a href="https://www.mathsisfun.com/angle180.html" target="_blank" rel="noopener">直线上的角</a></li>
<li><a href="https://www.mathsisfun.com/angle360.html" target="_blank" rel="noopener">一个点周围的角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/degrees.html" target="_blank" rel="noopener">度（角）</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 8 项先打开数学乐原文。</p>
</div>
