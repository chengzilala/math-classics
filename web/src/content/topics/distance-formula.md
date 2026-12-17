---
id: distance-formula
title: 两点间的距离
faithful: true
seo_title: "两点间的距离公式：用勾股定理求平面与三维空间里的距离"
section: geometry
chapter: coordinates
category: 几何
level: 初中
summary: "知道两点的水平距离和竖直距离，就能用勾股定理算出它们之间的直线距离：c = √((xA−xB)² + (yA−yB)²)。"
interaction: pythagoras-squares
interaction_note: "拖动直角三角形的顶点，看三条边上的正方形面积如何变化。"
examples:
  - question: "求两点 (3,2) 和 (9,7) 之间的距离。"
    answer: "√61 ≈ 7.81"
    note: "(9 − 3)² + (7 − 2)² = 36 + 25 = 61，所以距离 = √61 ≈ 7.8102。"
  - question: "求两点 (7,−1) 和 (−3,5) 之间的距离。"
    answer: "√136 ≈ 11.66"
    note: "(−3 − 7)² + (5 − (−1))² = 100 + 36 = 136，所以距离 = √136 ≈ 11.66。"
  - question: "求两点 (8,2,6) 和 (3,5,7) 之间的距离。"
    answer: "√35 ≈ 5.9"
    note: "(8 − 3)² + (2 − 5)² + (6 − 7)² = 25 + 9 + 1 = 35，所以距离 = √35 ≈ 5.9。"
exercises:
  - kind: concept
    question: "求两点间的距离，用的是下面哪个定理？"
    options:
      - 勾股定理
      - 圆周率公式
      - 三角形面积公式
      - 平行线判定
    answer: 0
    hint: "把两点连成直角三角形的斜边。"
    note: "水平距离 a 和竖直距离 b 是直角边，两点间的距离 c 是斜边，所以用 a² + b² = c²。"
  - kind: calc
    question: "两点 (0,0) 和 (3,4) 之间的距离是多少？"
    options:
      - "5"
      - "7"
      - "12"
      - "25"
    answer: 0
    hint: "先平方再相加，最后开平方根。"
    note: "c = √(3² + 4²) = √(9 + 16) = √25 = 5。"
  - kind: transfer
    question: "三维空间中，两点 (1,2,3) 和 (1,2,7) 之间的距离是多少？"
    options:
      - "4"
      - "5"
      - "6"
      - "√7"
    answer: 0
    hint: "x 和 y 都相同，只有 z 不同。"
    note: "只有 z 不同，距离 = √((7 − 3)²) = √16 = 4。"
checks:
  - label: (9,7) 与 (3,2) 的距离平方
    value: "(9-3)**2 + (7-2)**2"
    expect: "61"
  - label: (9,7) 与 (3,2) 的距离
    value: "sqrt((9-3)**2 + (7-2)**2)"
    expect: "sqrt(61)"
  - label: (-3,5) 与 (7,-1) 的距离平方
    value: "(-3-7)**2 + (5-(-1))**2"
    expect: "136"
  - label: (8,2,6) 与 (3,5,7) 三维距离平方
    value: "(8-3)**2 + (2-5)**2 + (6-7)**2"
    expect: "35"
  - label: (0,0) 与 (3,4) 的距离
    value: "sqrt(3**2 + 4**2)"
    expect: "5"
updated: "2026-12-17"
---

<div class="mc-orig-fun">

<h3>快速说明</h3>

<p class="mc-orig-float-rt"><img src="/images/algebra/dist-pythag.svg" alt="直角三角形，两条直角边为 a 和 b，斜边标为距离" height="59" width="109"></p>
<p>当我们知道两点之间的<b>水平</b>距离和<b>竖直</b>距离时，就能这样算出直线距离：</p>
<p class="mc-orig-center mc-orig-larger">距离 = <span style="font-size:120%;">√</span><span class="mc-orig-overline"> a<sup>2</sup> + b<sup>2</sup> </span></p>
</div>

<div class="mc-orig-gap"></div>
<p class="mc-orig-float-lt"><img src="/images/algebra/dist-2-points-a.svg" alt="直角坐标平面上的两个点 A 和 B" height="181" width="248"></p>
<p>想象我们知道两个点（A 和 B）的位置，就像这里这样。</p>
<p>它们之间的距离是多少？</p>
<div style="clear:both"></div>
<div class="mc-orig-gap"></div>

<p class="mc-orig-float-lt"><img src="/images/algebra/dist-2-points-b.gif" alt="点 A 和 B 相连，成为直角三角形的斜边" height="192" width="225"></p>
<p>我们可以从 <span class="mc-orig-large">A</span> 向下画线，从 <span class="mc-orig-large">B</span> 横向画线，组成一个<a href="https://www.mathsisfun.com/right_angle_triangle.html" target="_blank" rel="noopener">直角三角形</a>。</p>
<p>借助<a href="https://www.mathsisfun.com/pythagoras.html" target="_blank" rel="noopener">勾股定理</a>，我们知道：</p>
<p class="mc-orig-center"><span class="mc-orig-large">a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup></span></p>
<div style="clear:both"></div>
<div class="mc-orig-gap"></div>

<p class="mc-orig-float-lt"><img src="/images/algebra/dist-2-points-c.gif" alt="直角三角形，水平边为 xA 减 xB，竖直边为 yA 减 yB" height="192" width="252"></p>
<p>现在标出点 A 和 B 的<a href="https://www.mathsisfun.com/data/cartesian-coordinates.html" target="_blank" rel="noopener">坐标</a>。</p>
<p class="mc-orig-center80 mc-orig-center"><span class="mc-orig-large">x<sub>A</sub></span> 表示点 <span class="mc-orig-large">A</span> 的 x 坐标<br>
<span class="mc-orig-large">y<sub>A</sub></span> 表示点 <span class="mc-orig-large">A</span> 的 y 坐标</p>
<p>水平距离 <span class="mc-orig-large"><b>a</b></span> 是 <span class="mc-orig-large"><b>(x<sub>A</sub> − x<sub>B</sub>)</b></span></p>
<p>竖直距离 <span class="mc-orig-large"><b>b</b></span> 是 <span class="mc-orig-large"><b>(y<sub>A</sub> − y<sub>B</sub>)</b></span></p>
<div class="mc-orig-gap"></div>

<p>现在我们可以解出 <span class="mc-orig-large">c</span>（两点之间的距离）：</p>
<div class="mc-orig-simple-table">
<div class="mc-orig-two"> <span class="mc-orig-lt">先写：</span><span class="mc-orig-large">c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup></span> <span class="mc-orig-lt">代入 a 和 b 的算式：</span><span class="mc-orig-large">c<sup>2</sup> = (x<sub>A</sub> − x<sub>B</sub>)<sup>2</sup> + (y<sub>A</sub> − y<sub>B</sub>)<sup>2</sup></span> <span class="mc-orig-lt">两边开平方：</span><span class="mc-orig-large">c = <span style="font-size:120%;">√</span><span class="mc-orig-overline">(x<sub>A</sub> − x<sub>B</sub>)<sup>2</sup> + (y<sub>A</sub> − y<sub>B</sub>)<sup>2</sup></span></span></div>
</div>
<p>完成！&nbsp;</p>

<h2>例子</h2>

<h3>例 1</h3>

<p class="mc-orig-float-lt"><img src="/images/algebra/dist-2-points-d.gif" alt="图上的两个点" height="192" width="225"></p>
<div class="mc-orig-two"> <span class="mc-orig-lt">代入数值：</span> <span class="mc-orig-rt">c = <span style="font-size:120%;">√</span><span class="mc-orig-overline">(9 − 3)<sup>2</sup> + (7 − 2)<sup>2</sup></span></span> <span class="mc-orig-lt">计算：</span> <span class="mc-orig-rt">c = <span style="font-size:120%;">√</span><span class="mc-orig-overline">6<sup>2</sup> + 5<sup>2</sup></span></span> <span class="mc-orig-lt"></span><span class="mc-orig-rt">
c = <span style="font-size:120%;">√</span><span class="mc-orig-overline">36 + 25</span><br>
c = <span style="font-size:120%;">√</span><span class="mc-orig-overline">61</span><br>
c = 7.8102...</span>
</div>
<div style="clear:both"></div>

<h3>例 2</h3>

<p>点的顺序<b>无所谓</b>。一旦把结果<b>平方</b>，它反正都会变成正的：</p>
<p class="mc-orig-float-lt"><img src="/images/algebra/dist-2-points-e.gif" alt="图上的两个点" height="191" width="225"></p>
<div class="mc-orig-two"> <span class="mc-orig-lt">代入数值：</span> <span class="mc-orig-rt">c = <span style="font-size:120%;">√</span><span class="mc-orig-overline">(3 − 9)<sup>2</sup> + (2 − 7)<sup>2</sup></span></span> <span class="mc-orig-lt">计算：</span> <span class="mc-orig-rt">c = <span style="font-size:120%;">√</span><span class="mc-orig-overline">(−6)<sup>2</sup> + (−5)<sup>2</sup></span></span> <span class="mc-orig-lt"></span><span class="mc-orig-rt">
c = <span style="font-size:120%;">√</span><span class="mc-orig-overline">36 + 25</span><br>
c = <span style="font-size:120%;">√</span><span class="mc-orig-overline">61</span><br>
c = 7.8102...</span></div>
<div style="clear:both"></div>

<h3>例 3</h3>

<p>这里还有一个带有负数坐标的例子……它照样行得通：</p>
<p class="mc-orig-float-lt"><img src="/images/algebra/dist-2-points-f.gif" alt="图上的两个点" height="208" width="262"></p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-two"> <span class="mc-orig-lt">代入数值：</span> <span class="mc-orig-rt">c = <span style="font-size:120%;">√</span><span class="mc-orig-overline">(−3 − 7)<sup>2</sup> + (5 − (−1))<sup>2</sup></span></span> <span class="mc-orig-lt">计算：</span> <span class="mc-orig-rt">c = <span style="font-size:120%;">√</span><span class="mc-orig-overline">(−10)<sup>2</sup> + 6<sup>2</sup></span></span> <span class="mc-orig-lt"></span> <span class="mc-orig-rt">
c = <span style="font-size:120%;">√</span><span class="mc-orig-overline">100 + 36</span><br>
c = <span style="font-size:120%;">√</span><span class="mc-orig-overline">136</span><br>
c = 11.66...</span>
</div>
<p><i>（注：√136 如果需要，还可以进一步化简成 2√34）</i></p>
<div style="clear:both"></div>

<h2>自己试试看</h2>

<p>拖动这些点：</p>

<div class="mc-mif-widget" data-mif-widget="geom-dist2pts"></div>

<h2>三个或更多维度</h2>

<p>在 3 维（甚至更多维！）中同样完全适用。</p>
<p>把<b>每个轴</b>的差平方，再把它们加起来，然后开平方根：</p>
<p class="mc-orig-center mc-orig-larger">距离 = <span style="font-size:120%;">√</span><span class="mc-orig-overline">(x<sub>A</sub> − x<sub>B</sub>)<sup>2</sup> + (y<sub>A</sub> − y<sub>B</sub>)<sup>2</sup> + (z<sub>A</sub> − z<sub>B</sub>)<sup>2</sup></span></p>
<p class="mc-orig-float-rt"><img src="/images/algebra/dist-2-points-3d.svg" alt="显示两点间距离的三维坐标系" height="348" width="401"></p>

<h3>例子：两点 (8,2,6) 和 (3,5,7) 之间的距离是：</h3>

<p class="mc-orig-large">&nbsp; = <span style="font-size:120%;">√</span><span class="mc-orig-overline">(8−3)<sup>2</sup> + (2−5)<sup>2</sup> + (6−7)<sup>2</sup></span><br>
&nbsp; = <span style="font-size:120%;">√</span><span class="mc-orig-overline">5<sup>2</sup> + (−3)<sup>2</sup> + (−1)<sup>2</sup></span><br>
&nbsp; = <span style="font-size:120%;">√</span><span class="mc-orig-overline">25 + 9 + 1</span><br>
&nbsp; = <span style="font-size:120%;">√</span><span class="mc-orig-overline">35</span></p>
<p>大约是 <b>5.9</b></p>
<p>更多内容请看<a href="https://www.mathsisfun.com/geometry/pythagoras-3d.html" target="_blank" rel="noopener">三维空间中的勾股定理</a><br></p>
<div style="clear:both"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=513&amp;site=1&amp;qs=513_514_1148_1149_2994_2995_2996_2997_4034_4035" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=514&amp;site=1&amp;qs=513_514_1148_1149_2994_2995_2996_2997_4034_4035" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1148&amp;site=1&amp;qs=513_514_1148_1149_2994_2995_2996_2997_4034_4035" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1149&amp;site=1&amp;qs=513_514_1148_1149_2994_2995_2996_2997_4034_4035" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2994&amp;site=1&amp;qs=513_514_1148_1149_2994_2995_2996_2997_4034_4035" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2995&amp;site=1&amp;qs=513_514_1148_1149_2994_2995_2996_2997_4034_4035" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2996&amp;site=1&amp;qs=513_514_1148_1149_2994_2995_2996_2997_4034_4035" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2997&amp;site=1&amp;qs=513_514_1148_1149_2994_2995_2996_2997_4034_4035" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=4034&amp;site=1&amp;qs=513_514_1148_1149_2994_2995_2996_2997_4034_4035" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=4035&amp;site=1&amp;qs=513_514_1148_1149_2994_2995_2996_2997_4034_4035" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/line-equation-2points.html" target="_blank" rel="noopener">由两点求直线方程</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
