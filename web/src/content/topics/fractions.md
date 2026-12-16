---
id: fractions
title: 分数
faithful: true
seo_title: "分数是什么意思？分子分母、读法、约分通分图文讲解 + 在线练习"
section: numbers
chapter: fractions
category: 数
level: 小学
summary: 分数表示把一个整体平均分成若干份后取其中的几份：分母说平均分成几份，分子说取了几份。
interaction: fraction-playground
interaction_note: 拖一拖分子和分母，看披萨、色条以及最简分数、小数、百分数怎么跟着变。
examples:
  - question: 一个披萨平均切成 8 块，你吃了 3 块，吃了多少？
    answer: 3/8（八分之三）
    note: 分母 8 表示切成 8 份，分子 3 表示取了其中 3 份。
  - question: 5/8 怎么读？
    answer: 八分之五
    note: 读分数先读分母、再读分子；写的时候分子在上、分母在下。
  - question: 7/4 是假分数，化成带分数是多少？
    answer: 1 又 3/4
    note: 7 ÷ 4 = 1 余 3，商 1 是整数部分，余数 3 做分子，分母不变。
  - question: 6/8 约分成最简分数？
    answer: 3/4
    note: 分子分母同时除以 2；再想除就没有了，所以 3/4 是最简分数。
  - question: 1/2 + 1/4 等于多少？
    answer: 3/4
    note: 先通分：1/2 = 2/4，再算 2/4 + 1/4 = 3/4。
  - question: 2/3 + 1/6 等于多少？
    answer: 5/6
    note: 通分：2/3 = 4/6，4/6 + 1/6 = 5/6。
  - question: 3/4 - 1/6 等于多少？
    answer: 7/12
    note: 通分成 9/12 与 2/12，相减得 7/12。
  - question: 2/3 和 3/5 哪个大？
    answer: 2/3
    note: 通分成 10/15 与 9/15，10 大于 9；也可以化成小数 0.667 与 0.6 来比。
  - question: 3/8 化成小数和百分数是多少？
    answer: 0.375，也就是 37.5%
    note: 分数就是除法：3 ÷ 8 = 0.375；小数乘 100 再加百分号就是 37.5%。
  - question: 2/5 × 5/6 等于多少？
    answer: 1/3
    note: 分子乘分子、分母乘分母：10/30，再约分成 1/3。
  - question: 1/2 ÷ 1/4 等于多少？
    answer: 2
    note: 除以一个分数等于乘它的倒数：1/2 × 4/1 = 2。
exercises:
  - kind: concept
    question: 分数 5/8 里的 8 表示什么？
    options:
      - 把 1 平均分成 8 份
      - 取了 8 份
      - 一共有 8 个这样的分数
      - 分子是 8
    answer: 0
    hint: 下面的数说「分成几份」，上面的数说「取几份」。
    note: 下面叫分母，上面叫分子——分母定每份多大，分子定取了多少。
  - kind: concept
    question: 下面哪个分数是假分数？
    options:
      - 7/4
      - 3/4
      - 1/2
      - 5/9
    answer: 0
    hint: 分子大于或等于分母的分数叫假分数。
    note: 7/4 的分子 7 大于分母 4，所以它是假分数；其余三个都小于 1。
  - kind: concept
    question: 分数的分母能不能是 0？
    options:
      - 不能，因为不能把整体平均分成 0 份
      - 能，结果总是 0
      - 能，结果总是 1
      - 只有分子是 0 时才能
    answer: 0
    hint: 分母的意思是「平均分成几份」。
    note: 分成 0 份这件事做不到，所以分母必须是不为 0 的整数。
  - kind: calc
    question: 12/18 约分成最简分数是多少？
    options:
      - 2/3
      - 3/4
      - 6/9
      - 1/2
    answer: 0
    hint: 分子分母先同时除以 6。
    note: 12 ÷ 6 = 2，18 ÷ 6 = 3，得 2/3；6/9 还能再除以 3，不算最简。
  - kind: calc
    question: 1/3 + 1/6 等于多少？
    options:
      - 1/2
      - 2/9
      - 1/9
      - 1/3
    answer: 0
    hint: 先通分成同分母，1/3 = 2/6。
    note: 2/6 + 1/6 = 3/6，约分后是 1/2。分母不能直接相加。
  - kind: calc
    question: 3/4 - 1/6 等于多少？
    options:
      - 7/12
      - 1/2
      - 5/12
      - 2/3
    answer: 0
    hint: 4 和 6 的最小公倍数是 12。
    note: 3/4 = 9/12，1/6 = 2/12，相减得 7/12。
  - kind: calc
    question: 3/8 化成小数是多少？
    options:
      - 0.375
      - 0.38
      - 2.666…
      - 0.8
    answer: 0
    hint: 分数就是除法：用分子除以分母。
    note: 3 ÷ 8 = 0.375；反过来 0.375 × 8 = 3。
  - kind: calc
    question: 2/5 × 5/6 等于多少？
    options:
      - 1/3
      - 2/11
      - 10/11
      - 5/6
    answer: 0
    hint: 分子乘分子、分母乘分母，再约分。
    note: 2×5 = 10，5×6 = 30，10/30 约分得 1/3。
  - kind: transfer
    question: 一根绳子长 3/4 米，剪去 1/4 米，还剩多少米？
    options:
      - 1/2 米
      - 1/4 米
      - 2/3 米
      - 1 米
    answer: 0
    hint: 同分母分数相减，分母不变、分子相减。
    note: 3/4 - 1/4 = 2/4，约分得 1/2 米。
  - kind: transfer
    question: 一本书读了 2/5，还剩几分之几没读？
    options:
      - 3/5
      - 2/5
      - 1/5
      - 1/2
    answer: 0
    hint: 把整本书看作 1，也就是 5/5。
    note: 1 - 2/5 = 5/5 - 2/5 = 3/5。
  - kind: transfer
    question: 1/2 ÷ 1/4 等于多少？
    options:
      - "2"
      - 1/8
      - 1/2
      - "4"
    answer: 0
    hint: 除以 1/4 等于乘 4。
    note: 1/2 ÷ 1/4 = 1/2 × 4 = 2；也可以想成「半块里能装下几个四分之一块」。
  - kind: transfer
    question: 2/3 和 3/5 哪个大？
    options:
      - 2/3
      - 3/5
      - 一样大
      - 无法比较
    answer: 0
    hint: 通分成分母 15 再比分子。
    note: 10/15 与 9/15，所以 2/3 大。也可以化成小数：0.667 与 0.6。
checks:
  - label: 3/8 化成小数
    value: "3/8"
    expect: "0.375"
  - label: 6/8 约分
    value: "6/8"
    expect: "3/4"
  - label: 12/18 约分
    value: "12/18"
    expect: "2/3"
  - label: 7/4 化为带分数前的值
    value: "7/4"
    expect: "7/4"
  - label: 1/2 + 1/4
    value: "1/2 + 1/4"
    expect: "3/4"
  - label: 2/3 + 1/6
    value: "2/3 + 1/6"
    expect: "5/6"
  - label: 3/4 - 1/6
    value: "3/4 - 1/6"
    expect: "7/12"
  - label: 2/3 与 3/5 之差
    value: "2/3 - 3/5"
    expect: "1/15"
  - label: 2/5 × 5/6
    value: "2/5 * 5/6"
    expect: "1/3"
  - label: 1/2 ÷ 1/4
    value: "1/2 / (1/4)"
    expect: "2"
  - label: 3/4 - 1/4
    value: "3/4 - 1/4"
    expect: "1/2"
  - label: 1 - 2/5
    value: "1 - 2/5"
    expect: "3/5"
  - label: 3/8 + 2/8
    value: "3/8 + 2/8"
    expect: "5/8"
  - label: 5/6 - 2/6
    value: "5/6 - 2/6"
    expect: "1/2"
  - label: 1/2 + 1/3
    value: "1/2 + 1/3"
    expect: "5/6"
  - label: 2/3 × 3/4
    value: "2/3 * 3/4"
    expect: "1/2"
  - label: 3/4 ÷ 2/5
    value: "3/4 / (2/5)"
    expect: "15/8"
  - label: 1/4 化成小数
    value: "1/4"
    expect: "0.25"
  - label: 0.75 化成最简分数
    value: "75/100"
    expect: "3/4"
  - label: 1/5 与 1/8 之差
    value: "1/5 - 1/8"
    expect: "3/40"
updated: "2026-12-16"
order: 2
---

<p class="mc-orig-center"><i>分数表示一个整体里我们有多少个等份</i></p>

### 切一个披萨，就得到分数：

<div class="mc-orig-box-row">
<div class="mc-orig-box"><img src="/images/fractions/pizza-1-2.svg" alt="披萨切成两半，剩下一半" height="90" width="90"><br>
<div class="mc-orig-f mc-orig-larger"><u>1</u><em>2</em></div><br>
（二分之一）
</div>
<div class="mc-orig-box"><img src="/images/fractions/pizza-1-4.svg" alt="披萨切成四份，剩下一份" height="90" width="90"><br>
<div class="mc-orig-f mc-orig-larger"><u>1</u><em>4</em></div><br>
（四分之一）
</div>
<div class="mc-orig-box"><img src="/images/fractions/pizza-3-8.svg" alt="披萨切成八片，剩下三片" height="90" width="90"><br>
<div class="mc-orig-f mc-orig-larger"><u>3</u><em>8</em></div><br>
（八分之三）
</div>
</div>

<p class="mc-orig-center">上面的数说我们<b>有</b>几片。<br>
下面的数说整个披萨被<b>切成了</b>多少个等份。</p>

### 自己试一试：

<div class="mc-mif-widget" data-mif-widget="fraction-picker"></div>

## 等值分数

<p>有些分数看起来不一样，但其实是相同的，例如：<br></p>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>4</u><em>8</em></span></span></td>
<td>=</td>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>2</u><em>4</em></span></span></td>
<td>=</td>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>2</em></span></span></td>
</tr>
<tr>
<td>（八分之四）</td>
<td>&nbsp;</td>
<td>（四分之二）</td>
<td>&nbsp;</td>
<td>（二分之一）</td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-4-8.svg" alt="披萨切成 8 个等份，剩下 4 份" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp; = &nbsp;</td>
<td><img src="/images/fractions/pizza-2-4.svg" alt="披萨切成 4 个等份，剩下 2 份" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp; = &nbsp;</td>
<td><img src="/images/fractions/pizza-1-2.svg" alt="披萨切成两半，剩下一半" height="90" width="90"></td>
</tr>
</table>

<p>通常最好用最简分数来表示答案（在这个例子里是 <span class="mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>2</em></span></span>）。这叫做<a href="https://www.mathsisfun.com/simplifying-fractions.html" target="_blank" rel="noopener">化简</a>，或者叫<b>约分</b>。</p>

## 分子 / 分母

<p>我们把上面的数叫做<b>分子</b>，它是我们<b>有</b>的份数。<br>
我们把下面的数叫做<b>分母</b>，它是整体被<b>分成</b>的份数。</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>Numerator</u><em>Denominator</em></span></p>
<p>你只要记住这些名字就行了！（如果忘了，就想想「下面」的那个名字：分母在下面）</p>

<div class="mc-orig-example">
<div class="mc-orig-float-rt"><img src="/images/fractions/pizza-3-8.svg" alt="披萨切成八片，剩下三片" height="90" width="90"></div>

<h3>例子：一个披萨分数</h3>

<p>想象我们有一个披萨，被切成了 8 个等份。但只剩下 3 片了。</p>
<p class="mc-orig-center mc-orig-larger">剩下的披萨是这个分数 <span class="mc-orig-f"><u>3</u><em>8</em></span></p>
<ul>
<li><b>分子是 3</b>（剩下几片），并且</li>
<li><b>分母是 8</b>（整个披萨被分成了几片）</li>
</ul>
</div>

## 分数相加

<p>分母<b>相同</b>（下面数字相同）的分数很容易相加：</p>
<div class="mc-orig-center">

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>4</em></span></span></td>
<td>+</td>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>4</em></span></span></td>
<td>=</td>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>2</u><em>4</em></span></span></td>
<td>=</td>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>2</em></span></span></td>
</tr>
<tr>
<td>（四分之一）</td>
<td>&nbsp;</td>
<td>（四分之一）</td>
<td>&nbsp;</td>
<td>（四分之二）</td>
<td>&nbsp;</td>
<td>（二分之一）</td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-1-4.svg" alt="披萨切成四份，剩下一份" style="max-width:100%" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp; + &nbsp;</td>
<td><img src="/images/fractions/pizza-1-4.svg" alt="披萨切成四份，剩下一份" style="max-width:100%" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp; = &nbsp;</td>
<td><img src="/images/fractions/pizza-2-4.svg" alt="披萨切成 4 个等份，剩下 2 份" style="max-width:100%" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp; = &nbsp;</td>
<td><img src="/images/fractions/pizza-1-2.svg" alt="披萨切成两半，剩下一半" style="max-width:100%" height="90" width="90"></td>
</tr>
</table> 四分之一加四分之一等于四分之二，等于二分之一
</div>

<div class="mc-orig-headsup">

<p>不要把分母加在一起。</p>

<p class="mc-orig-center mc-orig-larger">当我们把 <span class="mc-orig-f"><u>1</u><em>4</em></span> + <span class="mc-orig-f"><u>1</u><em>4</em></span> 相加，得到的是 <span class="mc-orig-f"><u>2</u><em>4</em></span>，不是 <span class="mc-orig-f"><u>2</u><em>8</em></span></p>
<p>下面的数字只是在说明我们数的是哪一种每一份，比如四分之一，所以它保持不变。</p>

</div>

<p>另一个例子：</p>
<div class="mc-orig-center">

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>5</u><em>8</em></span></span></td>
<td>+</td>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>8</em></span></span></td>
<td>=</td>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>6</u><em>8</em></span></span></td>
<td>=</td>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>3</u><em>4</em></span></span></td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-5-8.svg" alt="披萨切成 8 个等份，剩下 5 份" style="max-width:100%" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp; + &nbsp;</td>
<td><img src="/images/fractions/pizza-1-8.svg" alt="披萨切成 8 个等份，剩下 1 份" style="max-width:100%" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp; = &nbsp;</td>
<td><img src="/images/fractions/pizza-6-8.svg" alt="披萨切成 8 个等份，剩下 6 份" style="max-width:100%" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp; = &nbsp;</td>
<td><img src="/images/fractions/pizza-3-4.svg" alt="披萨切成 4 个等份，剩下 3 份" style="max-width:100%" height="90" width="90"></td>
</tr>
</table> 八分之五加八分之一等于八分之六，等于四分之三
</div><br>

## 分母不同的分数相加

<p>但如果<b>分母</b>（下面的数字）不相同呢？</p>
<div class="mc-orig-center">
<p>就像把大小不一样的披萨片加在一起：</p>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>3</u><em>8</em></span></span></td>
<td><span class="mc-orig-larger">+</span></td>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>4</em></span></span></td>
<td><span class="mc-orig-larger">=</span></td>
<td><span class="mc-orig-larger">?</span></td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-3-8.svg" alt="披萨切成八片，剩下三片" height="90" width="90"></td>
<td>&nbsp; + &nbsp;</td>
<td><img src="/images/fractions/pizza-1-4.svg" alt="披萨切成四份，剩下一份" height="90" width="90"></td>
<td>&nbsp; = &nbsp;</td>
<td><img src="/images/fractions/pizza-huh.svg" alt="带问号的披萨，表示总片数未知" height="90" width="90"></td>
</tr>
</table> <span class="mc-orig-center">八分之三加四分之一等于……多少？</span>
</div>

<p>我们必须<i>想办法</i>让分母变得相同。</p>
<p>在这个例子里很简单，因为我们知道 <span class="mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>4</em></span></span> 和 <span class="mc-orig-larger"><span class="mc-orig-f"><u>2</u><em>8</em></span></span> 是一样的：<br></p>
<div class="mc-orig-center">

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>3</u><em>8</em></span></span></td>
<td>+</td>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>2</u><em>8</em></span></span></td>
<td>=</td>
<td><span class="mc-orig-larger"><span class="mc-orig-f"><u>5</u><em>8</em></span></span></td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-3-8.svg" alt="披萨切成八片，剩下三片" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp; + &nbsp;</td>
<td><img src="/images/fractions/pizza-2-8.svg" alt="披萨切成 8 个等份，剩下 2 份" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp; = &nbsp;</td>
<td><img src="/images/fractions/pizza-5-8.svg" alt="披萨切成 8 个等份，剩下 5 份" height="90" width="90"></td>
</tr>
</table> 八分之三加八分之二等于八分之五
</div>

<div class="mc-orig-gap"></div>
<p>有两种常用的方法可以<b>让分母变得相同</b>：</p>
<ul>
<li><a href="https://www.mathsisfun.com/least-common-denominator.html" target="_blank" rel="noopener">最小公分母</a>，或者</li>
<li><a href="https://www.mathsisfun.com/numbers/common-denominator.html" target="_blank" rel="noopener">公分母</a></li>
</ul>
<p>（两种方法都很好用，选你喜欢的那种。）</p>

## 分数还能做些什么

<p>我们还可以：</p>
<ul>
<li><a href="https://www.mathsisfun.com/fractions_subtraction.html" target="_blank" rel="noopener">分数相减</a></li>
<li><a href="https://www.mathsisfun.com/fractions_multiplication.html" target="_blank" rel="noopener">分数相乘</a></li>
<li><a href="https://www.mathsisfun.com/fractions_division.html" target="_blank" rel="noopener">分数相除</a></li>
</ul>
<p>访问<a href="https://www.mathsisfun.com/fractions-menu.html" target="_blank" rel="noopener">分数索引</a>，发现更多内容。</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=904&amp;site=1&amp;qs=904_905_1367_1368_3524_3525_3526_906_1369_3527" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=905&amp;site=1&amp;qs=904_905_1367_1368_3524_3525_3526_906_1369_3527" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1367&amp;site=1&amp;qs=904_905_1367_1368_3524_3525_3526_906_1369_3527" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1368&amp;site=1&amp;qs=904_905_1367_1368_3524_3525_3526_906_1369_3527" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3524&amp;site=1&amp;qs=904_905_1367_1368_3524_3525_3526_906_1369_3527" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3525&amp;site=1&amp;qs=904_905_1367_1368_3524_3525_3526_906_1369_3527" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3526&amp;site=1&amp;qs=904_905_1367_1368_3524_3525_3526_906_1369_3527" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=906&amp;site=1&amp;qs=904_905_1367_1368_3524_3525_3526_906_1369_3527" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1369&amp;site=1&amp;qs=904_905_1367_1368_3524_3525_3526_906_1369_3527" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3527&amp;site=1&amp;qs=904_905_1367_1368_3524_3525_3526_906_1369_3527" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/fractions-menu.html" target="_blank" rel="noopener">分数索引</a></li>
<li><a href="https://www.mathsisfun.com/equivalent_fractions.html" target="_blank" rel="noopener">等值分数</a></li>
<li><a href="https://www.mathsisfun.com/fractions_addition.html" target="_blank" rel="noopener">分数相加</a></li>
<li><a href="https://www.mathsisfun.com/fractions_subtraction.html" target="_blank" rel="noopener">分数相减</a></li>
<li><a href="https://www.mathsisfun.com/fractions_multiplication.html" target="_blank" rel="noopener">分数相乘</a></li>
<li><a href="https://www.mathsisfun.com/fractions_division.html" target="_blank" rel="noopener">分数相除</a></li>
<li><a href="https://www.mathsisfun.com/greatest-common-factor.html" target="_blank" rel="noopener">最大公因数</a></li>
<li><a href="https://www.mathsisfun.com/least-common-multiple.html" target="_blank" rel="noopener">最小公倍数</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 8 项先打开数学乐原文；其中「等值分数」「分数相加」「分数相乘」本站已有对应主题页，可从课程目录进入。</p>
</div>
