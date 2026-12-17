---
id: ellipse
title: 椭圆
faithful: true
seo_title: "椭圆：定义、焦点、长短轴、面积、周长与离心率图文讲解"
section: geometry
chapter: conic-sections
category: 几何
level: 高中
summary: "椭圆是平面上到两个固定焦点距离之和等于常数的所有点组成的曲线；面积 = πab，周长可用近似公式算，离心率 e = √(a²−b²)/a。"
interaction: circle-area
interaction_note: "拖动椭圆上的点，看它到两个焦点的距离之和怎么变化。"
examples:
  - question: "一个椭圆的半长轴是 5 厘米，半短轴是 3 厘米，面积是多少（保留两位小数）？"
    answer: "47.12 平方厘米"
    note: "面积 = π × a × b = π × 5 × 3 ≈ 47.12 平方厘米。"
  - question: "半长轴是 5 厘米、半短轴是 3 厘米的椭圆，周长近似是多少（保留一位小数）？"
    answer: "25.9 厘米"
    note: "p ≈ 2π√((5² + 3²)/2) = 2π√17 ≈ 25.9 厘米。"
  - question: "半长轴 a = 5、半短轴 b = 3 的椭圆，离心率是多少？"
    answer: "0.8"
    note: "e = √(a² − b²)/a = √(25 − 9)/5 = 4/5 = 0.8。"
exercises:
  - kind: concept
    question: "椭圆定义为到两个固定焦点的距离之和满足什么条件的点的集合？"
    options:
      - 等于常数
      - 之差等于常数
      - 之比等于常数
      - 之积等于常数
    answer: 0
    hint: "回到开头的绳子画法：绳子的总长度始终不变。"
    note: "到两个固定点 F 和 G 的距离之和等于常数，这就是椭圆。"
  - kind: calc
    question: "半长轴 a = 5、半短轴 b = 3 的椭圆，面积是多少？"
    options:
      - 15π
      - 8π
      - 30π
      - 25π
    answer: 0
    hint: "面积 = π × a × b，注意 a、b 是从中心量起的半轴。"
    note: "面积 = π × 5 × 3 = 15π ≈ 47.12。"
  - kind: transfer
    question: "半长轴 a = 5、半短轴 b = 3 的椭圆，离心率是多少？"
    options:
      - "0.8"
      - "0.6"
      - "1"
      - "0.5"
    answer: 0
    hint: "e = √(a² − b²) / a。"
    note: "e = √(25 − 9)/5 = 4/5 = 0.8；离心率在 0 和 1 之间。"
checks:
  - label: 半长轴 5、半短轴 3 的椭圆面积
    value: "pi*5*3"
    expect: "15*pi"
  - label: 半长轴 5、半短轴 3 的椭圆周长近似
    value: "2*pi*sqrt((5**2+3**2)/2)"
    expect: "2*pi*sqrt(17)"
  - label: 半长轴 5、半短轴 3 的离心率
    value: "sqrt(5**2-3**2)/5"
    expect: "4/5"
  - label: 圆（a=b=2）的面积
    value: "pi*2*2"
    expect: "4*pi"
  - label: 椭圆标准方程在 x=a 时左边
    value: "1**2 + 0**2"
    expect: "1"
updated: "2026-12-17"
---

<p class="mc-orig-center">椭圆通常看起来像一个<b>被压扁的圆</b>：</p>

<div class="mc-mif-widget" data-mif-widget="geom-ellipse-foci"></div>
<p class="mc-orig-center">“F”是一个<b>焦点</b>，“G”也是一个<b>焦点</b>，<br>
合起来它们叫做<b>焦点</b>（foci）。<br>
（foci 读作 “fo-sigh”）</p>
<p class="mc-orig-float-rt"><img src="/images/geometry/ellipse.svg" alt="椭圆，标出焦点 F、G 和曲线上的一点 P" height="210" width="220"></p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-center"><span class="mc-orig-larger">从 <b>F 到 P 再到 G</b> 的总距离保持不变</span></p>
<p>换句话说，走下面这条路线时，我们总是走<b>同样的距离</b>：</p>
<ul>
	<li>从点“F”出发</li>
	<li>到<b>椭圆上的任意一点</b></li>
	<li>然后再到点“G”</li>
</ul>
<div style="clear:both"></div>

<h2>你可以自己画出来</h2>

<p>在木板上钉两根大头针，然后……</p>
<div class="mc-orig-box-plain"><img src="/images/geometry/ellipse-draw-1.jpg" alt="两根大头针钉在木板上，绳圈套在它们周围" height="117" width="180"><br>
把一根绳圈套在它们周围，</div>
<div class="mc-orig-box-plain"><img src="/images/geometry/ellipse-draw-2.jpg" alt="铅笔把绳圈撑成三角形" height="120" width="180"><br>
把铅笔插进绳圈，</div>
<div class="mc-orig-box-plain"><img src="/images/geometry/ellipse-draw-3.jpg" alt="铅笔沿木板移动，改出椭圆的曲线" height="139" width="180"><br>
把绳子拉紧，使它形成一个三角形，</div>
<div class="mc-orig-box-plain"><img src="/images/geometry/elllipse-draw-4.jpg" alt="用大头针和绳子方法画出的完整椭圆曲线" height="127" width="180"><br>
然后画出一条曲线。<br>
这就是椭圆！</div>
<div class="mc-orig-gap"></div>
<p>它之所以可行，是因为绳子自然地强制保持从<b>一根针到铅笔再到另一根针</b>的<b>相同距离</b>。</p>

<h2>圆是椭圆</h2>

<p class="mc-orig-float-rt"><img src="/images/geometry/circle-draw.jpg" alt="画圆" height="180" width="180"></p>
<p>事实上，圆<b>就是</b>一个椭圆，只不过两个焦点在同一个点（圆心）上。所以要画一个圆，我们只需要一根针！</p>
<p><br></p>
<p class="mc-orig-center"><img src="/images/geometry/ellipse-stretch.svg" alt="圆被水平拉伸变成椭圆" height="133" width="207"><br>
圆是椭圆的“特殊情况”。椭圆最棒！</p>

<h2>定义</h2>

<div class="mc-orig-def">
<p>椭圆是平面上到两个固定点 F 和 G 的距离之和等于常数的<b><a href="https://www.mathsisfun.com/sets/set-of-points.html" target="_blank" rel="noopener">所有点的集合</a></b>。</p>
</div>

<h2>长轴和短轴</h2>

<p><b>长轴</b>是最长的直径。它从椭圆的一侧穿过圆心到另一侧，位于椭圆最宽的地方。而<b>短轴</b>是最短的直径（位于椭圆最窄的地方）。</p>

<div class="mc-mif-widget" data-mif-widget="geom-ellipse-axes"></div>
<p><b>半长轴</b>是长轴的一半，<b>半短轴</b>是短轴的一半。</p>

<div class="mc-mif-widget" data-mif-widget="geom-ellipse-semiaxes"></div>

<h3>长轴等于 f+g</h3>

<p class="mc-orig-float-rt"><img src="/images/geometry/ellipse-major-axis.svg" alt="点 P 在长轴端点时，椭圆上标出距离 f 和 g" height="159" width="221"></p>
<p>还记得开头说的吗：对椭圆来说，距离“f+g”保持不变？</p>
<p>其实 f+g 就等于<b>长轴的长度</b>。</p>
<p>你能想出为什么吗？（试着移动最上面的点 P。）</p><br>

<h2>计算</h2>

<p>面积很容易，周长可不容易！</p>

<h2>面积</h2>

<p class="mc-orig-float-rt"><img src="/images/geometry/ellipse-axes.svg" alt="椭圆，标出半长轴 a 和半短轴 b" height="143" width="287"></p>
<p>椭圆的<a href="https://www.mathsisfun.com/area.html" target="_blank" rel="noopener">面积</a>是：</p>
<p class="mc-orig-larger mc-orig-center"><span class="mc-orig-times">π</span><b> × a × b</b></p>
<p>其中 <b>a</b> 是半长轴的长度，<b>b</b> 是半短轴的长度。</p>
<div style="clear:both"></div>
<p class="mc-orig-center mc-orig-larger">注意：<b>a</b> 和 <b>b</b> 是<b>从圆心</b>向外的长度（不是整个横跨过去）。</p>
<p>（注：对圆来说，<b>a</b> 和 <b>b</b> 都等于半径，于是得到 <span class="mc-orig-times">π</span><b> × r × r = <span class="mc-orig-times">π</span><b>r<sup>2</sup></b></b>，这正好是对的！）</p>

<h2>周长近似</h2>

<p>很奇怪，椭圆的周长<b>非常难计算</b>，所以我专门为这个主题做了一个页面：更多细节请阅读<a href="https://www.mathsisfun.com/geometry/ellipse-perimeter.html" target="_blank" rel="noopener">椭圆的周长</a>。</p>
<p>不过有一个<b>简单的近似公式</b>，与真实值相差大约 5% 以内（只要 <b>a</b> 不超过 <b>b</b> 的 3 倍），如下所示：</p>
<div class="mc-orig-center mc-orig-large">p ≈ 2<span class="mc-orig-times">π</span>√<span class="mc-orig-f"><u>a<sup>2</sup>+b<sup>2</sup></u><em>2</em></span></div>
<p>记住，这只是一个近似值！（所以“等号”是波浪形的。）</p>

<div class="mc-orig-example">
	<h3>例子：一个椭圆的半长轴是 5 厘米，半短轴是 3 厘米</h3>

	<p><b>面积：</b></p>
	<p class="mc-orig-center">面积 = <span class="mc-orig-times">π</span> × a × b = <span class="mc-orig-times">π</span> × 5 × 3 ≈ <b>47.12 厘米<sup>2</sup></b></p>
	<p><b>周长（近似）：</b></p>
	<p class="mc-orig-center">p ≈ 2<span class="mc-orig-times">π</span>√<span class="mc-orig-f"><u>5<sup>2</sup> + 3<sup>2</sup></u><em>2</em></span> ≈ 2<span class="mc-orig-times">π</span>√<span class="mc-orig-f"><u>25 + 9</u><em>2</em></span> ≈ 2<span class="mc-orig-times">π</span>√17 ≈ <b>25.9 厘米</b></p>

</div>

<h2>切线</h2>

<p><a href="https://www.mathsisfun.com/geometry/tangent-secant-lines.html" target="_blank" rel="noopener">切线</a>只在一点接触曲线，而不横穿它。下面是一条椭圆的切线：</p>

<div class="mc-mif-widget" data-mif-widget="geom-ellipse-tangent"></div>
<p>这里有个很酷的事：切线与通往两个焦点的两条直线所成的角相等！试着把两个焦点靠在一起（这样椭圆就变成圆了）……你注意到什么？</p>

<h2>反射</h2>

<p>从一个焦点出发的光或声音会反射到另一个焦点（因为入射角等于反射角）：</p>
<p class="mc-orig-center"><img src="/images/geometry/ellipse-focus.svg" alt="从一个焦点出发的光线经椭圆反射到另一个焦点" height="143" width="220"></p>
<p class="mc-orig-center mc-orig-larger">玩一玩这个简单的<a href="https://www.mathsisfun.com/geometry/ellipse-reflect-model.html" target="_blank" rel="noopener">椭圆内反射的计算机模型</a>。</p>

<h2>离心率</h2>

<p class="mc-orig-float-rt"><img src="/images/geometry/ellipse-eccentricity.svg" alt="椭圆的离心率" height="127" width="193"></p>
<p><a href="https://www.mathsisfun.com/geometry/eccentricity.html" target="_blank" rel="noopener">离心率</a>是衡量椭圆有多“不圆”的量。</p>
<p>公式（用半长轴和半短轴）是：</p>
<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>√(a<sup>2</sup>−b<sup>2</sup>)</u><em>a</em></span></p><br>

<p class="mc-orig-float-lt"><img src="/images/geometry/conic-ellipse.jpg" alt="一个斜着切开的圆锥，截面是椭圆形" height="200" width="133"></p>

<h2>圆锥的截面</h2>

<p>当我们<b>切过一个圆锥</b>时，也能得到一个椭圆（但切得不能太陡，否则会得到<a href="https://www.mathsisfun.com/geometry/parabola.html" target="_blank" rel="noopener">抛物线</a>或<a href="https://www.mathsisfun.com/geometry/hyperbola.html" target="_blank" rel="noopener">双曲线</a>）。</p>
<p>事实上，椭圆是<a href="https://www.mathsisfun.com/geometry/conic-sections.html" target="_blank" rel="noopener">圆锥曲线</a>（圆锥的截面），其<a href="https://www.mathsisfun.com/geometry/eccentricity.html" target="_blank" rel="noopener">离心率</a>在 0 和 1 之间。</p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-float-rt"><img src="/images/geometry/ellipse-cartesian.svg" alt="x-y 图上的椭圆" height="223" width="260"></p>

<h2 id="equation">方程</h2>

<p>把椭圆放在 <a href="https://www.mathsisfun.com/data/cartesian-coordinates.html" target="_blank" rel="noopener">x-y 图</a>上（长轴在 x 轴上，短轴在 y 轴上），曲线的方程是：</p>
<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>x<sup>2</sup></u><em>a<sup>2</sup></em></span> + <span class="mc-orig-f"><u>y<sup>2</sup></u><em>b<sup>2</sup></em></span> = 1</p>
<div class="mc-orig-center">在这里试试滑杆：</div>

<div class="mc-mif-widget" data-mif-widget="geom-ellipse-graph"></div>
<div class="mc-orig-gap"></div>
<p>见<a href="https://www.mathsisfun.com/geometry/ellipse-derivation.html" target="_blank" rel="noopener">椭圆公式推导</a>。</p>
<p>注：这个公式与<a href="https://www.mathsisfun.com/geometry/hyperbola.html" target="_blank" rel="noopener">双曲线</a>的方程相似：<b>x<sup>2</sup>/a<sup>2</sup> − y<sup>2</sup>/b<sup>2</sup> = 1</b>，只是把“−”换成了“+”</p>

<h2>参数方程</h2>

<p>我们<b>也</b>可以用<a href="https://www.mathsisfun.com/sets/parametric-equations.html" target="_blank" rel="noopener">参数方程</a>，就是有另一个变量“t”，然后用它算出 x 和 y，像这样：</p>
<ul>
	<li>x = a cos(t)</li>
	<li>y = b sin(t)</li>
</ul>
<p>（想象一下“t”从 0° 变到 360°，我们会得到什么样的 x 和 y 值？）</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=635&amp;site=1&amp;qs=635_3330_3332_3333_636_3331_7417_7418_7419_7420" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3330&amp;site=1&amp;qs=635_3330_3332_3333_636_3331_7417_7418_7419_7420" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3332&amp;site=1&amp;qs=635_3330_3332_3333_636_3331_7417_7418_7419_7420" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3333&amp;site=1&amp;qs=635_3330_3332_3333_636_3331_7417_7418_7419_7420" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=636&amp;site=1&amp;qs=635_3330_3332_3333_636_3331_7417_7418_7419_7420" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3331&amp;site=1&amp;qs=635_3330_3332_3333_636_3331_7417_7418_7419_7420" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7417&amp;site=1&amp;qs=635_3330_3332_3333_636_3331_7417_7418_7419_7420" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7418&amp;site=1&amp;qs=635_3330_3332_3333_636_3331_7417_7418_7419_7420" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7419&amp;site=1&amp;qs=635_3330_3332_3333_636_3331_7417_7418_7419_7420" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7420&amp;site=1&amp;qs=635_3330_3332_3333_636_3331_7417_7418_7419_7420" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/area-calculation-tool.html" target="_blank" rel="noopener">面积计算工具</a></li>
<li><a href="https://www.mathsisfun.com/geometry/ellipse-perimeter.html" target="_blank" rel="noopener">椭圆的周长</a></li>
<li><a href="https://www.mathsisfun.com/geometry/ellipse-derivation.html" target="_blank" rel="noopener">椭圆公式推导</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
