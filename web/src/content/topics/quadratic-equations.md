---
id: quadratic-equations
title: 一元二次方程
faithful: true
seo_title: "一元二次方程怎么解？标准形式、求根公式与判别式图文讲解"
section: algebra
chapter: equations
category: 代数
level: 初中
summary: "一元二次方程是含有 x² 的方程，标准形式是 ax² + bx + c = 0；用求根公式就能求出它的解（也叫根）。"
interaction: linear-equation
interaction_note: "原页用一元二次方程探索器观察图像与根；本站先借用方程平衡滑块感受等式两边。"
examples:
  - question: "2x² + 5x + 3 = 0 中 a、b、c 各是多少？"
    answer: "a = 2，b = 5，c = 3"
    note: "对照标准形式 ax² + bx + c = 0 读出系数。"
  - question: "x² − 3x = 0 中 a、b、c 各是多少？"
    answer: "a = 1，b = −3，c = 0"
    note: "x² 前面没写数字就是 a = 1；没有常数项就是 c = 0。"
  - question: "5x − 3 = 0 是一元二次方程吗？"
    answer: "不是，它缺少 x²，也就是 a = 0"
    note: "没有 x² 项，就不是二次方程。"
  - question: "解 5x² + 6x + 1 = 0"
    answer: "x = −0.2 或 x = −1"
    note: "判别式 6² − 4×5×1 = 16，代入求根公式得两个解。"
  - question: "解 x² − 4x + 6.25 = 0"
    answer: "x = 2 ± 1.5i"
    note: "判别式 (−4)² − 4×1×6.25 = −9，是负数，所以得到一对复数解。"
exercises:
  - kind: concept
    question: "一元二次方程的标准形式是下面哪一个？"
    options:
      - "ax² + bx + c = 0"
      - "ax + b = 0"
      - "y = mx + b"
      - "ax³ + b = 0"
    answer: 0
    hint: "二次方程里变量的最高次数是 2。"
    note: "一元二次方程的标准形式是 ax² + bx + c = 0（其中 a 不能为 0）。"
  - kind: calc
    question: "方程 2x² + 5x + 3 = 0 中 a、b、c 分别是多少？"
    options:
      - "a = 2，b = 5，c = 3"
      - "a = 5，b = 2，c = 3"
      - "a = 1，b = 5，c = 3"
      - "a = 2，b = 3，c = 5"
    answer: 0
    hint: "依次对照 x² 项、x 项和常数项的系数。"
    note: "x² 的系数 a = 2，x 的系数 b = 5，常数项 c = 3。"
  - kind: transfer
    question: "判别式 b² − 4ac 是负数时，一元二次方程有几个实数解？"
    options:
      - "没有实数解（得到两个复数解）"
      - "两个不同的实数解"
      - "一个实数解"
      - "无数个实数解"
    answer: 0
    hint: "负数开平方会得到虚数。"
    note: "判别式为负时，求根公式里要开负数的平方根，所以没有实数解，得到一对复数解。"
checks:
  - label: "判别式：6² − 4×5×1"
    value: "6**2 - 4 * 5 * 1"
    expect: "16"
  - label: "解 5x² + 6x + 1 = 0"
    solve: "5*x**2 + 6*x + 1 = 0"
    for: x
    expect: ["-1", "-0.2"]
  - label: "判别式：2² − 4×5×1"
    value: "2**2 - 4 * 5 * 1"
    expect: "-16"
  - label: "判别式：(−4)² − 4×1×6.25"
    value: "(-4)**2 - 4 * 1 * 6.25"
    expect: "-9"
  - label: "解 x² − 3x = 0"
    solve: "x**2 - 3*x = 0"
    for: x
    expect: ["0", "3"]
  - label: "解 x² − 3x + 2 = 0"
    solve: "x**2 - 3*x + 2 = 0"
    for: x
    expect: ["1", "2"]
  - label: "验算 x = −1：5x² + 6x + 1"
    value: "5 * (-1)**2 + 6 * (-1) + 1"
    expect: "0"
  - label: "验算 x = −0.2：5x² + 6x + 1"
    value: "5 * (-0.2)**2 + 6 * (-0.2) + 1"
    expect: "0"
updated: "2026-12-16"
---

<p>下面是一个<b>一元二次方程</b>的例子：</p>
<p class="mc-orig-center"><img src="/images/algebra/quadratic-equation-reason.svg" alt="一元二次方程 5x 的平方减 3x 加 3 等于 0" height="63" width="285"></p>
<p>这个函数可以画出像这样的漂亮曲线：</p>
<p class="mc-orig-center"><img src="/images/algebra/quadratic-soccer.svg" alt="踢出的足球飞行的抛物线轨迹，显示高度随距离的变化" height="227" width="357"><br>
<a href="https://www.mathsisfun.com/geometry/parabola.html" target="_blank" rel="noopener">抛物线</a></p>

<h2>名称</h2>

<div class="mc-orig-words">
<p><b>二次</b>（Quadratic）这个名字来自「quad」，意思是平方，因为变量被<a href="https://www.mathsisfun.com/square-root.html" target="_blank" rel="noopener">平方</a>了，就像 <b>x<sup>2</sup></b>。</p>
<p>它也叫「<a href="https://www.mathsisfun.com/algebra/degree-expression.html" target="_blank" rel="noopener">次数</a>为 2 的方程」（因为 <b>x<sup>2</sup></b> 上的「2」）</p>
</div>

<h2>标准形式</h2>

<p>一元二次方程的<b>标准形式</b>看起来是这样的：</p>
<p class="mc-orig-center"><img src="/images/algebra/quadratic-equation.svg" alt="一元二次方程的标准形式：ax 的平方加 bx 加 c 等于 0" height="33" width="301"><br></p>
<ul class="mc-orig-list">
	<li><b>a</b>、<b>b</b> 和 <b>c</b> 是已知的值</li>
	<li><b>a</b> 不能是 0，否则它就不是二次方程了！</li>
	<li><b>x</b> 是<b><a href="https://www.mathsisfun.com/algebra/definitions.html" target="_blank" rel="noopener">变量</a></b>或未知数（我们还不知道它是多少）</li>
</ul>
<div class="mc-orig-gap"></div>

<p>下面是一些例子：</p>

<div class="mc-orig-example">
<h3>例子：<b>2x<sup>2</sup> + 5x + 3 = 0</b></h3>

<p>在这个例子里 <b>a = 2</b>、<b>b = 5</b>、<b>c = 3</b></p>
</div>

<div class="mc-orig-example">
<h3>例子：<b>x<sup>2</sup> − 3x = 0</b></h3>

<p>这个稍微有点绕：</p>
<ul class="mc-orig-list">
	<li><b>a</b> 在哪儿？嗯，<b>a = 1</b>，因为我们通常不写「1x<sup>2</sup>」</li>
	<li><b>b = −3</b></li>
	<li>那 <b>c</b> 呢？嗯，<b>c = 0</b>，所以没写出来</li>
</ul>
<p>所以 <b>a = 1</b>、<b>b = −3</b>、<b>c = 0</b></p>
</div>

<div class="mc-orig-example">
<h3>例子：<b>5x − 3 = 0</b></h3>

<p><b>哎呀！</b>这个<b>不是</b>一元二次方程：它缺少 <b>x<sup>2</sup></b></p>
<p>换句话说 <b>a = 0</b>，这意味着它<b>不是</b>二次方程。</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-fun">
<p class="mc-orig-float-rt"><a href="https://www.mathsisfun.com/algebra/quadratic-equation-graph.html" target="_blank" rel="noopener"><img src="/images/algebra/quadratic-graph.svg" alt="与 x 轴相交于两个不同点的抛物线图像" height="140" width="175"></a></p>

<h3>动手玩一玩</h3>

<p>玩玩<a href="https://www.mathsisfun.com/algebra/quadratic-equation-graph.html" target="_blank" rel="noopener">一元二次方程探索器</a>，你就能看到：</p>
<ul class="mc-orig-list">
	<li>函数的图像，以及</li>
	<li>方程的解（叫作「根」）</li>
</ul>
</div>

<h2>隐藏起来的一元二次方程！</h2>

<p>正如我们前面看到的，一元二次方程的<b>标准形式</b>是</p>
<div class="mc-orig-def mc-orig-center mc-orig-larger">ax<sup>2</sup> + bx + c = 0</div>

<p>但有时候一个一元二次方程看起来并不是那样！</p>
<p>比如：</p>
<div class="simple">

<table class="mc-orig-simple-table">
	<tr>
		<th scope="col">伪装的样子</th>
		<th scope="col" class="mc-orig-large"><img src="/images/style/right-arrow.gif" alt="右箭头" height="46" width="46"></th>
		<th scope="col">标准形式</th>
		<th scope="col">a、b 和 c</th>
	</tr>
	<tr>
		<td><b>x<sup>2</sup> = 3x − 1</b></td>
		<td>把所有项移到左边</td>
		<td><b>x<sup>2</sup> − 3x + 1 = 0</b></td>
		<td>a=1, b=−3, c=1</td>
	</tr>
	<tr>
		<td><b>2(w<sup>2</sup> − 2w) = 5</b></td>
		<td><a href="https://www.mathsisfun.com/algebra/expanding.html" target="_blank" rel="noopener">展开</a>（把<a href="https://www.mathsisfun.com/algebra/brackets.html" target="_blank" rel="noopener">括号</a>拆开），<br>
并把 5 移到左边</td>
		<td><b>2w<sup>2</sup> − 4w − 5 = 0</b></td>
		<td>a=2, b=−4, c=−5</td>
	</tr>
	<tr>
		<td><b>z(z−1) = 3</b></td>
		<td>展开，并把 3 移到左边</td>
		<td><b>z<sup>2</sup> − z − 3 = 0</b></td>
		<td>a=1, b=−1, c=−3</td>
	</tr>
</table>
</div>

<h2>怎么解它们？</h2>

<div class="mc-orig-words">
<p>一元二次方程的「<b>解</b>」就是让它<b>等于零</b>的地方。</p>
<p>它们也叫「<b>根</b>」，有时候也叫「<b>零点</b>」</p>
</div>

<p class="mc-orig-float-lt"><img src="/images/algebra/quadratic-graph.svg" alt="与 x 轴相交于两个不同点的抛物线图像" height="140" width="175"></p>
<div class="mc-orig-gap"></div>

<p>通常有 2 个解（就像这张图显示的那样）。</p>
<div class="mc-orig-gap"></div>

<p>而求这些解有几种不同的方法：</p>
<div style="clear: both"></div>

<div style="margin: 14px 0; padding: 10px 14px 10px 28px; border-left: 4px solid hsl(214, 65%, 50%); border-radius: 8px; background: hsl(214, 100%, 96%);">我们可以<a href="https://www.mathsisfun.com/algebra/factoring-quadratics.html" target="_blank" rel="noopener">把二次式因式分解</a>（找出乘起来能得到这个一元二次方程的式子）
</div>

<div style="margin: 14px 0; padding: 10px 14px 10px 28px; border-left: 4px solid hsl(214, 65%, 50%); border-radius: 8px; background: hsl(214, 100%, 96%);">或者我们可以<a href="https://www.mathsisfun.com/algebra/completing-square.html" target="_blank" rel="noopener">配方法</a>
</div>

<div style="margin: 14px 0; padding: 10px 14px 10px 28px; border-left: 4px solid hsl(214, 65%, 50%); border-radius: 8px; background: hsl(214, 100%, 96%);">或者我们可以用特殊的<b>求根公式</b>：
<p class="mc-orig-center"><img src="/images/algebra/quadratic-formula.svg" alt="求根公式：x 等于负 b 加减根号下 b 的平方减 4ac，再除以 2a" height="79" width="286"></p>
<p class="mc-orig-center">只要把 a、b、c 的值代进去，做计算就行。</p>
<p>我们现在来更详细地看看这个方法。</p>
</div>

<h2>关于求根公式</h2>

<p>首先，那个看起来像 <span class="mc-orig-largest">± </span> 的加减号是什么意思？</p>
<p class="mc-orig-so">这个 <span class="mc-orig-large">±</span> 意味着有<b>两个</b>答案：</p>
<p class="mc-orig-center mc-orig-larger">x = <span class="mc-orig-f"><u>−b <span class="mc-orig-hilite">+</span> √(b<sup>2 </sup>− 4ac)</u><em>2a</em></span></p>
<p class="mc-orig-center mc-orig-larger">x = <span class="mc-orig-f"><u>−b <span class="mc-orig-hilite">−</span> √(b<sup>2 </sup>− 4ac)</u><em>2a</em></span></p>
<p>这是一个有两个答案的例子：</p>
<p class="mc-orig-center"><img src="/images/algebra/quadratic-graph.svg" alt="与 x 轴相交于两个不同点的抛物线图像" height="140" width="175"></p>
<p><b>但是</b>想象一下，曲线<b>恰好只碰到</b> x 轴，我们就只得到一个实数解：</p>
<p class="mc-orig-center"><img src="/images/algebra/quadratic-graph-1soln.svg" alt="与 x 轴恰好相切于一点的抛物线图像" height="140" width="175"></p>
<p>或者想象一下，曲线太<b>高</b>了，根本没碰到 x 轴！</p>
<p class="mc-orig-center"><img src="/images/algebra/quadratic-graph-0real.svg" alt="悬在 x 轴上方、没有交点的抛物线图像" height="140" width="175"></p>
<p>这时候<b>判别式</b>就来帮我们了……</p>

<h3>判别式</h3>

<p class="mc-orig-center"><img src="/images/algebra/quadratic-formula.svg" alt="求根公式：x 等于负 b 加减根号下 b 的平方减 4ac，再除以 2a" height="79" width="286"></p>
<p>你看到上面公式里的 <b>b<sup>2</sup> − 4ac</b> 了吗？它叫<b>判别式</b>，因为它能「判别」出答案可能是什么类型：</p>
<div class="mc-orig-bigul">
<ul class="mc-orig-list">
	<li class="mc-orig-indent50px">当 <b>b<sup>2</sup> − 4ac</b> 是正数时，我们得到两个<a href="https://www.mathsisfun.com/numbers/real-numbers.html" target="_blank" rel="noopener">实数</a>解</li>
	<li class="mc-orig-indent50px">当它是零时，我们只得到一个实数解（两个答案是一样的）</li>
	<li class="mc-orig-indent50px">当它是负数时，我们得到一对<a href="https://www.mathsisfun.com/numbers/complex-numbers.html" target="_blank" rel="noopener">复数</a>解</li>
</ul>
</div>

<p class="mc-orig-indent50px"><i>复数解？</i>等我们看完怎么用这个公式，再来聊聊它们。</p>
<div class="mc-orig-gap"></div>

<h3>使用求根公式</h3>

<p>只要把 a、b、c 的值代入求根公式，然后做计算就行。</p>

<div class="mc-orig-example">
<h3>例子：解 5x<sup>2</sup> + 6x + 1 = 0</h3>

<div class="mc-orig-two">
<div class="mc-orig-lt">系数是：</div>

<div class="mc-orig-rt">a = 5, b = 6, c = 1</div>

<div class="mc-orig-lt">求根公式：</div>

<div class="mc-orig-rt">x =
<div class="mc-orig-f"><u>−b ± √(b<sup>2 </sup>− 4ac)</u><em>2a</em></div>

</div>

<div class="mc-orig-lt">把 a、b、c 代进去：</div>

<div class="mc-orig-rt">x =
<div class="mc-orig-f"><u>−6 ± √(6<sup>2 </sup>− 4×5×1)</u><em>2×5</em></div>

</div>

<div class="mc-orig-lt">化简：</div>

<div class="mc-orig-rt">x =
<div class="mc-orig-f"><u>−6 ± √(36− 20)</u><em>10</em></div>

</div>

<div class="mc-orig-lt"></div>

<div class="mc-orig-rt">x =
<div class="mc-orig-f"><u>−6 ± √(16)</u><em>10</em></div>

</div>

<div class="mc-orig-lt"></div>

<div class="mc-orig-rt">x =
<div class="mc-orig-f"><u>−6 ± 4</u><em>10</em></div>

</div>

<div class="mc-orig-lt"></div>

<div class="mc-orig-rt">x = −0.2 <b>或</b> −1</div>

</div>

<p class="mc-orig-float-rt"><img src="/images/algebra/graph-5x2p6xp1.svg" alt="5x^2+6x+1" height="140" width="175"><br>
我们在这张图上也能看到它们。</p>
<p class="mc-orig-larger mc-orig-center"><b>答案：</b>x = −0.2 <b>或</b> x = −1</p>
<div style="clear: both"></div>

<p>我们来验算一下答案：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">验算 <b>−0.2</b>：</div>

<div class="mc-orig-rt">5×(<b>−0.2</b>)<sup>2</sup> + 6×(<b>−0.2</b>) + 1<br>
= 5×(0.04) + 6×(−0.2) + 1<br>
= 0.2 − 1.2 + 1<br>
<b>= 0</b></div>

<div class="mc-orig-lt">验算 <b>−1</b>：</div>

<div class="mc-orig-rt">5×(<b>−1</b>)<sup>2</sup> + 6×(<b>−1</b>) + 1<br>
= 5×(1) + 6×(−1) + 1<br>
= 5 − 6 + 1<br>
<b>= 0</b></div>

</div>

</div>

<div class="mc-orig-gap"></div>

<h3>记住这个公式</h3>

<p>一位好心的读者建议把它套进《Pop Goes the Weasel》的曲调里唱：</p>
<div class="mc-orig-center80 mc-orig-center">
<div class="mc-orig-box"><span class="mc-orig-times">♫</span> 绕着桑树丛转呀转<br>
猴子追着黄鼠狼<br>
猴子以为那只是好玩<br>
砰！黄鼠狼出来了 <span class="mc-orig-times">♫</span></div>

<div class="mc-orig-box"><span class="mc-orig-times">♫</span> x 等于负 b<br>
加减根号下<br>
b 的平方减 4ac<br>
全都除以 2a <span class="mc-orig-times">♫</span></div>

</div>

<p>试着唱几遍，它就会在你脑子里挥之不去！</p>
<p>或者你可以记住这个故事：</p>
<div class="mc-orig-center80">
<p class="mc-orig-center mc-orig-larger">x = <span class="mc-orig-f"><u>−b ± √(b<sup>2 </sup>− 4ac)</u><em>2a</em></span></p>
<p class="mc-orig-center"><i>「一个negative的男孩在犹豫要不要去参加派对，<br>
在派对上他跟一个square（平方）男孩说话，却没理 4 个awesome（很棒）的女孩。<br>
一切在凌晨 2 点（2a）结束了。」</i></p>
</div>

<h2>复数解？</h2>

<p>当判别式（<b>b<sup>2</sup> − 4ac</b> 的值）是<b>负数</b>时，我们得到一对<a href="https://www.mathsisfun.com/numbers/complex-numbers.html" target="_blank" rel="noopener">复数</a>解……这是什么意思？</p>
<p>意思是我们的答案里会包含<a href="https://www.mathsisfun.com/numbers/imaginary-numbers.html" target="_blank" rel="noopener">虚数</a>。哇！</p>

<div class="mc-orig-example">
<h3>例子：解 5x<sup>2</sup> + 2x + 1 = 0</h3>

<div class="mc-orig-two">
<div class="mc-orig-lt"><b>系数</b>是<b>：</b></div>

<div class="mc-orig-rt">a=5, b=2, c=1</div>

<div class="mc-orig-lt">注意<b>判别式</b>是负数：</div>

<div class="mc-orig-rt">b<sup>2</sup> − 4ac = 2<sup>2</sup> − 4×5×1<br>
&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; = <b>−16</b></div>

<div class="mc-orig-lt">使用<b>求根公式：</b></div>

<div class="mc-orig-rt">x =
<div class="mc-orig-f"><u>−2 ± √(−16)</u><em>10</em></div>

</div>

<p class="mc-orig-center"><em>√(−16)</em> = 4<b>i</b>（<b>i</b> 是虚数单位 √−1）</p>
<div class="mc-orig-lt">所以：</div>

<div class="mc-orig-rt">x =
<div class="mc-orig-f"><u>−2 ± 4<b>i</b></u><em>10</em></div>

</div>

</div>

<p class="mc-orig-float-lt"><img src="/images/algebra/graph-5x2p2xp1.svg" alt="函数 5x 的平方加 2x 加 1 的图像" height="140" width="175"></p>
<p class="mc-orig-larger mc-orig-center"><b>答案：</b>x = −0.2 ± 0.4<b>i</b></p>
<div class="mc-orig-gap"></div>

<p>图像没有穿过 x 轴。这就是为什么我们最后得到了复数。</p>
<div style="clear: both"></div>

</div>

<p>从某种意义上说这样更简单：我们不需要再做更多计算，把它写成 <span class="mc-orig-larger">−0.2 ± 0.4<b>i</b></span> 就好。</p>

<div class="mc-orig-example">
<h3>例子：解 x<sup>2</sup> − 4x + 6.25 = 0</h3>

<div class="mc-orig-two">
<div class="mc-orig-lt"><b>系数</b>是<b>：</b></div>

<div class="mc-orig-rt">a=1, b=−4, c=6.25</div>

<div class="mc-orig-lt">注意<b>判别式</b>是负数：</div>

<div class="mc-orig-rt">b<sup>2</sup> − 4ac = (−4)<sup>2</sup> − 4×1×6.25<br>
&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; = <b>−9</b></div>

<div class="mc-orig-lt">使用<b>求根公式：</b></div>

<div class="mc-orig-rt">x =
<div class="mc-orig-f"><u>−(−4) ± √(−9)</u><em>2</em></div>

</div>

<p class="mc-orig-center"><em>√(−9)</em> = 3<b>i</b><br>
（其中 <b>i</b> 是虚数单位 √−1）</p>
<div class="mc-orig-lt">所以：</div>

<div class="mc-orig-rt">x =
<div class="mc-orig-f"><u>4 ± 3<b>i</b></u><em>2</em></div>

</div>

</div>

<p class="mc-orig-float-lt"><img src="/images/algebra/quadratic-graph-complex-a.svg" alt="有复数根的二次函数图像" height="140" width="175"></p>
<p class="mc-orig-larger mc-orig-center"><b>答案：</b>x = 2 ± 1.5<b>i</b></p>
<p>图像没有穿过 x 轴，所以我们得到了复数。</p>
<div style="clear: both"></div>

<p class="mc-orig-float-lt"><img src="/images/algebra/quadratic-graph-complex.svg" alt="有复数根的二次函数图像" height="140" width="175"></p>
<p>但是把我们的方程<b>上下翻转</b>得到的镜像图像，确实在 <span class="mc-orig-larger mc-orig-center">2 ± 1.5</span> 处穿过 x 轴（注意：少了 <b>i</b>）。</p>
<p>这只是给你一个有趣的小知识！</p>
<div style="clear: both"></div>

</div>

<div class="mc-orig-gap"></div>

<h2>小结</h2>

<ul class="mc-orig-larger">
	<li>一元二次方程的<b>标准形式</b>：ax<sup>2</sup> + bx + c = 0</li>
	<li>一元二次方程可以<a href="https://www.mathsisfun.com/algebra/factoring-quadratics.html" target="_blank" rel="noopener">因式分解</a></li>
	<li>求根公式：<span class="mc-orig-center">x = <span class="mc-orig-f"><u>−b ± √(b<sup>2 </sup>− 4ac)</u><em>2a</em></span></span></li>
	<li>当判别式（<b>b<sup>2</sup>−4ac</b>）是：
	<ul>
		<li>正数时，有两个实数解</li>
		<li>零时，有一个实数解</li>
		<li>负数时，有两个复数解</li>
	</ul>
	</li>
</ul>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=360&amp;site=1&amp;qs=360_361_1201_1202_2333_2334_3894_3895_2335_2336" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=361&amp;site=1&amp;qs=360_361_1201_1202_2333_2334_3894_3895_2335_2336" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1201&amp;site=1&amp;qs=360_361_1201_1202_2333_2334_3894_3895_2335_2336" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1202&amp;site=1&amp;qs=360_361_1201_1202_2333_2334_3894_3895_2335_2336" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2333&amp;site=1&amp;qs=360_361_1201_1202_2333_2334_3894_3895_2335_2336" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2334&amp;site=1&amp;qs=360_361_1201_1202_2333_2334_3894_3895_2335_2336" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3894&amp;site=1&amp;qs=360_361_1201_1202_2333_2334_3894_3895_2335_2336" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3895&amp;site=1&amp;qs=360_361_1201_1202_2333_2334_3894_3895_2335_2336" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2335&amp;site=1&amp;qs=360_361_1201_1202_2333_2334_3894_3895_2335_2336" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2336&amp;site=1&amp;qs=360_361_1201_1202_2333_2334_3894_3895_2335_2336" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/quadratic-equation-solver.html" target="_blank" rel="noopener">一元二次方程求解器</a></li>
<li><a href="https://www.mathsisfun.com/algebra/factoring-quadratics.html" target="_blank" rel="noopener">因式分解二次式</a></li>
<li><a href="https://www.mathsisfun.com/algebra/completing-square.html" target="_blank" rel="noopener">配方法</a></li>
<li><a href="https://www.mathsisfun.com/algebra/quadratic-equation-graphing.html" target="_blank" rel="noopener">一元二次方程的图像</a></li>
<li><a href="https://www.mathsisfun.com/algebra/quadratic-equation-real-world.html" target="_blank" rel="noopener">一元二次方程的实际例子</a></li>
<li><a href="https://www.mathsisfun.com/algebra/quadratic-equation-derivation.html" target="_blank" rel="noopener">求根公式的推导</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 7 项先打开数学乐原文。</p>
</div>
