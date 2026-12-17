---
id: congruence
title: 全等三角形
faithful: true
seo_title: "全等是什么意思？旋转、翻转、平移与全等图形图文讲解"
section: geometry
chapter: triangles-advanced
category: 几何
level: 初中
summary: "一个图形经过旋转、翻转或平移能变成另一个图形，且大小不变，这两个图形就是全等的。"
interaction: triangle-classify
interaction_note: 拖动两个角的滑块，看不同类型的三角形。
examples:
  - question: "把一张长方形纸转 90°，它和原来全等吗？"
    answer: "全等"
    note: "只是旋转，大小、角度、边长都没变，所以全等。"
  - question: "把一个三角形放大 2 倍，和原来全等吗？"
    answer: "不全等，是相似"
    note: "大小变了，需要缩放才能重合，所以是相似而不是全等。"
  - question: "两个全等的三角形，面积和对应角有什么关系？"
    answer: "面积相等，对应角相等"
    note: "全等图形的大小、面积、角度和边长都相同。"
exercises:
  - kind: concept
    question: "什么样的两个图形是全等的？"
    options:
      - 经过旋转、翻转或平移能完全重合，且大小相同
      - 形状相同但大小可以不同
      - 面积相等但形状不同
    answer: 0
    hint: 想想全等和相似的区别。
    note: "全等要求大小相同；需要缩放才能重合的是相似。"
  - kind: calc
    question: "一个三角形三边是 3、4、5，与它全等的三角形最长边有多长？"
    options:
      - "5"
      - "3"
      - "4"
      - "10"
    answer: 0
    hint: 全等图形对应边相等。
    note: "全等图形的对应边长度相同，所以最长边也是 5。"
  - kind: transfer
    question: "把一个正方形翻转后，它和原来的正方形全等吗？"
    options:
      - 全等
      - 不全等
      - 只是相似，不全等
    answer: 0
    hint: 翻转只是变换的一种，大小和形状都没变。
    note: "翻转后大小、面积、角度和边长都不变，所以全等。"
checks:
  - label: 3-4-5 三角形全等对应的最长边
    value: "sqrt(3**2 + 4**2)"
    expect: "5"
  - label: 正方形边 2 翻转后周长不变
    value: "4*2"
    expect: "8"
  - label: 长方形转 90° 后面积不变
    value: "6*3"
    expect: "18"
  - label: 两个全等三角形面积之和
    value: "2*(4*3/2)"
    expect: "12"
  - label: 放大 2 倍后边长比
    value: "4/2"
    expect: "2"
updated: "2026-12-17"
---

<div class="mc-orig-def">
<p>当一个图形通过转、翻和/或滑能变成另一个图形时，这两个图形就是<b>全等</b>的：<br></p>
</div>

<table style="border: 0; margin:auto;">
<tr>
<th scope="col"><a href="https://www.mathsisfun.com/geometry/rotation.html" target="_blank" rel="noopener">旋转</a></th>
<td style="text-align:center;"><img src="/images/rotation-2d.svg" alt="L 形在坐标网格上顺时针旋转 90 度" height="186" width="217"></td>
<th scope="col">转！</th>
</tr>
<tr>
<th scope="col"><a href="https://www.mathsisfun.com/geometry/reflection.html" target="_blank" rel="noopener">反射</a></th>
<td style="text-align:center;"><img src="/images/reflect-graph.svg" alt="L 形在坐标网格上沿竖轴反射" height="186" width="217"></td>
<th scope="col">翻！</th>
</tr>
<tr>
<th scope="col"><a href="https://www.mathsisfun.com/geometry/translation.html" target="_blank" rel="noopener">平移</a></th>
<td style="text-align:center;"><img src="/images/translation.svg" alt="L 形在坐标网格上向右上方斜着滑动" height="204" width="204"></td>
<th scope="col">滑！</th>
</tr>
</table><br>

<div class="mc-orig-info">
<p>经过其中任何一种<a href="https://www.mathsisfun.com/geometry/transformations.html" target="_blank" rel="noopener">变换</a>（转、翻或滑）之后，图形仍然有<b>同样的大小</b>、<b>面积</b>、<b>角度</b>和<b>边长</b>。</p>
</div>

<h2>例子：</h2>

<p>这里有 3 个<b>全等</b>图形的例子：</p>
<div class="mc-orig-center">
<div class="mc-orig-box-plain"><img src="/images/congruent-turn.svg" alt="两个一样的蓝色三角形，其中一个旋转并移动了" height="79" width="142"><br>
<b>全等</b><br>
（旋转并移动）</div>
<div class="mc-orig-box-plain"><img src="/images/congruent-flip.svg" alt="两个一样的蓝色三角形，其中一个水平翻转了" height="79" width="142"><br>
<b>全等</b><br>
（翻转并移动）</div>
<div class="mc-orig-box-plain"><img src="/images/congruent-flip-turn.svg" alt="两个一样的蓝色三角形，其中一个翻转、旋转并移动了" height="79" width="142"><br>
<b>全等</b><br>
（翻转、旋转并移动）</div>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-activity"><b>自己试试：</b>拿一本书把它侧过来转一下，它的大小和形状还一样吗？再在周围找找更多例子。</div>

<h2>全等还是相似？</h2>

<div class="mc-orig-def"><p>图形必须<b>大小相同</b>才是全等。</p></div>
<p>当我们需要把一个图形<b>缩放</b>成和另一个一样时，这两个图形是<a href="https://www.mathsisfun.com/geometry/similar.html" target="_blank" rel="noopener">相似</a>的。</p>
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
</table>

</div><br>

<div class="mc-orig-words">
<p><b><i>全等（Congruent）？</i></b>为什么用这么一个奇怪、意思却差不多是「相等」的词？也许是因为只有把它们叠在一起时它们才「相等」。总之它来自拉丁语 <i>congruere</i>，意思是「一致」。所以这些图形「一致」。</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1770&amp;site=1&amp;qs=1770_779_780_1769_3270_3271_7498_7499_7500_7501" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=779&amp;site=1&amp;qs=1770_779_780_1769_3270_3271_7498_7499_7500_7501" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=780&amp;site=1&amp;qs=1770_779_780_1769_3270_3271_7498_7499_7500_7501" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1769&amp;site=1&amp;qs=1770_779_780_1769_3270_3271_7498_7499_7500_7501" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3270&amp;site=1&amp;qs=1770_779_780_1769_3270_3271_7498_7499_7500_7501" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3271&amp;site=1&amp;qs=1770_779_780_1769_3270_3271_7498_7499_7500_7501" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7498&amp;site=1&amp;qs=1770_779_780_1769_3270_3271_7498_7499_7500_7501" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7499&amp;site=1&amp;qs=1770_779_780_1769_3270_3271_7498_7499_7500_7501" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7500&amp;site=1&amp;qs=1770_779_780_1769_3270_3271_7498_7499_7500_7501" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7501&amp;site=1&amp;qs=1770_779_780_1769_3270_3271_7498_7499_7500_7501" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/similar.html" target="_blank" rel="noopener">相似</a></li>
<li><a href="https://www.mathsisfun.com/geometry/congruent-angles.html" target="_blank" rel="noopener">全等角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/triangles-congruent-finding.html" target="_blank" rel="noopener">全等三角形</a></li>
<li><a href="https://www.mathsisfun.com/geometry/transformations.html" target="_blank" rel="noopener">变换</a></li>
<li><a href="https://www.mathsisfun.com/geometry/rotation.html" target="_blank" rel="noopener">旋转</a></li>
<li><a href="https://www.mathsisfun.com/geometry/reflection.html" target="_blank" rel="noopener">反射</a></li>
<li><a href="https://www.mathsisfun.com/geometry/translation.html" target="_blank" rel="noopener">平移</a></li>
<li><a href="https://www.mathsisfun.com/geometry/isometry.html" target="_blank" rel="noopener">等距变换</a></li>
<li><a href="https://www.mathsisfun.com/geometry/resizing.html" target="_blank" rel="noopener">缩放</a></li>
<li><a href="https://www.mathsisfun.com/geometry/symmetry.html" target="_blank" rel="noopener">对称索引</a></li>
<li><a href="https://www.mathsisfun.com/geometry/symmetry-artist.html" target="_blank" rel="noopener">对称画家</a></li>
<li><a href="https://www.mathsisfun.com/geometry/congruent-angles.html" target="_blank" rel="noopener">全等角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 13 项先打开数学乐原文。</p>
</div>
