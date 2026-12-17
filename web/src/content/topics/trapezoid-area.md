---
id: trapezoid-area
title: 梯形面积
faithful: true
seo_title: "梯形的面积与周长怎么算？公式图文讲解"
section: geometry
chapter: perimeter-area
category: 几何
level: 小学
summary: "梯形面积 = (a+b)/2 × h，中位线 m = (a+b)/2，周长 = a+b+c+d。"
interaction: trapezoid-area
interaction_note: 拖动上底、下底和高的滑块，看梯形和它的面积一起变化。
examples:
  - question: 上底 4、下底 8、高 5 的梯形，面积是多少？
    answer: "30"
    note: (4 + 8) × 5 ÷ 2 = 30（平方单位）。
  - question: 上底 3 厘米、下底 7 厘米、高 4 厘米的梯形，面积是多少平方厘米？
    answer: "20"
    note: (3 + 7) × 4 ÷ 2 = 20 平方厘米。
  - question: 上底 6、下底 10、高 3 的梯形，面积是多少？
    answer: "24"
    note: (6 + 10) × 3 = 48，再除以 2 得 24。
  - question: 面积 36、上底 4、下底 8 的梯形，高是多少？
    answer: "6"
    note: 高 = 面积 × 2 ÷ (上底 + 下底) = 72 ÷ 12 = 6。
exercises:
  - kind: concept
    question: 梯形面积公式里为什么要除以 2？
    options:
      - 两个完全一样的梯形能拼成一个平行四边形
      - 因为梯形有两条平行的底
      - 因为高要除以 2
      - 因为梯形只有四条边
    answer: 0
    hint: 拿两个完全一样的梯形，倒过来拼一拼。
    note: 拼成的平行四边形底是「上底 + 下底」，高相同，一个梯形占它的一半，所以要除以 2。
  - kind: calc
    question: 上底 5 厘米、下底 9 厘米、高 6 厘米的梯形，面积是多少？
    options:
      - 42 平方厘米
      - 84 平方厘米
      - 30 平方厘米
      - 42 厘米
    answer: 0
    hint: 先算 (5 + 9) × 6，再除以 2。
    note: (5 + 9) × 6 = 84，84 ÷ 2 = 42 平方厘米。
  - kind: transfer
    question: 一个梯形的面积是 30 平方厘米，上底 4 厘米、下底 8 厘米，高是多少厘米？
    options:
      - 5
      - 10
      - 2.5
      - 6
    answer: 0
    hint: 高 = 面积 × 2 ÷ (上底 + 下底)。
    note: 30 × 2 = 60，4 + 8 = 12，60 ÷ 12 = 5 厘米。
checks:
  - label: 上底 4 下底 8 高 5 的面积
    value: "(4+8)*5/2"
    expect: "30"
  - label: 上底 3 下底 7 高 4 的面积
    value: "(3+7)*4/2"
    expect: "20"
  - label: 上底 6 下底 10 高 3 的面积
    value: "(6+10)*3/2"
    expect: "24"
  - label: 面积 36 上底 4 下底 8 求高
    value: "36*2/(4+8)"
    expect: "6"
  - label: 底 6 和 4 高 3 的梯形面积
    value: "(6+4)/2*3"
    expect: "15"
  - label: 上底 6 下底 4 的中位线
    value: "(6+4)/2"
    expect: "5"
  - label: 边长 5、12、4、15 的梯形周长
    value: "5+12+4+15"
    expect: "36"
updated: "2026-12-17"
---

<div class="mc-orig-center"><i>（跳到<a href="#Area">梯形的面积</a>或<a href="#Perimeter">梯形的周长</a>）</i></div>
<p>梯形是一个四条边都是直的、有<b>一组对边平行</b>的平面图形（下图中用箭头标出）：</p>

<table style="border: 0; margin:auto;">
<tr>
<td style="text-align:center;"><img src="/images/trapez.svg" alt="上下两条平行边用箭头标出的梯形" height="122" width="204"></td>
<td style="text-align:center; width:20px;">&nbsp;</td>
<td style="text-align:center;"><img src="/images/trapez-isosceles.svg" alt="底角相等、两条不平行的边长度相等的等腰梯形" height="122" width="204"></td>
</tr>
<tr>
<td class="mc-orig-larger mc-orig-center">梯形</td>
<td style="text-align:center;">&nbsp;</td>
<td class="mc-orig-larger mc-orig-center">等腰梯形</td>
</tr>
</table>
<p>一个梯形：</p>

<table style="border-spacing: 5px;">
<tr>
<td><img src="/images/style/right-arrow.gif" alt="右箭头图标" height="46" width="46"></td>
<td>有一组<a href="https://www.mathsisfun.com/perpendicular-parallel.html" target="_blank" rel="noopener">平行</a>的边</td>
</tr>
<tr>
<td><img src="/images/style/right-arrow.gif" alt="右箭头图标" height="46" width="46"></td>
<td>
<p>当它从一条平行边看过去有<b>相等的角</b>时，它就是<b>等腰</b>梯形</p></td>
</tr>
<tr>
<td><img src="/images/style/right-arrow.gif" alt="右箭头图标" height="46" width="46"></td>
<td>在英国叫做「<b>trapezium</b>」（见<a href="#lang">下文</a>）</td>
</tr>
</table>
<p>玩一玩梯形：</p>

<div class="mc-mif-widget" data-mif-widget="quad-trapezoid"></div>
<div class="mc-orig-gap"></div>
<p class="mc-orig-float-lt"><img src="/images/trapez-base-leg.svg" alt="标出底、腰和高的梯形" height="149" width="200"></p>
<p>两条平行的边叫做「底」</p>
<p>另外两条边叫做「腰」</p>
<p>从一条底到另一条底的（垂直）距离叫做「高」</p>

<h2 id="Area">梯形的面积</h2>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/trapez-area.svg" alt="平行边标为 a 和 b、高标为 h 的梯形" height="138" width="184"></td>
<td>&nbsp;</td>
<td>
<p>面积是<b>两条底边长的平均值</b>乘<b>高</b>：</p>
<p class="mc-orig-center mc-orig-large">面积 = <span class="mc-orig-f"><u>a+b</u><em>2</em></span> × h</p></td>
</tr>
</table>

<div class="mc-orig-example">
<h3>例子：一个梯形的两条底是 6 米和 4 米，高是 3 米。它的面积是多少？</h3>

<p>面积 = <span class="mc-orig-f"><u>6 m + 4 m</u><em>2</em></span> × 3 米 = 5 米 × 3 米 = <b>15 米<sup>2</sup></b></p>
</div>

<p>当你能画出梯形时，<a href="https://www.mathsisfun.com/geometry/area-polygon-drawing.html" target="_blank" rel="noopener">画图求多边形面积</a>工具很有用。</p>

<h2>梯形的中位线</h2>

<div class="mc-orig-float-lt"><img src="/images/trapez-median.svg" alt="梯形中位于底 a 和底 b 正中间的线段" height="167" width="260"></div>
<p><b>中位线</b>（也叫中线或中段线）是位于两条底正中间的一条线段。</p>
<p>中位线的长度是两条底边长的平均值：</p>
<p class="mc-orig-center mc-orig-large">m = <span class="mc-orig-f"><u>a+b</u><em>2</em></span></p>
<div class="mc-orig-tip">
<div class="mc-orig-float-rt"><img src="/images/trapez-area-why.svg" alt="平行边标为 a 和 b、高标为 h 的梯形" height="148" width="208"></div>
<p>我们可以用它来算面积：</p>
<p class="mc-orig-center mc-orig-larger">面积 = mh</p>
<p>你看出那些小三角形是怎样翻转移动、让这个公式成立的吗？</p>

</div>

<h2 id="Perimeter">梯形的周长</h2>

<p>周长是绕边缘一圈的距离。</p>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/trapez-perim.svg" alt="四条边标为 a、b、c、d 的梯形，展示周长计算" height="101" width="124"></td>
<td>&nbsp;</td>
<td>
<p>周长是<b>所有边长之和</b>：</p>
<p class="mc-orig-center mc-orig-larger">周长 = a+b+c+d</p></td>
</tr>
</table>

<div class="mc-orig-example">
<h3>例子：一个梯形的边长分别是 5 厘米、12 厘米、4 厘米和 15 厘米，它的周长是多少？</h3>

<p>周长 = 5 厘米 + 12 厘米 + 4 厘米 + 15 厘米 = <b>36 厘米</b></p>
</div>

<h2>Trapezium</h2> <a id="lang"></a>

<p>一个 <b>trapezium</b>（英国叫 trapezoid）是没有平行边的四边形。</p>
<div class="mc-orig-headsup">

<h3>注意！美国与英国的叫法不同</h3>

<p>美国和英国的定义正好互换，像这样：</p>

<table class="mc-orig-center" style="border-spacing: 5px;">
<tr>
<th scope="col" style="text-align:center;">&nbsp;</th>
<th scope="col" style="text-align:center;">Trapezoid</th>
<th scope="col" style="text-align:center;">Trapezium</th>
</tr>
<tr>
<td style="text-align:center;">美国： &nbsp;</td>
<td class="mc-orig-center" style="background-color:hsl(214,100%,84%);">一组平行边</td>
<td class="mc-orig-center" style="background-color:hsl(214,100%,93%);">没有平行边</td>
</tr>
<tr>
<td style="text-align:center;">英国： &nbsp;</td>
<td class="mc-orig-center" style="background-color:hsl(214,100%,93%);">没有平行边</td>
<td class="mc-orig-center" style="background-color:hsl(214,100%,84%);">一组平行边</td>
</tr>
</table>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=9131&amp;site=1&amp;qs=9131_9132_9133_9134_9135_9136_9137_9138_9139_9140" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9132&amp;site=1&amp;qs=9131_9132_9133_9134_9135_9136_9137_9138_9139_9140" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9133&amp;site=1&amp;qs=9131_9132_9133_9134_9135_9136_9137_9138_9139_9140" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9134&amp;site=1&amp;qs=9131_9132_9133_9134_9135_9136_9137_9138_9139_9140" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9135&amp;site=1&amp;qs=9131_9132_9133_9134_9135_9136_9137_9138_9139_9140" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9136&amp;site=1&amp;qs=9131_9132_9133_9134_9135_9136_9137_9138_9139_9140" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9137&amp;site=1&amp;qs=9131_9132_9133_9134_9135_9136_9137_9138_9139_9140" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9138&amp;site=1&amp;qs=9131_9132_9133_9134_9135_9136_9137_9138_9139_9140" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9139&amp;site=1&amp;qs=9131_9132_9133_9134_9135_9136_9137_9138_9139_9140" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9140&amp;site=1&amp;qs=9131_9132_9133_9134_9135_9136_9137_9138_9139_9140" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/quadrilaterals.html" target="_blank" rel="noopener">四边形</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何目录</a></li>
</ul>
</div>
