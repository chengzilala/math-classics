---
id: parallelogram-area
title: 平行四边形面积
faithful: true
seo_title: "平行四边形的面积与周长怎么算？公式图文讲解"
section: geometry
chapter: perimeter-area
category: 几何
level: 小学
summary: "平行四边形面积 = 底 × 高，周长 = 2(b+s)，对角线互相平分。"
interaction: parallelogram-area
interaction_note: 拖动底和高的滑块，看平行四边形和它的面积一起变化。
examples:
  - question: 底 8 厘米、高 5 厘米的平行四边形，面积是多少平方厘米？
    answer: "40"
    note: 8 × 5 = 40 平方厘米。
  - question: 底 6、高 4 的平行四边形，面积是多少？
    answer: "24"
    note: 6 × 4 = 24（平方单位）。
  - question: 面积 36、底 9 的平行四边形，高是多少？
    answer: "4"
    note: 高 = 面积 ÷ 底 = 36 ÷ 9 = 4。
  - question: 底 10、高 3 的平行四边形，面积是多少？
    answer: "30"
    note: 10 × 3 = 30；平行四边形的面积不用除以 2。
exercises:
  - kind: concept
    question: 算平行四边形面积时，「高」指的是什么？
    options:
      - 底边到对边的垂直距离
      - 任意一条斜着的边
      - 两条邻边的长度
      - 底边的一半
    answer: 0
    hint: 高要和底边垂直，像从对边竖直放下来的一根线。
    note: 斜边比高长，如果拿斜边去乘底，面积会被算大。
  - kind: calc
    question: 底 12 厘米、高 7 厘米的平行四边形，面积是多少？
    options:
      - 84 平方厘米
      - 38 平方厘米
      - 42 平方厘米
      - 84 厘米
    answer: 0
    hint: 底 × 高，注意单位要写平方厘米。
    note: 12 × 7 = 84 平方厘米。平行四边形不用除以 2，42 那是三角形。
  - kind: transfer
    question: 一个平行四边形的面积是 24 平方厘米，高 4 厘米，底是多少厘米？
    options:
      - 6
      - 96
      - 12
      - 20
    answer: 0
    hint: 底 = 面积 ÷ 高。
    note: 24 ÷ 4 = 6 厘米。面积、底、高知道两个就能求第三个。
checks:
  - label: 底 8 高 5 的平行四边形面积
    value: "8*5"
    expect: "40"
  - label: 底 6 高 4 的平行四边形面积
    value: "6*4"
    expect: "24"
  - label: 面积 36 底 9 求高
    value: "36/9"
    expect: "4"
  - label: 底 12 高 7 的平行四边形面积
    value: "12*7"
    expect: "84"
  - label: 底 6 高 3 的平行四边形面积
    value: "6*3"
    expect: "18"
  - label: 底 12 边长 6 的平行四边形周长
    value: "2*(12+6)"
    expect: "36"
updated: "2026-12-17"
---

<div class="mc-orig-center"><i>（跳到<a href="#area">平行四边形的面积</a>或<a href="#perimeter">平行四边形的周长</a>）</i></div>
<p class="mc-orig-center">平行四边形是一个对边平行且长度相等的平面图形。</p>
<p class="mc-orig-center"><img src="/images/parallelogram-angles.svg" alt="平行四边形，显示相对的角 A 和 B 相等、对边平行" height="100" width="168"></p>
<ul class="mc-orig-large">
<li>对边<a href="https://www.mathsisfun.com/perpendicular-parallel.html" target="_blank" rel="noopener">平行</a></li>
<li>对边长度相等</li>
<li>对角相等（角 <b>A</b> 都相等，角 <b>B</b> 都相等）</li>
<li>角 <b>A</b> 和角 <b>B</b> 相加是 180°，所以它们是<a href="https://www.mathsisfun.com/geometry/supplementary-angles.html" target="_blank" rel="noopener">补角</a></li>
</ul>
<p>玩一玩平行四边形：</p>

<div class="mc-mif-widget" data-mif-widget="quad-parallelogram"></div>
<p class="mc-orig-center mc-orig-large">注意：<a href="https://www.mathsisfun.com/geometry/square.html" target="_blank" rel="noopener">正方形</a>、<a href="https://www.mathsisfun.com/geometry/rectangle.html" target="_blank" rel="noopener">长方形</a>和<a href="https://www.mathsisfun.com/geometry/rhombus.html" target="_blank" rel="noopener">菱形</a>都是平行四边形！</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/rectangle-angles.svg" alt="四个角都是直角的长方形，说明它是特殊的平行四边形" height="113" width="158"></p>

<h3>例子：</h3>

<p>所有角都是直角的<b>平行四边形</b>就是<b>长方形</b>！</p>
</div>

<h2 id="area">平行四边形的面积</h2>

<div class="mc-orig-two">
<div class="mc-orig-lt"><img src="/images/parallelogram-base-ht.svg" alt="底为 b、垂直于底的垂直高为 h 的平行四边形" height="97" width="151"></div>
<div class="mc-orig-rt">
<p>面积是<b>底乘高</b>：</p>
<p class="mc-orig-center mc-orig-larger">面积 = b × h</p>
</div>

</div>

<div class="mc-orig-headsup">
<p>注意：<b>高 (h)</b> 与<b>底 (b)</b> 成直角，而不是与斜边！</p>

</div>

<div class="mc-orig-example">
<h3>例子：一个平行四边形底 6 米、高 3 米，它的面积是多少？</h3>

<p>面积 = 6 米 × 3 米 = <b>18 米<sup>2</sup></b></p>
</div>

<div class="mc-orig-center80">
<div class="mc-orig-float-lt"><img src="/images/parallelogram-area-why.svg" alt="底为 b、垂直于底的垂直高为 h 的平行四边形" height="97" width="151"></div>
<p><b>为什么面积是底 × 高？</b></p>
<p>想象从一边剪下一个三角形，把它滑到另一边，就拼成了一个完整的长方形。</p>
</div>

<h2 id="perimeter">平行四边形的周长</h2>

<p>周长是绕边缘一圈的距离。</p>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/parallelogram-perim.svg" alt="标出底 b 和斜边 s 的平行四边形" height="109" width="126"></td>
<td>&nbsp;</td>
<td>
<p>周长是 <b>2 倍的 (底 + 边长)</b>：</p>
<p class="mc-orig-center mc-orig-larger">周长 = 2(b+s)</p></td>
</tr>
</table>

<div class="mc-orig-example">
<h3>例子：一个平行四边形底 12 厘米、边长 6 厘米，它的周长是多少？</h3>

<p>周长 = 2 × (12 厘米 + 6 厘米) = 2 × 18 厘米 = <b>36 厘米</b></p>
</div>

<h2>平行四边形的对角线</h2>

<p class="mc-orig-float-lt"><img src="/images/parallelogram-diameter-bisect.svg" alt="两条对角线相交并互相平分的平行四边形" height="112" width="221"></p>
<p>平行四边形的对角线互相<a href="https://www.mathsisfun.com/geometry/bisect.html" target="_blank" rel="noopener">平分</a>。</p>
<p>换句话说，两条对角线相交于各自的中点。</p>
<div style="clear:both"></div>

<h2>缩放仪</h2>

<p>基于平行四边形的原理，<b>缩放仪</b>可以一边描一边把图像复制并缩放。</p>
<div class="mc-orig-center"><img src="/images/pantograph.jpg" alt="由金属平行四边形连杆组成的机械缩放仪绘图工具" height="232" width="360"></div>

<h2>任何四边形里都有</h2>

<p>而且<a href="https://www.mathsisfun.com/geometry/parallelogram-in-quadrilateral.html" target="_blank" rel="noopener">任何四边形里都有一个平行四边形</a>。</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=9121&amp;site=1&amp;qs=9121_9122_9123_9124_9125_9126_9127_9128_9129_9130" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9122&amp;site=1&amp;qs=9121_9122_9123_9124_9125_9126_9127_9128_9129_9130" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9123&amp;site=1&amp;qs=9121_9122_9123_9124_9125_9126_9127_9128_9129_9130" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9124&amp;site=1&amp;qs=9121_9122_9123_9124_9125_9126_9127_9128_9129_9130" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9125&amp;site=1&amp;qs=9121_9122_9123_9124_9125_9126_9127_9128_9129_9130" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9126&amp;site=1&amp;qs=9121_9122_9123_9124_9125_9126_9127_9128_9129_9130" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9127&amp;site=1&amp;qs=9121_9122_9123_9124_9125_9126_9127_9128_9129_9130" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9128&amp;site=1&amp;qs=9121_9122_9123_9124_9125_9126_9127_9128_9129_9130" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9129&amp;site=1&amp;qs=9121_9122_9123_9124_9125_9126_9127_9128_9129_9130" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9130&amp;site=1&amp;qs=9121_9122_9123_9124_9125_9126_9127_9128_9129_9130" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/quadrilaterals.html" target="_blank" rel="noopener">四边形</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何目录</a></li>
</ul>
</div>
