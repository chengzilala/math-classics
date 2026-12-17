---
id: sphere
title: 球
faithful: true
seo_title: "球是什么？表面积与体积公式、球体特征图文讲解"
section: geometry
chapter: solids
category: 几何
level: 初中
summary: "球是完全对称的三维图形，表面上所有点到中心的距离都相等；表面积 = 4πr²，体积 = (4/3)πr³。"
interaction: circle-area
interaction_note: "拖动圆上的点改变半径，看圆面积怎样变化（球的一切都从半径 r 开始）。"
examples:
  - question: "一个球半径 r = 5，它的表面积是多少（结果保留 π）？"
    answer: "100π"
    note: "表面积 = 4 × π × r² = 4 × π × 25 = 100π ≈ 314。"
  - question: "同一个球（r = 5）的体积是多少？"
    answer: "≈ 524"
    note: "体积 = (4/3) × π × r³ = (4/3) × π × 125 ≈ 524。"
  - question: "一个球半径 r = 3，它的表面积是多少（结果保留 π）？"
    answer: "36π"
    note: "表面积 = 4 × π × 3² = 36π。"
  - question: "一个球半径 r = 3，它的体积是多少（结果保留 π）？"
    answer: "36π"
    note: "体积 = (4/3) × π × 3³ = (4/3) × π × 27 = 36π。"
exercises:
  - kind: concept
    question: "下面哪一句正确描述了球？"
    options:
      - 完全对称，表面上所有点到中心的距离都相等
      - 有两个相同的圆形底面和一个曲面
      - 有一个圆形底面，顶端是一个尖点
      - 有六个平面，所有角都是直角
    answer: 0
    hint: "球没有棱，也没有顶点。"
    note: "球完全对称，表面上所有点到中心的距离都相同；它有一个曲面，没有棱也没有顶点。"
  - kind: calc
    question: "一个球半径 r = 5，它的表面积是多少？"
    options:
      - "100π"
      - "25π"
      - "500π/3"
      - "50π"
    answer: 0
    hint: "表面积 = 4 × π × r²。"
    note: "4 × π × 5² = 100π ≈ 314。"
  - kind: transfer
    question: "一个球半径 r = 3，它的体积是多少？"
    options:
      - "36π"
      - "12π"
      - "9π"
      - "108π"
    answer: 0
    hint: "体积 = (4/3) × π × r³。"
    note: "(4/3) × π × 3³ = (4/3) × π × 27 = 36π。"
checks:
  - label: 半径 5 的球表面积
    value: "4*pi*5**2"
    expect: "100*pi"
  - label: 半径 5 的球体积
    value: "4/3*pi*5**3"
    expect: "500*pi/3"
  - label: 半径 3 的球表面积
    value: "4*pi*3**2"
    expect: "36*pi"
  - label: 半径 3 的球体积
    value: "4/3*pi*3**3"
    expect: "36*pi"
  - label: 半径 10 的球表面积
    value: "4*pi*10**2"
    expect: "400*pi"
updated: "2026-12-17"
---

<div class="mc-orig-center"><i>转到<a href="#Area">表面积</a>或<a href="#Volume">体积</a>。</i>
</div>

<div class="mc-orig-rtup">
<div class="mc-orig-box mc-orig-def" style=" text-align:left; margin:0; width:240px;">

<h3>球小知识</h3>

<p><b>注意这些有趣的事情：</b></p>
<p class="mc-orig-center"><img src="/images/geometry/sphere-radius.svg" alt="球的半径" height="180" width="180"></p>
<ul class="mc-orig-large">
	<li>它完全对称</li>
	<li>表面上所有点到中心的距离都相同，都是 <b>r</b></li>
	<li>它<b>没有</b>棱，也没有顶点（角）</li>
	<li>它有一个<b>曲面</b>
（不是「面」，因为它不是平的）</li>
	<li>它<b>不是</b>一个<a href="https://www.mathsisfun.com/geometry/polyhedron.html" target="_blank" rel="noopener">多面体</a></li>
</ul>
</div>

<div class="mc-orig-box"> <img src="/images/geometry/sphere-glass.jpg" alt="玻璃球" height="299" width="304"><br>
<i>玻璃球</i>。<br>
球和弹珠都是球形。</div>
</div>

<p>你可以旋转或拖动这个球：</p>

<div class="mc-mif-widget" data-mif-widget="geom-solid-sphere"></div>
<div style="float:right; margin: 0 0 5px 10px; width:260px;">

<div class="mc-mif-widget" data-mif-widget="geom-balloon"></div>
</div>


<h2>最小表面积容纳最大体积</h2>

<p>在所有三维图形中，球能用最小的表面积围出最大的体积。</p>
<p>例子：如果你给气球充气，它会自然形成一个球，因为它想在表面积尽可能小的同时装下尽可能多的空气。按播放按钮看看。</p>
<div class="mc-orig-gap"></div>

<div style="clear:both"></div>
<p class="mc-orig-float-rt"><img src="/images/geometry/bubble.jpg" alt="泡泡" height="193" width="200"></p>


<h2>在大自然中</h2>

<p>当表面想尽可能小时，球就会出现在大自然中。例子包括泡泡和水滴。你还能想到更多吗？</p>


<h2>体积与表面积</h2> <a id="Area"></a>

<p class="mc-orig-center"><img src="/images/geometry/sphere-radius.svg" alt="球的半径" height="180" width="180"></p>
<p class="mc-orig-center mc-orig-larger">表面积 <em>=</em> 4 × <span class="mc-orig-times">π</span> × r<sup>2</sup></p>

<div class="mc-orig-example">
	<h3>例子：r <em>=</em> 5</h3>

	<div class="mc-orig-two"> <span class="mc-orig-lt"><span class="mc-orig-center">表面积 </span></span><span class="mc-orig-rt">= 4 × <span class="mc-orig-times">π</span> × r<sup>2</sup></span><span class="mc-orig-lt"></span><span class="mc-orig-rt">= 4 × <span class="mc-orig-times">π</span> × 5<sup>2</sup></span><span class="mc-orig-lt"></span><span class="mc-orig-rt">= 4 × <span class="mc-orig-times">π</span> × 25</span><span class="mc-orig-lt"></span><span class="mc-orig-rt">= 100 <span class="mc-orig-times">π</span></span><span class="mc-orig-lt"></span><span class="mc-orig-rt">≈ 314</span></div>
</div> <a id="Volume"></a>

<div class="mc-orig-gap"></div>

<p class="mc-orig-center mc-orig-larger">体积 <em>=</em> (4/3) × <span class="mc-orig-times">π</span> × r<sup>3</sup></p>

<div class="mc-orig-example">
	<h3>例子：r <em>=</em> 5</h3>

	<div class="mc-orig-two"> <span class="mc-orig-lt">体积</span><span class="mc-orig-rt"> <em>=</em> (4/3) × <span class="mc-orig-times">π</span> × r<sup>3</sup></span><span class="mc-orig-lt"></span><span class="mc-orig-rt"> <em>=</em> (4/3) × <span class="mc-orig-times">π</span> × 5<sup>3</sup></span><span class="mc-orig-lt"></span><span class="mc-orig-rt">= (4/3) × <span class="mc-orig-times">π</span> × 125</span><span class="mc-orig-lt"></span><span class="mc-orig-rt">≈ 524</span></div>

</div>

<p>试着拖动点「A」：</p>
<div class="mc-orig-center" style="width:400px;">

<div class="mc-mif-widget" data-mif-widget="geom-oblique-sphere"></div>

</div>

<p>另见<a href="https://www.mathsisfun.com/geometry/sphere-volume-area.html" target="_blank" rel="noopener">球的体积与面积计算器</a></p>


<h2>椭球体</h2>

<h3>地球</h3>

<p>地球，我们的家园，<i>几乎</i>是一个球，只是它在两极稍微压扁了一点：</p>
<div class="mc-orig-center">
<div class="mc-orig-box"><img src="/images/geometry/planet-earth.jpg" alt="地球是一个椭球体" height="162" width="162"><br>
严格来说它是一个<a href="https://www.mathsisfun.com/geometry/spheroid.html" target="_blank" rel="noopener">椭球体</a>，<br>
但只是非常轻微的一种。
</div>

</div>

<p>这是一个更极端的椭球体：</p>
<p class="mc-orig-center"><img src="/images/geometry/spheroid.svg" alt="椭球体" height="175" width="306"></p>
<div class="mc-orig-gap"></div>

<p class="mc-orig-float-lt"><img src="/images/geometry/hemisphere.jpg" alt="半球" height="287" width="221"></p>


<h2>半球</h2>

<p><b>半球</b>正好是一个球的一半。</p>
<div style="clear:both"></div>


<h2>其他酷炫的球</h2>

<p class="mc-orig-center"><img src="/images/geometry/sphere-crystal.jpg" alt="水晶球" height="250" width="301"></p>
<p class="mc-orig-center"><img src="/images/geometry/marble.jpg" alt="弹珠" height="192" width="190"></p>

	<table class="mc-orig-center" style="border-spacing: 5px;">
		<tr>
			<td><img src="/images/geometry/sphere-jade.jpg" alt="翡翠球" height="178" width="173"></td>
			<td><img src="/images/geometry/sphere-check.jpg" alt="浅色球" height="178" width="171"></td>
		</tr>
		<tr>
			<td><img src="/images/geometry/sphere-dark.jpg" alt="深色球" height="178" width="166"></td>
			<td><img src="/images/geometry/sphere-brass.jpg" alt="黄铜球" height="178" width="171"></td>
		</tr>
	</table>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=865&amp;site=1&amp;qs=865_866_867_868_1831_1832_3383_3384_3385_3386" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=866&amp;site=1&amp;qs=865_866_867_868_1831_1832_3383_3384_3385_3386" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=867&amp;site=1&amp;qs=865_866_867_868_1831_1832_3383_3384_3385_3386" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=868&amp;site=1&amp;qs=865_866_867_868_1831_1832_3383_3384_3385_3386" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1831&amp;site=1&amp;qs=865_866_867_868_1831_1832_3383_3384_3385_3386" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1832&amp;site=1&amp;qs=865_866_867_868_1831_1832_3383_3384_3385_3386" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3383&amp;site=1&amp;qs=865_866_867_868_1831_1832_3383_3384_3385_3386" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3384&amp;site=1&amp;qs=865_866_867_868_1831_1832_3383_3384_3385_3386" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3385&amp;site=1&amp;qs=865_866_867_868_1831_1832_3383_3384_3385_3386" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3386&amp;site=1&amp;qs=865_866_867_868_1831_1832_3383_3384_3385_3386" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/sphere-volume-area.html" target="_blank" rel="noopener">球的体积与面积计算器</a></li>
<li><a href="https://www.mathsisfun.com/geometry/torus.html" target="_blank" rel="noopener">圆环体</a></li>
<li><a href="https://www.mathsisfun.com/geometry/cylinder.html" target="_blank" rel="noopener">圆柱</a></li>
<li><a href="https://www.mathsisfun.com/geometry/cone.html" target="_blank" rel="noopener">圆锥</a></li>
<li><a href="https://www.mathsisfun.com/geometry/cone-sphere-cylinder.html" target="_blank" rel="noopener">圆锥、球与圆柱</a></li>
<li><a href="https://www.mathsisfun.com/geometry/prisms.html" target="_blank" rel="noopener">棱柱</a></li>
<li><a href="https://www.mathsisfun.com/geometry/polyhedron.html" target="_blank" rel="noopener">多面体</a></li>
<li><a href="https://www.mathsisfun.com/platonic_solids.html" target="_blank" rel="noopener">柏拉图立体</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
