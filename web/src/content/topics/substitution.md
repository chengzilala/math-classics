---
id: substitution
title: 代入求值
faithful: true
seo_title: "代入求值（代数中的代入）：把数字放到字母的位置上，图文讲解 + 在线练习"
section: algebra
chapter: algebra-basics
category: 代数
level: 初中
summary: "「代入」的意思是把一个东西放到另一个东西的位置上；在代数里，代入就是把数字放到字母的位置上。"
interaction: substitution
interaction_note: "拖动滑块改变字母的值，看式子 2x + 3 的值怎样变化。"
examples:
  - question: "当 x = 2 时，10/x + 4 等于多少？"
    answer: "9"
    note: "把「2」放到「x」的位置上：10/2 + 4 = 5 + 4 = 9。"
  - question: "当 x = 5 时，x + x/2 等于多少？"
    answer: "7.5"
    note: "把「5」放到「x」的位置上：5 + 5/2 = 5 + 2.5 = 7.5。"
  - question: "如果 x = 3 且 y = 4，那么 x² + xy 等于多少？"
    answer: "21"
    note: "把「3」放到「x」的位置上，把「4」放到「y」的位置上：3² + 3×4 = 3×3 + 12 = 21。"
  - question: "如果 x = −2，那么 1 − x + x² 等于多少？"
    answer: "7"
    note: "把「(−2)」放到「x」的位置上：1 − (−2) + (−2)² = 1 + 2 + 4 = 7。"
exercises:
  - kind: concept
    question: "在代数里，「代入」是什么意思？"
    options:
      - "把数字放到字母的位置上"
      - "把字母删掉"
      - "把式子变长"
      - "只计算加法"
    answer: 0
    hint: "「代入」就是把一个东西放到另一个东西的位置上。"
    note: "代入就是把数字放到字母的位置上。"
  - kind: calc
    question: "如果 x = 3 且 y = 4，那么 x² + xy 等于多少？"
    options:
      - "21"
      - "19"
      - "15"
      - "12"
    answer: 0
    hint: "把 3 放到 x 的位置、4 放到 y 的位置：3² + 3×4。"
    note: "3×3 + 12 = 21。"
  - kind: transfer
    question: "如果 x = −2，那么 1 − x + x² 等于多少？"
    options:
      - "7"
      - "1"
      - "−5"
      - "5"
    answer: 0
    hint: "负数代入时加括号：(−2)² = 4，− (−2) = +2。"
    note: "1 − (−2) + (−2)² = 1 + 2 + 4 = 7。"
checks:
  - label: "x = 2 时，10/x + 4"
    value: "10/2 + 4"
    expect: "9"
  - label: "x = 5 时，x + x/2"
    value: "5 + 5/2"
    expect: "7.5"
  - label: "x = 3、y = 4 时，x² + xy"
    value: "3**2 + 3*4"
    expect: "21"
  - label: "x = 3 时的 x²"
    value: "3**2"
    expect: "9"
  - label: "x = −2 时，1 − x + x²"
    value: "1 - (-2) + (-2)**2"
    expect: "7"
  - label: "(−2) 的平方"
    value: "(-2)**2"
    expect: "4"
  - label: "−2 的平方（无括号）"
    value: "-2**2"
    expect: "-4"
  - label: "6 − (−3)"
    value: "6 - (-3)"
    expect: "9"
  - label: "3 × (−2)"
    value: "3 * (-2)"
    expect: "-6"
updated: "2026-12-16"
---

<p class="mc-orig-center"><i>「代入」的意思是把一个东西放到另一个东西的位置上。</i></p>

<h2>代入</h2>

<p>在代数里，「代入」的意思是：把数字放到字母的位置上：</p>
<div class="mc-orig-simple-table" style="display:table; margin-left:auto; margin-right:auto;">
	<table style="border: 0; margin:auto;">
		<tr>
			<td><img src="/images/style/right-arrow.gif" alt="右箭头" height="46" width="46"></td>
			<td>当我们有：</td>
			<td class="mc-orig-huge">x − 2</td>
		</tr>
		<tr>
			<td><img src="/images/style/right-arrow.gif" alt="右箭头" height="46" width="46"></td>
			<td>而且我们知道 <b>x=6</b>……</td>
			<td><br>
</td>
		</tr>
		<tr>
			<td><img src="/images/style/right-arrow.gif" alt="右箭头" height="46" width="46"></td>
			<td>……那么我们可以把 6 <b>代入</b> <b>x</b> 的位置：&nbsp;</td>
			<td class="mc-orig-huge">6 − 2 = 4</td>
		</tr>
	</table>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
	<h3>例：当 x=2 时，<b><span class="mc-orig-f"><u>10</u><em>x</em></span> + 4</b> 是多少？</h3>

	<p>把「2」放到「x」的位置上：</p>
	<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>10</u><em><span class="mc-orig-hilite">2</span></em></span> + 4 = 5 + 4 = <b>9</b></p>
</div>

<div class="mc-orig-example">
	<h3 class="mc-orig-larger">例：当 x=5 时，<b>x + <span class="mc-orig-f"><u>x</u><em>2</em></span></b> 是多少？</h3>

	<p class="mc-orig-float-rt"><img src="/images/algebra/substitution.svg" alt="表达式 x + x/2，把 x 换成 5 后变成 5 + 5/2" height="130" width="167"><br></p>
	<p>把「5」放到「x」的位置上：</p>
	<p class="mc-orig-center mc-orig-large"><span class="mc-orig-hilite">5</span> + <span class="mc-orig-f"><u><span class="mc-orig-hilite">5</span></u><em>2</em></span> = 5 + 2.5 = <b>7.5</b></p>
</div>

<div class="mc-orig-example">
	<h3>例：如果 x=3 且 y=4，那么 <b>x<sup>2</sup> + xy</b> 是多少？</h3>

	<p>把「3」放到「x」的位置上，把「4」放到「y」的位置上：</p>
	<p class="mc-orig-center mc-orig-large"><span class="mc-orig-hilite">3</span><sup>2</sup> + <span class="mc-orig-hilite">3</span>×<span class="mc-orig-hilite">4</span> = 3×3 + 12 = <b>21</b></p>
</div>

<div class="mc-orig-example">
	<h3>例：如果 x=3（但我们不知道「y」），那么 <b>x<sup>2</sup> + xy</b> 是多少？</h3>

	<p>把「3」放到「x」的位置上：</p>
	<p class="mc-orig-center mc-orig-large"><span class="mc-orig-hilite">3</span><sup>2</sup> + <span class="mc-orig-hilite">3</span>y = <b>9 + 3y</b></p>
	<p class="mc-orig-center">（最多只能算到这里）</p>
</div>

<div class="mc-orig-indent50px"></div>
<p>正如上一个例子所示，我们不一定总能得到一个数字答案，有时只是一个更简单的式子。</p>

<h2>负数</h2>

<div class="mc-orig-tip">
<p>当我们代入负数时，最好在它们外面加上 ()，这样计算才不会出错。</p>
<p class="mc-orig-center"><b>(−2)<sup>2</sup></b> = (−2) × (−2) = <b>+4</b></p>
<p>没有括号时，<b>−2<sup>2</sup></b> 表示 −(2 × 2) = <b>−4</b>，不是 +4</p>
</div>

<div class="mc-orig-example">
	<h3>例：如果 x = <b>−2</b>，那么 <b>1 − x + x<sup>2</sup></b> 是多少？</h3>

	<p>把「(−2)」放到「x」的位置上：</p>
	<p class="mc-orig-center mc-orig-large"><span class="mc-orig-larger"><b>1 −</b> </span><span class="mc-orig-hilite"><b>(−2)</b></span><span class="mc-orig-larger"><b> +</b> </span><span class="mc-orig-hilite"><b>(−2)</b></span><span class="mc-orig-larger"><b><sup>2</sup></b></span> <span class="mc-orig-large">= 1 + 2 + 4 = 7</span></p>
</div>

<p>在上一个例子里：</p>
<ul>
	<li><b>− (−2)</b> 变成了 <b>+2</b></li>
	<li><b>(−2)<sup>2</sup></b> 变成了 <b>+4</b></li>
</ul>
<p>这是因为这些特殊规则：</p>

<div class="mc-orig-simple-table" style="display:table; margin-left:auto; margin-right:auto;">
	<table style="border-spacing: 3px;">
		<tr>
			<td>&nbsp;</td>
			<th scope="col">规则</th>
			<th scope="col" class="mc-orig-center"><a href="https://www.mathsisfun.com/positive-negative-integers.html" target="_blank" rel="noopener">加或<br>
减</a></th>
			<th scope="col" class="mc-orig-center">&nbsp;</th>
			<th scope="col" class="mc-orig-center"><a href="https://www.mathsisfun.com/multiplying-negatives.html" target="_blank" rel="noopener">乘或<br>
除</a></th>
		</tr>
		<tr>
			<td rowspan="2"><img src="/images/style/plus.gif" alt="加号" height="44" width="43"></td>
			<td rowspan="2">两个相同的符号变成<b>正号</b></td>
			<td class="mc-orig-center">3+(+2) = 3<b> +</b> 2 = 5</td>
			<td class="mc-orig-center">&nbsp;</td>
			<td class="mc-orig-center">3 × 2 = 6</td>
		</tr>
		<tr>
			<td class="mc-orig-center">6−(−3) = 6<b> +</b> 3 = 9</td>
			<td class="mc-orig-center">&nbsp;</td>
			<td class="mc-orig-center">(−3) × (−2) = 6</td>
		</tr>
		<tr>
			<td>&nbsp;</td>
			<td>&nbsp;</td>
			<td class="mc-orig-center">&nbsp;</td>
			<td class="mc-orig-center">&nbsp;</td>
			<td class="mc-orig-center">&nbsp;</td>
		</tr>
		<tr>
			<td rowspan="2"><img src="/images/style/minus.gif" alt="减号" height="44" width="44"></td>
			<td rowspan="2">两个不同的符号变成<b>负号</b> &nbsp;</td>
			<td class="mc-orig-center">7+(−2) = 7 <b>−</b> 2 = 5</td>
			<td class="mc-orig-center">&nbsp;</td>
			<td class="mc-orig-center">3 × (−2) = −6</td>
		</tr>
		<tr>
			<td class="mc-orig-center">8−(+2) = 8 <b>−</b> 2 = 6</td>
			<td class="mc-orig-center">&nbsp;</td>
			<td class="mc-orig-center">(−3) × 2 = −6</td>
		</tr>
	</table>
</div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1573&amp;site=1&amp;qs=1573_1574_299_300_1575_1576_2328_1577_2329_2330" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1574&amp;site=1&amp;qs=1573_1574_299_300_1575_1576_2328_1577_2329_2330" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=299&amp;site=1&amp;qs=1573_1574_299_300_1575_1576_2328_1577_2329_2330" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=300&amp;site=1&amp;qs=1573_1574_299_300_1575_1576_2328_1577_2329_2330" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1575&amp;site=1&amp;qs=1573_1574_299_300_1575_1576_2328_1577_2329_2330" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1576&amp;site=1&amp;qs=1573_1574_299_300_1575_1576_2328_1577_2329_2330" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2328&amp;site=1&amp;qs=1573_1574_299_300_1575_1576_2328_1577_2329_2330" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1577&amp;site=1&amp;qs=1573_1574_299_300_1575_1576_2328_1577_2329_2330" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2329&amp;site=1&amp;qs=1573_1574_299_300_1575_1576_2328_1577_2329_2330" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2330&amp;site=1&amp;qs=1573_1574_299_300_1575_1576_2328_1577_2329_2330" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/introduction-multiply.html" target="_blank" rel="noopener">代数入门——乘法</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 2 项先打开数学乐原文。</p>
</div>
