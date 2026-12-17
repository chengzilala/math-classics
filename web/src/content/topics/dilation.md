---
id: dilation
title: 缩放
faithful: true
seo_title: "缩放是什么？图形放大、缩小与相似变换图文讲解"
section: geometry
chapter: coordinates
category: 几何
level: 初中
summary: "缩放一个图形时，它会变大或变小，但所有的角保持不变、相对大小也保持不变，所以看上去仍然相似。"
interaction: quad-shapes
interaction_note: "拖动四边形的顶点，观察图形放大或缩小时角和边的变化。"
examples:
  - question: "把一个图形按 2 倍缩放，它的大小会变成原来的多少倍？"
    answer: "2 倍"
    note: "倍数为 2 表示从中心到每个角的线都拉长到原来的 2 倍。"
  - question: "如果想让图形缩小到原来的一半，应该用多大的倍数？"
    answer: "0.5"
    note: "倍数 0.5 表示从中心到每个角的线都缩短为原来的一半。"
  - question: "一个图形缩放后，它的角会改变吗？"
    answer: "不会改变"
    note: "缩放后所有的角都保持不变，相对大小也保持不变。"
exercises:
  - kind: concept
    question: "缩放一个图形时，下面哪一项保持不变？"
    options:
      - 所有的角和相对大小
      - 每条边的实际长度
      - 图形的面积
      - 图形到中心点的距离
    answer: 0
    hint: "缩放后的图形看起来仍然相似。"
    note: "缩放后所有的角保持不变，相对大小也保持不变，所以图形仍然相似。"
  - kind: calc
    question: "想让一个图形变成原来的 3 倍大，应该用多大的倍数？"
    options:
      - "3"
      - "0.3"
      - "1.5"
      - "0.5"
    answer: 0
    hint: "想变成几倍大，就用几。"
    note: "倍数 3 表示把从中心到每个角的线都拉长到原来的 3 倍。"
  - kind: transfer
    question: "把一个图形按 0.5 缩放，它从中心到角的线的长度会怎样变化？"
    options:
      - 缩短为原来的一半
      - 拉长到原来的 2 倍
      - 长度保持不变
      - 变成 0
    answer: 0
    hint: "0.5 就是一半。"
    note: "倍数 0.5 表示把线缩短为原来的一半，图形也就缩小到原来的一半。"
checks:
  - label: 长度 4 按 2 倍缩放后的长度
    value: "4*2"
    expect: "8"
  - label: 长度 4 按 0.5 倍缩放后的长度
    value: "4*0.5"
    expect: "2"
  - label: 长度 6 按 3 倍缩放后的长度
    value: "6*3"
    expect: "18"
  - label: 长度 3 按 1.5 倍缩放后的长度
    value: "3*1.5"
    expect: "4.5"
updated: "2026-12-17"
---

<p class="mc-orig-float-rt"><img src="/images/geometry/resize2.jpg" alt="缩放图像" height="133" width="172"></p>

<div class="mc-orig-gap"></div>

<p class="mc-orig-center mc-orig-large">当你缩放一个图形时，它会变得<span style="font-size:150%;">更大</span>或<span style="font-size:60%;">更小</span>……</p>

<div class="mc-orig-gap"></div>
<p class="mc-orig-large">……但它看起来仍然<i>相似：</i></p>

<ul>
<li>所有的角都保持不变</li>
<li>相对大小保持不变（例如<br>
脸和身体仍然成比例）</li>
</ul>

<div class="mc-orig-gap"></div>

<div class="mc-orig-words">这里我们叫它<b>缩放</b>，但其他人叫它<b>膨胀、收缩、压缩、放大</b>，甚至<b>扩展</b>！同一个意思，只是叫法不同。</div>

<table style="border: 0; margin: auto;">
<tr>
<td>
<p>要缩放，只需对<i>每一个</i>角这样做：</p>
<ul>
<li>从中心点向这个角画一条线</li>
<li>把这条线的长度增加（或减少）</li>
<li>在新的位置点上一点</li>
</ul>
<p>然后把点连起来，就得到缩放后的图形！</p></td>
<td><img src="/images/geometry/resize.svg" alt="图上缩放的三角形" height="204" width="204"></td>
</tr>
</table>

<h2>自己试试看</h2>

<p>按一下“播放”按钮。</p>
<ul>
<li>如果你想让图形变为原来的<b>两倍</b>大，用 <b>2</b>，</li>
<li>如果你想让图形<b>减半</b>，用 <b>0.5</b></li>
</ul><br>

<div class="mc-mif-widget" data-mif-widget="geom-resize"></div>

<p>也可以试着把图钉放在不同的位置。</p>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=5150&amp;site=1&amp;qs=5150_5151_845_846_2131_2132_3352_3353_3354_3355" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5151&amp;site=1&amp;qs=5150_5151_845_846_2131_2132_3352_3353_3354_3355" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=845&amp;site=1&amp;qs=5150_5151_845_846_2131_2132_3352_3353_3354_3355" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=846&amp;site=1&amp;qs=5150_5151_845_846_2131_2132_3352_3353_3354_3355" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2131&amp;site=1&amp;qs=5150_5151_845_846_2131_2132_3352_3353_3354_3355" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2132&amp;site=1&amp;qs=5150_5151_845_846_2131_2132_3352_3353_3354_3355" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3352&amp;site=1&amp;qs=5150_5151_845_846_2131_2132_3352_3353_3354_3355" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3353&amp;site=1&amp;qs=5150_5151_845_846_2131_2132_3352_3353_3354_3355" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3354&amp;site=1&amp;qs=5150_5151_845_846_2131_2132_3352_3353_3354_3355" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3355&amp;site=1&amp;qs=5150_5151_845_846_2131_2132_3352_3353_3354_3355" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/transformations.html" target="_blank" rel="noopener">变换</a></li>
<li><a href="https://www.mathsisfun.com/geometry/rotation.html" target="_blank" rel="noopener">旋转</a></li>
<li><a href="https://www.mathsisfun.com/geometry/reflection.html" target="_blank" rel="noopener">反射</a></li>
<li><a href="https://www.mathsisfun.com/geometry/translation.html" target="_blank" rel="noopener">平移</a></li>
<li><a href="https://www.mathsisfun.com/geometry/congruent.html" target="_blank" rel="noopener">全等</a></li>
<li><a href="https://www.mathsisfun.com/geometry/similar.html" target="_blank" rel="noopener">相似</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
