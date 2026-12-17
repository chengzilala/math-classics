---
id: triangle-area
title: 三角形面积
faithful: true
seo_title: "平面图形的面积：三角形、长方形、圆等面积公式图文讲解"
section: geometry
chapter: perimeter-area
category: 几何
level: 小学
summary: "面积是表面的大小；常见平面图形面积公式：三角形 ½ × b × h，长方形 w × h，圆 πr²。"
interaction: triangle-area-lab
interaction_note: 拖一拖底和高，切换「两块拼成平行四边形」，下面实时显示「底 × 高 ÷ 2」的计算过程。
examples:
  - question: 底 6、高 4 的三角形，面积是多少？
    answer: "12"
    note: 6 × 4 = 24，再除以 2 得 12（平方单位）。
  - question: 底 10、高 7 的三角形，面积是多少？
    answer: "35"
    note: 10 × 7 = 70，再除以 2 得 35。
  - question: 底 5、高 12 的三角形，面积是多少？
    answer: "30"
    note: 5 × 12 = 60，60 ÷ 2 = 30。
  - question: 两条直角边 3 和 4 的直角三角形，面积是多少？
    answer: "6"
    note: 两条直角边互为底和高：3 × 4 ÷ 2 = 6。
  - question: 两条直角边 6 和 8 的直角三角形，面积是多少？
    answer: "24"
    note: 6 × 8 ÷ 2 = 24。
  - question: 底 9、高 6 的三角形，面积是多少？
    answer: "27"
    note: 9 × 6 = 54，54 ÷ 2 = 27；54 是拼成的平行四边形面积。
  - question: 一个钝角三角形底 7、高 4，面积是多少？
    answer: "14"
    note: 高虽然落在底边延长线上，算法不变：7 × 4 ÷ 2 = 14。
  - question: 面积 24、底 8，高是多少？
    answer: "6"
    note: 反过来算：高 = 面积 × 2 ÷ 底 = 48 ÷ 8 = 6。
  - question: 面积 36、底 9，高是多少？
    answer: "8"
    note: 36 × 2 = 72，72 ÷ 9 = 8。
  - question: 面积 30、高 6，底是多少？
    answer: "10"
    note: 底 = 面积 × 2 ÷ 高 = 60 ÷ 6 = 10。
exercises:
  - kind: concept
    question: 三角形面积为什么要除以 2？
    options:
      - 两个完全一样的三角形能拼成一个平行四边形
      - 因为三角形的边比长方形少
      - 因为三角形有三个角
      - 因为面积单位要减半
    answer: 0
    hint: 拿两个一样的三角形，转一下拼起来看看。
    note: 拼出的平行四边形面积是「底 × 高」，一个三角形只占它的一半。
  - kind: concept
    question: 「三角形的高」指的是哪一条？
    options:
      - 从底所对的顶点，到底边（或底边延长线）的垂直距离
      - 三角形最长的那条边
      - 连接两个顶点的任意一条线段
      - 底边的一半
    answer: 0
    hint: 关键词是「垂直」。
    note: 高必须垂直于底，不一定是三角形里的某条边；钝角三角形的高还在底边延长线上。
  - kind: calc
    question: 底 5、高 12 的三角形，面积是多少？
    options:
      - "30"
      - "60"
      - "17"
      - "42"
    answer: 0
    hint: 5 × 12 = 60，再除以 2。
    note: 60 ÷ 2 = 30。
  - kind: transfer
    question: 一个三角形面积 36、底 9，高是多少？
    options:
      - "8"
      - "4"
      - "18"
      - "72"
    answer: 0
    hint: 高 = 面积 × 2 ÷ 底。
    note: 36 × 2 = 72，72 ÷ 9 = 8。
checks:
  - label: 底 6 高 4 的面积
    value: "6*4/2"
    expect: "12"
  - label: 底 10 高 7 的面积
    value: "10*7/2"
    expect: "35"
  - label: 底 5 高 12 的面积
    value: "5*12/2"
    expect: "30"
  - label: 直角边 3 和 4 的面积
    value: "3*4/2"
    expect: "6"
  - label: 直角边 6 和 8 的面积
    value: "6*8/2"
    expect: "24"
  - label: 底 9 高 6 的面积
    value: "9*6/2"
    expect: "27"
  - label: 底 7 高 4 的面积
    value: "7*4/2"
    expect: "14"
  - label: 面积 24 底 8 求高
    value: "24*2/8"
    expect: "6"
  - label: 面积 36 底 9 求高
    value: "36*2/9"
    expect: "8"
  - label: 面积 30 高 6 求底
    value: "30*2/6"
    expect: "10"
  - label: 长 5 宽 3 的长方形面积
    value: "5*3"
    expect: "15"
  - label: 半径 3 的圆面积（保留两位小数）
    value: "3.141592653589793*3**2"
    expect: "28.274333882308138"
  - label: 底 20 高 12 的三角形面积
    value: "20*12/2"
    expect: "120"
  - label: 草地 A 正方形面积
    value: "20*20"
    expect: "400"
  - label: 草地 B 三角形面积
    value: "20*14/2"
    expect: "140"
  - label: 草地总面积
    value: "20*20 + 20*14/2"
    expect: "540"
  - label: 剪草收入（每平方米 0.10 美元）
    value: "0.10*540"
    expect: "54"
updated: "2026-12-17"
order: 32
---

<p class="mc-orig-center"><i>面积是表面的大小！<br>
想了解更多，看<a href="https://www.mathsisfun.com/geometry/area.html" target="_blank" rel="noopener">面积</a>，或者试试<a href="https://www.mathsisfun.com/area-calculation-tool.html" target="_blank" rel="noopener">面积计算工具</a>。</i></p>
<div class="mc-orig-box-row">
<div class="mc-orig-box">
<div><a href="https://www.mathsisfun.com/triangle.html" target="_blank" rel="noopener"><img src="/images/area/triangle-area.svg" alt="底为 b、垂直高为 h 的三角形" height="87" width="99"></a></div> <a href="https://www.mathsisfun.com/triangle.html" target="_blank" rel="noopener">三角形</a><br>
<span class="mc-orig-large">面积 = ½ × b × h</span><br>
b = 底<br>
h = 垂直高
</div>

<div class="mc-orig-box">
<div><a href="https://www.mathsisfun.com/geometry/square.html" target="_blank" rel="noopener"><img src="/images/area/square-area.svg" alt="边长为 a 的正方形" height="66" width="97"></a></div> <a href="https://www.mathsisfun.com/geometry/square.html" target="_blank" rel="noopener">正方形</a><br>
<span class="mc-orig-large">面积 = a<sup>2</sup></span><br>
a = 边长
</div>

<div class="mc-orig-box">
<div><a href="https://www.mathsisfun.com/geometry/rectangle.html" target="_blank" rel="noopener"><img src="/images/area/rect-area.svg" alt="宽为 w、高为 h 的长方形" height="65" width="100"></a></div> <a href="https://www.mathsisfun.com/geometry/rectangle.html" target="_blank" rel="noopener">长方形</a><br>
<span class="mc-orig-large">面积 = w × h</span><br>
w = 宽<br>
h = 高
</div>

<div class="mc-orig-box">
<div><a href="https://www.mathsisfun.com/geometry/parallelogram.html" target="_blank" rel="noopener"><img src="/images/area/para-area.svg" alt="底为 b、垂直高为 h 的平行四边形" height="65" width="104"></a></div> <a href="https://www.mathsisfun.com/geometry/parallelogram.html" target="_blank" rel="noopener">平行四边形</a><br>
<span class="mc-orig-large">面积 = b × h</span><br>
b = 底<br>
h = 垂直高
</div>

<div class="mc-orig-box">
<div><a href="https://www.mathsisfun.com/geometry/trapezoid.html" target="_blank" rel="noopener"><img src="/images/area/trap-area.svg" alt="平行边为 a 和 b、垂直高为 h 的梯形" height="90" width="104"></a></div> <a href="https://www.mathsisfun.com/geometry/trapezoid.html" target="_blank" rel="noopener">梯形（美国叫法）</a><br>
<a href="https://www.mathsisfun.com/geometry/trapezoid.html" target="_blank" rel="noopener">梯形（英国叫法）</a><br>
<span class="mc-orig-large">面积 = ½(a+b) × h</span><br>
h = 垂直高
</div>

<div class="mc-orig-box">
<div><a href="https://www.mathsisfun.com/geometry/circle-area.html" target="_blank" rel="noopener"><img src="/images/area/circle-area.svg" alt="半径为 r 的圆" height="68" width="68"></a></div> <a href="https://www.mathsisfun.com/geometry/circle-area.html" target="_blank" rel="noopener">圆</a><br>
<span class="mc-orig-large">面积 = <span class="mc-orig-times">π</span>r<sup>2</sup></span><br>
r = 半径
</div>

<div class="mc-orig-box">
<div><a href="https://www.mathsisfun.com/geometry/ellipse.html" target="_blank" rel="noopener"><img src="/images/area/ellipse-area.svg" alt="半长轴为 a、半短轴为 b 的椭圆" height="57" width="99"></a></div> <a href="https://www.mathsisfun.com/geometry/ellipse.html" target="_blank" rel="noopener">椭圆</a><br>
<span class="mc-orig-large">面积 = <span class="mc-orig-times">π</span>ab</span><br>
</div>

<div class="mc-orig-box">
<div><a href="https://www.mathsisfun.com/geometry/circle-sector-segment.html" target="_blank" rel="noopener"><img src="/images/area/sector-area.svg" alt="半径为 r、角度为 theta 的扇形" height="68" width="89"></a></div> <a href="https://www.mathsisfun.com/geometry/circle-sector-segment.html" target="_blank" rel="noopener">扇形</a><br>
<span class="mc-orig-large">面积 = ½ × r<sup>2</sup> × θ </span><br>
r = 半径<br>
θ = 以<b>弧度</b>表示的角度
</div>

</div>

<div class="mc-orig-tip">

<div class="mc-orig-center"> <img src="/images/altitude.svg" alt="直角显示高 h 垂直于底 b" height="73" width="112"><br>
注：<b>h</b> 与 <b>b</b> 成<a href="https://www.mathsisfun.com/rightangle.html" target="_blank" rel="noopener">直角</a>
</div>

</div>

<div class="mc-orig-example">
<h3>例子：这个长方形的面积是多少？</h3>

<p class="mc-orig-center"><img src="/images/area-rectangle.svg" alt="宽 5、高 3 的长方形" height="111" width="163"></p>
<p>公式是：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">面积 = w × h</span><br>
w = 宽<br>
h = 高</p>
<p>我们知道 <b>w = 5</b> 和 <b>h = 3</b>，所以：</p>
<p class="mc-orig-center mc-orig-larger">面积 = 5 × 3 = <b>15</b></p>
</div>

<div class="mc-orig-example">
<h3>例子：这个圆的面积是多少？</h3>

<p class="mc-orig-center"><img src="/images/circle-area-ex.svg" alt="半径 3 的圆" height="119" width="119"></p>
<p class="mc-orig-center">半径 = r = 3</p>

<table style="border: 0; margin:auto;">
<tr>
<td style="text-align:right;"><span class="mc-orig-larger">面积</span></td>
<td>&nbsp;</td>
<td><span class="mc-orig-larger">= <span class="mc-orig-times">π</span> × r<sup>2</sup></span></td>
</tr>
<tr>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td><span class="mc-orig-larger">= <span class="mc-orig-times">π</span> × 3<sup>2</sup></span></td>
</tr>
<tr>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td><span class="mc-orig-larger">= <span class="mc-orig-times">π</span> × (3 × 3)</span></td>
</tr>
<tr>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td><span class="mc-orig-larger">= 3.14159... × 9</span></td>
</tr>
<tr>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td><span class="mc-orig-larger">= <b>28.27</b>（保留两位小数）</span></td>
</tr>
</table>
</div>

<div class="mc-orig-example">
<h3>例子：这个三角形的面积是多少？</h3>

<p class="mc-orig-center"><img src="/images/triangle-area-example.svg" alt="底 20、高 12 的三角形" height="135" width="217"></p>
<p class="mc-orig-center">高 = h = 12</p>
<p class="mc-orig-center">底 = b = 20</p>
<p class="mc-orig-center mc-orig-larger">面积 = ½ × b × h = ½ × 20 × 12 = <b>120</b></p>
</div>

<div class="mc-orig-gap"></div>
<p>再看一个难一点的例子：</p>

<div class="mc-orig-example">
<h3>例子：山姆剪草，每平方米收 0.10 美元</h3>

<h3>山姆剪这块草地能挣多少钱：</h3>

<p class="mc-orig-center"><img src="/images/area-grass.svg" alt="标有尺寸的 L 形草地" height="118" width="205"></p>
<p>我们把这块面积分成两部分：</p>
<p class="mc-orig-center"><img src="/images/area-grass2.svg" alt="L 形草地分成正方形 A 和三角形 B" height="118" width="205"></p>
<p>部分 A 是一个正方形：</p>
<div class="mc-orig-so">A 的面积 = a<sup>2</sup> = 20m × 20m = 400m<sup>2</sup></div>
<p>部分 B 是一个三角形。侧过来看，它的底是 20m，高是 14m。</p>
<div class="mc-orig-so">B 的面积 = ½b × h = ½ × 20m × 14m = 140m<sup>2</sup></div>
<p>所以总面积是：</p>
<div class="mc-orig-so">面积 = A 的面积 + B 的面积 = 400m<sup>2</sup> + 140m<sup>2</sup> = 540m<sup>2</sup></div>
<div class="mc-orig-gap"></div>
<p>山姆每平方米收 0.10 美元</p>
<div class="mc-orig-so">山姆的收入 = 0.10 美元 × 540m<sup>2</sup> = 54 美元</div>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1754&amp;site=1&amp;qs=1754_1755_1756_1757_1758_1759_1760_1761_3250_3251" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1755&amp;site=1&amp;qs=1754_1755_1756_1757_1758_1759_1760_1761_3250_3251" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1756&amp;site=1&amp;qs=1754_1755_1756_1757_1758_1759_1760_1761_3250_3251" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1757&amp;site=1&amp;qs=1754_1755_1756_1757_1758_1759_1760_1761_3250_3251" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1758&amp;site=1&amp;qs=1754_1755_1756_1757_1758_1759_1760_1761_3250_3251" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1759&amp;site=1&amp;qs=1754_1755_1756_1757_1758_1759_1760_1761_3250_3251" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1760&amp;site=1&amp;qs=1754_1755_1756_1757_1758_1759_1760_1761_3250_3251" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1761&amp;site=1&amp;qs=1754_1755_1756_1757_1758_1759_1760_1761_3250_3251" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3250&amp;site=1&amp;qs=1754_1755_1756_1757_1758_1759_1760_1761_3250_3251" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3251&amp;site=1&amp;qs=1754_1755_1756_1757_1758_1759_1760_1761_3250_3251" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/area-calculation-tool.html" target="_blank" rel="noopener">面积计算工具</a></li>
<li><a href="https://www.mathsisfun.com/geometry/area.html" target="_blank" rel="noopener">面积</a></li>
<li><a href="https://www.mathsisfun.com/geometry/area-irregular-polygons.html" target="_blank" rel="noopener">不规则多边形的面积</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何目录</a></li>
</ul>
</div>
