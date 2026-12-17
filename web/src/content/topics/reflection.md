---
id: reflection
title: 轴对称
faithful: true
seo_title: "轴对称（反射）是什么？镜子线、坐标变化与画法图文讲解"
section: geometry
chapter: coordinates
category: 几何
level: 初中
summary: "反射（轴对称）就是沿一条线把图形翻转：每个点到中央线的距离相同，反射后的图形和原来的图形一样大。"
interaction: quad-shapes
interaction_note: "拖动四边形的顶点，观察图形翻转前后各顶点的位置。"
examples:
  - question: "点 (2, 5) 关于 x 轴反射后的坐标是多少？"
    answer: "(2, −5)"
    note: "关于 x 轴反射时，(x, y) 变成 (x, −y)，所以 2 不变，5 变成 −5。"
  - question: "点 (2, 5) 关于 y 轴反射后的坐标是多少？"
    answer: "(−2, 5)"
    note: "关于 y 轴反射时，(x, y) 变成 (−x, y)，所以 2 变成 −2，5 不变。"
  - question: "一个三角形关于一条线反射后，它的大小会改变吗？"
    answer: "不会改变"
    note: "反射后的图形和原来的图形一样大，只是方向翻转了。"
exercises:
  - kind: concept
    question: "反射时，图形上一点到镜子线的距离，和它反射后的对应点到镜子线的距离是什么关系？"
    options:
      - 相等
      - 前者是后者的 2 倍
      - 前者是后者的一半
      - 无法确定
    answer: 0
    hint: "每个点到中央线的距离都相同。"
    note: "每个点到镜子线的距离，和对应的反射点到镜子线的距离相等。"
  - kind: calc
    question: "点 (3, 4) 关于 x 轴反射后的坐标是多少？"
    options:
      - "(3, −4)"
      - "(−3, 4)"
      - "(−3, −4)"
      - "(4, 3)"
    answer: 0
    hint: "关于 x 轴反射，(x, y) 变成 (x, −y)。"
    note: "x 坐标 3 不变，y 坐标 4 变成 −4，得到 (3, −4)。"
  - kind: transfer
    question: "把点 (2, 5) 关于 x 轴反射，哪个坐标会改变？"
    options:
      - 纵坐标 5
      - 横坐标 2
      - 两个都不变
      - 两个都改变
    answer: 0
    hint: "x 轴是水平的，纵向的距离要翻到相反的一侧。"
    note: "关于 x 轴反射时，(2, 5) 变成 (2, −5)，改变的是纵坐标 5。"
checks:
  - label: 点 (2,5) 关于 x 轴反射后的 y 坐标
    value: "0 - 5"
    expect: "-5"
  - label: 点 (2,5) 关于 y 轴反射后的 x 坐标
    value: "0 - 2"
    expect: "-2"
  - label: 点 (3,4) 关于 x 轴反射后的 y 坐标
    value: "0 - 4"
    expect: "-4"
  - label: 点 (2,5) 到 x 轴的距离
    value: "abs(5)"
    expect: "5"
  - label: 反射后的点 (2,-5) 到 x 轴的距离
    value: "abs(-5)"
    expect: "5"
updated: "2026-12-17"
---

<p class="mc-orig-center">反射无处不在……在镜子里、玻璃里，还有这里的湖水里。<i><br>
……你注意到了什么？</i></p>
<div class="mc-orig-center">
<div class="mc-orig-box-plain"><img src="/images/geometry/reflection-parinacota.jpg" alt="平静湖面上对称的山峰倒影" height="205" width="299"></div>
<div class="mc-orig-box-plain"><img src="/images/geometry/reflection-parinacota1.jpg" alt="用黄线标出的山峰倒影，显示各点到水面线的距离相等" height="205" width="300"></div>
</div>

<p class="mc-orig-center">每个点到中央线的<span class="mc-orig-large">距离都相同！</span></p>
<p class="mc-orig-center"><i>……而且……</i></p>
<p class="mc-orig-center">反射后的图形和原来的图形<span class="mc-orig-large">一样大</span>。</p>
<p>这条中央线叫做<b>镜子线</b>：</p>
<p class="mc-orig-center"><img src="/images/geometry/reflection-ud.svg" alt="一个不对称的图形关于水平镜子线反射" height="171" width="165"></p>
<div class="mc-orig-gap"></div>

<h2>镜子线可以是竖直的吗？</h2>

<p class="mc-orig-float-lt"><img src="/images/geometry/flame-mirror.jpg" alt="把狗脸沿中线竖直镜像，显示对称性" height="214" width="156"></p>
<p>可以。这里我的狗“Flame”展示了一条<b>竖直的镜子线</b>（稍微修了一下照片）。</p>
<div class="mc-orig-center">
<p>事实上，镜子线可以是<b>任何方向</b>。<br>
想象一下把最上面的图朝不同的方向转一转：</p>
<img src="/images/geometry/reflection-lr.svg" alt="一个不对称的图形关于竖直镜子线反射" height="157" width="171"> &nbsp; <img src="/images/geometry/reflection-75.svg" alt="一个不对称的图形关于倾斜镜子线反射" height="152" width="170">
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-center80">
<p class="mc-orig-center"><span class="mc-orig-larger">反射就是沿一条线<b>翻转</b></span><br></p>
</div>

<h3>你可以在这里试着让一些图形关于不同的镜子线反射：</h3>

<div class="mc-mif-widget" data-mif-widget="geom-reflect"></div>

<h2>“我自己该怎么做？”</h2>

<p>只要一步一步来。对图形的<b>每个角</b>：</p>
<div class="mc-orig-box-row">
<div class="mc-orig-box" style="width:31%"><span class="mc-orig-large">1.</span> 量出这个点到镜子线的距离（必须与镜子线成<a href="https://www.mathsisfun.com/rightangle.html" target="_blank" rel="noopener">直角</a>）<br>
<img src="/images/geometry/reflect-step1.jpg" alt="测量图形顶点到镜子线的垂直距离" height="109" width="85"> </div>
<div class="mc-orig-box" style="width:30%"><span class="mc-orig-large">2.</span> 在另一侧量出同样的距离，点上一点。<br>
<img src="/images/geometry/reflect-step2.jpg" alt="在镜子线的另一侧标出完全相同的距离" height="109" width="140"></div>
<div class="mc-orig-box" style="width:30%"><span class="mc-orig-large">3</span>. 然后把新的点连起来！<br>
<img src="/images/geometry/reflect-step3.jpg" alt="把反射后的各顶点连接起来，组成完整的镜像图形" height="99" width="135"></div>
</div>

<div class="mc-orig-tip"><p>量距离时，要沿着与镜子线成 90° 直角的方向直直地量过去。</p></div>

<h2>标记</h2>

<p class="mc-orig-float-rt"><img src="/images/geometry/reflect-labels.gif" alt="三角形 ABC 关于一条线反射后得到三角形 A'B'C'" height="84" width="228"></p>
<p>通常用字母给每个角做标记，并用一个小短撇（叫做 <b>Prime</b>）来标记反射后图形的每个角。</p>
<p>这里，原来的图形是 <b>ABC</b>，反射后的图形是 <b>A'B'C'</b></p>

<h2>一些小窍门</h2>

<div class="mc-orig-tip">
<p>想象一个位于 (2, 5) 的点。如果你把它关于 <b>x 轴</b>（水平的线）反射，哪个坐标会改变？是 2 还是 5？</p>
</div>

<div class="mc-orig-center80">
<p class="mc-orig-float-lt"><img src="/images/geometry/reflect-x.gif" alt="三角形关于 x 轴反射，y 坐标改变符号" height="161" width="150"></p>

<h3>X 轴</h3> 当<b>镜子线是 x 轴</b>时<br>
我们把每个 (x,y) 变成 <b>(x,&minus;y)</b>

<div class="mc-orig-gap"></div>
</div>

<div class="mc-orig-center80">
<p class="mc-orig-float-rt"><img src="/images/geometry/reflect-y.gif" alt="三角形关于 y 轴反射，x 坐标改变符号" height="84" width="228"></p>

<h3>Y 轴</h3>

<p>当<b>镜子线是 y 轴</b>时<br>
我们把每个 (x,y) 变成 <b>(&minus;x,y)</b></p>
</div>

<div class="mc-orig-center80">

<h3>把纸折起来</h3>

<p>当其他办法都不管用时，只要把纸沿着镜子线折起来，然后举起来对着光！</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=6716&amp;site=1&amp;qs=6716_6717_3346_3344_3345_3347_5152_5153_841_842" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6717&amp;site=1&amp;qs=6716_6717_3346_3344_3345_3347_5152_5153_841_842" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3346&amp;site=1&amp;qs=6716_6717_3346_3344_3345_3347_5152_5153_841_842" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3344&amp;site=1&amp;qs=6716_6717_3346_3344_3345_3347_5152_5153_841_842" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3345&amp;site=1&amp;qs=6716_6717_3346_3344_3345_3347_5152_5153_841_842" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3347&amp;site=1&amp;qs=6716_6717_3346_3344_3345_3347_5152_5153_841_842" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5152&amp;site=1&amp;qs=6716_6717_3346_3344_3345_3347_5152_5153_841_842" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5153&amp;site=1&amp;qs=6716_6717_3346_3344_3345_3347_5152_5153_841_842" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=841&amp;site=1&amp;qs=6716_6717_3346_3344_3345_3347_5152_5153_841_842" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=842&amp;site=1&amp;qs=6716_6717_3346_3344_3345_3347_5152_5153_841_842" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/symmetry-reflection.html" target="_blank" rel="noopener">反射对称</a></li>
<li><a href="https://www.mathsisfun.com/geometry/transformations.html" target="_blank" rel="noopener">变换</a></li>
<li><a href="https://www.mathsisfun.com/geometry/rotation.html" target="_blank" rel="noopener">旋转</a></li>
<li><a href="https://www.mathsisfun.com/geometry/translation.html" target="_blank" rel="noopener">平移</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
