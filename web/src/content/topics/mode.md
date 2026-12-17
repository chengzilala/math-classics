---
id: mode
title: 怎样求众数或众数值
faithful: true
seo_title: "众数是什么？怎样求众数、多个众数与分组 + 在线练习"
section: data
chapter: statistics
category: 数据
level: 初中
summary: "众数是一组数里出现次数最多的那个数。可以有不止一个众数（双众数、多众数），也可以把数据分组后再找众数组。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，看众数怎么跟着变化。"
examples:
  - question: "[6, 3, 9, 6, 6, 5, 9, 3] 的众数是多少？"
    answer: "6"
    note: "6 出现次数最多（3 次）。"
  - question: "[1, 3, 3, 3, 4, 4, 6, 6, 6, 9] 的众数是什么？"
    answer: "3 和 6"
    note: "3 和 6 都出现了三次，所以有两个众数。"
  - question: "按 5 分组时，35-39 这一组出现次数最多（5 次），可以说填一托盘通常要多久？"
    answer: "大约 37 分钟"
    note: "取 35-39 这一组的中间值，约 37 分钟。"
exercises:
  - kind: concept
    question: "众数指的是什么？"
    options:
      - "出现次数最多的数"
      - "排好序后正中间的数"
      - "所有数的总和除以个数"
      - "最大数减最小数"
    answer: 0
    hint: "“mode is most”，众数就是出现得最多的数。"
    note: "众数是出现最频繁的那个数。"
  - kind: calc
    question: "[19, 8, 29, 35, 19, 28, 15] 的众数是多少？"
    options:
      - "19"
      - "29"
      - "8"
      - "没有众数"
    answer: 0
    hint: "排好序是 [8, 15, 19, 19, 28, 29, 35]。"
    note: "19 出现两次，其余都只出现一次，所以众数是 19。"
  - kind: transfer
    question: "如果有两个数都出现最多，这种情况叫什么？"
    options:
      - "双众数（bimodal）"
      - "没有众数"
      - "多众数（multimodal）"
      - "中位数"
    answer: 0
    hint: "两个众数叫 bimodal，多于两个叫 multimodal。"
    note: "有两个众数叫作双众数（bimodal）。"
checks:
  - label: "两组众数 3 与 6"
    value: "3+6"
    expect: 9
  - label: "20 多这一组的中间值"
    value: "(20+29)/2"
    expect: 24.5
  - label: "35-39 这一组的中间值"
    value: "(35+39)/2"
    expect: 37
updated: "2026-12-17"
---

<p class="mc-orig-center mc-orig-large">众数是出现次数<b>最多</b>的那个数。</p>

<div class="mc-orig-example">
	<p class="mc-orig-float-rt"><img src="/images/data/mode.svg" alt="柱状图显示 3、5、6、9 的出现次数，其中 6 的柱子最高。" height="151" width="225"></p>

	<h3>例子：</h3>

	<p>在 [6, 3, 9, 6, 6, 5, 9, 3] 里，众数是 6，因为它出现得最多。</p>
</div>

<h2>怎样找众数</h2>

<p>找众数时，最好先把数<b>按顺序</b>排好（这样数起来更容易），然后<b>数一数</b>每个数各出现了多少次。出现次数<b>最多</b>的数就是<b>众数</b>。</p>

<div class="mc-orig-example">
	<h3>例子：</h3>

	<p class="mc-orig-center mc-orig-larger">3、7、5、13、20、23、39、23、40、23、14、12、56、23、29</p>
	<p><b>按顺序</b>排好是：</p>
	<p class="mc-orig-center mc-orig-larger">3、5、7、12、13、14、20、<b>23、23、23、23</b>、29、39、40、56</p>
	<p>现在我们很容易看出哪个数出现<b>最多</b>。</p>
	<p class="mc-orig-center mc-orig-larger">在这个例子里，众数是 <b>23</b>。</p>
</div>

<div class="mc-orig-example">
	<h3>另一个例子：[19, 8, 29, 35, 19, 28, 15]</h3>

	<p>把它们排好序：<b>[8, 15, 19, 19, 28, 29, 35]</b></p>
	<p>19 出现了两次，其余的都只出现一次，所以 <b>19 是众数</b>。</p>
	</div>

<div class="mc-orig-center80">
<p class="mc-orig-center"><i>怎么记住？想“众数就是最多（mode is most）”</i></p>
</div>

<h2>不止一个众数</h2>

<p>众数可以不止一个。</p>

<div class="mc-orig-example">
	<h3>例子：[1, 3, 3, 3, 4, 4, 6, 6, 6, 9]</h3>

	<p>3 出现了三次，6 也出现了三次。</p>
	<p>所以有两个众数：<b>3</b> 和 <b>6</b></p>
	</div>

<p>有两个众数叫作<b>“双众数”</b>。</p>
<p>有多于两个众数叫作<b>“多众数”</b>。</p>
<p>如果每个数都只出现一次，我们就说<b>没有众数</b>（说每个数都是众数没什么用），<b>或者</b>可以把它们<b>分组</b>（见下文）。</p>

<h2>自己试试看</h2>

<div class="mc-mif-widget" data-mif-widget="mode-input"></div>

<h2>分组</h2>

<p>有些情况下（比如所有值出现的次数都一样）众数没什么用。但我们可以把数值<b>分组</b>，看看是不是有一组比别的组出现得多。</p>

<div class="mc-orig-example">
	<h3>例子：[4, 7, 11, 16, 20, 22, 25, 26, 33]</h3>

	<p>每个值都只出现一次，所以我们试着把它们分组。</p>
	<p>可以按 10 个一组来分：</p>
	<ul>
		<li>0-9：<b>2 个值</b>（4 和 7）</li>
		<li>10-19：<b>2 个值</b>（11 和 16）</li>
		<li>20-29：<b>4 个值</b>（20、22、25 和 26）</li>
		<li>30-39：<b>1 个值</b>（33）</li>
	</ul>
	<p>按 10 分组时，“20 多”出现得最多，所以可以选 <b>25</b>（20 多这一组的中间）作为<b>众数</b>，或者把 20 多这一组叫作<b>众数组</b>。</p>

	<p>换一种分组方法，可能会得到不同的答案。</p>
	</div>

<p>当现实世界把事情弄得很乱时，分组还能帮我们找出典型的数值！</p>

<div class="mc-orig-example">
	<h3>例子：填满一个托盘要多久？</h3>

	<p class="mc-orig-center"><img src="/images/data/pallets.jpg" alt="仓库里堆叠的木托盘。" height="153" width="360"></p>
	<p>菲利普记录了每次填满一个托盘需要多少分钟：</p>
	<p class="mc-orig-center">[35, 36, 32, 42, 58, 56, 35, 39, 46, 47, 34, 37]</p>
	<p>中间有休息时间或午餐时间会花得更久，所以平均数不太有用。</p>
	<p>但按 5 个一组来分，得到：</p>
	<ul>
		<li>30-34：<b>2</b></li>
		<li>35-39：<b>5</b></li>
		<li>40-44：<b>1</b></li>
		<li>45-49：<b>2</b></li>
		<li>50-54：<b>0</b></li>
		<li>55-59：<b>2</b></li>
	</ul>
	<p>“35-39”出现得最多，所以可以说填满一个托盘通常需要<b>大约 37 分钟</b>。</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1460&amp;site=1&amp;qs=1460_1461_1462_1463_3794_3796_3797_3058_3059_3795" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1461&amp;site=1&amp;qs=1460_1461_1462_1463_3794_3796_3797_3058_3059_3795" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1462&amp;site=1&amp;qs=1460_1461_1462_1463_3794_3796_3797_3058_3059_3795" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1463&amp;site=1&amp;qs=1460_1461_1462_1463_3794_3796_3797_3058_3059_3795" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3794&amp;site=1&amp;qs=1460_1461_1462_1463_3794_3796_3797_3058_3059_3795" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3796&amp;site=1&amp;qs=1460_1461_1462_1463_3794_3796_3797_3058_3059_3795" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3797&amp;site=1&amp;qs=1460_1461_1462_1463_3794_3796_3797_3058_3059_3795" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3058&amp;site=1&amp;qs=1460_1461_1462_1463_3794_3796_3797_3058_3059_3795" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3059&amp;site=1&amp;qs=1460_1461_1462_1463_3794_3796_3797_3058_3059_3795" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3795&amp;site=1&amp;qs=1460_1461_1462_1463_3794_3796_3797_3058_3059_3795" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/mean.html" target="_blank" rel="noopener">平均数</a></li>
<li><a href="https://www.mathsisfun.com/median.html" target="_blank" rel="noopener">中位数</a></li>
<li><a href="https://www.mathsisfun.com/data/central-measures.html" target="_blank" rel="noopener">集中趋势的度量</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
