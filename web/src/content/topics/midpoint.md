---
id: midpoint
title: 中点坐标
faithful: true
seo_title: "中点坐标公式：线段中点的 x、y 坐标怎样算"
section: geometry
chapter: coordinates
category: 几何
level: 初中
summary: "线段的中点在两个端点正中间：把两个 x 坐标相加除以 2，两个 y 坐标相加除以 2，就得到中点 M 的坐标。"
interaction: linear-function
interaction_note: "拖动直线上的点，观察直线方程与图像的变化。"
examples:
  - question: "求点 A(−3, 5) 和点 B(8, −1) 的中点。"
    answer: "M = (2.5, 2)"
    note: "x = ((−3) + 8) / 2 = 5/2 = 2.5，y = (5 + (−1)) / 2 = 4/2 = 2。"
  - question: "求点 A(3, 4) 和点 B(11, 8) 的中点。"
    answer: "M = (7, 6)"
    note: "x = (3 + 11) / 2 = 7，y = (4 + 8) / 2 = 6。"
  - question: "求点 A(0, 0) 和点 B(6, 8) 的中点。"
    answer: "M = (3, 4)"
    note: "x = (0 + 6) / 2 = 3，y = (0 + 8) / 2 = 4。"
exercises:
  - kind: concept
    question: "线段的中点坐标怎样求？"
    options:
      - 两个端点的 x 坐标相加除以 2，y 坐标相加除以 2
      - 两个端点的坐标相乘
      - 只把两个端点的 x 坐标相加
      - 两个端点的坐标相减
    answer: 0
    hint: "中点的 x 是两个 x 值的平均数，y 也一样。"
    note: "M = ((xA + xB) / 2, (yA + yB) / 2)。"
  - kind: calc
    question: "端点 (2, 6) 和 (8, 10) 的中点坐标是多少？"
    options:
      - "(5, 8)"
      - "(10, 16)"
      - "(6, 4)"
      - "(3, 2)"
    answer: 0
    hint: "分别把 x 和 y 相加再除以 2。"
    note: "x = (2 + 8) / 2 = 5，y = (6 + 10) / 2 = 8。"
  - kind: transfer
    question: "线段 AB 的中点是 M(4, 3)，A 是 (1, 1)，B 的坐标是多少？"
    options:
      - "(7, 5)"
      - "(5, 4)"
      - "(3, 2)"
      - "(2, 2)"
    answer: 0
    hint: "中点坐标是两端点的平均数，反过来 B 的坐标 = 2M − A。"
    note: "B = (2 × 4 − 1, 2 × 3 − 1) = (7, 5)。"
checks:
  - label: (-3,5) 与 (8,-1) 中点的 x 坐标
    value: "((-3)+8)/2"
    expect: "5/2"
  - label: (-3,5) 与 (8,-1) 中点的 y 坐标
    value: "(5+(-1))/2"
    expect: "2"
  - label: (3,4) 与 (11,8) 中点的 x 坐标
    value: "(3+11)/2"
    expect: "7"
  - label: (3,4) 与 (11,8) 中点的 y 坐标
    value: "(4+8)/2"
    expect: "6"
  - label: (0,0) 与 (6,8) 中点的 x 坐标
    value: "(0+6)/2"
    expect: "3"
updated: "2026-12-17"
---

<div class="mc-orig-def">

<h3>坐标点</h3>

<p class="mc-orig-float-rt"><img src="/images/coordinates-cartesian-sm.gif" alt="标着点 (12,5) 的图" height="120" width="164"><br>
这里点 <b>(12,5)</b> 是<br>
横向 12 个单位，向上 5 个单位</p>
<p>我们可以用<a href="https://www.mathsisfun.com/data/cartesian-coordinates.html" target="_blank" rel="noopener">直角坐标</a>，通过一个点<b>横向走多远</b>和<b>向上走多高</b>来确定一个<a href="https://www.mathsisfun.com/geometry/point.html" target="_blank" rel="noopener">点</a>的位置：</p>

<div style="clear:both"></div>
</div>

<p>当我们知道一条<a href="https://www.mathsisfun.com/geometry/line.html" target="_blank" rel="noopener">线段</a>的<b>两个端点</b>时，就能找到<b>中点 “M”</b>（试着拖动端点）：</p>

<div class="mc-mif-widget" data-mif-widget="geom-line-mid"></div>

<h2>线段的中点</h2>

<p class="mc-orig-float-rt"><img src="/images/algebra/midpoint-line-a.svg" alt="A 和 B 之间的中点的线" height="208" width="219"></p>
<p>中点就在两个端点<b>正中间</b>：</p>
<ul>
<li>它的 <b>x 值</b>在两个 x 值的中间</li>
<li>它的 <b>y 值</b>在两个 y 值的中间</li>
</ul>
<p>计算方法：</p>
<ul>
<li>把两个 “x” 坐标相加，除以 2</li>
<li>把两个 “y” 坐标相加，除以 2</li>
</ul>
<p class="mc-orig-float-rt"><img src="/images/algebra/midpoint-line.svg" alt="线段的中点" height="255" width="304"></p>
<p>换句话说，它的 <b>x 值</b>是点 A 和 B 的 x 值的<b>平均数</b>（y 也一样）。</p>
<div style="clear:both"></div>
<p>写成公式：</p>
<p class="mc-orig-center mc-orig-large">M <em>=</em> ( <span class="mc-orig-intbl"> <em>x<sub>A</sub>+x<sub>B</sub></em> <strong>2</strong> </span> <span class="mc-orig-larger">, </span> <span class="mc-orig-intbl"> <em>y<sub>A</sub>+y<sub>B</sub></em> <strong>2</strong> </span> <span class="mc-orig-larger"> )</span></p>
<div style="clear:both"></div>

<div class="mc-orig-example">
<h3>例子：这里的中点是哪里？</h3>

<p class="mc-orig-float-lt"><img src="/images/algebra/midpoint-line-ex.gif" alt="线段的中点" height="207" width="262"></p>
<p class="mc-orig-large">M <em>=</em> ( <span class="mc-orig-intbl"> <em>x<sub>A</sub>+x<sub>B</sub></em> <strong>2</strong> </span> ,  <span class="mc-orig-intbl"> <em>y<sub>A</sub>+y<sub>B</sub></em> <strong>2</strong> </span>  )</p>
<p class="mc-orig-large">M <em>=</em> ( <span class="mc-orig-intbl"> <em>(−3)+8</em> <strong>2</strong> </span> ,  <span class="mc-orig-intbl"> <em>5+(−1)</em> <strong>2</strong> </span>  )</p>
<p class="mc-orig-large">M <em>=</em> ( 5/2, 4/2 )</p>
<p class="mc-orig-large">M <em>=</em> ( 2.5, 2 )</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=527&amp;site=1&amp;qs=527_528_1167_7389_7390_7391_7392_7393_7394_1168" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=528&amp;site=1&amp;qs=527_528_1167_7389_7390_7391_7392_7393_7394_1168" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1167&amp;site=1&amp;qs=527_528_1167_7389_7390_7391_7392_7393_7394_1168" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7389&amp;site=1&amp;qs=527_528_1167_7389_7390_7391_7392_7393_7394_1168" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7390&amp;site=1&amp;qs=527_528_1167_7389_7390_7391_7392_7393_7394_1168" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7391&amp;site=1&amp;qs=527_528_1167_7389_7390_7391_7392_7393_7394_1168" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7392&amp;site=1&amp;qs=527_528_1167_7389_7390_7391_7392_7393_7394_1168" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7393&amp;site=1&amp;qs=527_528_1167_7389_7390_7391_7392_7393_7394_1168" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7394&amp;site=1&amp;qs=527_528_1167_7389_7390_7391_7392_7393_7394_1168" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1168&amp;site=1&amp;qs=527_528_1167_7389_7390_7391_7392_7393_7394_1168" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/equation_of_line.html" target="_blank" rel="noopener">直线方程</a></li>
<li><a href="https://www.mathsisfun.com/straight-line-graph-calculate.html" target="_blank" rel="noopener">直线图像计算器</a></li>
<li><a href="https://www.mathsisfun.com/geometry/parallelogram-in-quadrilateral.html" target="_blank" rel="noopener">任意四边形中的平行四边形</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
