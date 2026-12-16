---
id: simplifying-fractions
title: 约分与最简分数
faithful: true
seo_title: "约分怎么约？最大公因数与最简分数图文讲解 + 在线练习"
section: numbers
chapter: fractions
category: 数
level: 小学
summary: 分子分母同时除以它们的最大公因数，分数变小了写法，大小不变；除到只有公因数 1，就是最简分数。
interaction: fractions-simplify
interaction_note: 拖动色块改分子，下面会实时给出这个分数的约分结果。
examples:
  - question: 8/12 约成最简分数是多少？
    answer: 2/3
    note: 8 和 12 的最大公因数是 4，同时除以 4 得 2/3。
  - question: 15/20 约成最简分数是多少？
    answer: 3/4
    note: 最大公因数是 5，15 ÷ 5 = 3，20 ÷ 5 = 4。
  - question: 18/24 约成最简分数是多少？
    answer: 3/4
    note: 最大公因数是 6；也可以先除 2 得 9/12，再除 3 得 3/4。
  - question: 7/9 还能约分吗？
    answer: 不能
    note: 7 和 9 只有公因数 1，已经是最简分数。
exercises:
  - kind: concept
    question: 什么是最简分数？
    options:
      - 分子分母只有公因数 1 的分数
      - 分子比分母小的分数
      - 分母是偶数的分数
    answer: 0
    hint: 看还能不能同时除以同一个数。
    note: 最简与大小无关：5/4 也是最简分数，只是它是假分数。
  - kind: calc
    question: 12/18 约成最简分数是多少？
    options:
      - 2/3
      - 6/9
      - 3/4
      - 4/6
    answer: 0
    hint: 12 和 18 的最大公因数是 6。
    note: 6/9 与 4/6 都还能再约，只有 2/3 已经到底。
  - kind: transfer
    question: 一份作业 24 题，小明做了 18 题。他完成了多少（最简分数）？
    options:
      - 3/4
      - 18/24
      - 2/3
      - 4/5
    answer: 0
    hint: 先写 18/24，再找最大公因数 6。
    note: 18/24 = 3/4。约分不是改结果，只是换一种更清楚的写法。
checks:
  - label: 8/12 约分
    value: "8/12"
    expect: "2/3"
  - label: 15/20 约分
    value: "15/20"
    expect: "3/4"
  - label: 18/24 约分
    value: "18/24"
    expect: "3/4"
  - label: 12/18 约分
    value: "12/18"
    expect: "2/3"
updated: "2026-12-16"
order: 12
---

<div class="mc-orig-video">
<iframe src="https://www.youtube.com/embed/aNQXhknSwrI" title="约分" loading="lazy" allowfullscreen></iframe>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-float-rt"><img src="/numbers/images/cancel.svg" alt="把 2/10 约成 1/5" height="107" width="87"></div>
<p><i>要化简一个分数，就把上边和下边同时除以能<b>正好整除</b>这两个数的<b>最大的数</b>。</i></p>

<h2>化简分数</h2>

<p>化简（或者叫<i>约简</i>）分数，意思是让这个分数变得尽可能简单。</p>
<p>明明是一半（<span class="mc-orig-f"><u>1</u><em>2</em></span>），为什么偏要说八分之四（<span class="mc-orig-f"><u>4</u><em>8</em></span>）呢？</p>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-f"><u>4</u><em>8</em></span></td>
<td>=</td>
<td><span class="mc-orig-f"><u>2</u><em>4</em></span></td>
<td>=</td>
<td><span class="mc-orig-f"><u>1</u><em>2</em></span></td>
</tr>
<tr>
<td>（八分之四）</td>
<td>&nbsp;</td>
<td>（四分之二）</td>
<td>&nbsp;</td>
<td>（二分之一）</td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-4-8.svg" alt="披萨 4/8" height="90" width="90"></td>
<td class="mc-orig-large">=</td>
<td><img src="/images/fractions/pizza-2-4.svg" alt="披萨 2/4" height="90" width="90"></td>
<td class="mc-orig-large">=</td>
<td><img src="/images/fractions/pizza-1-2.svg" alt="披萨 1/2" height="90" width="90"></td>
</tr>
</table>
<div class="mc-orig-gap"></div>

<h2>怎么化简分数？</h2>

<p>化简分数有两种方法：</p>

<h2>方法 1</h2>

<p>试着用 2、3、5、7……依次<b>正好整除</b>（只取整数答案）分数的上边和下边。一直做到不能再做为止。</p>

<div class="mc-orig-example">
<h3>例子：化简分数 <span class="mc-orig-f"><u>24</u><em>108</em></span>：</h3>

<table class="mc-orig-table-plain">
<tr>
<td>&nbsp;</td>
<td>÷ 2</td>
<td>&nbsp;</td>
<td>÷ 2</td>
<td>&nbsp;</td>
<td>÷ 3</td>
<td>&nbsp;</td>
</tr>
<tr>
<td colspan="7"><img src="/images/style/arrow-rt-over.svg" alt="右上方箭头" height="30" width="79"> &nbsp; <img src="/images/style/arrow-rt-over.svg" alt="右上方箭头" height="30" width="79"> &nbsp; <img src="/images/style/arrow-rt-over.svg" alt="右上方箭头" height="30" width="79"></td>
</tr>
<tr>
<td colspan="7"><span class="mc-orig-f"><u>24</u><em>108</em></span> &nbsp; = &nbsp; <span class="mc-orig-f"><u>12</u><em>54</em></span> &nbsp; = &nbsp; <span class="mc-orig-f"><u>6</u><em>27</em></span> &nbsp; = &nbsp; <span class="mc-orig-f"><u>2</u><em>9</em></span></td>
</tr>
<tr>
<td colspan="7"><img src="/images/style/arrow-rt-under.svg" alt="右下方箭头" height="30" width="79"> &nbsp; <img src="/images/style/arrow-rt-under.svg" alt="右下方箭头" height="30" width="79"> &nbsp; <img src="/images/style/arrow-rt-under.svg" alt="右下方箭头" height="30" width="79"></td>
</tr>
<tr>
<td>&nbsp;</td>
<td>÷ 2</td>
<td>&nbsp;</td>
<td>÷ 2</td>
<td>&nbsp;</td>
<td>÷ 3</td>
<td>&nbsp;</td>
</tr>
</table>

<p>已经到最简了。这个分数化简为 <span class="mc-orig-f"><u>2</u><em>9</em></span></p>
</div>

<div class="mc-orig-example">
<h3>例子：化简分数 <span class="mc-orig-f"><u>10</u><em>35</em></span>：</h3>

<p>除以 <b>2</b> 不行，因为 <b>35 不能被 2 正好整除</b>（35/2 = 17½）</p>
<p>同样，也不能正好除以 <b>3</b>（10/3 = 3<span class="mc-orig-f"><u>1</u><em>3</em></span>，而 35/3 = 11<span class="mc-orig-f"><u>2</u><em>3</em></span>）</p>
<p>不用检查 <b>4</b>（我们已经检查过 2 了，而 4 就是 2×2）。</p>
<p>但 <b>5</b> 可以！</p>

<table class="mc-orig-table-plain">
<tr>
<td>&nbsp;</td>
<td>÷ 5</td>
<td>&nbsp;</td>
</tr>
<tr>
<td colspan="3"><img src="/images/style/arrow-rt-over.svg" alt="右上方箭头" height="30" width="79">&nbsp;</td>
</tr>
<tr>
<td colspan="3"><span class="mc-orig-f"><u>10</u><em>35</em></span> &nbsp; = &nbsp; <span class="mc-orig-f"><u>2</u><em>7</em></span></td>
</tr>
<tr>
<td colspan="3"><img src="/images/style/arrow-rt-under.svg" alt="右下方箭头" height="30" width="79"></td>
</tr>
<tr>
<td>&nbsp;</td>
<td>÷ 5</td>
<td>&nbsp;</td>
</tr>
</table>

<p>已经到最简了。这个分数化简为 <span class="mc-orig-f"><u>2</u><em>7</em></span></p>
</div>

<p>注意，检查过 2 之后，我们就不需要再检查 4（4 是 2×2）？</p>
<p>检查过 2 和 3 之后，也不需要再检查 6（6 是 2×3）。</p>
<p>事实上，从小到大检查时，我们只需要用<a href="https://www.mathsisfun.com/prime_numbers.html" target="_blank" rel="noopener">质数</a>（我们的秘密武器）：</p>
<p class="mc-orig-center mc-orig-larger">2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, ...</p>

<h2>方法 2</h2>

<p>把分数的上边和下边同时除以<a href="https://www.mathsisfun.com/greatest-common-factor.html" target="_blank" rel="noopener">最大公因数</a>（你得先把它算出来！）。</p>

<div class="mc-orig-example">
<h3>例子：化简分数 <span class="mc-orig-f"><u>8</u><em>12</em></span>：</h3>

<p>能正好整除 8 和 12 的最大的数是 4，所以<i>最大公因数是 4</i>。</p>
<p>上边和下边同时除以 4：</p>

<table class="mc-orig-table-plain">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-larger">÷ 4</td>
<td>&nbsp;</td>
</tr>
<tr>
<td colspan="3" class="mc-orig-larger"><img src="/images/style/arrow-rt-over.svg" alt="右上方箭头" height="30" width="79">&nbsp;</td>
</tr>
<tr>
<td colspan="3"><span class="mc-orig-f"><u>8</u><em>12</em></span> &nbsp; = &nbsp; <span class="mc-orig-f"><u>2</u><em>3</em></span></td>
</tr>
<tr>
<td colspan="3"><img src="/images/style/arrow-rt-under.svg" alt="右下方箭头" height="30" width="79">&nbsp;</td>
</tr>
<tr>
<td>&nbsp;</td>
<td>÷ 4</td>
<td>&nbsp;</td>
</tr>
</table>

<p>已经到最简了。这个分数化简为 <span class="mc-orig-f"><u>2</u><em>3</em></span></p>
</div>

<h2>自动化简分数</h2>

<p>好，还有<i>第三种</i>方法，用这个工具：</p>

<div class="mc-mif-widget" data-mif-widget="fraction-simplify"></div>
<div class="mc-orig-gap"></div>
<p class="mc-orig-float-lt"><a href="https://www.mathsisfun.com/numbers/fraction-number-line.html" target="_blank" rel="noopener"><img src="/numbers/images/fraction-number-line-thumb.gif" alt="分数数轴" height="94" width="189"></a></p>

<h2>数轴上的分数</h2>

<p>另外……看看<a href="https://www.mathsisfun.com/numbers/fraction-number-line.html" target="_blank" rel="noopener">数轴上的分数</a>动画，你可以在那里看到很多常见分数和它们更简单的写法。</p>
<p>我们还有一份<a href="https://www.mathsisfun.com/numbers/fraction-decimal-chart.html" target="_blank" rel="noopener">分数图表</a>，里面把最简分数高亮显示。</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=918&amp;site=1&amp;qs=918_919_1380_1381_3543_3544_1379_3545_3546_3547" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=919&amp;site=1&amp;qs=918_919_1380_1381_3543_3544_1379_3545_3546_3547" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1380&amp;site=1&amp;qs=918_919_1380_1381_3543_3544_1379_3545_3546_3547" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1381&amp;site=1&amp;qs=918_919_1380_1381_3543_3544_1379_3545_3546_3547" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3543&amp;site=1&amp;qs=918_919_1380_1381_3543_3544_1379_3545_3546_3547" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3544&amp;site=1&amp;qs=918_919_1380_1381_3543_3544_1379_3545_3546_3547" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1379&amp;site=1&amp;qs=918_919_1380_1381_3543_3544_1379_3545_3546_3547" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3545&amp;site=1&amp;qs=918_919_1380_1381_3543_3544_1379_3545_3546_3547" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3546&amp;site=1&amp;qs=918_919_1380_1381_3543_3544_1379_3545_3546_3547" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3547&amp;site=1&amp;qs=918_919_1380_1381_3543_3544_1379_3545_3546_3547" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/fractions.html" target="_blank" rel="noopener">分数入门</a></li>
<li><a href="https://www.mathsisfun.com/numbers/fraction-number-line.html" target="_blank" rel="noopener">分数数轴</a></li>
<li><a href="https://www.mathsisfun.com/greatest-common-factor.html" target="_blank" rel="noopener">最大公因数</a></li>
<li><a href="https://www.mathsisfun.com/greatest-common-factor-tool.html" target="_blank" rel="noopener">最大公因数工具</a></li>
<li><a href="https://www.mathsisfun.com/equivalent_fractions.html" target="_blank" rel="noopener">等值分数</a></li>
<li><a href="https://www.mathsisfun.com/fractions_addition.html" target="_blank" rel="noopener">分数相加</a></li>
<li><a href="https://www.mathsisfun.com/fractions_subtraction.html" target="_blank" rel="noopener">分数相减</a></li>
<li><a href="https://www.mathsisfun.com/fractions-menu.html" target="_blank" rel="noopener">分数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 8 项先打开数学乐原文；其中「分数入门」「等值分数」「分数相加」本站已有对应主题页，可从课程目录进入。</p>
</div>
