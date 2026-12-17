---
id: independent-events
title: 概率：独立事件
faithful: true
seo_title: "独立事件是什么？P(A 且 B) = P(A) × P(B) 与抛硬币例子"
section: data
chapter: probability
category: 数据
level: 高中
summary: "独立事件不受先前事件影响；两个或更多独立事件同时发生的概率，等于各自概率相乘：P(A and B) = P(A) × P(B)。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "抛硬币连续 3 次正面后，下一次还是正面的机会是多少？"
    answer: "½（0.5）"
    note: "每次抛硬币都是独立的，过去的结果不会影响这一次。"
  - question: "连续 3 次抛到正面的概率是多少？"
    answer: "0.125"
    note: "0.5 × 0.5 × 0.5 = 0.125。"
  - question: "每个航班延误的概率是 0.2，往返两程都不延误的概率是多少？"
    answer: "0.64"
    note: "不延误的概率是 0.8，0.8 × 0.8 = 0.64。"
exercises:
  - kind: concept
    question: "什么是「独立事件」？"
    options:
      - "不受先前事件影响的事件"
      - "一定会发生的事件"
      - "受先前事件影响的事件"
      - "概率为 0 的事件"
    answer: 0
    hint: "想想抛硬币：它「记得」上一次的结果吗？"
    note: "独立事件不受先前事件影响，比如抛硬币。"
  - kind: calc
    question: "抛一枚硬币，连续 2 次都是正面的概率是多少？"
    options:
      - "0.25"
      - "0.5"
      - "0.125"
      - "1"
    answer: 0
    hint: "把两次的概率相乘。"
    note: "0.5 × 0.5 = 0.25。"
  - kind: transfer
    question: "掷一枚骰子，掷出「4」或「6」的概率是多少？"
    options:
      - "2/6 = 1/3 ≈ 0.333"
      - "1/6 ≈ 0.167"
      - "1/2 = 0.5"
      - "2/3 ≈ 0.667"
    answer: 0
    hint: "能发生的方式数是 2，所有结果数是 6。"
    note: "2/6 = 1/3 ≈ 0.333…"
checks:
  - label: "连续 3 次正面的概率"
    value: "1/2*1/2*1/2"
    expect: "1/8"
  - label: "连续 7 次正面的概率"
    value: "1/2**7"
    expect: "1/128"
  - label: "「4 到 6 点」时段的概率"
    value: "2/8"
    expect: "1/4"
  - label: "中大奖的概率"
    value: "1/5*1/2"
    expect: "1/10"
updated: "2026-12-17"
---

<p class="mc-orig-center"><img src="/images/data/random-life.jpg" alt="掷骰子、抛硬币和彩票球等随机事件拼贴" style="max-width:100%" height="102" width="760"></p>
<p class="mc-orig-large">生活里充满了随机事件！</p>
<p>你需要对它们有一点「感觉」，才能成为一个聪明又成功的人。</p>
<p>抛硬币、掷骰子和彩票抽奖都是随机事件的例子。</p>
<p>可以有：</p>
<ul>
<li><b>相关事件</b>：发生什么<b>取决于</b>之前发生了什么，比如从一副牌里抽牌，每抽一张牌就少一张（了解更多见<a href="https://www.mathsisfun.com/data/probability-events-conditional.html" target="_blank" rel="noopener">条件概率</a>），或者</li>
<li><b>独立事件</b>：我们在这里学习它们！</li>
</ul>

<h2>独立事件</h2>

<p class="mc-orig-float-lt"><img src="/images/data/probability-coin-toss.svg" alt="抛在空中的硬币，显示正反两种可能" height="147" width="104"></p>
<p>独立事件<b>不受</b>先前事件的影响。</p>
<p class="mc-orig-center"><b>这是一个重要的思想！</b></p>
<p>硬币不会「知道」它之前出过正面。</p>
<p>而且每一次抛硬币都是一件完全孤立的事。</p>

<div class="mc-orig-example">
	<h3>例：你抛一枚硬币，连续出现「正面」三次……<b>下一次</b>也是「正面」的机会是多少？</h3>

	<p><b>机会就是 <span class="mc-orig-large">½</span>（也就是 0.5），和抛硬币的任何一次都一样。</b></p>
	<p>它过去怎样，不会影响现在这一次！</p>
</div>

<p>有些人觉得「该轮到反面了」，但<i>真的真的</i>，下一次抛硬币和之前任何一次都完全独立。</p>
<div class="mc-orig-words">
<p>说「该轮到反面了」，或者说「再来一次，我的运气该变了」，这叫做<b>赌徒谬误</b></p>
</div>

<p>当然，你的运气<b>也许</b>会变，因为每一次抛硬币的机会都是均等的。</p>

<h2>独立事件的概率</h2>

<div class="mc-orig-words">「概率」（或「机会」）就是某件事发生的<b>可能性</b>。</div>
<p>那么我们怎么算概率呢？</p>
<div class="mc-orig-def">
<p class="mc-orig-center mc-orig-larger">某事件发生的概率 = <span class="mc-orig-f"><u>它能发生的方式数</u><em>所有可能结果数</em></span></p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
	<p class="mc-orig-float-lt"><img src="/images/data/probability-coin-toss.svg" alt="抛在空中的硬币，显示正反两种可能" height="147" width="104"></p>

	<h3>例：抛一枚硬币得到「正面」的概率是多少？</h3>

	<p><b>它能发生的方式数：1</b>（正面）</p>
	<p><b>所有可能结果数：2</b>（正面和反面）</p>
	<p class="mc-orig-center mc-orig-larger">所以概率 = <span class="mc-orig-f"><u>1</u><em>2</em></span> = 0.5</p>
</div>

<div class="mc-orig-example">
	<p class="mc-orig-float-rt"><img src="/images/geometry/dice-cube.jpg" alt="一枚红色六面骰子，朝上的是 4" height="150" width="154"></p>

	<h3>例：掷一枚骰子得到「4」或「6」的概率是多少？</h3>

	<p><b>它能发生的方式数：2</b>（「4」和「6」）</p>
	<p><b>所有可能结果数：6</b>（「1」「2」「3」「4」「5」和「6」）</p>
	<p class="mc-orig-center mc-orig-larger">所以概率 = <span class="mc-orig-f"><u>2</u><em>6</em></span> = <span class="mc-orig-f"><u>1</u><em>3</em></span> = 0.333...</p>
</div>

<h2>概率的表示方式</h2>

<p><a href="https://www.mathsisfun.com/probability_line.html" target="_blank" rel="noopener">概率</a>从 <b>0</b>（不可能）到 <b>1</b>（必然）：</p>
<p class="mc-orig-center"><img src="/images/data/probability-line.svg" alt="从 0（不可能）到 1（必然）的刻度，标有分数和小数" style="max-width:100%" height="223" width="567"></p>
<p class="mc-orig-larger">它通常写成一个<b>小数</b>或<b>分数</b>。</p>

<div class="mc-orig-example">
	<h3>例：抛一枚硬币得到「正面」的概率：</h3>

	<ul>
		<li>写成分数：<b><span class="mc-orig-f"><u>1</u><em>2</em></span></b></li>
		<li>写成小数：<b>0.5</b></li>
		<li>写成百分数：<b>50%</b></li>
		<li>有时也这样写：<b>1-in-2</b></li>
	</ul>
</div>

<h2>两个或更多事件</h2>

<p>我们可以把两个或更多<b>独立</b>事件的机会<b>相乘</b>来算出它们的机会。</p>

<div class="mc-orig-example">
	<h3>例：连续 3 次正面的概率</h3>

	<p>抛硬币时，每次出现正面的概率都是 0.5：</p>
	<p class="mc-orig-center"><img src="/images/data/probability-coin-hhh.svg" alt="三枚硬币都是正面，概率相乘：0.5 乘 0.5 乘 0.5 等于 0.125" height="171" width="355"></p>
	<p>所以<span class="mc-orig-larger">连续 3 次正面的机会是 <b>0.125</b></span></p>
</div>

<p>所以每次抛硬币有 <span class="mc-orig-large">½</span> 的机会是正面，但<b>连续很多次正面</b>是不太可能的。</p>

<div class="mc-orig-example">
	<h3>例：既然<i>每次</i>抛硬币有 <span class="mc-orig-large">½</span> 的机会是正面，为什么连续 7 次正面就不太可能了呢？</h3>

	<p>因为我们问的是两个不同的问题：</p>
	<p>问题 1：连续 7 次正面的概率是多少？</p>
	<div class="mc-orig-so">答案：<span class="mc-orig-f"><u>1</u><em>2</em></span>×<span class="mc-orig-f"><u>1</u><em>2</em></span>×<span class="mc-orig-f"><u>1</u><em>2</em></span>×<span class="mc-orig-f"><u>1</u><em>2</em></span>×<span class="mc-orig-f"><u>1</u><em>2</em></span>×<span class="mc-orig-f"><u>1</u><em>2</em></span>×<span class="mc-orig-f"><u>1</u><em>2</em></span> = <b>0.0078125</b>（不到 1%）
</div>
	<p>问题 2：当<b>我们已经连续得到 6 次正面</b>时，<b>下一次</b>也是正面的概率是多少？</p>
	<div class="mc-orig-so">答案：<span class="mc-orig-large">½</span>，因为<b>先前</b>的投掷不影响下一次投掷</div>
</div>

<p>你可以玩玩<a href="https://www.mathsisfun.com/data/quincunx.html" target="_blank" rel="noopener">高尔顿板（Quincunx）</a>，看看很多独立效应是怎样仍然能形成规律的。</p>

<h2>记号</h2>

<p>我们用「P」表示「……的概率」，</p>
<p>所以，对于独立事件：</p>
<p class="mc-orig-larger mc-orig-center">P(A and B) = P(A) × P(B)</p>
<p class="mc-orig-center">A 和 B 都发生的概率等于 A 的概率乘 B 的概率</p>

<div class="mc-orig-example">
	<h3>例：你的老板为了公平，在周末傍晚（4 点到午夜）随机给每个人多安排 2 小时的工作。</h3>

	<p>你被安排到周六 4 点到 6 点的机会是多少？</p>
	<p class="mc-orig-center"><img src="/images/data/probability-independent-times.svg" alt="周末时间轴，周六下午 4 到 6 点高亮，表示 16 小时中的 2 小时" height="63" width="374"></p>
	<p><b>天：</b>周末有两天，所以 <b>P(周六) = 0.5</b></p>
	<p><b>时段：</b>你想要 4 点到午夜这 <b>8 小时</b>中的「4 到 6」这 <b>2 小时</b>：</p>
	<p class="mc-orig-center"><b>P("4 到 6") = <span class="mc-orig-f"><u>2</u><em>8</em></span> = 0.25</b></p>
	<p>所以：</p>

	<table style="border: 0; margin:auto;">
		<tr>
			<td><span class="mc-orig-center"><b>P(周六 和 "4 到 6")</b></span></td>
			<td><span class="mc-orig-center">= P(周六) × P("4 到 6")</span></td>
		</tr>
		<tr>
			<td>&nbsp;</td>
			<td><span class="mc-orig-center">= 0.5 × 0.25</span></td>
		</tr>
		<tr>
			<td>&nbsp;</td>
			<td><span class="mc-orig-center">= <b>0.125</b></span></td>
		</tr>
	</table>
	<p class="mc-orig-larger mc-orig-center">也就是 12.5% 的机会</p>
	<p>（注：我们也可以算成总共可能的 16 小时里你要 2 小时，即 2/16 = 0.125。两种方法在这里都行。）</p>
</div>

<h2>另一个例子</h2>

<div class="mc-orig-example">
	<h3>例：一个航班延误的概率是 0.2（=20%），往返两程都不延误的概率是多少？</h3>

	<p>一个航班<b>不</b>延误的概率是 1 − 0.2 = <b>0.8</b>，所以所有可能的结果是：</p>

	<table style="border: 0; margin:auto;">
		<tr>
			<td>0.8 × 0.8 =</td>
			<td>&nbsp;</td>
			<td><b>0.64</b> 的机会<b>都不延误</b></td>
		</tr>
		<tr>
			<td>0.2 × 0.8 =</td>
			<td>&nbsp;</td>
			<td><b>0.16</b> 的机会第一程延误</td>
		</tr>
		<tr>
			<td>0.8 × 0.2 =</td>
			<td>&nbsp;</td>
			<td><b>0.16</b> 的机会回程延误</td>
		</tr>
		<tr>
			<td>0.2 × 0.2 =</td>
			<td>&nbsp;</td>
			<td><b>0.04</b> 的机会两程都延误</td>
		</tr>
	</table>
	<p>把所有可能加起来得到：</p>
	<p class="mc-orig-center">0.64 + 0.16 + 0.16 + 0.04 = <b>1.0</b></p>
	<p>它们加起来是 1.0，这是检查计算的好办法。</p>
	<p class="mc-orig-larger mc-orig-center">结果：<b>0.64</b>，也就是 64% 的机会都不延误</p>
</div>

<h2>再来一个例子</h2>

<p>想象有两个小组：</p>
<ul>
	<li>每组各有一名成员被随机选进获奖圈，</li>
	<li><b>然后</b>其中一人被随机选中拿到大额奖金：</li>
</ul>
<p class="mc-orig-center"><img src="/images/data/probability-winners.svg" alt="流程图：1/5 的机会进入获奖圈，然后 1/2 的机会获奖" height="174" width="463"></p>
<p>你拿到大奖的机会是多少？</p>
<ul>
	<li>进入获奖圈有 <b>1/5 的机会</b></li>
	<li>拿到大奖有 <b>1/2 的机会</b></li>
</ul>
<p>所以你先有 1/5 的机会，接着有 1/2 的机会……合起来就是 1/10 的机会：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>5</em></span> × <span class="mc-orig-f"><u>1</u><em>2</em></span> = <span class="mc-orig-f"><u>1</u><em>5 × 2</em></span> = <span class="mc-orig-f"><u>1</u><em>10</em></span></p>
<p>或者用小数算（1/5 是 0.2，1/2 是 0.5）：</p>
<p class="mc-orig-center mc-orig-larger">0.2 x 0.5 = <b>0.1</b></p>
<p>所以你赢得大奖的机会是 <b>0.1</b>（和 1/10 一样）。</p>

<h2>巧合！</h2>

<p>很多「巧合」其实是很可能发生的。</p>

<div class="mc-orig-example">
	<h3>例：你在一间有 30 个人的房间里，发现 Zach 和 Anna 在同一天过生日。</h3>

	<p>你会说：</p>
	<ul>
		<li>「哇，好奇怪！」还是</li>
		<li>「这里有这么多人，那挺合理的」</li>
	</ul>
	<p>其实这件事发生的概率有 <b>70%</b>……所以它是<b>很可能</b>发生的。</p>
	<p class="mc-orig-float-lt"><img src="/images/data/probability-many-many.svg" alt="一圈人，彼此之间都连线，显示两两之间有很多比较" height="132" width="140"></p>
	<p class="mc-orig-larger">为什么机会这么高？</p>
	<p>因为你是把每个人都和其他每个人比较（不是一个人对很多人）。</p>
	<p>而 30 个人就有 <b>435 次比较</b></p>
	<div class="mc-orig-gap"></div>
<p>（阅读<a href="https://www.mathsisfun.com/data/probability-shared-birthday.html" target="_blank" rel="noopener">共享生日</a>了解更多。）</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
	<h3>例：抢说「Snap!」</h3>

	<p>你有没有<b>和其他人同一时刻</b>说出一样的话？</p>
	<p>哇，好神奇！</p>
	<p><b>但是</b>你们很可能正在经历同样的事（电影、旅途等等），所以想法相似。</p>
	<p>而且表达一件事的方式本来就只有那么多……</p>
	<p class="mc-orig-center">……所以这就像纸牌游戏「Snap!」（也叫 Slaps 或 Slapjack）……</p>
	<p class="mc-orig-center">……如果你们一起说足够多的词，它们最终总会撞上。</p>
	<p>所以，也许没那么神奇，只是简单的机会在起作用。</p>
</div>

<p>你还能想到其他「巧合」其实只是很可能发生的情况吗？</p>

<h2>总结</h2>

<ul class="mc-orig-larger">
	<li>概率是：（它能发生的方式数）/（所有可能结果数）</li>
	<li>相关事件（比如从袋里取弹珠）受先前事件影响</li>
	<li>独立事件（比如抛硬币）<b>不</b>受先前事件影响</li>
	<li>两个或更多<b>独立</b>事件的概率可以<b>相乘</b>来算</li>
	<li>不是所有巧合都真的不太可能（仔细想想的话）</li>
</ul>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=153&amp;site=1&amp;qs=153_180_278_2631_2632_2633_2634_3824_3825_3826" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=180&amp;site=1&amp;qs=153_180_278_2631_2632_2633_2634_3824_3825_3826" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=278&amp;site=1&amp;qs=153_180_278_2631_2632_2633_2634_3824_3825_3826" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2631&amp;site=1&amp;qs=153_180_278_2631_2632_2633_2634_3824_3825_3826" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2632&amp;site=1&amp;qs=153_180_278_2631_2632_2633_2634_3824_3825_3826" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2633&amp;site=1&amp;qs=153_180_278_2631_2632_2633_2634_3824_3825_3826" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2634&amp;site=1&amp;qs=153_180_278_2631_2632_2633_2634_3824_3825_3826" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3824&amp;site=1&amp;qs=153_180_278_2631_2632_2633_2634_3824_3825_3826" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3825&amp;site=1&amp;qs=153_180_278_2631_2632_2633_2634_3824_3825_3826" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3826&amp;site=1&amp;qs=153_180_278_2631_2632_2633_2634_3824_3825_3826" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/data/probability.html" target="_blank" rel="noopener">概率</a></li>
<li><a href="https://www.mathsisfun.com/data/index.html" target="_blank" rel="noopener">数据索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
