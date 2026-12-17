---
id: parabola
title: 抛物线
faithful: true
seo_title: "抛物线：定义、焦点、准线、反射性质与方程 y²=4ax 图文讲解"
section: geometry
chapter: conic-sections
category: 几何
level: 高中
summary: "抛物线是到焦点和到准线距离相等的所有点组成的曲线；标准方程 y² = 4ax，焦点在 (a, 0)，准线是 x = −a。"
interaction: linear-function
interaction_note: "调整 k 和 b，看直线 y = kx + b 的图像变化；抛物线的方程也会出现在坐标系里。"
examples:
  - question: "抛物线 y² = 5x 的焦点在哪里？"
    answer: "(5/4, 0)"
    note: "化成 y² = 4ax 的形式：4a = 5，a = 5/4，焦点是 (a, 0) = (5/4, 0)。"
  - question: "抛物面碟形天线的焦点在表面上方 200 毫米处，方程为 x² = 800y。距离中心 400 毫米处的高度是多少？"
    answer: "200 毫米"
    note: "y = x²/800 = 400²/800 = 200 毫米。"
  - question: "同一个碟形天线（y = x²/800），距离中心 600 毫米处的高度是多少？"
    answer: "450 毫米"
    note: "y = 600²/800 = 360000/800 = 450 毫米。"
  - question: "距离中心 100 毫米处的高度是多少？"
    answer: "12.5 毫米"
    note: "y = 100²/800 = 10000/800 = 12.5 毫米。"
exercises:
  - kind: concept
    question: "抛物线上的点到焦点的距离，等于它到哪条线的距离？"
    options:
      - 准线
      - 对称轴
      - 顶点
      - 渐近线
    answer: 0
    hint: "抛物线的定义：到一个固定点（焦点）和一条固定直线（准线）的距离相等。"
    note: "抛物线上的点到焦点和到准线的距离相等。"
  - kind: calc
    question: "抛物线 y² = 8x 的焦点坐标是什么？"
    options:
      - "(2, 0)"
      - "(4, 0)"
      - "(8, 0)"
      - "(0, 2)"
    answer: 0
    hint: "与 y² = 4ax 比较，4a = 8。"
    note: "4a = 8，a = 2，焦点是 (a, 0) = (2, 0)。"
  - kind: transfer
    question: "方程 y² = 4ax 的抛物线开口朝哪个方向？"
    options:
      - 朝左或朝右（侧躺着）
      - 朝上或朝下（像碗）
      - 只朝上
      - 只朝左
    answer: 0
    hint: "看是 x 被平方还是 y 被平方。"
    note: "y 被平方时，抛物线朝左或朝右开口；x 被平方时朝上或朝下开口。"
checks:
  - label: y 平方等于 5x 的焦点横坐标
    value: "5/4"
    expect: "5/4"
  - label: 距离中心 100 毫米处的高度
    value: "100**2/800"
    expect: "12.5"
  - label: 距离中心 400 毫米处的高度
    value: "400**2/800"
    expect: "200"
  - label: 距离中心 600 毫米处的高度
    value: "600**2/800"
    expect: "450"
  - label: 焦点在 200 毫米时的系数
    value: "4*200"
    expect: "800"
updated: "2026-12-17"
---

<div class="mc-orig-float-lt"><img src="/images/geometry/parabola-soccer.svg" alt="足球被踢出弧线，沿抛物线路径飞行" height="206" width="258"></div>
<p>当我们踢足球（或者射箭、发射导弹、扔石头）时，它会向空中划出弧线，然后再次落下……</p>
<p class="mc-orig-large mc-orig-center">……沿着抛物线的路径！</p>
<p><i>（空气对它的影响除外。）</i></p>
<p>试着踢一脚球：</p>

<div class="mc-mif-widget" data-mif-widget="geom-parabola-ball"></div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-def">
<p class="mc-orig-float-lt"><img src="/images/geometry/parabola-distances.svg" alt="抛物线，显示曲线上一点到焦点和准线的距离相等" height="225" width="296"></p>

<h3>定义</h3>

<p>抛物线是这样的曲线：其中任意一点到以下两者的距离<b>相等</b>：</p>
<ul>
	<li>一个固定点（<b>焦点</b>），以及</li>
	<li>一条固定的直线（<b>准线</b>）</li>
</ul>
</div>

<h2>在纸上画</h2>

<p>拿一张纸，在上面画一条直线，然后为焦点画一个大点（不要画在直线上！）。</p>
<p>现在摆弄一些测量，直到你找到另一个点，它到焦点和到直线的距离完全相等。</p>
<p>一直继续，直到你有很多小点，然后把这些小点连起来，你就得到一条抛物线了！</p>
<p>就像这个交互一样（试着移动点 P）：</p>

<div class="mc-mif-widget" data-mif-widget="geom-parabola-locus"></div>
<div class="mc-orig-gap"></div>
<p class="mc-orig-float-rt"><img src="/images/geometry/parabola-names.svg" alt="抛物线，标出准线、顶点、焦点和对称轴" height="212" width="288"></p>

<h2>名称</h2>

<p>下面是一些重要的名称：</p>
<ul>
	<li><b>准线</b>和<b>焦点</b>（上面已经解释过）</li>
	<li><b>对称轴</b>（经过焦点，与准线成直角）</li>
	<li><b>顶点</b>（抛物线转弯最急的地方）在焦点和准线的正中间</li>
</ul>

<h2>反射器</h2>

<p class="mc-orig-float-rt"><img src="/images/geometry/parabola-reflector.svg" alt="抛物面反射器，平行入射的光线经曲线反射后汇聚到焦点" height="235" width="299"></p>
<p>抛物线有这样一个惊人的性质：</p>
<p class="mc-orig-center mc-orig-larger">任何平行于对称轴的光线，经表面<b>反射</b>后都会直直地射向<b>焦点</b>。</p>
<p class="mc-orig-center">这就解释了为什么那个点叫做<b>焦点</b>……</p>
<p class="mc-orig-center">……因为所有光线都在那里聚焦！</p>
<div style="clear:both"></div>
<p>所以抛物线可以用于：</p>
<p class="mc-orig-float-rt"><img src="/images/geometry/parabolic-dish.jpg" alt="卫星天线，抛物面反射器在现实中的一个例子" height="109" width="116"></p>
<ul>
	<li>卫星天线，</li>
	<li>雷达天线，</li>
	<li>汇聚太阳光线来制造一个热点，</li>
	<li>聚光灯和手电筒里的反射器，</li>
	<li>等等</li>
</ul>
<div class="mc-orig-gap"></div>
<div class="mc-orig-float-lt"><img src="/images/geometry/conic-parabola.jpg" alt="一个圆锥被平行于其侧面的平面切开，形成抛物线" height="200" width="122"></div>
<div class="mc-orig-gap"></div>
<p>当我们<b>切过一个圆锥</b>时，也能得到抛物线（切面必须平行于圆锥的侧面）。</p>
<p>所以抛物线是<a href="https://www.mathsisfun.com/geometry/conic-sections.html" target="_blank" rel="noopener">圆锥曲线</a>（圆锥的截面）。</p>
<div style="clear: both;"></div>

<h2>方程</h2>

<p class="mc-orig-float-lt"><img src="/images/geometry/parabola-x2.svg" alt="标准竖直抛物线 y = x² 的图象，开口向上" height="227" width="148"></p>
<div class="mc-orig-gap"></div>
<p>抛物线最简单的方程是 <b>y = x<sup>2</sup></b></p>
<p class="mc-orig-float-rt"><img src="/images/geometry/parabola-y2.svg" alt="水平抛物线 y² = x 的图象，开口向右" height="160" width="208"></p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-center">把它侧过来，就变成 <b>y<sup>2</sup> = x</b></p>
<p class="mc-orig-center">（或者只取上半部分时，<b>y = √x</b>）</p>
<div style="clear:both"></div>
<div class="mc-orig-gap"></div>
<p class="mc-orig-float-rt"><img src="/images/geometry/parabola-formula.svg" alt="坐标轴上的抛物线 y² = 4ax，显示焦点在 (a, 0)，准线在 x = -a" height="267" width="322"></p>
<p>更一般一点：</p>
<p class="mc-orig-center mc-orig-large">y<sup>2</sup> = 4ax</p>
<p>其中 <b>a</b> 是从原点到焦点的距离（也是从原点到准线的距离）</p>
<div style="clear:both"></div>
<div class="mc-orig-fun">

<h3>y<sup>2</sup> = 4ax 是从哪里来的？</h3>

<p>看上面的图，顶点在原点 <b>(0,0)</b>：</p>

<ul>
	<li><b>焦点</b>在 <b>(a, 0)</b></li>
	<li><b>准线</b>是竖直线 <b>x = −a</b></li>

</ul>

<p>对抛物线上的任意一点 <b>(x, y)</b>：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">到焦点的距离（PF）=</div>
<div class="mc-orig-rt">√((x − a)<sup>2</sup> + y<sup>2</sup>)</div>
<div class="mc-orig-lt">到准线的距离（PM）=</div>
<div class="mc-orig-rt">x + a</div>
<div class="mc-orig-lt">这些距离<b>相等</b>：</div>
<div class="mc-orig-rt">√((x − a)<sup>2</sup> + y<sup>2</sup>) = x + a</div>
<div class="mc-orig-lt">两边平方：</div>
<div class="mc-orig-rt">(x − a)<sup>2</sup> + y<sup>2</sup> = (x + a)<sup>2</sup></div>
<div class="mc-orig-lt">展开平方：</div>
<div class="mc-orig-rt">x<sup>2</sup> − 2ax + a<sup>2</sup> + y<sup>2</sup> = x<sup>2</sup> + 2ax + a<sup>2</sup></div>
<div class="mc-orig-lt">消去相同的项：</div>
<div class="mc-orig-rt">−2ax + y<sup>2</sup> = 2ax</div>
<div class="mc-orig-lt">两边都加上 <b>2ax</b>：</div>
<div class="mc-orig-rt">y<sup>2</sup> = 4ax</div>
</div>

</div>

<div class="mc-orig-example">
	<h3>例子：求方程 y<sup>2</sup> = 5x 的焦点</h3>

	<p>把 <b>y<sup>2</sup> = 5x</b> 化成 <b>y<sup>2</sup> = 4ax</b> 的形式，得到 <b>y<sup>2</sup> = 4 (5/4) x</b>，</p>
	<p>所以 <b>a = 5/4</b>，y<sup>2</sup> = 5x 的焦点是：</p>
	<div class="mc-orig-larger">
	<p class="mc-orig-center">F = (a, 0) = (5/4, 0)</p>
	</div>

</div>

<p>不同朝向的抛物线方程如下：</p>
<div class="mc-orig-box-row">
<div class="mc-orig-box">
<p><img src="/images/geometry/parabola-rt.svg" alt="开口向右的抛物线，方程 y² = 4ax" height="123" width="112"><br>
<span class="mc-orig-large">y<sup>2</sup> = 4ax</span></p>
</div>

<div class="mc-orig-box">
<p><img src="/images/geometry/parabola-lt.svg" alt="开口向左的抛物线，方程 y² = -4ax" height="122" width="148"><br>
<span class="mc-orig-large">y<sup>2</sup> = −4ax</span></p>
</div>

<div class="mc-orig-box">
<p><img src="/images/geometry/parabola-up.svg" alt="开口向上的抛物线，方程 x² = 4ay" height="127" width="153"><br>
<span class="mc-orig-large">x<sup>2</sup> = 4ay</span></p>
</div>

<div class="mc-orig-box">
<p><img src="/images/geometry/parabola-dn.svg" alt="开口向下的抛物线，方程 x² = -4ay" height="134" width="153"><br>
<span class="mc-orig-large">x<sup>2</sup> = −4ay</span></p>
</div>

</div>

<div class="mc-orig-tip">

<p><b>它朝哪个方向开口？</b></p>

<ul>
	<li>当 <b>x 被平方</b>时（例如 x<sup>2</sup> = 4ay），它朝<b>上或朝下</b>开口（像一个碗）。</li>
	<li>当 <b>y 被平方</b>时（例如 y<sup>2</sup> = 4ax），它朝<b>左或朝右</b>开口（侧躺着）</li>

</ul>

</div>

<h2>抛物面碟形天线的尺寸</h2>

<p>如果你想做一个抛物面碟形天线，让焦点在表面上方 200 毫米处，你需要哪些尺寸？</p>
<p>为了方便制作，我们让它朝上，所以选用 <span class="mc-orig-large">x<sup>2</sup> = 4ay</span> 方程。</p>
<p>我们希望“a”是 200，所以方程变成：</p>
<p class="mc-orig-center"><span class="mc-orig-large">x<sup>2</sup> = 4ay = 4 × 200 × y = 800y</span></p>
<p>整理一下，方便计算高度：</p>
<p class="mc-orig-center"><span class="mc-orig-large">y</span> <span class="mc-orig-large">= x<sup>2</sup>/800</span></p>
<p>下面是一些沿着方向量下去得到的高度尺寸：</p>

	<table style="border: 0; margin:auto;">
		<tr>
			<td rowspan="9"> <img src="/images/geometry/parabola-dish-graph.svg" alt="抛物面碟形曲线 y = x² / 800 的图象，标出各点" height="227" width="287"></td>
			<td style="text-align:right;">沿方向的距离（“x”）</td>
			<td style="text-align:right; width:100px;">高度（“y”）</td>
		</tr>
		<tr>
			<td style="text-align:right;">0 毫米</td>
			<td style="text-align:right; width:100px;">0.0 毫米</td>
		</tr>
		<tr>
			<td style="text-align:right;">100 毫米</td>
			<td style="text-align:right; width:100px;">12.5 毫米</td>
		</tr>
		<tr>
			<td style="text-align:right;">200 毫米</td>
			<td style="text-align:right; width:100px;">50.0 毫米</td>
		</tr>
		<tr>
			<td style="text-align:right;">300 毫米</td>
			<td style="text-align:right; width:100px;">112.5 毫米</td>
		</tr>
		<tr>
			<td style="text-align:right;">400 毫米</td>
			<td style="text-align:right; width:100px;">200.0 毫米</td>
		</tr>
		<tr>
			<td style="text-align:right;">500 毫米</td>
			<td style="text-align:right; width:100px;">312.5 毫米</td>
		</tr>
		<tr>
			<td style="text-align:right;">600 毫米</td>
			<td style="text-align:right; width:100px;">450.0 毫米</td>
		</tr>
		<tr>
			<td>&nbsp;</td>
			<td style="width:100px;">&nbsp;</td>
		</tr>
	</table>
<p>试着自己做一个吧，会很有趣！不过要小心，反射面会在焦点处汇聚大量的热。</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=567&amp;site=1&amp;qs=567_568_833_834_2088_2089_2086_2087_3334_3335" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=568&amp;site=1&amp;qs=567_568_833_834_2088_2089_2086_2087_3334_3335" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=833&amp;site=1&amp;qs=567_568_833_834_2088_2089_2086_2087_3334_3335" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=834&amp;site=1&amp;qs=567_568_833_834_2088_2089_2086_2087_3334_3335" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2088&amp;site=1&amp;qs=567_568_833_834_2088_2089_2086_2087_3334_3335" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2089&amp;site=1&amp;qs=567_568_833_834_2088_2089_2086_2087_3334_3335" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2086&amp;site=1&amp;qs=567_568_833_834_2088_2089_2086_2087_3334_3335" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2087&amp;site=1&amp;qs=567_568_833_834_2088_2089_2086_2087_3334_3335" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3334&amp;site=1&amp;qs=567_568_833_834_2088_2089_2086_2087_3334_3335" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3335&amp;site=1&amp;qs=567_568_833_834_2088_2089_2086_2087_3334_3335" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/conic-sections.html" target="_blank" rel="noopener">圆锥曲线</a></li>
<li><a href="https://www.mathsisfun.com/geometry/projectile-animation.html" target="_blank" rel="noopener">抛体动画</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
