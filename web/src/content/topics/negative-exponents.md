---
id: negative-exponents
title: 负指数
faithful: true
seo_title: "负指数怎么算？8⁻² 的含义、除法与倒数图文讲解"
section: algebra
chapter: exponents-roots
category: 代数
level: 初中
summary: "负指数表示除以这个数：8⁻¹ = 1 ÷ 8 = 1/8 = 0.125。"
interaction: algebra-expr
interaction_note: "拖动代数式里的滑块，感受正指数与负指数的变化规律。"
examples:
  - question: "5³ 等于多少？"
    answer: "125"
    note: "5³ = 5 × 5 × 5 = 125。"
  - question: "8⁻¹ 等于多少？"
    answer: "0.125"
    note: "8⁻¹ = 1 ÷ 8 = 1/8 = 0.125。"
  - question: "5⁻³ 等于多少？"
    answer: "0.008"
    note: "5⁻³ = 1 ÷ 5 ÷ 5 ÷ 5 = 1/125 = 0.008。"
  - question: "8⁻² 等于多少？"
    answer: "0.015625"
    note: "8⁻² = 1 ÷ 8 ÷ 8 = 1/8² = 1/64 = 0.015625。"
exercises:
  - kind: concept
    question: "负指数表示什么？"
    options:
      - 除以这个数
      - 结果变成负数
      - 乘以这个数的相反数
    answer: 0
    hint: 乘法的反面是除法。
    note: "负指数表示除以这个数，并不会让结果变负。"
  - kind: calc
    question: "5⁻³ 等于多少？"
    options:
      - "0.008"
      - "−125"
      - "0.125"
      - "−0.008"
    answer: 0
    hint: "5⁻³ = 1/5³。"
    note: "5⁻³ = 1 ÷ 5 ÷ 5 ÷ 5 = 1/125 = 0.008。"
  - kind: transfer
    question: "4⁻² 等于多少？"
    options:
      - "1/16 = 0.0625"
      - "−8"
      - "1/4"
      - "−16"
    answer: 0
    hint: "先算正指数 4² = 16，再取倒数。"
    note: "4⁻² = 1/4² = 1/16 = 0.0625。"
checks:
  - label: 5 的 3 次方
    value: "5**3"
    expect: "125"
  - label: 8 的负 1 次方
    value: "8**(-1)"
    expect: "0.125"
  - label: 5 的负 3 次方
    value: "5**(-3)"
    expect: "0.008"
  - label: 8 的负 2 次方
    value: "8**(-2)"
    expect: "0.015625"
  - label: 4 的负 2 次方
    value: "4**(-2)"
    expect: "0.0625"
  - label: 10 的负 3 次方
    value: "10**(-3)"
    expect: "0.001"
  - label: 5 的负 1 次方
    value: "5**(-1)"
    expect: "0.2"
  - label: 5 的负 2 次方
    value: "5**(-2)"
    expect: "0.04"
  - label: 5 的 0 次方
    value: "5**0"
    expect: "1"
updated: "2026-12-16"
---

<p class="mc-orig-center"><a href="https://www.mathsisfun.com/exponent.html" target="_blank" rel="noopener">指数</a>也叫<b>幂</b>（Powers）或<b>指标</b>（Indices）</p>
<p>我们先看看「指数」是什么：</p>
<div class="mc-orig-float-lt"><img src="/images/algebra/exponent-8-2.svg" alt="数字 8 带上指数 2，等于 8 乘以 8" height="132" width="143"></div>

<p>一个数的<b>指数</b>说在乘法里要<b>用这个数几次</b>。</p>
<p class="mc-orig-larger">在这个例子里：<b>8<sup>2</sup> = 8 × 8 = 64</b></p>
<p>用话来说：8<sup>2</sup> 可以叫「8 的二次方」「8 的 2 次方」<br>
或者干脆叫「8 的平方」</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<h3 class="mc-orig-larger">例子：<b>5<sup>3</sup> = 5 × 5 × 5 = 125</b></h3>

<p class="mc-orig-large">用话来说：5<sup>3</sup> 可以叫「5 的三次方」「5 的 3 次方」，或者干脆叫「5 的立方」</p>
</div>

<p class="mc-orig-larger"><b>一般来说</b>：</p>

<table style="border: 0; margin:auto;">
<tr>
<td style="text-align:right;"><span class="mc-orig-large">a<sup>n</sup></span> 告诉你把 <b>a</b> 在乘法里用 <b>n</b> 次：</td>
<td style="text-align:right;">&nbsp;</td>
<td><img src="/images/algebra/exponent-definition.svg" alt="a 的 n 次方等于把 a 相乘 n 次的代数定义" height="81" width="261"></td>
</tr>
</table>
<p>不过那些都是<b>正指数</b>，像这样的呢：</p>
<p class="mc-orig-center"><span class="mc-orig-huge">8<sup>-2</sup></span></p>
<p class="mc-orig-center mc-orig-larger">那个指数是<b>负的</b>……它是什么意思？</p>

<h2>负指数</h2>

<p>负的？乘法的反面可能是什么呢？<b>除法！</b></p>
<div class="mc-orig-def">
<p class="mc-orig-center mc-orig-larger">除法是乘法的<a href="https://www.mathsisfun.com/numbers/inverse.html" target="_blank" rel="noopener">逆运算</a>（相反运算）。</p>
</div>

<p>负指数表示要<b>除以</b>这个数多少次。</p>

<div class="mc-orig-example">
<h3>例子：<b>8<sup>-1</sup> = 1 ÷ 8 = 1/8 = 0.125</b></h3>

</div>

<p>或者连除很多次：</p>

<div class="mc-orig-example">
<h3>例子：<b>5<sup>-3</sup> = 1 ÷ 5 ÷ 5 ÷ 5 = 0.008</b></h3>

</div>
<p>不过那可以用更简单的方法来做：</p>

<div class="mc-orig-example">
<p class="mc-orig-large"><b>5<sup>-3</sup></b> 也可以这样算：</p>
<p class="mc-orig-center"><span class="mc-orig-larger"><b>1 ÷ (5 × 5 × 5) = 1/5<sup>3</sup> = 1/125 = 0.008</b> </span></p>
</div>

<p class="mc-orig-float-rt"><img src="/images/algebra/negative-exponent.svg" alt="公式：a 的负 n 次方等于 1 除以 a 的 n 次方" height="68" width="130"></p>
<p>最后一个例子给出了处理负指数更简单的方法：</p>
<ul>
<li>先算正指数（<span class="mc-orig-large">a<sup>n</sup></span>）</li>
<li>再取<a href="https://www.mathsisfun.com/reciprocal.html" target="_blank" rel="noopener">倒数</a>（即 <span class="mc-orig-large">1/a<sup>n</sup></span>）</li>
</ul>
<div class="mc-orig-gap"></div>
<div class="mc-orig-headsup">

<h3>负指数<b>不会</b>让结果变成负数。</h3>

<p>它只是表示我们要除！所以 5<sup>-3</sup> 是 <span class="mc-orig-f"><u>1</u><em>125</em></span>，而不是 −125。</p>

<p>另外 <b>a=0 时也不行</b>，所以 <b>0<sup>-3</sup> 是没有定义的</b>（我们不能除以零）</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-def">
<p class="mc-orig-center mc-orig-larger">要改变<b>指数</b>的<b>符号</b>，就用<a href="https://www.mathsisfun.com/reciprocal.html" target="_blank" rel="noopener">倒数</a>（即 <span class="mc-orig-large">1/a<sup>n</sup></span>）</p>
</div>

<div class="mc-orig-gap"></div>
<p>那么，<b>8<sup>-2</sup></b> 呢？</p>

<div class="mc-orig-example">
<h3>例子：<b>8<sup>-2</sup> = 1 ÷ 8 ÷ 8 = 1/8<sup>2</sup> = 1/64 = 0.015625</b></h3>

</div>

<div class="mc-orig-gap"></div>
<p>更多例子：</p>
<div class="mc-orig-beach">

<table class="mc-orig-center">
<tr>
<th scope="col">负指数</th>
<th scope="col">&nbsp;</th>
<th scope="col">正指数的<br>倒数</th>
<th scope="col">&nbsp;</th>
<th scope="col">答案</th>
</tr>
<tr style="text-align:center;">
<td>4<sup>-2</sup></td>
<td> =</td>
<td><span class="mc-orig-f"><u>1</u><em>4<sup>2</sup></em></span></td>
<td> =</td>
<td><span class="mc-orig-f"><u>1</u><em>16</em></span> = 0.0625</td>
</tr>
<tr style="text-align:center;">
<td>10<sup>-3</sup></td>
<td> =</td>
<td><span class="mc-orig-f"><u>1</u><em>10<sup>3</sup></em></span></td>
<td> =</td>
<td><span class="mc-orig-f"><u>1</u><em>1,000</em></span> = 0.001</td>
</tr>
</table>
</div>

<h2>一切都很合理</h2>

<p>我最喜欢的方法是从「1」开始，然后按指数说的次数去乘或除，这样就能得到正确答案，例如：</p>
<div class="mc-orig-simple-table">

<table style="border-collapse: separate; border-spacing: 2px; margin:auto;">
<tr style="text-align:center;">
<th scope="col" colspan="4">例子：5 的幂</th>
</tr>
<tr>
<td class="mc-orig-center">&nbsp;</td>
<td class="mc-orig-center">……依此类推……</td>
<td class="mc-orig-center">&nbsp;</td>
<td rowspan="7"><img src="/images/algebra/larger-smaller-5.svg" alt="从 5 的平方到 5 的负 2 次方的 5 的幂纵向列表" height="199" width="69"></td>
</tr>
<tr>
<td><b>5<sup>2</sup></b></td>
<td><b>1 × 5 × 5</b></td>
<td>25</td>
</tr>
<tr>
<td><b>5<sup>1</sup></b></td>
<td><b>1 × 5</b></td>
<td>5</td>
</tr>
<tr>
<td><b>5<sup>0</sup></b></td>
<td><b>1</b></td>
<td>1</td>
</tr>
<tr>
<td><b>5<sup>-1</sup></b></td>
<td><b>1 ÷ 5</b></td>
<td>0.2</td>
</tr>
<tr>
<td><b>5<sup>-2</sup></b></td>
<td><b>1 ÷ 5 ÷ 5</b></td>
<td>0.04</td>
</tr>
<tr>
<td style="text-align:center;">&nbsp;</td>
<td style="text-align:center;">……依此类推……</td>
<td style="text-align:center;">&nbsp;</td>
</tr>
</table>
</div>

<p>如果你看看那张表，就会发现正指数、零指数或负指数其实是同一个（相当简单的）模式的一部分。</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=751&amp;site=1&amp;qs=751_2024_2025_2026_752_2027_3147_3148_3149_3150" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2024&amp;site=1&amp;qs=751_2024_2025_2026_752_2027_3147_3148_3149_3150" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2025&amp;site=1&amp;qs=751_2024_2025_2026_752_2027_3147_3148_3149_3150" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2026&amp;site=1&amp;qs=751_2024_2025_2026_752_2027_3147_3148_3149_3150" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=752&amp;site=1&amp;qs=751_2024_2025_2026_752_2027_3147_3148_3149_3150" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2027&amp;site=1&amp;qs=751_2024_2025_2026_752_2027_3147_3148_3149_3150" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3147&amp;site=1&amp;qs=751_2024_2025_2026_752_2027_3147_3148_3149_3150" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3148&amp;site=1&amp;qs=751_2024_2025_2026_752_2027_3147_3148_3149_3150" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3149&amp;site=1&amp;qs=751_2024_2025_2026_752_2027_3147_3148_3149_3150" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3150&amp;site=1&amp;qs=751_2024_2025_2026_752_2027_3147_3148_3149_3150" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/exponent-laws.html" target="_blank" rel="noopener">指数定律</a></li>
<li><a href="https://www.mathsisfun.com/algebra/exponent-fractional.html" target="_blank" rel="noopener">分数指数</a></li>
<li><a href="https://www.mathsisfun.com/index-notation-powers.html" target="_blank" rel="noopener">10 的幂</a></li>
<li><a href="https://www.mathsisfun.com/decimals.html" target="_blank" rel="noopener">小数</a></li>
<li><a href="https://www.mathsisfun.com/metric-numbers.html" target="_blank" rel="noopener">公制数</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 5 项先打开数学乐原文；其中「小数」本站已有对应主题页，可从课程目录进入。</p>
</div>
