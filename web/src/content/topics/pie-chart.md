---
id: pie-chart
title: 饼图
faithful: true
seo_title: "饼图怎么画、怎么看？扇形角度与百分比计算 + 在线练习"
section: data
chapter: charts
category: 数据
level: 小学
summary: "饼图用「饼的扇形」显示数据的相对大小：先算每个值占总数的百分比，再换算成 360° 圆里的度数。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "最喜欢的电影类型调查共 20 人，Comedy 4 人占百分之几？"
    answer: "20%"
    note: "4 ÷ 20 = 0.2 = 20%。"
  - question: "Comedy 对应的扇形圆心角是多少度？"
    answer: "72°"
    note: "4/20 × 360° = 72°。"
  - question: "学生成绩例子里 A 有 4 人、B 12 人、C 10 人、D 2 人，总人数是多少？"
    answer: "28 人"
    note: "4 + 12 + 10 + 2 = 28。"
exercises:
  - kind: concept
    question: "饼图主要用来显示什么？"
    options:
      - "数据的相对大小"
      - "随时间变化的趋势"
      - "两个数的差"
      - "数据的最大值"
    answer: 0
    hint: "想想「饼的扇形」想告诉你什么。"
    note: "饼图是一种用「饼的扇形」显示数据相对大小的特殊图表。"
  - kind: calc
    question: "Romance 有 6 人，总共 20 人，它的百分比和角度分别是多少？"
    options:
      - "30%，108°"
      - "20%，72°"
      - "25%，90°"
      - "5%，18°"
    answer: 0
    hint: "6/20 = 30%；再乘 360°。"
    note: "6/20 = 30%，6/20 × 360° = 108°。"
  - kind: transfer
    question: "Drama 有 1 人，总共 20 人，它的百分比和角度分别是多少？"
    options:
      - "5%，18°"
      - "20%，72°"
      - "10%，36°"
      - "1%，3.6°"
    answer: 0
    hint: "1/20 = 5%。"
    note: "1/20 = 5%，1/20 × 360° = 18°。"
checks:
  - label: "电影调查总人数"
    value: "4+5+6+1+4"
    expect: 20
  - label: "Comedy 占比"
    value: "4/20*100"
    expect: 20
  - label: "Comedy 角度"
    value: "4/20*360"
    expect: 72
  - label: "成绩总人数"
    value: "4+12+10+2"
    expect: 28
updated: "2026-12-17"
---

<div class="mc-orig-def">
<p><b>饼图</b>：一种用「饼的扇形」显示数据相对大小的特殊图表。</p>
</div>

<p>想象一下，你调查你的朋友们最喜欢哪一类电影：</p>
<div class="mc-orig-simple-table">

	<table class="mc-orig-center">
		<tr style="text-align:center;">
			<td colspan="5"><b><em>表格：</em> <em>最喜欢的电影类型</em></b></td>
		</tr>
		<tr style="text-align:center;">
			<th scope="col" style="width: 80px;" >Comedy</th>
			<th scope="col" style="width: 80px;" >Action</th>
			<th scope="col" style="width: 80px;" >Romance</th>
			<th scope="col" style="width: 80px;" >Drama</th>
			<th scope="col" style="width: 80px;" >SciFi</th>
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

<p>你可以用这张饼图来显示这些数据：</p>
<p class="mc-orig-center"><b><img src="/images/data/pie-chart-movies.svg" alt="饼图示例" style="max-width:100%" height="283" width="460"></b></p>
<p>这是显示相对大小的绝佳方式：一眼就能看出哪类电影最受欢迎、哪类最不受欢迎。</p>
<p>你可以用我们的 <a href="https://www.mathsisfun.com/data/data-graph.html" target="_blank" rel="noopener">数据图表（条形图、折线图和饼图）</a> 页面做出这样的图。</p>
<p class="mc-orig-larger">或者你也可以自己动手做……</p>

<h2>怎样自己动手做</h2>

<p>首先，把你的数据放进表格里（像上面那样），然后把所有数值加起来得到总数：</p>
<div class="mc-orig-simple-table">

	<table class="mc-orig-center">
		<tr style="text-align:center;">
			<td colspan="6"><b><em>表格：</em> <em>最喜欢的电影类型</em></b></td>
		</tr>
		<tr style="text-align:center;">
			<th scope="col" style="width: 80px;" >Comedy</th>
			<th scope="col" style="width: 80px;" >Action</th>
			<th scope="col" style="width: 80px;">Romance</th>
			<th scope="col" style="width: 80px;">Drama</th>
			<th scope="col" style="width: 80px;" >SciFi</th>
			<th scope="col" style="width: 80px;">合计</th>
		</tr>
		<tr style="text-align:center;">
			<td>4</td>
			<td>5</td>
			<td>6</td>
			<td>1</td>
			<td>4</td>
			<th scope="col"><b>20</b></th>
		</tr>
	</table>
</div>

<p>接下来，把每个数值除以总数再乘 100，得到百分比：</p>
<div class="mc-orig-simple-table">

	<table class="mc-orig-center">
		<tr style="text-align:center;">
			<th scope="col" style="width: 80px;">Comedy</th>
			<th scope="col" style="width: 80px;" >Action</th>
			<th scope="col" style="width: 80px;" >Romance</th>
			<th scope="col" style="width: 80px;" >Drama</th>
			<th scope="col" style="width: 80px;">SciFi</th>
			<th scope="col" style="width: 80px;">合计</th>
		</tr>
		<tr style="text-align:center;">
			<td>4</td>
			<td>5</td>
			<td>6</td>
			<td>1</td>
			<td>4</td>
			<th scope="col"><b>20</b></th>
		</tr>
		<tr style="text-align:center;">
			<td>4/20<br>
= <b class="mc-orig-hilite">20%</b></td>
			<td>5/20<br>
= <b class="mc-orig-hilite">25%</b></td>
			<td>6/20<br>
= <b class="mc-orig-hilite">30%</b></td>
			<td>1/20<br>
= <b class="mc-orig-hilite">5%</b></td>
			<td>4/20<br>
= <b class="mc-orig-hilite">20%</b></td>
			<th scope="col"><b>100%</b></th>
		</tr>
	</table>
</div>

<div class="mc-orig-gap"></div>
<p>现在来算每个「饼的扇形」（正规叫法是<a href="https://www.mathsisfun.com/geometry/circle-sector-segment.html" target="_blank" rel="noopener">扇形</a>）要占多少度。</p>
<p class="mc-orig-large">一个整圆有 <b>360 度</b>，所以我们这样算：</p>
<div class="mc-orig-simple-table">

	<table class="mc-orig-center">
		<tr style="text-align:center;">
			<th scope="col" >Comedy</th>
			<th scope="col" >Action</th>
			<th scope="col" >Romance</th>
			<th scope="col" >Drama</th>
			<th scope="col" >SciFi</th>
			<th scope="col" >合计</th>
		</tr>
		<tr style="text-align:center;">
			<td>4</td>
			<td>5</td>
			<td>6</td>
			<td>1</td>
			<td>4</td>
			<th scope="col"><b>20</b></th>
		</tr>
		<tr style="text-align:center;">
			<td><b>20%</b></td>
			<td><b>25%</b></td>
			<td><b>30%</b></td>
			<td><b>5%</b></td>
			<td><b>20%</b></td>
			<th scope="col"><b>100%</b></th>
		</tr>
		<tr style="text-align:center;">
			<td>4/20 × 360°<br>
= <b class="mc-orig-hilite">72°</b></td>
			<td>5/20 × 360°<br>
= <b class="mc-orig-hilite">90°</b></td>
			<td>6/20 × 360°<br>
= <b class="mc-orig-hilite">108°</b></td>
			<td>1/20 × 360°<br>
= <b class="mc-orig-hilite">18°</b></td>
			<td>4/20 × 360°<br>
= <b class="mc-orig-hilite">72°</b></td>
			<th scope="col"><b>360°</b></th>
		</tr>
	</table>
</div>

<div class="mc-orig-gap"></div>
<p>现在你可以动手画了！</p>
<p class="mc-orig-float-rt"><b><img src="/images/data/pie-chart-drawing.gif" alt="饼图绘制" height="223" width="208"></b></p>
<p>画一个圆！</p>
<p>然后<a href="https://www.mathsisfun.com/geometry/protractor-using.html" target="_blank" rel="noopener">用你的量角器</a>量出每个扇形的度数。</p>
<p class="mc-orig-large" style="text-align:right">这里我演示第一个扇形：</p>
<p>最后给每个扇形涂上颜色、标上标签，比如「<b>Comedy：4（20%）</b>」等等。</p>
<p class="mc-orig-center">（别忘了写标题！）</p>
<p class="mc-orig-center"><img src="/images/data/pie-chart-movies.svg" alt="饼图示例" style="max-width:100%" height="283" width="460"></p>

<h2>另一个例子</h2>

<p>你可以用饼图显示很多东西的相对大小，比如：</p>
<ul>
	<li>人们开的是什么类型的车，</li>
	<li>一家商店在不同日子有多少顾客，等等</li>
	<li>不同品种的狗有多受欢迎</li>
</ul>

<div class="mc-orig-example">
	<h3>例：学生成绩</h3>

	<p>下面是最近一次考试中各个成绩的学生人数：</p>
	<div class="mc-orig-simple-table">

	<table border="1" class="mc-orig-center">
		<tr style="text-align:center;">
			<td style="width: 50px;"><b>A</b></td>
			<td style="width: 50px;"><b>B</b></td>
			<td style="width: 50px;"><b>C</b></td>
			<td style="width: 50px;"><b>D</b></td>
		</tr>
		<tr style="text-align:center;">
			<td>4</td>
			<td>12</td>
			<td>10</td>
			<td>2</td>
		</tr>
	</table>
</div>

<p>下面是对应的饼图：</p>
<p class="mc-orig-center"><b><img src="/images/data/pie-chart-example.svg" alt="饼图示例" height="280" width="425"></b></p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=681&amp;site=1&amp;qs=681_3768_682_1426_1427_1428_3769_2156_2157_2158" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3768&amp;site=1&amp;qs=681_3768_682_1426_1427_1428_3769_2156_2157_2158" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=682&amp;site=1&amp;qs=681_3768_682_1426_1427_1428_3769_2156_2157_2158" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1426&amp;site=1&amp;qs=681_3768_682_1426_1427_1428_3769_2156_2157_2158" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1427&amp;site=1&amp;qs=681_3768_682_1426_1427_1428_3769_2156_2157_2158" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1428&amp;site=1&amp;qs=681_3768_682_1426_1427_1428_3769_2156_2157_2158" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3769&amp;site=1&amp;qs=681_3768_682_1426_1427_1428_3769_2156_2157_2158" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2156&amp;site=1&amp;qs=681_3768_682_1426_1427_1428_3769_2156_2157_2158" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2157&amp;site=1&amp;qs=681_3768_682_1426_1427_1428_3769_2156_2157_2158" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2158&amp;site=1&amp;qs=681_3768_682_1426_1427_1428_3769_2156_2157_2158" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/data/data-graph.html" target="_blank" rel="noopener">做一个饼图</a></li>
<li><a href="https://www.mathsisfun.com/data/bar-graphs.html" target="_blank" rel="noopener">条形图</a></li>
<li><a href="https://www.mathsisfun.com/data/line-graphs.html" target="_blank" rel="noopener">折线图</a></li>
<li><a href="https://www.mathsisfun.com/data/pictographs.html" target="_blank" rel="noopener">象形图</a></li>
<li><a href="https://www.mathsisfun.com/data/histograms.html" target="_blank" rel="noopener">直方图</a></li>
<li><a href="https://www.mathsisfun.com/data/index.html" target="_blank" rel="noopener">数据索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
