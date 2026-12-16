---
id: factoring
title: 因式分解
faithful: true
seo_title: "因式分解怎么做？公因式、平方差与常用恒等式图文讲解"
section: algebra
chapter: polynomials
category: 代数
level: 初中
summary: "因式分解就是找出把哪些式子乘在一起能得到原来的式子——它正好是展开的逆运算。"
interaction: algebra-expr
interaction_note: "原页没有交互动画；这里借用代数式面板，先感受式子的变化。"
examples:
  - question: "因式分解 2y + 6"
    answer: "2(y+3)"
    note: "2y 和 6 都有公因数 2。"
  - question: "因式分解 3y² + 12y"
    answer: "3y(y+4)"
    note: "3y² 和 12y 的最大公因式是 3y。"
  - question: "因式分解 4x² − 9"
    answer: "(2x+3)(2x−3)"
    note: "平方差：4x² = (2x)²，9 = 3²。"
  - question: "因式分解 w⁴ − 16"
    answer: "(w²+4)(w+2)(w−2)"
    note: "先用一次平方差，再对 w²−4 用一次平方差。"
  - question: "因式分解 3u⁴ − 24uv³"
    answer: "3u(u−2v)(u²+2uv+4v²)"
    note: "先提出公因式 3u，再用立方差公式。"
  - question: "因式分解 z³ − z² − 9z + 9"
    answer: "(z−3)(z+3)(z−1)"
    note: "前两项、后两项分别分组提公因式，再对 z²−9 用平方差。"
exercises:
  - kind: concept
    question: "因式分解和下面哪种运算正好相反？"
    options:
      - "展开（去括号）"
      - "加法"
      - "约分"
      - "求平方根"
    answer: 0
    hint: "因式分解是把式子拆成乘积，展开是把乘积乘回去。"
    note: "因式分解是展开的逆运算。"
  - kind: calc
    question: "因式分解 3y² + 12y 得多少？"
    options:
      - "3y(y + 4)"
      - "3(y² + 4y)"
      - "3y(y + 12)"
      - "y(3y + 12)"
    answer: 0
    hint: "要提出包含变量的最大公因式。"
    note: "3y² 和 12y 的公因式是 3y，所以 3y² + 12y = 3y(y + 4)。"
  - kind: transfer
    question: "因式分解 4x² − 9 得多少？"
    options:
      - "(2x+3)(2x−3)"
      - "(2x+3)(2x+3)"
      - "(4x+3)(x−3)"
      - "(2x−9)(2x+1)"
    answer: 0
    hint: "它是平方差：a² − b² = (a+b)(a−b)。"
    note: "4x² − 9 = (2x)² − 3² = (2x+3)(2x−3)。"
checks:
  - label: "y=5 时 2y+6"
    value: "2*5 + 6"
    expect: "16"
  - label: "y=5 时 2(y+3)"
    value: "2*(5+3)"
    expect: "16"
  - label: "y=2 时 3y²+12y"
    value: "3*2**2 + 12*2"
    expect: "36"
  - label: "y=2 时 3y(y+4)"
    value: "3*2*(2+4)"
    expect: "36"
  - label: "x=2 时 4x²−9"
    value: "4*2**2 - 9"
    expect: "7"
  - label: "x=2 时 (2x+3)(2x−3)"
    value: "(2*2+3)*(2*2-3)"
    expect: "7"
  - label: "w=3 时 w⁴−16"
    value: "3**4 - 16"
    expect: "65"
  - label: "w=3 时 (w²+4)(w+2)(w−2)"
    value: "(3**2+4)*(3+2)*(3-2)"
    expect: "65"
  - label: "u=3, v=1 时 3u⁴−24uv³"
    value: "3*3**4 - 24*3*1**3"
    expect: "171"
  - label: "u=3, v=1 时 3u(u−2v)(u²+2uv+4v²)"
    value: "3*3*(3-2*1)*(3**2 + 2*3*1 + 4*1**2)"
    expect: "171"
  - label: "z=4 时 z³−z²−9z+9"
    value: "4**3 - 4**2 - 9*4 + 9"
    expect: "21"
  - label: "z=4 时 (z−3)(z+3)(z−1)"
    value: "(4-3)*(4+3)*(4-1)"
    expect: "21"
  - label: "a=2, b=3 时 a³+b³"
    value: "2**3 + 3**3"
    expect: "35"
  - label: "a=2, b=3 时 (a+b)(a²−ab+b²)"
    value: "(2+3)*(2**2 - 2*3 + 3**2)"
    expect: "35"
  - label: "a=3, b=1 时 a³−b³"
    value: "3**3 - 1**3"
    expect: "26"
  - label: "a=3, b=1 时 (a−b)(a²+ab+b²)"
    value: "(3-1)*(3**2 + 3*1 + 1**2)"
    expect: "26"
updated: "2026-12-16"
---

<h2>因数</h2>

<p>数有<a href="https://www.mathsisfun.com/numbers/factors-multiples.html" target="_blank" rel="noopener">因数</a>：</p>
<p class="mc-orig-center"><img src="/images/numbers/factor-2x3.svg" alt="因数 2×3=6" height="70" width="181"></p>
<p>式子（比如 <b>x<sup>2</sup> + 4x + 3</b>）也有因式：</p>
<p class="mc-orig-center"><img src="/images/algebra/polynomial-factors.svg" alt="x² + 4x + 3 的因式：x+3 和 x+1" height="89" width="294"></p>

<h2>因式分解</h2>

<p>因式分解（Factoring，英国叫「<b>Factorising</b>」）就是<b>找因数（因式）</b>的过程：</p>
<div class="mc-orig-def">
<p>因式分解：找出把哪些东西乘在一起，能得到一个式子。</p>
</div>
<p>它就像把一个式子「拆开」，写成几个更简单的式子相乘。</p>

<div class="mc-orig-example">
<h3>例子：因式分解 <span class="mc-orig-large">2y + 6</span></h3>

<p>2y 和 6 都有公因数 2：</p>
<ul>
	<li><span class="mc-orig-large mc-orig-center">2y 就是 2×y</span></li>
	<li><span class="mc-orig-large mc-orig-center">6 就是 2×3</span></li>
</ul>
<p>所以我们可以把整个式子分解成：</p>
<p class="mc-orig-center mc-orig-larger">2y+6 <em>=</em> 2(y+3)</p>
<p>这样 <b>2y+6</b> 就被「分解成」了 <b>2</b> 和 <b>y+3</b>。</p>
</div>

<p>因式分解也是<a href="https://www.mathsisfun.com/algebra/expanding.html" target="_blank" rel="noopener">展开</a>的逆运算：</p>
<p class="mc-orig-center"><img src="/images/algebra/expand-vs-factor.svg" alt="展开与因式分解的对比" height="100" width="202"></p>

<h2>公因式</h2>

<p>在上一个例子里，我们看到 2y 和 6 有一个公因数 <b>2</b>。</p>
<p>但要把事情做彻底，我们需要的是<b>最大公因式</b>，还要把变量也考虑进去。</p>

<div class="mc-orig-example">
<h3>例子：因式分解 <span class="mc-orig-large">3y<sup>2</sup> + 12y</span></h3>

<p>首先，3 和 12 有公因数 <span class="mc-orig-large">3</span>。</p>
<p>所以我们可以写成：</p>
<p class="mc-orig-center mc-orig-large">3y<sup>2</sup> + 12y <em>=</em> 3(y<sup>2</sup> + 4y)</p>
<p>但我们还能做得更好！</p>
<p><span class="mc-orig-large">3y<sup>2</sup></span> 和 <span class="mc-orig-large">12y</span> 还都有变量 <span class="mc-orig-large">y</span>。</p>
<p>合在一起就是 <span class="mc-orig-large">3y</span>：</p>
<ul>
	<li><span class="mc-orig-large mc-orig-center">3y<sup>2</sup> 就是 3y × y</span></li>
	<li><span class="mc-orig-large mc-orig-center">12y 就是 3y × 4</span></li>
</ul>
<div class="mc-orig-gap"></div>
<p>所以我们可以把整个式子分解成：</p>
<p class="mc-orig-center mc-orig-larger">3y<sup>2</sup> + 12y <em>=</em> 3y(y + 4)</p>
<div class="mc-orig-gap"></div>
<p>检验：<b>3y(y+4) <em>=</em> 3y × y + 3y × 4 <em>=</em> 3y<sup>2</sup> + 12y</b></p>
</div>

<h2>更复杂的因式分解</h2>

<h3>因式分解可能很难！</h3>

<p>到目前为止的例子都很简单，但因式分解<b>可能</b>非常棘手。</p>
<p>因为我们得弄清楚：<b>到底是什么乘在一起</b>，才得到了给定的式子！</p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-center"><img src="/images/algebra/factor-cake.gif" alt="因式分解蛋糕" height="55" width="219"><br>
这就像要猜出一个蛋糕里放了哪些配料，<br>
才让它这么好吃。<br>
<span class="mc-orig-large">这可不容易想出来！</span></p>

<h3>经验有帮助</h3>

<p>因式分解做得越多，就会越容易。</p>

<div class="mc-orig-example">
<h3>例子：因式分解 <b>4x<sup>2</sup> − 9</b></h3>

<p>嗯……看起来没有什么公因式。</p>
<p>但如果你知道<a href="https://www.mathsisfun.com/algebra/special-binomial-products.html" target="_blank" rel="noopener">特殊的二项式乘积</a>，它就会给你一个线索，叫做「<b>平方差</b>」：</p>
<p class="mc-orig-center"><img src="/images/algebra/diff-squares-example.svg" alt="平方差" height="94" width="131"></p>
<p class="mc-orig-center">因为 <b>4x<sup>2</sup></b> 就是 <b>(2x)<sup>2</sup></b>，而 <b>9</b> 就是 <b>(3)<sup>2</sup></b>，</p>
<p>所以我们有：</p>
<p class="mc-orig-center mc-orig-large">4x<sup>2</sup> − 9 <em>=</em> (2x)<sup>2</sup> − (3)<sup>2</sup></p>
<p>而这个可以用平方差公式得到：</p>
<p class="mc-orig-center mc-orig-large">(a+b)(a−b) <em>=</em> a<sup>2</sup> − b<sup>2</sup></p>
<p class="mc-orig-center">其中 <b>a</b> 是 2x，<b>b</b> 是 3。</p>
<p>那我们试着这样做：</p>
<p class="mc-orig-center mc-orig-large">(2x+3)(2x−3) <em>=</em> (2x)<sup>2</sup> − (3)<sup>2</sup> <em>=</em> 4x<sup>2</sup> − 9</p>
<p>对了！</p>

<div class="mc-orig-gap"></div>
<p>所以 <b>4x<sup>2</sup> − 9</b> 的因式就是 <b>(2x+3)</b> 和 <b>(2x−3)</b>：</p>
<p class="mc-orig-center mc-orig-larger">答案：4x<sup>2</sup> − 9 <em>=</em> (2x+3)(2x−3)</p>
</div>

<p>怎样才能学会这样做？多练，并且记住「恒等式」！</p>
<div class="mc-orig-gap"></div>

<h3>记住这些恒等式</h3>

<p>下面是一份常见「恒等式」列表（包括上面用到的<b>「平方差」</b>）。</p>
<p>这些值得记住，它们能让因式分解变得更容易。</p>

<table class="mc-orig-center" style="border-spacing: 6px; margin:auto;">
	<tr>
		<td colspan="3" class="mc-orig-center"><img src="/images/algebra/expand-factor.svg" alt="因式分解与展开" height="93" width="113"></td>
	</tr>
	<tr>
		<td style="text-align:right;"><span class="mc-orig-large">a<sup>2</sup> − b<sup>2</sup></span></td>
		<td><span class="mc-orig-large">&nbsp;=&nbsp;</span></td>
		<td><span class="mc-orig-large">(a+b)(a−b)</span></td>
	</tr>
	<tr>
		<td style="text-align:right;"><span class="mc-orig-large">a<sup>2</sup> + 2ab + b<sup>2</sup></span></td>
		<td><span class="mc-orig-large">&nbsp;=&nbsp;</span></td>
		<td><span class="mc-orig-large">(a+b)</span><span class="mc-orig-large">(a+b)</span></td>
	</tr>
	<tr>
		<td style="text-align:right;"><span class="mc-orig-large">a<sup>2</sup> − 2ab + b<sup>2</sup></span></td>
		<td><span class="mc-orig-large">&nbsp;=&nbsp;</span></td>
		<td><span class="mc-orig-large">(a−b)</span><span class="mc-orig-large">(a−b)</span></td>
	</tr>
	<tr>
		<td style="text-align:right;"><span class="mc-orig-large">a<sup>3</sup> + b<sup>3</sup></span></td>
		<td><span class="mc-orig-large">&nbsp;=&nbsp;</span></td>
		<td><span class="mc-orig-large">(a+b)(a<sup>2</sup>−ab+b<sup>2</sup>)</span></td>
	</tr>
	<tr>
		<td style="text-align:right;"><span class="mc-orig-large">a<sup>3</sup> − b<sup>3</sup></span></td>
		<td><span class="mc-orig-large">&nbsp;=&nbsp;</span></td>
		<td><span class="mc-orig-large">(a−b)(a<sup>2</sup>+ab+b<sup>2</sup>)</span></td>
	</tr>
	<tr>
		<td style="text-align:right;"><span class="mc-orig-large">a<sup>3</sup>+3a<sup>2</sup>b+3ab<sup>2</sup>+b<sup>3</sup></span></td>
		<td><span class="mc-orig-large">&nbsp;=&nbsp;</span></td>
		<td><span class="mc-orig-large">(a+b)<sup>3</sup></span></td>
	</tr>
	<tr>
		<td style="text-align:right;"><span class="mc-orig-large">a<sup>3</sup>−3a<sup>2</sup>b+3ab<sup>2</sup>−b<sup>3</sup></span></td>
		<td><span class="mc-orig-large">&nbsp;=&nbsp;</span></td>
		<td><span class="mc-orig-large">(a−b)<sup>3</sup></span></td>
	</tr>
</table>
<p>类似的恒等式还有很多，但这些是最有用的。</p>

<h2>建议</h2>

<p>因式分解后的形式通常最好。</p>
<p>试着因式分解时，按这些步骤来：</p>
<ul class="mc-orig-larger">
	<li>「提出」所有公因式</li>
	<li>看它是否符合上面任何一条恒等式，或你知道的其他恒等式</li>
	<li>一直分下去，直到不能再分</li>
</ul>
<p>也有计算机代数系统（简称「CAS」），比如 <i>Axiom、Derive、Macsyma、Maple、Mathematica、MuPAD、Reduce</i> 等等，都能做因式分解。</p>

<h2>更多例子</h2>

<p>经验确实有帮助，所以这里再给几个例子，帮你上路：</p>

<div class="mc-orig-example">
<h3>例子：w<sup>4</sup> − 16</h3>

<p>4 次方？也许可以试试写成 2 次方的形式：</p>
<p class="mc-orig-center mc-orig-large">w<sup>4</sup> − 16 <em>=</em> (w<sup>2</sup>)<sup>2 </sup>− 4<sup>2</sup></p>
<p>现在它就是平方差了。</p>
<p class="mc-orig-center mc-orig-large">w<sup>4</sup> − 16 <em>=</em> (w<sup>2</sup>+ 4)(w<sup>2</sup>− 4)</p>
<p>而「(w<sup>2</sup>− 4)」又是一个平方差。</p>
<p class="mc-orig-center mc-orig-larger">w<sup>4</sup> − 16 <em>=</em> (w<sup>2</sup>+ 4)(w+ 2)(w− 2)</p>
<p>只能分到这一步了（除非用虚数）。</p>
</div>

<div class="mc-orig-example">
<h3>例子：3u<sup>4</sup> − 24uv<sup>3</sup></h3>

<p>先提出公因式「3u」：</p>
<p class="mc-orig-center mc-orig-large">3u<sup>4</sup> − 24uv<sup>3</sup> <em>=</em> 3u(u<sup>3</sup> − 8v<sup>3</sup>)</p>
<p>接着是立方差：</p>
<p class="mc-orig-center mc-orig-large">3u<sup>4</sup> − 24uv<sup>3</sup> <em>=</em> 3u(u<sup>3</sup> − (2v)<sup>3</sup>)</p>
<p class="mc-orig-center mc-orig-larger">= 3u(u−2v)(u<sup>2</sup>+2uv+4v<sup>2</sup>)</p>
<p>只能分到这一步了。</p>
</div>

<div class="mc-orig-example">
<h3>例子：z<sup>3</sup> − z<sup>2</sup> − 9z + 9</h3>

<p>试着把前两项、后两项分别分解：</p>
<p class="mc-orig-center mc-orig-large">z<sup>2</sup>(z−1) − 9(z−1)</p>
<p>哇，<span class="mc-orig-large">(z−1)</span> 两边都有，那就用它提出来：</p>
<p class="mc-orig-center mc-orig-large">(z<sup>2</sup>−9)(z−1)</p>
<p>而 <span class="mc-orig-large">z<sup>2</sup>−9</span> 是平方差。</p>
<p class="mc-orig-center mc-orig-larger">(z−3)(z+3)(z−1)</p>
<p>只能分到这一步了。</p>
</div>

<p>现在来多练几道，积累经验：</p>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=338&amp;site=1&amp;qs=338_339_2047_2048_2049_178_2050_3177_3178_3179" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=339&amp;site=1&amp;qs=338_339_2047_2048_2049_178_2050_3177_3178_3179" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2047&amp;site=1&amp;qs=338_339_2047_2048_2049_178_2050_3177_3178_3179" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2048&amp;site=1&amp;qs=338_339_2047_2048_2049_178_2050_3177_3178_3179" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2049&amp;site=1&amp;qs=338_339_2047_2048_2049_178_2050_3177_3178_3179" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=178&amp;site=1&amp;qs=338_339_2047_2048_2049_178_2050_3177_3178_3179" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2050&amp;site=1&amp;qs=338_339_2047_2048_2049_178_2050_3177_3178_3179" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3177&amp;site=1&amp;qs=338_339_2047_2048_2049_178_2050_3177_3178_3179" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3178&amp;site=1&amp;qs=338_339_2047_2048_2049_178_2050_3177_3178_3179" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3179&amp;site=1&amp;qs=338_339_2047_2048_2049_178_2050_3177_3178_3179" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数目录</a></li>
<li><a href="https://www.mathsisfun.com/algebra/factoring-quadratics.html" target="_blank" rel="noopener">二次式因式分解</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 2 项先打开数学乐原文。</p>
</div>
