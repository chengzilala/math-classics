---
id: similarity
title: 相似三角形
faithful: true
seo_title: "相似是什么意思？缩放、对应角与成比例边图文讲解"
section: geometry
chapter: triangles-advanced
category: 几何
level: 初中
summary: "一个图形经过缩放、翻转、滑动或旋转能变成另一个图形时，这两个图形就是相似的。"
interaction: triangle-classify
interaction_note: 拖动两个角的滑块，看不同类型的三角形。
examples:
  - question: "把一个三角形各边都放大 2 倍，它和原来相似吗？"
    answer: "相似"
    note: "只是缩放，角不变、对应边成比例，所以相似。"
  - question: "两个相似三角形的对应角有什么关系？"
    answer: "对应角相等"
    note: "相似图形对应角相等，对应边成比例。"
  - question: "所有圆都相似吗？"
    answer: "是"
    note: "所有圆形状相同，只要平移圆心再按半径的比例缩放就能重合。"
exercises:
  - kind: concept
    question: "两个图形相似，一定满足什么条件？"
    options:
      - 对应角相等，对应边成比例
      - 大小完全相同
      - 面积一定相等
    answer: 0
    hint: 想想缩放时什么不变、什么按比例变。
    note: "相似图形对应角相等、对应边成比例；大小可以不同。"
  - kind: calc
    question: "两个相似三角形的对应边比是 2:1，小的那条边是 5，大的对应边是多少？"
    options:
      - "10"
      - "7"
      - "5"
      - "2.5"
    answer: 0
    hint: "对应边成比例，放大 2 倍。"
    note: "5 × 2 = 10。"
  - kind: transfer
    question: "全等图形算不算相似？"
    options:
      - 算，全等图形也相似
      - 不算，全等和相似互斥
      - 只有圆算
    answer: 0
    hint: "相似不要求一定要缩放。"
    note: "全等图形不需要缩放就能重合，但按定义它们同样相似。"
checks:
  - label: 缺边计算 80 × 130/127
    value: "80 * 130 / 127"
    expect: "10400/127"
  - label: 圆的缩放比例 6/3
    value: "6/3"
    expect: "2"
  - label: 对应边比 2 倍：5 变 10
    value: "5*2"
    expect: "10"
  - label: 相似三角形对应边比例
    value: "10/5"
    expect: "2"
  - label: 全等三角形也是相似：比例 1
    value: "1"
    expect: "1"
updated: "2026-12-17"
---

<div class="mc-orig-gap"></div>
<div class="mc-orig-def"> <span class="mc-orig-float-lt"><img src="/images/similar-resize.svg" alt="两个相似的三角形，一大一小，角相等" height="79" width="142"></span>
<p>当一个图形经过<b>缩放</b>、翻转、滑动或旋转能变成另一个图形时，这两个图形就是<b>相似</b>的。</p>
</div>

<h2>缩放</h2>

<p>如果一个图形经过<a href="https://www.mathsisfun.com/geometry/resizing.html" target="_blank" rel="noopener">缩放</a>（也叫放大缩小、收缩、压缩、扩大，甚至膨胀）能变成另一个图形，那么这两个图形就是<b>相似</b>的：</p>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/resize.svg" alt="一个小橙色三角形和一个更大的蓝色三角形，显示缩放" height="204" width="204"></td>
<th scope="col">这两个图形相似！</th>
</tr>
</table>
<p>如果不需要缩放，那么这两个图形更应该叫做<a href="https://www.mathsisfun.com/geometry/congruent.html" target="_blank" rel="noopener">全等</a>*。</p>

<h2>还可能有旋转、翻转或滑动</h2>

<p>有时很难看出两个图形是否相似，因为可能还需要把图形旋转、翻转或滑动。</p>

<table style="border: 0; margin:auto;">
<tr>
<th scope="col"><a href="https://www.mathsisfun.com/geometry/rotation.html" target="_blank" rel="noopener">旋转</a></th>
<td style="text-align:center;"><img src="/images/rotation-2d.svg" alt="旋转橙色三角形，让它和蓝色三角形重合" height="186" width="217"></td>
<th scope="col">转！</th>
</tr>
<tr>
<th scope="col"><a href="https://www.mathsisfun.com/geometry/reflection.html" target="_blank" rel="noopener">反射</a></th>
<td style="text-align:center;"><img src="/images/reflect-graph.svg" alt="沿竖轴反射橙色三角形，让它和蓝色三角形重合" height="186" width="217"></td>
<th scope="col">翻！</th>
</tr>
<tr>
<th scope="col"><a href="https://www.mathsisfun.com/geometry/translation.html" target="_blank" rel="noopener">平移</a></th>
<td style="text-align:center;"><img src="/images/translation.svg" alt="水平平移橙色三角形，让它和蓝色三角形重合" height="204" width="204"></td>
<th scope="col">滑！</th>
</tr>
</table>

<h2>例子</h2>

<p>这里有 3 个<b>相似</b>图形的例子：</p>
<div class="mc-orig-box-row">
<div class="mc-orig-box-plain"><img src="/images/similar-resize.svg" alt="两个相似的三角形，一大一小，角相等" height="79" width="142"><br>
缩放了</div>
<div class="mc-orig-box-plain"><img src="/images/similar-resize-flip.svg" alt="相似缩放并翻转" height="79" width="142"><br>
缩放并<br>
翻转了</div>
<div class="mc-orig-box-plain"><img src="/images/similar-resize-rotate.svg" alt="相似缩放并旋转" height="79" width="142"><br>
缩放并<br>
旋转了</div>

</div>

<h2>它为什么有用？</h2>

<p>当两个图形相似时：</p>
<ul>
<li>对应角相等，并且</li>
<li>各边成比例</li>
</ul>
<p>这在解几何难题时能让事情轻松很多，就像下面这个例子：</p>

<div class="mc-orig-example">
<h3>例子：这里缺少的长度是多少？</h3>

<p class="mc-orig-float-lt"><img src="/images/similar-triangles.svg" alt="一个小红色直角三角形嵌在一个更大的蓝色直角三角形里，共用一个角" height="162" width="289"></p>
<div class="mc-orig-gap"></div>
<p>注意红色三角形和蓝色三角形有<b>相同的角</b>……</p>
<p>……它们都有一个<b>直角</b>，而且左下角还有一个<b>公共角</b></p>
<div class="mc-orig-gap"></div>
<p>事实上，我们可以把红色三角形翻过来，稍微转一下……</p>
<p class="mc-orig-center"><img src="/images/similar-triangles-2.svg" alt="小红色三角形翻转并旋转后放在蓝色三角形旁边" height="162" width="289"></p>
<p>……再缩放它，它就能正好盖在蓝色三角形上。所以它们是<b>相似三角形</b>。</p>
<p>所以各边长度成比例：</p>
<ul>
<li>蓝色三角形有两条边的比是 130/127</li>
<li>红色三角形的<b>对应</b>两边比是 ?/80</li>
</ul>
<p>我们可以这样计算：</p>

<h3 class="mc-orig-center">? = 80 &times; <span class="mc-orig-f"><u>130</u><em>127</em></span> = 81.9</h3>

<p class="mc-orig-center">（不用复杂的计算，只要常识。）</p>
</div>

<div class="mc-orig-example">
<h3>例子：这些圆相似吗？</h3>

<div class="mc-orig-center"><img src="/images/circle-similar-a.svg" alt="两个分开的圆，圆 A 半径为 3，圆 B 半径为 6" height="147" width="245"></div>
<p>首先，我们把圆 A <b>滑动</b>，让它的圆心正好盖在圆 B 的圆心上。现在它们「同心」（共享同一个中心）。</p>
<div class="mc-orig-center"><img src="/images/circle-similar-b.svg" alt="圆 A 和圆 B 共享同一个圆心" height="147" width="147"></div>
<p>现在我们<b>缩放</b>圆 A。<b>缩放比例</b>是 <span class="mc-orig-f"><u>6</u><em>3</em></span> = 2，所以简单地翻倍就能让它的半径变成 <b>6</b>：</p>
<div class="mc-orig-center"><img src="/images/circle-similar-c.svg" alt="圆 A 按缩放比例 2 缩放后与圆 B 完全重合" height="148" width="148"><br>
圆 A 现在和圆 B 完全重合</div>
<p>所以它们<b>确实</b>相似！只需要<b>滑动</b>（平移）和<b>缩放</b>（位似放大）就够了。</p>
<p>事实上，所有圆都相似：</p>
<ul>
<li>所有圆的形状都一样。它们不像三角形或长方形那样有不同的角或边长</li>
<li>我们<b>总能</b>把一个圆心滑到另一个圆心上</li>
<li>我们<b>总能</b>找到一个缩放比例 <span class="mc-orig-f"><u>圆 B 的半径</u><em>圆 A 的半径</em></span>，把一个半径变成另一个（除非半径是 0，但那样它就不是圆了，对吧？）</li>
</ul>
<p>为圆欢呼！</p>
</div>

<h2>全等还是相似？</h2>

<p>图形<b>大小相同</b>时就是<a href="https://www.mathsisfun.com/geometry/congruent.html" target="_blank" rel="noopener">全等</a>（但可能被旋转、反射或移动过）。</p>
<p>所以当图形变得一样时：</p>
<div class="simple">

<table style="border: 0; margin:auto;">
<tr>
<th scope="col">当我们……</th>
<th scope="col">&nbsp;</th>
<th scope="col">那么图形……</th>
</tr>
<tr>
<td>……只是旋转、反射和/或平移&nbsp;</td>
<td><img src="/images/style/right-arrow.gif" alt="右箭头" height="46" width="46"></td>
<td>

<h3 class="mc-orig-center">全等</h3></td>
</tr>
<tr>
<td>……还需要<b>缩放</b></td>
<td><img src="/images/style/right-arrow.gif" alt="右箭头" height="46" width="46"></td>
<td>

<h3 class="mc-orig-center">相似</h3></td>
</tr>
</table><br>

</div>

<h2>全等图形也相似吗？</h2>

<p>大多数人（包括我们）都同意「<b>全等</b>图形也<b>相似</b>」。</p>

<div class="mc-orig-example">
<h3>例子：</h3>

<p class="mc-orig-float-lt"><img src="/images/congruent-turn.svg" alt="全等旋转" height="79" width="142"></p>
<p>我们可以移动并旋转橙色图形，让它和蓝色图形完全重合，所以这两个图形<b>全等</b>。</p>
<p>图形相似<b>不必</b>一定缩放！所以即使不需要缩放，它们也<b>同样相似</b>。</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=781&amp;site=1&amp;qs=781_3272_6050_6051_6052_3273_3274_3275_631_632_1802_1803" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3272&amp;site=1&amp;qs=781_3272_6050_6051_6052_3273_3274_3275_631_632_1802_1803" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6050&amp;site=1&amp;qs=781_3272_6050_6051_6052_3273_3274_3275_631_632_1802_1803" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6051&amp;site=1&amp;qs=781_3272_6050_6051_6052_3273_3274_3275_631_632_1802_1803" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6052&amp;site=1&amp;qs=781_3272_6050_6051_6052_3273_3274_3275_631_632_1802_1803" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3273&amp;site=1&amp;qs=781_3272_6050_6051_6052_3273_3274_3275_631_632_1802_1803" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3274&amp;site=1&amp;qs=781_3272_6050_6051_6052_3273_3274_3275_631_632_1802_1803" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3275&amp;site=1&amp;qs=781_3272_6050_6051_6052_3273_3274_3275_631_632_1802_1803" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=631&amp;site=1&amp;qs=781_3272_6050_6051_6052_3273_3274_3275_631_632_1802_1803" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=632&amp;site=1&amp;qs=781_3272_6050_6051_6052_3273_3274_3275_631_632_1802_1803" target="_blank" rel="noopener">问题10&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1802&amp;site=1&amp;qs=781_3272_6050_6051_6052_3273_3274_3275_631_632_1802_1803" target="_blank" rel="noopener">问题11&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1803&amp;site=1&amp;qs=781_3272_6050_6051_6052_3273_3274_3275_631_632_1802_1803" target="_blank" rel="noopener">问题12&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/congruent.html" target="_blank" rel="noopener">全等</a></li>
<li><a href="https://www.mathsisfun.com/geometry/transformations.html" target="_blank" rel="noopener">变换</a></li>
<li><a href="https://www.mathsisfun.com/geometry/rotation.html" target="_blank" rel="noopener">旋转</a></li>
<li><a href="https://www.mathsisfun.com/geometry/reflection.html" target="_blank" rel="noopener">反射</a></li>
<li><a href="https://www.mathsisfun.com/geometry/translation.html" target="_blank" rel="noopener">平移</a></li>
<li><a href="https://www.mathsisfun.com/geometry/resizing.html" target="_blank" rel="noopener">缩放</a></li>
<li><a href="https://www.mathsisfun.com/geometry/symmetry.html" target="_blank" rel="noopener">对称索引</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 8 项先打开数学乐原文。</p>
</div>
