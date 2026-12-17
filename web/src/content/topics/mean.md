---
id: mean
title: 怎样求平均数
faithful: true
seo_title: "平均数怎么算？三个例子讲清平均数 + 负数平均数 + 在线练习"
section: data
chapter: statistics
category: 数据
level: 小学
summary: "平均数把一组数“拉平”：把所有数加起来，再除以数的个数，也就是总和除以个数。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，看平均数怎么跟着变化。"
examples:
  - question: "6、11、7 的平均数是多少？"
    answer: "8"
    note: "6 + 11 + 7 = 24，24 ÷ 3 = 8。"
  - question: "3、−7、5、13、−2 的平均数是多少？"
    answer: "2.4"
    note: "3 − 7 + 5 + 13 − 2 = 12，12 ÷ 5 = 2.4。"
  - question: "15 个数的和是 330，平均数是多少？"
    answer: "22"
    note: "330 ÷ 15 = 22。"
exercises:
  - kind: concept
    question: "求 6、8、4 三个数的平均数，应该怎么列式？"
    options:
      - (6 + 8 + 4) ÷ 3
      - 6 + 8 + 4
      - (6 + 8 + 4) × 3
      - 8 - 4
    answer: 0
    hint: "平均数 = 总和 ÷ 个数，这里有 3 个数。"
    note: "先把所有数加起来，再除以个数，所以是 (6 + 8 + 4) ÷ 3 = 6。"
  - kind: calc
    question: "五个数 4、7、7、9、13 的平均数是多少？"
    options:
      - "8"
      - "7"
      - "9"
      - "10"
    answer: 0
    hint: "先求和，再除以 5。"
    note: "4 + 7 + 7 + 9 + 13 = 40，40 ÷ 5 = 8。"
  - kind: transfer
    question: "3、−7、5、13、−2 的平均数是多少？"
    options:
      - "2.4"
      - "2"
      - "5"
      - "−2.4"
    answer: 0
    hint: "加负数等于减去这个数。"
    note: "3 − 7 + 5 + 13 − 2 = 12，12 ÷ 5 = 2.4。"
checks:
  - label: "6、11、7 的平均数"
    value: "(6+11+7)/3"
    expect: 8
  - label: "15 个数和为 330 的平均数"
    value: "330/15"
    expect: 22
  - label: "3、−7、5、13、−2 的平均数"
    value: "(3-7+5+13-2)/5"
    expect: 2.4
updated: "2026-12-17"
---

<p class="mc-orig-center">平均数是这些数的<b>平均值</b>。</p>
<p>计算起来很容易：把所有数<b>加起来</b>，再<b>除以</b>一共有多少个数。</p>
<div class="mc-orig-center80">
<p class="mc-orig-center mc-orig-large">换句话说，它就是<b>总和</b>除以<b>个数</b>。</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
	<h3>例 1：这些数的平均数是多少？</h3>

	<p class="mc-orig-center mc-orig-larger">6、11、7</p>
	<ul>
		<li>把数加起来：<b>6 + 11 + 7 = 24</b></li>
		<li>除以<i>有多少个</i>数（这里有 3 个数）：<b>24 / 3 = 8</b></li>
	</ul>

	<h3 class="mc-orig-center"><b>平均数是 8</b></h3>

</div>

<h2>为什么这样做是对的？</h2>

<p>这是因为 6、11 和 7 加起来，和 3 个 8 加起来是一样的：</p>
<p class="mc-orig-center"><img src="/images/numbers/average-pencils.svg" alt="三摞铅笔的高度分别是 6、11、7，被摊平成三摞一样高、每摞 8 支" style="max-width:100%" height="127" width="545"></p>
<p class="mc-orig-center">就好像你在把数“摊平”</p>

<div class="mc-orig-example">
	<h3>例 2：看看这些数：<br></h3>

	<p class="mc-orig-larger mc-orig-center">3、7、5、13、20、23、39、23、40、23、14、12、56、23、29</p>
	<p>这些数的和是 330</p>
	<p>一共有十五个数。</p>
	<p>平均数等于 330 / 15 = 22</p>

	<h3 class="mc-orig-center"><b>上面这些数的平均数是 22</b></h3>

</div>

<h2>负数</h2>

<p>遇到负数怎么办？加上一个负数，就等于减去这个数（去掉负号）。例如 3 + (−2) = 3 − 2 = 1。</p>
<p>知道了这一点，我们来看一个例子：</p>

<div class="mc-orig-example">
	<h3>例 3：求这些数的平均数：</h3>

	<p class="mc-orig-center mc-orig-larger">3、−7、5、13、−2</p>
	<ul>
		<li>这些数的和是 <b>3 − 7 + 5 + 13 − 2 = 12</b></li>
		<li>一共有 <b>5</b> 个数</li>
		<li>平均数等于 <b>12 ÷ 5 = 2.4</b></li>
	</ul>

	<h3 class="mc-orig-center"><b>上面这些数的平均数是 2.4</b></h3>

	<p>写成一行就是这样：</p>
	<p class="mc-orig-center mc-orig-larger">平均数 = <span class="mc-orig-f"><u>3 − 7 + 5 + 13 − 2</u><em>5</em></span> = <span class="mc-orig-f"><u>12</u><em>5</em></span> = <b>2.4</b></p>
</div>

<h2>自己试试看！</h2>

<div class="mc-mif-widget" data-mif-widget="mean-practice"></div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-activity">
<p>现在去试试<a href="https://www.mathsisfun.com/data/mean-machine.html" target="_blank" rel="noopener">平均数机器</a>……</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-center80">
<p><i>进阶话题：我们刚才看的平均数也叫<b>算术平均数</b>，因为还有别的平均数，比如<a href="https://www.mathsisfun.com/numbers/geometric-mean.html" target="_blank" rel="noopener">几何平均数</a>和<a href="https://www.mathsisfun.com/numbers/harmonic-mean.html" target="_blank" rel="noopener">调和平均数</a>。</i></p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=691&amp;site=1&amp;qs=691_1453_1454_692_1455_1456_2179_2180_3053_3054" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1453&amp;site=1&amp;qs=691_1453_1454_692_1455_1456_2179_2180_3053_3054" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1454&amp;site=1&amp;qs=691_1453_1454_692_1455_1456_2179_2180_3053_3054" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=692&amp;site=1&amp;qs=691_1453_1454_692_1455_1456_2179_2180_3053_3054" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1455&amp;site=1&amp;qs=691_1453_1454_692_1455_1456_2179_2180_3053_3054" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1456&amp;site=1&amp;qs=691_1453_1454_692_1455_1456_2179_2180_3053_3054" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2179&amp;site=1&amp;qs=691_1453_1454_692_1455_1456_2179_2180_3053_3054" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2180&amp;site=1&amp;qs=691_1453_1454_692_1455_1456_2179_2180_3053_3054" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3053&amp;site=1&amp;qs=691_1453_1454_692_1455_1456_2179_2180_3053_3054" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3054&amp;site=1&amp;qs=691_1453_1454_692_1455_1456_2179_2180_3053_3054" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/data/mean-machine.html" target="_blank" rel="noopener">平均数机器</a></li>
<li><a href="https://www.mathsisfun.com/median.html" target="_blank" rel="noopener">中位数</a></li>
<li><a href="https://www.mathsisfun.com/mode.html" target="_blank" rel="noopener">众数</a></li>
<li><a href="https://www.mathsisfun.com/data/central-measures.html" target="_blank" rel="noopener">集中趋势的度量</a></li>
<li><a href="https://www.mathsisfun.com/data/data-transform.html" target="_blank" rel="noopener">数据的变换</a></li>
<li><a href="https://www.mathsisfun.com/data/index.html" target="_blank" rel="noopener">数据索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
