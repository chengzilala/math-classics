---
id: arc-sector
title: 弧与扇形
faithful: true
seo_title: "扇形与弓形：面积公式、弧长公式（弧度与角度）图文讲解"
section: geometry
chapter: circles-advanced
category: 几何
level: 初中
summary: "圆有扇形和弓形两种“切片”：扇形面积 = θ/2 × r²（弧度），弓形面积 = 扇形减去三角形，弧长 L = θ × r。"
interaction: circle-area
interaction_note: "拖动角度，看扇形、弓形的面积和弧长怎么变化。"
examples:
  - question: "半径是 4、圆心角是 1 弧度的扇形，面积是多少？"
    answer: "8"
    note: "扇形面积 = θ/2 × r² = 1/2 × 4² = 8。"
  - question: "半径是 6、圆心角是 60° 的扇形，弧长是多少（用 π 表示）？"
    answer: "2π ≈ 6.28"
    note: "弧长 L = θ × π/180 × r = 60 × π/180 × 6 = 2π ≈ 6.28。"
  - question: "半径是 5、圆心角是 90° 的扇形，面积是多少（用 π 表示）？"
    answer: "25π/4 ≈ 19.63"
    note: "扇形面积 = (θ × π/360) × r² = (90 × π/360) × 25 = 25π/4 ≈ 19.63。"
  - question: "半径是 10、圆心角是 1 弧度的圆弧，弧长是多少？"
    answer: "10"
    note: "弧长 L = θ × r = 1 × 10 = 10。"
exercises:
  - kind: concept
    question: "圆被一条弦切下来的那一块叫什么？"
    options:
      - 弓形
      - 扇形
      - 弧
      - 切线
    answer: 0
    hint: "扇形的两条边是半径；被弦切下来的那块叫另一种名字。"
    note: "扇形像披萨切片，两条边是半径；弓形是被一条弦切下来的部分。"
  - kind: calc
    question: "半径是 4、圆心角是 1 弧度的扇形，面积是多少？"
    options:
      - "8"
      - "16"
      - "4"
      - "2"
    answer: 0
    hint: "用弧度公式：面积 = θ/2 × r²。"
    note: "面积 = 1/2 × 4² = 8。"
  - kind: transfer
    question: "半径是 3、圆心角是 120° 的扇形，弧长是多少？"
    options:
      - "2π"
      - "3π"
      - "π"
      - "6π"
    answer: 0
    hint: "先用 120 × π/180 把角度换成弧度，再乘半径。"
    note: "弧长 L = 120 × π/180 × 3 = 2π。"
checks:
  - label: 半径 4、圆心角 1 弧度的扇形面积
    value: "1/2*4**2"
    expect: "8"
  - label: 半径 6、圆心角 60 度的弧长
    value: "60*pi/180*6"
    expect: "2*pi"
  - label: 半径 5、圆心角 90 度的扇形面积
    value: "90*pi/360*5**2"
    expect: "25*pi/4"
  - label: 半径 10、圆心角 1 弧度的弧长
    value: "1*10"
    expect: "10"
  - label: 半径 3、圆心角 120 度的弧长
    value: "120*pi/180*3"
    expect: "2*pi"
updated: "2026-12-17"
---

<p class="mc-orig-float-rt"><img src="/images/geometry/circle-slices.svg" alt="圆的扇形与弓形" height="195" width="195"></p>

<h2>切片</h2>

<p><a href="https://www.mathsisfun.com/geometry/circle.html" target="_blank" rel="noopener">圆</a>有两种主要的“切片”：</p>
<ul class="mc-orig-disc">
	<li><b>扇形</b>就像一块披萨切片，两条边都是半径</li>
	<li><b>弓形</b>是被一条“弦”（连接圆上两点的线段）切下来的那部分圆</li>

</ul>

<h2>试一试！</h2>

<div class="mc-orig-simple-table">

	<table style="border: 0; margin:auto;">
		<tr style="text-align:center;">
			<th scope="col">扇形</th>
			<th scope="col">弓形</th>
		</tr>
		<tr>
			<td>

<div class="mc-mif-widget" data-mif-widget="geom-circle-sector"></div></td>
			<td>

<div class="mc-mif-widget" data-mif-widget="geom-circle-segment"></div></td>
		</tr>
	</table>
</div>

<h2>扇形的面积</h2>

<div class="mc-orig-float-rt"><img src="/images/fractions/pizza-slice.jpg" alt="一块披萨" height="130" width="200"></div>
<p>我们可以把扇形的角与整个圆的角作比较，来算出扇形的面积。</p>
<p class="mc-orig-center"><i>注意：我们这里用<a href="https://www.mathsisfun.com/geometry/radians.html" target="_blank" rel="noopener">弧度</a>来表示角。</i></p>
<div style="clear: both;"></div>

<p class="mc-orig-center"><img src="/images/geometry/circle-sector-area.svg" alt="扇形的面积" height="245" width="410"></p>
<p>推理是这样的：</p>
<div class="mc-orig-two">
<span class="mc-orig-lt">一个圆的角是 2<span class="mc-orig-times">π</span>，面积是：</span><span class="mc-orig-rt"><span class="mc-orig-times">π</span>r<sup>2</sup></span>
<span class="mc-orig-lt">扇形的角是 <span class="mc-orig-times">θ</span> <b>而不是</b> 2<span class="mc-orig-times">π</span>，所以它的面积是：</span><span class="mc-orig-rt"><span class="mc-orig-intbl"><em><span class="mc-orig-times">θ</span></em><strong>2<span class="mc-orig-times">π</span></strong></span> ×<span class="mc-orig-times"> π</span>r<sup>2</sup></span>
<span class="mc-orig-lt">化简后可得：</span><span class="mc-orig-rt"><span class="mc-orig-intbl"><em><span class="mc-orig-times">θ</span></em><strong>2</strong></span> × r<sup>2</sup></span>
</div>
<div class="mc-orig-gap"></div>
<p class="mc-orig-center mc-orig-large">扇形面积 <em>=</em> <span class="mc-orig-intbl"><em>θ</em><strong>2</strong></span> × r<sup>2</sup>   <i>（当 θ 用弧度时）</i></p>
<p class="mc-orig-center mc-orig-large">扇形面积 <em>=</em> <span class="mc-orig-intbl"><em>θ × <span class="mc-orig-times">π</span></em><strong>360</strong></span> × r<sup>2</sup>   <i>（当 θ 用角度时）</i></p>

<h2>弓形的面积</h2>

<div class="mc-orig-float-rt"><img src="/images/geometry/rainbow.jpg" alt="形成弓形的一道彩虹" height="93" width="250"></div>
<p>弓形的面积是扇形的面积减去下面涂成蓝色的三角形部分：</p>
<p class="mc-orig-center"><img src="/images/geometry/circle-segment-area.svg" alt="弓形的面积" height="217" width="224"></p>
<p>推导过程有点长，但结果只是对扇形公式稍作修改：</p>
<div style="clear:both"></div>

<p class="mc-orig-center mc-orig-large">弓形面积 <em>=</em> <span class="mc-orig-intbl"><em>θ − sin(θ)</em><strong>2</strong></span> × r<sup>2</sup>   <i>（当 θ 用弧度时）</i></p>
<p class="mc-orig-center mc-orig-large">弓形面积 <em>=</em> ( <span class="mc-orig-intbl"><em>θ × <span class="mc-orig-times">π</span></em><strong>360</strong></span> − <span class="mc-orig-intbl"><em>sin(θ)</em><strong>2</strong></span>) × r<sup>2</sup>   <i>（当 θ 用角度时）</i></p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-float-lt"><img src="/images/geometry/circle-arc-length.svg" alt="扇形的弧长" height="226" width="199"></p>

<h2>弧长</h2>

<p>弧长（<b>扇形或弓形</b>的）是：</p>
<p class="mc-orig-center mc-orig-large">L <em>=</em> θ × r   <i>（当 θ 用弧度时）</i></p>
<p class="mc-orig-center mc-orig-large">L <em>=</em> θ × <span class="mc-orig-intbl"><em><span class="mc-orig-times">π</span></em><strong>180</strong></span> × r   <i>（当 θ 用角度时）</i></p>
<div class="mc-orig-gap"></div>

<div class="mc-mif-widget" data-mif-widget="geom-circle-arclen"></div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=770&amp;site=1&amp;qs=770_771_772_773_1767_1768_1765_1766_3238_3239" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=771&amp;site=1&amp;qs=770_771_772_773_1767_1768_1765_1766_3238_3239" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=772&amp;site=1&amp;qs=770_771_772_773_1767_1768_1765_1766_3238_3239" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=773&amp;site=1&amp;qs=770_771_772_773_1767_1768_1765_1766_3238_3239" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1767&amp;site=1&amp;qs=770_771_772_773_1767_1768_1765_1766_3238_3239" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1768&amp;site=1&amp;qs=770_771_772_773_1767_1768_1765_1766_3238_3239" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1765&amp;site=1&amp;qs=770_771_772_773_1767_1768_1765_1766_3238_3239" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1766&amp;site=1&amp;qs=770_771_772_773_1767_1768_1765_1766_3238_3239" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3238&amp;site=1&amp;qs=770_771_772_773_1767_1768_1765_1766_3238_3239" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3239&amp;site=1&amp;qs=770_771_772_773_1767_1768_1765_1766_3238_3239" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/numbers/pi.html" target="_blank" rel="noopener">圆周率 π</a></li>
<li><a href="https://www.mathsisfun.com/geometry/plane.html" target="_blank" rel="noopener">平面</a></li>
<li><a href="https://www.mathsisfun.com/geometry/unit-circle.html" target="_blank" rel="noopener">单位圆</a></li>
<li><a href="https://www.mathsisfun.com/geometry/plane-geometry.html" target="_blank" rel="noopener">平面几何</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
