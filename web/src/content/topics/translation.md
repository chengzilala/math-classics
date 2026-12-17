---
id: translation
title: 平移
faithful: true
seo_title: "平移是什么？几何平移的定义、图形移动与坐标写法"
section: geometry
chapter: coordinates
category: 几何
level: 初中
summary: "在几何中，平移就是把图形的每一个点都按同样的距离、同样的方向移动，不旋转也不缩放。"
interaction: quad-shapes
interaction_note: "拖动四边形的顶点，观察图形在移动时边和角的变化。"
examples:
  - question: "把点 (1, 2) 按 (x, y) → (x + 30, y + 40) 平移，新坐标是多少？"
    answer: "(31, 42)"
    note: "x 加 30：1 + 30 = 31；y 加 40：2 + 40 = 42。"
  - question: "把点 (5, 7) 按 (x, y) → (x − 4, y + 3) 平移，新坐标是多少？"
    answer: "(1, 10)"
    note: "x 减 4：5 − 4 = 1；y 加 3：7 + 3 = 10。"
  - question: "一个图形平移后，它的边长和角会改变吗？"
    answer: "都不会改变"
    note: "平移只是移动，不旋转也不缩放，所以图形的边长和角都保持原样。"
exercises:
  - kind: concept
    question: "在几何中，“平移”是什么意思？"
    options:
      - 把图形整体移动，不旋转也不缩放
      - 把图形绕一个点转动
      - 把图形沿一条线翻转
      - 把图形放大或缩小
    answer: 0
    hint: "平移就是“只是移动”。"
    note: "平移让图形的每个点按同样的距离、同样的方向移动，不旋转、不缩放。"
  - kind: calc
    question: "点 (2, 5) 按 (x, y) → (x + 10, y − 3) 平移后，坐标是多少？"
    options:
      - "(12, 2)"
      - "(8, 8)"
      - "(12, 8)"
      - "(−8, 2)"
    answer: 0
    hint: "x 加 10，y 减 3。"
    note: "2 + 10 = 12，5 − 3 = 2，所以新坐标是 (12, 2)。"
  - kind: transfer
    question: "平移 (x, y) → (x − 6, y + 4) 相当于向哪个方向移动了多少？"
    options:
      - 向左 6、向上 4
      - 向右 6、向上 4
      - 向左 6、向下 4
      - 向右 6、向下 4
    answer: 0
    hint: "x 减 6 表示沿 x 轴往回走，y 加 4 表示向上。"
    note: "x 减 6 向左 6 个单位，y 加 4 向上 4 个单位。"
checks:
  - label: (1,2) 按 (x+30, y+40) 平移后的 x 坐标
    value: "1 + 30"
    expect: "31"
  - label: (1,2) 按 (x+30, y+40) 平移后的 y 坐标
    value: "2 + 40"
    expect: "42"
  - label: (2,5) 按 (x+10, y-3) 平移后的 x 坐标
    value: "2 + 10"
    expect: "12"
  - label: (2,5) 按 (x+10, y-3) 平移后的 y 坐标
    value: "5 - 3"
    expect: "2"
updated: "2026-12-17"
---

<p class="mc-orig-larger">在几何中，<b>平移</b>就是<b>移动</b>……</p>
<p class="mc-orig-center mc-orig-large">……不旋转、不缩放，也不做别的，<b>只是移动</b>。</p>
<p>要平移一个图形：</p>

<table style="border: 0; margin: auto;">
<tr>
<td>
<p>图形的每个点一起移动：</p>
<ul>
<li><b>同样的距离</b></li>
<li>朝着<b>同样的方向</b>。</li>
</ul></td>
<td>&nbsp;</td>
<td><img src="/images/geometry/translation.svg" alt="图上的平移" height="204" width="204"></td>
</tr>
</table>
<p>想看看它是怎么工作的，就在这里试着平移不同的图形：</p>

<div class="mc-mif-widget" data-mif-widget="geom-translate"></div>
<p>注意：你可以按<b>角度和距离</b>来平移，也可以按 <b>x 和 y</b> 来平移。</p>
<p>两种都试试，看看会发生什么。</p>

<h2>写下来</h2>

<p>有时我们只想把平移写下来，而不画在图上。</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/geometry/translation2.jpg" alt="图上平移 30, 40" height="114" width="144"></p>
<p><b>例子</b>：要说这个图形向 “X” 方向移动了 <b>30 个单位</b>，向 “Y” 方向移动了 <b>40 个单位</b>，我们可以写成：</p>
<p class="mc-orig-center">(x,y) &rarr; (x+30,y+40)</p>
<p>意思是“我们给每个 x 坐标加 30，给每个 y 坐标加 40”。</p>
</div>

<p>&nbsp;</p>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=6720&amp;site=1&amp;qs=6720_6721_6722_6726_3348_3349_3350_843_2135_2136" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6721&amp;site=1&amp;qs=6720_6721_6722_6726_3348_3349_3350_843_2135_2136" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6722&amp;site=1&amp;qs=6720_6721_6722_6726_3348_3349_3350_843_2135_2136" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6726&amp;site=1&amp;qs=6720_6721_6722_6726_3348_3349_3350_843_2135_2136" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3348&amp;site=1&amp;qs=6720_6721_6722_6726_3348_3349_3350_843_2135_2136" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3349&amp;site=1&amp;qs=6720_6721_6722_6726_3348_3349_3350_843_2135_2136" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3350&amp;site=1&amp;qs=6720_6721_6722_6726_3348_3349_3350_843_2135_2136" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=843&amp;site=1&amp;qs=6720_6721_6722_6726_3348_3349_3350_843_2135_2136" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2135&amp;site=1&amp;qs=6720_6721_6722_6726_3348_3349_3350_843_2135_2136" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2136&amp;site=1&amp;qs=6720_6721_6722_6726_3348_3349_3350_843_2135_2136" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/transformations.html" target="_blank" rel="noopener">变换</a></li>
<li><a href="https://www.mathsisfun.com/geometry/rotation.html" target="_blank" rel="noopener">旋转</a></li>
<li><a href="https://www.mathsisfun.com/geometry/reflection.html" target="_blank" rel="noopener">反射</a></li>
<li><a href="https://www.mathsisfun.com/geometry/resizing.html" target="_blank" rel="noopener">缩放</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
