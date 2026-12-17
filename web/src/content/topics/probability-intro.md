---
id: probability-intro
title: 概率入门
faithful: true
seo_title: "概率是什么？抛硬币、掷骰子、样本空间与事件图文讲解"
section: data
chapter: probability
category: 数据
level: 初中
summary: "概率描述一件事发生的可能性有多大；它等于「可能发生的方式数 ÷ 所有可能结果数」，总在 0 到 1 之间。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "掷一枚骰子，掷出「4」的概率是多少？"
    answer: "1/6"
    note: "能发生的方式数：1（只有 1 个面是 4）；所有可能结果数：6。"
  - question: "袋里有 5 个弹珠：4 蓝 1 红，随手取到蓝色弹珠的概率是多少？"
    answer: "4/5 = 0.8"
    note: "能发生的方式数：4（有 4 个蓝的）；所有可能结果数：5。"
  - question: "抛一枚硬币 100 次，按概率「预期」会有多少次正面？"
    answer: "50 次"
    note: "正面概率是 ½，所以预期 50 次正面；实际可能是 48 或 55 等，但大多接近 50。"
exercises:
  - kind: concept
    question: "概率的取值总在什么范围里？"
    options:
      - "0 到 1 之间"
      - "−1 到 1 之间"
      - "1 到 100 之间"
      - "任意数"
    answer: 0
    hint: "想想概率线：0 是不可能，1 是必然。"
    note: "概率总是在 0 和 1 之间。"
  - kind: calc
    question: "掷一枚骰子，掷出 6 的概率是多少？"
    options:
      - "1/6"
      - "1/2"
      - "6/1"
      - "0"
    answer: 0
    hint: "能发生的方式数是 1，所有可能结果是 6。"
    note: "1 ÷ 6 = 1/6。"
  - kind: transfer
    question: "抛一枚硬币一次，样本空间 S 是什么？"
    options:
      - "{H, T}"
      - "{1, 2, 3, 4, 5, 6}"
      - "{H}"
      - "{T}"
    answer: 0
    hint: "样本空间是把所有可能结果都列出来。"
    note: "硬币可能是正面或反面，所以 S = {H, T}。"
checks:
  - label: "掷出「4」的概率"
    value: "1/6"
    expect: "1/6"
  - label: "取到蓝色弹珠的概率"
    value: "4/5"
    expect: "4/5"
  - label: "两枚骰子出现对子的概率"
    value: "6/36"
    expect: "1/6"
  - label: "抛 100 次预期正面数"
    value: "100/2"
    expect: 50
updated: "2026-12-17"
---

<div class="mc-orig-video"><iframe src="https://www.youtube.com/embed/971cSBHePCQ" title="概率" loading="lazy" allowfullscreen></iframe></div>

<p class="mc-orig-center"><i>某件事有<b>多大可能</b>发生。</i></p>
<p>很多事件无法完全确定地预测。我们能说得最好的，就是它们有多<b>可能</b>发生——这就是概率的思想。</p>

<h3>抛硬币</h3>

<p class="mc-orig-float-lt"><img src="/images/data/coin-head-tail.svg" alt="正反面的硬币" height="129" width="144"></p>
<p>抛一枚硬币时，有两种可能的结果：</p>
<p class="mc-orig-center mc-orig-larger">正面（H）或<br>
反面（T）</p>
<p>另外：</p>
<div style="clear: both;"></div>
<ul>
	<li>硬币落在<b>正面</b>的概率是 <span class="mc-orig-large">½</span></li>
	<li>硬币落在<b>反面</b>的概率是 <span class="mc-orig-large">½</span></li>
</ul>
<div class="mc-orig-gap"></div>

<h3>掷骰子</h3>

<p class="mc-orig-float-lt"><img src="/images/geometry/pair-dice2.svg" alt="一对骰子" height="108" width="197"></p>
<p>掷一枚单独的<a href="https://www.mathsisfun.com/geometry/fair-dice.html" target="_blank" rel="noopener">骰子</a>时，有六种可能结果：<b>1、2、3、4、5、6</b>。</p>
<p>其中任何一个的概率都是 <span class="mc-orig-f"><u>1</u><em>6</em></span></p>

<h2>概率</h2>

<p>一般地：</p>
<div class="mc-orig-def">
<p class="mc-orig-center mc-orig-larger">某事件发生的概率 = <span class="mc-orig-f"><u>它能发生的方式数</u><em>所有可能结果数</em></span></p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
	<h3>例：掷骰子掷出「4」的机会</h3>

	<p><b>它能发生的方式数：1</b>（只有 1 个面写着「4」）</p>
	<p><b>所有可能结果数：6</b>（总共有 6 个面）</p>
	<p class="mc-orig-center mc-orig-larger">所以概率 = <span class="mc-orig-f"><u>1</u><em>6</em></span></p>
</div>

<div class="mc-orig-example">
	<h3>例：袋里有 5 个弹珠：4 个蓝色，1 个红色。随手取到一个蓝色弹珠的概率是多少？</h3>

	<p><b>它能发生的方式数：4</b>（有 4 个蓝的）</p>
	<p><b>所有可能结果数：5</b>（总共有 5 个弹珠）</p>
	<p class="mc-orig-center mc-orig-larger">所以概率 = <span class="mc-orig-f"><u>4</u><em>5</em></span> = 0.8</p>
</div>

<h2>概率线</h2>

<p>我们可以在<a href="https://www.mathsisfun.com/probability_line.html" target="_blank" rel="noopener">概率线</a>上表示概率：</p>
<p class="mc-orig-center"><img src="/images/data/probability-line.svg" alt="概率线：0 是不可能，0.5 是机会均等，1 是必然" height="223" width="567"></p>
<p class="mc-orig-center mc-orig-large">概率总是在 0 和 1 之间</p>

<h2>概率只是一个指南</h2>

<p>概率不会确切告诉我们会发生什么，它只是一个指南</p>

<div class="mc-orig-example">
	<h3>例：抛一枚硬币 100 次，会出现多少次正面？</h3>

	<p>概率说正面的机会是 <span class="mc-orig-large">½</span>，所以我们可以<b>预期有 50 次正面</b>。</p>
	<p>但真正去试的时候，可能会得到 48 次正面、55 次正面……或者什么都可能，不过大多数情况下会是一个接近 50 的数。</p>
	</div>

<p>了解更多请见<a href="https://www.mathsisfun.com/data/index.html#probability" target="_blank" rel="noopener">概率索引</a>。</p>

<h2>词语</h2>

<p>有些词在概率里有特别的含义：</p>
<div class="mc-orig-words">
<p><b>实验（Experiment）</b>：一个可重复、有一组可能结果的过程。</p>
</div>

<div class="mc-orig-example">
	<p class="mc-orig-float-rt"><img src="/images/geometry/single-die.svg" alt="单个骰子" height="104" width="113"></p>

	<h3>例：掷骰子</h3>

	<p>我们可以一次又一次地掷骰子，所以它是可重复的。</p>
	<p>任意一次投掷的可能结果集合是 {1, 2, 3, 4, 5, 6}</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-words">
<p><b>结果（Outcome）</b>：一个可能的结果。</p>
</div>

<div class="mc-orig-example">
	<div class="mc-orig-float-rt"><img src="/images/geometry/single-die.svg" alt="单个骰子" height="104" width="113"></div>

<h3>例：「6」是掷一次骰子的结果之一。</h3>

</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-words">
<p><b>试验（Trial）</b>：实验的一次执行。</p>
</div>

<div class="mc-orig-example">
	<p class="mc-orig-float-rt"><img src="/images/data/coin-head-tail.svg" alt="正反面的硬币" height="129" width="144"></p>

	<h3>例：我做了一次抛硬币实验。4 次试验后我得到这些结果：</h3>

	<div class="mc-orig-gap"></div>

<div class="mc-orig-simple-table mc-orig-center">

	<table class="mc-orig-center">
		<tr>
			<td><b>结果</b></td>
			<th scope="col">试验 1</th>
			<th scope="col">试验 2</th>
			<th scope="col">试验 3</th>
			<th scope="col">试验 4</th>
		</tr>
		<tr>
			<th scope="col">正面</th>
			<td>✔</td>
			<td>✔</td>
			<td></td>
			<td>✔</td>
		</tr>
		<tr>
			<th scope="col">反面</th>
			<td></td>
			<td></td>
			<td>✔</td>
			<td></td>
		</tr>
	</table>
</div>

<p>三次试验的结果是「正面」，一次试验的结果是「反面」</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-words">
<p><b>样本空间（Sample Space）</b>：一个实验的所有可能结果。</p>
</div>
<p>当我们做<b>一次</b>实验（一次试验）时，可以把<b>所有可能发生的结果</b>列出来。这张表叫做<b>样本空间「S」</b>。</p>
<p>一定要包含<b>每一个可能结果</b>，并且每个<b>只列一次</b>。</p>

<div class="mc-orig-example">
	<div class="mc-orig-float-rt"><img src="/images/data/coin-head-tail.svg" alt="正反面的硬币" height="129" width="144"></div>

<h3>例：抛 1 枚硬币一次</h3>

<p>我们可能得到正面或反面：</p>
<p class="mc-orig-center">样本空间 <b>S</b> = {H, T}</p>
</div>

<div class="mc-orig-example">
	<h3>例：掷 1 枚骰子一次</h3>

	<p class="mc-orig-center">样本空间 <b>S</b> = {1, 2, 3, 4, 5, 6}</p>

</div>

<div class="mc-orig-example">
	<p class="mc-orig-float-rt"><img src="/images/data/cards-hearts.svg" alt="红桃" height="183" width="233"></p>

	<h3>例：从一副牌中选一张牌</h3>

	<p>一副牌有 52 张（不包括大小王）</p>
	<p>所以<b>样本空间就是全部 52 种可能的牌组成的集合</b>：</p>
	<p>样本空间 <b>S</b> = {红桃 A、红桃 2，等等……}</p>
</div>

<div class="mc-orig-gap"></div>

<p>样本空间由样本点组成：</p>
<div class="mc-orig-words">
<p><b>样本点（Sample Point）</b>：只是可能结果中的一个</p>
</div>

<div class="mc-orig-example">
	<h3>例：一副牌</h3>

	<ul>
		<li>梅花 5 是一个样本点</li>
		<li>红桃 K 是一个样本点</li>
	</ul>
	<p>「K」不是一个样本点。有 4 张 K，所以那是 4 个<i>不同</i>的样本点。</p>
	</div>

<div class="mc-orig-example">
	<p class="mc-orig-float-rt"><img src="/images/geometry/single-die.svg" alt="单个骰子" height="104" width="113"></p>

	<h3>例：掷骰子</h3>

	<p>那个样本空间里有 6 个不同的样本点。</p>
	<p class="mc-orig-center"><img src="/images/data/probability-sample-space.svg" alt="概率样本空间" height="125" width="253"></p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-words">
<p><b>事件（Event）</b>：一个实验的<b>一个或多个</b>结果</p>
</div>

<div class="mc-orig-example">
	<h3>例：事件</h3>

	<p>一个事件可以只是一个结果：</p>
	<ul>
		<li>抛硬币时得到反面</li>
		<li>掷骰子掷出「5」</li>
	</ul>
	<p>一个事件也可以包含不止一个结果：</p>
	<ul>
		<li>从一副牌中选一张「K」（4 张 K 中的任意一张）</li>
		<li>掷出「偶数」（2、4 或 6）</li>
	</ul>
	</div>

<h2>把它们串起来</h2>

<p>嘿，让我们用用这些词，这样你就习惯了：</p>

<div class="mc-orig-example">
	<p class="mc-orig-float-rt"><img src="/images/geometry/pair-dice2.svg" alt="一对骰子" height="108" width="197"></p>

	<h3>例：Alex 想看看掷 2 枚骰子时会出现多少次「对子」。</h3>

	<p><b>样本空间</b>是所有可能的<b>结果</b>（36 个样本点）：</p>
	<p class="mc-orig-center">{1,1} {1,2} {1,3} {1,4} ...<br>
...<br>
... {6,3} {6,4} {6,5} {6,6}</p>
	<div class="mc-orig-gap"></div>

<p>Alex 要找的<b>事件</b>是「对子」，即两枚骰子数字相同。它由这 <b>6 个样本点</b>组成：</p>
<p class="mc-orig-center">{1,1} {2,2} {3,3} {4,4} {5,5} 和 {6,6}</p>
<div class="mc-orig-gap"></div>

<p>这是 Alex 的结果：</p>
<div class="mc-orig-simple-table">

	<table style="border: 0; margin:auto;">
		<tr>
			<th scope="col" class="mc-orig-center" >试验</th>
			<th scope="col" class="mc-orig-center" >是对子吗？</th>
		</tr>
		<tr>
			<td style="text-align:center;">{3,4}</td>
			<td style="text-align:center;">否</td>
		</tr>
		<tr>
			<td style="text-align:center;">{5,1}</td>
			<td style="text-align:center;">否</td>
		</tr>
		<tr>
			<td style="text-align:center;">{2,2}</td>
			<td style="text-align:center;"><b>是</b></td>
		</tr>
		<tr>
			<td style="text-align:center;">{6,3}</td>
			<td style="text-align:center;">否</td>
		</tr>
		<tr>
			<td style="text-align:center;">...</td>
			<td style="text-align:center;">...</td>
		</tr>
	</table>
</div>

<p>100 次<b>试验</b>之后，Alex 有 19 次「对子」<b>事件</b>……这和你预期的接近吗？</p>
</div>

<div class="mc-orig-center"><img src="/images/sage/sage-lying.png" alt="盼望着的狗" height="244" width="200"><br>
现在我能得到我的奖励了吗，还是不能？</div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=700&amp;site=1&amp;qs=700_701_702_1475_1476_1477_2175_2176_2177_2178" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=701&amp;site=1&amp;qs=700_701_702_1475_1476_1477_2175_2176_2177_2178" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=702&amp;site=1&amp;qs=700_701_702_1475_1476_1477_2175_2176_2177_2178" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1475&amp;site=1&amp;qs=700_701_702_1475_1476_1477_2175_2176_2177_2178" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1476&amp;site=1&amp;qs=700_701_702_1475_1476_1477_2175_2176_2177_2178" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1477&amp;site=1&amp;qs=700_701_702_1475_1476_1477_2175_2176_2177_2178" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2175&amp;site=1&amp;qs=700_701_702_1475_1476_1477_2175_2176_2177_2178" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2176&amp;site=1&amp;qs=700_701_702_1475_1476_1477_2175_2176_2177_2178" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2177&amp;site=1&amp;qs=700_701_702_1475_1476_1477_2175_2176_2177_2178" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2178&amp;site=1&amp;qs=700_701_702_1475_1476_1477_2175_2176_2177_2178" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-activity"><a href="https://www.mathsisfun.com/activity/dice-experiment-1.html" target="_blank" rel="noopener">一个掷骰子的实验</a><br>
<a href="https://www.mathsisfun.com/activity/dice-experiment-2.html" target="_blank" rel="noopener">一个掷骰子的实验（二）</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/data/index.html#probability" target="_blank" rel="noopener">概率索引</a></li>
<li><a href="https://www.mathsisfun.com/data/probability-events-types.html" target="_blank" rel="noopener">概率：事件的类型</a></li>
<li><a href="https://www.mathsisfun.com/probability_line.html" target="_blank" rel="noopener">概率线</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
