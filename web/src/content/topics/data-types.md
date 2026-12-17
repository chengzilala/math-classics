---
id: data-types
title: 什么是数据？
faithful: true
seo_title: "什么是数据？定性数据、定量数据、离散与连续、普查与抽样"
section: data
chapter: statistics
category: 数据
level: 初中
summary: "数据是事实的集合。它可以是定性的（描述性的）或定量的（数值性的）；定量数据又分离散与连续。收集数据可以做普查或抽样。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察数据的分布。"
examples:
  - question: "“他重 25.5 千克”属于定性数据还是定量数据？"
    answer: "定量数据（连续）"
    note: "25.5 千克是测量出来的数值，可以取范围内的任何值，所以是连续的定量数据。"
  - question: "“他有 4 条腿”属于哪种数据？"
    answer: "定量数据（离散）"
    note: "4 是数出来的整数，只能取特定值，所以是离散的定量数据。"
  - question: "要了解俱乐部全部 120 人的年龄，问遍所有人叫什么？"
    answer: "普查"
    note: "对群体中的每一个成员都收集数据，就是普查。"
exercises:
  - kind: concept
    question: "“他有长毛”属于哪一类数据？"
    options:
      - "定性数据"
      - "离散的定量数据"
      - "连续的定量数据"
      - "都不是"
    answer: 0
    hint: "这是描述性的信息，不是数字。"
    note: "定性数据是描述性的信息，用来描述事物。"
  - kind: calc
    question: "“他身长 565 毫米”属于哪一类数据？"
    options:
      - "定性数据"
      - "离散的定量数据"
      - "连续的定量数据"
      - "无法判断"
    answer: 2
    hint: "长度是测量出来的，可以取范围内的任何值。"
    note: "565 毫米是测量值，可以连续变化，属于连续的定量数据。"
  - kind: transfer
    question: "只调查今天下午在场的俱乐部成员，这属于？"
    options:
      - "普查"
      - "抽样"
      - "观察"
      - "实验"
    answer: 1
    hint: "只对群体中被选中的成员收集数据。"
    note: "只对部分成员收集数据，就是抽样。"
checks:
  - label: "离散与连续：4 条腿 + 2 个兄弟"
    value: "4 + 2"
    expect: 6
  - label: "抽样比例：120 人中调查 30 人"
    value: "30/120"
    expect: "1/4"
updated: "2026-12-17"
---

<p>数据是事实的集合，比如数字、文字、测量值、观察结果，或者对事物的简单描述。</p>

<h2>定性还是定量</h2>

<p>数据可以是定性的，也可以是定量的。</p>
<ul>
	<li><strong>定性数据</strong>是描述性的信息（它<i>描述</i>某样东西）</li>
	<li><strong>定量数据</strong>是数值性的信息（数字）</li>
</ul>
<p class="mc-orig-center"><img src="/images/data/data-types.svg" alt="数据的类型" height="244" width="351"></p>
<p><strong>定量数据</strong>可以分成<a href="https://www.mathsisfun.com/data/data-discrete-continuous.html" target="_blank" rel="noopener">离散的或连续的</a>：</p>
<ul>
	<li><b>离散数据</b>只能取某些特定的值（比如整数）</li>
	<li><b>连续数据</b>可以取（某个范围内的）任何值</li>
</ul>
<p>简单说：<b>离散数据</b>是数出来的，<b>连续数据</b>是量出来的。</p>

<div class="mc-orig-example">
	<h3>例子：关于狗狗阿罗（Arrow），我们知道些什么？</h3>

	<p class="mc-orig-float-rt"><img src="/images/data/ariel.jpg" alt="狗狗阿罗" height="185" width="200"></p>
	<p><b>定性</b>：</p>
	<ul>
		<li>它是棕色和黑色的</li>
		<li>它的毛很长</li>
		<li>它精力很旺盛</li>
	</ul>
	<p><b>定量</b>：</p>
	<ul>
		<li>离散：
		<ul>
			<li>它有 4 条腿</li>
			<li>它有 2 个兄弟</li>
		</ul>
		</li>
		<li>连续：
		<ul>
			<li>它重 25.5 千克</li>
			<li>它高 565 毫米</li>
		</ul>
		</li>
	</ul>
</div>

<div class="mc-orig-words">
<p>想帮你记住，可以想成“<b>定</b>量就是<b>量</b>（Quantity）”</p>
</div>

<h2>更多例子</h2>

<p><b>定性</b>：</p>
<ul>
	<li>朋友们最喜欢的度假目的地</li>
	<li>你所在小镇最常见的名字</li>
	<li>人们怎样形容一款新香水的气味</li>
</ul>
<p><b>定量</b>：</p>
<ul>
	<li>身高（连续）</li>
	<li>体重（连续）</li>
	<li>一朵花的花瓣数（离散）</li>
	<li>商店里的顾客数（离散）</li>
</ul>

<h2>收集</h2>

<p>数据可以通过很多方式收集。最简单的方式是直接观察。</p>

<div class="mc-orig-example">
	<h3>例子：数汽车</h3>

	<p class="mc-orig-center"><img src="/images/data/cars-road.jpg" alt="路上的汽车" height="129" width="400"></p>
	<p>你想知道在 10 分钟的时间里有多少辆汽车经过路上某个固定点。</p>
	<p>那就：站在那条路附近，数一数 10 分钟里经过的汽车。</p>
	<p>你还可以在一天里的不同时段、以及不同的日子，多记录一些 10 分钟的时段！</p>
</div>

<p>我们通过做<a href="https://www.mathsisfun.com/data/survey-conducting.html" target="_blank" rel="noopener">调查</a>来收集数据。</p>

<h2>普查还是抽样</h2>

<p><b>普查</b>是对群体中的<b>每一个</b>成员（整个“总体”）收集数据。</p>
<p><b>抽样</b>是只对群体中<b>被选中的成员</b>收集数据。</p>

<div class="mc-orig-example">
	<h3>例子：你当地足球俱乐部有 120 人</h3>

	<p>你可以问每个人（全部 120 人）他们的年龄。这就是普查。</p>
	<p>或者，你也可以只选今天下午在那里的人。这就是抽样。</p>
</div>
<p>普查很准确，但很难做。抽样没有那么准确，但可能已经够好，而且容易得多。</p>

<h2>语言</h2>

<div class="mc-orig-def">

<h3>是“数据”还是“数据项”？</h3>

<p>单数形式是“datum”（数据项），所以我们说“那个数据项<b>很</b>高”。</p>
<p>“data”是复数，所以我们说“这些数据<b>是</b>可用的”；但 data 也可以指事实的<b>集合</b>，所以说“这组数据<b>是</b>可用的”也没问题。</p>
</div>
<p>&nbsp;</p>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1893&amp;site=1&amp;qs=1893_1894_1895_1896_3762_3763_3764" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1894&amp;site=1&amp;qs=1893_1894_1895_1896_3762_3763_3764" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1895&amp;site=1&amp;qs=1893_1894_1895_1896_3762_3763_3764" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1896&amp;site=1&amp;qs=1893_1894_1895_1896_3762_3763_3764" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3762&amp;site=1&amp;qs=1893_1894_1895_1896_3762_3763_3764" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3763&amp;site=1&amp;qs=1893_1894_1895_1896_3762_3763_3764" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3764&amp;site=1&amp;qs=1893_1894_1895_1896_3762_3763_3764" target="_blank" rel="noopener">问题7&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/data/data-discrete-continuous.html" target="_blank" rel="noopener">离散还是连续</a></li>
<li><a href="https://www.mathsisfun.com/data/index.html" target="_blank" rel="noopener">数据索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
