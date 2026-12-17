---
id: bar-chart
title: 条形图
faithful: true
seo_title: "条形图（柱状图）怎么读？条形图的要素、例子与直方图的区别"
section: data
chapter: charts
category: 数据
level: 小学
summary: "条形图用不同高度的条来显示数据，适合展示分类数据之间的相对大小；连续数据则用直方图。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察条形图的变化。"
examples:
  - question: "145 人里最喜欢蓝莓的有多少人？"
    answer: "40 人"
    note: "在“最喜爱的水果”调查中，蓝莓有 40 人选择，是最多的。"
  - question: "学生成绩条形图里，哪个等级的人数最多？"
    answer: "B（12 人）"
    note: "B 有 12 人，C 有 10 人，A 有 4 人，D 有 2 人。"
  - question: "哪种数据适合用直方图而不是条形图？"
    answer: "连续数据（如身高）"
    note: "直方图每根条代表一个数值范围，条与条之间相连。"
exercises:
  - kind: concept
    question: "一个规范的条形图需要具备下面哪一项？"
    options:
      - "标题、坐标轴标签，数值从零开始"
      - "数值从 10 开始"
      - "只有彩色的条"
      - "不需要标题"
    answer: 0
    hint: "a bar graph needs: a title, labels, values start at zero."
    note: "条形图需要标题、坐标轴标签，并且数值要从零开始。"
  - kind: calc
    question: "“最喜爱的水果”调查里，选苹果和选橙子的各有多少人？"
    options:
      - "苹果 35 人，橙子 30 人"
      - "苹果 30 人，橙子 35 人"
      - "苹果 10 人，橙子 25 人"
      - "苹果 40 人，橙子 5 人"
    answer: 0
    hint: "看表格的第二行。"
    note: "苹果 35 人，橙子 30 人。"
  - kind: transfer
    question: "直方图里每根条代表什么？"
    options:
      - "一个数值范围（如 150-200 cm）"
      - "一个类别（如喜剧、剧情）"
      - "某个人的名字"
      - "一个颜色"
    answer: 0
    hint: "histogram each bar is a number range."
    note: "直方图每根条代表一个数值范围，而且条的排列顺序有意义，通常彼此相连。"
checks:
  - label: "最喜爱的水果：总人数"
    value: "35+30+10+25+40+5"
    expect: 145
  - label: "学生成绩：总人数"
    value: "4+12+10+2"
    expect: 28
  - label: "最喜欢的电影：总票数"
    value: "4+5+6+1+4"
    expect: 20
updated: "2026-12-17"
---

<div class="mc-orig-def">
<p><b>条形图</b>（也叫柱状图，Bar Chart）是用不同高度的条来显示数据的一种图形。</p>
</div>

<p>想象你调查你的朋友，看看他们最喜欢哪一类电影：</p>
<div class="mc-orig-simple-table">

	<table class="mc-orig-center">
		<tr style="text-align:center;">
			<td colspan="5"><b><em>表：</em> <em>最喜欢的电影类型</em></b></td>
		</tr>
		<tr style="text-align:center;">
			<th style="width: 80px;" scope="col">喜剧</th>
			<th style="width: 80px;" scope="col">动作</th>
			<th style="width: 80px;" scope="col">爱情</th>
			<th style="width: 80px;" scope="col">剧情</th>
			<th style="width: 80px;" scope="col">科幻</th>
		</tr>
		<tr style="text-align:center;">
			<td>4</td>
			<td>5</td>
			<td>6</td>
			<td>1</td>
			<td>4</td>
		</tr>
	</table>
</div>

<p>我们可以把它画成这样的条形图：</p>
<p class="mc-orig-center"><img src="/images/data/bar-chart-movies.svg" alt="条形图显示最喜欢的电影类型：喜剧（4）、动作（5）、爱情（6）、剧情（1）、科幻（4）" height="253" width="355"></p>
<p>这是展示相对大小的好办法：一眼就能看出哪类电影最受欢迎，哪类最不受欢迎。</p>
<div class="mc-orig-headsup">

<h3>条形图需要：</h3>

<ul>
	<li>一个<b>标题</b>，告诉我们这张图讲的是什么</li>
	<li>坐标轴上的<b>标签</b>，让我们知道自己在看什么</li>
	<li>数值要<b>从零开始</b>。如果从更高的数开始，会让很小的差别看起来比实际大得多</li>
</ul>

</div>

<p>我们可以用条形图来展示很多事物的相对大小，比如人们开什么类型的车、一家商店在不同日子有多少顾客，等等。</p>

<div class="mc-orig-example">
	<h3>例子：最喜欢的水果</h3>

	<p>一项针对 145 人的调查问：“哪种水果最好吃？”</p>
	<div class="mc-orig-simple-table">

	<table class="mc-orig-center" style="border-spacing: 5px;">
		<tr style="text-align:center;">
			<td>水果：</td>
			<td style="width: 60px;"><b>苹果</b></td>
			<td style="width: 60px;"><b>橙子</b></td>
			<td style="width: 60px;"><b>香蕉</b></td>
			<td style="width: 60px;"><b>猕猴桃</b></td>
			<td style="width: 60px;"><b>蓝莓</b></td>
			<td style="width: 60px;"><b>葡萄</b></td>
		</tr>
		<tr style="text-align:center;">
			<td>人数：</td>
			<td>35</td>
			<td>30</td>
			<td>10</td>
			<td>25</td>
			<td>40</td>
			<td>5</td>
		</tr>
	</table>
</div>

<p>下面是它的条形图：</p>
<p class="mc-orig-center"><img src="/images/data/bar-graph-fruit.svg" alt="竖向条形图，显示 145 人对水果的偏好" height="255" width="382"></p>
<p>这群人认为蓝莓最好吃。</p>
<p>条形图也可以是<b>横向</b>的，像这样：</p>
<p class="mc-orig-center"><img src="/images/data/bar-graph-horiz.svg" alt="横向条形图，显示对水果的偏好" height="278" width="293"></p>
</div>

<div class="mc-orig-example">
	<h3>例子：学生成绩</h3>

	<p>在最近的一次测验里，有这么多学生拿到了这些等级：</p>

	<table class="mc-orig-center">
		<tr style="text-align:center;">
			<td>成绩：</td>
			<td style="width: 45px;"><b>A</b></td>
			<td style="width: 45px;"><b>B</b></td>
			<td style="width: 45px;"><b>C</b></td>
			<td style="width: 45px;"><b>D</b></td>
		</tr>
		<tr style="text-align:center;">
			<td>学生：</td>
			<td>4</td>
			<td>12</td>
			<td>10</td>
			<td>2</td>
		</tr>
	</table>
	<p>下面是它的条形图：</p>
	<p class="mc-orig-center"><img src="/images/data/bar-chart-example.svg" alt="学生成绩条形图：A（4）、B（12）、C（10）、D（2）" height="244" width="360"></p>
</div>

<p>你可以用我们的<a href="https://www.mathsisfun.com/data/data-graph.html" target="_blank" rel="noopener">数据图表（条形图、折线图、点图、扇形图、直方图）</a>页面来做出这样的图。</p>

<h2>条形图与直方图</h2>

<p class="mc-orig-float-rt"><img src="/images/data/bar-chart-vs-histogram.svg" alt="对比图：条形图的条之间有间隙，直方图的条之间没有间隙" height="199" width="373"></p>
<p>当我们的数据属于<b>类别</b>（比如喜剧、剧情等等）时，条形图最合适。</p>
<p>当我们有<a href="https://www.mathsisfun.com/data/data-discrete-continuous.html" target="_blank" rel="noopener">连续数据</a>（比如一个人的身高）时，我们用<a href="https://www.mathsisfun.com/data/histograms.html" target="_blank" rel="noopener">直方图</a>。</p>
<ul class="mc-orig-large">
	<li>在<b>条形图</b>里，每根条是一个<b>类别</b>（比如国家或最喜欢的电影）。条通常可以按任意顺序排列，彼此之间<b>有间隙</b>。</li>
	<li>在<b>直方图</b>里，每根条是一个<b>数值范围</b>（比如 150-200 cm）。顺序很重要，而且这些条通常<b>彼此相连</b>，因为数轴是连续的</li>
</ul>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=678&amp;site=1&amp;qs=678_679_1424_1425_1429_2149_2150_3765_3766_3767" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=679&amp;site=1&amp;qs=678_679_1424_1425_1429_2149_2150_3765_3766_3767" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1424&amp;site=1&amp;qs=678_679_1424_1425_1429_2149_2150_3765_3766_3767" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1425&amp;site=1&amp;qs=678_679_1424_1425_1429_2149_2150_3765_3766_3767" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1429&amp;site=1&amp;qs=678_679_1424_1425_1429_2149_2150_3765_3766_3767" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2149&amp;site=1&amp;qs=678_679_1424_1425_1429_2149_2150_3765_3766_3767" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2150&amp;site=1&amp;qs=678_679_1424_1425_1429_2149_2150_3765_3766_3767" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3765&amp;site=1&amp;qs=678_679_1424_1425_1429_2149_2150_3765_3766_3767" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3766&amp;site=1&amp;qs=678_679_1424_1425_1429_2149_2150_3765_3766_3767" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3767&amp;site=1&amp;qs=678_679_1424_1425_1429_2149_2150_3765_3766_3767" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/data/data-graph.html" target="_blank" rel="noopener">制作条形图</a></li>
<li><a href="https://www.mathsisfun.com/data/line-graphs.html" target="_blank" rel="noopener">折线图</a></li>
<li><a href="https://www.mathsisfun.com/data/pie-charts.html" target="_blank" rel="noopener">扇形图</a></li>
<li><a href="https://www.mathsisfun.com/data/pictographs.html" target="_blank" rel="noopener">象形图</a></li>
<li><a href="https://www.mathsisfun.com/data/histograms.html" target="_blank" rel="noopener">直方图</a></li>
<li><a href="https://www.mathsisfun.com/data/index.html" target="_blank" rel="noopener">数据索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
