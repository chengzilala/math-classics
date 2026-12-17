---
id: rectangle-area
title: 长方形面积
faithful: true
seo_title: "长方形的面积与周长怎么算？公式图文讲解"
section: geometry
chapter: perimeter-area
category: 几何
level: 小学
summary: "长方形面积 = a × b，周长 = 2(a+b)，对角线 = √(a² + b²)。"
interaction: rect-area
interaction_note: 拖动右上角顶点改变长和宽，下面实时显示面积与周长。
examples:
  - question: 长 15、宽 16 的长方形，面积是多少？
    answer: 240
    note: 15 × 16 = 240（平方单位）。
  - question: 同一个长方形的周长是多少？
    answer: 62
    note: 周长 = 2 × (15 + 16) = 62，单位是长度单位不是平方单位。
  - question: 面积 240、长 20，宽是多少？
    answer: 12
    note: 240 ÷ 20 = 12，面积除以长得到宽。
  - question: 一块地长 8 米、宽 5 米，面积多少平方米？
    answer: 40
    note: 8 × 5 = 40 平方米；一平方米就是边长 1 米的正方形。
exercises:
  - kind: concept
    question: 面积的单位应该是什么？
    options:
      - 平方单位，如平方米、平方厘米
      - 长度单位，如米、厘米
      - 立方单位，如立方米
    answer: 0
    hint: 面积是「铺满需要多少个小正方形」。
    note: 周长用长度单位，面积用平方单位，写错单位是常见扣分点。
  - kind: calc
    question: 长 7 厘米、宽 4 厘米，面积是多少？
    options:
      - 28 平方厘米
      - 22 平方厘米
      - 11 平方厘米
      - 28 厘米
    answer: 0
    hint: 7 × 4 = 28，单位要写成平方厘米。
    note: 22 是周长；面积与周长的算法不同，别混。
  - kind: transfer
    question: 一个长方形面积 36，宽 4，长是多少？
    options:
      - 9
      - 32
      - 144
      - 18
    answer: 0
    hint: 面积 ÷ 宽 = 长。
    note: 36 ÷ 4 = 9。面积、长、宽三个量，知道两个就能求第三个。
checks:
  - label: 15 × 16 的面积
    value: "15*16"
    expect: "240"
  - label: 长 15 宽 16 的周长
    value: "2*(15+16)"
    expect: "62"
  - label: 面积 240 长 20 求宽
    value: "240/20"
    expect: "12"
  - label: 长 7 宽 4 的面积
    value: "7*4"
    expect: "28"
  - label: 面积 36 宽 4 求长
    value: "36/4"
    expect: "9"
  - label: 宽 6 高 3 的长方形面积
    value: "6*3"
    expect: "18"
  - label: 长 12 高 5 的长方形周长
    value: "2*(12+5)"
    expect: "34"
  - label: 宽 12 高 5 的长方形对角线
    value: "sqrt(12**2 + 5**2)"
    expect: "13"
updated: "2026-12-17"
order: 31
---

<p class="mc-orig-center"><i>（跳到<a href="#Area">长方形的面积</a>或<a href="#Perimeter">长方形的周长</a>）</i></p>
<p class="mc-orig-center">长方形是一个四边形平面图形，它的每个角都是<a href="https://www.mathsisfun.com/rightangle.html" target="_blank" rel="noopener">直角</a>（90°）。</p>
<p class="mc-orig-center"><img src="/images/rectangle-angles.svg" alt="长方形" height="113" width="158"><i><br>
每个角里的小方块表示「直角」</i></p>

<table style="border-spacing: 5px;">
<tr>
<td><img src="/images/style/right-arrow.gif" alt="右箭头" height="46" width="46"></td>
<td>每个内角都是 90°</td>
</tr>
<tr>
<td><img src="/images/style/right-arrow.gif" alt="右箭头" height="46" width="46"></td>
<td>
<p>对边<a href="https://www.mathsisfun.com/geometry/parallel-lines.html" target="_blank" rel="noopener">平行</a>且长度相等（所以它也是<a href="https://www.mathsisfun.com/geometry/parallelogram.html" target="_blank" rel="noopener">平行四边形</a>）。</p></td>
</tr>
</table>
<p>玩一玩长方形：</p>

<div class="mc-mif-widget" data-mif-widget="quad-rectangle"></div>

<h2 id="Area">长方形的面积</h2>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/rectangle-area.svg" alt="长方形面积" height="91" width="145"></td>
<td>&nbsp;</td>
<td>
<p class="mc-orig-center mc-orig-larger">面积 <em>=</em> a × b</p></td>
</tr>
</table>

<div class="mc-orig-example">
<h3>例子：一个长方形宽 6 米、高 3 米，它的面积是多少？</h3>

<div class="mc-orig-two"> <span class="mc-orig-lt">面积</span><span class="mc-orig-rt">= 6 米 × 3 米</span><span class="mc-orig-lt"> </span><span class="mc-orig-rt">= <b>18 米<sup>2</sup></b></span></div>

</div>

<h2 id="Perimeter">长方形的周长</h2>

<p>周长是绕边缘一圈的距离。</p>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/rectangle-perim.svg" alt="长方形周长" height="95" width="150"></td>
<td>&nbsp;</td>
<td>
<p>周长是 <b>2 倍的 (a + b)</b>：</p>
<p class="mc-orig-center mc-orig-larger">周长 <em>=</em> 2(a+b)</p></td>
</tr>
</table>

<div class="mc-orig-example">
<h3>例子：一个长方形长 12 厘米、高 5 厘米，它的周长是多少？</h3>

<div class="mc-orig-two"> <span class="mc-orig-lt">周长 </span><span class="mc-orig-rt">= 2 × (12 厘米 + 5 厘米)</span><span class="mc-orig-lt"> </span><span class="mc-orig-rt">= 2 × 17 厘米</span><span class="mc-orig-lt"> </span><span class="mc-orig-rt">= <b>34 厘米</b></span></div>
</div>

<h2>长方形的对角线</h2>

<table style="border: 0;">
<tr>
<td><img src="/images/rectangle-diags.svg" alt="长方形的对角线" height="56" width="114"></td>
<td>&nbsp;</td>
<td>
<p>长方形有两条对角线，它们长度相等，并在中点相交。</p></td>
</tr>
</table>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/rectangle-diag.svg" alt="长方形对角线计算" height="89" width="148"></td>
<td>&nbsp;</td>
<td>
<p>对角线的长度是 <b>(a 的平方 + b 的平方) 的平方根</b>：</p>
<p class="mc-orig-center mc-orig-larger">对角线「d」 <em>=</em> √(a<sup>2</sup> + b<sup>2</sup>)</p></td>
</tr>
</table>

<div class="mc-orig-example">
<h3>例子：一个长方形宽 12 厘米、高 5 厘米，一条对角线有多长？</h3>

<p class="mc-orig-float-lt"><img src="/images/rectangle-diag-ex.svg" alt="长方形对角线例子" height="99" width="149"></p>
<div class="mc-orig-two"> <span class="mc-orig-lt">d</span><span class="mc-orig-rt">= √(12<sup>2</sup> + 5<sup>2</sup>)</span><span class="mc-orig-lt"></span><span class="mc-orig-rt">= √(144 + 25)</span><span class="mc-orig-lt"></span><span class="mc-orig-rt">= √169</span><span class="mc-orig-lt"></span><span class="mc-orig-rt">= <b>13 厘米</b></span></div>
</div>

<p class="mc-orig-float-rt"><img src="/images/golden-rectangle.svg" alt="黄金长方形" height="155" width="188"></p>

<h2>黄金长方形</h2>

<p>还有一种特殊的矩形叫<a href="https://www.mathsisfun.com/numbers/golden-ratio.html" target="_blank" rel="noopener">黄金长方形</a>：</p>
<div style="clear:both"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=9091&amp;site=1&amp;qs=9091_9092_9093_9094_9095_9096_9097_9098_9099_9100" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9092&amp;site=1&amp;qs=9091_9092_9093_9094_9095_9096_9097_9098_9099_9100" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9093&amp;site=1&amp;qs=9091_9092_9093_9094_9095_9096_9097_9098_9099_9100" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9094&amp;site=1&amp;qs=9091_9092_9093_9094_9095_9096_9097_9098_9099_9100" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9095&amp;site=1&amp;qs=9091_9092_9093_9094_9095_9096_9097_9098_9099_9100" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9096&amp;site=1&amp;qs=9091_9092_9093_9094_9095_9096_9097_9098_9099_9100" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9097&amp;site=1&amp;qs=9091_9092_9093_9094_9095_9096_9097_9098_9099_9100" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9098&amp;site=1&amp;qs=9091_9092_9093_9094_9095_9096_9097_9098_9099_9100" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9099&amp;site=1&amp;qs=9091_9092_9093_9094_9095_9096_9097_9098_9099_9100" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9100&amp;site=1&amp;qs=9091_9092_9093_9094_9095_9096_9097_9098_9099_9100" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/rectangle-calc.html" target="_blank" rel="noopener">长方形计算器</a></li>
<li><a href="https://www.mathsisfun.com/quadrilaterals.html" target="_blank" rel="noopener">四边形</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何目录</a></li>
</ul>
</div>
