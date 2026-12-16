---
id: polynomials
title: 多项式
faithful: true
seo_title: "多项式是什么？定义、次数、标准形式与单项式/二项式/三项式图文讲解"
section: algebra
chapter: polynomials
category: 代数
level: 初中
summary: "多项式是由常数、变量和只能用 0、1、2、3… 这些指数的项，通过加减乘组合起来的式子。"
interaction: algebra-expr
interaction_note: "原页没有交互小部件；这里借用代数式面板，先感受式子的变化。"
examples:
  - question: "21 是多项式吗？"
    answer: "是，它只有一项，是一个常数"
    note: "多项式可以完全没有变量。"
  - question: "x⁴ − 2x² + x 有几项、几个变量？"
    answer: "三项，只有一个变量 x"
    note: "三项分别是 x⁴、−2x² 和 x。"
  - question: "xy⁴ − 5x²z 有几项、几个变量？"
    answer: "两项，三个变量（x、y 和 z）"
    note: "两项分别是 xy⁴ 和 −5x²z。"
  - question: "4x³ − x + 2 的次数是多少？"
    answer: "3"
    note: "次数就是变量最大的指数，这里最大的是 3。"
  - question: "把 3x² − 7 + 4x³ + x⁶ 写成标准形式"
    answer: "x⁶ + 4x³ + 3x² − 7"
    note: "按次数从高到低排，常数项放最后。"
exercises:
  - kind: concept
    question: "下面哪一个不是多项式？"
    options:
      - "2/x"
      - "x − 2"
      - "5"
      - "3xy²"
    answer: 0
    hint: "多项式中不能除以变量。"
    note: "2/x 是除以变量，所以不是多项式。"
  - kind: calc
    question: "4x³ − x + 2 的次数是多少？"
    options:
      - "3"
      - "4"
      - "1"
      - "2"
    answer: 0
    hint: "看变量最大的指数。"
    note: "变量 x 的最大指数是 3，所以次数是 3。"
  - kind: transfer
    question: "把 3x² − 7 + 4x³ + x⁶ 写成标准形式，哪一项排在最前面？"
    options:
      - "x⁶"
      - "4x³"
      - "3x²"
      - "−7"
    answer: 0
    hint: "标准形式按次数从高到低排列。"
    note: "最高次数是 6，所以标准形式是 x⁶ + 4x³ + 3x² − 7。"
checks:
  - label: "x=2 时 4x³ − x + 2"
    value: "4*2**3 - 2 + 2"
    expect: "32"
  - label: "x=2 时 x⁴ − 2x² + x"
    value: "2**4 - 2*2**2 + 2"
    expect: "10"
  - label: "x=1, y=2, z=3 时 xy⁴ − 5x²z"
    value: "1*2**4 - 5*1**2*3"
    expect: "1"
  - label: "x=2 时 3x² − 7 + 4x³ + x⁶"
    value: "3*2**2 - 7 + 4*2**3 + 2**6"
    expect: "101"
  - label: "x=2 时 x⁶ + 4x³ + 3x² − 7"
    value: "2**6 + 4*2**3 + 3*2**2 - 7"
    expect: "101"
  - label: "x=3 时 3x"
    value: "3*3"
    expect: "9"
  - label: "x=4 时 x − 2"
    value: "4 - 2"
    expect: "2"
  - label: "y=1, x=9 时 −6y² − (7/9)x"
    value: "-6*1**2 - (7/9)*9"
    expect: "-13"
  - label: "x=2 时 (x+3)(x+1)"
    value: "(2+3)*(2+1)"
    expect: "15"
  - label: "x=2 时 x²+4x+3"
    value: "2**2 + 4*2 + 3"
    expect: "15"
updated: "2026-12-16"
---

<div class="mc-orig-video">
<iframe src="https://www.youtube.com/embed/T1kTg88zWmg" title="多项式" loading="lazy" allowfullscreen></iframe>
</div>

<p class="mc-orig-larger">多项式长这样：</p>
<div class="mc-orig-beach">

	<table class="mc-orig-center" style="border-spacing: 5px; margin:auto;">
		<tr style="text-align:center;">
			<td><img src="/images/algebra/polynomial-example.svg" alt="多项式的例子" height="97" width="197"></td>
		</tr>
		<tr style="text-align:center;">
			<td>多项式的例子<br>
这个式子有 3 项</td>
		</tr>
	</table>
</div>

<div class="mc-orig-words">
<p><b>多项式</b>（Polynomial）来自 <i>poly-</i>（意思是「多」）和 <i>-nomial</i>（在这里意思是「项」）……所以它说的是「很多项」。</p>
</div>
<p>只有一个变量的多项式，画出来是漂亮又平滑的曲线：</p>
<p><img src="/images/algebra/sage-walks-poly.svg" alt="沿着多项式曲线走路的代数女孩" height="226" width="635"></p>
<p class="mc-orig-larger" style="margin-top:-40px;">多项式可以包含：</p>
<ul class="mc-orig-larger">
	<li><b><a href="https://www.mathsisfun.com/algebra/definitions.html" target="_blank" rel="noopener">常数</a></b>（像 <b>3</b>、<b>−20</b> 或 <b>½</b>）</li>
	<li><b><a href="https://www.mathsisfun.com/algebra/definitions.html" target="_blank" rel="noopener">变量</a></b>（像 <i><b>x</b></i> 和 <i><b>y</b></i>）</li>
	<li><b><a href="https://www.mathsisfun.com/exponent.html" target="_blank" rel="noopener">指数</a></b>（像 y<sup>2</sup> 里的 2），但只允许 <b>0、1、2、3、……</b> 这样的非负整数</li>
</ul>
<p class="mc-orig-large">这些可以用<b>加、减、乘、除</b>组合起来……</p>
<p class="mc-orig-center"><span class="mc-orig-larger">……但<b>不能</b>除以变量</span>（所以像 <b>2/x</b> 这样的就绝对不行）</p>
<p>所以：</p>
<div class="mc-orig-def">
<p class="mc-orig-center">多项式可以有常数、变量和指数，<br>
但绝不能除以变量。</p>
</div>

<p>另外，它可以只有一项，也可以有多项，但不能有<a href="https://www.mathsisfun.com/numbers/infinity.html" target="_blank" rel="noopener">无穷</a>多项。</p>

<h2>是多项式还是不是？</h2>

<p class="mc-orig-center"><img src="/images/algebra/polynomial.svg" alt="多项式" height="192" width="463"></p>
<p>这些<b>是</b>多项式：</p>
<ul class="mc-orig-list-large">
	<li><b>3x</b></li>
	<li><b>x − 2</b></li>
	<li><b>−6y<sup>2</sup> − (<span class="mc-orig-f"><u>7</u><em>9</em></span>)x</b></li>
	<li><b>3xyz + 3xy<sup>2</sup>z − 0.1xz − 200y + 0.5</b></li>
	<li><b>512v<sup>5</sup></b> + <b>99w<sup>5</sup></b></li>
	<li><b>5</b></li>
</ul>
<p>（没错，「5」也是多项式——<b>允许只有一项</b>，而且它甚至可以只是一个常数！）</p>
<div class="mc-orig-gap"></div>

<p>这些<b>不是</b>多项式：</p>
<ul>
	<li><b>3xy<sup>-2</sup></b> 不是，因为指数是「−2」（指数只能是 0、1、2、……）</li>
	<li><b>2/(x+2)</b> 不是，因为不允许除以变量</li>
	<li><b>1/x</b> 也不是</li>
	<li><b>√x</b> 不是，因为指数是「½」（见<a href="https://www.mathsisfun.com/algebra/exponent-fractional.html" target="_blank" rel="noopener">分数指数</a>）</li>
</ul>
<div class="mc-orig-gap"></div>

<p><b>但</b>这些<b>是</b>可以的：</p>
<ul class="mc-orig-list-large">
	<li><b>x/2</b> <b>可以</b>，因为我们可以除以一个常数</li>
	<li>还有 <b>3x/8</b>，理由相同</li>
	<li><b>√2</b> 可以，因为它是一个常数（= 1.4142…… 一直下去）</li>
</ul>

<h2>单项式、二项式、三项式</h2>

<p>只有 1 项、2 项或 3 项的多项式有专门的名称：</p>
<p class="mc-orig-center"><img src="/images/algebra/polynomials.svg" alt="单项式、二项式、三项式" height="59" width="529"></p>
<p class="mc-orig-center"><i><b>怎么记住这些名字？想想「循环」！<br>
<br></b></i> <img src="/images/algebra/mono-bi-tri.svg" alt="独轮车、自行车、三轮车" height="121" width="388"></p>
<p class="mc-orig-center"><i>还有 quadrinomial（4 项）和 quintinomial（5 项），<br>
但这些名字不太常用。</i></p>

<h2>变量</h2>

<p>多项式也可以完全没有变量。</p>

<div class="mc-orig-example">
	<p>例子：<span class="mc-orig-large">21</span> 是一个多项式。它只有一项，而且是一个常数。</p>
</div>
<p>也可以有一个变量。</p>

<div class="mc-orig-example">
	<p>例子：<span class="mc-orig-large">x<sup>4 </sup>− 2x<sup>2 </sup>+ x</span> 有三项，但只有一个变量（x）。</p>
</div>
<p>也可以有两个或更多变量。</p>

<div class="mc-orig-example">
	<p>例子：<span class="mc-orig-large">xy<sup>4 </sup>− 5x<sup>2</sup>z</span> 有两项，三个变量（x、y 和 z）。</p>
</div>

<h2>多项式有什么特别之处？</h2>

<p>因为定义很严格，多项式<b>很容易处理</b>。</p>
<p>比如我们知道：</p>
<ul>
	<li>把<a href="https://www.mathsisfun.com/algebra/polynomials-adding-subtracting.html" target="_blank" rel="noopener">多项式相加</a>，得到的是多项式</li>
	<li>把<a href="https://www.mathsisfun.com/algebra/polynomials-multiplying.html" target="_blank" rel="noopener">多项式相乘</a>，得到的是多项式</li>
</ul>
<p>所以我们可以做很多次加法和乘法，结果仍然是多项式。</p>
<p>而且，只有一个变量的多项式很容易画图，因为它们的线条平滑又连续。</p>

<div class="mc-orig-example">
<h3>例子：<span class="mc-orig-large">x<sup>4</sup>−2x<sup>2</sup>+x</span></h3>

<div>
	<table style="border: 0; margin:auto;">
		<tr>
			<td><img src="/images/algebra/polynomial-turning-points1.gif" alt="x 的 4 次方减 2x 的平方加 x 的图像" height="212" width="216"></td>
			<td>
	<p>看这条曲线多漂亮、<br>
多平滑？</p></td>
		</tr>
	</table>
</div>

</div>

<p>我们也可以<a href="https://www.mathsisfun.com/algebra/polynomials-dividing.html" target="_blank" rel="noopener">做多项式除法</a>（但结果可能不再是多项式）。</p>

<h2>次数</h2>

<p>只有一个变量的多项式的<b>次数</b>，就是这个变量的<b>最大指数</b>。</p>

<div class="mc-orig-example">
<h3>例子：</h3>

<div class="mc-orig-two">
<div class="mc-orig-lt">4x<sup>3</sup> − x + 2</div>
<div class="mc-orig-rt">次数是 <b>3</b>（<span class="mc-orig-times"><i>x</i></span> 的最大指数）</div>
</div>

</div>

<p>每一项都有次数！</p>
<p>我们<b>可以</b>（但通常不会）像上面那样把每一项的次数都写出来，就像这样：</p>
<div class="mc-orig-center mc-orig-larger">4x<sup>3</sup> − x<sup>1</sup> + 2x<sup>0</sup></div>

<p>因为</p>
<ul>
	<li>x<sup>1</sup> 就是 x</li>
	<li>x<sup>0</sup> 就是 1，所以 2x<sup>0</sup> 就是 2 × 1 = 2</li>
</ul>
<p>想了解更多，看<a href="https://www.mathsisfun.com/algebra/degree-expression.html" target="_blank" rel="noopener">次数（式子）</a>。</p>

<h2>标准形式</h2>

<p>写多项式的<a href="https://www.mathsisfun.com/algebra/standard-form.html" target="_blank" rel="noopener">标准形式</a>，就是把次数最高的项放在最前面。</p>

<div class="mc-orig-example">
<h3>例子：把 3<b>x<sup>2</sup></b> − 7 + 4<b>x<sup>3</sup></b> + <b>x<sup>6</sup></b> 写成标准形式</h3>

<p>最高次数是 6，所以它排第一；接着是 3、2，最后是常数项：</p>
<p class="mc-orig-center mc-orig-large"><b>x<sup>6</sup></b> + 4<b>x<sup>3</sup></b> + 3<b>x<sup>2</sup></b> − 7</p>
</div>

<p>多项式写成标准形式后，第一项叫做<b>首项</b>，它数字的部分叫做<b>首项系数</b>。</p>

<div class="mc-orig-example">
	<p>在我们这个例子里，首项是 <b>x<sup>6</sup></b>，它的首项系数是 <b>1</b>（因为 <b>x<sup>6</sup></b> 其实意思是 <b>1x<sup>6</sup></b>）。</p>
</div>

<p>你<b>不必</b>使用标准形式，但它很有帮助。</p>
<div class="mc-orig-float-rt"><img src="/images/sage/sage-lying.png" alt="开心的 Sage" height="244" width="200"></div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=342&amp;site=1&amp;qs=342_343_1095_1096_3182_3183_3184_3185_1097_4002" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=343&amp;site=1&amp;qs=342_343_1095_1096_3182_3183_3184_3185_1097_4002" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1095&amp;site=1&amp;qs=342_343_1095_1096_3182_3183_3184_3185_1097_4002" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1096&amp;site=1&amp;qs=342_343_1095_1096_3182_3183_3184_3185_1097_4002" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3182&amp;site=1&amp;qs=342_343_1095_1096_3182_3183_3184_3185_1097_4002" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3183&amp;site=1&amp;qs=342_343_1095_1096_3182_3183_3184_3185_1097_4002" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3184&amp;site=1&amp;qs=342_343_1095_1096_3182_3183_3184_3185_1097_4002" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3185&amp;site=1&amp;qs=342_343_1095_1096_3182_3183_3184_3185_1097_4002" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1097&amp;site=1&amp;qs=342_343_1095_1096_3182_3183_3184_3185_1097_4002" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=4002&amp;site=1&amp;qs=342_343_1095_1096_3182_3183_3184_3185_1097_4002" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/polynomials-adding-subtracting.html" target="_blank" rel="noopener">多项式相加</a></li>
<li><a href="https://www.mathsisfun.com/algebra/introduction.html" target="_blank" rel="noopener">代数入门</a></li>
<li><a href="https://www.mathsisfun.com/algebra/polynomials-multiplying.html" target="_blank" rel="noopener">多项式相乘</a></li>
<li><a href="https://www.mathsisfun.com/algebra/definitions.html" target="_blank" rel="noopener">代数基本定义</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 5 项先打开数学乐原文；其中「代数入门」本站已有对应主题页（用字母表示数），可从课程目录进入。</p>
</div>
