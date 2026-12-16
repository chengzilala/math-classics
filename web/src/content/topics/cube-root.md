---
id: cube-root
title: 立方根
faithful: true
seo_title: "立方根怎么算？立方、立方根符号与完全立方数图文讲解"
section: numbers
chapter: powers
category: 数
level: 初中
summary: "立方根是让一个数自乘三次得到原数的值：27 的立方根是 3。"
interaction: counting-line
interaction_note: 拖动数轴上的点，感受立方与立方根在数轴上的关系。
examples:
  - question: "3 的立方是多少？"
    answer: "27"
    note: "3³ = 3 × 3 × 3 = 27。"
  - question: "125 的立方根是多少？"
    answer: "5"
    note: "125 = 5 × 5 × 5，所以 125 的立方根是 5。"
  - question: "−125 的立方根是多少？"
    answer: "−5"
    note: "(−5) × (−5) × (−5) = −125。"
  - question: "30 的立方根约等于多少（保留 3 位小数）？"
    answer: "3.107"
    note: "3.1072325059… 四舍五入到 3 位小数是 3.107。"
exercises:
  - kind: concept
    question: "27 的立方根是什么？"
    options:
      - "3"
      - "9"
      - "±3"
      - "81"
    answer: 0
    hint: 哪个数自己乘自己三次等于 27？
    note: "3 × 3 × 3 = 27，所以 27 的立方根是 3。"
  - kind: calc
    question: "4 的立方是多少？"
    options:
      - "64"
      - "12"
      - "16"
      - "256"
    answer: 0
    hint: "4³ = 4 × 4 × 4。"
    note: "4³ = 4 × 4 × 4 = 64。"
  - kind: transfer
    question: "一个负数的立方根是什么？"
    options:
      - 负数
      - 一定是正数
      - 不存在
      - 一定是 0
    answer: 0
    hint: 负号乘三次还是负号。
    note: "例如 (−5) × (−5) × (−5) = −125，所以 −125 的立方根是 −5。"
checks:
  - label: 3 的立方
    value: "3**3"
    expect: "27"
  - label: 4 的立方
    value: "4**3"
    expect: "64"
  - label: 5 的立方
    value: "5**3"
    expect: "125"
  - label: (−5) 的立方
    value: "(-5)**3"
    expect: "-125"
  - label: (−3) 的立方
    value: "(-3)**3"
    expect: "-27"
  - label: 3.5 的立方
    value: "3.5**3"
    expect: "42.875"
  - label: 3.2 的立方
    value: "3.2**3"
    expect: "32.768"
  - label: 3.1 的立方
    value: "3.1**3"
    expect: "29.791"
  - label: 10 的立方
    value: "10**3"
    expect: "1000"
  - label: 15 的立方
    value: "15**3"
    expect: "3375"
updated: "2026-12-16"
---

<p class="mc-orig-center">在探索立方根之前，我们先看看怎样把一个数立方……</p>

<h2>怎样把一个数立方</h2>

<div class="mc-orig-center">
<p><span class="mc-orig-large">把一个数<b>立方</b>：把它在乘法里用 <b>3 次</b>……</span></p>
</div>

<h3>例子：3 的立方是多少？</h3>

<table class="mc-orig-center" style="border-spacing: 4px;">
<tr class="mc-orig-large">
<td class="mc-orig-large">3 的立方</td>
<td class="mc-orig-large">=</td>
<td><img src="/images/numbers/cube-3.svg" alt="由 27 个小方块组成的 3×3×3 立方体" height="211" width="193"></td>
<td class="mc-orig-large">&nbsp;</td>
</tr>
<tr class="mc-orig-larger">
<td>&nbsp;</td>
<td>=</td>
<td style="text-align: center;">3 × 3 × 3</td>
<td>= 27</td>
</tr>
</table>

<p>注：我们把「3 的立方」写成 <span class="mc-orig-large">3<sup>3</sup></span><span class="mc-orig-large"><br>
</span>（那个小小的 <sup>3</sup> 说这个数在乘法里出现三次）</p>

<h2>从 0<sup>3</sup> 到 5<sup>3</sup> 的立方</h2>

<div class="mc-orig-two">
<div class="mc-orig-lt">0 的立方 =</div>
<div class="mc-orig-rt">0<sup>3</sup> = 0 × 0 × 0 = <b>0</b></div>
<div class="mc-orig-lt">1 的立方 =</div>
<div class="mc-orig-rt">1<sup>3</sup> = 1 × 1 × 1 = <b>1</b></div>
<div class="mc-orig-lt">2 的立方 =</div>
<div class="mc-orig-rt">2<sup>3</sup> = 2 × 2 × 2 = <b>8</b></div>
<div class="mc-orig-lt">3 的立方 =</div>
<div class="mc-orig-rt">3<sup>3</sup> = 3 × 3 × 3 = <b>27</b></div>
<div class="mc-orig-lt">4 的立方 =</div>
<div class="mc-orig-rt">4<sup>3</sup> = 4 × 4 × 4 = <b>64</b></div>
<div class="mc-orig-lt">5 的立方 =</div>
<div class="mc-orig-rt">5<sup>3</sup> = 5 × 5 × 5 = <b>125</b></div>
</div>

<h2>立方根</h2>

<p>一个<b>立方根</b>把这个过程倒过来：它找出乘几次能得到立方的值：</p>
<p class="mc-orig-center mc-orig-large">3 的立方是 27，所以 <b>27 的立方根是 3</b></p>

<table class="mc-orig-center" style="border-spacing: 4px;">
<tr>
<td style="font-size: 250%;">3</td>
<td><img src="/images/numbers/cube-cube-root.svg" alt="用箭头表示：立方从 3 到 27，立方根从 27 到 3" height="84" width="181"></td>
<td style="font-size: 250%;">27</td>
</tr>
</table>
<p class="mc-orig-large">一个数的立方根是……<br>
<span class="mc-orig-indent50px">……一个<b>立方</b>之后能得到原数的值。</span></p>
<p class="mc-orig-large"><b>27</b> 的立方根是……<br>
<span class="mc-orig-indent50px">……<b>3</b>，因为<b>3 立方</b>之后得到 <b>27</b>。</span></p>

<table style="border: 0; margin: auto;">
<tr>
<td><img src="/images/numbers/tree-root.svg" alt="树枝上标着 27、地下树根标着 3 的树" height="222" width="184"></td>
<td>&nbsp;</td>
<td>

<p>注：看到「根」时，就想</p>
<p><i>「我知道这棵树</i><i>，但它是哪条根长出来的？」</i></p>
<p>在这个例子里，树是「27」，立方根是「3」。</p></td>
</tr>
</table>
<p>这里有一些立方与立方根：</p>
<div class="mc-orig-simple-table">

<table class="mc-orig-center" style="border-spacing: 4px;">
<tr style="text-align: center;">
<td class="mc-orig-large mc-orig-center" colspan="3"><img src="/images/numbers/cube-cube-root.svg" alt="用箭头表示：立方从 3 到 27，立方根从 27 到 3" height="84" width="181"></td>
</tr>
<tr style="text-align: center;">
<td class="mc-orig-large"><div class="mc-orig-center">1</div></td>
<td class="mc-orig-large">&nbsp;</td>
<td class="mc-orig-large"><div class="mc-orig-center">1</div></td>
</tr>
<tr style="text-align: center;">
<td class="mc-orig-large"><div class="mc-orig-center">2</div></td>
<td class="mc-orig-large">&nbsp;</td>
<td class="mc-orig-large"><div class="mc-orig-center">8</div></td>
</tr>
<tr style="text-align: center;">
<td class="mc-orig-large"><div class="mc-orig-center">3</div></td>
<td class="mc-orig-large">&nbsp;</td>
<td class="mc-orig-large"><div class="mc-orig-center">27</div></td>
</tr>
<tr style="text-align: center;">
<td class="mc-orig-large"><div class="mc-orig-center">4</div></td>
<td class="mc-orig-large">&nbsp;</td>
<td class="mc-orig-large"><div class="mc-orig-center">64</div></td>
</tr>
<tr style="text-align: center;">
<td class="mc-orig-large"><div class="mc-orig-center">5</div></td>
<td class="mc-orig-large">&nbsp;</td>
<td class="mc-orig-large"><div class="mc-orig-center">125</div></td>
</tr>
<tr style="text-align: center;">
<td class="mc-orig-large"><div class="mc-orig-center">6</div></td>
<td class="mc-orig-large">&nbsp;</td>
<td class="mc-orig-large"><div class="mc-orig-center">216</div></td>
</tr>
<tr style="text-align: center;">
<td class="mc-orig-large"><div class="mc-orig-center">...</div></td>
<td class="mc-orig-large">&nbsp;</td>
<td class="mc-orig-large"><div class="mc-orig-center">...</div></td>
</tr>
</table>
</div><br>

<div class="mc-orig-example">
<h3>例子：125 的立方根是多少？</h3>

<p>嗯，我们刚好知道 <b>125 = 5 × 5 × 5</b>（把 5 在乘法里用三次就得到 125）……</p>
<p class="mc-orig-center"><b>……所以 125 的立方根是 5</b></p>
</div>

<h2>立方根符号</h2>

<table style="border: 0; margin: auto;">
<tr>
<td style="text-align: center;"><span><img src="/images/symbols/cube-root.svg" alt="立方根符号" style="transform: scale(2);" height="26" width="19"></span></td>
<td style="width: 20px;">&nbsp;</td>
<td style="width: 320px;">

<p>这是表示「立方根」的专用符号，它是表示平方根用的<i><b>「根号」</b></i>符号，外加一个小小的 3 表示<b>立方</b>根。</p></td>
</tr>
</table>
<p>我们可以这样用它：</p>
<p class="mc-orig-center"><img src="/images/numbers/cube-root-27.gif" alt="27 的立方根等于 3" height="42" width="103"><br>
我们读作「27 的立方根等于 3」</p>

<h2>负数的立方也可以</h2>

<p>看看这个：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">把 +5 立方得到 +125：</div>
<div class="mc-orig-rt">+5 × +5 × +5 = +125</div>
<div class="mc-orig-lt">把 −5 立方得到 −125：</div>
<div class="mc-orig-rt">−5 × −5 × −5 = −125</div>
</div>
<p class="mc-orig-center mc-orig-large">所以 −125 的<b>立方根</b>是 −5</p>

<h2>完全立方数</h2>

<p><b>完全立方数</b>是<a href="https://www.mathsisfun.com/whole-numbers.html" target="_blank" rel="noopener">整数</a>的立方：</p>
<div class="mc-orig-simple-table">

<table class="mc-orig-center">
<tr>
<td>&nbsp;</td>
<td style="text-align: right;"><b>完全<br>
立方数</b></td>
</tr>
<tr>
<td>0</td>
<td style="text-align: right;"><b>0</b></td>
</tr>
<tr>
<td>1</td>
<td style="text-align: right;"><b>1</b></td>
</tr>
<tr>
<td>2</td>
<td style="text-align: right;"><b>8</b></td>
</tr>
<tr>
<td>3</td>
<td style="text-align: right;"><b>27</b></td>
</tr>
<tr>
<td>4</td>
<td style="text-align: right;"><b>64</b></td>
</tr>
<tr>
<td>5</td>
<td style="text-align: right;"><b>125</b></td>
</tr>
<tr>
<td>6</td>
<td style="text-align: right;"><b>216</b></td>
</tr>
<tr>
<td>7</td>
<td style="text-align: right;"><b>343</b></td>
</tr>
<tr>
<td>8</td>
<td style="text-align: right;"><b>512</b></td>
</tr>
<tr>
<td>9</td>
<td style="text-align: right;"><b>729</b></td>
</tr>
<tr>
<td>10</td>
<td style="text-align: right;"><b>1000</b></td>
</tr>
<tr>
<td>11</td>
<td style="text-align: right;"><b>1331</b></td>
</tr>
<tr>
<td>12</td>
<td style="text-align: right;"><b>1728</b></td>
</tr>
<tr>
<td>13</td>
<td style="text-align: right;"><b>2197</b></td>
</tr>
<tr>
<td>14</td>
<td style="text-align: right;"><b>2744</b></td>
</tr>
<tr>
<td>15</td>
<td style="text-align: right;"><b>3375</b></td>
</tr>
<tr>
<td><br>
</td>
<td>以此类推……</td>
</tr>
</table>

</div>

<p>算完全立方数的立方根很容易，但算其他数的立方根<b>非常难</b>。</p>

<div class="mc-orig-example">
<h3>例子：30 的立方根是多少？</h3>

<p>嗯，3 × 3 × 3 = 27，4 × 4 × 4 = 64，所以我们可以猜答案在 3 和 4 之间。</p>
<ul>
<li>试试 3.5：<i>3.5 × 3.5 × 3.5 = 42.875</i></li>
<li>试试 3.2：<i>3.2 × 3.2 × 3.2 = 32.768</i></li>
<li>试试 3.1：<i>3.1 × 3.1 × 3.1 = 29.791</i></li>
</ul>
<p>我们越来越近了，但非常慢……到这一步，我拿出计算器，它显示：</p>
<div class="mc-orig-center">
<p><i>3.1072325059538588668776624275224</i>...</p>
</div>

<p>……但数字会一直延伸下去，没有任何规律。所以连计算器的答案都<b>只是一个<i>近似值</i>！</b></p>

<p class="mc-orig-center mc-orig-large">因为小数永远不会结束，我们通常会把答案<b><a href="https://www.mathsisfun.com/rounding-numbers.html" target="_blank" rel="noopener">四舍五入</a></b>：</p>

<p class="mc-orig-center mc-orig-large">30 的立方根 = <b>3.107</b>（四舍五入到 3 位小数）。</p>
<p><i><br>
（延伸阅读：这类数叫<a href="https://www.mathsisfun.com/surds.html" target="_blank" rel="noopener">根式</a>，它是一种特殊的<a href="https://www.mathsisfun.com/irrational-numbers.html" target="_blank" rel="noopener">无理数</a>）</i></p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=316&amp;site=1&amp;qs=316_2007_2008_5081_5084_3157_3158_5082_5083_5085" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2007&amp;site=1&amp;qs=316_2007_2008_5081_5084_3157_3158_5082_5083_5085" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2008&amp;site=1&amp;qs=316_2007_2008_5081_5084_3157_3158_5082_5083_5085" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5081&amp;site=1&amp;qs=316_2007_2008_5081_5084_3157_3158_5082_5083_5085" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5084&amp;site=1&amp;qs=316_2007_2008_5081_5084_3157_3158_5082_5083_5085" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3157&amp;site=1&amp;qs=316_2007_2008_5081_5084_3157_3158_5082_5083_5085" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3158&amp;site=1&amp;qs=316_2007_2008_5081_5084_3157_3158_5082_5083_5085" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5082&amp;site=1&amp;qs=316_2007_2008_5081_5084_3157_3158_5082_5083_5085" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5083&amp;site=1&amp;qs=316_2007_2008_5081_5084_3157_3158_5082_5083_5085" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5085&amp;site=1&amp;qs=316_2007_2008_5081_5084_3157_3158_5082_5083_5085" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/square-root.html" target="_blank" rel="noopener">平方与平方根</a></li>
<li><a href="https://www.mathsisfun.com/surds.html" target="_blank" rel="noopener">根式</a></li>
<li><a href="https://www.mathsisfun.com/scientific-calculator.html" target="_blank" rel="noopener">科学计算器</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 4 项先打开数学乐原文；其中「平方与平方根」本站已有对应主题页，可从课程目录进入。</p>
</div>
