---
id: frequency
title: 相对频率
faithful: true
seo_title: "相对频率怎么算？频数除以所有结果 + 出行调查例子与在线练习"
section: data
chapter: probability
category: 数据
level: 初中
summary: "相对频率就是「发生的次数 ÷ 所有结果数」；所有相对频率加起来等于 1（可能有四舍五入的误差）。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "球队在 12 场比赛中赢了 9 场，获胜的相对频率是多少？"
    answer: "9/12 = 75%"
    note: "获胜的频数是 9，相对频率是 9/12 = 75%。"
  - question: "92 人里 35 人开车上班，开车的相对频率是多少（两位小数）？"
    answer: "0.38"
    note: "35/92 ≈ 0.38。"
  - question: "出行调查里四种方式的相对频率加起来是多少？为什么不是正好 1？"
    answer: "1.01"
    note: "0.38 + 0.46 + 0.09 + 0.08 = 1.01；因为取了两位小数，有进位误差。"
exercises:
  - kind: concept
    question: "相对频率怎么算？"
    options:
      - "发生的次数 ÷ 所有结果数"
      - "所有结果数 ÷ 发生的次数"
      - "发生的次数 × 所有结果数"
      - "所有结果数 − 发生的次数"
    answer: 0
    hint: "看原文的定义。"
    note: "相对频率 = 某件事发生的次数 ÷ 所有结果数。"
  - kind: calc
    question: "92 人里 42 人乘公共交通，相对频率是多少（两位小数）？"
    options:
      - "0.46"
      - "0.38"
      - "0.09"
      - "0.08"
    answer: 0
    hint: "42 ÷ 92。"
    note: "42/92 ≈ 0.46。"
  - kind: transfer
    question: "92 人里骑自行车的占 8 人，步行的占 7 人，它们的相对频率分别是多少（两位小数）？"
    options:
      - "0.09 和 0.08"
      - "0.08 和 0.09"
      - "0.46 和 0.38"
      - "0.9 和 0.8"
    answer: 0
    hint: "8 ÷ 92 和 7 ÷ 92。"
    note: "8/92 ≈ 0.09，7/92 ≈ 0.08。"
checks:
  - label: "获胜的相对频率"
    value: "9/12*100"
    expect: 75
  - label: "开车相对频率"
    value: "35/92"
    expect: "35/92"
  - label: "出行调查相对频率之和"
    value: "0.38+0.46+0.09+0.08"
    expect: 1.01
updated: "2026-12-17"
---

<p class="mc-orig-large">某件事发生的次数除以所有结果。</p>

<div class="mc-orig-example">
	<p class="mc-orig-float-rt"><img src="/images/data/basketball.jpg" alt="一个人把篮球投进篮筐" height="182" width="298"></p>

	<h3>例：你们队在 12 场比赛里一共赢了 9 场：</h3>

	<ul>
		<li>获胜的频数是 9</li>
		<li>获胜的相对频率是 9/12 = 75%</li>
	</ul>
</div>

<p>所有相对频率加起来等于 <span class="mc-orig-larger">1</span>（除了可能有四舍五入的误差）。</p>

<div class="mc-orig-example">
	<p class="mc-orig-float-rt"><img src="/images/data/road.jpg" alt="车流繁忙的多车道高速公路" height="117" width="200"></p>

	<h3>例：出行调查</h3>

	<p>有人问了 92 个人是怎么去上班的：</p>
	<ul>
		<li>35 人开车</li>
		<li>42 人乘公共交通</li>
		<li>8 人骑自行车</li>
		<li>7 人步行</li>
	</ul>
	<p>相对频率（保留两位小数）是：</p>
	<ul>
		<li>开车：35/92 = <b>0.38</b></li>
		<li>公共交通：42/92 = <b>0.46</b></li>
		<li>自行车：8/92 = <b>0.09</b></li>
		<li>步行：7/92 = <b>0.08</b></li>
	</ul>
	<p class="mc-orig-center mc-orig-larger">0.38+0.46+0.09+0.08 = <b>1.01</b></p>
	<p>（如果用完全精确的数值，它会正好等于 1）</p>
</div>

<p>自己试试看：</p>

<div class="mc-mif-widget" data-mif-widget="relative-frequency"></div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1449&amp;site=1&amp;qs=1449_1450_1451_1452_3128_3129_3130_3131_3786_3787" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1450&amp;site=1&amp;qs=1449_1450_1451_1452_3128_3129_3130_3131_3786_3787" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1451&amp;site=1&amp;qs=1449_1450_1451_1452_3128_3129_3130_3131_3786_3787" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1452&amp;site=1&amp;qs=1449_1450_1451_1452_3128_3129_3130_3131_3786_3787" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3128&amp;site=1&amp;qs=1449_1450_1451_1452_3128_3129_3130_3131_3786_3787" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3129&amp;site=1&amp;qs=1449_1450_1451_1452_3128_3129_3130_3131_3786_3787" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3130&amp;site=1&amp;qs=1449_1450_1451_1452_3128_3129_3130_3131_3786_3787" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3131&amp;site=1&amp;qs=1449_1450_1451_1452_3128_3129_3130_3131_3786_3787" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3786&amp;site=1&amp;qs=1449_1450_1451_1452_3128_3129_3130_3131_3786_3787" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3787&amp;site=1&amp;qs=1449_1450_1451_1452_3128_3129_3130_3131_3786_3787" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/data/index.html" target="_blank" rel="noopener">数据索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
