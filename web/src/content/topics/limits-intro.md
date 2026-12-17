---
id: limits-intro
title: 极限入门
faithful: true
seo_title: "极限是什么？趋近思想、左右两侧与无穷大 + 图示与动画讲解"
section: calculus
chapter: limits
category: 微积分
level: 高中
summary: "有时不能直接算出某个值，但可以看它「越来越接近」什么；这种「趋近」的想法就是极限。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "当 x 越来越接近 1，(x² − 1)/(x − 1) 越来越接近多少？"
    answer: "2"
    note: "从两侧代入 x=0.99999 或 x=1.00001，结果都接近 2。"
  - question: "lim x→10 x/2 等于多少？"
    answer: "5"
    note: "10 ÷ 2 = 5；即使已经知道值，极限也照样可以用。"
  - question: "当 x 越来越大，1/x 越来越接近多少？"
    answer: "0"
    note: "x=10000 时 1/x=0.00010，越来越接近 0。"
exercises:
  - kind: concept
    question: "x 趋于 1 时，(x² − 1)/(x − 1) 的极限是多少？"
    options:
      - "2"
      - "0"
      - "1"
      - "不存在"
    answer: 0
    hint: "从两侧靠近 1 时，式子的值都靠近 2。"
    note: "x 越来越接近 1 时，式子的值越来越接近 2。"
  - kind: calc
    question: "当 x=0.9999 时，(x² − 1)/(x − 1) 约等于多少？"
    options:
      - "1.9999"
      - "2.0001"
      - "0"
      - "1"
    answer: 0
    hint: "原页表格里 x=0.9999 对应的值。"
    note: "表中 x=0.9999 时结果为 1.99990。"
  - kind: transfer
    question: "为什么 x=1 时不能直接代入 (x² − 1)/(x − 1)？"
    options:
      - "代入会得到 0/0，是「不定式」"
      - "代入会得到 2"
      - "代入会得到 1"
      - "因为分母是负数"
    answer: 0
    hint: "(1² − 1) 和 (1 − 1) 都是 0。"
    note: "0/0 没有确定的值（不定式），所以要换一种方式来回答。"
checks:
  - label: "x=0.5 时 (x²−1)/(x−1) 的值"
    value: "((1/2)**2-1)/(1/2-1)"
    expect: "3/2"
  - label: "x=1.5 时 (x²−1)/(x−1) 的值"
    value: "((3/2)**2-1)/(3/2-1)"
    expect: "5/2"
  - label: "x=0.999 时接近 2"
    value: "((999/1000)**2-1)/(999/1000-1)"
    expect: "1999/1000"
  - label: "lim x→10 x/2"
    value: "10/2"
    expect: 5
  - label: "x=10000 时 1/x"
    value: "1/10000"
    expect: "1/10000"
updated: "2026-12-17"
---

<h2>趋近……</h2>

<p>有时候我们不能直接算出某个东西……但当我们越来越靠近它时，我们<b>能</b>看出它应该是多少！</p>

<div class="mc-orig-example">
	<h3>例：</h3>

	<div class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"> <em>(x<sup>2</sup> − 1)</em> <strong>(x − 1)</strong> </span></div>
<p>让我们算一算 x=1 时的情况：</p>
<div class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"> <em>(1<sup>2 </sup>− 1)</em> <strong>(1 − 1)</strong> </span> = <span class="mc-orig-intbl"> <em>(1 − 1)</em> <strong>(1 − 1)</strong> </span> = <span class="mc-orig-intbl"> <em>0</em> <strong>0</strong> </span></div>
</div>

<p>现在 0/0 是个麻烦！我们其实不知道 0/0 的值（它是「不定式」），所以我们需要另一种办法来回答这个问题。</p>
<p>所以与其试着算出 x=1 时的值，不如试试<b>越来越靠近</b>它：</p>

<div class="mc-orig-example">
	<h3>例（续）：</h3>

	<div class="mc-orig-beach">

	<table style="border: 0; margin:auto;">
		<tr style="text-align:right;">
			<td class="mc-orig-larger">x</td>
			<td style="width:30px;">&nbsp;</td>
			<td class="mc-orig-larger"><span class="mc-orig-intbl"> <em>(x<sup>2</sup> − 1)</em> <strong>(x − 1)</strong> </span></td>
		</tr>
		<tr style="text-align:right;">
			<td>0.5</td>
			<td>&nbsp;</td>
			<td>1.50000</td>
		</tr>
		<tr style="text-align:right;">
			<td>0.9</td>
			<td>&nbsp;</td>
			<td>1.90000</td>
		</tr>
		<tr style="text-align:right;">
			<td>0.99</td>
			<td>&nbsp;</td>
			<td>1.99000</td>
		</tr>
		<tr style="text-align:right;">
			<td>0.999</td>
			<td>&nbsp;</td>
			<td>1.99900</td>
		</tr>
		<tr style="text-align:right;">
			<td>0.9999</td>
			<td>&nbsp;</td>
			<td>1.99990</td>
		</tr>
		<tr style="text-align:right;">
			<td>0.99999</td>
			<td>&nbsp;</td>
			<td>1.99999</td>
		</tr>
		<tr style="text-align:right;">
			<td>...</td>
			<td>&nbsp;</td>
			<td>...</td>
		</tr>
	</table>
</div>

<p>现在我们看到：当 x 越来越接近 1 时，<span class="mc-orig-intbl"> <em>(x<sup>2</sup>−1)</em> <strong>(x−1)</strong> </span> 也越来越<b>接近 2</b></p>
</div>

<p>现在我们面对一个有趣的情况：</p>
<ul>
	<li>当 x=1 时，我们不知道答案（它是<b>不确定的</b>）</li>
	<li>但我们能看出它<b>将要成为 2</b></li>
</ul>
<p>我们想回答「2」却办不到，于是数学家就用一个特别的词「极限」，把正在发生的事准确地说出来。</p>
<p class="mc-orig-center mc-orig-larger">当 x 趋近 1 时，<span class="mc-orig-intbl"> <em>(x<sup>2</sup>−1)</em> <strong>(x−1)</strong> </span> 的<b>极限</b>是<b> 2</b></p>
<p>用符号写出来就是：</p>
<p class="mc-orig-center mc-orig-large"><span class="mc-orig-lim"><em>lim</em><strong>x→1</strong></span><span class="mc-orig-intbl"><em>x<sup>2</sup>−1</em><strong>x−1</strong></span> = 2</p>
<p>所以它是一种特别的说法：<i>「先不管走到那里时发生什么，只是当我们越来越靠近时，答案就越来越接近 2」</i></p>

	<table style="border: 0; margin:auto;">
		<tr>
			<td style="text-align:right;">
<p>画成图就像这样：</p>
<p>所以说实话，我们<b>说不出 x=1 时的值是多少。</b></p>
<p>但我们<b>能</b>说：当我们趋近 1 时，<b>极限是 2。</b></p></td>
			<td style="text-align:right;">&nbsp;</td>
			<td><img src="/images/calculus/graph-x2-1-x-1.svg" alt="带洞的图" height="147" width="137"></td>
		</tr>
	</table>

<h2>两边都试一试！</h2>

<div style="float:left; margin: 0 10px 5px 0;">
<div class="mc-mif-widget" data-mif-widget="limit-runner"></div>
</div>
<p>这就像往山上跑，跑到跟前却发现路<b>神奇地「不见了」……</b></p>
<p>……但如果我们只检查一边，谁知道另一边会发生什么？</p>
<p>所以我们需要<b>从两个方向</b>都试一试，才能确定它「应该在哪里」！</p>
<div style="clear:both"></div>

<div class="mc-orig-example">
	<h3>例（续）</h3>

	<p>那么，让我们从另一边试试：</p>
	<div class="mc-orig-beach">

	<table style="border: 0; margin:auto;">
		<tr style="text-align:right;">
			<td class="mc-orig-larger">x</td>
			<td>&nbsp;</td>
			<td class="mc-orig-larger"><span class="mc-orig-intbl"> <em>(x<sup>2</sup> − 1)</em> <strong>(x − 1)</strong> </span></td>
		</tr>
		<tr style="text-align:right;">
			<td>1.5</td>
			<td>&nbsp;</td>
			<td>2.50000</td>
		</tr>
		<tr style="text-align:right;">
			<td>1.1</td>
			<td>&nbsp;</td>
			<td>2.10000</td>
		</tr>
		<tr style="text-align:right;">
			<td>1.01</td>
			<td>&nbsp;</td>
			<td>2.01000</td>
		</tr>
		<tr style="text-align:right;">
			<td>1.001</td>
			<td>&nbsp;</td>
			<td>2.00100</td>
		</tr>
		<tr style="text-align:right;">
			<td>1.0001</td>
			<td>&nbsp;</td>
			<td>2.00010</td>
		</tr>
		<tr style="text-align:right;">
			<td>1.00001</td>
			<td>&nbsp;</td>
			<td>2.00001</td>
		</tr>
		<tr style="text-align:right;">
			<td>...</td>
			<td>&nbsp;</td>
			<td>...</td>
		</tr>
	</table>
</div>

<p>同样奔向 2，所以没问题</p>
</div>

<h2>从不同方向得到不同结果时</h2>

<p style="float:right; margin: 0 0 5px 10px; border: 1px solid blue;"><img src="/images/calculus/discontinuous-function.svg" alt="不连续函数" height="298" width="317"></p>
<p>如果一个函数 <b>f(x)</b> 中间有个「断口」，像这样：</p>
<p class="mc-orig-center mc-orig-large">在「a」处极限不存在</p>
<p><b>我们说不出「a」处的值是多少</b>，因为有两个互相竞争的答案：</p>
<ul>
	<li>从左边来是 3.8，</li>
	<li>从右边来是 1.3</li>
</ul>
<p>但我们可以用特别的「−」或「+」号（如图中所示）来定义单侧极限：</p>
<ul>
	<li><b>左极限</b>（−）是 3.8</li>
	<li><b>右极限</b>（+）是 1.3</li>
</ul>
<p>而普通的极限<b>「不存在」</b></p>

<h2>极限只用于难搞的函数吗？</h2>

<p>就算我们<b>已经知道走到那里时的值</b>，也可以用极限！没人说过极限只用于难搞的函数。</p>

<div class="mc-orig-example">
	<h3>例：</h3>

	<p class="mc-orig-center mc-orig-large"><span class="mc-orig-lim"><em>lim</em><strong>x→10</strong></span><span class="mc-orig-intbl"><em>x</em><strong>2</strong></span> = 5</p>
	<p>我们非常清楚 10/2 = 5，但如果想用，极限照样可以用！</p>
</div>

<h2>趋近无穷大</h2>

<p style="float:left; margin: 0 10px 5px 0;"><img src="/images/sets/infinity.svg" alt="无穷大" height="80" width="198"></p>
<p><a href="https://www.mathsisfun.com/numbers/infinity.html" target="_blank" rel="noopener">无穷大</a>是一个非常特别的概念。我们知道到不了它，但我们仍然可以试着算出含有无穷大的函数值。</p>

<h3>让我们从一个有趣的例子开始。</h3>

<div class="simple">
	<table style="border: 0; margin:auto;">
		<tr>
			<td class="mc-orig-larger">问题：<span class="mc-orig-intbl"><em>1</em><strong><span class="mc-orig-times">∞</span></strong> </span> 的值是多少？</td>
		</tr>
	</table><br>
	<table style="border: 0; margin:auto;">
		<tr>
			<td class="mc-orig-large">答案：我们不知道！</td>
		</tr>
	</table>
</div>

<p class="mc-orig-center mc-orig-large">&nbsp;</p>

<h3>为什么我们不知道？</h3>

<p>最简单的理由是：无穷大不是数，而是一个想法。</p>
<p>所以 <span class="mc-orig-intbl"><em>1</em><strong><span class="mc-orig-times">∞</span></strong> </span> 有点像说 <span class="mc-orig-intbl"> <em>1</em> <strong>美丽</strong> </span> 或 <span class="mc-orig-intbl"> <em>1</em> <strong>高</strong> </span>。</p>
<p>也许我们可以说 <span class="mc-orig-intbl"><em>1</em><strong><span class="mc-orig-times">∞</span></strong> </span>= 0，……但那也是个问题：如果我们把 1 切成无穷多份、每份最后都是 0，那 1 去哪儿了？</p>
<p class="mc-orig-center">事实上 <span class="mc-orig-intbl"><em>1</em><strong><span class="mc-orig-times">∞</span></strong> </span> 已知是<b>无定义的</b>。</p>

<h3>但我们可以趋近它！</h3>

<p>所以与其试着算出无穷大时的值（因为我们得不到合理的答案），不如试试越来越大的 x 值：</p>
<p style="float:right; margin: 0 0 5px 10px;"><img src="/images/sets/function-reciprocal-pos.svg" alt="1/x 的图" height="163" width="266"></p>

	<table style="border: 0; margin:auto;">
		<tr style="text-align:right;">
			<td style="width:150px;"><b>x</b></td>
			<td style="width:150px;"><b><span class="mc-orig-intbl"> <em>1</em> <strong>x</strong> </span></b></td>
		</tr>
		<tr style="text-align:right;">
			<td style="width:150px;">1</td>
			<td style="width:150px;">1.00000</td>
		</tr>
		<tr style="text-align:right;">
			<td style="width:150px;">2</td>
			<td style="width:150px;">0.50000</td>
		</tr>
		<tr style="text-align:right;">
			<td style="width:150px;">4</td>
			<td style="width:150px;">0.25000</td>
		</tr>
		<tr style="text-align:right;">
			<td style="width:150px;">10</td>
			<td style="width:150px;">0.10000</td>
		</tr>
		<tr style="text-align:right;">
			<td style="width:150px;">100</td>
			<td style="width:150px;">0.01000</td>
		</tr>
		<tr style="text-align:right;">
			<td style="width:150px;">1,000</td>
			<td style="width:150px;">0.00100</td>
		</tr>
		<tr style="text-align:right;">
			<td style="width:150px;">10,000</td>
			<td style="width:150px;">0.00010</td>
		</tr>
	</table>
<p>现在我们看到：当 x 越来越大，<b><span class="mc-orig-intbl"> <em>1</em> <strong>x</strong> </span></b> 趋向 0</p>
<p>现在我们面对一个有趣的情况：</p>
<ul>
	<li>我们说不出 x 到达无穷大时会发生什么</li>
	<li>但我们能看出 <b><span class="mc-orig-intbl"> <em>1</em> <strong>x</strong> </span></b> <b>正在趋向 0</b></li>
</ul>
<p>我们想回答「0」却办不到，于是数学家就用一个特别的词「极限」，把正在发生的事准确地说出来。</p>
<p class="mc-orig-center mc-orig-larger">当 x 趋近无穷大时，<b><span class="mc-orig-intbl"> <em>1</em> <strong>x</strong> </span></b> 的<b>极限</b>是<b> 0</b></p>
<p>写成这样：</p>
<p class="mc-orig-center mc-orig-large"><span class="mc-orig-lim"><em>lim</em><strong>x→∞</strong></span><span class="mc-orig-intbl"><em>1</em><strong>x</strong></span> = 0</p>
<p>换句话说：</p>
<p class="mc-orig-center mc-orig-large">当 x 趋近无穷大时，<b><span class="mc-orig-intbl"> <em>1</em> <strong>x</strong> </span></b> 趋近 0</p>
<p class="mc-orig-center mc-orig-large">&nbsp;</p>
<div class="mc-orig-def">
<p class="mc-orig-center mc-orig-large"><i>当你看到「极限」，就想「趋近」</i></p>
</div>

<p class="mc-orig-center mc-orig-large">&nbsp;</p>
<p>这是一种数学说法：<i>「我们说的不是 x=<span class="mc-orig-times">∞</span> 的时候，但我们知道随着 x 变大，答案会越来越接近 <b>0</b>」</i>。</p>
<p class="mc-orig-center">更多内容见 <a href="https://www.mathsisfun.com/calculus/limits-infinity.html" target="_blank" rel="noopener">趋向无穷大的极限</a>。</p>

<h2>求解！</h2>

<p>到目前为止我们有点偷懒，只是说某个极限等于某个值，因为看起来它正朝着那儿去。</p>
<p>这可不够好！更多内容见 <a href="https://www.mathsisfun.com/calculus/limits-evaluating.html" target="_blank" rel="noopener">求极限</a>。</p>
<p>&nbsp;</p>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=6760&amp;site=1&amp;qs=6760_6761_6762_6763_6764_6765_6766_6767_6768_6769" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6761&amp;site=1&amp;qs=6760_6761_6762_6763_6764_6765_6766_6767_6768_6769" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6762&amp;site=1&amp;qs=6760_6761_6762_6763_6764_6765_6766_6767_6768_6769" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6763&amp;site=1&amp;qs=6760_6761_6762_6763_6764_6765_6766_6767_6768_6769" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6764&amp;site=1&amp;qs=6760_6761_6762_6763_6764_6765_6766_6767_6768_6769" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6765&amp;site=1&amp;qs=6760_6761_6762_6763_6764_6765_6766_6767_6768_6769" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6766&amp;site=1&amp;qs=6760_6761_6762_6763_6764_6765_6766_6767_6768_6769" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6767&amp;site=1&amp;qs=6760_6761_6762_6763_6764_6765_6766_6767_6768_6769" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6768&amp;site=1&amp;qs=6760_6761_6762_6763_6764_6765_6766_6767_6768_6769" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6769&amp;site=1&amp;qs=6760_6761_6762_6763_6764_6765_6766_6767_6768_6769" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/calculus/limits-evaluating.html" target="_blank" rel="noopener">求极限</a></li>
<li><a href="/topics/calculus/">微积分索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/calculus/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：「求极限」本站尚未收录，先打开数学乐原文；「微积分索引」进本站对应页面（旁附原文链接）。</p>
</div>
