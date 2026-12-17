---
id: tessellation
title: 镶嵌图案
faithful: true
seo_title: "镶嵌图案：正镶嵌、半正镶嵌与顶点记法（3.12.12）"
section: activities
chapter: hands-on
category: 活动
level: 小学
summary: "镶嵌（铺砌）是用平面图形把表面覆盖起来、既不重叠也不留缝的图案；正镶嵌只有 3 种，半正镶嵌只有 8 种。"
interaction: stats-chart
interaction_note: "本页正文里是照原页排列的镶嵌图案与顶点示意图；想自己做，可打开原站的镶嵌画师。"
examples:
  - question: "什么是镶嵌？"
    answer: "用平面图形铺满一个表面，既不重叠也不留缝的图案"
    note: "原页：A Tessellation (or Tiling) is when we cover a surface with a pattern of flat shapes so that there are no overlaps or gaps。"
  - question: "一共有几种正镶嵌？"
    answer: "只有 3 种"
    note: "原页：There are only 3 regular tessellations——正三角形、正方形、正六边形。"
  - question: "一共有几种半正镶嵌？"
    answer: "只有 8 种"
    note: "原页：There are only 8 semi-regular tessellations。"
exercises:
  - kind: concept
    question: "正镶嵌一共有几种？"
    options:
      - "3 种"
      - "8 种"
      - "6 种"
      - "4 种"
    answer: 0
    hint: "原页写着：There are only 3 regular tessellations。"
    note: "正镶嵌只有 3 种：正三角形、正方形、正六边形。"
  - kind: calc
    question: "正方形每个内角是 90°，要几个正方形才能在一个顶点处正好凑出 360°？"
    options:
      - "4 个"
      - "3 个"
      - "6 个"
      - "8 个"
    answer: 0
    hint: "原页表格里写着 90° × 4 = 360°。"
    note: "90° × 4 = 360°，所以 4 个正方形拼在顶点处。"
  - kind: transfer
    question: "半正镶嵌一共有几种？"
    options:
      - "8 种"
      - "3 种"
      - "5 种"
      - "12 种"
    answer: 0
    hint: "原页写着：There are only 8 semi-regular tessellations。"
    note: "半正镶嵌只有 8 种。"
checks:
  - label: "正方形 4 个角凑 360°：90 × 4"
    value: "90*4"
    expect: 360
  - label: "正三角形 6 个角凑 360°：60 × 6"
    value: "60*6"
    expect: 360
  - label: "正六边形 3 个角凑 360°：120 × 3"
    value: "120*3"
    expect: 360
  - label: "半正镶嵌的种数"
    value: "8"
    expect: 8
updated: "2026-12-17"
---

<p class="mc-orig-center"><i>一种图形严丝合缝拼在一起的图案！</i></p>
<p><b>镶嵌</b>（也叫<b>铺砌</b>）就是用平地上图形的图案把一个表面盖满，既不重叠，也不留缝隙。</p>

<h3>例子：</h3>

<div class="mc-orig-center">
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-2.gif" alt="黄色与绿色长方形交替拼合、严丝合缝的格子" height="110" width="170"><br>
长方形</div>
<div class="mc-orig-boxa"><img src="/images/activities/tessellation1.gif" alt="红色八边形与小黄方块组成的镶嵌图案" style="background-color: hsl(240,100%,92%);" height="110" width="170"><br>
八边形与正方形</div>
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-5.gif" alt="由互相咬合的不规则五边形组成的多彩镶嵌图案" height="110" width="170"><br>
不同的五边形</div>
</div>

<div style="clear:both"></div>

<h2>正镶嵌</h2>

<p><b>正</b>镶嵌是用重复的<a href="https://www.mathsisfun.com/shape.html" target="_blank" rel="noopener">正多边形</a>（所有边相等、所有角相等）拼成的图案。</p>
<p><i>正镶嵌只有 3 种：</i></p>
<div class="mc-orig-center">
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-regular-triangle.gif" alt="蓝色正三角形在每处顶点六个相接的正镶嵌" height="110" width="170"><br>
<b>三角形</b><br>
3.3.3.3.3.3</div>
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-regular-square.gif" alt="紫色正方形在每处顶点四个相接的正镶嵌" height="110" width="170"><br>
<b>正方形</b><br>
4.4.4.4</div>
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-regular-hexagon.gif" alt="黄色正六边形在每处顶点三个相接的正镶嵌" height="110" width="170"><br>
<b>六边形</b><br>
6.6.6</div>
</div>

<div style="clear:both"></div>

<h2>看一个顶点……</h2>

<div class="mc-orig-simple-table">
<table style="border: 0; margin:auto;">
<tr>
<td style="text-align:center;">
<table style="border: 0;">
<tr>
<td><img src="/images/activities/tessellation-vertex.svg" alt="放大后的镶嵌顶点，显示几个图形在一个点相接" height="109" width="170"></td>
<td>顶点就是一个<b>角点</b>。<br>
<br>
这里有哪些图形相接？</td>
</tr>
</table></td>
</tr>
<tr>
<td style="text-align:center;">
<table style="border: 0;">
<tr>
<td style="text-align:right;">
<p>三个六边形相交在这个顶点。</p>
<p>每个六边形有 6 条边</p>
<p>所以这叫做 <b>「6.6.6」</b>镶嵌。</p></td>
<td><img src="/images/activities/tessellation-notation.svg" alt="六边形镶嵌的顶点，说明 6.6.6 记法" height="109" width="170"></td>
</tr>
</table></td>
</tr>
</table>
</div>

<h2>为什么只有 3 种正镶嵌？</h2>

<p>要让图形在顶点处严丝合缝，它们的角加起来必须<b>正好 360°</b>。</p>
<p>我们来试试前面几种：</p>
<div class="mc-orig-simple-table">
<table class="mc-orig-center">
<tr>
<th scope="col">多边形</th>
<th scope="col">内角</th>
<th scope="col">试着凑出 360°</th>
<th scope="col">拼得下吗？</th>
</tr>
<tr>
<td><b>三角形</b></td>
<td>60°</td>
<td>60° × 6 = 360°</td>
<td><img src="/images/style/yes.svg" alt="是" height="30" width="30"></td>
</tr>
<tr>
<td><b>正方形</b></td>
<td>90°</td>
<td>90° × 4 = 360°</td>
<td><img src="/images/style/yes.svg" alt="是" height="30" width="30"></td>
</tr>
<tr>
<td><b>五边形</b></td>
<td>108°</td>
<td>108° × 3 = 324° &#10060;<br>
108° × 4 = 432° &#10060;</td>
<td>&#10060;</td>
</tr>
<tr>
<td><b>六边形</b></td>
<td>120°</td>
<td>120° × 3 = 360°</td>
<td><img src="/images/style/yes.svg" alt="是" height="30" width="30"></td>
</tr>
<tr>
<td><b>七边形</b></td>
<td>~128.6°</td>
<td>128.6° × 2 = 257.2° &#10060;<br>
128.6° × 3 = 385.8° &#10060;</td>
<td>&#10060;</td>
</tr>
<tr>
<td><b>八边形</b></td>
<td>135°</td>
<td>135° × 2 = 270° &#10060;<br>
135° × 3 = 405° &#10060;</td>
<td>&#10060;</td>
</tr>
</table>
</div>

<p class="mc-orig-note">事实上，任何边数多于 6 的图形，角都太大，不可能在一个点周围放下 3 个或更多而不重叠！</p>

<h2>半正镶嵌</h2>

<p><b>半正</b>镶嵌由两种或更多种正多边形拼成。<b>每个顶点处的图案必须相同！</b></p>
<p><i>半正镶嵌只有 8 种：</i></p>
<div class="mc-orig-center">
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-3-3-3-3-6.gif" alt="顶点记法为 3.3.3.3.6 的半正镶嵌（三角形与六边形）" height="111" width="170"><br>
3.3.3.3.6</div>
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-3-3-3-4-4.gif" alt="顶点记法为 3.3.3.4.4 的半正镶嵌（三角形与正方形）" height="110" width="170"><br>
3.3.3.4.4</div>
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-3-3-4-3-4.gif" alt="顶点记法为 3.3.4.3.4 的半正镶嵌（三角形与正方形）" height="109" width="169"><br>
3.3.4.3.4</div>
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-3-4-6-4.gif" alt="顶点记法为 3.4.6.4 的半正镶嵌（三角形、正方形与六边形）" height="110" width="170"><br>
3.4.6.4</div>
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-3-6-3-6.gif" alt="顶点记法为 3.6.3.6 的半正镶嵌（三角形与六边形）" height="110" width="170"><br>
3.6.3.6</div>
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-3-12-12.gif" alt="顶点记法为 3.12.12 的半正镶嵌（三角形与十二边形）" height="110" width="170"><br>
3.12.12</div>
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-4-6-12.gif" alt="顶点记法为 4.6.12 的半正镶嵌（正方形、六边形与十二边形）" height="110" width="170"><br>
4.6.12</div>
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-4-8-8.gif" alt="顶点记法为 4.8.8 的半正镶嵌（正方形与八边形）" height="110" width="170"><br>
4.8.8</div>
</div>

<h2>命名</h2>

<p>要给一种镶嵌命名，就<b>按顺序</b>绕一个顶点走一圈，写下每个多边形有几条边，例如「3.12.12」。</p>
<p>而且总是从边数最少的多边形开始，所以写「3.12.12」，而不是「12.3.12」</p>
<div class="mc-orig-ponder">
<p>问题 1：上面所有这些镶嵌，每个顶点处的图案都一样吗？</p>
<p>问题 2：其中有一种图案，在做成它的镜像后会变得不一样……是哪一种？</p>
</div>

<h2>其他镶嵌</h2>

<p>还有「准正镶嵌」（demiregular），但数学家们对它们到底是什么还没有一致意见！</p>
<p>有些人也允许曲线图形（不只是多边形），所以可以有这样的镶嵌：</p>
<div class="mc-orig-center">
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-3.gif" alt="由弯曲的不规则图形组成的镶嵌图案" height="110" width="170"><br>
曲线图形</div>
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-7.gif" alt="圆与线组合成的镶嵌图案" height="110" width="170"><br>
圆</div>
<div class="mc-orig-boxa"><img src="/images/activities/tessellation-6.gif" alt="由风格化的鹰形组成的镶嵌图案" height="110" width="170"><br>
鹰？</div>
</div>

<div style="clear:both"></div>

<h2>镶嵌画师</h2>

<p>所有这些图片都是用<a href="https://www.mathsisfun.com/geometry/tessellation-artist.html" target="_blank" rel="noopener">镶嵌画师</a>做出来的，再加一些用画图程序上的颜色。</p>
<p>你也可以试试——也许你会发明一种新的镶嵌！</p>
<div class="mc-orig-fun">
<img src="/images/style/balloons.svg" alt="庆祝用的气球图案" class="mc-orig-float-rt" height="140" width="103">

<h3>世界镶嵌日</h3>

<p>世界镶嵌日是 6 月 17 日。庆祝吧！</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=5482&amp;site=1&amp;qs=5482_5483_5484_5485_5486_853_854_3368_3369_5487" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5483&amp;site=1&amp;qs=5482_5483_5484_5485_5486_853_854_3368_3369_5487" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5484&amp;site=1&amp;qs=5482_5483_5484_5485_5486_853_854_3368_3369_5487" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5485&amp;site=1&amp;qs=5482_5483_5484_5485_5486_853_854_3368_3369_5487" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5486&amp;site=1&amp;qs=5482_5483_5484_5485_5486_853_854_3368_3369_5487" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=853&amp;site=1&amp;qs=5482_5483_5484_5485_5486_853_854_3368_3369_5487" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=854&amp;site=1&amp;qs=5482_5483_5484_5485_5486_853_854_3368_3369_5487" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3368&amp;site=1&amp;qs=5482_5483_5484_5485_5486_853_854_3368_3369_5487" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3369&amp;site=1&amp;qs=5482_5483_5484_5485_5486_853_854_3368_3369_5487" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5487&amp;site=1&amp;qs=5482_5483_5484_5485_5486_853_854_3368_3369_5487" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/tessellation-artist.html" target="_blank" rel="noopener">镶嵌画师</a></li>
<li><a href="https://www.mathsisfun.com/geometry/symmetry-artist.html" target="_blank" rel="noopener">对称画师</a></li>
<li><a href="/topics/geometry/">几何索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：「镶嵌画师」「对称画师」本站尚未收录，先打开数学乐原文；「几何索引」已有本站页面，点标题进入本站页面；点「原文↗」看数学乐原页。</p>
</div>
