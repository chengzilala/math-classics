---
id: slope
title: 斜率
faithful: true
seo_title: "斜率（坡度）：上升比水平距离、正负斜率与零斜率图解"
section: algebra
chapter: functions
category: 代数
level: 初中
summary: "直线的斜率是竖直变化除以水平变化：斜率 = Y 的变化 ÷ X 的变化。"
interaction: linear-function
interaction_note: "拖动图上的 A、B 两点，看斜率怎样随竖直与水平变化而改变。"
examples:
  - question: "直线每向右 3 格上升 3 格，斜率是多少？"
    answer: "1"
    note: "斜率 = 3 ÷ 3 = 1。"
  - question: "直线每向右 2 格上升 4 格，斜率是多少？"
    answer: "2"
    note: "斜率 = 4 ÷ 2 = 2，直线更陡，斜率更大。"
  - question: "直线每向右 5 格上升 3 格，斜率是多少？"
    answer: "0.6"
    note: "斜率 = 3 ÷ 5 = 0.6，直线较缓，斜率更小。"
  - question: "直线每向右 2 格下降 4 格，斜率是多少？"
    answer: "−2"
    note: "斜率 = −4 ÷ 2 = −2，直线向下，斜率为负。"
exercises:
  - kind: concept
    question: "斜率公式里，哪个量在分数的上面？"
    options:
      - "Y 的变化（竖直变化）"
      - "X 的变化（水平变化）"
      - "两点横坐标之和"
      - "两点的 y 值"
    answer: 0
    hint: "斜率 = 竖直变化 ÷ 水平变化。"
    note: "Y 的变化在上面，X 的变化在下面。"
  - kind: calc
    question: "直线上两点为 A(3, 4)、B(11, 8)，斜率是多少？"
    options:
      - "0.5"
      - "2"
      - "4"
      - "8"
    answer: 0
    hint: "用 (yA − yB) ÷ (xA − xB)，注意顺序一致。"
    note: "(4 − 8) ÷ (3 − 11) = (−4) ÷ (−8) = 0.5。"
  - kind: transfer
    question: "一条水平的直线，斜率是多少？"
    options:
      - "0"
      - "1"
      - "没有定义"
      - "无穷大"
    answer: 0
    hint: "水平线没有竖直变化。"
    note: "水平线竖直变化为 0，斜率 = 0 ÷ 某个非零数 = 0。"
checks:
  - label: 上升 3、右移 3 的斜率
    value: "3/3"
    expect: "1"
  - label: 上升 4、右移 2 的斜率
    value: "4/2"
    expect: "2"
  - label: 上升 3、右移 5 的斜率
    value: "3/5"
    expect: "0.6"
  - label: 下降 4、右移 2 的斜率
    value: "-4/2"
    expect: "-2"
  - label: 水平线的斜率
    value: "0/5"
    expect: "0"
  - label: A(3,4) 到 B(11,8) 的斜率
    value: "(8-4)/(11-3)"
    expect: "0.5"
updated: "2026-12-16"
---

<p class="mc-orig-center">直线的斜率（也叫<a href="https://www.mathsisfun.com/gradient.html" target="_blank" rel="noopener">坡度</a>）告诉我们它<b>有多陡</b>。</p>
<p class="mc-orig-larger">要找出斜率：</p>
<div class="mc-orig-center80">把<b>竖直变化</b>（向上或向下走了多远）除以<b>水平变化</b>（向旁边移动了多远）。</div>

<table style="border: 0; margin:auto;">
<tr>
<td class="mc-orig-large">斜率&nbsp;=&nbsp;<span class="mc-orig-f"><u>Y 的变化</u><em>X 的变化</em></span></td>
<td style="width:20px;">&nbsp;</td>
<td><img src="/images/algebra/slope.svg" alt="斜率三角形：竖直变化除以水平变化" height="173" width="273"></td>
</tr>
</table>
<p class="mc-orig-center">注意 <b>Y 在上面</b>，<b>X 在下面</b>。</p>
<p>玩一玩（拖动这些点）：</p>

<div class="mc-mif-widget" data-mif-widget="line-slope"></div>

<h2>例子：</h2>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/gradient1.gif" alt="网格上的直线：水平 3 格、竖直上升 3 格" height="143" width="144"></td>
<td>&nbsp;</td>
<td>
<p>这条直线的斜率 = <span class="mc-orig-intbl mc-orig-large"> <em>3</em> <strong>3</strong> </span> = <b>1</b></p>
<p><b>所以斜率等于 1</b></p>
<p>换句话说，每向右 3 步，直线就向上 3 步。因为两者相同，所以斜率是 1。</p></td>
</tr>
</table>
<div class="mc-orig-gap"></div>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/gradient3.gif" alt="网格上的陡直线：水平 2 格、竖直上升 4 格" height="145" width="147"></td>
<td>&nbsp;</td>
<td>
<p>这条直线的斜率 = <span class="mc-orig-intbl mc-orig-large"> <em>4</em> <strong>2</strong> </span> = <b>2</b></p></td>
</tr>
<tr class="mc-orig-center">
<td colspan="3">直线更陡，所以斜率更大。</td>
</tr>
</table>
<div class="mc-orig-gap"></div>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/gradient2.gif" alt="网格上的平缓直线：水平 5 格、竖直上升 3 格" height="150" width="152"></td>
<td>&nbsp;</td>
<td>
<p>这条直线的斜率 = <span class="mc-orig-intbl mc-orig-large"> <em>3</em> <strong>5</strong> </span> = <b>0.6</b></p></td>
</tr>
<tr class="mc-orig-center">
<td colspan="3">直线没那么陡，所以斜率更小。</td>
</tr>
</table>

<h2>正的还是负的？</h2>

<p>从左往右移动时，骑自行车的人得：</p>
<ul>
<li>在<b>负</b>斜率上向<b>下</b>冲（Nosedive）</li>
<li>在<b>正</b>斜率上<b>蹬</b>上去（Push up）</li>
</ul>
<p class="mc-orig-center"><img src="/images/geometry/slope-neg.svg" alt="骑自行车的人在负斜率上向右下滑行" height="80" width="130"> <img src="/images/geometry/slope-0.svg" alt="骑自行车的人在平的零斜率地面上" height="80" width="130"> <img src="/images/geometry/slope-pos.svg" alt="骑自行车的人在正斜率上向右蹬上坡" height="80" width="130"></p>
<p>测量直线时：</p>
<ul class="mc-orig-large">
<li>从左边开始，向<b>右是正的</b><br>
（向左则是负的）。</li>
<li><b>向上是正的</b>，向下是负的</li>
</ul>
<div class="mc-orig-gap"></div>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/gradient4.gif" alt="网格上的直线：水平 2 格、竖直下降 4 格" height="142" width="142"></td>
<td>&nbsp;</td>
<td>
<p>斜率 = <span class="mc-orig-intbl mc-orig-large"> <em>−4</em> <strong>2</strong> </span> = <b>−2</b></p></td>
</tr>
</table>
<div class="mc-orig-center">
<p>那条线越往右走就越往下，所以它的斜率是负的。</p>
</div>

<h2>水平直线</h2>

<div class="mc-orig-center">
<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/gradient5.gif" alt="网格上的水平直线：水平 5 格、竖直变化为 0" height="143" width="143"></td>
<td>&nbsp;</td>
<td>
<p>斜率 = <span class="mc-orig-intbl mc-orig-large"> <em>0</em> <strong>5</strong> </span> = <b>0</b></p></td>
</tr>
</table>
</div>

<p class="mc-orig-center">一条水平横穿的直线（水平线），斜率是零。</p>

<h2>竖直上下</h2>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/gradient6.gif" alt="网格上的竖直线：没有水平变化" height="143" width="144"></td>
<td>&nbsp;</td>
<td>
<p>斜率 = <span class="mc-orig-intbl mc-orig-large"> <em>3</em> <strong>0</strong> </span> = <span class="mc-orig-large">没有定义</span></p></td>
</tr>
</table>
<p class="mc-orig-center">最后这个有点棘手……你不能<a href="https://www.mathsisfun.com/numbers/dividing-by-zero.html" target="_blank" rel="noopener">除以零</a>，<br>
所以「竖直上下」的直线（竖直线）的斜率「没有定义」。</p>

<h2>用坐标来算</h2>

<p class="mc-orig-float-rt"><img src="/images/algebra/dist-2-points-c.svg" alt="直角三角形：水平直角边为 xA 减 xB，竖直直角边为 yA 减 yB"></p>

<p>当我们知道直线上的两个点 (x<sub>A</sub>, y<sub>A</sub>) 和 (x<sub>B</sub>, y<sub>B</sub>) 时，相减就能求出变化：</p>
<p class="mc-orig-center mc-orig-large">斜率 = <span class="mc-orig-f"><u>y<sub>A</sub> − y<sub>B</sub></u><em>x<sub>A</sub> − x<sub>B</sub></em></span></p>
<h2>上升与水平距离</h2>

<p>我们也把水平变化叫做「run」（水平距离），把竖直变化叫做「rise」（上升）或「fall」（下降）：</p>
<p class="mc-orig-center"><img src="/images/algebra/graph-rise-run.svg" alt="沿直线的直角三角形，竖直边标为 rise，水平边标为 run" height="197" width="238"></p>
<p class="mc-orig-center mc-orig-large">斜率 = <span class="mc-orig-f"><u>Rise</u><em>Run</em></span></p>

<p>它们只是不同的词，计算没有任何改变。</p>
<div class="mc-orig-tip"><p>一个有用的记法：你必须先 <b>Rise</b>（上升）才能 <b>Run</b>（水平移动）！</p></div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=2068&amp;site=1&amp;qs=2068_2069_2070_2071_2072_5316_5317_5318_5319_5320" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2069&amp;site=1&amp;qs=2068_2069_2070_2071_2072_5316_5317_5318_5319_5320" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2070&amp;site=1&amp;qs=2068_2069_2070_2071_2072_5316_5317_5318_5319_5320" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2071&amp;site=1&amp;qs=2068_2069_2070_2071_2072_5316_5317_5318_5319_5320" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2072&amp;site=1&amp;qs=2068_2069_2070_2071_2072_5316_5317_5318_5319_5320" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5316&amp;site=1&amp;qs=2068_2069_2070_2071_2072_5316_5317_5318_5319_5320" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5317&amp;site=1&amp;qs=2068_2069_2070_2071_2072_5316_5317_5318_5319_5320" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5318&amp;site=1&amp;qs=2068_2069_2070_2071_2072_5316_5317_5318_5319_5320" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5319&amp;site=1&amp;qs=2068_2069_2070_2071_2072_5316_5317_5318_5319_5320" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5320&amp;site=1&amp;qs=2068_2069_2070_2071_2072_5316_5317_5318_5319_5320" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/equation_of_line.html" target="_blank" rel="noopener">直线的方程</a></li>
<li><a href="https://www.mathsisfun.com/y_intercept.html" target="_blank" rel="noopener">直线的 Y 截距</a></li>
<li><a href="https://www.mathsisfun.com/quiz/linear_equation_test.html" target="_blank" rel="noopener">自我测验</a></li>
<li><a href="https://www.mathsisfun.com/straight-line-graph-calculate.html" target="_blank" rel="noopener">直线图象计算器</a></li>
<li><a href="https://www.mathsisfun.com/data/graphs-index.html" target="_blank" rel="noopener">图象索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 5 项先打开数学乐原文；其中「直线的方程」本站已有对应主题页（一次函数），可从课程目录进入。</p>
</div>
