---
id: systems-of-equations
title: 二元一次方程组
faithful: true
seo_title: "二元一次方程组怎么解？代入法与消元法图文讲解"
section: algebra
chapter: equations
category: 代数
level: 初中
summary: "线性方程组就是两个或多个线性方程一起工作；解方程组就是找出让所有方程同时成立的那组值。"
interaction: linear-equation
interaction_note: "原页用交互图找出两条直线的交点；本站先借方程平衡滑块感受等式两边。"
examples:
  - question: "方程组 2x + y = 5、−x + y = 2 的解是多少？"
    answer: "x = 1，y = 3"
    note: "代入检验：2×1 + 3 = 5，−1 + 3 = 2，两个方程都成立。"
  - question: "你每分钟跑 0.2 km，马每分钟跑 0.5 km 但要花 6 分钟备鞍。马什么时候追上你？"
    answer: "10 分钟时，在 2 km 处"
    note: "d = 0.2t 与 d = 0.5(t−6) 两条直线交于 t=10、d=2。"
  - question: "方程组 x + y = 6、−3x + y = 2 的解是多少？"
    answer: "x = 1，y = 5"
    note: "两式相减得 4x = 4，x = 1，代回得 y = 5。"
  - question: "方程组 3x + 2y = 19、x + y = 8 的解是多少？"
    answer: "x = 3，y = 5"
    note: "由 y = 8 − x 代入得 3x + 2(8 − x) = 19，解得 x = 3，y = 5。"
  - question: "方程组 2x − y = 4、6x − 3y = 3 有几组解？"
    answer: "无解"
    note: "消元后得到 0 − 0 = 9，不成立；两条直线平行，没有交点。"
exercises:
  - kind: concept
    question: "方程组的「解」是什么意思？"
    options:
      - "让所有方程同时成立的那组变量值"
      - "只让第一个方程成立的值"
      - "任意一组数"
      - "每个方程的常数项"
    answer: 0
    hint: "方程组的解必须同时满足组里的每个方程。"
    note: "方程组的解是要让组里所有方程同时成立的那组未知数的值。"
  - kind: calc
    question: "解方程组 x + y = 6、−3x + y = 2，x 和 y 分别是多少？"
    options:
      - "x = 1，y = 5"
      - "x = 5，y = 1"
      - "x = 2，y = 4"
      - "x = 1，y = 4"
    answer: 0
    hint: "用第一个方程减去第二个方程，先消去 y。"
    note: "(x + y) − (−3x + y) = 6 − 2，得 4x = 4，x = 1，代回得 y = 5。"
  - kind: transfer
    question: "用消元法解 2x − y = 4 与 6x − 3y = 12 时得到 0 − 0 = 0，这说明什么？"
    options:
      - "两个方程其实是同一个方程，有无穷多解"
      - "方程组无解"
      - "方程组只有一个解"
      - "两个方程互相矛盾"
    answer: 0
    hint: "把第一个方程乘以 3，就得到第二个方程。"
    note: "两个方程表示同一条直线，所以有无穷多组解。"
checks:
  - label: "赛马方程：解 0.2t = 0.5(t − 6)"
    solve: "0.2*t = 0.5*(t - 6)"
    for: t
    expect: "10"
  - label: "赛马距离：0.2 × 10"
    value: "0.2 * 10"
    expect: "2"
  - label: "例：x = 1 时 x + y = 6 的左边"
    value: "1 + 5"
    expect: "6"
  - label: "例：x = 1 时 −3x + y = 2 的左边"
    value: "-3 * 1 + 5"
    expect: "2"
  - label: "代入法：解 3x + 2(8 − x) = 19"
    solve: "3*x + 2*(8 - x) = 19"
    for: x
    expect: "3"
  - label: "代入法：x = 3 时 y = 8 − x"
    value: "8 - 3"
    expect: "5"
  - label: "三元代入：解 −3y + (3 − y) = 7"
    solve: "-3*y + (3 - y) = 7"
    for: y
    expect: "-1"
  - label: "三元检验：x=2, y=−1, z=4 代入 2x + y + 3z"
    value: "2 * 2 + (-1) + 3 * 4"
    expect: "15"
  - label: "消元三元：2y + 5×(−2) = −4 中的 y"
    solve: "2*y + 5*(-2) = -4"
    for: y
    expect: "3"
  - label: "消元三元：x + 3 + (−2) = 6 中的 x"
    solve: "x + 3 + (-2) = 6"
    for: x
    expect: "5"
updated: "2026-12-16"
---

<div class="mc-orig-gap"></div>
<p class="mc-orig-center"><img src="/images/algebra/linear-quadratic-a.svg" alt="坐标平面上的直线图像" height="199" width="199"><br>
<a href="https://www.mathsisfun.com/algebra/linear-equations.html" target="_blank" rel="noopener">线性方程</a>是描述一条<b>直线</b>的<b>方程</b>。</p>
<div class="mc-orig-center80">
<p>线性方程不一定总是 <b>y = 3.5 − 0.5x</b> 这种形式，</p>
<p>它也可以像 <b>y = 0.5(7 − x)</b></p>
<p>或者像 <b>y + 0.5x = 3.5</b></p>
<p>或者像 <b>y + 0.5x − 3.5 = 0</b> 等等。</p>
<p>（注意：它们都是同一个线性方程！）</p>
</div>

<div class="mc-orig-gap"></div>
<p><b>方程组</b>（System of Linear Equations）就是当我们有<b>两个或多个线性方程</b>一起工作时。</p>

<div class="mc-orig-example">
<h3>例子：这里有两个线性方程：</h3>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr>
		<td style="width: 40px;"><span class="mc-orig-large">2x</span></td>
		<td style="width: 30px;"><span class="mc-orig-large">+</span></td>
		<td style="width: 40px;"><span class="mc-orig-large">y</span></td>
		<td style="width: 30px;"><span class="mc-orig-large">=</span></td>
		<td style="width: 30px;"><span class="mc-orig-large">5</span></td>
	</tr>
	<tr>
		<td><span class="mc-orig-large">−x</span></td>
		<td><span class="mc-orig-large">+</span></td>
		<td><span class="mc-orig-large">y</span></td>
		<td><span class="mc-orig-large">=</span></td>
		<td><span class="mc-orig-large">2</span></td>
	</tr>
</table>

<p>它们合在一起就是一个线性方程组。</p>
<p>你能自己找出 <b>x</b> 和 <b>y</b> 的值吗？（试一试，玩一玩它们。）</p>
</div>

<p>我们来试着建立并解决一个现实生活中的例子：</p>

<div class="mc-orig-example">
<h3>例子：你与马赛跑</h3>

<p class="mc-orig-float-lt"><img src="/images/algebra/horse.jpg" alt="马" height="133" width="154"></p>
<p>这是一场比赛！</p>
<p>你每分钟能跑 <b>0.2 km</b>。</p>
<p>马每分钟能跑 <b>0.5 km</b>。但给马备鞍要花 6 分钟。</p>
<p class="mc-orig-center"><b>在马追上你之前，你能跑多远？</b></p>
<div class="mc-orig-gap"></div>
<p>我们可以列出<b>两个</b>方程（<b>d</b> = 距离，单位 km；<b>t</b> = 时间，单位分钟）</p>
<ul class="mc-orig-list">
	<li>你每分钟跑 0.2 km，所以 <b>d = 0.2t</b></li>
	<li>马每分钟跑 0.5 km，但我们要从它的时间里减去 6 分钟：<b>d = 0.5(t−6)</b></li>
</ul>
<div class="mc-orig-gap"></div>
<p>于是我们得到一个（<b>线性</b>的）<b>方程组</b>：</p>
<ul class="mc-orig-list">
	<li><b>d = 0.2t</b></li>
	<li><b>d = 0.5(t−6)</b></li>
</ul>
<p>我们可以在图上解它：</p>
<p class="mc-orig-center"><img src="/images/algebra/system-linear-horse.svg" alt="两条直线在 10 分钟、2 千米处相交的折线图" height="170" width="371"></p>
<p>你看到了吗？马在 6 分钟时才出发，但之后跑得更快。</p>
<p>看来 10 分钟后你就被追上了……你只跑出了 2 km。</p>
<p>下次跑快点。</p>
</div>

<p class="mc-orig-larger">现在你知道什么是线性方程组了。</p>
<p>我们继续来了解更多关于它们的知识……</p>

<h2>求解</h2>

<p><b>解线性方程可以有很多种方法！</b></p>
<p>我们来看另一个例子：</p>

<div class="mc-orig-example">
<h3>例子：解这两个方程：</h3>

<ul class="mc-orig-list">
	<li>x + y = 6</li>
	<li>−3x + y = 2</li>
</ul>
<div class="mc-orig-center">这些方程显示在这张图上：</div>

<div class="mc-mif-widget" data-mif-widget="equation-graph"></div>
<p>我们的任务是找出两条直线在哪里相交。</p>
<p>嗯，我们能<b>看到</b>它们在哪里相交，所以它已经用<b>图形的方法</b>解出来了。</p>
<p>但是现在我们用<b>代数</b>来解它！</p>
<div class="mc-orig-gap"></div>
<p>嗯……怎么解呢？<b>方法可以有很多！</b>在这个例子里，两个方程都有「y」，所以我们试着用第一个方程减去整个第二个方程：</p>
<div class="mc-orig-so">x + y <span class="mc-orig-hilite">− (−3x + y)</span> = 6 <span class="mc-orig-hilite">− 2</span></div>
<p>现在来化简：</p>
<div class="mc-orig-so">x + y + 3x − y = 6 − 2</div>
<div class="mc-orig-so">4x = 4</div>
<div class="mc-orig-so">x = 1</div>
<p>现在我们知道了两条直线在 <b>x=1</b> 处相交。</p>
<p>而且我们可以用两个原方程中的任意一个来求出对应的 <b>y</b> 值（因为我们知道在 x=1 时它们的值相同）。我们用第一个方程（你可以自己试试第二个）：</p>
<div class="mc-orig-so">x + y = 6</div>
<div class="mc-orig-so">1 + y = 6</div>
<div class="mc-orig-so">y = 5</div>
<p>所以解是：</p>
<p class="mc-orig-large mc-orig-center">x = 1 且 y = 5</p>
<p>图也证明我们是对的！</p>
</div>

<h3>为什么要用代数？</h3>

<p>只用图明明那么简单，为什么还要用代数？我们后面会多聊聊这个，但基本上：</p>
<p class="mc-orig-center mc-orig-large">超过 2 个变量的方程组，用一个简单的图是解不出来的。</p>

<h2>线性方程</h2>

<p>线性方程里只允许简单的变量。<b>不许有 x<sup>2</sup>、y<sup>3</sup>、√x 等等</b>：</p>
<p class="mc-orig-center"><img src="/images/algebra/system-linear-vs-nonlinear.svg" alt="线性与非线性对比" height="85" width="369"><br>
<span class="mc-orig-larger">线性 vs 非线性</span></p>

<h2>维度</h2>

<div class="simple">

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr>
		<td style="text-align: right; width: 45%;">一个<b>线性方程</b>可以处在 <span class="mc-orig-larger">2 维……</span><br>
（比如 <b>x</b> 和 <b>y</b>）</td>
		<td>&nbsp;</td>
		<td style="text-align: center;"><img src="/images/geometry/line-2d.svg" alt="二维直线" height="112" width="198"></td>
	</tr>
	<tr>
		<td style="text-align: right;"><span class="mc-orig-larger">……或者 3 维……</span><br>
（它会形成一个平面）</td>
		<td>&nbsp;</td>
		<td style="text-align: center;"><img src="/images/geometry/plane-3d.svg" alt="三维平面" height="140" width="200"></td>
	</tr>
	<tr>
		<td style="text-align: right;"><span class="mc-orig-larger">……或者 4 维……</span></td>
		<td style="text-align: center;">&nbsp;</td>
		<td style="text-align: center;">&nbsp;</td>
	</tr>
	<tr>
		<td style="text-align: right;"><span class="mc-orig-larger">……或者更多！</span></td>
		<td style="text-align: center;">&nbsp;</td>
		<td style="text-align: center;">&nbsp;</td>
	</tr>
</table>
</div>

<h2>公共变量</h2>

<p>「一起工作」的方程会共享一个或多个变量：</p>
<div class="mc-orig-def">
<p>一个方程组包含<b>一个或多个变量</b>上的<b>两个或多个方程</b></p>
</div>

<h2>多变量</h2>

<p>所以一个方程组可以有很多个方程和很多个变量。</p>

<div class="mc-orig-example">
<h3>例子：3 个方程、3 个变量</h3>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr>
		<td style="width: 40px;"><span class="mc-orig-large">2x</span></td>
		<td style="width: 30px;"><span class="mc-orig-large">+</span></td>
		<td style="width: 40px;"><span class="mc-orig-large">y</span></td>
		<td style="width: 30px;"><span class="mc-orig-large">−</span></td>
		<td style="width: 40px;"><span class="mc-orig-large">2z</span></td>
		<td style="width: 30px;"><span class="mc-orig-large">=</span></td>
		<td style="width: 30px;"><span class="mc-orig-large">3</span></td>
	</tr>
	<tr>
		<td><span class="mc-orig-large">x</span></td>
		<td><span class="mc-orig-large">−</span></td>
		<td><span class="mc-orig-large">y</span></td>
		<td><span class="mc-orig-large">−</span></td>
		<td><span class="mc-orig-large">z</span></td>
		<td><span class="mc-orig-large">=</span></td>
		<td><span class="mc-orig-large">0</span></td>
	</tr>
	<tr>
		<td><span class="mc-orig-large">x</span></td>
		<td><span class="mc-orig-large">+</span></td>
		<td><span class="mc-orig-large">y</span></td>
		<td><span class="mc-orig-large">+</span></td>
		<td><span class="mc-orig-large">3z</span></td>
		<td><span class="mc-orig-large">=</span></td>
		<td><span class="mc-orig-large">12</span></td>
	</tr>
</table>

</div>

<p>可以有任意组合：</p>
<ul class="mc-orig-list">
	<li>2 个方程、3 个变量，</li>
	<li>6 个方程、4 个变量，</li>
	<li>9,000 个方程、567 个变量，</li>
	<li>等等</li>
</ul>

<h2>解</h2>

<div class="mc-orig-center80">
<p>当方程的个数和变量的个数<b>相同</b>时，<b>很可能</b>有解。不是保证，但很可能。</p>
</div>

<p>事实上只有三种可能的情况：</p>
<ul class="mc-orig-list">
	<li><b>没有</b>解</li>
	<li><b>一个</b>解</li>
	<li><b>无穷多个</b>解</li>
</ul>
<div class="mc-orig-words">
<p>当<b>没有解</b>时，这些方程叫作「<b>不相容</b>」（inconsistent）。</p>
<p>有<b>一个</b>或<b>无穷多个</b>解时，叫作「<b>相容</b>」（consistent）</p>
</div>

<p>下面是<b>2 个方程、2 个变量</b>的示意图：</p>
<p class="mc-orig-center"><img src="/images/algebra/system-linear-types.svg" alt="三个坐标平面分别显示平行线、相交线和重叠的直线" height="245" width="537"></p>

<h2>独立</h2>

<div class="mc-orig-words">
<p>「<b>独立</b>」（Independent）的意思是每个方程都给出新信息。<br>
否则它们就是「<b>相关</b>」（Dependent）。</p>
<p>也叫「线性无关」和「线性相关」<br></p>
</div>

<div class="mc-orig-example">
<h3>例子：</h3>

<ul class="mc-orig-list">
	<li>x + y = 3</li>
	<li>2x + 2y = 6</li>
</ul>
<p>这两个方程是「<b>相关</b>」的，因为它们其实是<b>同一个方程</b>，只是乘了 2。</p>
<p>所以第二个方程<b>没有给出新信息</b>。</p>
</div>

<h2>方程在哪里成立</h2>

<p>诀窍就是找出<b>所有</b>方程<b>同时成立</b>的地方。</p>
<p><b>成立？</b>那是什么意思？</p>

<div class="mc-orig-example">
<h3>例子：你与马赛跑</h3>

<p class="mc-orig-center"><img src="/images/algebra/system-linear-a.svg" alt="你与马赛跑的图像" height="144" width="329"></p>
<p>「你」那条线在它<b>整条线上都成立</b>（别的地方都不成立）。</p>
<p>在那条线上的任何一点，<b>d</b> 都等于 <b>0.2t</b></p>
<ul class="mc-orig-list">
	<li>在 t=5、d=1 时，方程<b>成立</b>（d = 0.2t 吗？是的，因为 <b>1 = 0.2×5</b> 成立）</li>
	<li>在 t=5、d=3 时，方程<b>不</b>成立（d = 0.2t 吗？不，因为 <b>3 = 0.2×5 不成立</b>）</li>
</ul>
<p>同样，「马」那条线也在<b>整条线上成立</b>（别的地方都不成立）。</p>
<p>但只有在它们<b>相交</b>的那一点（t=10、d=2），两个方程才<b>同时成立</b>。</p>
</div>

<div class="mc-orig-words">
<p>所以它们必须<i><b>同时</b></i>成立……</p>
<p>……这就是为什么有些人叫它们「<b>联立线性方程</b>」（Simultaneous Linear Equations）</p>
</div>

<h2>用代数求解</h2>

<p>通常用<a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数</a>来解它们。</p>
<p>下面是用代数解「马」这个例子的过程：</p>

<div class="mc-orig-example">
<h3>例子：你与马赛跑</h3>

<p>方程组是：</p>
<ul class="mc-orig-list">
	<li><span class="mc-orig-larger">d = 0.2t</span></li>
	<li><span class="mc-orig-larger">d = 0.5(t−6)</span></li>
</ul>
<p><b>在这个例子里</b>，把它们彼此相等似乎最简单：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">d = 0.2t = 0.5(t−6)</span></p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-two">
<span class="mc-orig-lt">从：</span><span class="mc-orig-rt"><span class="mc-orig-larger">0.2t = 0.5(t − 6)</span></span>
<span class="mc-orig-lt">展开 <b>0.5(t−6)</b>：</span><span class="mc-orig-rt"><span class="mc-orig-larger">0.2t = 0.5t − 3</span></span>
<span class="mc-orig-lt">两边减去 <b>0.5t</b>：</span><span class="mc-orig-rt"><span class="mc-orig-larger">−0.3t = −3</span></span>
<span class="mc-orig-lt">两边除以 <b>−0.3</b>：</span><span class="mc-orig-rt"><span class="mc-orig-larger">t = −3/−0.3 = <b>10</b> 分钟</span></span>
<p><i>现在我们知道你<b>什么时候</b>会被追上了！</i></p>
<span class="mc-orig-lt">知道 <b>t</b> 后可以算出 <b>d</b>：</span><span class="mc-orig-rt"><span class="mc-orig-larger">d = 0.2t = 0.2×10 = <b>2</b> km</span></span>
</div>

<div class="mc-orig-gap"></div>
<p>所以我们的解是：</p>
<p class="mc-orig-center"><span class="mc-orig-large">t = 10 分钟</span>且<span class="mc-orig-large">d = 2 km</span></p>
</div>

<h2>代数与图像</h2>

<p>图那么简单，为什么还要用代数？因为：</p>
<p class="mc-orig-center mc-orig-larger">超过 2 个变量的方程组，用一个简单的图是解不出来的。</p>
<p>所以代数带着两种常用方法来救场：</p>
<div class="mc-orig-bigul">
<ul class="mc-orig-list">
	<li>代入法求解</li>
	<li>消元法求解</li>
</ul>
</div>

<p>我们会分别介绍它们，各有 2 个变量和 3 个变量的例子。开始吧……</p>

<h2>代入法求解</h2>

<p>步骤如下：</p>
<ul class="mc-orig-list">
	<li>把其中一个方程写成「<b>变量 = ……</b>」的形式</li>
	<li>在其他方程里<b>替换</b>（也就是代入）那个变量</li>
	<li><b>解</b>其他方程</li>
	<li>（必要时重复）</li>
</ul>
<p>下面是 <b>2 个方程、2 个变量</b>的例子：</p>

<div class="mc-orig-example">
<h3>例子：</h3>

<ul class="mc-orig-list">
	<li>3x + 2y = 19</li>
	<li>x + y = 8</li>
</ul>
<p>我们可以从<b>任意一个方程</b>和<b>任意一个变量</b>开始。</p>
<p>我们用第二个方程和变量「y」（它看起来是最简单的方程）。</p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-larger">把其中一个方程写成「变量 = ……」的形式：</p>
<p>我们可以从 x + y = 8 两边减去 x，得到 <b>y = 8 − x</b>。现在我们的方程看起来是这样：</p>
<ul class="mc-orig-list">
	<li>3x + 2y = 19</li>
	<li><b>y = 8 − x</b></li>
</ul>
<div class="mc-orig-gap"></div>
<p class="mc-orig-larger">现在把另一个方程里的「y」换成「8 − x」：</p>
<ul class="mc-orig-list">
	<li>3x + 2<b>(8 − x)</b> = 19</li>
	<li>y = 8 − x</li>
</ul>
<div class="mc-orig-gap"></div>
<p class="mc-orig-larger">用通常的代数方法解：</p>
<p>展开 <b>2(8−x)</b>：</p>
<ul class="mc-orig-list">
	<li>3x + <b>16 − 2x</b> = 19</li>
	<li>y = 8 − x</li>
</ul>
<p>然后 <b>3x−2x = x</b>：</p>
<ul class="mc-orig-list">
	<li><b>x</b> + 16 = 19</li>
	<li>y = 8 − x</li>
</ul>
<p>最后 <b>19−16=3</b></p>
<ul class="mc-orig-list">
	<li><b>x = 3</b></li>
	<li>y = 8 − x</li>
</ul>
<div class="mc-orig-gap"></div>
<p>现在我们知道了 <b>x</b> 是多少，可以把它代入 <b>y = 8 − x</b> 这个方程：</p>
<ul class="mc-orig-list">
	<li>x = 3</li>
	<li>y = 8 <b>− 3</b> = 5</li>
</ul>
<p>所以答案是：</p>
<p class="mc-orig-center"><span class="mc-orig-large">x = 3<br>
y = 5</span></p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-center"><i>注意：因为<b>存在</b>解，所以这些方程是<b>「相容」</b>的</i></p>
<div class="mc-orig-gap"></div>
<p>检验：你何不自己验证一下 <span class="mc-orig-large">x = 3</span> 和 <span class="mc-orig-large">y = 5</span> 是否在两个方程里都成立？</p>
</div>

<div class="mc-orig-gap"></div>

<h2>代入法求解：3 个方程 3 个变量</h2>

<p>好！我们来看一个<b>更长</b>的例子：<b>3 个方程、3 个变量</b>。</p>
<p class="mc-orig-center"><i>这做起来<b>不难</b>……只是要花<b>很长时间</b>！</i></p>

<div class="mc-orig-example">
<h3>例子：</h3>

<ul class="mc-orig-list">
	<li>x + z = 6</li>
	<li>z − 3y = 7</li>
	<li>2x + y + 3z = 15</li>
</ul>
<p>我们应该把变量整整齐齐地排好，否则可能会搞不清自己在做什么：</p>
<div class="mc-orig-gap"></div>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">x</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">+</td>
		<td style="width: 30px;">z</td>
		<td style="width: 30px;">=</td>
		<td style="width: 30px;">6</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>−</td>
		<td>3y</td>
		<td>+</td>
		<td>z</td>
		<td>=</td>
		<td>7</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>2x</td>
		<td>+</td>
		<td>y</td>
		<td>+</td>
		<td>3z</td>
		<td>=</td>
		<td>15</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<div class="mc-orig-gap"></div>
<p>我们可以从任意一个方程、任意一个变量开始。我们用第一个方程和变量「x」。</p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-larger">把其中一个方程写成「变量 = ……」的形式：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;"><b>x</b></td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;"><b>=</b></td>
		<td colspan="2"><b>6 − z</b></td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>−</td>
		<td>3y</td>
		<td>+</td>
		<td>z</td>
		<td>=</td>
		<td style="width: 30px;">7</td>
		<td style="width: 30px;">&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>2x</td>
		<td>+</td>
		<td>y</td>
		<td>+</td>
		<td>3z</td>
		<td>=</td>
		<td>15</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<div class="mc-orig-gap"></div>
<p class="mc-orig-larger">现在把其他方程里的「x」换成「6 − z」：</p>
<p>（幸运的是，只有一个其他方程里含有 x）</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">x</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">=</td>
		<td colspan="2">6 − z</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>−</td>
		<td>3y</td>
		<td>+</td>
		<td>z</td>
		<td>=</td>
		<td style="width: 30px;">7</td>
		<td style="width: 30px;">&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td colspan="2">2<b>(6−z)</b></td>
		<td>+</td>
		<td>y</td>
		<td>+</td>
		<td>3z</td>
		<td>=</td>
		<td>15</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<div class="mc-orig-gap"></div>
<p class="mc-orig-larger">用通常的代数方法解：</p>
<p><b>2(6−z) + y + 3z = 15</b> 化简为 <b>y + z = 3</b>：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">x</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">=</td>
		<td colspan="2">6 − z</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>−</td>
		<td>3y</td>
		<td>+</td>
		<td>z</td>
		<td>=</td>
		<td style="width: 30px;">7</td>
		<td style="width: 30px;">&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>y</td>
		<td>+</td>
		<td>z</td>
		<td>=</td>
		<td>3</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p>很好。我们有了一些进展，但还没到终点。</p>
<div class="mc-orig-gap"></div>
<p>现在<b>重复这个过程</b>，不过只处理最后 2 个方程。</p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-larger">把其中一个方程写成「变量 = ……」的形式：</p>
<p>我们选最后一个方程和变量 z：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">x</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">=</td>
		<td colspan="2">6 − z</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>−</td>
		<td>3y</td>
		<td>+</td>
		<td>z</td>
		<td>=</td>
		<td style="width: 30px;">7</td>
		<td style="width: 30px;">&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td><b>z</b></td>
		<td><b>=</b></td>
		<td colspan="2"><b>3 − y</b></td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<div class="mc-orig-gap"></div>
<p class="mc-orig-larger">现在把另一个方程里的「z」换成「3 − y」：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">x</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 60px;">&nbsp;</td>
		<td style="width: 30px;">=</td>
		<td colspan="2">6 − z</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>−</td>
		<td>3y</td>
		<td>+</td>
		<td><b>3 − y</b></td>
		<td>=</td>
		<td style="width: 30px;">7</td>
		<td style="width: 30px;">&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>z</td>
		<td>=</td>
		<td colspan="2">3 − y</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<div class="mc-orig-gap"></div>
<p class="mc-orig-larger">用通常的代数方法解：</p>
<p><b>−3y + (3−y) = 7</b> 化简为 <b>−4y = 4</b>，也就是 <b>y = −1</b></p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">x</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">=</td>
		<td colspan="2">6 − z</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td><b>y</b></td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td><b>=</b></td>
		<td style="width: 30px;"><b>−1</b></td>
		<td style="width: 30px;">&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>z</td>
		<td>=</td>
		<td colspan="2">3 − y</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p>快完成了！</p>
<div class="mc-orig-gap"></div>
<p>既然知道 <b>y = −1</b>，就能算出 <b>z = 3−y = 4</b>：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">x</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">=</td>
		<td colspan="2">6 − z</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>y</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>=</td>
		<td style="width: 30px;">−1</td>
		<td style="width: 30px;">&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td><b>z</b></td>
		<td><b>=</b></td>
		<td><b>4</b></td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p>又因为知道 <b>z = 4</b>，可以算出 <b>x = 6−z = 2</b>：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;"><b>x</b></td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;"><b>=</b></td>
		<td><b>2</b></td>
		<td>&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>y</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>=</td>
		<td style="width: 30px;">−1</td>
		<td style="width: 30px;">&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>z</td>
		<td>=</td>
		<td>4</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<div class="mc-orig-gap"></div>
<p>所以答案是：</p>
<p class="mc-orig-center"><span class="mc-orig-large">x = 2<br>
y = −1<br>
z = 4</span></p>
<div class="mc-orig-gap"></div>
<p>检验：请你自己验证一下。</p>
</div>

<p>这个方法也可以用在 4 个或更多方程和变量上……只要一遍又一遍地重复同样的步骤，直到解出来。</p>
<div class="mc-orig-center80">
<p>结论：代入法很好用，但确实很花时间。</p>
</div>

<div class="mc-orig-gap"></div>

<h2>消元法求解</h2>

<p>消元可以更快……但要保持整洁。</p>
<div class="mc-orig-words">
<p>「Eliminate」的意思是<b>移除</b>：这个方法通过移除变量来工作，直到只剩下一个为止。</p>
</div>

<p>基本想法是，我们可以<b>安全地</b>：</p>
<ul class="mc-orig-list">
	<li>把一个方程<b>乘以</b>一个常数（零除外），</li>
	<li>把一个方程<b>加</b>（或减）到另一个方程上</li>
</ul>
<p>就像这两个例子：</p>
<p class="mc-orig-center"><img src="/images/algebra/system-linear-elimination.svg" alt="消元方法" height="163" width="435"></p>
<div class="mc-orig-fun">

<h3>我们真的能安全地把方程相加吗？</h3>

<p>可以，因为我们在「保持平衡」。</p>

<p>想象两个非常简单的方程：</p>
<p class="mc-orig-center">x − 5 = 3<br>
5 = 5</p>
<p>我们可以把「5 = 5」加到「x − 5 = 3」上：</p>
<p class="mc-orig-center">x − 5 <span class="mc-orig-hilite">+ 5</span> = 3 <span class="mc-orig-hilite">+ 5</span><br>
x = 8</p>
<p>你自己试试用 5 = 3+2 作为第二个方程</p>
<p>这完全行得通，因为两边相等（这就是「=」的意思）</p>
</div>

<div class="mc-orig-gap"></div>
<p>我们也可以把方程交换位置，比如把第 1 个变成第 2 个，等等，只要有帮助。</p>
<div class="mc-orig-gap"></div>
<p>好了，来一个完整的例子。我们用前面那个 <b>2 个方程、2 个变量</b>的例子：</p>

<div class="mc-orig-example">
<h3>例子：</h3>

<ul class="mc-orig-list">
	<li>3x + 2y = 19</li>
	<li>x + y = 8</li>
</ul>
<p>保持整洁<b>非常</b>重要：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">3x</td>
		<td style="width: 30px;">+</td>
		<td style="width: 30px;">2y</td>
		<td style="width: 30px;">=</td>
		<td style="width: 30px;">19</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>x</td>
		<td>+</td>
		<td>y</td>
		<td>=</td>
		<td>8</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<div class="mc-orig-gap"></div>
<p class="mc-orig-larger">现在……我们的目标是从一个方程里<b>消去</b>一个变量。</p>
<p>首先我们看到有一个「2y」和一个「y」，那我们就从它下手。</p>
<p>把第二个方程<b>乘以</b> 2：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">3x</td>
		<td style="width: 30px;">+</td>
		<td style="width: 30px;">2y</td>
		<td style="width: 30px;">=</td>
		<td style="width: 30px;">19</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td><b>2</b>x</td>
		<td>+</td>
		<td><b>2</b>y</td>
		<td>=</td>
		<td><b>16</b></td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p>用第一个方程<b>减去</b>第二个方程：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;"><b>x</b></td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;"><b>=</b></td>
		<td style="width: 30px;"><b>3</b></td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>2x</td>
		<td>+</td>
		<td>2y</td>
		<td>=</td>
		<td>16</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p><b>耶！现在我们知道 x 是多少了！</b></p>
<div class="mc-orig-gap"></div>
<p>接下来我们看到第二个方程有「2x」，那就把它减半，然后减去「x」：</p>
<p>把第二个方程<b>乘以 ½</b>（也就是除以 2）：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">x</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">=</td>
		<td style="width: 30px;">3</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td><b>x</b></td>
		<td><b>+</b></td>
		<td><b>y</b></td>
		<td><b>=</b></td>
		<td><b>8</b></td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p>用第二个方程<b>减去</b>第一个方程：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">x</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">=</td>
		<td style="width: 30px;">3</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td><b>y</b></td>
		<td><b>=</b></td>
		<td><b>5</b></td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p><b>完成了！</b></p>
<p>所以答案是：</p>
<p class="mc-orig-center"><span class="mc-orig-large">x = 3</span>且<span class="mc-orig-large">y = 5</span></p>
<div class="mc-orig-gap"></div>
<p>下面是图像：</p>
<p class="mc-orig-center"><img src="/images/algebra/sim-eq-1.gif" alt="(19-3x)/2 与 8-x 的图像" height="267" width="291"></p>
<p class="mc-orig-center">蓝线是 <b>3x + 2y = 19</b> 成立的地方</p>
<p class="mc-orig-center">红线是 <b>x + y = 8</b> 成立的地方</p>
<p class="mc-orig-center">在 x=3、y=5（两条线相交处），它们<b>都</b>成立。<b>这</b>就是答案。</p>
</div>

<p>再来看一个例子：</p>

<div class="mc-orig-example">
<h3>例子：</h3>

<ul class="mc-orig-list">
	<li>2x − y = 4</li>
	<li>6x − 3y = 3</li>
</ul>
<p>整齐地排好：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">2x</td>
		<td style="width: 30px;">−</td>
		<td style="width: 30px;">y</td>
		<td style="width: 30px;">=</td>
		<td style="width: 30px;">4</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>6x</td>
		<td>−</td>
		<td>3y</td>
		<td>=</td>
		<td>3</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p>把第一个方程<b>乘以</b> 3：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;"><b>6x</b></td>
		<td style="width: 30px;">−</td>
		<td style="width: 30px;"><b>3y</b></td>
		<td style="width: 30px;"><b>=</b></td>
		<td style="width: 30px;"><b>12</b></td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>6x</td>
		<td>−</td>
		<td>3y</td>
		<td>=</td>
		<td>3</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p>用第一个方程<b>减去</b>第二个方程：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;"><b>0</b></td>
		<td style="width: 30px;">−</td>
		<td style="width: 30px;"><b>0</b></td>
		<td style="width: 30px;"><b>=</b></td>
		<td style="width: 30px;"><b>9</b></td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>6x</td>
		<td>−</td>
		<td>3y</td>
		<td>=</td>
		<td>3</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p class="mc-orig-center mc-orig-large">0 − 0 = 9 ???</p>
<p><b>这是怎么回事？</b></p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-center mc-orig-large">很简单，没有解。</p>
<div class="mc-orig-gap"></div>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr>
		<td style="text-align: right;">它们其实是平行线：</td>
		<td>&nbsp;</td>
		<td><img src="/images/algebra/system-linear-b.svg" alt="两条平行线的图像" height="272" width="257"></td>
	</tr>
</table>
</div>

<p>最后：</p>

<div class="mc-orig-example">
<h3>例子：</h3>

<ul class="mc-orig-list">
	<li>2x − y = 4</li>
	<li>6x − 3y = 12</li>
</ul>
<p>整齐地排好：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">2x</td>
		<td style="width: 30px;">−</td>
		<td style="width: 30px;">y</td>
		<td style="width: 30px;">=</td>
		<td style="width: 30px;">4</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>6x</td>
		<td>−</td>
		<td>3y</td>
		<td>=</td>
		<td>12</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p>把第一个方程<b>乘以</b> 3：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;"><b>6x</b></td>
		<td style="width: 30px;">−</td>
		<td style="width: 30px;"><b>3y</b></td>
		<td style="width: 30px;"><b>=</b></td>
		<td style="width: 30px;"><b>12</b></td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>6x</td>
		<td>−</td>
		<td>3y</td>
		<td>=</td>
		<td>12</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p>用第一个方程<b>减去</b>第二个方程：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;"><b>0</b></td>
		<td style="width: 30px;">−</td>
		<td style="width: 30px;"><b>0</b></td>
		<td style="width: 30px;"><b>=</b></td>
		<td style="width: 30px;"><b>0</b></td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>6x</td>
		<td>−</td>
		<td>3y</td>
		<td>=</td>
		<td>3</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p class="mc-orig-center mc-orig-large">0 − 0 = 0</p>
<p><b>嗯，这其实是真的！零确实等于零……</b></p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-center mc-orig-larger">……这是因为它们其实是同一个方程……</p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-center mc-orig-large">……所以有无穷多个解</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr>
		<td style="text-align: right;">它们其实是同一条线：</td>
		<td>&nbsp;</td>
		<td><img src="/images/algebra/system-linear-c.svg" alt="两条线重叠的图像" height="268" width="257"></td>
	</tr>
</table>
</div>

<p>所以现在我们已经看过了三种可能情况各一个例子：</p>
<ul class="mc-orig-list">
	<li><b>没有</b>解</li>
	<li><b>一个</b>解</li>
	<li><b>无穷多个</b>解</li>
</ul>

<h2>消元法求解：3 个方程 3 个变量</h2>

<p>在开始下一个例子之前，我们先来看一种改进的做法。</p>
<div class="mc-orig-center80">
<p class="mc-orig-larger">照着这个方法做，我们更不容易出错。</p>
</div>

<p>首先，<b>按顺序</b>消去变量：</p>
<ul class="mc-orig-list">
	<li>先消去 <b>x</b>（按顺序从第 2 个和第 3 个方程）</li>
	<li>再消去 <b>y</b>（从第 3 个方程）</li>
</ul>
<p class="mc-orig-center">从下面开始：</p>

<div class="mc-orig-center"><img src="/images/algebra/system-linear-elimination-0.svg" alt="消元方法" height="85" width="186"></div>

<p class="mc-orig-center">按这个顺序消元：</p>
<p class="mc-orig-center"><img src="/images/algebra/system-linear-elimination-a.svg" alt="消元方法" height="89" width="201"></p>
<p class="mc-orig-center">然后我们就得到这个「三角形」：</p>
<p class="mc-orig-center"><img src="/images/algebra/system-linear-elimination-b.svg" alt="消元方法" height="85" width="186"></p>
<p class="mc-orig-center">现在从最下面开始<b>回代</b>（叫作「Back-Substitution」）<br>
（代入 <b>z</b> 求 <b>y</b>，再代入 <b>z</b> 和 <b>y</b> 求 <b>x</b>）：</p>
<div class="mc-orig-center"></div>
<p class="mc-orig-center"><img src="/images/algebra/system-linear-elimination-c.svg" alt="消元方法" height="85" width="186"></p>
<p class="mc-orig-center">我们就解出来了：</p>
<p class="mc-orig-center"><img src="/images/algebra/system-linear-elimination-d.svg" alt="消元方法" height="85" width="186"></p>
<p>而且，有些计算在脑子里或草稿纸上做会更容易，不用总是把每一步都写在方程组里：</p>

<div class="mc-orig-example">
<h3>例子：</h3>

<ul class="mc-orig-list">
	<li>x + y + z = 6</li>
	<li>2y + 5z = −4</li>
	<li>2x + 5y − z = 27</li>
</ul>
<p>整齐地写出来：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">x</td>
		<td style="width: 30px;">+</td>
		<td style="width: 30px;">y</td>
		<td style="width: 30px;">+</td>
		<td style="width: 30px;">z</td>
		<td style="width: 30px;">=</td>
		<td style="width: 30px;">6</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>2y</td>
		<td>+</td>
		<td>5z</td>
		<td>=</td>
		<td>−4</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>2x</td>
		<td>+</td>
		<td>5y</td>
		<td>−</td>
		<td>z</td>
		<td>=</td>
		<td>27</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<div class="mc-orig-gap"></div>
<p class="mc-orig-larger">首先，从第 2 个和第 3 个方程中消去 <b>x</b>。</p>
<p>第 2 个方程里没有 x……继续看第 3 个方程：</p>
<p><b>用第 3 个方程减去第 1 个方程的 2 倍</b>（在心里或草稿纸上做就行）：</p>
<p class="mc-orig-center"><img src="/images/algebra/system-linear-elimination-e.gif" alt="消元方法" height="92" width="340"></p>
<p>我们得到：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">x</td>
		<td style="width: 30px;">+</td>
		<td style="width: 30px;">y</td>
		<td style="width: 30px;">+</td>
		<td style="width: 30px;">z</td>
		<td style="width: 30px;">=</td>
		<td style="width: 30px;">6</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>2y</td>
		<td>+</td>
		<td>5z</td>
		<td>=</td>
		<td>−4</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td><b>3y</b></td>
		<td>−</td>
		<td><b>3z</b></td>
		<td><b>=</b></td>
		<td><b>15</b></td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<div class="mc-orig-gap"></div>
<p class="mc-orig-larger">接下来，从第 3 个方程中消去 <b>y</b>。</p>
<p>我们<b>可以</b>用第 3 个方程减去第 2 个方程的 1½ 倍（因为 1½ 乘 2 是 3）……</p>
<p>……但如果我们这样做，就能<b>避免分数</b>：</p>
<ul class="mc-orig-list">
	<li>把第 3 个方程乘以 <b>2</b>，并且</li>
	<li>把第 2 个方程乘以 <b>3</b></li>
</ul>
<p>然后<i>再</i>做减法……像这样：</p>
<p class="mc-orig-center"><img src="/images/algebra/system-linear-elimination-f.gif" alt="消元方法" height="103" width="308"></p>
<p>最后我们得到：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">x</td>
		<td style="width: 30px;">+</td>
		<td style="width: 30px;">y</td>
		<td style="width: 30px;">+</td>
		<td style="width: 30px;">z</td>
		<td style="width: 30px;">=</td>
		<td style="width: 30px;">6</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>2y</td>
		<td>+</td>
		<td>5z</td>
		<td>=</td>
		<td>−4</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td><b>z</b></td>
		<td><b>=</b></td>
		<td><b>−2</b></td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p>现在我们就有了那个「三角形」！</p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-larger">现在再往上「回代」：</p>
<p>我们知道 <b>z</b>，所以 <b>2y+5z=−4</b> 变成 <b>2y−10=−4</b>，然后 <b>2y=6</b>，所以 <b>y=3</b>：</p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;">x</td>
		<td style="width: 30px;">+</td>
		<td style="width: 30px;">y</td>
		<td style="width: 30px;">+</td>
		<td style="width: 30px;">z</td>
		<td style="width: 30px;">=</td>
		<td style="width: 30px;">6</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td><b>y</b></td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td><b>=</b></td>
		<td><b>3</b></td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>z</td>
		<td>=</td>
		<td>−2</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<p>然后 <b>x+y+z=6</b> 变成 <b>x+3−2=6</b>，所以 <b>x=6−3+2=5</b></p>

<table class="mc-orig-table-plain" style="margin: auto;">
	<tr style="text-align: center;">
		<td style="width: 30px;"><b>x</b></td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;"><b>=</b></td>
		<td style="width: 30px;"><b>5</b></td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
		<td style="width: 30px;">&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>y</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>=</td>
		<td>3</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
	<tr style="text-align: center;">
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>z</td>
		<td>=</td>
		<td>−2</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
		<td>&nbsp;</td>
	</tr>
</table>

<div class="mc-orig-gap"></div>
<p>所以答案是：</p>
<p class="mc-orig-center"><span class="mc-orig-large">x = 5<br>
y = 3<br>
z = −2</span></p>
<div class="mc-orig-gap"></div>
<p>请你自己验证一下，这是个很好的练习。</p>
</div>

<h2>一般建议</h2>

<p>一旦你习惯了消元法，它就会比代入法更容易，因为你只要按步骤走，答案就出来了。</p>
<p>但有时候代入法能更快得到结果。</p>
<ul class="mc-orig-list">
	<li>小规模的情况（比如 2 个方程，有时 3 个方程）代入法往往更容易</li>
	<li>规模更大的情况消元法更容易</li>
</ul>
<p>而且先把方程浏览一遍，看看有没有简单的捷径，总是值得的……所以经验有帮助……那就去积累经验吧！</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-activity">
<a href="https://www.mathsisfun.com/pencilsandjars.html" target="_blank" rel="noopener">铅笔和罐子谜题</a>
</div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=591&amp;site=1&amp;qs=591_592_593_594_1240_61_1241_2863_8157_8158" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=592&amp;site=1&amp;qs=591_592_593_594_1240_61_1241_2863_8157_8158" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=593&amp;site=1&amp;qs=591_592_593_594_1240_61_1241_2863_8157_8158" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=594&amp;site=1&amp;qs=591_592_593_594_1240_61_1241_2863_8157_8158" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1240&amp;site=1&amp;qs=591_592_593_594_1240_61_1241_2863_8157_8158" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=61&amp;site=1&amp;qs=591_592_593_594_1240_61_1241_2863_8157_8158" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1241&amp;site=1&amp;qs=591_592_593_594_1240_61_1241_2863_8157_8158" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2863&amp;site=1&amp;qs=591_592_593_594_1240_61_1241_2863_8157_8158" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8157&amp;site=1&amp;qs=591_592_593_594_1240_61_1241_2863_8157_8158" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8158&amp;site=1&amp;qs=591_592_593_594_1240_61_1241_2863_8157_8158" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/linear-equations.html" target="_blank" rel="noopener">线性方程</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 2 项先打开数学乐原文。</p>
</div>
