---
id: hyperbola
title: 双曲线
faithful: true
seo_title: "双曲线：定义、焦点、渐近线、离心率与方程 x²/a²−y²/b²=1 图文讲解"
section: geometry
chapter: conic-sections
category: 几何
level: 高中
summary: "双曲线是到两个焦点距离之差的绝对值为常数的点的集合，图像是两支无限延伸的弓；标准方程 x²/a² − y²/b² = 1，渐近线 y = ±(b/a)x。"
interaction: linear-function
interaction_note: "调整 k 和 b，看直线 y = kx + b 的图像变化；双曲线的方程也会出现在坐标系里。"
examples:
  - question: "双曲线 x²/a² − y²/b² = 1 中 a = 3、b = 4，两个顶点在哪里？"
    answer: "(3, 0) 和 (−3, 0)"
    note: "顶点在 (a, 0) 和 (−a, 0)，所以是 (3, 0) 和 (−3, 0)。"
  - question: "双曲线 x²/9 − y²/16 = 1 的渐近线斜率是多少？"
    answer: "±4/3"
    note: "这里 a = 3、b = 4，渐近线是 y = ±(b/a)x = ±(4/3)x。"
  - question: "双曲线 x²/9 − y²/16 = 1 的离心率是多少？"
    answer: "5/3"
    note: "e = √(a² + b²)/a = √(9 + 16)/3 = 5/3。"
  - question: "双曲线 x²/9 − y²/16 = 1 的通径长度是多少？"
    answer: "32/3 ≈ 10.67"
    note: "通径长度 = 2b²/a = 2 × 16 / 3 = 32/3 ≈ 10.67。"
exercises:
  - kind: concept
    question: "双曲线的图像由几个“分支”组成？"
    options:
      - "2"
      - "1"
      - "4"
      - "3"
    answer: 0
    hint: "它看起来像两张无限延伸的弓。"
    note: "双曲线有两支“分支”，像两张无限延伸的弓。"
  - kind: calc
    question: "双曲线 x²/9 − y²/16 = 1 的两个顶点是什么？"
    options:
      - "(3, 0) 和 (−3, 0)"
      - "(0, 3) 和 (0, −3)"
      - "(4, 0) 和 (−4, 0)"
      - "(9, 0) 和 (−9, 0)"
    answer: 0
    hint: "方程形如 x²/a² − y²/b² = 1，顶点在 (a, 0) 和 (−a, 0)。"
    note: "a² = 9，所以 a = 3，顶点是 (3, 0) 和 (−3, 0)。"
  - kind: transfer
    question: "双曲线 x²/9 − y²/16 = 1 的离心率是多少？"
    options:
      - "5/3"
      - "4/3"
      - "3/4"
      - "1"
    answer: 0
    hint: "e = √(a² + b²) / a，双曲线的离心率总是大于 1。"
    note: "e = √(9 + 16)/3 = √25/3 = 5/3。"
checks:
  - label: a=3、b=4 的双曲线离心率
    value: "sqrt(3**2+4**2)/3"
    expect: "5/3"
  - label: a=3、b=4 的渐近线斜率
    value: "4/3"
    expect: "4/3"
  - label: a=3、b=4 的通径长度
    value: "2*4**2/3"
    expect: "32/3"
  - label: 实轴一半与虚轴一半的平方和
    value: "3**2+4**2"
    expect: "25"
  - label: 焦点到中心的距离
    value: "sqrt(3**2+4**2)"
    expect: "5"
updated: "2026-12-17"
---

<p class="mc-orig-float-rt"><img src="/images/geometry/hyperbola1.svg" alt="航天器绕行星的路径形成双曲线" height="125" width="220"></p>
<p>你知道航天器的轨道有时会是双曲线吗？</p>
<p>航天器可以利用一颗行星的引力改变自己的路径，并用一种叫做“引力弹弓”的技术，以高速把自己推离行星、重新飞回太空。</p>
<p>如果发生这种情况，那么航天器的路径就是一条<b>双曲线</b>。</p>
<p>（在<a href="https://www.mathsisfun.com/numbers/gravity-freeplay.html" target="_blank" rel="noopener">引力自由实验</a>里玩一玩这个）</p>

<h2>定义</h2>

<p>双曲线看起来像两张无限延伸的弓，叫做“分支”。</p>
<p>看这张图里左边的那一支：</p>
<p class="mc-orig-center mc-orig-larger">任意一点 <b>P</b> 到 <b>F</b> 的距离比到 <b>G</b> 近一个固定的量</p>
<p class="mc-orig-center"><img src="/images/geometry/hyperbola-distance.svg" alt="双曲线，显示从焦点 F 和 G 出发的距离 PF 和 PG" height="304" width="380"></p>
<p>另一支是镜像，其中的点到 G 的距离比到 F 近同一个固定的量。</p>
<div class="mc-orig-def">
<p>用公式表示：</p>
<p class="mc-orig-center mc-orig-larger">|PF &minus; PG| = 常数</p>
<ul>
	<li>PF 是 P 到 F 的距离</li>
	<li>PG 是 P 到 G 的距离</li>
	<li>|| 是<a href="https://www.mathsisfun.com/numbers/absolute-value.html" target="_blank" rel="noopener">绝对值</a>函数（把任何负数变成正数）</li>
</ul>
</div>

<p>F 和 G 各自都叫做一个<b>焦点</b>。</p>
<p>自己试一试：</p>

<div class="mc-mif-widget" data-mif-widget="geom-hyperbola"></div>
<p>试着移动点 <b>P</b>：关于长度 <b>PF</b> 和 <b>PG</b>，你注意到什么？</p>
<p>也试着把点 <b>P</b> 放到另一支上。</p>
<p>还有一些其他有趣的东西：</p>
<p class="mc-orig-center"><img src="/images/geometry/hyperbola-foci.svg" alt="标出焦点、顶点和渐近线的双曲线" height="314" width="404"></p>
<p>在图上你可以看到：</p>
<ul>
	<li>两个<b>顶点</b>（每一支转弯最急的地方）</li>
	<li><b>实轴</b>（穿过每个焦点的对称轴）</li>
	<li><b>虚轴</b>（把两支分开的对称轴）</li>
	<li>两条<b>渐近线</b>，它们不是双曲线的一部分，但显示了曲线在四个方向上无限延伸时会往哪里去</li>
</ul>
<p>顶点之间的距离（图中是 2a）就是我们在<b>定义</b>双曲线时用的，长度 <b>PF</b> 与 <b>PG</b> 之间那个<b>固定的差</b></p>

	<table style="border: 0; margin:auto;">
		<tr>
			<td>

<h2>圆锥曲线</h2>

<p>当你切过一个双圆锥时，也能得到双曲线。</p>
<p>切面必须比得到抛物线的切面更陡，但双曲线要对称并不要求<br>
切面平行于圆锥的轴。</p>
<p>所以双曲线是<a href="https://www.mathsisfun.com/geometry/conic-sections.html" target="_blank" rel="noopener">圆锥曲线</a>（圆锥的截面）。</p></td>
			<td>&nbsp;</td>
			<td><img src="/images/geometry/conic-hyperbola2.jpg" alt="双圆锥被一个平面切开，形成双曲线" height="200" width="116"></td>
		</tr>
	</table>

<h2 id="equation">方程</h2>

<p>当我们把双曲线的中心放在 <a href="https://www.mathsisfun.com/data/cartesian-coordinates.html" target="_blank" rel="noopener">x-y 图</a>的原点 (0, 0)，并让它的两支沿 x 轴朝左和朝右开口时，曲线的方程是：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>x<sup>2</sup></u><em>a<sup>2</sup></em></span> &minus; <span class="mc-orig-f"><u>y<sup>2</sup></u><em>b<sup>2</sup></em></span> = 1</p>
<p class="mc-orig-float-rt"><img src="/images/geometry/hyperbola6.svg" alt="笛卡尔平面上的双曲线，实轴水平" height="220" width="260"></p>
<p>另外：</p>
<p>一个<b>顶点</b>在 (a, 0)，另一个在 (&minus;a, 0)</p>
<p><b>渐近线</b>是这些直线：</p>
<ul>
	<li><b>y = <span class="mc-orig-f"><u>b</u><em>a</em></span>x</b></li>
	<li><b>y = −<span class="mc-orig-f"><u>b</u><em>a</em></span>x</b></li>
</ul>
<p>（注：这个方程与<a href="https://www.mathsisfun.com/geometry/ellipse.html#equation" target="_blank" rel="noopener">椭圆</a>的方程相似：<b>x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> = 1</b>，只是把“+”换成了“−”）</p>
<div class="mc-orig-center80">
<p>注：我们也可以用<a href="https://www.mathsisfun.com/sets/parametric-equations.html" target="_blank" rel="noopener">参数方程</a>，就是有另一个变量“t”，然后用它算出 x 和 y，像这样：</p>
<ul>
	<li>x = a sec(t)</li>
	<li>y = b tan(t)</li>
</ul>
<p>（想象一下“t”从 0° 变到 360°，我们会得到什么样的 x 和 y 值？）</p>
</div>

<div class="mc-orig-center">在这里试试滑杆：</div>

<div class="mc-mif-widget" data-mif-widget="geom-hyperbola-graph"></div>

<h2>朝上和朝下</h2>

<div class="mc-orig-float-rt"><img src="/images/geometry/hyperbola-up-dn.svg" alt="笛卡尔平面上的双曲线，实轴竖直" height="220" width="260"></div>
<p>当双曲线朝上和朝下开口时，方程是：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>y<sup>2</sup></u><em>b<sup>2</sup></em></span> − <span class="mc-orig-f"><u>x<sup>2</sup></u><em>a<sup>2</sup></em></span> = 1</p>
<p>顶点在 (0, b) 和 (0, −b)</p>
<div style="clear: both;"></div>

<h2>离心率</h2>

<p>双曲线的任意一支也可以定义为这样的曲线：其中任意一点到以下两者的距离：</p>
<ul>
	<li>一个固定点（<b>焦点</b>），以及</li>
	<li>一条固定的直线（<b>准线</b>）之比总是相同</li>
</ul>
<p class="mc-orig-center"><img src="/images/geometry/hyperbola2.svg" alt="双曲线，显示焦点和准线之间的关系" height="283" width="321"></p>
<p>这个比叫做<a href="https://www.mathsisfun.com/geometry/eccentricity.html" target="_blank" rel="noopener">离心率</a>，对双曲线来说它总是大于 1。</p>
<p>离心率（通常用字母 <span class="mc-orig-large">e</span> 表示）显示双曲线有多“不像曲线”（与圆的偏离程度）。</p>
<p class="mc-orig-float-rt"><img src="/images/geometry/hyperbola7.svg" alt="离心率比 PF/PN 的几何构造" height="260" width="261"></p>
<p>在这张图上：</p>
<ul>
	<li>P 是曲线上的一点，</li>
	<li>F 是焦点，并且</li>
	<li>N 是准线上的点，使得 PN 垂直于准线</li>
</ul>
<p>离心率是比值 PF/PN，公式是：</p>
<p class="mc-orig-center mc-orig-large">e = <span class="mc-orig-f"><u>&radic;(a<sup>2</sup>+b<sup>2</sup>)</u><em>a</em></span></p>
<p>其中 “a” 和 “b” 取自上面的图。</p>

<h2>通径</h2>

	<table style="border: 0; margin:auto;">
		<tr>
			<td><img src="/images/geometry/hyperbola8.svg" alt="双曲线，焦点处有一条通径弦" height="260" width="261"></td>
			<td>

<p>通径是经过焦点并且平行于准线的直线。</p>
<p>通径的长度是 2b<sup>2</sup>/a。</p></td>
		</tr>
	</table>

<h2>1/x</h2>

<p class="mc-orig-center"><img src="/images/sets/function-reciprocal.svg" alt="反比例函数 y = 1/x 在第一、三象限形成双曲线的两支" height="241" width="241"><br>
<a href="https://www.mathsisfun.com/sets/function-reciprocal.html" target="_blank" rel="noopener">反比例</a>函数 y = 1/x 就是一条双曲线！</p>
<p>它只是旋转了 45°……并且它的渐近线是 x 轴和 y 轴，而不是斜线。</p>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=835&amp;site=1&amp;qs=835_3336_836_3337_837_3338_838_3339_9068_9069" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3336&amp;site=1&amp;qs=835_3336_836_3337_837_3338_838_3339_9068_9069" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=836&amp;site=1&amp;qs=835_3336_836_3337_837_3338_838_3339_9068_9069" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3337&amp;site=1&amp;qs=835_3336_836_3337_837_3338_838_3339_9068_9069" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=837&amp;site=1&amp;qs=835_3336_836_3337_837_3338_838_3339_9068_9069" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3338&amp;site=1&amp;qs=835_3336_836_3337_837_3338_838_3339_9068_9069" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=838&amp;site=1&amp;qs=835_3336_836_3337_837_3338_838_3339_9068_9069" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3339&amp;site=1&amp;qs=835_3336_836_3337_837_3338_838_3339_9068_9069" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9068&amp;site=1&amp;qs=835_3336_836_3337_837_3338_838_3339_9068_9069" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9069&amp;site=1&amp;qs=835_3336_836_3337_837_3338_838_3339_9068_9069" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/conic-sections.html" target="_blank" rel="noopener">圆锥曲线</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
