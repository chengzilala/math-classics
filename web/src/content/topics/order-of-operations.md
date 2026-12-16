---
id: order-of-operations
title: 运算次序
faithful: true
seo_title: "运算次序（PEMDAS）是什么？括号、指数、乘除、加减谁先算，图文讲解 + 在线练习"
section: algebra
chapter: algebra-basics
category: 代数
level: 小学高年级
summary: "「运算」是指加、减、乘、除、平方等等；按约定的运算次序计算：先括号，再指数，然后乘除，最后加减。"
interaction: algebra-expr
interaction_note: "拖动滑块改变式子的值，体会运算次序对结果的影响。"
examples:
  - question: "3 + 6 × 2 怎么算？"
    answer: "15"
    note: "乘先于加：先算 6 × 2 = 12，再算 3 + 12 = 15。"
  - question: "(3 + 6) × 2 怎么算？"
    answer: "18"
    note: "括号优先：先算 3 + 6 = 9，再算 9 × 2 = 18。"
  - question: "12 / 6 × 3 / 2 怎么算？"
    answer: "3"
    note: "乘法和除法地位相同，从左到右算：12 / 6 = 2，2 × 3 = 6，6 / 2 = 3。"
  - question: "山姆以每秒 20 米竖直向上抛球，2 秒后球飞了多高？"
    answer: "20.4 米"
    note: "20 × 2 − (1/2) × 9.8 × 2² = 40 − 19.6 = 20.4。"
exercises:
  - kind: concept
    question: "按运算次序，下面哪一项应该最先算？"
    options:
      - "括号里的"
      - "加法"
      - "乘法"
      - "减法"
    answer: 0
    hint: "PEMDAS 里 P 是括号（Parentheses）优先。"
    note: "运算次序里，括号里的内容最先算。"
  - kind: calc
    question: "3 + 6 × 2 等于多少？"
    options:
      - "15"
      - "18"
      - "9"
      - "12"
    answer: 0
    hint: "先乘后加：6 × 2 = 12。"
    note: "3 + 12 = 15。"
  - kind: transfer
    question: "12 / 6 × 3 / 2 等于多少？"
    options:
      - "3"
      - "12"
      - "1"
      - "36"
    answer: 0
    hint: "乘法和除法地位相同，从左到右算。"
    note: "12 / 6 = 2，2 × 3 = 6，6 / 2 = 3。"
checks:
  - label: "开头的例子：7 + (6 × 5² + 3)"
    value: "7 + (6 * 5**2 + 3)"
    expect: "160"
  - label: "3 + 6 × 2"
    value: "3 + 6*2"
    expect: "15"
  - label: "(3 + 6) × 2"
    value: "(3 + 6)*2"
    expect: "18"
  - label: "12 / 6 × 3 / 2"
    value: "12 / 6 * 3 / 2"
    expect: "3"
  - label: "30 ÷ 5 × 3"
    value: "30 / 5 * 3"
    expect: "18"
  - label: "山姆的球：20 × 2 − (1/2) × 9.8 × 2²"
    value: "20*2 - (1/2)*9.8*2**2"
    expect: "20.4"
  - label: "指数的指数：4 的 (3 的 2 次方) 次方"
    value: "4**(3**2)"
    expect: "262144"
updated: "2026-12-16"
---

<h3>运算</h3>

<p><i><b>「运算」</b></i>是指像加、减、乘、除、平方等等这样的东西。如果它不是数字，那它很可能就是一个运算。</p>
<p class="mc-orig-center">但是，当你看到像这样的式子……</p>
<p class="mc-orig-center mc-orig-large">7 + (6 × 5<sup>2</sup> + 3)</p>
<p class="mc-orig-center">……应该先算哪一部分？<br>
<br>
从左边开始往右算？<br>
还是从右往左算？</p>
<p class="mc-orig-center"><i>警告：按错误的顺序计算，你会得到错误的答案！</i></p>
<p>所以，很久以前人们就约定好计算时要遵守一些规则，它们是：</p>

<h2>运算次序</h2>

<p class="mc-orig-large">先算括号里的</p>

<table class="mc-orig-table-plain">
	<tr>
		<td class="mc-orig-large"><img src="/images/style/yes.svg" alt="对" height="30" width="30"></td>
		<td class="mc-orig-large">&nbsp;</td>
		<td class="mc-orig-large">4 × <span class="mc-orig-hilite">(5 + 3)</span></td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large">4 × <span class="mc-orig-hilite">8</span></td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large"><div class="mc-orig-center"><b>32</b></div></td>
		<td class="mc-orig-large">&nbsp;</td>
	</tr>
	<tr>
		<td class="mc-orig-large"><img src="/images/style/no.svg" alt="错" height="30" width="30"></td>
		<td class="mc-orig-large">&nbsp;</td>
		<td class="mc-orig-large">4 × (5 + 3)</td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large"><span style="color:#ff4444;">20</span> + 3</td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large"><div class="mc-orig-center">23</div></td>
		<td class="mc-orig-large">（错）</td>
	</tr>
</table><br>

<p class="mc-orig-large"><a href="https://www.mathsisfun.com/exponent.html" target="_blank" rel="noopener">指数</a>（幂、根）先于乘、除、加、减</p>

<table class="mc-orig-table-plain">
	<tr>
		<td class="mc-orig-large"><img src="/images/style/yes.svg" alt="对" height="30" width="30"></td>
		<td class="mc-orig-large">&nbsp;</td>
		<td class="mc-orig-large">5 × <span class="mc-orig-hilite">2<sup>2</sup></span></td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large">5 × <span class="mc-orig-hilite">4</span></td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large"><div class="mc-orig-center"><b>20</b></div></td>
		<td class="mc-orig-large">&nbsp;</td>
	</tr>
	<tr>
		<td class="mc-orig-large"><img src="/images/style/no.svg" alt="错" height="30" width="30"></td>
		<td class="mc-orig-large">&nbsp;</td>
		<td class="mc-orig-large">5 × 2<sup>2</sup></td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large"><span style="color:#ff4444;">10</span><sup>2</sup></td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large"><div class="mc-orig-center">100</div></td>
		<td class="mc-orig-large">（错）</td>
	</tr>
</table><br>

<p class="mc-orig-large">先乘或除，再加减</p>

<table class="mc-orig-table-plain">
	<tr>
		<td class="mc-orig-large"><img src="/images/style/yes.svg" alt="对" height="30" width="30"></td>
		<td class="mc-orig-large">&nbsp;</td>
		<td class="mc-orig-large">2 + <span class="mc-orig-hilite">5 × 3</span></td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large">2 + <span class="mc-orig-hilite">15</span></td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large"><div class="mc-orig-center"><b>17</b></div></td>
		<td class="mc-orig-large">&nbsp;</td>
	</tr>
	<tr>
		<td class="mc-orig-large"><img src="/images/style/no.svg" alt="错" height="30" width="30"></td>
		<td class="mc-orig-large">&nbsp;</td>
		<td class="mc-orig-large">2 + 5 × 3</td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large"><span style="color:#ff4444;">7</span> × 3</td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large"><div class="mc-orig-center">21</div></td>
		<td class="mc-orig-large">（错）</td>
	</tr>
</table><br>

<p class="mc-orig-large">否则就按从左到右的顺序</p>

<table class="mc-orig-table-plain">
	<tr>
		<td class="mc-orig-large"><img src="/images/style/yes.svg" alt="对" height="30" width="30"></td>
		<td class="mc-orig-large">&nbsp;</td>
		<td class="mc-orig-large"><span class="mc-orig-hilite">30 ÷ 5</span> × 3</td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large"><span class="mc-orig-hilite">6</span> × 3</td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large"><div class="mc-orig-center"><b>18</b></div></td>
		<td class="mc-orig-large">&nbsp;</td>
	</tr>
	<tr>
		<td class="mc-orig-large"><img src="/images/style/no.svg" alt="错" height="30" width="30"></td>
		<td class="mc-orig-large">&nbsp;</td>
		<td class="mc-orig-large">30 ÷ 5 × 3</td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large">30 ÷ <span style="color:#ff4444;">15</span></td>
		<td class="mc-orig-large">=</td>
		<td class="mc-orig-large"><div class="mc-orig-center">2</div></td>
		<td class="mc-orig-large">（错）</td>
	</tr>
</table><br>

<h2>怎么把这些全记住……？PEMDAS！</h2>

<div class="mc-orig-two">
<div class="mc-orig-lt mc-orig-center"><b>P</b></div>
<div class="mc-orig-rt"><b>P</b>arentheses first（括号最先）</div>
<div class="mc-orig-lt mc-orig-center"><b>E</b></div>
<div class="mc-orig-rt"><b>E</b>xponents (powers, square roots, and so on)（指数：幂、平方根等等）</div>
<div class="mc-orig-lt mc-orig-center"><b>MD</b></div>
<div class="mc-orig-rt"><b>M</b>ultiplication and <b>D</b>ivision (left-to-right)（乘法和除法：从左到右）</div>
<div class="mc-orig-lt mc-orig-center"><b>AS</b></div>
<div class="mc-orig-rt"><b>A</b>ddition and <b>S</b>ubtraction (left-to-right)（加法和减法：从左到右）</div>
</div>

<div class="mc-orig-center">
<p class="mc-orig-center"><span class="mc-orig-large">除法和乘法地位相同（而且从左到右算）。</span></p>
<p class="mc-orig-center"><span class="mc-orig-large">加法和减法地位相同（而且从左到右算）。</span></p>
</div>

<p>所以这样做：</p>
<div class="mc-orig-def">
<p class="mc-orig-float-lt"><img src="/images/algebra/pemdas.svg" alt="PEMDAS" style="padding-right:20px;" height="106" width="155"></p>
<p>做完「P」和「E」之后，只要从左到右，遇到「M」<i><b>或者</b></i>「D」就做。</p>
<p>然后从左到右，遇到「A」<i><b>或者</b></i>「S」就做。</p>
</div>

<div class="mc-orig-float-lt"><img src="/images/style/thought-sm.svg" alt="思考气泡" height="59" width="53"></div>
<p class="mc-orig-large">你可以通过说「<b>P</b>lease <b>E</b>xcuse <b>M</b>y <b>D</b>ear <b>A</b>unt <b>S</b>ally」（请原谅我亲爱的莎莉阿姨）来记住它，或者：</p>
<div style="clear: both;"></div>

<div class="mc-orig-center">胖乎乎的精灵可能想点一份零食<br>
每个周一吃爆米花，每个周日吃甜甜圈<br>
请吃妈妈美味的苹果卷<br>
各地的人们都为算式做决定
</div>
<ul>
	<li>你可能更喜欢 <a href="https://www.mathsisfun.com/operation-order-gems.html" target="_blank" rel="noopener">GEMS</a>（<b>G</b>rouping 分组、<b>E</b>xponents 指数、<b>M</b>ultiply or Divide 乘或除、Add or <b>S</b>ubtract 加或减）</li>
	<li>在加拿大，他们说 BEDMAS（括号、指数、除、乘、加、减）</li>
	<li>在英国，他们说 <a href="https://www.mathsisfun.com/operation-order-bodmas.html" target="_blank" rel="noopener">BODMAS</a>（括号、阶、除、乘、加、减）</li>
</ul>
<p>它们的意思都一样！你怎么记都无所谓，只要算对就行。</p>

<h2>例子</h2>

<div class="mc-orig-example">
	<h3>例：<b>3 + 6 × 2</b> 怎么算？</h3>

	<p><b>乘</b>先于<b>加</b>：</p>
	<p>先算 <b>6 × 2 <em>=</em> 12</b>，再算 <b>3 + 12 <em>=</em> 15</b></p>
	</div><br>

<div class="mc-orig-example">
	<h3>例：<b>(3 + 6) × 2</b> 怎么算？</h3>

	<p><b>括号</b>优先：</p>
	<p>先算 <b>(3 + 6) <em>=</em> 9</b>，再算 <b>9 × 2 <em>=</em> 18</b></p>
	</div><br>

<div class="mc-orig-example">
	<h3>例：<b>12 / 6 × 3 / 2</b> 怎么算？</h3>

	<p><b>乘</b>法和<b>除</b>法地位相同，所以从左到右算：</p>
	<p>先算 <b>12 / 6 <em>=</em> 2</b>，再算 <b>2 × 3 <em>=</em> 6</b>，再算 <b>6 / 2 <em>=</em> 3</b></p>
	</div>

<div class="mc-orig-fun">
<div class="mc-orig-float-rt"> <a href="https://www.mathsisfun.com/algebra/operations-order-calculator.html" target="_blank" rel="noopener"><img src="/images/numbers/operation-calc.gif" alt="运算次序计算器" height="100" width="83"> </a>
</div>

<p class="mc-orig-center">试试<a href="https://www.mathsisfun.com/algebra/operations-order-calculator.html" target="_blank" rel="noopener">运算次序计算器</a></p>

</div>

<p>一个实际的例子：</p>

<div class="mc-orig-example">
	<p class="mc-orig-float-rt"><img src="/images/algebra/ball-throw.jpg" alt="抛球" height="283" width="110"></p>

	<h3>例：山姆以每秒 20 米的速度竖直向上抛出一个球，2 秒后它飞了多高？</h3>

	<p>山姆用这个包含重力影响的特殊公式：</p>
	<p class="mc-orig-center mc-orig-large">高度 <em>=</em> 速度 × 时间 − (1/2) × 9.8 × 时间<sup>2</sup></p>
	<p>山姆代入速度每秒 20 米和时间 2 秒：</p>
	<p class="mc-orig-center mc-orig-large">高度 <em>=</em> 20 × 2 − (1/2) × 9.8 × 2<sup>2</sup></p>
	<p>现在开始计算！</p>
	<div class="mc-orig-two"> <span class="mc-orig-lt">从下式开始：</span><span class="mc-orig-rt">20 × 2 − (1/2) × 9.8 × 2<sup>2</sup></span><span class="mc-orig-lt"> 括号优先：</span><span class="mc-orig-rt">20 × 2 − <span class="mc-orig-hilite">0.5</span> × 9.8 × 2<sup>2</sup></span><span class="mc-orig-lt">然后指数（2<sup>2</sup>=4）：</span><span class="mc-orig-rt">20 × 2 − 0.5 × 9.8 × <span class="mc-orig-hilite">4</span></span><span class="mc-orig-lt">然后乘法：</span><span class="mc-orig-rt"><span class="mc-orig-hilite">40</span> − <span class="mc-orig-hilite">19.6</span></span><span class="mc-orig-lt">相减，完成！</span><span class="mc-orig-rt"><b><span class="mc-orig-hilite">20.4</span></b></span></div>

<p><b>2 秒后球达到了 20.4 米</b></p>
</div>

<h2>指数的指数……</h2>

<p>这个例子呢？</p>
<p class="mc-orig-largest mc-orig-center">4<sup>3<sup>2</sup></sup></p>
<p>指数比较特殊：<b>它们从上往下算</b>（先算最上面的指数）。所以这样计算：</p>

<div class="mc-orig-simple-table" style="display:table; margin-left:auto; margin-right:auto;">
	<table style="border: 0; margin:auto;">
		<tr>
			<td style="text-align:right;">从下式开始：</td>
			<td>&nbsp;</td>
			<td style="text-align:center;"><span class="mc-orig-large">4<sup>3<sup>2</sup></sup></span></td>
		</tr>
		<tr>
			<td style="text-align:right;">3<sup>2</sup> <em>=</em> 3×3：</td>
			<td>&nbsp;</td>
			<td style="text-align:center;"><span class="mc-orig-large">4<sup>9</sup></span></td>
		</tr>
		<tr>
			<td style="text-align:right;">4<sup>9</sup> <em>=</em> 4×4×4×4×4×4×4×4×4：</td>
			<td>&nbsp;</td>
			<td class="mc-orig-large mc-orig-center">262144</td>
		</tr>
	</table>
</div>
<p>所以 4<sup>3<sup>2</sup></sup> <em>=</em> 4<sup>(3<sup>2</sup>)</sup>，不是 (4<sup>3</sup>)<sup><sup>2</sup></sup></p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-gap"></div>
<p><i><b>最后，开头那个例子呢？</b></i></p>
<div class="mc-orig-two"> <span class="mc-orig-lt">从下式开始：</span><span class="mc-orig-rt">7 + (6 × 5<sup>2</sup> + 3)</span><span class="mc-orig-lt"><i>括号</i>优先，然后<i>指数</i>：</span><span class="mc-orig-rt">7 + (6 × <span class="mc-orig-hilite">25</span> + 3)</span><span class="mc-orig-lt">然后<i>乘</i>：</span><span class="mc-orig-rt">7 + (<span class="mc-orig-hilite">150</span> + 3)</span><span class="mc-orig-lt">然后<i>加</i>：</span><span class="mc-orig-rt">7 + (<span class="mc-orig-hilite">153</span>)</span><span class="mc-orig-lt"><i>括号</i>算完：</span><span class="mc-orig-rt">7 + 153</span><span class="mc-orig-lt">最后一个运算是<i>加</i>：</span><span class="mc-orig-rt"><b><span class="mc-orig-hilite">160</span></b></span></div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=297&amp;site=1&amp;qs=297_1566_1572_298_1568_381_1570_3854_3855_383" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1566&amp;site=1&amp;qs=297_1566_1572_298_1568_381_1570_3854_3855_383" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1572&amp;site=1&amp;qs=297_1566_1572_298_1568_381_1570_3854_3855_383" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=298&amp;site=1&amp;qs=297_1566_1572_298_1568_381_1570_3854_3855_383" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1568&amp;site=1&amp;qs=297_1566_1572_298_1568_381_1570_3854_3855_383" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=381&amp;site=1&amp;qs=297_1566_1572_298_1568_381_1570_3854_3855_383" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1570&amp;site=1&amp;qs=297_1566_1572_298_1568_381_1570_3854_3855_383" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3854&amp;site=1&amp;qs=297_1566_1572_298_1568_381_1570_3854_3855_383" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3855&amp;site=1&amp;qs=297_1566_1572_298_1568_381_1570_3854_3855_383" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=383&amp;site=1&amp;qs=297_1566_1572_298_1568_381_1570_3854_3855_383" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/operations-order-calculator.html" target="_blank" rel="noopener">运算次序计算器</a></li>
<li><a href="https://www.mathsisfun.com/games/make-the-number.html" target="_blank" rel="noopener">凑数游戏</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 3 项先打开数学乐原文。</p>
</div>
