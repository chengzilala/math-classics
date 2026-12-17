---
id: cone
title: 圆锥
faithful: true
seo_title: "圆锥是什么？表面积与体积公式、斜边长度图文讲解"
section: geometry
chapter: solids
category: 几何
level: 小学
summary: "圆锥有一个圆形底面，向上平滑收拢到一个顶点；表面积 = πr(r+s)，体积 = 1/3 πr²h，斜边 s = √(r² + h²)。"
interaction: circle-area
interaction_note: "拖动圆上的点改变半径，看圆面积怎样变化（圆面积就是圆锥的底面积）。"
examples:
  - question: "一个圆锥的半径 r = 2、高 h = 7，它的底面积是多少（结果保留 π）？"
    answer: "4π"
    note: "底面积 = π × r² = π × 2² = 4π ≈ 12.57。"
  - question: "同一个圆锥（r = 2、h = 7）的侧面积是多少？"
    answer: "2π√53 ≈ 45.74"
    note: "侧面积 = π × r × √(r² + h²) = π × 2 × √(4 + 49) = 2π√53 ≈ 45.74。"
  - question: "同一个圆锥（r = 2、h = 7）的总表面积是多少？"
    answer: "≈ 58.31"
    note: "总表面积 ≈ 12.57 + 45.74 ≈ 58.31。"
  - question: "同一个圆锥（r = 2、h = 7）的体积是多少？"
    answer: "28π/3 ≈ 29.32"
    note: "体积 = 1/3 π × r² × h = 1/3 × π × 2² × 7 = 28π/3 ≈ 29.32。"
exercises:
  - kind: concept
    question: "圆锥的尖的那一端叫什么？"
    options:
      - 顶点
      - 底面
      - 斜边
      - 轴
    answer: 0
    hint: "圆锥尖的那一端是点，平的那一端是圆。"
    note: "圆锥尖的那一端叫作顶点（apex），平的部分是底面（base）。"
  - kind: calc
    question: "一个圆锥的半径 r = 2、高 h = 7，它的体积是多少？"
    options:
      - "28π/3"
      - "28π"
      - "14π/3"
      - "4π/3"
    answer: 0
    hint: "体积 = 1/3 × π × r² × h。"
    note: "1/3 × π × 2² × 7 = 28π/3 ≈ 29.32。"
  - kind: transfer
    question: "一个圆锥的半径 r = 3、高 h = 4，它的斜边长度 s 是多少？"
    options:
      - "5"
      - "7"
      - "√7"
      - "12"
    answer: 0
    hint: "用勾股定理：s = √(r² + h²)。"
    note: "s = √(3² + 4²) = √25 = 5。"
checks:
  - label: 半径 2 高 7 的圆锥底面积
    value: "pi*2**2"
    expect: "4*pi"
  - label: 半径 2 高 7 的圆锥侧面积
    value: "pi*2*sqrt(2**2+7**2)"
    expect: "2*pi*sqrt(53)"
  - label: 半径 2 高 7 的圆锥总表面积
    value: "pi*2**2 + pi*2*sqrt(2**2+7**2)"
    expect: "4*pi + 2*pi*sqrt(53)"
  - label: 半径 2 高 7 的圆锥体积
    value: "1/3*pi*2**2*7"
    expect: "28*pi/3"
  - label: 半径 3 高 4 的圆锥斜边
    value: "sqrt(3**2 + 4**2)"
    expect: "5"
updated: "2026-12-17"
---

<p class="mc-orig-center">一个三维图形，底面是圆，向上平滑地收拢到一个点。</p>

<p class="mc-orig-center"><i>转到<a href="#Area">表面积</a>或<a href="#Volume">体积</a>。</i></p>


<div class="mc-orig-rtup">
<div class="mc-orig-col mc-orig-def" style="text-align:left; margin:0; width:280px;">

<h3 style="margin: 5px; padding: 5px; font-weight: bold; text-align:center; ">圆锥小知识</h3>

<p><b>注意这些有趣的事情：</b></p> <p class="mc-orig-center"><img src="/images/geometry/cone-shiny.jpg" alt="发亮的圆锥" height="193" width="170"></p>
<ul class="mc-orig-large">
	<li>它的一端有一个圆</li>
	<li>另一端有一个点</li>
	<li>还有一个弯曲的侧面</li>
	<li>它<b>不是</b>一个<a href="https://www.mathsisfun.com/geometry/polyhedron.html" target="_blank" rel="noopener">多面体</a>，因为它有曲面</li>
</ul>

</div>

<div class="mc-orig-col" style="width: 450px;">

<div class="mc-mif-widget" data-mif-widget="geom-solid-cone"></div>
</div>

</div>

<p class="mc-orig-float-rt"><img src="/images/geometry/cone-apex-base.svg" alt="圆锥的顶点与底面" height="196" width="210"></p>
<div class="mc-orig-gap"></div>
<ul>
	<li>圆锥尖的那一端叫作<b>顶点</b></li>
	<li>平的部分是<b>底面</b></li>
</ul>
<div style="clear:both"></div>
<div class="mc-orig-words">
<p>形状像圆锥的物体被称为<b>圆锥形的</b></p>
</div>
<div class="mc-orig-center">
<div class="mc-orig-box"><img src="/images/geometry/ice-cream-cone.jpg" alt="蛋筒冰淇淋" height="260" width="163"><br>
这个冰淇淋蛋筒是<b>圆锥形的</b>，<br>
上面放着球形的冰淇淋</div>
</div>


<h2>圆锥是一个旋转的三角形</h2>

<div class="mc-orig-float-lt">

<div class="mc-mif-widget" data-mif-widget="geom-cone-sweep"></div>
</div>

<p>圆锥可以通过旋转一个<a href="https://www.mathsisfun.com/right_angle_triangle.html" target="_blank" rel="noopener">直角三角形</a>得到。</p>
<p>三角形绕它的两条较短的边中的任意一条旋转，那条边就成为圆锥的<b>轴</b>。</p>
<div style="clear:both"></div>


<h2>直圆锥与斜圆锥</h2>

<p><b>直圆锥</b>的顶点正好在圆形底面中心的正上方：</p>
<p class="mc-orig-center"><img src="/images/geometry/cone-oblique.svg" alt="直圆锥与斜圆锥" height="245" width="294"></p> <a id="Area"></a>
<p style="text-align:right;"><b>斜圆锥</b>的顶点偏离中心，<br>
使它看起来是歪斜的。</p>


<h2>圆锥的表面积</h2>

<p class="mc-orig-float-rt"><img src="/images/geometry/cone-dimensions.svg" alt="圆锥尺寸：h = 高，r = 半径，s = 斜边长度" height="226" width="233"></p>
<p>表面积由两部分组成：</p>
<ul>
	<li><i>底面积</i> <em>=</em> <span class="mc-orig-times">π</span> × r<sup>2</sup></li>
	<li><i>侧面积</i> <em>=</em> <span class="mc-orig-times">π</span> × r × s</li>
</ul>
<p>其中 <b>r</b> 是底面的半径，<b>h</b> 是圆锥的高，<b>s</b> 是斜边长度。</p>
<p>合在一起就是：</p>
<p class="mc-orig-def mc-orig-center mc-orig-large">表面积 <em>=</em> <span class="mc-orig-times">π</span> × r × (r + s)</p>
<p>斜边长度可以用<a href="https://www.mathsisfun.com/pythagoras.html" target="_blank" rel="noopener">勾股定理</a>计算：</p>
<p class="mc-orig-center mc-orig-large">s <em>=</em> √(r<sup>2</sup> + h<sup>2</sup>)</p>
<div style="clear:both"></div>

<div class="mc-orig-example">
	<h3>例子：h <em>=</em> 7，r <em>=</em> 2</h3>

	<div class="mc-orig-two"> <span class="mc-orig-lt">底面积</span><span class="mc-orig-rt">= <span class="mc-orig-times">π</span> × r<sup>2</sup> </span> <span class="mc-orig-lt"></span><span class="mc-orig-rt">= <span class="mc-orig-times">π</span> × 2<sup>2</sup> </span> <span class="mc-orig-lt"></span><span class="mc-orig-rt">= 4<span class="mc-orig-times">π</span></span> <span class="mc-orig-lt"></span><span class="mc-orig-rt">≈ <b>12.57</b></span></div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-two"> <span class="mc-orig-lt">侧面积</span><span class="mc-orig-rt">= <span class="mc-orig-times">π</span> × r × √(r<sup>2</sup>+h<sup>2</sup>)</span> <span class="mc-orig-lt"></span><span class="mc-orig-rt">= <span class="mc-orig-times">π</span> × 2 × √(2<sup>2</sup>+7<sup>2</sup>)</span> <span class="mc-orig-lt"></span><span class="mc-orig-rt">= <span class="mc-orig-times">π</span> × 2 × √(4+49)</span> <span class="mc-orig-lt"></span><span class="mc-orig-rt">= 2<span class="mc-orig-times">π</span>√(53)</span> <span class="mc-orig-lt"></span><span class="mc-orig-rt">≈ <b>45.74</b></span></div>
<p>总表面积 ≈ 12.57 + 45.74 ≈ <b>58.31</b></p>
</div> <a id="Volume"></a>


<h2>圆锥的体积</h2>

<p class="mc-orig-def mc-orig-center mc-orig-large">体积 <em>=</em> <span class="mc-orig-intbl"> <em>1</em> <strong>3</strong> </span> <span class="mc-orig-times"> π</span> × r<sup>2 </sup>× h</p>

<div class="mc-orig-example">
	<h3>例子：h <em>=</em> 7，r <em>=</em> 2</h3>

	<div class="mc-orig-two"> <span class="mc-orig-lt">体积</span><span class="mc-orig-rt">= <span class="mc-orig-intbl"> <em>1</em> <strong>3</strong> </span> <span class="mc-orig-times"> π</span> × r<sup>2</sup> × h</span> <span class="mc-orig-lt"></span><span class="mc-orig-rt">= <span class="mc-orig-intbl"> <em>1</em> <strong>3</strong> </span> <span class="mc-orig-times"> π</span> × 2<sup>2</sup> × 7</span> <span class="mc-orig-lt"></span><span class="mc-orig-rt">= <span class="mc-orig-intbl"> <em>28</em> <strong>3</strong> </span> <span class="mc-orig-times"> π</span></span> <span class="mc-orig-lt"></span><span class="mc-orig-rt">≈ <b>29.32</b></span></div>
</div>

<p>在这里玩一玩。当它「倾斜」时公式也成立，但记住高始终与底面成直角：</p>

<div class="mc-mif-widget" data-mif-widget="geom-oblique-cone"></div>


<h2>圆锥与圆柱的体积比较</h2>

<p class="mc-orig-float-lt"><img src="/images/geometry/cone-vs-cylinder.svg" alt="圆锥与圆柱" height="126" width="232"></p>
<p>圆锥和<a href="https://www.mathsisfun.com/geometry/cylinder.html" target="_blank" rel="noopener">圆柱</a>的体积公式非常相似：</p>
<div class="mc-orig-simple-table">

	<table style="border: 0; margin:auto;">
		<tr >
			<td style="text-align:right;">圆柱的体积是： &nbsp;</td>
			<td style="text-align:right;"><span class="mc-orig-larger"><span class="mc-orig-times"> π</span> × r<sup>2 </sup>× h</span></td>
		</tr>
		<tr >
			<td style="text-align:right;">圆锥的体积是： &nbsp;</td>
			<td style="text-align:right;"><span class="mc-orig-larger"> <span class="mc-orig-intbl"> <em>1</em> <strong>3</strong> </span> <span class="mc-orig-times"> π</span> × r<sup>2 </sup>× h</span></td>
		</tr>
	</table>
</div>

<p>所以圆锥的体积正好是圆柱体积的三分之一（ <span class="mc-orig-intbl"> <em>1</em> <strong>3</strong> </span> ）。</p>
<p>你应该用圆柱形杯子而不是圆锥形蛋筒点冰淇淋，这样能多得到 3 倍！</p>


<h2>像棱锥一样</h2>

<p>圆锥也像一个有无穷多条边的棱锥，见<a href="https://www.mathsisfun.com/geometry/pyramid-vs-cone.html" target="_blank" rel="noopener">棱锥与圆锥</a>。</p>


<h2>不同形状的圆锥</h2>

<p class="mc-orig-center"><img src="/images/geometry/cone-wood1.jpg" alt="窄的木制圆锥" height="220" width="127"><img src="/images/geometry/cone-wood3.jpg" alt="中等的木制圆锥" height="220" width="173"><img src="/images/geometry/cone-wood4.jpg" alt="宽的木制圆锥" height="220" width="199"></p>


<h2>施工路锥</h2>

<p class="mc-orig-float-lt"><img src="/images/geometry/cone-construction.svg" alt="施工路锥" height="168" width="129"></p>
<p>这<i><b>几乎</b></i>是一个圆锥，但顶部被切掉了（叫作「截头圆锥」）。</p>
<p>而且它加了一个更宽的底座，这样它就不会倒！</p>
<div style="clear:both"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=873&amp;site=1&amp;qs=873_874_875_876_1833_1834_3399_3400_3401_3402" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=874&amp;site=1&amp;qs=873_874_875_876_1833_1834_3399_3400_3401_3402" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=875&amp;site=1&amp;qs=873_874_875_876_1833_1834_3399_3400_3401_3402" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=876&amp;site=1&amp;qs=873_874_875_876_1833_1834_3399_3400_3401_3402" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1833&amp;site=1&amp;qs=873_874_875_876_1833_1834_3399_3400_3401_3402" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1834&amp;site=1&amp;qs=873_874_875_876_1833_1834_3399_3400_3401_3402" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3399&amp;site=1&amp;qs=873_874_875_876_1833_1834_3399_3400_3401_3402" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3400&amp;site=1&amp;qs=873_874_875_876_1833_1834_3399_3400_3401_3402" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3401&amp;site=1&amp;qs=873_874_875_876_1833_1834_3399_3400_3401_3402" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3402&amp;site=1&amp;qs=873_874_875_876_1833_1834_3399_3400_3401_3402" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/pyramid-vs-cone.html" target="_blank" rel="noopener">棱锥与圆锥</a></li>
<li><a href="https://www.mathsisfun.com/geometry/cylinder.html" target="_blank" rel="noopener">圆柱</a></li>
<li><a href="https://www.mathsisfun.com/geometry/sphere.html" target="_blank" rel="noopener">球</a></li>
<li><a href="https://www.mathsisfun.com/geometry/cone-sphere-cylinder.html" target="_blank" rel="noopener">圆锥、球与圆柱</a></li>
<li><a href="https://www.mathsisfun.com/geometry/torus.html" target="_blank" rel="noopener">圆环体</a></li>
<li><a href="https://www.mathsisfun.com/geometry/prisms.html" target="_blank" rel="noopener">棱柱</a></li>
<li><a href="https://www.mathsisfun.com/geometry/polyhedron.html" target="_blank" rel="noopener">多面体</a></li>
<li><a href="https://www.mathsisfun.com/platonic_solids.html" target="_blank" rel="noopener">柏拉图立体</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
