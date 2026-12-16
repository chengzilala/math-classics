---
id: percent-change
title: 百分比变化
faithful: true
seo_title: "百分比变化怎么算？公式、例子与涨跌换算图文讲解"
section: numbers
chapter: percent
category: 数
level: 小学高年级
summary: 百分比变化 = 用新值减旧值，再除以旧值，写成百分比；上涨、下降都拿旧值做除数。
interaction: percent-discount
interaction_note: 拖动两个滑块，看看上涨和下跌百分比怎样互相换算。
examples:
  - question: 原来有 5 本书，现在有 7 本，百分比变化是多少？
    answer: "增加 40%"
    note: 变化量 7 − 5 = 2，2 ÷ 5 = 0.4 = 40%。
  - question: 一双袜子从 5 美元涨到 6 美元，百分比变化是多少？
    answer: "上涨 20%"
    note: (6 − 5) ÷ 5 = 0.2 = 20%。
  - question: 巧克力豆从 160 颗减到 116 颗，百分比变化是多少？
    answer: "下降 27.5%"
    note: 减少了 44 颗，44 ÷ 160 = 0.275，所以下降 27.5%。
  - question: 牛奶从 2 美元涨到 3 美元，涨了百分之几？
    answer: "上涨 50%"
    note: (3 − 2) ÷ 2 = 0.5 = 50%，是和原来的 2 美元比。
  - question: 100 先涨 10% 再跌 10%，最后是多少？
    answer: "99"
    note: 100 × 1.1 = 110，110 × 0.9 = 99，回不到 100。
exercises:
  - kind: concept
    question: 从 5 到 7，百分比变化是多少？
    options:
      - 40%
      - 2%
      - 28.6%
      - 140%
    answer: 0
    hint: 先算变化量，再除以旧值。
    note: 变化量 7 − 5 = 2，2 ÷ 5 = 0.4 = 40%。
  - kind: calc
    question: 一件东西从 80 元降到 60 元，下降百分之几？
    options:
      - 25%
      - 20%
      - 33.3%
      - 75%
    answer: 0
    hint: 降了 20 元，除以旧值 80 元。
    note: 20 ÷ 80 = 0.25 = 25%。
  - kind: transfer
    question: 先涨 10% 再跌 10%，最后的价格比原价怎样？
    options:
      - 比原价低
      - 和原价一样
      - 比原价高
    answer: 0
    hint: 假设原价 100 元，一步一步算两次。
    note: 100 → 110 → 99，第二次的 10% 是按 110 算的。
checks:
  - label: 5 本变 7 本
    value: "(7 - 5)/5"
    expect: "0.4"
  - label: 5 美元变 6 美元
    value: "(6 - 5)/5"
    expect: "0.2"
  - label: 160 颗变 116 颗
    value: "(116 - 160)/160"
    expect: "-0.275"
  - label: 2 美元变 3 美元
    value: "(3 - 2)/2"
    expect: "0.5"
  - label: 200 位变 240 位
    value: "(240 - 200)/200"
    expect: "0.2"
  - label: 先涨 10% 再跌 10%
    value: "100*1.1*0.9"
    expect: "99"
  - label: 反推 25% 的上涨
    value: "25/(1+25/100)"
    expect: "20"
  - label: 反推 20% 的下跌
    value: "20/(1-20/100)"
    expect: "25"
updated: "2026-12-16"
---

<p class="mc-orig-center"><b>用新值减</b>旧值，<br>
然后<b>除以</b>旧值，<br>
再把它写成<b>百分比。</b></p>

<h2>把旧值和新值作比较</h2>

<table class="mc-orig-simple-table" style="border: 0; margin: auto;">
<tr>
<td class="mc-orig-center"><img src="/images/style/minus.svg" alt="减号符号" height="44" width="44"></td>
<td style="text-align:left;">
<p><span class="mc-orig-large">变化量：</span>用新值减去旧值。</p>
<p class="mc-orig-indent50px"><i>例子：你原来有 5 本书，现在有 7 本。变化量是：7 − 5 = <b>2</b>。</i></p>
</td>
</tr>
<tr>
<td class="mc-orig-center"><img src="/images/style/percent.svg" alt="百分号符号" height="49" width="53"></td>
<td style="text-align:left;">
<p><span class="mc-orig-large">百分比变化：</span>把这个变化量写成<b>旧值的百分比</b>……也就是除以旧值，再写成百分比：</p>
<p class="mc-orig-indent50px"><i>所以从 5 到 7 的百分比变化是：2/5 = 0.4 = <b>40%</b></i></p>
</td>
</tr>
</table>

<p>百分比变化全都是在比较旧值和新值。想看其他算法，可以看<a href="https://www.mathsisfun.com/data/percentage-difference-vs-error.html" target="_blank" rel="noopener">百分比变化、差异与误差</a>。</p>

<h2>怎么算</h2>

<p>这里有两种算百分比变化的方法，挑你喜欢的一种用：</p>

<h3>方法 1</h3>

<ul class="mc-orig-bigul">
<li>第 1 步：算出变化量（用新值减去旧值）</li>
<li>第 2 步：用变化量除以旧值（会得到一个小数）</li>
<li>第 3 步：把它化成百分比（乘 100，再加上「%」号）</li>
</ul>
<p>注意：新值比旧值大时，是百分比增加；否则就是减少。</p>

<h3>方法 2</h3>

<ul class="mc-orig-bigul">
<li>第 1 步：用新值除以旧值（会得到一个小数）</li>
<li>第 2 步：把它化成百分比（乘 100，再加上「%」号）</li>
<li>第 3 步：再减去 100%</li>
</ul>
<p>注意：结果是正数时是百分比增加；是负数时，去掉负号，就叫减少。</p>

<h2>例子</h2>

<div class="mc-orig-example">
<h3>例子：一双袜子从 5 美元涨到 6 美元，百分比变化是多少？</h3>

<p>方法 1 的答案：</p>
<ul>
<li>第 1 步：从 5 美元到 6 美元，涨了 1 美元</li>
<li>第 2 步：除以旧值：1 美元 / 5 美元 = 0.2</li>
<li>第 3 步：把 0.2 化成百分比：0.2 × 100 = <b>上涨 20%</b></li>
</ul>
<p>方法 2 的答案：</p>
<ul>
<li>第 1 步：用新值除以旧值：6 美元 / 5 美元 = 1.2</li>
<li>第 2 步：化成百分比：1.2 × 100 = 120%（也就是说，6 美元是 5 美元的 120%）</li>
<li>第 3 步：减去 100%：120% − 100% = 20%，意思是<b>上涨 20%</b></li>
</ul>
</div>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/smarties.jpg" alt="一堆五颜六色的糖衣巧克力豆" height="75" width="100"></p>

<h3>另一个例子：昨天盒子里有 160 颗巧克力豆，现在有 116 颗，百分比变化是多少？</h3>

<p><b>方法 1 的答案：</b>从 160 到 116 是减少了 44。和昨天的值相比：44/160 = 0.275 = <b>下降 27.5%</b>。</p>
<p><b>方法 2 的答案：</b>用今天的值和昨天的值相比：116/160 = 0.725 = 72.5%，所以新值是旧值的 72.5%。<br>
减去 100% 得到 −27.5%，也就是<b>下降 27.5%</b>。</p>
</div>

<h2>为什么要和旧值比？</h2>

<p>因为你要说明的是一个值变化了多少。</p>

<div class="mc-orig-example">
<h3>例子：牛奶原来是 2 美元，现在是 3 美元，涨的 1 美元是跟 2 美元比，还是跟 3 美元比？</h3>

<p>我们和<b>原来的 2 美元</b>比，所以变化是 1 美元 / 2 美元 = 0.5，也就是<b>上涨 50%</b>。</p>
</div>

<h2>公式</h2>

<p>你也可以把数值代进这个公式：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>新值 − 旧值</u><em>|旧值|</em></span> × 100%</p>
<p class="mc-orig-center"><i>（「|」表示<a href="https://www.mathsisfun.com/numbers/absolute-value.html" target="_blank" rel="noopener">绝对值</a>，所以负数会变成正数）</i></p>

<div class="mc-orig-example">
<h3>例子：昨天有 200 位顾客，今天有 240 位：</h3>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>240 − 200</u><em>|200|</em></span> × 100% = <span class="mc-orig-f"><u>40</u><em>200</em></span> × 100% = <b>20%</b></p>
<p>增加了 20%。</p>
</div>

<div class="mc-orig-example">
<h3>例子：但如果昨天有 240 位顾客，今天有 200 位，我们会得到：</h3>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>200 − 240</u><em>|240|</em></span> × 100% = <span class="mc-orig-f"><u>−40</u><em>240</em></span> × 100% = <b>−16.6...%</b></p>
<p>下降了 16.6...%。</p>
</div>

<h2>怎么把涨幅或跌幅反过来</h2>

<p>有些人以为，百分比增加可以用同样的百分比减少来「抵消」。<b>但并不是这样！</b></p>

<div class="mc-orig-example">
<h3>例子：100 的 10%</h3>

<p class="mc-orig-center">从 100 增加 10%，是<b>增加了 10</b>，等于 110……</p>
<p class="mc-orig-center">……但从 110 减少 10%，是<b>减少了 11</b>（110 的 10% 是 11）</p>
<p class="mc-orig-center mc-orig-larger">所以我们最后停在 <b>99</b>（不是一开始的 100）</p>
<p class="mc-orig-float-rt"><img src="/images/percentage-difference.gif" alt="示意图：100 先增加 10% 到 110，再减少 10% 到 99" height="200" width="141"></p>
<p>发生了什么？</p>
<ul>
<li>10% 让我们<b>升了 10</b></li>
<li><b>然后</b> 10% 又让我们<b>降了 11</b></li>
</ul>
<p>因为涨跌的百分比是<b>相对于旧值</b>来算的：</p>
<ul>
<li>10% 的增加是加在 <b>100</b> 上的</li>
<li>但 10% 的减少是减在 <b>110</b> 上的</li>
</ul>
</div>

<h3>正确的做法</h3>

<p>要把百分比的涨或跌「反过来」，请用下面正确的公式：</p>
<div class="mc-orig-beach">

<table class="mc-orig-center">
<tr>
<th scope="col">要反过来：</th>
<th scope="col">用这个百分比：</th>
<th scope="col" class="mc-orig-center">例子 10%</th>
</tr>
<tr>
<td>「x」% 的上涨：</td>
<td>
<div class="mc-orig-center">x/(1+x/100)</div></td>
<td class="mc-orig-center">10/(1+10/100) = 10/(1.1) = 9.0909...</td>
</tr>
<tr>
<td>「x」% 的下跌：</td>
<td>
<div class="mc-orig-center">x/(1−x/100)</div></td>
<td class="mc-orig-center">10/(1−10/100) = 10/(0.9) = 11.111...</td>
</tr>
</table>
</div><br>

<p>或者用这个方便的小<b>计算器</b>（在任意一个框里输入数）：</p>
<div class="mc-orig-center80">
<div class="mc-mif-widget" data-mif-widget="pct-chg"></div>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1530&amp;site=1&amp;qs=1530_1531_1532_1533_1534_1535_890_1314_3503_3504" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1531&amp;site=1&amp;qs=1530_1531_1532_1533_1534_1535_890_1314_3503_3504" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1532&amp;site=1&amp;qs=1530_1531_1532_1533_1534_1535_890_1314_3503_3504" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1533&amp;site=1&amp;qs=1530_1531_1532_1533_1534_1535_890_1314_3503_3504" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1534&amp;site=1&amp;qs=1530_1531_1532_1533_1534_1535_890_1314_3503_3504" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1535&amp;site=1&amp;qs=1530_1531_1532_1533_1534_1535_890_1314_3503_3504" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=890&amp;site=1&amp;qs=1530_1531_1532_1533_1534_1535_890_1314_3503_3504" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1314&amp;site=1&amp;qs=1530_1531_1532_1533_1534_1535_890_1314_3503_3504" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3503&amp;site=1&amp;qs=1530_1531_1532_1533_1534_1535_890_1314_3503_3504" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3504&amp;site=1&amp;qs=1530_1531_1532_1533_1534_1535_890_1314_3503_3504" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/percentage.html" target="_blank" rel="noopener">百分比入门</a></li>
<li><a href="https://www.mathsisfun.com/percentage-calculator.html" target="_blank" rel="noopener">百分比计算器</a></li>
<li><a href="https://www.mathsisfun.com/percentage-points.html" target="_blank" rel="noopener">百分点</a></li>
<li><a href="https://www.mathsisfun.com/decimal-fraction-percentage.html" target="_blank" rel="noopener">小数、分数与百分比</a></li>
<li><a href="https://www.mathsisfun.com/percentage-menu.html" target="_blank" rel="noopener">百分比索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 5 项先打开数学乐原文；其中「百分比入门」本站已有对应主题页，可从课程目录进入。</p>
</div>
