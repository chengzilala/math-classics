---
id: line-graph
title: 折线图
faithful: true
seo_title: "折线图怎么画、怎么看？要素、冰淇淋销售例子与在线练习"
section: data
chapter: charts
category: 数据
level: 小学
summary: "折线图把按某种方式联系的数据（通常是随时间变化的数据）用线连起来，最适合展示连续变化。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "2 月 22 日 8:00 到 14:00 气温最高是多少？"
    answer: "36°"
    note: "12:00 达到 36°，之后午饭后降到 29°。"
  - question: "冰淇淋一周里哪天的销售额最高？"
    answer: "星期六（$790）"
    note: "周一 $410、周二 $440、周三 $550、周四 $420、周五 $610、周六 $790、周日 $770。"
  - question: "画折线图必须有哪些要素？"
    answer: "标题、带刻度与标签的纵轴和横轴、用线连起来的数据点"
    note: "这四样缺一不可。"
exercises:
  - kind: concept
    question: "什么时候最适合用折线图？"
    options:
      - "数据有连续变化时（如温度、身高）"
      - "数据是分开的类别时（如颜色、宠物种类）"
      - "只有两个数时"
      - "任何时候都不适合"
    answer: 0
    hint: "Connecting the dots makes sense!"
    note: "折线图最适合连续变化的数据；分类数据更适合条形图。"
  - kind: calc
    question: "冰淇淋销售表里，周六的销售额是多少？"
    options:
      - "$790"
      - "$610"
      - "$770"
      - "$420"
    answer: 0
    hint: "看表格的最后两列。"
    note: "周六 $790，周日 $770。"
  - kind: transfer
    question: "冰淇淋例子里，纵轴（垂直刻度）从多少到多少？"
    options:
      - "$0 到 $800"
      - "$0 到 $100"
      - "$400 到 $800"
      - "$0 到 $1000"
    answer: 0
    hint: "Let's make the vertical scale go from $0 to $800…"
    note: "纵轴从 $0 到 $800，每 $200 一个刻度。"
checks:
  - label: "冰淇淋一周销售额合计"
    value: "410+440+550+420+610+790+770"
    expect: 3990
  - label: "气温最高与最低之差"
    value: "36-24"
    expect: 12
updated: "2026-12-17"
---

<div class="mc-orig-def">
<p><b>折线图</b>：用某种方式把信息联系起来的一种图（通常是随时间的变化）。</p>
</div>

<p>你记录下你家外面的气温，得到这些结果：</p>
<div class="mc-orig-simple-table">

	<table class="mc-orig-center">
		<tr style="text-align:center;">
			<td colspan="4"><b><em>表：</em> <em>2 月 22 日的气温<br>
</em></b></td>
		</tr>
		<tr style="text-align:center;">
			<th scope="col" style="width:70px;">8:00</th>
			<th scope="col" style="width:70px;">10:00</th>
			<th scope="col" style="width:70px;">12:00</th>
			<th scope="col" style="width:70px;">14:00</th>
		</tr>
		<tr style="text-align:center;">
			<td>24°</td>
			<td>32°</td>
			<td>36°</td>
			<td>29°</td>
		</tr>
	</table>
</div>

<p>你想看看它是怎么上升和下降的，于是决定画一张折线图：</p>
<p class="mc-orig-center"><img src="/images/data/line-graph-deg.svg" alt="折线图显示气温从 8:00 的 24° 升到 12:00 的 36°，再降到 14:00 的 29°" height="279" width="345"></p>
<p class="mc-orig-center">这样数据就活起来了，对吧？<br>
你能看出午饭后气温降了多少。</p>
<div class="mc-orig-tip">
<p><b>什么时候应该用折线图？</b><br>
当数据有连续变化时（比如温度或身高），折线图最合适。把点连起来才说得通！</p>
<p>如果数据属于分开的类别（比如颜色或宠物种类），<a href="https://www.mathsisfun.com/data/bar-graphs.html" target="_blank" rel="noopener">条形图</a>是更好的选择。</p>
</div>

<h2>画折线图</h2>

<p>你可以用<a href="https://www.mathsisfun.com/data/data-graph.html" target="_blank" rel="noopener">数据图表（条形图、折线图和扇形图）</a>页面来做出这样的图。</p>
<p>或者你也可以自己动手画！</p>

<div class="mc-orig-example">
	<h3>例子：冰淇淋销售</h3>

	<div class="mc-orig-simple-table">

	<table class="mc-orig-center">
		<tr style="text-align:center;">
			<td colspan="7"><b> <em>表：</em> <em>冰淇淋销售</em></b></td>
		</tr>
		<tr style="text-align:center;">
			<th scope="col" style="width:60px;">周一</th>
			<th scope="col" style="width:60px;">周二</th>
			<th scope="col" style="width:60px;">周三</th>
			<th scope="col" style="width:60px;">周四</th>
			<th scope="col" style="width:60px;">周五</th>
			<th scope="col" style="width:60px;">周六</th>
			<th scope="col" style="width:60px;">周日</th>
		</tr>
		<tr style="text-align:center;">
			<td>$410</td>
			<td>$440</td>
			<td>$550</td>
			<td>$420</td>
			<td>$610</td>
			<td>$790</td>
			<td>$770</td>
		</tr>
	</table>
</div>

<p>我们让垂直刻度从 $0 到 $800，每隔 $200 画一个刻度标记</p>
<p class="mc-orig-center"><img src="/images/data/line-graph-1.jpg" alt="一条垂直的线，从下到上带有刻度标记" height="140" width="240"><br>
画一条带刻度标记的垂直刻度</p>
<p class="mc-orig-center"><img src="/images/data/line-graph-2.jpg" alt="垂直轴标着“销售额（美元）”，从 $0 到 $800 有刻度" height="140" width="240"><br>
给刻度标上数字，并给这个轴起个名字</p>
<p class="mc-orig-center"><img src="/images/data/line-graph-3.jpg" alt="图的坐标轴，横轴上标着周一到周日" height="140" width="240"><br>
画一条带刻度标记和标签的水平刻度</p>
<p class="mc-orig-center"><img src="/images/data/line-graph-4.jpg" alt="根据每天的冰淇淋销售额画出的点" height="140" width="240"><br>
为每个数据值画一个点</p>
<p class="mc-orig-center"><img src="/images/data/line-graph-5.jpg" alt="完整的折线图，标题为“冰淇淋销售”，各点用线段连起来" height="140" width="240"><br>
把点连起来，再给图起个标题</p>
</div>

<p><b>重要！</b> 一定要有：</p>
<ul>
	<li>一个标题</li>
	<li>带刻度标记和标签的垂直刻度</li>
	<li>带刻度标记和标签的水平刻度</li>
	<li>用线连起来的数据点</li>
</ul>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=683&amp;site=1&amp;qs=683_684_1430_1431_1432_2151_2152_2153_3770_3771" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=684&amp;site=1&amp;qs=683_684_1430_1431_1432_2151_2152_2153_3770_3771" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1430&amp;site=1&amp;qs=683_684_1430_1431_1432_2151_2152_2153_3770_3771" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1431&amp;site=1&amp;qs=683_684_1430_1431_1432_2151_2152_2153_3770_3771" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1432&amp;site=1&amp;qs=683_684_1430_1431_1432_2151_2152_2153_3770_3771" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2151&amp;site=1&amp;qs=683_684_1430_1431_1432_2151_2152_2153_3770_3771" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2152&amp;site=1&amp;qs=683_684_1430_1431_1432_2151_2152_2153_3770_3771" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2153&amp;site=1&amp;qs=683_684_1430_1431_1432_2151_2152_2153_3770_3771" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3770&amp;site=1&amp;qs=683_684_1430_1431_1432_2151_2152_2153_3770_3771" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3771&amp;site=1&amp;qs=683_684_1430_1431_1432_2151_2152_2153_3770_3771" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/data/data-graph.html" target="_blank" rel="noopener">制作折线图</a></li>
<li><a href="https://www.mathsisfun.com/data/bar-graphs.html" target="_blank" rel="noopener">条形图</a></li>
<li><a href="https://www.mathsisfun.com/data/pie-charts.html" target="_blank" rel="noopener">扇形图</a></li>
<li><a href="https://www.mathsisfun.com/data/pictographs.html" target="_blank" rel="noopener">象形图</a></li>
<li><a href="https://www.mathsisfun.com/data/histograms.html" target="_blank" rel="noopener">直方图</a></li>
<li><a href="https://www.mathsisfun.com/data/index.html" target="_blank" rel="noopener">数据索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
