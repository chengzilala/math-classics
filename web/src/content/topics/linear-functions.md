---
id: linear-functions
title: 一次函数
faithful: true
seo_title: "一次函数 y = mx + b：直线方程、斜率与截距图文讲解"
section: algebra
chapter: functions
category: 代数
level: 初中
summary: "直线的方程通常写成 y = mx + b：m 是斜率，b 是直线与 y 轴相交时的 y 值。"
interaction: linear-function
interaction_note: "拖动 m、b 滑块和 Zoom，观察直线 y = mx + b 怎样变化。"
examples:
  - question: "直线 y = 2x + 1，当 x = 1 时 y 等于多少？"
    answer: "3"
    note: "y = 2 × 1 + 1 = 3。"
  - question: "直线 y = 2x + 1，当 x = 7 时 y 等于多少？"
    answer: "15"
    note: "y = 2 × 7 + 1 = 15。"
  - question: "点 (4, 3) 在直线 y = ½x + 1 上吗？"
    answer: "在"
    note: "½ × 4 + 1 = 2 + 1 = 3，等式成立，所以在直线上。"
  - question: "点 (2, 6) 在直线 y = 2x + 1 上吗？"
    answer: "不在"
    note: "2 × 2 + 1 = 5，6 ≠ 5，所以不在直线上。"
exercises:
  - kind: concept
    question: "在 y = mx + b 里，b 表示什么？"
    options:
      - "当 x = 0 时 y 的值"
      - "直线的斜率"
      - "x 轴上的截距"
      - "直线与 x 轴的交点"
    answer: 0
    hint: "看 x = 0 时 y 等于什么。"
    note: "b 是直线与 Y 轴相交处 y 的值。"
  - kind: calc
    question: "已知直线过 (1, 0) 和 (2, 2)，它的斜率 m 是多少？"
    options:
      - "2"
      - "1"
      - "0.5"
      - "−2"
    answer: 0
    hint: "m = 竖直变化 ÷ 水平变化。"
    note: "m = (2 − 0) / (2 − 1) = 2。"
  - kind: transfer
    question: "点 (2, 6) 在直线 y = 2x + 1 上吗？"
    options:
      - "不在，因为 2×2+1 = 5，不等于 6"
      - "在，因为 x=2 时 y=6"
      - "在，因为 2+2+1 = 6"
      - "不在，因为 x 不能取 2"
    answer: 0
    hint: "把 x = 2 代入方程看是否等于 6。"
    note: "2 × 2 + 1 = 5 ≠ 6，所以点不在直线上。"
checks:
  - label: y = 2x + 1 在 x = 1 时
    value: "2*1+1"
    expect: "3"
  - label: y = 2x + 1 在 x = 7 时
    value: "2*7+1"
    expect: "15"
  - label: y = ½x + 1 在 x = 4 时
    value: "(1/2)*4+1"
    expect: "3"
  - label: y = 2x + 1 在 x = 2 时
    value: "2*2+1"
    expect: "5"
  - label: 过 (1,0) 与 (2,2) 的斜率
    value: "(2-0)/(2-1)"
    expect: "2"
  - label: 直线 y = −3x 在 x = 2 时
    value: "-3*2"
    expect: "-6"
updated: "2026-12-16"
---

<p>直线的方程通常这样写：</p>
<div class="mc-orig-center80">
<div class="mc-orig-center mc-orig-largest">y = mx + b</div>
</div>

<p class="mc-orig-center mc-orig-large">（在英国写作「y = mx + c」，<a href="#Countrynote">见下文</a>）</p>
<div class="mc-orig-gap"></div>

<h3>它代表什么？</h3>

<p class="mc-orig-float-lt"><img src="/images/algebra/y-mxpb-graph.svg" alt="坐标图上画着斜率为 m、y 截距为 b 的直线" height="241" width="183"></p>

<table class="mc-orig-center mc-orig-large">
<tr>
<td colspan="2"><img src="/images/algebra/y-mxpb.svg" alt="直线方程 y=mx+b" height="74" width="247"></td>
</tr>
<tr>
<td style="text-align:center;">
<div class="mc-orig-box-row">
<div class="mc-orig-box"><a href="https://www.mathsisfun.com/geometry/slope.html" target="_blank" rel="noopener">斜率</a>，或者<br>
<a href="https://www.mathsisfun.com/gradient.html" target="_blank" rel="noopener">坡度</a></div>
<div class="mc-orig-box"><b>x=0</b>&nbsp;时的&nbsp;<b>y</b>&nbsp;值<br>
<i>（见<a href="https://www.mathsisfun.com/y_intercept.html" target="_blank" rel="noopener">Y 截距</a>）</i></div>
</div></td>
<td style="text-align:right;"></td>
</tr>
</table>

<div class="mc-orig-gap"></div>
<div class="mc-orig-float-rt">
<ul>
<li class="mc-orig-large"><b>y</b> = 向上多远</li>
<li class="mc-orig-large"><b>x</b> = 向右多远</li>
<li class="mc-orig-large"><b>m</b> = 斜率或坡度（直线有多陡）</li>
<li class="mc-orig-large"><b>b</b> = <b>x=0</b> 时 <b>y</b> 的值</li>
</ul>
</div>

<div style="clear:both"></div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-center">在这里玩一玩（试试滑块）：</div>

<div class="mc-mif-widget" data-mif-widget="line-grapher"></div>
<div class="mc-orig-gap"></div>
<p class="mc-orig-float-rt"><img src="/images/algebra/y-mxpb-intercept.svg" alt="y=mx+b 截距" height="83" width="148"></p>

<h2>怎样找出「m」和「b」？</h2>

<ul>
<li><span class="mc-orig-large">b</span> 很简单：只要看直线在哪里穿过 Y 轴</li>
<li><span class="mc-orig-large">m</span>（斜率）需要算一算：</li>
</ul>
<div class="mc-orig-center">
<div class="mc-orig-box mc-orig-larger"><br>
<b>m</b>&nbsp;=&nbsp;<span class="mc-orig-f"><u>Y 的变化</u><em>X 的变化</em></span></div>
<div class="mc-orig-box"><img src="/images/algebra/slope.svg" alt="坡度" height="173" width="273"></div>
</div>

<h3>知道这些，我们就能求出直线的方程：</h3>

<div class="mc-orig-example">
<h3>例 1</h3>

<p class="mc-orig-center"><img src="/images/data/2xp1-graph.gif" alt="直线 y 等于 2x 加 1 的图象，与 y 轴交于 1" height="247" width="215"></p>
<p class="mc-orig-large mc-orig-center">m = <span class="mc-orig-f"><u>2</u><em>1</em></span> = 2</p>
<p class="mc-orig-center"><span class="mc-orig-large">b = 1 </span><i>（x=0 时 <b>y</b> 的值）</i><br></p>
<p>把它代入 <b>y = mx + b</b> 就得到：</p>
<p class="mc-orig-center mc-orig-larger">y = 2x + 1</p>
</div>

<div class="mc-orig-center80">
<p>有了这个方程，我们现在可以……</p>
<p class="mc-orig-center">……给 <span class="mc-orig-large">x</span> 选任意一个值，求出对应的 <span class="mc-orig-large">y</span> 值</p>
<p>例如，当 <span class="mc-orig-large">x</span> 是 1：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">y = 2×<b>1</b> + 1 = 3</span></p>
<p>所以当 <span class="mc-orig-large">x=1</span> 时，我们有 <span class="mc-orig-large">y=3</span></p>
<p>你可以自己检查 <span class="mc-orig-large">x=1</span>、<span class="mc-orig-large">y=3</span> 确实在这条直线上。</p>
<p><br></p>
<p>或者给 <span class="mc-orig-large">x</span> 选另一个值，比如 7：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">y = 2×<b>7</b> + 1 = 15</span></p>
<p>所以当 <span class="mc-orig-large">x=7</span> 时，我们有 <span class="mc-orig-large">y=15</span></p>
</div>

<h2>这个点在直线上吗？</h2>

<p>把 x 和 y 的值<b>代入</b>方程，就能检验一个点是否在直线上。</p>

<div class="mc-orig-example">
<h3>例子：(4, 3) 在直线 y = <span class="mc-orig-f"><u>1</u><em>2</em></span>x + 1 上吗？</h3>

<p>点是 <b>(4, 3)</b>，所以 <b>x = 4</b>、<b>y = 3</b>。</p>
<p>把它们代入方程试试：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">3 <b>?=</b></div>
<div class="mc-orig-rt"><span class="mc-orig-f"><u>1</u><em>2</em></span>×4 + 1</div>
<div class="mc-orig-lt">3 <b>?=</b></div>
<div class="mc-orig-rt">2 + 1</div>
<div class="mc-orig-lt">3 <b>?=</b></div>
<div class="mc-orig-rt">3</div>
</div>

<p><b>是的！</b>方程成立，所以点 (4, 3) <b>在</b>直线上。</p>
</div>

<div class="mc-orig-example">
<h3>例子：(2, 6) 在直线 y = 2x + 1 上吗？</h3>

<p>点是 <b>(2, 6)</b>，所以 <b>x = 2</b>、<b>y = 6</b>。</p>

<div class="mc-orig-two">
<div class="mc-orig-lt">6 <b>?=</b></div>
<div class="mc-orig-rt">2×2 + 1</div>
<div class="mc-orig-lt">6 <b>?=</b></div>
<div class="mc-orig-rt">4 + 1</div>
<div class="mc-orig-lt">6 <b>?=</b></div>
<div class="mc-orig-rt">5</div>
</div>

<p><b>不在！</b>6 不等于 5，所以点 (2, 6) <b>不在</b>直线上。</p>
</div>

<h2>斜率是正还是负？</h2>

<p>从左往右看，骑自行车的人正斜率上得<b>踩</b>踏板：</p>
<p class="mc-orig-center"><img src="/images/geometry/slope-neg.svg" alt="骑自行车的人下负斜率" height="80" width="130"> <img src="/images/geometry/slope-0.svg" alt="骑自行车的人在平的零斜率上" height="80" width="130"> <img src="/images/geometry/slope-pos.svg" alt="骑自行车的人上正斜率" height="80" width="130"></p>

<div class="mc-orig-example">
<h3>例 2</h3>

<div class="mc-orig-center"><img src="/images/algebra/m3x-graph2.svg" alt="y=-3x 的图象" height="248" width="180"></div>
<p class="mc-orig-large mc-orig-center">m = <span class="mc-orig-f"><u>−3</u><em>1</em></span> = −3</p>
<p class="mc-orig-center mc-orig-large">b = 0</p>
<p>这给出：</p>
<p class="mc-orig-center mc-orig-large">y = −3x + 0</p>
<p>我们不需要那个零！所以：</p>
<p class="mc-orig-larger mc-orig-center">y = −3x</p>
</div>

<h3>&nbsp;</h3>

<div class="mc-orig-example">
<h3>例 3：竖直线</h3>

<div class="mc-orig-center"><img src="/images/data/graph-x-2.gif" alt="x=2 的图象" height="233" width="198"></div>
<p class="mc-orig-center"><span class="mc-orig-larger">竖直线的方程是什么？</span><br>
它的斜率<b>没有定义</b>……而且它在哪里穿过 Y 轴？</p>
<p>事实上，这是一个<b>特殊情况</b>，我们要用不同的方程，不是「<span class="mc-orig-larger"><b>y</b>=...</span>」，而是「<span class="mc-orig-larger"><b>x</b>=...</span>」。</p>
<p class="mc-orig-center">像这样：</p>
<p class="mc-orig-center mc-orig-largest">x = 1.5</p>
<p class="mc-orig-center">直线上每个点的 <b>x</b> 坐标都是 <b>1.5</b>，<br>
所以它的方程是 <b>x = 1.5</b></p>
</div>

<h2>上升与水平距离</h2>

<p class="mc-orig-float-rt"><img src="/images/algebra/graph-rise-run.svg" alt="上升与水平距离" height="197" width="238"></p>
<p>有时候会用到「rise」（上升）和「run」（水平距离）这两个词。</p>
<ul>
<li>Rise 是向上多远</li>
<li>Run 是向右多远</li>
</ul>
<p>于是斜率「m」是：</p>
<p class="mc-orig-center mc-orig-larger">m = <span class="mc-orig-f"><u>rise</u><em>run</em></span></p>
<p>你也许会觉得这样更好记。</p>

<h2>现在来玩图象吧！</h2>

<div class="mc-orig-float-lt"><a href="https://www.mathsisfun.com/data/straight_line_graph.html" target="_blank" rel="noopener"><img src="/images/data/equn-line-anim.gif" alt="动画" height="88" width="150"></a></div>
<p>你可以在<a href="https://www.mathsisfun.com/data/straight_line_graph.html" target="_blank" rel="noopener">探索直线图象</a>里看到 <b>m</b>（斜率）和 <b>b</b>（y 截距）取不同值的效果。</p>
<div style="clear: both;"></div>

<h2>其他形式</h2>

<p>我们一直在看「斜截式」。直线的方程还可以写成<b>很多其他形式</b>。</p>
<p>另一种常见形式是<a href="https://www.mathsisfun.com/algebra/line-equation-point-slope.html" target="_blank" rel="noopener">直线的点斜式方程</a>。</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=358&amp;site=1&amp;qs=358_359_517_518_1156_1157_3204_3205_3206_3207" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=359&amp;site=1&amp;qs=358_359_517_518_1156_1157_3204_3205_3206_3207" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=517&amp;site=1&amp;qs=358_359_517_518_1156_1157_3204_3205_3206_3207" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=518&amp;site=1&amp;qs=358_359_517_518_1156_1157_3204_3205_3206_3207" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1156&amp;site=1&amp;qs=358_359_517_518_1156_1157_3204_3205_3206_3207" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1157&amp;site=1&amp;qs=358_359_517_518_1156_1157_3204_3205_3206_3207" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3204&amp;site=1&amp;qs=358_359_517_518_1156_1157_3204_3205_3206_3207" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3205&amp;site=1&amp;qs=358_359_517_518_1156_1157_3204_3205_3206_3207" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3206&amp;site=1&amp;qs=358_359_517_518_1156_1157_3204_3205_3206_3207" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3207&amp;site=1&amp;qs=358_359_517_518_1156_1157_3204_3205_3206_3207" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>
<div class="mc-orig-gap"></div>

<h2>脚注</h2>

<div class="mc-orig-def">
<h3 id="Countrynote">各国写法说明：</h3>

<p>不同国家教的「记号」不同（以下由热心读者提供）：</p>

<table style="border: 0; margin:auto;">
<tr>
<td>在美国、澳大利亚、加拿大、厄立特里亚、伊朗、墨西哥、葡萄牙、菲律宾和沙特阿拉伯，记号是：</td>
<td style="text-align:center; width:110px;">y = mx + b</td>
</tr>
<tr>
<td>在英国、澳大利亚（也用）、巴哈马、孟加拉国、比利时、文莱、保加利亚、塞浦路斯、埃及、德国、加纳、印度、印度尼西亚、爱尔兰、牙买加、肯尼亚、科威特、马来西亚、马拉维、马耳他、尼泊尔、新西兰、尼日利亚、阿曼、巴基斯坦、秘鲁、新加坡、所罗门群岛、南非、斯里兰卡、土耳其、阿联酋、赞比亚和津巴布韦：</td>
<td style="text-align:center;">y = mx + c</td>
</tr>
<tr>
<td>在阿富汗、阿尔巴尼亚、阿尔及利亚、巴西、中国、捷克、丹麦、埃塞俄比亚、法国、黎巴嫩、荷兰、科索沃、吉尔吉斯斯坦、挪威、波兰、罗马尼亚、韩国、苏里南、西班牙、突尼斯和<b>越南</b>：</td>
<td style="text-align:center;">y = ax + b</td>
</tr>
<tr>
<td>在阿塞拜疆、中国、芬兰、俄罗斯和乌克兰：</td>
<td style="text-align:center;">y = kx + b</td>
</tr>
<tr>
<td>在希腊：</td>
<td style="text-align:center;">ψ = αχ + β</td>
</tr>
<tr>
<td>在意大利：</td>
<td style="text-align:center;">y = mx + q</td>
</tr>
<tr>
<td>在日本：</td>
<td style="text-align:center;">y = mx + d</td>
</tr>
<tr>
<td>在古巴和以色列：</td>
<td style="text-align:center;">y = mx + n</td>
</tr>
<tr>
<td>在罗马尼亚：</td>
<td style="text-align:center;">y = gA + C</td>
</tr>
<tr>
<td>在拉脱维亚和瑞典：</td>
<td style="text-align:center;">y = kx + m</td>
</tr>
<tr>
<td>在塞尔维亚和斯洛文尼亚：</td>
<td style="text-align:center;">y = kx + n</td>
</tr>
<tr>
<td>&nbsp;</td>
<td style="text-align:center;">&nbsp;</td>
</tr>
<tr>
<td>在你的国家：</td>
<td style="text-align:center;"><a href="https://www.mathsisfun.com/contact.html" target="_blank" rel="noopener">让我们知道！</a></td>
</tr>
</table>
<p>……但它们的含义都一样，只是字母不同。</p>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/gradient.html" target="_blank" rel="noopener">直线的斜率（坡度）</a></li>
<li><a href="https://www.mathsisfun.com/y_intercept.html" target="_blank" rel="noopener">直线的 Y 截距</a></li>
<li><a href="https://www.mathsisfun.com/quiz/linear_equation_test.html" target="_blank" rel="noopener">自我测验</a></li>
<li><a href="https://www.mathsisfun.com/data/straight_line_graph.html" target="_blank" rel="noopener">探索直线图象</a></li>
<li><a href="https://www.mathsisfun.com/straight-line-graph-calculate.html" target="_blank" rel="noopener">直线图象计算器</a></li>
<li><a href="https://www.mathsisfun.com/data/graphs-index.html" target="_blank" rel="noopener">图象索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 6 项先打开数学乐原文；其中「直线的斜率」本站已有对应主题页，可从课程目录进入。</p>
</div>
