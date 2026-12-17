---
id: using-protractor
title: 用量角器量角
faithful: true
seo_title: "量角器怎么用？量角刻度、读数与画角步骤图文讲解"
section: geometry
chapter: angles
category: 几何
level: 小学
summary: "量角器用来量角的度数，通常有内外两圈方向相反的刻度；读数前先判断这个角比 90° 大还是小，再用“到你了”的互动量出三角形里的三个角。"
interaction: triangle-classify
interaction_note: "拖动量角器，练习读出角的度数。"
examples:
  - question: "量角器外圈读数是 50°、内圈读数是 130°，这个角应该是多少度？"
    answer: "50°"
    note: "先判断角比 90° 小还是大：这个角是锐角，比 90° 小，所以读 50°。"
  - question: "一个三角形里的三个角分别是 70°、60°、50°，它们加起来是多少度？"
    answer: "180°"
    note: "70° + 60° + 50° = 180°，三角形内角和是 180°。"
  - question: "量角器上读出一个角是 110°，它是什么角？"
    answer: "钝角"
    note: "110° 大于 90° 且小于 180°，所以是钝角。"
  - question: "三角形里两个角分别是 65° 和 45°，第三个角是多少度？"
    answer: "70°"
    note: "180° − 65° − 45° = 70°。"
exercises:
  - kind: concept
    question: "用量角器量角时，如果量角器上有两圈刻度，应该怎么办？"
    options:
      - 先想清楚这个角比 90° 大还是小，再选对应的一圈
      - 永远读外圈
      - 永远读内圈
      - 两圈数字加起来
    answer: 0
    hint: "量角器的两圈数字方向相反。"
    note: "外圈和内圈方向相反；不确定时先问自己：“这个角应该比 90° 大还是小？”"
  - kind: calc
    question: "一个三角形量出两个角分别是 70° 和 60°，第三个角是多少度？"
    options:
      - 50°
      - 60°
      - 40°
      - 130°
    answer: 0
    hint: "三角形三个角加起来是 180°。"
    note: "180° − 70° − 60° = 50°。"
  - kind: transfer
    question: "一个角量出来是 90°，它是什么角？"
    options:
      - 直角
      - 锐角
      - 钝角
      - 平角
    answer: 0
    hint: "正好 90° 的角有专门的名称。"
    note: "正好 90° 的角是直角。"
checks:
  - label: 三角形已知两角 70 和 60 求第三角
    value: "180 - 70 - 60"
    expect: "50"
  - label: 三角形已知两角 65 和 45 求第三角
    value: "180 - 65 - 45"
    expect: "70"
  - label: 100 度角与 80 度角的和
    value: "100 + 80"
    expect: "180"
  - label: 量角器半圈刻度
    value: "180"
    expect: "180"
  - label: 三角形三个角 70 60 50 之和
    value: "70 + 60 + 50"
    expect: "180"
  - label: 平角的一半
    value: "180/2"
    expect: "90"
updated: "2026-12-17"
---

<p>这就是量角器，它帮我们量<span class="mc-orig-center">角的度数（用<a href="https://www.mathsisfun.com/geometry/degrees.html" target="_blank" rel="noopener">度</a>表示）：</span></p>

<div class="mc-orig-example" style="text-align: center;"><img src="/images/geometry/protractor.svg" alt="半圆量角器，标有 0 到 180 度的刻度" height="264" width="456">
	</div>

<h2>量角器既有趣又好用</h2>

<p>看一看这个动画（按播放按钮），了解怎样用量角器和直尺画出一个工整的角：</p>

<div class="mc-mif-widget" data-mif-widget="geom-construct-pro50"></div>

<h2>量角</h2>

<div class="mc-orig-def">
<p class="mc-orig-float-lt"><img src="/images/geometry/protractor-2-angles.gif" alt="量角器量一个角：内圈读 70°，外圈读 110°" height="158" width="277"></p>
<p>量角器通常有两组方向相反的数字。</p>
<p>外圈通常量的是向左开口的角，内圈量的是向右开口的角。</p>
<p>用哪一圈要小心！</p>
<p>拿不准的时候，想一想：<i>“这个角应该比 90° 大还是小？”</i></p>
</div>

<div class="mc-mif-widget" data-mif-widget="geom-construct-pro110"></div>

<h2>自己动手试一试！</h2>

<p>让我们来量一量三角形里面的角 <b>A、B</b> 和 <b>C</b>。拖动量角器，用方向键旋转它。</p>

<div class="mc-mif-widget" data-mif-widget="geom-protractor-angle"></div>
<p>小心该读量角器上的哪一圈。<i>提示：如果三个角都量对了，它们<a href="https://www.mathsisfun.com/proof180deg.html" target="_blank" rel="noopener">加起来会是 180°</a></i>。</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1812&amp;site=1&amp;qs=1812_1813_1814_1815_3320_3321_3322_3323_3324_3325" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1813&amp;site=1&amp;qs=1812_1813_1814_1815_3320_3321_3322_3323_3324_3325" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1814&amp;site=1&amp;qs=1812_1813_1814_1815_3320_3321_3322_3323_3324_3325" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1815&amp;site=1&amp;qs=1812_1813_1814_1815_3320_3321_3322_3323_3324_3325" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3320&amp;site=1&amp;qs=1812_1813_1814_1815_3320_3321_3322_3323_3324_3325" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3321&amp;site=1&amp;qs=1812_1813_1814_1815_3320_3321_3322_3323_3324_3325" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3322&amp;site=1&amp;qs=1812_1813_1814_1815_3320_3321_3322_3323_3324_3325" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3323&amp;site=1&amp;qs=1812_1813_1814_1815_3320_3321_3322_3323_3324_3325" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3324&amp;site=1&amp;qs=1812_1813_1814_1815_3320_3321_3322_3323_3324_3325" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3325&amp;site=1&amp;qs=1812_1813_1814_1815_3320_3321_3322_3323_3324_3325" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/construct-ruler-triangle.html" target="_blank" rel="noopener">用直尺和三角尺画图</a></li>
<li><a href="https://www.mathsisfun.com/geometry/construct-ruler-compass-1.html" target="_blank" rel="noopener">用直尺和圆规画图</a></li>
<li><a href="https://www.mathsisfun.com/geometry/constructions.html" target="_blank" rel="noopener">几何作图</a></li>
<li><a href="https://www.mathsisfun.com/geometry/degrees.html" target="_blank" rel="noopener">度（角）</a></li>
<li><a href="https://www.mathsisfun.com/geometry/interior-angles-polygons.html" target="_blank" rel="noopener">多边形的内角</a></li>
<li><a href="https://www.mathsisfun.com/angle180.html" target="_blank" rel="noopener">直线上的角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/supplementary-angles.html" target="_blank" rel="noopener">补角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
