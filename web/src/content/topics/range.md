---
id: range
title: 极差（统计学）
faithful: true
seo_title: "极差是什么？极差怎么算、为什么会被极端值误导 + 在线练习"
section: data
chapter: statistics
category: 数据
level: 初中
summary: "极差是一组数据里最大值与最小值的差。它算起来很简单，但遇到极端值时就容易产生误导。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，看极差怎么跟着变化。"
examples:
  - question: "{4, 6, 9, 3, 7} 的极差是多少？"
    answer: "6"
    note: "最小值 3，最大值 9，9 − 3 = 6。"
  - question: "{8, 11, 5, 9, 7, 6, 3616} 的极差是多少？"
    answer: "3611"
    note: "最小值 5，最大值 3616，3616 − 5 = 3611。"
  - question: "函数里的 range 是什么意思？"
    answer: "函数所有输出值的集合"
    note: "在函数里，range 指所有可能的输出值（值域）。"
exercises:
  - kind: concept
    question: "极差指的是什么？"
    options:
      - "最大值与最小值的差"
      - "所有数的平均数"
      - "出现次数最多的数"
      - "排好序后正中间的数"
    answer: 0
    hint: "The Range is the difference between the lowest and highest values."
    note: "极差 = 最大值 − 最小值。"
  - kind: calc
    question: "{4, 6, 9, 3, 7} 的极差是多少？"
    options:
      - "6"
      - "5"
      - "9"
      - "3"
    answer: 0
    hint: "最大值 9，最小值 3。"
    note: "9 − 3 = 6。"
  - kind: transfer
    question: "{8, 11, 5, 9, 7, 6, 3616} 的极差为什么容易误导？"
    options:
      - "因为 3616 这个极端值让极差变得很大"
      - "因为数太少"
      - "因为 3616 是最小值"
      - "因为极差一定等于 0"
    answer: 0
    hint: "大多数数都在 10 左右。"
    note: "单个 3616 让极差变成 3611，但大多数值都在 10 左右。"
checks:
  - label: "{4, 6, 9, 3, 7} 的极差"
    value: "9-3"
    expect: 6
  - label: "{8, 11, 5, 9, 7, 6, 3616} 的极差"
    value: "3616-5"
    expect: 3611
updated: "2026-12-17"
---

<p><b>极差</b>是最低值与最高值之间的差。</p>

<div class="mc-orig-example">
	<p>例子：在 <b>{4, 6, 9, 3, 7}</b> 里，最低值是 3，最高值是 9。</p>
	<p class="mc-orig-center mc-orig-larger">所以极差是 9 − 3 <em>=</em> <b>6</b>。</p>
	<p class="mc-orig-center"><img src="/images/data/range.svg" alt="从 3 到 9 的极差是 6" height="113" width="289"></p>
</div>

<p>就这么简单！</p>
<p>但也许太简单了……</p>

<h2>极差可能会误导人</h2>

<p>当数据里有极高或极低的值时，极差有时会误导人。</p>

<div class="mc-orig-example">
	<p>例子：在 <b>{8, 11, 5, 9, 7, 6, 3616}</b> 里：</p>
	<ul>
		<li>最低值是 5，</li>
		<li>最高值是 3616，</li>
	</ul>
	<p class="mc-orig-center mc-orig-larger">所以极差是 3616 − 5 <em>=</em> <b>3611</b>。</p>
	<p>光是 3616 这一个值就让极差变得很大，但大多数值都在 10 左右。</p>
</div>

<p>所以，也许用<a href="https://www.mathsisfun.com/data/quartiles.html" target="_blank" rel="noopener">四分位距</a>或<a href="https://www.mathsisfun.com/data/standard-deviation.html" target="_blank" rel="noopener">标准差</a>会更好。</p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-float-rt"><img src="/images/sets/range-domain-graph.svg" alt="range domain graph（定义域与值域示意图）" height="171" width="301"></p>

<h2>函数的极差（值域）</h2>

<p>range（范围）也<b>可以</b>指一个函数的所有输出值，见<a href="https://www.mathsisfun.com/sets/domain-range-codomain.html" target="_blank" rel="noopener">定义域、值域与陪域</a>。</p>
<p><br></p>
<div style="clear:both"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=696&amp;site=1&amp;qs=696_740_1468_1469_2159_2160_3064_3065_3798_3799" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=740&amp;site=1&amp;qs=696_740_1468_1469_2159_2160_3064_3065_3798_3799" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1468&amp;site=1&amp;qs=696_740_1468_1469_2159_2160_3064_3065_3798_3799" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1469&amp;site=1&amp;qs=696_740_1468_1469_2159_2160_3064_3065_3798_3799" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2159&amp;site=1&amp;qs=696_740_1468_1469_2159_2160_3064_3065_3798_3799" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2160&amp;site=1&amp;qs=696_740_1468_1469_2159_2160_3064_3065_3798_3799" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3064&amp;site=1&amp;qs=696_740_1468_1469_2159_2160_3064_3065_3798_3799" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3065&amp;site=1&amp;qs=696_740_1468_1469_2159_2160_3064_3065_3798_3799" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3798&amp;site=1&amp;qs=696_740_1468_1469_2159_2160_3064_3065_3798_3799" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3799&amp;site=1&amp;qs=696_740_1468_1469_2159_2160_3064_3065_3798_3799" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/sets/domain-range-codomain.html" target="_blank" rel="noopener">定义域、值域与陪域</a></li>
<li><a href="https://www.mathsisfun.com/data/index.html" target="_blank" rel="noopener">数据索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
