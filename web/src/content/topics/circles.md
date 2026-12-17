---
id: circles
title: 圆
faithful: true
seo_title: "圆：半径、直径、周长、面积与切线、弦、弧、扇形图文讲解"
section: geometry
chapter: shapes
category: 几何
level: 小学
summary: "圆是平面上到圆心距离都相等的所有点；半径、直径、周长、面积之间有固定关系，周长 = π × 直径，面积 = π × 半径²。"
interaction: circle-area
interaction_note: "拖动圆上的点，看半径和周长怎么变化。"
examples:
  - question: "一个圆的直径是 100 米，沿着它走一圈大约走了多远？"
    answer: "314 米"
    note: "周长 = π × 直径 = 3.14159… × 100 ≈ 314 米。"
  - question: "一个半径是 1.2 米的圆，面积是多少（保留两位小数）？"
    answer: "4.52 平方米"
    note: "面积 = π × 1.2² = 3.14159… × 1.44 ≈ 4.52 平方米。"
  - question: "一个圆形花园的半径是 5 米，面积是多少（保留一位小数）？"
    answer: "78.5 平方米"
    note: "面积 = π × 5² = 3.14159… × 25 ≈ 78.5 平方米。"
  - question: "一个圆的半径是 7 厘米，直径是多少厘米？"
    answer: "14 厘米"
    note: "直径 = 2 × 半径 = 2 × 7 = 14 厘米。"
exercises:
  - kind: concept
    question: "圆上从一个点到另一个点、并且经过圆心的线段叫什么？"
    options:
      - 直径
      - 半径
      - 弦
      - 切线
    answer: 0
    hint: "经过圆心、两端都在圆上的那条弦。"
    note: "经过圆心的弦叫直径；从圆心到圆上一点的距离叫半径；切线只“碰”到圆，不穿过圆。"
  - kind: calc
    question: "一个圆的半径是 3 厘米，它的直径是多少厘米？"
    options:
      - 6 厘米
      - 3 厘米
      - 9 厘米
      - 1.5 厘米
    answer: 0
    hint: "直径是半径的两倍。"
    note: "直径 = 2 × 半径 = 2 × 3 = 6 厘米。"
  - kind: transfer
    question: "圆的周长和直径的比值大约是多少？"
    options:
      - 3.14159…
      - 2
      - 4
      - 1
    answer: 0
    hint: "周长 ÷ 直径 = π。"
    note: "周长 ÷ 直径 = π ≈ 3.14159265…；所以周长 = π × 直径。"
checks:
  - label: 直径 100 的圆周长
    value: "pi*100"
    expect: "314.159265358979"
  - label: 半径 1.2 的圆面积
    value: "pi*1.2**2"
    expect: "4.52389342116604"
  - label: 半径 5 的圆面积
    value: "pi*5**2"
    expect: "78.5398163397448"
  - label: 圆面积是同样宽度正方形的比例
    value: "pi/4"
    expect: "0.785398163397448"
  - label: 半径 1 的圆周长
    value: "2*pi"
    expect: "6.28318530717959"
  - label: 直径 2 的圆沿直径公式算面积
    value: "(pi/4)*2**2"
    expect: "3.14159265358979"
updated: "2026-12-17"
---

	<table style="border: 0; margin: auto;">
		<tr>
			<td><img src="/images/geometry/circle.svg" alt="圆" height="231" width="220"></td>
			<td>&nbsp;</td>
			<td>

<p>画一个圆很简单：</p>
<p class="mc-orig-center mc-orig-larger" style="max-width: 300px;"><i>画一条离中心点 “半径” 那么远的曲线。</i></p>
<p>于是：</p>
<p class="mc-orig-center mc-orig-large">所有点到中心的距离都相等。</p></td>
		</tr>
	</table>
<p class="mc-orig-float-rt"><img src="/images/geometry/circle-draw.jpg" alt="画圆" height="180" width="180"></p>

<h2>你可以自己画出来</h2>

<p>把图钉钉在木板上，把一个绳圈套在钉子上，再把铅笔插进绳圈里。保持绳子绷紧，就可以画出圆了！</p>
<div class="mc-orig-gap"></div>
<div style="clear: both;"></div>

<div class="mc-orig-float-lt">

<div class="mc-mif-widget" data-mif-widget="geom-circle-prop"></div>

</div>

<h2>动手玩一玩</h2>

<p>试着拖动这个点，看看半径和周长怎么变化。</p>
<p>（看看你能不能保持半径不变！）</p>
<div style="clear: both;"></div>

<h2>半径、直径和周长</h2>

<p class="mc-orig-center"><img src="/images/geometry/circle-rad-dia-circ.svg" alt="半径、直径、周长：圆的周长 ÷ 直径 = π = 3.14159…" height="197" width="475"></p>
<p><b>半径</b>是从圆心到圆上一点的距离。</p>
<p><b>直径</b>从圆的一边笔直穿过圆心到另一边。</p>
<p><b>周长</b>是绕圆走一圈的距离。</p>
<p>这里有一件很酷的事：</p>
<div class="mc-orig-center80">
<p class="mc-orig-larger mc-orig-center">当周长除以直径，我们得到 3.14159265……<br>
这个数就是 <span class="mc-orig-times">π</span>（<a href="https://www.mathsisfun.com/numbers/pi.html" target="_blank" rel="noopener">圆周率 Pi</a>）</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-center">
	<div class="mc-orig-box"><img src="/images/numbers/pi-dia.svg" alt="圆：直径 = 1，周长 = π" height="202" width="179"><br>所以当直径是 1 时，周长是 3.14159265</div>
</div>

<p>我们可以说：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-large">周长 <em>=</em> <span class="mc-orig-times"><b>π</b></span> × 直径</span></p>

<div class="mc-orig-example">
	<h3>例子：你绕着一个直径 100 米的圆走一圈，走了多远？</h3>

	<p class="mc-orig-float-lt"><img src="/images/geometry/pi-circle-ex1.svg" alt="直径 100 米的圆" height="116" width="244"></p>
	<p class="mc-orig-center">走的距离 <em>=</em> 周长 <em>=</em> <span class="mc-orig-times">π</span> × 100 米</p>
	<p class="mc-orig-center">= <b>314 米</b>（取整到米）</p>
</div>

<p>还要注意，直径是半径的两倍：</p>
<p class="mc-orig-center mc-orig-large">直径 <em>=</em> 2 × 半径</p>
<p>所以这个式子也成立：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-large">周长 <em>=</em> 2 × <span class="mc-orig-times"><b>π</b></span> × 半径</span></p>
<p>总结一下：</p>
<div>
	<table style="border: 0; margin: auto;">
		<tr style="text-align: center;" class="mc-orig-larger">
			<td style="width: 120px;">× <b>2</b></td>
			<td style="width: 120px;">× <span class="mc-orig-times"><b>π</b></span></td>
		</tr>
		<tr style="text-align: center;">
			<td><img src="/images/style/arrow-rt-over.svg" alt="向右上的箭头" height="30" width="79"></td>
			<td><img src="/images/style/arrow-rt-over.svg" alt="向右上的箭头" height="30" width="79"></td>
		</tr>
	</table>

	<table class="mc-orig-larger mc-orig-center">
		<tr style="text-align: center;" class="mc-orig-larger">
			<td style="width: 120px;">半径</td>
			<td style="width: 120px;">直径</td>
			<td style="width: 120px;">周长</td>
		</tr>
	</table>
</div>

<h2>帮助记忆</h2>

<p>这些词的长短可以帮你记住：</p>
<ul>
	<li><b>半径（Radius）</b>是最短的词，也是最短的量</li>
	<li><b>直径（Diameter）</b>更长一些</li>
	<li><b>周长（Circumference）</b>最长</li>
</ul>

<h2>定义</h2>

	<table style="border: 0; margin: auto;">
		<tr>
			<td><img src="/images/geometry/plane.svg" alt="平面" height="109" width="250"></td>
			<td>&nbsp;</td>
			<td>

<p>圆是一个平面图形（二维的），所以：</p></td>
		</tr>
	</table>
<div class="mc-orig-def">
<p class="mc-orig-center"><b>圆</b>：在<a href="https://www.mathsisfun.com/geometry/plane.html" target="_blank" rel="noopener">平面</a>上，到中心距离都相等的<a href="https://www.mathsisfun.com/sets/set-of-points.html" target="_blank" rel="noopener">所有点的集合</a>。</p>
</div>

<h2>面积</h2>

<p class="mc-orig-center"><img src="/images/geometry/circle-area-radius.svg" alt="用半径表示圆面积" height="138" width="140"></p>
<p><a href="https://www.mathsisfun.com/geometry/circle-area.html" target="_blank" rel="noopener">圆的面积</a>是 <span class="mc-orig-times"><b>π</b></span> 乘以半径的平方，写成：</p>
<p class="mc-orig-center mc-orig-larger">A <em>=</em> <b class="mc-orig-times">π</b> r<sup>2</sup></p>
<p>其中</p>
<ul>
	<li><b>A</b> 是面积</li>
	<li><b>r</b> 是半径</li>
</ul>
<div class="mc-orig-fun">
<p><span class="mc-orig-center">为了帮你记住，可以想 “Pie Are Squared”（馅饼是圆的）</span>：</p>
<p class="mc-orig-center"><img src="/images/geometry/circle-area-pie-are-squared.svg" alt="圆面积 πr²（不过馅饼是圆的！）" height="199" width="235"><br></p>
</div>

<div class="mc-orig-example">
	<h3>例子：半径是 1.2 米的圆，面积是多少？</h3>

	<div class="mc-orig-two"><span class="mc-orig-lt">面积</span><span class="mc-orig-rt">= <span class="mc-orig-times">π</span>r<sup>2</sup></span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= <span class="mc-orig-times">π</span> × 1.2<sup>2</sup></span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= 3.14159…… × (1.2 × 1.2)</span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= <b>4.52</b>（保留两位小数）</span>
</div>
</div>

<div class="mc-orig-example">
	<div class="mc-orig-float-rt"><img src="/images/geometry/circle-garden.jpg" alt="圆形花园" height="179" width="250"></div>

<h3>例子：一个圆形花园的面积</h3>

<p>假设有一个半径是 5 米的圆形花园：</p>
<div class="mc-orig-two"><span class="mc-orig-lt">面积</span><span class="mc-orig-rt">= <span class="mc-orig-times">π</span>r<sup>2</sup></span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= <span class="mc-orig-times">π</span> × (5 米)<sup>2</sup></span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= <b>78.5</b> 米<sup>2</sup>（保留一位小数）</span>
</div>
</div>

<p>或者，用直径来算：</p>
<p class="mc-orig-center"><img src="/images/geometry/circle-area-diameter.svg" alt="用直径表示圆面积" height="168" width="200"></p>
<p class="mc-orig-center mc-orig-larger">A <em>=</em> (<span class="mc-orig-times"><b>π</b></span>/4) × D<sup>2</sup></p>
<div class="mc-orig-gap"></div>

<h3>圆面积和正方形比较</h3>

<p class="mc-orig-center"><img src="/images/geometry/circle-area-vs-square.svg" alt="圆面积约为正方形面积的 80%" height="129" width="264"></p>
<p class="mc-orig-center">圆的面积大约是同样宽度正方形面积的 <b>80%</b>。<br>
准确值是 (<span class="mc-orig-times">π</span>/4) <em>=</em> 0.785398…… <em>=</em> 78.5398……%</p>
<div class="mc-orig-gap"></div>
<p>还有一件有意思的事可以试试：<a href="https://www.mathsisfun.com/geometry/circle-area-lines.html" target="_blank" rel="noopener">用直线拼出圆面积</a></p>

<h2>名称</h2>

<p>因为人们研究圆已经几千年了，所以出现了很多特别的名称。</p>
<p>没有人愿意说“那条从圆的一边开始、穿过圆心、到另一边结束的线”而不直接说“直径”。</p>
<p>下面是最常见的一些特别名称：</p>

<h2>线</h2>

<p class="mc-orig-float-lt"><img src="/images/geometry/circle-lines.svg" alt="圆中的线" height="208" width="210"></p>
<p>经过圆时“只碰到”圆一点的直线叫<b>切线</b>。</p>
<p>与圆相交于两点的直线叫<b>割线</b>。</p>
<p>从圆上一点到圆上另一点的线段叫<b>弦</b>。</p>
<p>如果它经过圆心，就叫<b>直径</b>。</p>
<p>而圆周的一部分叫<b><a href="https://www.mathsisfun.com/geometry/arc.html" target="_blank" rel="noopener">弧</a></b>。</p>
<h2>切片</h2>
<p class="mc-orig-float-rt"><img src="/images/geometry/circle-slices.svg" alt="圆的切片" height="195" width="195"></p>

<p>圆有两种主要的<b>切片</b>。</p>

<ul class="mc-orig-disc">
	<li>像“披萨”那一块的切片叫<a href="https://www.mathsisfun.com/geometry/circle-sector-segment.html" target="_blank" rel="noopener">扇形</a></li>
	<li>由一条弦切出来的那一块叫<a href="https://www.mathsisfun.com/geometry/circle-sector-segment.html" target="_blank" rel="noopener">弓形</a></li>
</ul>

<div style="clear: both;"></div>

<div class="mc-orig-float-lt"><img src="/images/geometry/circle-quadrant.svg" alt="四分之一圆" height="158" width="158"></div>

<h2>四分之一圆（象限）</h2>

<p>象限是一种特殊的扇形，它的圆心角是直角。它的面积是整个圆面积的四分之一。</p>

<h2>半圆</h2>

<p class="mc-orig-float-rt"><img src="/images/geometry/circle-semicircle.svg" alt="半圆" height="107" width="149"></p>
<p style="text-align: right;">圆的一半叫<b>半圆</b>。</p>
<div style="clear: both;"></div>

<h2>圆内和圆外</h2>

<p class="mc-orig-float-lt"><img src="/images/geometry/circle-in-out.svg" alt="圆内和圆外" height="147" width="223"></p>
<p>圆有内部和外部（当然！）。不过它还有“圆上”这个位置，因为我们可能正好在圆上。</p>
<p>例子：“A” 在圆外，“B” 在圆内，“C” 在圆上。</p>
<div style="clear: both;"></div>

<div class="mc-orig-fun">
<p class="mc-orig-float-lt"><img src="/images/geometry/ellipse-simple.svg" alt="椭圆" height="96" width="148"></p>

<h3>椭圆</h3>

<p>圆是<a href="https://www.mathsisfun.com/geometry/ellipse.html" target="_blank" rel="noopener">椭圆</a>的“特殊情况”。</p>
<div style="clear: both;"></div>

</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=765&amp;site=1&amp;qs=765_766_767_768_769_1764_3232_3233_3234_3235" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=766&amp;site=1&amp;qs=765_766_767_768_769_1764_3232_3233_3234_3235" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=767&amp;site=1&amp;qs=765_766_767_768_769_1764_3232_3233_3234_3235" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=768&amp;site=1&amp;qs=765_766_767_768_769_1764_3232_3233_3234_3235" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=769&amp;site=1&amp;qs=765_766_767_768_769_1764_3232_3233_3234_3235" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1764&amp;site=1&amp;qs=765_766_767_768_769_1764_3232_3233_3234_3235" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3232&amp;site=1&amp;qs=765_766_767_768_769_1764_3232_3233_3234_3235" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3233&amp;site=1&amp;qs=765_766_767_768_769_1764_3232_3233_3234_3235" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3234&amp;site=1&amp;qs=765_766_767_768_769_1764_3232_3233_3234_3235" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3235&amp;site=1&amp;qs=765_766_767_768_769_1764_3232_3233_3234_3235" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-activity"><a href="https://www.mathsisfun.com/activity/pi-approximation.html" target="_blank" rel="noopener">活动：近似计算圆周率 π</a></div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/numbers/pi.html" target="_blank" rel="noopener">圆周率 π</a></li>
<li><a href="https://www.mathsisfun.com/geometry/plane.html" target="_blank" rel="noopener">平面</a></li>
<li><a href="https://www.mathsisfun.com/geometry/unit-circle.html" target="_blank" rel="noopener">单位圆</a></li>
<li><a href="https://www.mathsisfun.com/geometry/circle-sector-segment.html" target="_blank" rel="noopener">圆的扇形与弓形</a></li>
<li><a href="https://www.mathsisfun.com/algebra/circle-equations.html" target="_blank" rel="noopener">圆的方程</a></li>
<li><a href="https://www.mathsisfun.com/geometry/plane-geometry.html" target="_blank" rel="noopener">平面几何</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
