---
id: prime-composite
title: 质数与合数
faithful: true
seo_title: "质数与合数"
section: numbers
chapter: counting
category: 数
level: 小学
summary: 质数是大于 1、不能由更小的非负整数相乘得到的数。
interaction: prime-check
interaction_note: 拖动滑块选一个 2 到 50 之间的数，看它是质数还是合数，合数还会拆成两个数相乘。
examples:
  - question: 例子：5 是质数
    answer: "5"
    note: 我们没法把更小的非负整数（像 2、3 或 4）相乘得到 5。
  - question: 例子：6 不是质数
    answer: "6 = 2 × 3"
    note: 2×3 得到 6，所以 6 不是质数，而是合数。
  - question: 例子：12 可以被 1、2、3、4、6 和 12 整除
    answer: "1 × 12 = 12，2 × 6 = 12，3 × 4 = 12"
    note: 所以 12 是合数。
  - question: 例子：12 由质数 2、2 和 3 相乘得到
    answer: "12 = 2 × 2 × 3"
    note: 也可以写成 12 = 2² × 3。
exercises:
  - kind: concept
    question: 下面哪个数是质数？
    options:
      - "9"
      - "15"
      - "17"
      - "21"
    answer: 2
    hint: 只有 1 和本身两个因数的才是质数，用 2、3、5 去试着除一除。
    note: 17 不能再被 2、3、5 整除，因数只有 1 和 17；9、15、21 都能被 3 整除。
  - kind: calc
    question: 12 的最小质因数是多少？
    options:
      - "2"
      - "3"
      - "4"
      - "6"
    answer: 0
    hint: 从最小的质数 2 开始试。
    note: 12 = 2 × 6，2 是质数，所以最小质因数是 2；4 和 6 不是质数。
  - kind: transfer
    question: 下面哪个说法是正确的？
    options:
      - 所有偶数都是合数
      - 2 是唯一的偶数质数
      - 1 是质数
      - 所有质数都是奇数
    answer: 1
    hint: 想一想 2 有几个因数，再看看它是奇数还是偶数。
    note: 2 只有 1 和 2 两个因数，是质数又是偶数；其他偶数都能被 2 整除，至少有三个因数。
checks:
  - label: 7 的全部因数之和
    value: "1 + 7"
    expect: "8"
  - label: 12 的全部因数之和
    value: "1 + 2 + 3 + 4 + 6 + 12"
    expect: "28"
  - label: 12 拆成 3 × 4
    value: "3 * 4"
    expect: "12"
  - label: 17 除以 3 的余数
    value: "17 - 3 * 5"
    expect: "2"
updated: "2026-12-16"
---

<div class="mc-orig-center">质数：2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, <a href="https://www.mathsisfun.com/prime_numbers.html" target="_blank" rel="noopener">更多……</a></div>

<div class="mc-orig-video">
<iframe src="https://www.youtube.com/embed/jpMYfW9XziU" title="质数与合数" loading="lazy" allowfullscreen></iframe>
</div>
<p class="mc-orig-video-alt">也可以在哔哩哔哩观看：<a href="https://www.bilibili.com/video/av497934481/" target="_blank" rel="noopener noreferrer">【小学数学】【人教版】质数？合数？奇数？偶数？？他们都是什么数？！！↗</a></p>

<p class="mc-orig-center mc-orig-larger">质数是：</p>

<div class="mc-orig-def">
<p class="mc-orig-center">一个大于 1 的非负整数，<b>不能</b>由更小的非负整数相乘得到</p>
</div>

<div class="mc-orig-example">
<h3>例子：5 是<b>质数</b>。</h3>
<p>我们没法把更小的非负整数（像 2、3 或 4）相乘得到 5。</p>
</div>

<div class="mc-orig-example">
<h3>例子：6 <b>不是</b>质数。</h3>
<p>我们可以用 2×3 得到 6，所以 6 不是质数，而是一个<b>合数</b>。</p>
</div>

## 不是 1

<p>很多年前，1 曾被算作质数，但如今<b>它不是</b>：</p>

<div class="mc-orig-def">
<p class="mc-orig-center mc-orig-larger">1 <b>不是质数</b>，也<b>不是合数</b>。</p>
</div>

## 平均分成相等的组

<p>这全都归结于尝试把这个数平均分成相等的组。</p>
<p class="mc-orig-center mc-orig-larger">有些<a href="https://www.mathsisfun.com/whole-numbers.html" target="_blank" rel="noopener">非负整数</a>可以分得刚刚好，有些就不行！</p>

<div class="mc-orig-example">
<h3>例子：6</h3>
<p><span class="mc-orig-larger">6</span> 可以被 2 整除，也可以被 3 整除：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">6 = 2 × 3</span></p>
<p>就像这样：</p>
<div class="mc-orig-center">
<span class="mc-orig-box-plain"><img src="/images/numbers/composite-6-2.gif" alt="六个点排成两行，每行三个" width="114" height="70"><br />分成 2 组</span>
<span class="mc-orig-box-plain" style="width: 30px;">或</span>
<span class="mc-orig-box-plain"><img src="/images/numbers/composite-6-3.gif" alt="六个点排成三行，每行两个" width="114" height="70"><br />分成 3 组</span>
</div>
</div>

<div class="mc-orig-example">
<h3>例子：7</h3>
<p>但 <span class="mc-orig-larger">7</span> 没法平均分：</p>
<p class="mc-orig-center"><img src="/images/numbers/prime-7.gif" alt="七个点排成两行，每行三个，还剩一个点，说明不能平均分" width="156" height="65"></p>
</div>

<p>我们给它们起个名字：</p>
<ul class="mc-orig-bigul">
<li>当一个数<b>能</b>被平均分，它就是<b>合数</b></li>
<li>当一个数<b>不能</b>被平均分，它就是<b>质数</b></li>
</ul>
<p class="mc-orig-center mc-orig-larger">所以 <b>6</b> 是合数，但 <b>7</b> 是质数</p>
<p>就像这样：</p>
<p class="mc-orig-center"><img src="/images/numbers/prime-composite.svg" alt="2 到 7 的方块图：质数是单个方块，合数由多个方块拼成" width="532" height="155"></p>
<p><b>这就解释清楚了……不过还有一些细节……</b></p>

## 不能分成小数

<p>我们这里只讨论非负整数！我们不会把东西切成一半或四分之一。</p>

## 不分成 1 组

<p>好吧，我们<b>可以</b>把 7 分成七个 1（或一个 7），像这样：</p>

<table class="mc-orig-table-plain">
<tr>
<td><img src="/images/numbers/prime-1x7.gif" alt="七个点排成一条直线" width="180" height="24"></td>
</tr>
<tr>
<td><p class="mc-orig-center mc-orig-larger">7 = 1 x 7</p></td>
</tr>
</table>

<p class="mc-orig-center mc-orig-larger">但我们可以对<b>任何</b>非负整数都这么做！</p>
<p>所以我们只对用<b>本身以外</b>的非负整数去除感兴趣。</p>

<div class="mc-orig-example">
<h3>例子：<span class="mc-orig-larger">7</span> 是质数还是合数？</h3>

<p class="mc-orig-center"><img src="/images/numbers/prime-7.gif" alt="七个点排成两行，每行三个，还剩一个点，说明不能平均分" width="156" height="65"></p>
<ul>
<li>我们<b>没法</b>用 2 整除 7（得到 2 组 3，还剩 1 个）</li>
<li>我们<b>没法</b>用 3 整除 7（得到 3 组 2，还剩 1 个）</li>
<li>我们<b>没法</b>用 4、5 或 6 整除 7</li>
</ul>
<p>我们<b>只能</b>把 7 分成一组 7（或七组 1）：</p>

<table class="mc-orig-table-plain">
<tr>
<td><img src="/images/numbers/prime-1x7.gif" alt="七个点排成一条直线" width="180" height="24"></td>
</tr>
<tr>
<td><p class="mc-orig-center mc-orig-larger">7 = 1 x 7</p></td>
</tr>
</table>

<p>所以 7 是一个<b>质数</b></p>
</div>

<p>而且还有：</p>
<div class="mc-orig-def">
<p class="mc-orig-center mc-orig-larger">当一个数<b>能</b>被它本身以外的非负整数整除时，它就是一个<b>合数</b>。</p>
</div>

<p>就像这样：</p>

<div class="mc-orig-example">
<h3>例子：<span class="mc-orig-larger">6</span> 是质数还是合数？</h3>

<p>6 可以被 2 整除，也可以被 3 整除，还可以被 1 或 6 整除：</p>
<p class="mc-orig-center mc-orig-larger">6 = 1 × 6<br>
6 = 2 × 3</p>
<p>所以 6 是一个<b>合数</b></p>
</div>

<p>有时候一个数可以用<b>很多种方式</b>整除：</p>

<div class="mc-orig-example">
<h3>例子：<b>12</b> 可以被 1、2、3、4、6 和 12 整除：</h3>

<p class="mc-orig-center mc-orig-larger">1 × 12 = 12<br>
2 × 6 = 12<br>
3 × 4 = 12</p>
<p>所以 12 是一个<b>合数</b></p>
</div>

<p>还要注意这一点：</p>
<div class="mc-orig-def">
<p class="mc-orig-larger">任何大于 1 的非负整数，要么是<b>质数</b>，要么是<b>合数</b>。<br>
参见<a href="https://www.mathsisfun.com/numbers/fundamental-theorem-arithmetic.html" target="_blank" rel="noopener">算术基本定理</a>。</p>
</div>

## 活动

<div class="mc-orig-activity">
<p>你可以试试这个<a href="https://www.mathsisfun.com/numbers/prime-number-activity.html" target="_blank" rel="noopener">质数活动</a>。</p>
</div>

## 因数

<p>我们也可以用因数来定义质数。</p>
<p class="mc-orig-center"><img src="/images/numbers/factor-2x3.svg" alt="数字 2 和 3 指向 6，表示它们是 6 的因数" width="181" height="70"><br>
「因数」就是把它们相乘<br>
来得到<br>
另一个数<br>
的那些数。</p>
<p>而且我们有：</p>
<div class="mc-orig-def">
<p class="mc-orig-center mc-orig-larger">当一个数的<b>仅有的两个因数</b>是 <b>1 和这个数本身</b>时，<br>
它就是<b>质数</b></p>
</div>

<p>这和前面的定义意思一样，只是用因数来表述。</p>
<p>记住，这里只讨论<a href="https://www.mathsisfun.com/whole-numbers.html" target="_blank" rel="noopener">非负整数</a>（1, 2, 3, ... 等等），不是分数，也不是负数。所以别说<i>「我可以用 ½ 乘以 6 得到 3」</i>，好吗？</p>
<p>例子：</p>

<table class="mc-orig-table-plain">
<tr>
<td style="width:250px;"><span class="mc-orig-larger">3 = 1 × 3</span><br>
（因数只有 1 和 3）</td>
<td class="mc-orig-larger">质数</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-larger">&nbsp;</td>
</tr>
<tr>
<td style="width:250px;"><span class="mc-orig-larger">6 = 1 × 6</span><br>
<span class="mc-orig-larger">6 = 2 × 3</span><br>
（因数是 1、2、3 和 6）</td>
<td class="mc-orig-larger">合数</td>
</tr>
</table>

## 从 1 到 14 的例子

<p>除 1 或这个数本身以外的因数都<span class="mc-orig-hilite">高亮</span>显示：</p>

<table class="mc-orig-simple-table">
<tr>
<td class="mc-orig-simple-table__head" style="width:78px;">数字</td>
<td class="mc-orig-simple-table__head" style="width:198px;">能被这些数<br>整除</td>
<td class="mc-orig-simple-table__head" style="width:110px;">质数还是<br>合数？</td>
</tr>
<tr>
<td>1</td>
<td colspan="2"><i>（1 既不是质数也不是合数）</i></td>
</tr>
<tr>
<td>2</td>
<td>1, 2</td>
<td>质数</td>
</tr>
<tr>
<td>3</td>
<td>1, 3</td>
<td>质数</td>
</tr>
<tr>
<td>4</td>
<td>1, <span class="mc-orig-hilite">2</span>, 4</td>
<td>合数</td>
</tr>
<tr>
<td>5</td>
<td>1, 5</td>
<td>质数</td>
</tr>
<tr>
<td>6</td>
<td>1, <span class="mc-orig-hilite">2</span>, <span class="mc-orig-hilite">3</span>, 6</td>
<td>合数</td>
</tr>
<tr>
<td>7</td>
<td>1, 7</td>
<td>质数</td>
</tr>
<tr>
<td>8</td>
<td>1, <span class="mc-orig-hilite">2</span>, <span class="mc-orig-hilite">4</span>, 8</td>
<td>合数</td>
</tr>
<tr>
<td>9</td>
<td>1, <span class="mc-orig-hilite">3</span>, 9</td>
<td>合数</td>
</tr>
<tr>
<td>10</td>
<td>1, <span class="mc-orig-hilite">2</span>, <span class="mc-orig-hilite">5</span>, 10</td>
<td>合数</td>
</tr>
<tr>
<td>11</td>
<td>1, 11</td>
<td>质数</td>
</tr>
<tr>
<td>12</td>
<td>1, <span class="mc-orig-hilite">2</span>, <span class="mc-orig-hilite">3</span>, <span class="mc-orig-hilite">4</span>, <span class="mc-orig-hilite">6</span>, 12</td>
<td>合数</td>
</tr>
<tr>
<td>13</td>
<td>1, 13</td>
<td>质数</td>
</tr>
<tr>
<td>14</td>
<td>1, <span class="mc-orig-hilite">2</span>, <span class="mc-orig-hilite">7</span>, 14</td>
<td>合数</td>
</tr>
<tr>
<td>...</td>
<td>...</td>
<td>...</td>
</tr>
</table>

<p>所以当一个数的因数比 1 和它本身更多时，这个数就是<b>合数</b>。</p>
<p class="mc-orig-center"><i>留一个问题给你：15 是质数还是合数？</i></p>

## 为什么对质数和合数这么费心？

<div class="mc-orig-fun">
<div class="mc-orig-float-lt"><img src="/images/numbers/cryptography.jpg" alt="一把挂锁叠在二进制代码背景上" width="102" height="150"></div>
<p>质数帮助我们使用<b><a href="https://www.mathsisfun.com/numbers/cryptography.html" target="_blank" rel="noopener">密码学</a></b>来保护我们的互联网数据安全。</p>
<p>其原理是：把质数相乘，比反推出哪些质数相乘得到了某个数要容易得多。</p>
</div>

<div style="width: 16px; height: 16px; clear: both;"></div>
<p>我们可以把合数「拆开」成质数因数。</p>
<p class="mc-orig-float-lt"><img src="/images/numbers/blocks223.svg" alt="三个标着 2、2、3 的积木块叠在一起，表示质因数" width="149" height="125"></p>
<p>就好像质数是所有数的<b>基本积木块</b>。</p>
<p>而合数是由质数相乘组成的。</p>
<p>我们前面的图就展示了这一点：</p>
<div style="clear: both;"></div>
<p class="mc-orig-center"><img src="/images/numbers/prime-composite.svg" alt="2 到 7 的方块图：质数是单个方块，合数由多个方块拼成" width="532" height="155"></p>
<div class="mc-orig-center mc-orig-larger">2 是质数，3 是质数，4 是合数（=2×2），5 是质数，以此类推……<br></div>

<div class="mc-orig-example">
<h3>例子：12 是把质数 <b>2</b>、<b>2</b> 和 <b>3</b> 相乘得到的。</h3>

<p class="mc-orig-center mc-orig-larger">12 = 2 × 2 × 3</p>
<p>数字 <b>2</b> 重复出现，这没关系。</p>
<p>事实上，我们可以用 2 的<a href="https://www.mathsisfun.com/exponent.html" target="_blank" rel="noopener">指数</a>把它写成这样：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">12 = 2<sup>2</sup> × 3</span></p>
</div>

<div style="width: 16px; height: 16px; clear: both;"></div>
<div class="mc-orig-words">
<p>这就是为什么它们被称为「<b>合数</b>」（Composite Numbers），因为 composite 的意思是「由把东西组合在一起而成的」。</p>
</div>

<p>数学里有很多谜题，当我们把合数「拆开」成它们的质数因数时，就更容易解出来。</p>
<p>所以，无论是保护我们的在线数据，还是解有趣的数学谜题，质数和合数都扮演着基础性的角色。</p>
<div style="width: 16px; height: 16px; clear: both;"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=369&amp;site=1&amp;qs=369_1692_1054_1693_2982_2983_2984_3976_2985_3977" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1692&amp;site=1&amp;qs=369_1692_1054_1693_2982_2983_2984_3976_2985_3977" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1054&amp;site=1&amp;qs=369_1692_1054_1693_2982_2983_2984_3976_2985_3977" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1693&amp;site=1&amp;qs=369_1692_1054_1693_2982_2983_2984_3976_2985_3977" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2982&amp;site=1&amp;qs=369_1692_1054_1693_2982_2983_2984_3976_2985_3977" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2983&amp;site=1&amp;qs=369_1692_1054_1693_2982_2983_2984_3976_2985_3977" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2984&amp;site=1&amp;qs=369_1692_1054_1693_2982_2983_2984_3976_2985_3977" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3976&amp;site=1&amp;qs=369_1692_1054_1693_2982_2983_2984_3976_2985_3977" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2985&amp;site=1&amp;qs=369_1692_1054_1693_2982_2983_2984_3976_2985_3977" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3977&amp;site=1&amp;qs=369_1692_1054_1693_2982_2983_2984_3976_2985_3977" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/prime_numbers.html" target="_blank" rel="noopener">质数表与计算器</a></li>
<li><a href="https://www.mathsisfun.com/numbers/prime-properties.html" target="_blank" rel="noopener">质数的性质</a></li>
<li><a href="https://www.mathsisfun.com/prime-factorization.html" target="_blank" rel="noopener">质因数分解</a></li>
<li><a href="https://www.mathsisfun.com/numbers/prime-number-activity.html" target="_blank" rel="noopener">质数活动</a></li>
<li><a href="https://www.mathsisfun.com/numbers/prime-color-chart.html" target="_blank" rel="noopener">质数色卡</a></li>
<li><a href="https://www.mathsisfun.com/numbers/prime-factorization-tool.html" target="_blank" rel="noopener">质因数分解工具</a></li>
<li><a href="https://www.mathsisfun.com/numbers/prime-numbers-advanced.html" target="_blank" rel="noopener">质数——进阶</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 7 项本站尚未收录，先打开数学乐原文。</p>
</div>
