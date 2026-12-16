---
id: linear-equations
title: 一元一次方程
faithful: true
seo_title: "一元一次方程是什么？线性方程的斜截式、点斜式与一般式图文讲解"
section: algebra
chapter: equations
category: 代数
level: 初中
summary: "线性方程就是一条直线的方程；它有很多种写法，但变量都只出现一次。"
interaction: linear-equation
interaction_note: "拖动滑块试不同的 x，看等式 2x + 3 = 11 的两边什么时候相等。"
examples:
  - question: "y = 2x + 1 的斜率和截距分别是多少？"
    answer: "斜率 m = 2，截距 b = 1"
    note: "在 y = mx + b 里对照：x 前面的 2 是斜率，最后的 1 是 y 截距。"
  - question: "y − 3 = (¼)(x − 2) 是哪种形式？y₁、m、x₁ 各是多少？"
    answer: "点斜式；y₁ = 3，m = ¼，x₁ = 2"
    note: "对照 y − y₁ = m(x − x₁) 就能读出来。"
  - question: "3x + 2y − 4 = 0 是一般式，A、B、C 各是多少？"
    answer: "A = 3，B = 2，C = −4"
    note: "对照 Ax + By + C = 0 逐项读出。"
  - question: "y² − 2 = 0 是线性方程吗？"
    answer: "不是"
    note: "y 出现了 2 次方，线性方程里变量的次数只能是 1。"
  - question: "y = 2x − 3 和 f(x) = 2x − 3 一样吗？"
    answer: "一样"
    note: "写成 f(x) 只是把 y 换成函数记法，表示的是同一个关系。"
exercises:
  - kind: concept
    question: "下面哪个是线性方程？"
    options:
      - "y = 2x + 1"
      - "y² − 2 = 0"
      - "3√x − y = 6"
      - "xy = 1"
    answer: 0
    hint: "线性方程里变量只能是一次方，也不能相乘。"
    note: "y = 2x + 1 里变量都是一次方，没有相乘，也没有在分母里。"
  - kind: calc
    question: "方程 y = 2x + 1 中，当 x = 2 时 y 等于多少？"
    options:
      - "5"
      - "3"
      - "1"
      - "−1"
    answer: 0
    hint: "把 x = 2 代进 2x + 1。"
    note: "y = 2 × 2 + 1 = 5。"
  - kind: transfer
    question: "租自行车起步 1 元、每小时 2 元，骑 x 小时的总花费 y 可以写成哪个方程？"
    options:
      - "y = 2x + 1"
      - "y = x + 2"
      - "y = 2x − 1"
      - "y = x² + 1"
    answer: 0
    hint: "起步价是固定的 1 元，每小时再加 2 元。"
    note: "总花费 = 每小时 2 元 × x 小时 + 起步 1 元，即 y = 2x + 1。"
checks:
  - label: "x = -1 时 y = 2x + 1"
    value: "2 * -1 + 1"
    expect: "-1"
  - label: "x = 0 时 y = 2x + 1"
    value: "2 * 0 + 1"
    expect: "1"
  - label: "x = 1 时 y = 2x + 1"
    value: "2 * 1 + 1"
    expect: "3"
  - label: "x = 2 时 y = 2x + 1"
    value: "2 * 2 + 1"
    expect: "5"
  - label: "解 5x = 6"
    solve: "5*x = 6"
    for: x
    expect: "1.2"
  - label: "解 3x − 6 = 0"
    solve: "3*x - 6 = 0"
    for: x
    expect: "2"
  - label: "y = 2 时 5x = 6 + 3y 中的 x"
    value: "(6 + 3 * 2) / 5"
    expect: "2.4"
updated: "2026-12-16"
---

<p class="mc-orig-center mc-orig-larger">一个<b>线性方程</b>是一个描述直线（<b>line</b>）的<a href="https://www.mathsisfun.com/algebra/definitions.html" target="_blank" rel="noopener">方程</a></p>

<div class="mc-orig-example">
<h3>这些都是线性方程：</h3>

<table style="border: 0; margin: auto;">
	<tr>
		<td><img src="/images/style/yes.svg" alt="是" height="30" width="30"></td>
		<td>&nbsp;</td>
		<td>y = 2x + 1</td>
	</tr>
	<tr>
		<td><img src="/images/style/yes.svg" alt="是" height="30" width="30"></td>
		<td>&nbsp;</td>
		<td>5x = 6 + 3y</td>
	</tr>
	<tr>
		<td><img src="/images/style/yes.svg" alt="是" height="30" width="30"></td>
		<td>&nbsp;</td>
		<td>y/2 = 3 − x</td>
	</tr>
</table>
</div>

<div class="mc-orig-glow">
<p>想象租一辆自行车：<b>起步价 1 元</b>，然后每骑 <b>1 小时要 2 元</b>。</p>
<p>如果我们骑了 <b>x</b> 小时，总花费 <b>y</b> 是：</p>
<p class="mc-orig-center mc-orig-larger"><b>y = 2x + 1</b></p>
<p>这是一种线性关系，而且我们可以把它画成图！</p>
</div>

<p>就像这样：</p>

<div class="mc-orig-example">
<h3>例子：<b>y = 2x + 1</b> 是一个线性方程：</h3>

<p class="mc-orig-center"><img src="/images/algebra/graph-line.svg" alt="直线 y = 2x + 1 的图像，它在 y 轴的 1 处穿过 y 轴" style="background-color: white;" height="247" width="216"></p>
<p class="mc-orig-center"><b>y = 2x+1</b> 的图像是一条直线</p>
<ul class="mc-orig-list">
	<li>x 增大时，y 以<b>两倍的速度</b>增大，所以我们需要 <span class="mc-orig-large">2x</span></li>
	<li>当 x 是 0 时，y 已经是 1 了。所以还需要 <span class="mc-orig-large">+1</span></li>
	<li>因此：<span class="mc-orig-large">y = 2x + 1</span></li>
</ul>
<p>下面是一些示例值：</p>
<div class="mc-orig-beach">
<table style="border: 0; margin: auto;">
	<tr style="text-align: center;">
		<th scope="col" style="width: 50px;">x</th>
		<th scope="col" style="width: 200px;">y = 2x + 1</th>
	</tr>
	<tr style="text-align: center;">
		<td style="width: 50px;"><b>-1</b></td>
		<td style="width: 200px;">y = 2 × (-1) + 1 = <b>-1</b></td>
	</tr>
	<tr style="text-align: center;">
		<td style="width: 50px;"><b>0</b></td>
		<td style="width: 200px;">y = 2 × 0 + 1 = <b>1</b></td>
	</tr>
	<tr style="text-align: center;">
		<td style="width: 50px;"><b>1</b></td>
		<td style="width: 200px;">y = 2 × 1 + 1 = <b>3</b></td>
	</tr>
	<tr style="text-align: center;">
		<td style="width: 50px;"><b>2</b></td>
		<td style="width: 200px;">y = 2 × 2 + 1 = <b>5</b></td>
	</tr>
</table>
</div>

<p>自己核对一下，这些点是不是都在上面那条直线上！</p>
</div>

<h2>不同的形式</h2>

<p>线性方程的写法有很多种，但关键的想法是：</p>
<ul class="mc-orig-list">
	<li>变量都只有<b>一次方</b>（x、y 等等），</li>
	<li>变量<b>不相乘</b>（没有 xy），</li>
	<li>分母里没有变量（没有 <b><span class="mc-orig-f"><u>1</u><em>x</em></span></b> 等等）</li>
</ul>

<div class="mc-orig-example">
<h3>例子：这些都是线性方程：</h3>

<table style="border: 0; margin: auto;">
	<tr>
		<td><img src="/images/style/yes.svg" alt="是" height="30" width="30"></td>
		<td>&nbsp;</td>
		<td><span class="mc-orig-larger">y = 3x − 6</span></td>
	</tr>
	<tr>
		<td><img src="/images/style/yes.svg" alt="是" height="30" width="30"></td>
		<td>&nbsp;</td>
		<td><span class="mc-orig-larger">y − 2 = 3(x + 1)</span></td>
	</tr>
	<tr>
		<td><img src="/images/style/yes.svg" alt="是" height="30" width="30"></td>
		<td>&nbsp;</td>
		<td><span class="mc-orig-larger">y + 2x − 2 = 0</span></td>
	</tr>
	<tr>
		<td><img src="/images/style/yes.svg" alt="是" height="30" width="30"></td>
		<td>&nbsp;</td>
		<td><span class="mc-orig-larger">5x = 6</span></td>
	</tr>
	<tr>
		<td><img src="/images/style/yes.svg" alt="是" height="30" width="30"></td>
		<td>&nbsp;</td>
		<td><span class="mc-orig-larger">y/2 = 3</span></td>
	</tr>
</table>
</div>

<div class="mc-orig-tip">
<p>像 <b>x = 3</b>（一条竖直线）或 <b>y = 4</b>（一条水平线）这样的方程也是线性方程！它们在图上画出来的仍然是完全笔直的直线。</p>
</div>

<p><b>但是</b>线性方程里的变量（比如「x」或「y」）<b>不能</b>有：</p>
<ul class="mc-orig-list">
	<li><a href="https://www.mathsisfun.com/exponent.html" target="_blank" rel="noopener">指数</a>（比如 x<sup>2</sup> 里的 2）</li>
	<li><a href="https://www.mathsisfun.com/square-root.html" target="_blank" rel="noopener">平方根</a>、<a href="https://www.mathsisfun.com/numbers/cube-root.html" target="_blank" rel="noopener">立方根</a>，等等</li>
</ul>

<div class="mc-orig-example">
<h3>例子：这些<b>不是</b>线性方程：</h3>

<table style="border: 0; margin: auto;">
	<tr>
		<td><img src="/images/style/no.svg" alt="不是" height="30" width="30"></td>
		<td>&nbsp;</td>
		<td><span class="mc-orig-larger">y<sup>2</sup> − 2 = 0</span></td>
	</tr>
	<tr>
		<td><img src="/images/style/no.svg" alt="不是" height="30" width="30"></td>
		<td>&nbsp;</td>
		<td class="mc-orig-larger">3√x − y = 6</td>
	</tr>
	<tr>
		<td><img src="/images/style/no.svg" alt="不是" height="30" width="30"></td>
		<td>&nbsp;</td>
		<td class="mc-orig-larger">x<sup>3</sup>/2 = 16</td>
	</tr>
	<tr>
		<td><img src="/images/style/no.svg" alt="不是" height="30" width="30"></td>
		<td></td>
		<td class="mc-orig-larger">xy = 1</td>
	</tr>
</table>
</div>

<h2>斜截式</h2>

<p>最常见的形式是直线的<a href="https://www.mathsisfun.com/equation_of_line.html" target="_blank" rel="noopener">斜截式方程</a>：</p>
<p class="mc-orig-float-lt"><img src="/images/algebra/y-mxpb-graph.svg" alt="直线图像：斜率 m 表示上升量比水平量，b 是 y 截距" height="241" width="183"></p>

<table class="mc-orig-larger mc-orig-center">
	<tr>
		<td colspan="2" style="text-align: center;"><img src="/images/algebra/y-mxpb.svg" alt="方程 y = mx + b，标注了 m 是斜率、b 是 y 截距" height="74" width="247"></td>
	</tr>
	<tr>
		<td style="text-align: center;"><a href="https://www.mathsisfun.com/geometry/slope.html" target="_blank" rel="noopener" class="mc-orig-larger">斜率</a>（或<a href="https://www.mathsisfun.com/gradient.html" target="_blank" rel="noopener" class="mc-orig-larger">梯度</a>）</td>
		<td style="text-align: center;"><a href="https://www.mathsisfun.com/y_intercept.html" target="_blank" rel="noopener" class="mc-orig-larger">y 截距</a></td>
	</tr>
</table>
<div style="clear: both"></div>

<div class="mc-orig-example">
<h3>例子：y = 2x + 1</h3>

<ul class="mc-orig-list">
	<li>斜率：<b>m = 2</b></li>
	<li>截距：<b>b = 1</b></li>
</ul>
</div>

<table class="mc-orig-center">
	<tr>
		<td><a href="https://www.mathsisfun.com/data/straight_line_graph.html" target="_blank" rel="noopener"><img src="/images/data/equn-line-anim.gif" alt="动画" height="88" width="150"></a></td>
		<td>&nbsp;</td>
		<td>

<h3>玩一玩！</h3>

<p>你可以在<a href="https://www.mathsisfun.com/data/straight_line_graph.html" target="_blank" rel="noopener">探索直线图像</a>里看看 <b>m</b> 和 <b>b</b> 取不同值时的效果</p></td>
	</tr>
</table>

<h2>点斜式</h2>

<p>另一种常见的形式是直线的<a href="https://www.mathsisfun.com/algebra/line-equation-point-slope.html" target="_blank" rel="noopener">点斜式</a>：</p>
<p class="mc-orig-center"><span class="mc-orig-largest">y − y<sub>1</sub> = m(x − x<sub>1</sub>)</span><br>
<br>
<img src="/images/data/graph-point-slope-a.svg" alt="经过给定点 (x1, y1) 且斜率为 m 的直线图像" height="188" width="212"></p>

<div class="mc-orig-example">
<h3>例子：y − 3 = (¼)(x − 2)</h3>

<p>它形如 <b>y − y<sub>1</sub> = m(x − x<sub>1</sub>)</b>，其中：</p>
<ul class="mc-orig-list">
	<li>y<sub>1</sub> = 3</li>
	<li>m = ¼</li>
	<li>x<sub>1</sub> = 2</li>
</ul>
</div>

<h2>一般式</h2>

<p>还有直线方程的<a href="https://www.mathsisfun.com/algebra/line-equation-general-form.html" target="_blank" rel="noopener">一般式</a>：</p>

<table style="border: 0; margin: auto;">
	<tr>
		<td>
<p class="mc-orig-largest mc-orig-center">Ax + By + C = 0</p></td>
	</tr>
	<tr>
		<td>（A 和 B 不能同时为 0）</td>
	</tr>
</table>

<div class="mc-orig-example">
<h3>例子：3x + 2y − 4 = 0</h3>

<p>它形如 <b>Ax + By + C = 0</b>，其中：</p>
<ul class="mc-orig-list">
	<li>A = 3</li>
	<li>B = 2</li>
	<li>C = −4</li>
</ul>
</div>

<p>另外还有一些不太常见的形式。</p>

<h2>写成函数</h2>

<p>有时候，线性方程会写成<a href="https://www.mathsisfun.com/sets/function.html" target="_blank" rel="noopener">函数</a>的形式，用 <span class="mc-orig-large">f(x)</span> 代替 <span class="mc-orig-large">y</span>：</p>
<div class="simple">

<table class="mc-orig-simple-table">
	<tr>
		<td class="mc-orig-larger mc-orig-center"><span class="mc-orig-large">y = 2x − 3</span></td>
	</tr>
	<tr>
		<td class="mc-orig-larger mc-orig-center"><span class="mc-orig-large">f(x) = 2x − 3</span></td>
	</tr>
	<tr>
		<td class="mc-orig-larger mc-orig-center">这两个是一样的！</td>
	</tr>
</table>
</div>

<p>而且函数也不总是用 f(x) 来写：</p>
<div class="simple">

<table class="mc-orig-simple-table">
	<tr>
		<td class="mc-orig-larger mc-orig-center"><span class="mc-orig-large">y = 2x − 3</span></td>
	</tr>
	<tr>
		<td class="mc-orig-larger mc-orig-center"><span class="mc-orig-large">w(u) = 2u − 3</span></td>
	</tr>
	<tr>
		<td class="mc-orig-larger mc-orig-center"><span class="mc-orig-large">h(z) = 2z − 3</span></td>
	</tr>
	<tr>
		<td class="mc-orig-larger mc-orig-center">这些也都是一样的！</td>
	</tr>
</table>
</div>

<h2>恒等函数</h2>

<p>有一种特殊的线性函数叫作「恒等函数」：</p>
<p class="mc-orig-center mc-orig-larger">f(x) = x</p>
<p>这是它的图像：</p>
<p class="mc-orig-center"><img src="/images/algebra/graph-line-x.gif" alt="恒等函数 f(x) = x 的图像，是一条成 45 度角的对角直线" height="222" width="220"><span class="mc-orig-large"><br>
它形成 45° 角（它的斜率是 1）</span></p>
<p>它叫「恒等」，是因为出来的值和进去的值完全<b>相同</b>：</p>
<div class="simple">

<table class="mc-orig-simple-table">
	<tr>
		<th scope="col" class="mc-orig-center">输入</th>
		<th scope="col" class="mc-orig-center">输出</th>
	</tr>
	<tr>
		<td class="mc-orig-center">0</td>
		<td class="mc-orig-center">0</td>
	</tr>
	<tr>
		<td class="mc-orig-center">5</td>
		<td class="mc-orig-center">5</td>
	</tr>
	<tr>
		<td class="mc-orig-center">−2</td>
		<td class="mc-orig-center">−2</td>
	</tr>
	<tr>
		<td class="mc-orig-center">……以此类推</td>
		<td class="mc-orig-center">……以此类推</td>
	</tr>
</table>
</div>

<h2>常数函数</h2>

<p>另一种特殊的线性函数是常数函数……它是一条水平线：</p>
<p class="mc-orig-center"><img src="/images/algebra/function-constant.gif" alt="常数函数 f(x) = C 的图像，是一条水平的直线" height="196" width="218"></p>
<p class="mc-orig-center mc-orig-larger">f(x) = C</p>
<p>不管「x」取什么值，f(x) 始终等于某个固定的常数值。</p>

<h2>运用线性方程</h2>

<p>你可能想读读用直线能做些什么：</p>
<div class="mc-orig-bigul">
<ul class="mc-orig-list">
	<li><a href="https://www.mathsisfun.com/algebra/line-midpoint.html" target="_blank" rel="noopener">求线段的中点</a></li>
	<li><a href="https://www.mathsisfun.com/algebra/line-parallel-perpendicular.html" target="_blank" rel="noopener">找平行线和垂直线</a></li>
	<li><a href="https://www.mathsisfun.com/algebra/line-equation-2points.html" target="_blank" rel="noopener">由两点求直线的方程</a></li>
</ul>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=519&amp;site=1&amp;qs=519_2074_1158_2075_520_1159_2455_2456_2457_2458" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2074&amp;site=1&amp;qs=519_2074_1158_2075_520_1159_2455_2456_2457_2458" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1158&amp;site=1&amp;qs=519_2074_1158_2075_520_1159_2455_2456_2457_2458" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2075&amp;site=1&amp;qs=519_2074_1158_2075_520_1159_2455_2456_2457_2458" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=520&amp;site=1&amp;qs=519_2074_1158_2075_520_1159_2455_2456_2457_2458" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1159&amp;site=1&amp;qs=519_2074_1158_2075_520_1159_2455_2456_2457_2458" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2455&amp;site=1&amp;qs=519_2074_1158_2075_520_1159_2455_2456_2457_2458" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2456&amp;site=1&amp;qs=519_2074_1158_2075_520_1159_2455_2456_2457_2458" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2457&amp;site=1&amp;qs=519_2074_1158_2075_520_1159_2455_2456_2457_2458" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2458&amp;site=1&amp;qs=519_2074_1158_2075_520_1159_2455_2456_2457_2458" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/gradient.html" target="_blank" rel="noopener">直线的坡度（斜率）</a></li>
<li><a href="https://www.mathsisfun.com/y_intercept.html" target="_blank" rel="noopener">直线的 y 截距</a></li>
<li><a href="https://www.mathsisfun.com/algebra/distance-2-points.html" target="_blank" rel="noopener">两点间的距离</a></li>
<li><a href="https://www.mathsisfun.com/algebra/finding-intercepts-equation.html" target="_blank" rel="noopener">从方程求截距</a></li>
<li><a href="https://www.mathsisfun.com/data/graphs-index.html" target="_blank" rel="noopener">图像目录</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 6 项先打开数学乐原文。</p>
</div>
