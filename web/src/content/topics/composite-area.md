---
id: composite-area
title: 组合图形面积
faithful: true
seo_title: "不规则多边形面积怎么算？鞋带公式与梯形法图文讲解"
section: geometry
chapter: perimeter-area
category: 几何
level: 小学
summary: "把多边形每个顶点写成坐标，逐段算出线段下方的梯形面积，再按方向相加相减，就得到不规则多边形的面积（鞋带公式）。"
interaction: quad-shapes
interaction_note: 拖一拖四边形的顶点，看不同形状的面积和性质怎样变化。
examples:
  - question: "两个高度 2.28 和 4.71，平均高度是多少？"
    answer: "3.495"
    note: "(2.28 + 4.71) ÷ 2 = 3.495。"
  - question: "两个横坐标 2.66 和 0.72，宽度是多少？"
    answer: "1.94"
    note: "2.66 − 0.72 = 1.94。"
  - question: "宽度 1.94、平均高度 3.495，面积是多少？"
    answer: "6.7803"
    note: "1.94 × 3.495 = 6.7803。"
  - question: "下斜对角线上的乘积 x₁y₂ + x₂y₃ + x₃y₁ 要加还是减？"
    answer: "加"
    note: "向下的对角线相乘后相加，向上的对角线相乘后相减，交叉起来像系鞋带。"
exercises:
  - kind: concept
    question: "多边形面积「梯形法」里，每一段线段下方算的是什么图形？"
    options:
      - 梯形
      - 三角形
      - 圆
      - 正方形
    answer: 0
    hint: 线段两端向下作垂线，落到 x 轴上。
    note: "每段线段下方到 x 轴之间是一个梯形，用「宽度 × 平均高度」算面积。"
  - kind: calc
    question: "宽度 1.94、平均高度 3.495，这段的面积是多少？"
    options:
      - "6.7803"
      - "5.435"
      - "3.495"
      - "1.94"
    answer: 0
    hint: 面积 = 宽度 × 平均高度。
    note: "1.94 × 3.495 = 6.7803。"
  - kind: transfer
    question: "绕着多边形走，如果某一段让宽度变成负数，这段面积应该怎样处理？"
    options:
      - 用减法（记为负面积）
      - 直接忽略
      - 取平方
      - 当成正数加上去
    answer: 0
    hint: 原页说「向前加，向后减」。
    note: "宽度为正就加，宽度为负就减；最后得到的面积就是多边形的面积。"
checks:
  - label: 两个高度的平均值
    value: "(2.28+4.71)/2"
    expect: "3.495"
  - label: 两个横坐标的宽度
    value: "2.66-0.72"
    expect: "1.94"
  - label: 宽度 1.94 乘平均高度 3.495
    value: "1.94*3.495"
    expect: "6.7803"
  - label: 第二段面积 2.34 × 4.105
    value: "2.34*4.105"
    expect: "9.6057"
  - label: 六段面积相加
    value: "6.7803+9.6057-4.1237+0.7622-2.7300-1.9352"
    expect: "8.3593"
  - label: 宽度 2.34 与轴重合的验证
    value: "5-2.66"
    expect: "2.34"
updated: "2026-12-17"
---

<h2>导言</h2>

<p>我只是想和你分享一个我曾经用来求一般<a href="https://www.mathsisfun.com/geometry/polygons.html" target="_blank" rel="noopener">多边形</a>面积的巧妙方法。</p>
<p>这个多边形可以是<b>正多边形</b>（所有角都相等、所有边都相等），也可以是<b>不规则</b>的。</p>

<table style="border: 0; margin:auto;">
<tr style="text-align:center;">
<td><img src="/images/pentagon-regular.svg" alt="五条边和五个角都相等的正五边形" height="100" width="110"></td>
<td><img src="/images/pentagon-irregular.svg" alt="边长和角度都不相等的五边形" height="100" width="110"></td>
</tr>
<tr style="text-align:center;">
<td>正多边形</td>
<td>不规则</td>
</tr>
</table>

<h3>举例用的多边形</h3>

<p>我们用这个多边形作为例子：</p>
<p class="mc-orig-center"><img src="/images/area-irregular-polygon-1.svg" alt="网格上的不规则六边形" height="154" width="179"></p>

<h3>坐标</h3>

<p>第一步是把每个顶点（角）变成<a href="https://www.mathsisfun.com/data/cartesian-coordinates.html" target="_blank" rel="noopener">坐标</a>，就像在坐标图里那样：</p>
<p class="mc-orig-center"><img src="/images/area-irregular-polygon2.gif" alt="不规则多边形每个顶点都标上了直角坐标" height="258" width="295"></p>

<h3>一条线段下方的面积</h3>

<p>现在，对每一条线段，算出它<b>向下到 x 轴</b>的面积。</p>
<p class="mc-orig-center"><img src="/images/area-irregular-polygon3.gif" alt="多边形的一条线段下方到水平 x 轴之间涂色的梯形" height="254" width="299"></p>
<p><b>那么，每个面积要怎么算呢？</b></p>
<p class="mc-orig-float-lt"><img src="/images/area-trapezoid.svg" alt="线段下方的梯形，标出宽度和两个不同的高度" height="212" width="160"></p>

<h3>求两个高度的平均值，再乘以宽度</h3>

<p>例子：对于上面高亮显示的图形，我们取两个高度（“y” 坐标 2.28 和 4.71），算出平均高度：</p>
<p class="mc-orig-center mc-orig-larger">(2.28 + 4.71)/2 = 3.495</p>
<p>再算出宽度（“x” 坐标 2.66 和 0.72 的差）</p>
<p class="mc-orig-center mc-orig-larger">2.66 − 0.72 = 1.94</p>
<p>面积就是宽度 × 高度：</p>
<p class="mc-orig-center mc-orig-larger">1.94 × 3.495 = 6.7803</p>
<div class="mc-orig-gap"></div>

<h3>把它们全部加起来</h3>

<p>现在把它们全部加起来！</p>
<p>但诀窍在于：向前走（宽度为正）时相加，向后走（宽度为负）时相减。</p>
<p>如果你总是绕着多边形按顺时针走，并且总是用后一个 “x” 坐标减去前一个 “x” 坐标，结果自然会算对，就像这样：</p>

<table class="mc-orig-simple-table" style="margin:auto;">
<tr style="text-align:right;">
<th scope="col" colspan="2">起点</th>
<th scope="col" colspan="2">终点</th>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr style="text-align:right;">
<th scope="col">x</th>
<th scope="col">y</th>
<th scope="col">x</th>
<th scope="col">y</th>
<th scope="col">平均高度</th>
<th scope="col">宽度（+/−）</th>
<th scope="col">面积（+/−）</th>
</tr>
<tr style="text-align:right;">
<td>0.72</td>
<td>2.28</td>
<td>2.66</td>
<td>4.71</td>
<td>3.495</td>
<td>1.94</td>
<td>6.7803</td>
</tr>
<tr style="text-align:right;">
<td>2.66</td>
<td>4.71</td>
<td>5</td>
<td>3.5</td>
<td>4.105</td>
<td>2.34</td>
<td>9.6057</td>
</tr>
<tr style="text-align:right;">
<td>5</td>
<td>3.5</td>
<td>3.63</td>
<td>2.52</td>
<td>3.01</td>
<td>−1.37</td>
<td>−4.1237</td>
</tr>
<tr style="text-align:right;">
<td>3.63</td>
<td>2.52</td>
<td>4</td>
<td>1.6</td>
<td>2.06</td>
<td>0.37</td>
<td>0.7622</td>
</tr>
<tr style="text-align:right;">
<td>4</td>
<td>1.6</td>
<td>1.9</td>
<td>1</td>
<td>1.3</td>
<td>−2.1</td>
<td>−2.7300</td>
</tr>
<tr style="text-align:right;">
<td>1.9</td>
<td>1</td>
<td>0.72</td>
<td>2.28</td>
<td>1.64</td>
<td>−1.18</td>
<td>−1.9352</td>
</tr>
<tr style="text-align:right;">
<td>&nbsp;</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td>合计：</td>
<th scope="col"><b>8.3593</b></th>
</tr>
</table>

<p>你也可以反过来走。如果得到的面积是负数，就把它变成正数。</p>
<p>它看起来像这样：</p>
<p class="mc-orig-center"><img src="/images/area-irregular-polygon4.gif" alt="所有线段下方相互重叠的涂色梯形" height="256" width="303"></p>
<p>就是这样！面积是 <b>8.3593</b></p>

<h2>多边形面积工具</h2>

<p>很高兴你读到了这里！作为奖励，送你一个<a href="https://www.mathsisfun.com/geometry/area-polygon-drawing.html" target="_blank" rel="noopener">多边形面积绘图工具</a>的链接，它可以帮你完成所有这些计算。它也接受手动输入坐标。</p>

<h2>公式</h2>

<p>我们来玩一玩公式！</p>
<p class="mc-orig-center"><img src="/images/area-irregular-polygon-form1.svg" alt="坐标网格上的三角形，顶点为 (x1, y1)、(x2, y2) 和 (x3, y3)" height="232" width="348"></p>
<p>从一个简单的三角形开始，它的坐标是 (x<sub>1</sub>, y<sub>1</sub>)、(x<sub>2</sub>, y<sub>2</sub>)、(x<sub>3</sub>, y<sub>3</sub>)</p>
<p>用「宽度乘平均高度」得到：</p>
<p class="mc-orig-center">面积 = (x<sub>2</sub>−x<sub>1</sub>)(y<sub>1</sub>+y<sub>2</sub>)/2 + (x<sub>3</sub>−x<sub>2</sub>)(y<sub>2</sub>+y<sub>3</sub>)/2 + (x<sub>1</sub>−x<sub>3</sub>)(y<sub>3</sub>+y<sub>1</sub>)/2</p>
<p>不过我们可以把它改写！先把整个式子展开，再对它做点“手术”：</p>
<p class="mc-orig-center">2×面积 = x<sub>2</sub>y<sub>1</sub> + x<sub>2</sub>y<sub>2</sub> − x<sub>1</sub>y<sub>1</sub> − x<sub>1</sub>y<sub>2</sub> + x<sub>3</sub>y<sub>2</sub> + x<sub>3</sub>y<sub>3</sub> − x<sub>2</sub>y<sub>2</sub> − x<sub>2</sub>y<sub>3</sub> + x<sub>1</sub>y<sub>3</sub> + x<sub>1</sub>y<sub>1</sub> − x<sub>3</sub>y<sub>3</sub> − x<sub>3</sub>y<sub>1</sub></p>
<p>合并同类项：</p>
<p class="mc-orig-center">2×面积 = x<sub>2</sub>y<sub>1</sub> + <span class="mc-orig-hilite">x<sub>2</sub>y<sub>2</sub>−x<sub>2</sub>y<sub>2</sub></span> + <span class="mc-orig-hilite">x<sub>1</sub>y<sub>1</sub>−x<sub>1</sub>y<sub>1</sub></span> − x<sub>1</sub>y<sub>2</sub> + x<sub>3</sub>y<sub>2</sub> + <span class="mc-orig-hilite">x<sub>3</sub>y<sub>3</sub>−x<sub>3</sub>y<sub>3</sub></span> − x<sub>2</sub>y<sub>3</sub> + x<sub>1</sub>y<sub>3</sub> − x<sub>3</sub>y<sub>1</sub></p>
<p>化简：</p>
<p class="mc-orig-center">2×面积 = x<sub>2</sub>y<sub>1</sub> − x<sub>1</sub>y<sub>2</sub> + x<sub>3</sub>y<sub>2</sub> − x<sub>2</sub>y<sub>3</sub> + x<sub>1</sub>y<sub>3</sub> − x<sub>3</sub>y<sub>1</sub></p>
<p>重新排列各项（并改变符号），就得到所谓的“鞋带公式”：</p>
<p class="mc-orig-center">−2×面积 = x<sub>1</sub>y<sub>2</sub> + x<sub>2</sub>y<sub>3</sub> + x<sub>3</sub>y<sub>1</sub> − x<sub>2</sub>y<sub>1</sub> − x<sub>3</sub>y<sub>2</sub> − x<sub>1</sub>y<sub>3</sub></p>

<div class="mc-orig-info">

<h3>为什么叫鞋带公式？</h3>

<p>把坐标写成两列，在底部重复第一个顶点：</p><br>

<div class="mc-orig-center"><img src="/images/shoelace-formula.svg" alt="鞋带公式" height="146" width="96"></div>
<p>沿着向下的对角线相乘（<b>x<sub>1</sub>y<sub>2</sub></b>、<b>x<sub>2</sub>y<sub>3</sub></b>、<b>x<sub>3</sub>y<sub>1</sub></b>），然后把它们加起来。</p>

<p>沿着向上的对角线相乘（<b>x<sub>2</sub>y<sub>1</sub></b>、<b>x<sub>3</sub>y<sub>2</sub></b>、<b>x<sub>1</sub>y<sub>3</sub></b>），然后把它们减去。</p>

<p>这种交叉的图案看起来就像系起来的鞋带！</p>

</div>

<h3>一般来说</h3>

<p class="mc-orig-center"><img src="/images/area-irregular-polygon-formn.svg" alt="一般的 n 边形，顶点从 (x1, y1) 到 (xn, yn)" class="mc-orig-center" height="232" width="348"></p>
<p>一般来说（对于一个 n 条边的简单多边形），使用绝对值 <span style="font-size:130%">||</span>，我们有：</p>
<p class="mc-orig-center mc-orig-large">面积 = ½<span style="font-size:130%">|</span> (x<sub>2</sub>−x<sub>1</sub>)(y<sub>1</sub>+y<sub>2</sub>) + (x<sub>3</sub>−x<sub>2</sub>)(y<sub>2</sub>+y<sub>3</sub>) + ... + (x<sub>1</sub>−x<sub>n</sub>)(y<sub>n</sub>+y<sub>1</sub>) <span style="font-size:130%">|</span></p>
<p>或者用鞋带版本：</p>
<p class="mc-orig-center mc-orig-large">面积 = ½<span style="font-size:130%">|</span> x<sub>1</sub>y<sub>2</sub> + x<sub>2</sub>y<sub>3</sub> + ... + x<sub>n</sub>y<sub>1</sub> − x<sub>2</sub>y<sub>1</sub> − x<sub>3</sub>y<sub>2</sub> − ... − x<sub>1</sub>y<sub>n</sub> <span style="font-size:130%">|</span></p>
<p>用 JavaScript，最关键的那一行（对所有点求和）是：</p>
<pre>let a1 = (pt1.x - pt0.x) * (pt0.y + pt1.y);  // 梯形法</pre>
<pre>let a1 = (pt0.x * pt1.y - pt0.y * pt1.x);  // 鞋带公式</pre>
<p>我计算了 1,000,000 次正五边形的面积，两种方法都花了大约 43 毫秒。我猜浏览器在两种情况底层用的是同样的步骤！</p>
<p><br></p>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=5288&amp;site=1&amp;qs=5288_5289_5290_5291_5292_5293_5294_5295_1762_1763" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5289&amp;site=1&amp;qs=5288_5289_5290_5291_5292_5293_5294_5295_1762_1763" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5290&amp;site=1&amp;qs=5288_5289_5290_5291_5292_5293_5294_5295_1762_1763" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5291&amp;site=1&amp;qs=5288_5289_5290_5291_5292_5293_5294_5295_1762_1763" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5292&amp;site=1&amp;qs=5288_5289_5290_5291_5292_5293_5294_5295_1762_1763" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5293&amp;site=1&amp;qs=5288_5289_5290_5291_5292_5293_5294_5295_1762_1763" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5294&amp;site=1&amp;qs=5288_5289_5290_5291_5292_5293_5294_5295_1762_1763" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5295&amp;site=1&amp;qs=5288_5289_5290_5291_5292_5293_5294_5295_1762_1763" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1762&amp;site=1&amp;qs=5288_5289_5290_5291_5292_5293_5294_5295_1762_1763" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1763&amp;site=1&amp;qs=5288_5289_5290_5291_5292_5293_5294_5295_1762_1763" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 1 项先打开数学乐原文。</p>
</div>
