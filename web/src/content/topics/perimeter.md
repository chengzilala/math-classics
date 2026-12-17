---
id: perimeter
title: 周长
faithful: true
seo_title: "周长怎么算？平面图形周长公式图文讲解"
section: geometry
chapter: perimeter-area
category: 几何
level: 小学
summary: "周长是绕一个平面图形边缘走一圈的距离；长方形周长 = 2 ×（长 + 宽）。"
interaction: perimeter
interaction_note: 拖动长和宽，下面同时显示周长和面积，看看两者的单位有什么不同。
examples:
  - question: 长 8 厘米、宽 5 厘米的长方形，周长是多少厘米？
    answer: "26"
    note: 2 × (8 + 5) = 26 厘米。
  - question: 一个正方形边长 6 厘米，周长是多少厘米？
    answer: "24"
    note: 四条边一样长，4 × 6 = 24 厘米。
  - question: 长 6 厘米、宽 4 厘米的长方形，周长是多少厘米？
    answer: "20"
    note: 2 × (6 + 4) = 20 厘米；它的面积是 24 平方厘米，单位不同。
  - question: 一个长方形周长是 30 厘米，宽 6 厘米，长是多少厘米？
    answer: "9"
    note: 长 + 宽 = 30 ÷ 2 = 15，15 − 6 = 9 厘米。
exercises:
  - kind: concept
    question: 周长的单位应该是什么样的单位？
    options:
      - 长度单位，如厘米、米
      - 面积单位，如平方厘米
      - 体积单位，如立方厘米
      - 没有单位
    answer: 0
    hint: 周长是「绕一圈走多远」，量的是长度。
    note: 周长用厘米、米；面积才用平方厘米、平方米。
  - kind: calc
    question: 长 9 厘米、宽 4 厘米的长方形，周长是多少？
    options:
      - 26 厘米
      - 36 厘米
      - 13 厘米
      - 26 平方厘米
    answer: 0
    hint: 先算 9 + 4，再乘 2。
    note: 9 + 4 = 13，13 × 2 = 26 厘米。36 是它的面积，别弄混。
  - kind: transfer
    question: 一个正方形的周长是 28 厘米，它的边长是多少厘米？
    options:
      - 7
      - 14
      - 112
      - 24
    answer: 0
    hint: 正方形四条边一样长，周长 ÷ 4 就是边长。
    note: 28 ÷ 4 = 7 厘米。反过来，边长 7 的正方形周长就是 4 × 7 = 28 厘米。
checks:
  - label: 长 8 宽 5 的长方形周长
    value: "2*(8+5)"
    expect: "26"
  - label: 边长 6 的正方形周长
    value: "4*6"
    expect: "24"
  - label: 长 6 宽 4 的长方形周长
    value: "2*(6+4)"
    expect: "20"
  - label: 周长 30 宽 6 求长
    value: "30/2 - 6"
    expect: "9"
  - label: 边长 3 的正五边形周长
    value: "5*3"
    expect: "15"
  - label: 半径 4 的圆周长（π 取 3.1416）
    value: "2*3.1416*4"
    expect: "25.1328"
updated: "2026-12-17"
---

<p class="mc-orig-center mc-orig-larger">周长是绕一个平面图形一圈的距离。</p>

<div class="mc-orig-center">
<div class="mc-orig-box-plain"><img src="/images/area-perimeter.svg" alt=""><br>想象一下沿着田地的边缘<br>走一整圈的距离。</div>
</div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-example">
<h3>例子：这个长方形的周长是 <b>7+3+7+3</b> = <b>20</b></h3>

<p class="mc-orig-center"><img src="/images/perimeter-rectangle.svg" alt="长 7、宽 3 的长方形，展示周长计算" height="148" width="226"></p>
</div>

<div class="mc-orig-example">
<h3>例子：这个正<a href="https://www.mathsisfun.com/geometry/pentagon.html" target="_blank" rel="noopener">五边形</a>的周长</h3>

<p class="mc-orig-center"><img src="/images/perimeter-pentagon.svg" alt="五条边都标着 3 的正五边形" height="162" width="159"></p>
<p class="mc-orig-center mc-orig-large"><b>3 + 3 + 3 + 3 + 3</b> = <b>5×3 = 15</b></p>
</div>

<div class="mc-orig-float-rt"><img src="/images/circle.svg" alt="圆" height="231" width="220"></div>
<p><a href="https://www.mathsisfun.com/geometry/circle.html" target="_blank" rel="noopener">圆</a>的周长叫做圆周：</p>
<p class="mc-orig-center mc-orig-larger">圆周 = 2<span class="mc-orig-times">π</span> × 半径</p>
<div style="clear: both;"></div>

<div class="mc-orig-example">
<h3>例子：一个圆的半径是 4 厘米，它的周长是多少？</h3>

<p>用 <span class="mc-orig-times">π</span> <em>≈</em> 3.1416，然后保留两位小数：</p>
<p class="mc-orig-center mc-orig-large">圆周 = 2<span class="mc-orig-times">π</span>r = 2<span class="mc-orig-times">π</span> × 4 = 8<span class="mc-orig-times">π</span><br>
<em>≈</em> <b>25.13 厘米</b></p>

</div>

<h2 class="mc-orig-center">周长公式</h2>

<table class="mc-orig-simple-table mc-orig-center">
<tr>
<td style="text-align:center; min-width:100px;"><img src="/images/area/triangle-perim.svg" alt="三条边标着 a、b、c 的三角形" height="64" width="91"></td>
<td style="text-align:center;"><a href="https://www.mathsisfun.com/triangle.html" target="_blank" rel="noopener">三角形</a><br>
<span class="mc-orig-larger">周长 = a + b + c</span></td>
</tr>
<tr>
<td style="text-align:center;"><img src="/images/area/square-perim.svg" alt="正方形" height="94" width="93"></td>
<td style="text-align:center;"><a href="https://www.mathsisfun.com/geometry/square.html" target="_blank" rel="noopener">正方形</a><br>
<span class="mc-orig-larger">周长 = 4 × a</span><br>
a = 边长</td>
</tr>
<tr>
<td style="text-align:center;"><img src="/images/area/rect-perim.svg" alt="两边标着 a 和 b 的长方形" height="69" width="107"></td>
<td style="text-align:center;"><a href="https://www.mathsisfun.com/geometry/rectangle.html" target="_blank" rel="noopener">长方形</a><br>
<span class="mc-orig-larger">周长 = 2 × (a + b)</span></td>
</tr>
<tr>
<td style="text-align:center;"><img src="/images/area/quad-perim.svg" alt="四边形" height="80" width="97"></td>
<td style="text-align:center;"><a href="https://www.mathsisfun.com/quadrilaterals.html" target="_blank" rel="noopener">四边形</a><br>
<span class="mc-orig-larger">周长 = a + b + c + d</span></td>
</tr>
<tr>
<td style="text-align:center;"><img src="/images/area/circle-perim.svg" alt="圆" height="73" width="73"></td>
<td style="text-align:center;"><a href="https://www.mathsisfun.com/geometry/circle.html" target="_blank" rel="noopener">圆</a><br>
<span class="mc-orig-larger">圆周 = 2<span class="mc-orig-times">π</span>r</span><br>
r = 半径</td>
</tr>
<tr>
<td style="text-align:center;"><img src="/images/area/sector-perim.svg" alt="扇形" height="72" width="94"></td>
<td style="text-align:center;"><a href="https://www.mathsisfun.com/geometry/circle-sector-segment.html" target="_blank" rel="noopener">扇形</a><br>
<span class="mc-orig-larger">周长 = r(θ+2) </span><br>
r = 半径<br>
θ = 以<b>弧度</b>表示的角度</td>
</tr>
<tr>
<td style="text-align:center;"><img src="/images/area/ellipse-perim.svg" alt="椭圆" height="58" width="101"></td>
<td style="text-align:center;"><a href="https://www.mathsisfun.com/geometry/ellipse.html" target="_blank" rel="noopener">椭圆</a><br>
<span class="mc-orig-larger">周长 = <a href="https://www.mathsisfun.com/geometry/ellipse-perimeter.html" target="_blank" rel="noopener">非常难算！</a></span></td>
</tr>
</table>

<h2>自己试试看</h2>

<div class="mc-mif-widget" data-mif-widget="perimeter-ruler"></div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=625&amp;site=1&amp;qs=625_626_757_3225_758_759_760_3224_3226_3227" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=626&amp;site=1&amp;qs=625_626_757_3225_758_759_760_3224_3226_3227" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=757&amp;site=1&amp;qs=625_626_757_3225_758_759_760_3224_3226_3227" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3225&amp;site=1&amp;qs=625_626_757_3225_758_759_760_3224_3226_3227" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=758&amp;site=1&amp;qs=625_626_757_3225_758_759_760_3224_3226_3227" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=759&amp;site=1&amp;qs=625_626_757_3225_758_759_760_3224_3226_3227" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=760&amp;site=1&amp;qs=625_626_757_3225_758_759_760_3224_3226_3227" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3224&amp;site=1&amp;qs=625_626_757_3225_758_759_760_3224_3226_3227" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3226&amp;site=1&amp;qs=625_626_757_3225_758_759_760_3224_3226_3227" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3227&amp;site=1&amp;qs=625_626_757_3225_758_759_760_3224_3226_3227" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何目录</a></li>
</ul>
</div>
