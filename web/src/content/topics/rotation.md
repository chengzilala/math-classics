---
id: rotation
title: 旋转
faithful: true
seo_title: "旋转是什么？几何旋转的定义、中心与方向图文讲解"
section: geometry
chapter: coordinates
category: 几何
level: 初中
summary: "旋转就是绕着一个中心转动；中心到图形上任意一点的距离保持不变，每个点都绕中心画出一个圆。"
interaction: quad-shapes
interaction_note: "拖动四边形的顶点，观察图形绕中心转动时大小和形状的变化。"
examples:
  - question: "点 (2, 0) 绕原点逆时针旋转 90° 后，坐标是多少？"
    answer: "(0, 2)"
    note: "逆时针转 90° 时，横坐标 2 变成纵坐标，纵坐标 0 取反号，得到 (0, 2)。"
  - question: "一个图形绕中心旋转 180° 后，它的大小和形状会改变吗？"
    answer: "不会改变"
    note: "旋转只改变方向，图形的大小和形状保持完全一样。"
  - question: "把点 (3, 4) 绕原点旋转 180°，新坐标是多少？"
    answer: "(−3, −4)"
    note: "绕原点转 180°，(x, y) 变成 (−x, −y)，所以是 (−3, −4)。"
exercises:
  - kind: concept
    question: "旋转一个图形时，下面哪一项保持不变？"
    options:
      - 大小和形状
      - 图形的方向
      - 每个顶点的坐标
      - 图形所在的位置
    answer: 0
    hint: "旋转只改变方向。"
    note: "旋转会改变图形的方向，但大小和形状完全不变。"
  - kind: calc
    question: "点 (5, 0) 绕原点逆时针旋转 90° 后，坐标是多少？"
    options:
      - "(0, 5)"
      - "(0, −5)"
      - "(−5, 0)"
      - "(5, 5)"
    answer: 0
    hint: "到原点的距离保持 5，逆时针从 x 轴正方向转到 y 轴正方向。"
    note: "逆时针旋转 90° 后，(5, 0) 转到 y 轴正半轴上的 (0, 5)，到原点的距离仍是 5。"
  - kind: transfer
    question: "时钟的指针是绕着什么转动的？"
    options:
      - 钟面的中心
      - 钟面的边缘
      - 指针的尖端
      - 钟面上的任意一点
    answer: 0
    hint: "指针的每个点到中心轴的距离保持不变。"
    note: "时针和分针都绕着钟面的中心旋转，所以每个点都绕中心画出一个圆。"
checks:
  - label: 旋转前 (3,4) 到原点的距离
    value: "sqrt(3**2 + 4**2)"
    expect: "5"
  - label: 逆时针旋转 90° 后 (−4,3) 到原点的距离
    value: "sqrt((-4)**2 + 3**2)"
    expect: "5"
  - label: 旋转 180° 后 (−3,−4) 的 x 坐标
    value: "3*(-1)"
    expect: "-3"
  - label: 旋转 180° 后 (−3,−4) 的 y 坐标
    value: "4*(-1)"
    expect: "-4"
updated: "2026-12-17"
---

<p class="mc-orig-center"><img src="/images/geometry/rotation-fairground.jpg" alt="游乐场的旋转乘骑项目带着乘客绕着高高的中心塔转圈" height="195" width="360"></p>
<p class="mc-orig-largest">旋转就是绕着一个中心转动。</p>
<p>从中心到图形上任意一点的<span class="mc-orig-larger">距离</span>保持不变。</p>
<p>每个点都绕中心画出一个<b>圆</b>：</p>

<div class="mc-mif-widget" data-mif-widget="geom-rotate-example"></div>
<div class="mc-orig-gap"></div>

<table style="border: 0; margin: auto;">
<tr>
<td><img src="/images/geometry/rotation2d.gif" alt="一个三角形绕着一个用加号标出的固定点旋转" height="173" width="133"></td>
<td>&nbsp;</td>
<td>这里，一个三角形绕着<br>
标有“+”的那个点旋转</td>
</tr>
</table><br>

<div class="mc-orig-center">
<div class="mc-orig-box-plain"><img src="/images/clocks/clock-c.svg" alt="钟面，时针和分针绕着中央的轴心转动" height="276" width="276"><br>
时钟的指针绕着钟面的中心旋转。</div>
</div>

<h3>自己试试看</h3>

<p>在这里你可以<b>拖动图钉</b>，试试不同的图形：</p>

<div class="mc-mif-widget" data-mif-widget="geom-rotate-drag"></div>
<p>在这里你可以<b>选择一个角度</b>，看看怎样把不同的图形<b>逐点</b>旋转。试着跟上每一次发生的变化：</p>

<div class="mc-mif-widget" data-mif-widget="geom-rotate"></div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-info">
<p>旋转一个图形会改变它的方向，但它的<b>大小和形状完全不变</b>。</p>
<p>另外，旋转中心可以在图形内部、在边上，或者完全在图形外面！</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=6712&amp;site=1&amp;qs=6712_6713_6714_6715_839_840_2133_2134_3340_3341" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6713&amp;site=1&amp;qs=6712_6713_6714_6715_839_840_2133_2134_3340_3341" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6714&amp;site=1&amp;qs=6712_6713_6714_6715_839_840_2133_2134_3340_3341" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6715&amp;site=1&amp;qs=6712_6713_6714_6715_839_840_2133_2134_3340_3341" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=839&amp;site=1&amp;qs=6712_6713_6714_6715_839_840_2133_2134_3340_3341" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=840&amp;site=1&amp;qs=6712_6713_6714_6715_839_840_2133_2134_3340_3341" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2133&amp;site=1&amp;qs=6712_6713_6714_6715_839_840_2133_2134_3340_3341" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2134&amp;site=1&amp;qs=6712_6713_6714_6715_839_840_2133_2134_3340_3341" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3340&amp;site=1&amp;qs=6712_6713_6714_6715_839_840_2133_2134_3340_3341" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3341&amp;site=1&amp;qs=6712_6713_6714_6715_839_840_2133_2134_3340_3341" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/transformations.html" target="_blank" rel="noopener">变换</a></li>
<li><a href="https://www.mathsisfun.com/geometry/reflection.html" target="_blank" rel="noopener">反射</a></li>
<li><a href="https://www.mathsisfun.com/geometry/translation.html" target="_blank" rel="noopener">平移</a></li>
<li><a href="https://www.mathsisfun.com/geometry/symmetry-rotational.html" target="_blank" rel="noopener">旋转对称</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
