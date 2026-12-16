---
id: percent
title: 百分比
faithful: true
seo_title: "百分比（%）入门：百分号是什么意思、怎么算，图文讲解"
section: numbers
chapter: percent
category: 数
level: 小学
summary: 百分比就是「每一百份里占几份」：1% 就是每一百份里的 1 份，75% 就是 75/100。
interaction: percent-bar
interaction_note: 自己试试看：在 10×10 的方格里拖动，涂出不同的百分比。
examples:
  - question: 80 的 25% 是多少？
    answer: 20
    note: 25% = 25/100，25/100 × 80 = 20。
  - question: 200 个苹果里有 15% 坏了，坏苹果有多少个？
    answer: 30 个
    note: 15/100 × 200 = 15 × 2 = 30。
  - question: 200 个苹果里只有 10 个坏了，那是百分之几？
    answer: 5%
    note: 10/200 = 0.05，再乘 100 得 5%。
  - question: 滑板原价 120 美元，降价 25%，新价格是多少？
    answer: 90 美元
    note: 120 美元的 25% 是 30 美元，120 − 30 = 90。
exercises:
  - kind: concept
    question: 45% 等于下面哪个分数？
    options:
      - 45/100
      - 45/10
      - 100/45
    answer: 0
    hint: 百分号就是「每一百份里」的意思。
    note: 45% = 45/100 = 0.45；百分号可以理解成「除以 100」的简写。
  - kind: calc
    question: 80 的 15% 是多少？
    options:
      - 12
      - 15
      - 5.3
      - 1200
    answer: 0
    hint: 先把 15% 换成小数 0.15，再乘 80。
    note: 80 × 0.15 = 12。别直接拿 80 减 15。
  - kind: transfer
    question: 一件东西先涨价 10%，再降价 10%，最后的价格比原价怎样？
    options:
      - 比原价低
      - 和原价一样
      - 比原价高
    answer: 0
    hint: 假设原价 100 元，一步一步算两次。
    note: 100 → 110 → 99。基数变了，百分比就不再对称。
checks:
  - label: 80 的 25%
    value: "25/100 * 80"
    expect: "20"
  - label: 80 的 50%
    value: "50/100 * 80"
    expect: "40"
  - label: 80 的 5%
    value: "5/100 * 80"
    expect: "4"
  - label: 200 的 15%
    value: "15/100 * 200"
    expect: "30"
  - label: 10 是 200 的百分之几
    value: "10/200 * 100"
    expect: "5"
  - label: 120 美元降价 25% 后的价格
    value: "120 - 25/100 * 120"
    expect: "90"
  - label: 50 的 8%
    value: "8/100 * 50"
    expect: "4"
updated: "2026-12-16"
---

<p class="mc-orig-center mc-orig-larger">当我们说「百分比」时，其实就是在说「每一百份里占几份」</p>
<p>百分之一（<b>1%</b>）就是每一百份里占 1 份。</p>
<p class="mc-orig-center"><img src="/numbers/images/one-in-100.svg" alt="一百份里的一份" style="max-width:100%" height="7" width="676"><br>这条线上有 <b>1%</b> 涂了绿色：是不是很小？</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-center80">
<p class="mc-orig-float-rt"><img src="/money/images/price-50pct.svg" alt="五折价签" height="62" width="179"></p>
<p>百分比帮我们把数放到「和 100 相比」的尺子上来看。这在促销、统计等很多现实场景里都很有用。</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-box-plain">
<table class="mc-orig-table-plain">
<tr>
<td rowspan="2"><img src="/numbers/images/percent-grid-50.svg" alt="100 格里有 50 格涂绿，等于 50%" height="144" width="144"></td>
<td><b>50%</b> 的意思是每一百份里有 50 份<br>（这个方框里有 50% 是绿色的）</td>
</tr>
<tr>
<td style="text-align:right;"><br></td>
</tr>
</table>
</div>

<div class="mc-orig-box-plain">
<table class="mc-orig-table-plain">
<tr>
<td style="text-align: right;"><b>25%</b> 的意思是每一百份里有 25 份<br>（这个方框里有 25% 是绿色的）</td>
<td rowspan="2"><img src="/numbers/images/percent-grid-25.svg" alt="100 格里有 25 格涂绿，等于 25%" height="144" width="144"></td>
</tr>
<tr>
<td style="text-align:right;">&nbsp;</td>
</tr>
</table>
</div>

<div style="clear:both"></div>
<p class="mc-orig-center">自己试试看：</p>

<div class="mc-mif-widget" data-mif-widget="ani-pct"></div>

<h3>例子：</h3>

<table class="mc-orig-table-plain" style="margin:auto;">
<tr>
<td><img src="/numbers/images/percent-grid-100.svg" alt="100 格全部涂绿，等于 100%" height="144" width="144"></td>
<td style="text-align:center;">&nbsp;</td>
<td>
<p>100% 就是<span class="mc-orig-large">全部</span></p>
<div class="mc-orig-example">
<p>例子：</p>
<p class="mc-orig-center mc-orig-larger">80 的 <b>100%</b> 是 <span class="mc-orig-f"><u>100</u><em>100</em></span> × 80 = <span class="mc-orig-large">80</span></p>
</div>
</td>
</tr>
<tr>
<td><img src="/numbers/images/percent-grid-50.svg" alt="100 格里有 50 格涂绿，等于 50%" height="144" width="144"></td>
<td style="text-align:center;">&nbsp;</td>
<td>
<p>50% 就是<span class="mc-orig-large">一半</span></p>
<div class="mc-orig-example">
<p>例子：</p>
<p class="mc-orig-center mc-orig-larger">80 的 <b>50%</b> 是 <span class="mc-orig-f"><u>50</u><em>100</em></span> × 80 = <span class="mc-orig-large">40</span></p>
</div>
</td>
</tr>
<tr>
<td><img src="/numbers/images/percent-grid-5.svg" alt="100 格里有 5 格涂绿，等于 5%" height="144" width="144"></td>
<td style="text-align:center;">&nbsp;</td>
<td>
<p>5% 就是 <span class="mc-orig-f"><u>5</u><em>100</em></span>（一百分之五）</p>
<div class="mc-orig-example">
<p>例子：</p>
<p class="mc-orig-center mc-orig-larger">80 的 <b>5%</b> 是 <span class="mc-orig-f"><u>5</u><em>100</em></span> × 80 = <span class="mc-orig-large">4</span></p>
</div>
</td>
</tr>
</table>

<h2>用百分比</h2>

<div class="mc-mif-widget" data-mif-widget="percent-slider"></div>

<p class="mc-orig-center">拖动滑块，换几个不同的数试试<br>（80 的 40% 是多少？200 的 10% 是多少？10 的 90% 是多少？）</p>

<h3>因为「百分比」的意思是「每一百」，可以这样想：</h3>

<div class="mc-orig-center80">
<p class="mc-orig-center mc-orig-large">「这个数应该除以 100」</p>
</div>

<p class="mc-orig-center">所以 <b>75%</b> 其实就是 <span class="mc-orig-f"><u>75</u><em>100</em></span></p>
<p class="mc-orig-center">而 <b>100%</b> 就是 <span class="mc-orig-f"><u>100</u><em>100</em></span>，也就是正好 <b>1</b><br>（任何数的 100% 就是它本身，一点不变）</p>
<p class="mc-orig-center">而 <b>200%</b> 就是 <span class="mc-orig-f"><u>200</u><em>100</em></span>，也就是正好 <b>2</b><br>（任何数的 200% 就是它的两倍）</p>
<div class="mc-orig-gap"></div>

<h3>百分比也可以写成<b><i>小数</i></b>或<b><i>分数</i></b></h3><br>
<table class="mc-orig-table-plain" style="margin:auto;">
<tr>
<td><img src="/images/fractions/pizza-1-2.svg" alt="半个披萨 1/2" height="90" width="90"></td>
<td>&nbsp;</td>
<td>
<table class="mc-orig-table-plain">
<tr>
<td><b>一半</b>可以写成……</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>写成百分比：</td>
<td class="mc-orig-large"><div class="mc-orig-center">50%</div></td>
</tr>
<tr>
<td>写成小数：</td>
<td class="mc-orig-large"><div class="mc-orig-center">0.5</div></td>
</tr>
<tr>
<td>写成分数：</td>
<td class="mc-orig-large"><div class="mc-orig-center"><span class="mc-orig-f"><u>1</u><em>2</em></span></div></td>
</tr>
</table>
</td>
</tr>
</table>
<p class="mc-orig-center">想多了解，可以看<a href="https://www.mathsisfun.com/decimal-fraction-percentage.html" target="_blank" rel="noopener">小数、分数与百分比</a>。</p>

<h2>几个计算例子</h2>

<div class="mc-orig-example">
<h3>例子：计算 80 的 25%</h3>

<p class="mc-orig-center mc-orig-larger">25% = <span class="mc-orig-f"><u>25</u><em>100</em></span></p>
<p class="mc-orig-center mc-orig-larger">而 <span class="mc-orig-f"><u>25</u><em>100</em></span> × 80 = <b>20</b></p>
<p class="mc-orig-larger">所以 80 的 25% 是 <b>20</b></p>
</div>

<div class="mc-orig-example">
<h3>例子：200 个苹果里有 15% 坏了。坏苹果有多少个？</h3>

<p class="mc-orig-center mc-orig-larger">15% = <span class="mc-orig-f"><u>15</u><em>100</em></span></p>

<table class="mc-orig-table-plain" style="margin:auto;">
<tr>
<td><span class="mc-orig-center mc-orig-larger">而&nbsp;<span class="mc-orig-f"><u>15</u><em>100</em></span>&nbsp;× 200</span></td>
<td>&nbsp;</td>
<td><span class="mc-orig-center mc-orig-larger">=&nbsp; 15&nbsp;×&nbsp;<span class="mc-orig-f"><u>200</u><em>100</em></span>&nbsp;</span></td>
</tr>
<tr>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td><span class="mc-orig-center mc-orig-larger">=&nbsp; 15 × 2 &nbsp;</span></td>
</tr>
<tr>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td><span class="mc-orig-center mc-orig-larger">=&nbsp; <b>30 个苹果</b></span></td>
</tr>
</table>
<p><span class="mc-orig-larger"><b>30</b> 个苹果是坏的</span></p>
</div>

<div class="mc-orig-example">
<h3>例子：如果 200 个苹果里只有 10 个坏了，那是百分之几？</h3>

<p>写成分数是 <span class="mc-orig-f"><u>10</u><em>200</em></span> = 0.05</p>
<p>写成百分比是：<span class="mc-orig-f"><u>10</u><em>200</em></span> × 100 = 5%</p>
<div class="mc-orig-gap"></div>
<p><span class="mc-orig-larger"><b>5%</b> 的苹果是坏的</span></p>
</div>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/numbers/images/skateboard.jpg" alt="滑板" height="190" width="240"></p>

<h3>例子：想象你最喜欢的滑板降价 25%。<br>原价是 120 美元。<br>求新价格。</h3>

<div class="mc-orig-gap"></div>
<p>先算出 120 美元的 25%：</p>
<p class="mc-orig-center mc-orig-larger">25% = <span class="mc-orig-f"><u>25</u><em>100</em></span></p>
<p class="mc-orig-center mc-orig-larger">而 <span class="mc-orig-f"><u>25</u><em>100</em></span> × 120 美元 = <b>30 美元</b></p>
<p>120 美元的 25% 是 30 美元</p>
<p class="mc-orig-larger">所以<b>降掉</b>了 30 美元</p>
<div class="mc-orig-gap"></div>
<p>从原价里减去降掉的钱</p>
<p class="mc-orig-so">120 美元 − 30 美元 = 90 美元</p>
<p class="mc-orig-larger">滑板在促销时的价格是 <b>90 美元</b></p>
</div>

<h2>计算小技巧</h2>

<p>这个小规则能让一些计算变得更简单：</p>
<p class="mc-orig-def mc-orig-center mc-orig-larger">y 的 x% = x 的 y%</p>

<div class="mc-orig-example">
<h3>例子：50 的 8%</h3>

<p>把两个数交换一下，算起来更容易。</p>
<p><b>50 的 8%</b> 和 <b>8 的 50%</b> 是一样的</p>
<p>而 8 的 50% 是 4</p>
<p>所以 50 的 8% 也是 <b>4</b></p>
</div>

<h2>这个词</h2>

<div class="mc-orig-words">「Percent（百分比）」来自拉丁语 <i>Per Centum</i>。拉丁语 <i>Centum</i> 的意思是 100，比如一个世纪（Century）就是 100 年。</div>

<h2>Percent 与 Percentage</h2>

<div class="mc-orig-words">
<p>我的词典说，「percentage」的意思是「用一个量乘以百分比所得到的结果」。所以 50 个苹果的 10 percent 是 5 个苹果：这 5 个苹果就是 percentage。</p>
<p>但在实际使用中，人们常常把这两个词当成同一个意思。</p>
</div>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=877&amp;site=1&amp;qs=877_878_879_1301_1302_880_1303_1304_3501_3502" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=878&amp;site=1&amp;qs=877_878_879_1301_1302_880_1303_1304_3501_3502" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=879&amp;site=1&amp;qs=877_878_879_1301_1302_880_1303_1304_3501_3502" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1301&amp;site=1&amp;qs=877_878_879_1301_1302_880_1303_1304_3501_3502" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1302&amp;site=1&amp;qs=877_878_879_1301_1302_880_1303_1304_3501_3502" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=880&amp;site=1&amp;qs=877_878_879_1301_1302_880_1303_1304_3501_3502" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1303&amp;site=1&amp;qs=877_878_879_1301_1302_880_1303_1304_3501_3502" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1304&amp;site=1&amp;qs=877_878_879_1301_1302_880_1303_1304_3501_3502" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3501&amp;site=1&amp;qs=877_878_879_1301_1302_880_1303_1304_3501_3502" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3502&amp;site=1&amp;qs=877_878_879_1301_1302_880_1303_1304_3501_3502" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/percentage-calculator.html" target="_blank" rel="noopener">百分比计算器</a></li>
<li><a href="https://www.mathsisfun.com/percentage-difference.html" target="_blank" rel="noopener">百分比差异</a></li>
<li><a href="https://www.mathsisfun.com/percentage-points.html" target="_blank" rel="noopener">百分点</a></li>
<li><a href="https://www.mathsisfun.com/decimal-fraction-percentage.html" target="_blank" rel="noopener">小数、分数与百分比</a></li>
<li><a href="https://www.mathsisfun.com/fractions.html" target="_blank" rel="noopener">分数入门</a></li>
<li><a href="https://www.mathsisfun.com/decimals.html" target="_blank" rel="noopener">小数入门</a></li>
<li><a href="https://www.mathsisfun.com/percentage-menu.html" target="_blank" rel="noopener">百分比索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 7 项先打开数学乐原文；其中「分数入门」「小数入门」本站已有对应主题页，可从课程目录进入。</p>
</div>
