---
id: decimals
title: 小数入门
faithful: true
seo_title: "小数是什么？数位、读法与分数互化图文讲解 + 在线练习"
section: numbers
chapter: decimals
category: 数
level: 小学
summary: 小数用小数点分开整数部分和小数部分；小数点右边第一位是十分位、第二位是百分位，0.35 就是 35/100。
interaction: decimal-place
interaction_note: 拖动 0 到 1 之间的游标（每格 0.01），看十分位、百分位和分数写法一起变化。
examples:
  - question: 0.35 写成分数是多少？
    answer: "35/100（约分后是 7/20）"
    note: 小数点后两位，分母写 100，分子写 35。
  - question: 0.7 的十分位上的数字是几？
    answer: "7"
    note: 小数点后第一位是十分位，7 表示 7 个 0.1。
  - question: 3 元 5 角，用小数表示是多少元？
    answer: "3.5 元"
    note: 1 角 = 0.1 元，5 角 = 0.5 元，3 元 + 0.5 元 = 3.5 元。
  - question: 0.08 化成最简分数是多少？
    answer: "2/25"
    note: 0.08 = 8/100，分子分母同时除以 4 得 2/25。
exercises:
  - kind: concept
    question: 0.35 中，百分位上的数字是几？
    options:
      - "0"
      - "3"
      - "5"
      - "35"
    answer: 2
    hint: 小数点后第一位是十分位，第二位才是百分位。
    note: 0.35 的十分位是 3，百分位是 5。
  - kind: calc
    question: 0.35 写成分数是多少？
    options:
      - "35/100"
      - "35/10"
      - "3.5/100"
      - "100/35"
    answer: 0
    hint: 有两位小数，分母就写 100，去掉小数点当分子。
    note: 35/100 约分后是 7/20，两者一样大。
  - kind: transfer
    question: 一本笔记本 2 元 5 角，用小数表示是多少元？
    options:
      - "2.5 元"
      - "2.05 元"
      - "0.25 元"
      - "25 元"
    answer: 0
    hint: 1 元 = 10 角，5 角是 1 元的一半。
    note: 5 角 = 0.5 元，所以是 2.5 元；2.05 元是 2 元 5 分。
checks:
  - label: 0.35 化百分数分母
    value: "0.35 * 100"
    expect: "35"
  - label: 35/100 约分
    value: "35 / 100"
    expect: "7/20"
  - label: 0.08 约分
    value: "8 / 100"
    expect: "2/25"
  - label: 3 元 5 角化成元
    value: "3 + 5 / 10"
    expect: "3.5"
updated: "2026-12-16"
---

<p class="mc-orig-center"><span class="mc-orig-large">小数（<i>以数字 <b>10</b> 为基础</i>）包含一个<b>小数点。</b></span></p>

<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<h3>首先，我们来看一个例子：</h3>

<p class="mc-orig-float-rt"><img src="/numbers/images/decimal-number.svg" alt="小数 45.6，箭头指出小数点" height="144" width="191"></p>

<p>「四十五又十分之六」这个数，写成小数就是：</p>
<div class="mc-orig-gap"></div>
<p>小数点放在个位和十分位之间。</p>
<div class="mc-orig-gap"></div>
<p><b>45.6</b> 有 4 个十、5 个一和 6 个十分之一，像这样：</p>
<p class="mc-orig-center"><img src="/numbers/images/decimal-number-circles.svg" alt="45.6 的展开形式：4 个十、5 个一和 6 个十分之一" height="124" width="367"></p>
<p>我们可以把它读作「<b>四十五点六</b>」；想表示位值时，也可以读作「<b>四十五又十分之六</b>」。</p>
</div>

<p>现在，我们来看看它到底是怎么运作的……</p>

## 位值

<p>这全都和<a href="https://www.mathsisfun.com/place-value.html" target="_blank" rel="noopener">位值</a>有关！</p>
<div class="mc-orig-center80">
<p class="mc-orig-center mc-orig-large">我们写数的时候，每个数字的<b>位置</b>（或者说「<b>位</b>」）<br>
都很重要。</p>
</div>

<p>在数 <span class="mc-orig-large">327</span> 里：</p>
<ul>
<li>「7」在<b>个位</b>，表示 7 个一（也就是 7），</li>
<li>「2」在<b>十位</b>，表示 2 个十（也就是二十），</li>
<li>「3」在<b>百位</b>，表示 3 个百</li>
</ul>

<table class="mc-orig-table-plain">
<tr>
<td style="text-align:right;"><img src="/numbers/images/place-value.svg" alt="位值表：百位、十位、个位三列" height="225" width="309"></td>
</tr>
<tr>
<td style="text-align:right;">「三百二十七」</td>
</tr>
</table>

<table class="mc-orig-table-plain">
<tr>
<td><img src="/images/style/left.svg" alt="向左" height="49" width="50"></td>
<td>向左走，每个位置都<span class="mc-orig-large">大 10 倍！</span></td>
</tr>
<tr>
<td>&nbsp;</td>
<td><b>十位</b>比<b>个位</b>大 10 倍<br>
<b>百位</b>比<b>十位</b>大 10 倍</td>
</tr>
</table>

<p class="mc-orig-center">……还有……</p>

<table class="mc-orig-table-plain">
<tr>
<td style="text-align:right;">向右走，每个位置都<span class="mc-orig-large">小 <b>10 倍</b></span>。</td>
<td><span class="mc-orig-large"><img src="/images/style/right.svg" alt="向右" height="49" width="50"></span></td>
</tr>
<tr>
<td style="text-align:right;">从<b>百位</b>，到<b>十位</b>，到<b>个位</b></td>
<td>&nbsp;</td>
</tr>
</table>

<table class="mc-orig-table-plain">
<tr>
<td><img src="/numbers/images/place-value-smaller.svg" alt="位值表向右延伸过个位：十分位" height="135" width="195"></td>
<td style="width:20px;">&nbsp;</td>
<td>
<p>可是如果我们越过个位继续往右呢？</p>
<p>什么比个位 <b>小 10 倍</b>？</p>
<p><span class="mc-orig-large"><span class="mc-orig-f"><u>1</u><em>10</em></span>（十分之一）就是！</span></p>
</td>
</tr>
</table>
<div class="mc-orig-gap"></div>

<table class="mc-orig-table-plain">
<tr>
<td>不过我们得先放上<b>小数点</b>，<br>
这样才能确切知道个位在哪里：</td>
<td>&nbsp;</td>
<td><img src="/numbers/images/place-value-tenths.svg" alt="327.4 的位值表：小数点在个位和十分位之间" height="175" width="254"></td>
</tr>
<tr>
<td colspan="3" style="text-align:right;">
<p>「三百二十七<b>又十分之四</b>」</p>
<p>不过我们通常只说「三百二十七<b>点四</b>」</p>
</td>
</tr>
</table>

<p class="mc-orig-largest mc-orig-center">这<b>就是</b>小数！</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-headsup">

<h3>小心那个 'th'！</h3>

<ul>
<li><b>Tens</b>（十位）很大（10、20……）</li>
<li><b>Ten<u>th</u>s</b>（十分位）很小（1/10、2/10……）</li>
</ul>
<p>结尾那个小小的 'th' 表示它是「一个」的分数。</p>
</div>

<div class="mc-orig-example">
<h3>例子：十分位和百分位在现实中的用处</h3>

<p>我们可以用十分位和百分位非常精确地量东西</p>
<div class="mc-orig-center"><img src="/numbers/images/rope-horiz.svg" alt="一根绳子靠在米尺上量，读数是 2.75 米" height="69" width="500"></div>
<p class="mc-orig-center mc-orig-large">比如，一根绳子可能长 <b>2.75</b> 米。</p>
<p>十分位上的 7 告诉我们有十分之七米，百分位上的 5 告诉我们有百分之五米。</p>
<p>合起来，这根绳子长 2 米又百分之七十五米！</p>
</div>

<div class="mc-orig-float-rt"><img src="/money/images/coins-notes.svg" alt="美元纸币和硬币：一元、十分、一分" height="189" width="388"></div>

## 钱

<p>钱是我们在日常生活中最常用到小数的地方之一。</p>
<ul>
<li>$1.00 表示<b>一元整</b></li>
<li>$0.10 表示<b>十美分</b>（一元的十分之一）</li>
<li>$0.01 表示<b>一美分</b>（一元的百分之一）</li>
</ul>

<div class="mc-orig-example">
<h3>例子</h3>

<p><b>$2.75</b> 这个金额表示：</p>
<ul>
<li>2 元整</li>
<li>十分之七元（70¢）</li>
<li>百分之五元（5¢）</li>
</ul>
</div>

<div class="mc-orig-tip">钱在小数点后面写<b>两位数字</b>，因为「分」是元的<b>百分位</b>。</div>
<p>更多例子和活动，请看<a href="https://www.mathsisfun.com/money/money-decimals.html" target="_blank" rel="noopener">钱与小数</a>。</p>

## 越来越小

<p>我们可以继续用越来越小的数值，从<b>十分位</b>、<b>百分位</b>，到<b>千分位</b>等等，像这样：</p>
<p class="mc-orig-center"><img src="/numbers/images/decimal.svg" alt="17.591 的位值表，标出十分位、百分位和千分位" height="193" width="448"></p>
<p>自己动手玩玩小数吧：</p>

<div class="mc-mif-widget" data-mif-widget="decimal-chg"></div>

<div class="mc-orig-tip">小数点后面的数字我们一个一个地读。把 <b>17.591</b> 读作「<b>十七点五九一</b>」。</div>

## 大的和小的

<p>所以，我们的十进制系统让我们利用小数点，想把数写得多大、多小都可以。数字可以放在小数点的左边或右边，用来表示大于一的数或小于一的数。</p>
<p><b>小数点</b>是小数最重要的部分。没有了它，我们就会一团迷糊，不知道每个位置是什么意思。</p>

<table class="mc-orig-table-plain mc-orig-center">
<tr>
<td></td>
<td class="mc-orig-huge">&nbsp;17</td>
<td style="vertical-align: bottom; width:11px;"><img src="/images/style/dot-blue.svg" alt="蓝点" height="12" width="12"></td>
<td class="mc-orig-huge">591</td>
<td></td>
</tr>
<tr>
<td>小数点左边是<a href="https://www.mathsisfun.com/whole-numbers.html" target="_blank" rel="noopener">整数</a>（例如 17）。&nbsp; <span class="mc-orig-large">越往左走，每个位置都<b>大 10 倍</b></span>。</td>
<td><img src="/images/style/left.svg" alt="左箭头" height="49" width="50"></td>
<td><img src="/images/style/dot-blue.svg" alt="蓝点" height="12" width="12"></td>
<td></td>
<td></td>
</tr>
<tr>
<td></td>
<td></td>
<td><img src="/images/style/dot-blue.svg" alt="蓝点" height="12" width="12"></td>
<td><img src="/images/style/right.svg" alt="右箭头" height="49" width="50"></td>
<td>右边第一位是<b>十分位</b>（1/10）。&nbsp; <span class="mc-orig-large">越往右走，每个位置都<b>小 10 倍</b>（变成原来的十分之一）。</span></td>
</tr>
</table>

## 放大看小数……

<div class="mc-orig-center">点一下数轴放大，点左边或右边滚动：</div>

<div class="mc-mif-widget" data-mif-widget="number-zoom" data-xmin="-0.3" data-xmax="1.3"></div>

<p>应用在 <a href="https://www.mathsisfun.com/numbers/number-line-zoom.html" target="_blank" rel="noopener">可缩放的数轴</a>。</p>

## 小数的定义

<div class="mc-orig-def">
<div class="mc-orig-words">
<p>「Decimal」这个词的意思其实是「基于 10」（来自拉丁语 <i>decima</i>：<i>十分之一</i>）。</p>
</div>
<p>我们有时说到「decimal」时，指的是和数字系统有关的任何东西；但「小数（Decimal Number）」通常是指带有小数点的数。</p>
</div>

## 看待小数的几种方式……

### ……看成整数加上若干个十分之一、百分之一等等

<p>我们可以把一个小数看成整数加上十分之几、百分之几等等：</p>

<div class="mc-orig-example">
<h3>例 1：2.3 是多少？</h3>

<ul>
<li>左边是「2」，那是整数部分</li>
<li>3 在「十分位」上，表示「3 个十分之一」，也就是 3/10</li>
<li>所以，2.3 就是「2 又十分之三」</li>
</ul>
</div>

<div class="mc-orig-example">
<h3>例 2：13.76 是多少？</h3>

<ul>
<li>左边是「13」，那是整数部分</li>
<li>右边有两位数字：7 在「十分位」上，6 在「百分位」上</li>
<li>所以，13.76 就是「13 又十分之七又百分之六」</li>
</ul>
</div>

### ……看成一个十进分数

<p>或者，我们可以把一个小数看成一个十进分数（Decimal Fraction）。</p>
<div class="mc-orig-def">
<p>十进分数是一种分母（下面的数）是 10、100、1000 这类数（换句话说，是<a href="https://www.mathsisfun.com/exponent.html" target="_blank" rel="noopener">10 的幂</a>）的分数</p>
</div>

<table class="mc-orig-table-plain">
<tr>
<td style="text-align:right;">所以「2.3」看起来像：</td>
<td style="text-align:center; width:120px;"><span class="mc-orig-f mc-orig-large"><u>23</u><em>10</em></span></td>
</tr>
<tr>
<td style="text-align:right;">&nbsp;</td>
<td style="text-align:center; width:120px;">&nbsp;</td>
</tr>
<tr>
<td style="text-align:right;">而「13.76」看起来像：</td>
<td style="text-align:center; width:120px;"><span class="mc-orig-f mc-orig-large"><u>1376</u><em>100</em></span></td>
</tr>
</table>

<div class="mc-orig-gap"></div>

### ……看成整数加上一个十进分数

<p>或者，我们可以把一个小数看成整数加上一个十进分数。</p>

<table class="mc-orig-table-plain">
<tr>
<td style="text-align:right;">所以「2.3」看起来像：</td>
<td style="text-align:center; width:120px;"><span class="mc-orig-large">2 又</span> <span class="mc-orig-f mc-orig-large"><u>3</u><em>10</em></span></td>
</tr>
<tr>
<td style="text-align:right;">&nbsp;</td>
<td style="text-align:center; width:120px;">&nbsp;</td>
</tr>
<tr>
<td style="text-align:right;">而「13.76」看起来像：</td>
<td style="text-align:center; width:120px;"><span class="mc-orig-large">13 又</span> <span class="mc-orig-f mc-orig-large"><u>76</u><em>100</em></span></td>
</tr>
</table>

<p>这些都是看待小数的好方法。</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=950&amp;site=1&amp;qs=950_2529_2530_2531_3449_3450_949_1328_3451_3452" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2529&amp;site=1&amp;qs=950_2529_2530_2531_3449_3450_949_1328_3451_3452" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2530&amp;site=1&amp;qs=950_2529_2530_2531_3449_3450_949_1328_3451_3452" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2531&amp;site=1&amp;qs=950_2529_2530_2531_3449_3450_949_1328_3451_3452" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3449&amp;site=1&amp;qs=950_2529_2530_2531_3449_3450_949_1328_3451_3452" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3450&amp;site=1&amp;qs=950_2529_2530_2531_3449_3450_949_1328_3451_3452" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=949&amp;site=1&amp;qs=950_2529_2530_2531_3449_3450_949_1328_3451_3452" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1328&amp;site=1&amp;qs=950_2529_2530_2531_3449_3450_949_1328_3451_3452" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3451&amp;site=1&amp;qs=950_2529_2530_2531_3449_3450_949_1328_3451_3452" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3452&amp;site=1&amp;qs=950_2529_2530_2531_3449_3450_949_1328_3451_3452" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/decimals-menu.html" target="_blank" rel="noopener">小数索引</a></li>
<li><a href="https://www.mathsisfun.com/worksheets/decimals.html" target="_blank" rel="noopener">小数练习纸</a></li>
<li><a href="https://www.mathsisfun.com/index-notation-powers.html" target="_blank" rel="noopener">10 的幂</a></li>
<li><a href="https://www.mathsisfun.com/rounding-numbers.html" target="_blank" rel="noopener">四舍五入</a></li>
<li><a href="https://www.mathsisfun.com/adding-decimals.html" target="_blank" rel="noopener">小数加法</a></li>
<li><a href="https://www.mathsisfun.com/subtracting-decimals.html" target="_blank" rel="noopener">小数减法</a></li>
<li><a href="https://www.mathsisfun.com/multiplying-decimals.html" target="_blank" rel="noopener">小数乘法</a></li>
<li><a href="https://www.mathsisfun.com/dividing-decimals.html" target="_blank" rel="noopener">小数除法</a></li>
<li><a href="https://www.mathsisfun.com/converting-decimals-fractions.html" target="_blank" rel="noopener">小数化分数</a></li>
<li><a href="https://www.mathsisfun.com/converting-fractions-decimals.html" target="_blank" rel="noopener">分数化小数</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 10 项先打开数学乐原文；其中「分数与小数互化」本站已有对应主题页，可从课程目录进入。</p>
</div>
