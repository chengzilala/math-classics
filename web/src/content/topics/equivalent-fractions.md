---
id: equivalent-fractions
title: 等值分数
faithful: true
seo_title: "等值分数是什么？分子分母同乘图文讲解 + 在线练习"
section: numbers
chapter: fractions
category: 数
level: 小学
summary: 分子分母同乘或同除同一个不为 0 的数，分数的大小不变：1/2 = 2/4 = 3/6。
interaction: equivalent-fractions
interaction_note: 拖动两条分数条上的色块，让它们表示同一个数；读数是绿色时，两条就相等了。
examples:
  - question: 2/3 的分母变成 9，分子应该是几？
    answer: 6
    note: 分母乘了 3，分子也要乘 3：2/3 = 6/9。
  - question: 10/15 和 2/3 相等吗？
    answer: 相等
    note: 10 和 15 同时除以 5，正好是 2/3。
  - question: 3/4 = 9/？，问号是多少？
    answer: 12
    note: 分子乘了 3，分母也要乘 3：3/4 = 9/12。
  - question: 1/2 和 2/3 相等吗？
    answer: 不相等
    note: 1×3 = 3，2×2 = 4，交叉相乘不相等；一个是 0.5，一个是 0.667。
exercises:
  - kind: concept
    question: 下面哪种操作不会改变分数的大小？
    options:
      - 分子分母同时乘 3
      - 分子加 3、分母加 3
      - 只把分子乘 3
    answer: 0
    hint: 想成「把每一块再切细」，切得越细份数越多，但总量没变。
    note: 只有同时乘或同时除才不变；只动一边，分数就变了。
  - kind: calc
    question: 2/5 的分子分母都乘 4，得到多少？
    options:
      - 8/20
      - 6/9
      - 8/9
      - 2/20
    answer: 0
    hint: 2 × 4 = 8，5 × 4 = 20，两个都要乘。
    note: 8/20 再约分回来还是 2/5，说明没变。
  - kind: transfer
    question: 一张纸涂了 3/4，另一张涂了 6/8，哪张涂得多？
    options:
      - 一样多
      - 3/4 那张多
      - 6/8 那张多
    answer: 0
    hint: 6/8 的分子分母同时除以 2。
    note: 6/8 = 3/4，两个分数说的是同一块面积。
checks:
  - label: 1/2 与 2/4 相等
    value: "1/2 - 2/4"
    expect: "0"
  - label: 2/3 与 6/9 相等
    value: "2/3 - 6/9"
    expect: "0"
  - label: 3/4 与 9/12 相等
    value: "3/4 - 9/12"
    expect: "0"
  - label: 10/15 与 2/3 相等
    value: "10/15 - 2/3"
    expect: "0"
  - label: 1/2 与 2/3 不相等
    value: "1/2 - 2/3"
    expect: "-1/6"
updated: "2026-12-16"
order: 11
---

<div class="mc-orig-video">
<iframe src="https://www.youtube.com/embed/RbKFgYm6bE0" title="等值分数" loading="lazy" allowfullscreen></iframe>
</div>

<p class="mc-orig-center">等值分数有<b>相同的值</b>，尽管它们看起来可能不一样。</p>
<p>下面这些分数其实是同一个数：</p>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-larger"><sup>1</sup>/<sub>2</sub></span></td>
<td>&nbsp;</td>
<td><span class="mc-orig-larger"><sup>2</sup>/<sub>4</sub></span></td>
<td>&nbsp;</td>
<td><span class="mc-orig-larger"><sup>4</sup>/<sub>8</sub></span></td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-1-2.svg" alt="圆被分成 2 个等份，其中 1 份涂色" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp; = &nbsp;</td>
<td><img src="/images/fractions/pizza-2-4.svg" alt="圆被分成 4 个等份，其中 2 份涂色" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp; = &nbsp;</td>
<td><img src="/images/fractions/pizza-4-8.svg" alt="披萨 4/8" height="90" width="90"></td>
</tr>
</table>

<p><b>为什么它们相同？</b>因为当我们把<b>上边和下边</b>同时乘或除以同一个数时，分数的值保持不变，像这样：</p>

<table class="mc-orig-table-plain">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-larger"><b>× 2</b></td>
<td>&nbsp;</td>
<td class="mc-orig-larger"><b>× 2</b></td>
<td>&nbsp;</td>
</tr>
<tr>
<td colspan="5"><div class="mc-orig-center mc-orig-larger"><img src="/images/style/arrow-rt-over.svg" alt="箭头表示对分子的操作" height="30" width="79"> &nbsp; <img src="/images/style/arrow-rt-over.svg" alt="箭头表示对分子的操作" height="30" width="79"></div></td>
</tr>
<tr>
<td colspan="5"><div class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>2</em></span> &nbsp; = &nbsp; <span class="mc-orig-f"><u>2</u><em>4</em></span> &nbsp; = &nbsp; <span class="mc-orig-f"><u>4</u><em>8</em></span></div></td>
</tr>
<tr>
<td colspan="5"><div class="mc-orig-center mc-orig-larger"><img src="/images/style/arrow-rt-under.svg" alt="右下方箭头" height="30" width="79"> &nbsp; <img src="/images/style/arrow-rt-under.svg" alt="右下方箭头" height="30" width="79"></div></td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-larger"><b>× 2</b></td>
<td>&nbsp;</td>
<td class="mc-orig-larger"><b>× 2</b></td>
<td>&nbsp;</td>
</tr>
</table>

<p>要记住的规则是：</p>
<p class="mc-orig-center mc-orig-larger"><i>「变下边，用乘或除，<br>
同样的操作，也要用在上边」</i></p>
<p>注意：这条规则说的是乘或除，<b>不是</b>加或减。</p>
<p>看看<a href="https://www.mathsisfun.com/numbers/fraction-decimal-chart.html" target="_blank" rel="noopener">分数图表</a>，里面有很多等值分数的例子。</p>
<p class="mc-orig-center">再看看<a href="https://www.mathsisfun.com/numbers/fraction-number-line.html" target="_blank" rel="noopener">数轴上的分数</a>……<br>
<a href="https://www.mathsisfun.com/numbers/fraction-number-line.html" target="_blank" rel="noopener"><img src="/numbers/images/fraction-number-line-thumb.gif" alt="分数数轴" height="94" width="189"></a><br>
……它带一个滑块</p>

<div class="mc-orig-example">
<div class="mc-orig-float-rt"><img src="/measure/images/measuring-cups2.jpg" alt="量杯" height="193" width="200"></div>

<h3>例子：烹饪量杯</h3>

<p>照着食谱做时，如果我们需要 <span class="mc-orig-f"><u>1</u><em>2</em></span> 杯糖，但手上只有 <span class="mc-orig-f"><u>1</u><em>4</em></span> 杯的量具，我们可以用它<b>两次</b>来量出同样的量。</p>
<p>这说明 <span class="mc-orig-f"><u>2</u><em>4</em></span> 和 <span class="mc-orig-f"><u>1</u><em>2</em></span> 等值。</p>
</div>

<div style="clear:both"></div>

<h2>除法</h2>

<p>这里还有一些等值分数，这次是用除法得到的：</p>

<table class="mc-orig-table-plain">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-larger">÷ 3</td>
<td>&nbsp;</td>
<td class="mc-orig-larger">÷ 6</td>
<td>&nbsp;</td>
</tr>
<tr>
<td colspan="5"><img src="/images/style/arrow-rt-over.svg" alt="箭头表示对分子的操作" height="30" width="79"> &nbsp; <img src="/images/style/arrow-rt-over.svg" alt="箭头表示对分子的操作" height="30" width="79"></td>
</tr>
<tr>
<td colspan="5"><div class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>18</u><em>36</em></span> &nbsp; = &nbsp; <span class="mc-orig-f"><u>6</u><em>12</em></span> &nbsp; = &nbsp; <span class="mc-orig-f"><u>1</u><em>2</em></span></div></td>
</tr>
<tr>
<td colspan="5"><img src="/images/style/arrow-rt-under.svg" alt="右下方箭头" height="30" width="79"> &nbsp; <img src="/images/style/arrow-rt-under.svg" alt="右下方箭头" height="30" width="79"></td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-larger">÷ 3</td>
<td>&nbsp;</td>
<td class="mc-orig-larger">÷ 6</td>
<td>&nbsp;</td>
</tr>
</table>

<p>要仔细选择用来除的数，让结果（上边和下边）都还是<a href="https://www.mathsisfun.com/whole-numbers.html" target="_blank" rel="noopener">整数</a>。</p>
<p>如果我们一直除到不能再除，那么就把这个分数<a href="https://www.mathsisfun.com/simplifying-fractions.html" target="_blank" rel="noopener">化简</a>了（变得尽可能简单）。</p>

<h2>词语</h2>

<div class="mc-orig-words"><b>上面</b>的数通常叫做<b>分子</b>，<br>
<b>下面</b>的数叫做<b>分母</b></div>

<h2>小结</h2>

<ul class="mc-orig-list-large">
<li>把<b>上边和下边</b>同时乘或除以同一个数，就能得到等值分数</li>
<li>要得到等值分数，只能乘或除，<b>永远不是加或减</b></li>
<li>只有当上边和下边都还是整数时，才做除法</li>
</ul>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=907&amp;site=1&amp;qs=907_908_1376_1377_909_910_1378_3540_3541_3542" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=908&amp;site=1&amp;qs=907_908_1376_1377_909_910_1378_3540_3541_3542" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1376&amp;site=1&amp;qs=907_908_1376_1377_909_910_1378_3540_3541_3542" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1377&amp;site=1&amp;qs=907_908_1376_1377_909_910_1378_3540_3541_3542" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=909&amp;site=1&amp;qs=907_908_1376_1377_909_910_1378_3540_3541_3542" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=910&amp;site=1&amp;qs=907_908_1376_1377_909_910_1378_3540_3541_3542" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1378&amp;site=1&amp;qs=907_908_1376_1377_909_910_1378_3540_3541_3542" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3540&amp;site=1&amp;qs=907_908_1376_1377_909_910_1378_3540_3541_3542" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3541&amp;site=1&amp;qs=907_908_1376_1377_909_910_1378_3540_3541_3542" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3542&amp;site=1&amp;qs=907_908_1376_1377_909_910_1378_3540_3541_3542" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/fractions.html" target="_blank" rel="noopener">分数入门</a></li>
<li><a href="https://www.mathsisfun.com/numbers/fraction-number-line.html" target="_blank" rel="noopener">分数数轴</a></li>
<li><a href="https://www.mathsisfun.com/numbers/fraction-decimal-chart.html" target="_blank" rel="noopener">分数/小数图表</a></li>
<li><a href="https://www.mathsisfun.com/simplifying-fractions.html" target="_blank" rel="noopener">约分与最简分数</a></li>
<li><a href="https://www.mathsisfun.com/fractions_addition.html" target="_blank" rel="noopener">分数相加</a></li>
<li><a href="https://www.mathsisfun.com/fractions_subtraction.html" target="_blank" rel="noopener">分数相减</a></li>
<li><a href="https://www.mathsisfun.com/fractions-menu.html" target="_blank" rel="noopener">分数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 7 项先打开数学乐原文；其中「分数入门」「约分与最简分数」「分数相加」本站已有对应主题页，可从课程目录进入。</p>
</div>
