---
id: cylinder
title: 旋转的圆柱
faithful: true
seo_title: "圆柱是什么？表面积与体积公式、展开图图文讲解"
section: geometry
chapter: solids
category: 几何
level: 小学
summary: "圆柱有两个相同的平行圆形底面，由一个曲面连接；表面积 = 2πr(r+h)，体积 = πr²h。"
interaction: circle-area
interaction_note: "拖动圆上的点改变半径，看圆面积随半径怎样变化（圆面积就是圆柱的底面积）。"
examples:
  - question: "一个圆柱的半径 r = 2、高 h = 7，它的表面积是多少（结果保留 π）？"
    answer: "36π"
    note: "表面积 = 2πr(r + h) = 2 × π × 2 × (2 + 7) = 36π ≈ 113.097。"
  - question: "一个圆柱的半径 r = 2、高 h = 7，它的体积是多少（结果保留 π）？"
    answer: "28π"
    note: "体积 = π × r² × h = π × 2² × 7 = 28π ≈ 87.96。"
  - question: "一个圆柱形水箱的半径是 0.9 米，水深是 1.7 米，里面的水大约有多少立方米？"
    answer: "1.377π m³ ≈ 4.326 m³"
    note: "体积 = π × (0.9 m)² × 1.7 m = 1.377π m³ ≈ 4.326 m³，也就是大约 4,326 升。"
  - question: "一个半径 1、高 5 的圆柱，它的体积是多少（结果保留 π）？"
    answer: "5π"
    note: "体积 = π × 1² × 5 = 5π。"
exercises:
  - kind: concept
    question: "下面哪一句正确描述了圆柱？"
    options:
      - 有两个相同的圆形底面，侧面是曲面
      - 有六个平面，所有角都是直角
      - 底面是圆，顶端收成一个尖点
      - 所有点到中心的距离都相等
    answer: 0
    hint: "圆柱的上下两个底面一样大，并且互相平行。"
    note: "圆柱有两个相同的平行圆形底面，中间由一个曲面连接；不是多面体，因为它有曲面。"
  - kind: calc
    question: "一个圆柱的半径 r = 2、高 h = 7，它的表面积是多少？"
    options:
      - "36π"
      - "28π"
      - "18π"
      - "63π"
    answer: 0
    hint: "表面积 = 2πr(r + h)。"
    note: "2 × π × 2 × (2 + 7) = 36π ≈ 113.097。"
  - kind: transfer
    question: "一个圆柱形水箱的半径是 0.9 米，水深是 1.7 米，水的体积是多少？"
    options:
      - "1.377π m³"
      - "1.53π m³"
      - "0.9π m³"
      - "3.4π m³"
    answer: 0
    hint: "体积 = π × r² × h。"
    note: "π × (0.9)² × 1.7 = 1.377π m³ ≈ 4.326 m³，即约 4,326 升。"
checks:
  - label: 半径 2 高 7 的圆柱表面积
    value: "2*pi*2*(2+7)"
    expect: "36*pi"
  - label: 半径 2 高 7 的圆柱体积
    value: "pi*2**2*7"
    expect: "28*pi"
  - label: 半径 0.9 水深 1.7 的圆柱体积
    value: "pi*0.9**2*1.7"
    expect: "1.377*pi"
  - label: 水箱容积换算为升
    value: "pi*0.9**2*1.7*1000"
    expect: "1377*pi"
  - label: 半径 1 高 5 的圆柱体积
    value: "pi*1**2*5"
    expect: "5*pi"
updated: "2026-12-17"
---

<p class="mc-orig-center">一个三维图形，有两个相同的、平行的圆形底面，由一个曲面连接起来。</p>
<div class="mc-orig-center"><i>转到<a href="#Area">表面积</a>或<a href="#Volume">体积</a>。</i>
</div><br>


<div class="mc-orig-rtup">
<div class="mc-orig-col mc-orig-def" style="text-align:left; margin:0; width:260px;">

<h3 style="margin: 5px; padding: 5px; font-weight: bold; text-align:center; ">圆柱小知识</h3>

<p><b>注意这些有趣的事情：</b></p>
<p class="mc-orig-center"><img src="/images/geometry/cylinder-shiny.jpg" alt="一个发亮的蓝色圆柱，有两个圆形底面和一个曲面" height="157" width="180"></p>
<ul style="text-align: left;">
	<li>它有一个平的底面和一个平的顶面</li>
	<li>底面和顶面是相同的</li>
	<li>从底面到顶面，形状始终保持不变</li>
	<li>它有一个弯曲的侧面</li>
	<li>它<b>不是</b>一个<a href="https://www.mathsisfun.com/geometry/polyhedron.html" target="_blank" rel="noopener">多面体</a>，因为它有曲面</li>
</ul>
</div>

<div class="mc-orig-col" style="width: 450px;">

<div class="mc-mif-widget" data-mif-widget="geom-solid-cylinder"></div>
</div>

</div>

<p class="mc-orig-center"><img src="/images/geometry/cylinder-wood.jpg" alt="木制圆柱" height="197" width="300"><br>
一个木制圆柱</p>
<div class="mc-orig-words">
<p>形状像圆柱的物体被称为<b>圆柱形的。</b></p>
</div>


<h2>斜圆柱</h2>

<p>当两端彼此正对对齐时，它是直圆柱，否则它就是斜圆柱：</p>
<p class="mc-orig-center"><img src="/images/geometry/cylinder-oblique.svg" alt="竖直的直圆柱与倾斜的斜圆柱对比" height="223" width="292"></p>


<h2 id="Area">圆柱的表面积</h2>

<p class="mc-orig-float-rt"><img src="/images/geometry/cylinder-dimensions.svg" alt="圆柱，底面标有半径 r，竖直方向标有高 h" height="186" width="215"></p>
<p>表面积由这些部分组成：</p>
<ul>
	<li><b>一端</b> = <span class="mc-orig-times">π</span> × r<sup>2</sup></li>
	<li><b>另一端</b> = <span class="mc-orig-times">π</span> × r<sup>2</sup></li>
	<li><b>侧面</b> = 2 × <span class="mc-orig-times">π</span> × r × h</li>
</ul>
<p>合在一起就是：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">表面积</div>

<div class="mc-orig-rt">= <span class="mc-orig-times">π</span>r<sup>2</sup> + <span class="mc-orig-times">π</span>r<sup>2</sup> + 2<span class="mc-orig-times">π</span>rh</div>

<div class="mc-orig-lt"></div>

<div class="mc-orig-rt">= 2<span class="mc-orig-times">π</span>r(r + h)</div>
</div>

<div style="clear:both"></div>

<div class="mc-orig-example">
	<h3>例子：h = 7，r = 2</h3>

	<div class="mc-orig-two"> <span class="mc-orig-lt"><span class="mc-orig-center">表面积 </span></span><span class="mc-orig-rt">= 2 × <span class="mc-orig-times">π</span> × r × (r+h)</span><span class="mc-orig-lt"></span><span class="mc-orig-rt"><span class="mc-orig-center">= 2 × <span class="mc-orig-times">π</span> × 2 × (2+7)</span></span><span class="mc-orig-lt"></span><span class="mc-orig-rt"><span class="mc-orig-center">= 2 × <span class="mc-orig-times">π</span> × 2 × 9</span></span><span class="mc-orig-lt"></span><span class="mc-orig-rt"><span class="mc-orig-center">= 36 <span class="mc-orig-times">π</span></span></span><span class="mc-orig-lt"></span><span class="mc-orig-rt">≈ <b>113.097</b></span></div>
</div>

<p>自己试一试：剪一张恰好能绕住圆柱的纸，然后把它展开量一量。</p>
<p>它的高是 <b>h</b>，长是 <b>2<span class="mc-orig-times">π</span>r</b>（圆的周长）：</p>
<p class="mc-orig-center"><img src="/images/geometry/cylinder-area.jpg" alt="圆柱侧面展开成一个宽 2πr、高 h 的长方形" height="135" width="360"><br>
<span class="mc-orig-larger">侧面积 = <b>2</b><span class="mc-orig-times">π</span>rh</span></p>
<p>别忘了两端的部分：</p>
<p class="mc-orig-center"><img src="/images/geometry/cylinder-area2.jpg" alt="圆柱的面积" height="177" width="280"><span class="mc-orig-larger"><br>
总表面积<br>
= 2(<span class="mc-orig-times">π</span>r<sup>2</sup>) + 2<span class="mc-orig-times">π</span>rh<br>
= 2<span class="mc-orig-times">π</span>r(r+h)</span></p> <a id="Volume"></a>


<h2>圆柱的体积</h2>

<p>圆柱的<b>体积</b>是<b>底面积</b>乘以<b>与底面成直角的高</b>。</p>
<p class="mc-orig-float-rt"><img src="/images/geometry/cylinder-volume.svg" alt="圆柱的体积" height="184" width="249"></p>
<p class="mc-orig-large mc-orig-center">体积 = 底面积 × 高</p>
<div class="mc-orig-center80">
<p>对于圆形底面，面积是 <span class="mc-orig-larger"><span class="mc-orig-times">π</span> × r<sup>2</sup></span></p>
<p>所以我们得到：</p>
<p class="mc-orig-center mc-orig-large">体积 = <span class="mc-orig-times">π</span> × r<sup>2 </sup>× h</p>
</div>

<div class="mc-orig-example">
	<h3>例子：半径 r = 2，高 h = 7</h3>

	<div class="mc-orig-two">
	<div class="mc-orig-lt">体积</div>
<div class="mc-orig-rt">= <span class="mc-orig-times">π</span> × r<sup>2</sup> × h</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= <span class="mc-orig-times">π</span> × 2<sup>2</sup> × 7</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt"><span class="mc-orig-center">= 28 <span class="mc-orig-times">π</span></span></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">≈<b> 87.96</b></div>
</div>

</div>

<p class="mc-orig-float-rt"><img src="/images/geometry/cylinder-volume-right.svg" alt="圆柱的体积" height="151" width="201"></p>
<p>对于<b>直圆柱</b>，高和长度是相同的。</p>
<div class="mc-orig-tip">注意，底面不一定非得在地上！</div>
<div style="clear: both;"></div>

<div class="mc-orig-example">
	<div class="mc-orig-float-rt"><img src="/images/geometry/cylinder-water-tank.jpg" alt="一个圆柱形水箱" height="300" width="235"></div>

<h3>例子：水箱的容积</h3>

<p>一个圆柱形水箱的半径是 0.9 米，水深是 1.7 米，里面有多少水？</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">体积</div>
<div class="mc-orig-rt">= <span class="mc-orig-times">π</span> × r<sup>2</sup> × h</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= <span class="mc-orig-times">π</span> × (0.9 m)<sup>2</sup> × 1.7 m</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 1.377 <span class="mc-orig-times">π</span> m<sup>3</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">≈<b> 4.326 m<sup>3</sup></b></div>
</div>

</div>

<p>换句话说大约是 4.326 立方米，或者大约 4,326 升</p>
<div class="mc-orig-fun">

<h3>怎么记：<b>体积 = pizza</b></h3>

<p class="mc-orig-float-rt"><img src="/images/geometry/cylinder-pizza.svg" alt="一个半径为 z、厚度为 a 的厚披萨，用来展示体积公式 pi 乘 z 的平方乘 a" height="85" width="197"></p>
<p>想象你刚烤好一个<b>披萨</b>。</p>
<ul>
	<li>半径是「z」</li>
	<li>厚度「a」处处相同</li>
</ul>
<p>体积是多少？</p>
<p class="mc-orig-center"><b>体积 =</b> <span class="mc-orig-large"><b>pi</b> × <b>z</b> × <b>z</b> × <b>a</b></span></p>
<p class="mc-orig-center">（我们通常会把「pi」写成 <span class="mc-orig-times">π</span>，把 <b>z</b> × <b>z</b> 写成 <b>z<sup>2</sup></b>，但你能明白意思！）</p>
</div><br>


<p>在这里玩一玩。当它「倾斜」时公式也成立，但记住高始终与底面成直角：</p>

<div class="mc-mif-widget" data-mif-widget="geom-oblique-cyl"></div>
<p>原因就在这里：</p>
<p class="mc-orig-center"><img src="/images/geometry/cylinder-stack-right.jpg" alt="竖直叠放的代币" height="173" width="139"> <img src="/images/geometry/cylinder-stack-oblique.jpg" alt="倾斜叠放的代币" height="173" width="182"><br>
这叠可以倾斜，但体积仍然相同</p>


<h2>水箱的容积</h2>

<p>学习如何求这样部分装满的横放圆柱的<a href="https://www.mathsisfun.com/geometry/cylinder-horizontal-volume.html" target="_blank" rel="noopener">体积</a>：</p>
<p class="mc-orig-center"><img src="/images/geometry/cylinder-horiz.svg" alt="横放的圆柱" height="129" width="287"></p>


<h2>圆锥与圆柱的体积比较</h2>

<p>圆柱和<a href="https://www.mathsisfun.com/geometry/cone.html" target="_blank" rel="noopener">圆锥</a>的体积公式非常相似：</p>
<p class="mc-orig-center"><img src="/images/geometry/cone-vs-cylinder.svg" alt="圆锥与圆柱" height="126" width="232"></p>
<div class="mc-orig-simple-table">

	<table style="border: 0; margin:auto;">
		<tr >
			<td style="text-align:right;">圆柱的体积：</td>
			<td style="text-align:right;"><span class="mc-orig-center mc-orig-larger"><span class="mc-orig-times"> π</span> × r<sup>2 </sup>× h</span></td>
		</tr>
		<tr >
			<td style="text-align:right;">圆锥的体积：</td>
			<td style="text-align:right;"><span class="mc-orig-center mc-orig-larger"> <span class="mc-orig-f"><u>1</u><em>3</em></span> <span class="mc-orig-times"> π</span> × r<sup>2 </sup>× h</span></td>
		</tr>
	</table>
</div>

<p>所以圆锥的体积正好是圆柱体积的三分之一（ <span class="mc-orig-f"><u>1</u><em>3</em></span> ）。</p>
<p>以后点冰淇淋请用圆柱形杯子装，不要用圆锥形蛋筒，这样能多得到 3 倍！</p>


<h2>像棱柱一样</h2>

<p>圆柱就像一个有无穷多条边的棱柱，见<a href="https://www.mathsisfun.com/geometry/prism-vs-cylinder.html" target="_blank" rel="noopener">棱柱与圆柱</a>。</p>


<h2>不一定是圆的</h2>

<p>当我们说<i>圆柱</i>时，指的是<i>圆形</i>圆柱，但也可以有<b>椭圆柱</b>，像这个：</p>
<div class="mc-orig-center"><img src="/images/geometry/cylinder-elliptical.jpg" alt="木制椭圆柱" height="89" width="221"></div>
<p>我们还能有更奇怪的圆柱！</p>
<p>只要横截面是弯曲的，并且从一端到另一端保持不变，那它就是某种圆柱，但面积和体积的计算方法可能和上面显示的不同。</p>


<h2>更多圆柱</h2>

	<table style="border: 0; margin:auto;">
		<tr>
			<td><img src="/images/geometry/cylinder-wood1.jpg" alt="高的木制圆柱" height="220" width="139"><img src="/images/geometry/cylinder-wood2.jpg" alt="矮的木制圆柱" height="220" width="206"><img src="/images/geometry/cylinder-wood3.jpg" alt="细的木制圆柱" height="220" width="101"></td>
		</tr>
	</table>

<p class="mc-orig-center"><img src="/images/geometry/soup-can.svg" alt="汤罐头" height="239" width="158"><br>
<i>「能吃的我们就吃，<br>
不能吃的我们就装罐」</i></p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=5495&amp;site=1&amp;qs=5495_5589_5591_5592_869_870_3388_3390_3387_3389" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5589&amp;site=1&amp;qs=5495_5589_5591_5592_869_870_3388_3390_3387_3389" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5591&amp;site=1&amp;qs=5495_5589_5591_5592_869_870_3388_3390_3387_3389" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5592&amp;site=1&amp;qs=5495_5589_5591_5592_869_870_3388_3390_3387_3389" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=869&amp;site=1&amp;qs=5495_5589_5591_5592_869_870_3388_3390_3387_3389" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=870&amp;site=1&amp;qs=5495_5589_5591_5592_869_870_3388_3390_3387_3389" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3388&amp;site=1&amp;qs=5495_5589_5591_5592_869_870_3388_3390_3387_3389" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3390&amp;site=1&amp;qs=5495_5589_5591_5592_869_870_3388_3390_3387_3389" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3387&amp;site=1&amp;qs=5495_5589_5591_5592_869_870_3388_3390_3387_3389" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3389&amp;site=1&amp;qs=5495_5589_5591_5592_869_870_3388_3390_3387_3389" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/prism-vs-cylinder.html" target="_blank" rel="noopener">棱柱与圆柱</a></li>
<li><a href="https://www.mathsisfun.com/geometry/cone.html" target="_blank" rel="noopener">圆锥</a></li>
<li><a href="https://www.mathsisfun.com/geometry/sphere.html" target="_blank" rel="noopener">球</a></li>
<li><a href="https://www.mathsisfun.com/geometry/cone-sphere-cylinder.html" target="_blank" rel="noopener">圆锥、球与圆柱</a></li>
<li><a href="https://www.mathsisfun.com/geometry/torus.html" target="_blank" rel="noopener">圆环体</a></li>
<li><a href="https://www.mathsisfun.com/geometry/prisms.html" target="_blank" rel="noopener">棱柱</a></li>
<li><a href="https://www.mathsisfun.com/geometry/polyhedron.html" target="_blank" rel="noopener">多面体</a></li>
<li><a href="https://www.mathsisfun.com/platonic_solids.html" target="_blank" rel="noopener">柏拉图立体</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
