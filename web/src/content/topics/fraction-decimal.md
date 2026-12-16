---
id: fraction-decimal
title: 分数与小数互化
faithful: true
seo_title: "分数怎么化成小数？互化方法与对照表图文讲解 + 在线练习"
section: numbers
chapter: fractions
category: 数
level: 小学
summary: 分数化小数就是分子除以分母；小数化分数，先写成十进分数，再约分。
interaction: fractions-decimal
interaction_note: 拖动色块改分子，下面同时给出分数、小数和百分数三种写法。
examples:
  - question: 3/8 化成小数是多少？
    answer: 0.375
    note: 3 ÷ 8 = 0.375，除尽为止。
  - question: 0.6 化成分数是多少？
    answer: 3/5
    note: 0.6 = 6/10，分子分母同时除以 2 得 3/5。
  - question: 7/8 化成小数是多少？
    answer: 0.875
    note: 7 ÷ 8 = 0.875。
  - question: 1/3 化成小数能除尽吗？
    answer: 不能，是 0.333…（循环）
    note: 1 ÷ 3 永远余 1，商一直重复 3，写作 0.3̇。
exercises:
  - kind: concept
    question: 分数 a/b 化成小数，应该怎么算？
    options:
      - a 除以 b
      - b 除以 a
      - a 乘 b
    answer: 0
    hint: 分数线本身就是「除以」的意思。
    note: 3/4 = 3 ÷ 4 = 0.75。反过来 0.75 × 4 = 3，可以验算。
  - kind: calc
    question: 5/8 化成小数是多少？
    options:
      - 0.625
      - 0.58
      - 1.6
      - 0.8
    answer: 0
    hint: 5 ÷ 8，除到小数点后三位。
    note: 0.625。常见搭档：1/8 = 0.125，3/8 = 0.375，7/8 = 0.875。
  - kind: transfer
    question: 0.25 化成最简分数是多少？
    options:
      - 1/4
      - 25/100
      - 2/5
      - 1/2
    answer: 0
    hint: 先写 25/100，再同时除以 25。
    note: 25/100 也对，但没约到最简；答案默认写最简分数。
checks:
  - label: 3/8 化成小数
    value: "3/8"
    expect: "0.375"
  - label: 7/8 化成小数
    value: "7/8"
    expect: "0.875"
  - label: 0.6 化成 3/5
    value: "6/10 - 3/5"
    expect: "0"
  - label: 0.25 化成 1/4
    value: "25/100 - 1/4"
    expect: "0"
  - label: 1/3 的三倍
    value: "3*(1/3)"
    expect: "1"
updated: "2026-12-16"
order: 13
---

<div style="background: url(/numbers/images/hdr-screws-tape.jpg) no-repeat; width: 100%; height: 100px; background-position: center center;"></div>

<div class="mc-orig-info">
<h3>分数就是除法</h3>

<p>分数线表示<b>「除以」</b>。</p>

<p class="mc-orig-large mc-orig-center">所以 <span class="mc-orig-f"><u>5</u><em>8</em></span> 的意思是 <b>5 除以 8</b></p>
</div>

### 最简单的方法是用计算器

<p>只要把分数的上面的数除以下面的数，读出答案就行！</p>

<div class="mc-orig-example">
<h3>例子：<span class="mc-orig-f"><u>5</u><em>8</em></span> 化成小数是多少……？</h3>

<p class="mc-orig-float-lt"><a href="https://www.mathsisfun.com/scientific-calculator.html" target="_blank" rel="noopener"><img src="/images/calculator.gif" alt="显示 5 除以 8 的计算器" height="97" width="76"></a></p>
<p class="mc-orig-center mc-orig-larger">……拿出你的计算器，输入「5 / 8 =」</p>
<p>答案应该是 <b>0.625</b></p>
</div>

### 没有计算器？用<a href="https://www.mathsisfun.com/long_division3.html" target="_blank" rel="noopener">长除法算出小数位</a>

<div class="mc-orig-example">
<h3>例子：<span class="mc-orig-f"><u>5</u><em>8</em></span> 的长除法是这样的：</h3><br>

<div class="mc-orig-mono"> &nbsp;&nbsp;&nbsp;<span class="mc-orig-mono-ul"> 0.625</span><br>
&nbsp;8 )5.000<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="mc-orig-mono-ul">0</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;5.0<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="mc-orig-mono-ul">4.8</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;20<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="mc-orig-mono-ul">16</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;40<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="mc-orig-mono-ul">40</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0</div>
<p>这里我们补了额外的 0，计算的是 <span class="mc-orig-f"><u>5.000</u><em>8</em></span>，得到 <b>0.625</b></p>
<p>更多细节请看<a href="https://www.mathsisfun.com/long_division3.html" target="_blank" rel="noopener">长除法算出小数位</a>页面。</p>
</div>

<div class="mc-orig-example">
<h3>例子：现在试试 <span class="mc-orig-f"><u>1</u><em>3</em></span></h3><br>

<div class="mc-orig-mono"> &nbsp;&nbsp;&nbsp;<span class="mc-orig-mono-ul"> 0.333...</span><br>
&nbsp;3 )1.000000<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="mc-orig-mono-ul">0</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;1.0<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="mc-orig-mono-ul">0.9</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;10<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="mc-orig-mono-ul">9</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;10<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="mc-orig-mono-ul">9</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;10<br>
&nbsp;&nbsp;嘿！它永远除不完！
</div>
<p>这叫做<b>循环小数</b>。</p>
<p><b>为什么会循环？</b>因为如果余数<b>再次</b>出现（比如那个「1」），同样的步骤就会重复，所以小数的数字也会重复。</p>
<p>我们常常在循环的部分上面画一条横线，或者在后面加 3 个点，表示它还会一直写下去（一直写下去！）</p>
<div class="mc-orig-center mc-orig-larger">答案：<span class="mc-orig-f"><u>1</u><em>3</em></span> = 0.<span class="mc-orig-overline">3</span> = 0.33...</div>
<p>想看更多，请看<a href="https://www.mathsisfun.com/numbers/decimal-expansion.html" target="_blank" rel="noopener">小数展开</a></p>
<p>也可以试试 <span class="mc-orig-f"><u>1</u><em>6</em></span>、<span class="mc-orig-f"><u>1</u><em>7</em></span>、<span class="mc-orig-f"><u>1</u><em>9</em></span> 等等。</p>
</div>

<h2>另一种方法</h2>

### 另一种你可能会喜欢的方法。按以下步骤做：

<ul>
<li><b>第 1 步</b>：找一个数，乘上<b>分数的下面的数</b>，让它变成 10，或者 100，或者 1000，或者任何 <span class="mc-orig-large">1 后面跟若干个 0</span> 的数</li>
<li><b>第 2 步</b>：把上边和下边同时乘那个数</li>
<li><b>第 3 步</b>：然后只写下上面的数，把小数点放到正确的位置（下面的数里有几个 0，就从右往左数几位）</li>
</ul>

<div class="mc-orig-example">
<h3>例子：把 <span class="mc-orig-f"><u>3</u><em>4</em></span> 化成小数</h3>

<p>第 1 步：我们可以把 4 乘 <span class="mc-orig-large">25</span> 变成 100</p>
<p>第 2 步：把上边和下边同时乘 25：</p>
<div style="clear: both;">
<table class="mc-orig-center mc-orig-larger" style="border-spacing: 5px;">
<tr style="text-align: center;">
<td colspan="3"><b>×25</b></td>
</tr>
<tr style="text-align: center;">
<td colspan="3"><img src="/images/style/arrow-rt-over.svg" alt="分数线上方的右箭头，表示分子要乘" height="30" width="79"></td>
</tr>
<tr class="mc-orig-center mc-orig-larger">
<td><span class="mc-orig-f"><u>3</u><em>4</em></span></td>
<td>&nbsp;=&nbsp;</td>
<td><span class="mc-orig-f"><u>75</u><em>100</em></span></td>
</tr>
<tr style="text-align: center;">
<td colspan="3"><img src="/images/style/arrow-rt-under.svg" alt="分数线下方的右箭头，表示分母要乘" height="30" width="79"></td>
</tr>
<tr style="text-align: center;">
<td colspan="3"><b>×25</b></td>
</tr>
</table>
</div>

<p>第 3 步：写下 75，小数点从右往左数 2 位（因为 100 有 2 个 0）；</p>
<p class="mc-orig-center mc-orig-large">答案 = 0.75</p>
</div>

<div class="mc-orig-tip">

<p>下面是一些好用的搭档，可能会帮上忙：</p>

<ul>
<li><b>2</b> × 5 = 10</li>
<li><b>4</b> × 25 = 100</li>
<li><b>5</b> × 20 = 100</li>
<li><b>8</b> × 125 = 1,000</li>
<li><b>16</b> × 625 = 10,000</li>
</ul>

</div>

<div class="mc-orig-example">
<h3>例子：把 <span class="mc-orig-f"><u>3</u><em>16</em></span> 化成小数</h3>

<p>第 1 步：我们可以把 16 乘 <b>625</b> 变成 10,000</p>
<p>第 2 步：把上边和下边同时乘 625：</p>
<div style="clear: both;">
<table class="mc-orig-center mc-orig-larger" style="border-spacing: 5px;">
<tr style="text-align: center;">
<td colspan="3"><b>×625</b></td>
</tr>
<tr style="text-align: center;">
<td colspan="3"><img src="/images/style/arrow-rt-over.svg" alt="分数线上方的右箭头，表示分子要乘" height="30" width="79"></td>
</tr>
<tr class="mc-orig-center mc-orig-larger">
<td><span class="mc-orig-f"><u>3</u><em>16</em></span></td>
<td>&nbsp;=&nbsp;</td>
<td><span class="mc-orig-f"><u>1,875</u><em>10,000</em></span></td>
</tr>
<tr style="text-align: center;">
<td colspan="3"><img src="/images/style/arrow-rt-under.svg" alt="分数线下方的右箭头，表示分母要乘" height="30" width="79"></td>
</tr>
<tr style="text-align: center;">
<td colspan="3"><b>×625</b></td>
</tr>
</table>
</div>

<p>第 3 步：写下 1875，小数点从右往左数 4 位（因为 10,000 有 4 个 0）；</p>
<p class="mc-orig-center"><span class="mc-orig-large">答案 = 0.1875</span></p>
</div>

<p>我们还可以把一个出人意料的方法用在这上面。</p>

<div class="mc-orig-example">
<h3>例子：把 <span class="mc-orig-f"><u>1</u><em>3</em></span> 化成小数</h3>

<p class="mc-orig-glow">好吧，让我们和数字玩一玩，试着<b>快速估算</b>一下。</p>
<p>第 1 步：因为 3 不能整除 10、100 或 1000，我们试试找一个接近的数：</p>
<p class="mc-orig-center mc-orig-large"><b>3 &times; 333 = 999</b></p>
<p>第 2 步：让我们把上边和下边同时乘 333：</p>
<div style="clear: both;">
<table class="mc-orig-center mc-orig-larger" style="border-spacing: 5px;">
<tr style="text-align: center;">
<td colspan="3"><b>×333</b></td>
</tr>
<tr style="text-align: center;">
<td colspan="3"><img src="/images/style/arrow-rt-over.svg" alt="分数线上方的右箭头，表示分子要乘" height="30" width="79"></td>
</tr>
<tr class="mc-orig-center mc-orig-larger">
<td><span class="mc-orig-f"><u>1</u><em>3</em></span></td>
<td>&nbsp;=&nbsp;</td>
<td><span class="mc-orig-f"><u>333</u><em>999</em></span></td>
</tr>
<tr style="text-align: center;">
<td colspan="3"><img src="/images/style/arrow-rt-under.svg" alt="分数线下方的右箭头，表示分母要乘" height="30" width="79"></td>
</tr>
<tr style="text-align: center;">
<td colspan="3"><b>×333</b></td>
</tr>
</table>
</div>

<p>第 3 步：现在，<b>999 <i>差不多</i> 就是 1,000</b>，所以我们可以写下 333，小数点从右往左数 3 位（因为 1,000 有 3 个 0）：</p>
<p class="mc-orig-center mc-orig-large">答案 = 0.333（只精确到 3 位小数！）</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=947&amp;site=1&amp;qs=947_1362_948_1361_3487_3488_1363_3489_3490_3491" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1362&amp;site=1&amp;qs=947_1362_948_1361_3487_3488_1363_3489_3490_3491" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=948&amp;site=1&amp;qs=947_1362_948_1361_3487_3488_1363_3489_3490_3491" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1361&amp;site=1&amp;qs=947_1362_948_1361_3487_3488_1363_3489_3490_3491" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3487&amp;site=1&amp;qs=947_1362_948_1361_3487_3488_1363_3489_3490_3491" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3488&amp;site=1&amp;qs=947_1362_948_1361_3487_3488_1363_3489_3490_3491" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1363&amp;site=1&amp;qs=947_1362_948_1361_3487_3488_1363_3489_3490_3491" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3489&amp;site=1&amp;qs=947_1362_948_1361_3487_3488_1363_3489_3490_3491" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3490&amp;site=1&amp;qs=947_1362_948_1361_3487_3488_1363_3489_3490_3491" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3491&amp;site=1&amp;qs=947_1362_948_1361_3487_3488_1363_3489_3490_3491" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/fractions.html" target="_blank" rel="noopener">分数入门</a></li>
<li><a href="https://www.mathsisfun.com/decimals.html" target="_blank" rel="noopener">小数入门</a></li>
<li><a href="https://www.mathsisfun.com/converting-decimals-fractions.html" target="_blank" rel="noopener">把小数化成分数</a></li>
<li><a href="https://www.mathsisfun.com/converting-fractions-percents.html" target="_blank" rel="noopener">把分数化成百分数</a></li>
<li><a href="https://www.mathsisfun.com/equivalent_fractions.html" target="_blank" rel="noopener">等值分数</a></li>
<li><a href="https://www.mathsisfun.com/simplifying-fractions.html" target="_blank" rel="noopener">约分与最简分数</a></li>
<li><a href="https://www.mathsisfun.com/fractions-menu.html" target="_blank" rel="noopener">分数索引</a></li>
<li><a href="https://www.mathsisfun.com/decimals-menu.html" target="_blank" rel="noopener">小数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 8 项先打开数学乐原文；其中「分数入门」「小数入门」「等值分数」「约分与最简分数」本站已有对应主题页，可从课程目录进入。</p>
</div>
