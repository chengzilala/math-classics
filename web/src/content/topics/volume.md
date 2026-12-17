---
id: volume
title: 体积
faithful: true
seo_title: "体积是什么？常见立体图形体积公式（球、圆锥、圆柱）图文讲解"
section: geometry
chapter: solids
category: 几何
level: 小学
summary: "体积是一个物体所占的三维空间的大小，也叫容量；常见立体图形的体积用底面积 × 高或专门的公式计算。"
interaction: rect-area
interaction_note: "拖动长方形的顶点改变长和宽，感受面积（相当于底面积乘高求体积的第一步）。"
examples:
  - question: "一个长方体长 10 m、宽 4 m、高 5 m，它的体积是多少？"
    answer: "200 m³"
    note: "体积 = 10 m × 4 m × 5 m = 200 m³。"
  - question: "一个半径 3 的球，它的体积是多少（结果保留 π）？"
    answer: "36π"
    note: "球体积 = 4/3 × π × r³ = 4/3 × π × 27 = 36π。"
  - question: "一个半径 2、高 7 的圆柱，它的体积是多少（结果保留 π）？"
    answer: "28π"
    note: "圆柱体积 = π × r² × h = π × 2² × 7 = 28π。"
  - question: "一个半径 2、高 7 的圆锥，它的体积是多少（结果保留 π）？"
    answer: "28π/3"
    note: "圆锥体积 = 1/3 × π × r² × h = 1/3 × π × 2² × 7 = 28π/3。"
exercises:
  - kind: concept
    question: "体积指的是什么？"
    options:
      - 一个物体所占的三维空间的大小
      - 绕物体边缘一圈的距离
      - 物体表面的总面积
      - 物体最长的一条边
    answer: 0
    hint: "想象一下这个物体里面能装多少水。"
    note: "体积是一个物体所占的三维空间的大小，也叫容量。"
  - kind: calc
    question: "一个长方体长 10 m、宽 4 m、高 5 m，它的体积是多少？"
    options:
      - "200 m³"
      - "19 m³"
      - "100 m³"
      - "200 m²"
    answer: 0
    hint: "长方体体积 = 长 × 宽 × 高。"
    note: "10 × 4 × 5 = 200，单位是立方米（m³）。"
  - kind: transfer
    question: "一个半径 2、高 7 的圆柱，它的体积是多少？"
    options:
      - "28π"
      - "14π"
      - "28π/3"
      - "4π"
    answer: 0
    hint: "圆柱体积 = π × r² × h。"
    note: "π × 2² × 7 = 28π。圆锥的体积才是它的三分之一。"
checks:
  - label: 长 10 宽 4 高 5 的长方体体积
    value: "10*4*5"
    expect: "200"
  - label: 半径 3 的球体积
    value: "4/3*pi*3**3"
    expect: "36*pi"
  - label: 半径 2 高 7 的圆柱体积
    value: "pi*2**2*7"
    expect: "28*pi"
  - label: 半径 2 高 7 的圆锥体积
    value: "1/3*pi*2**2*7"
    expect: "28*pi/3"
  - label: 1 升等于多少立方厘米
    value: "1*1000"
    expect: "1000"
updated: "2026-12-17"
---

<div class="mc-orig-float-lt"><img src="/images/measure/1liter-jug.jpg" alt="一壶水" height="224" width="180"></div>
<p>体积是一个物体所占的三维空间的大小。</p>
<p>想象一下里面能装多少水。</p>
<p>也叫作容量。</p>
<p>用下面的滑块改变体积：</p>
<div style="clear: both;"></div>

<div class="mc-mif-widget" data-mif-widget="geom-volume-demo"></div>

<p>体积的单位包括：</p>
<ul>
	<li><a href="https://www.mathsisfun.com/measure/metric-volume.html" target="_blank" rel="noopener">公制</a>：立方厘米（cm<sup>3</sup>）、立方米（m<sup>3</sup>）、升</li>
	<li><a href="https://www.mathsisfun.com/measure/us-standard-volume.html" target="_blank" rel="noopener">美制</a>：液量盎司、立方英寸、立方英尺、品脱、加仑</li>
</ul>

<div class="mc-orig-example">
	<div class="mc-orig-float-rt"><img src="/images/geometry/cuboid-example.svg" alt="10×4×5 的长方体" height="141" width="206"></div>

<h3>例子：用米（m）来测量：</h3>

<p>这个长方体的体积是 10 m &times; 4 m &times; 5 m = 200 m<sup>3</sup></p>
</div>


<h2>常见立体图形的体积</h2>

<p><a href="https://www.mathsisfun.com/geometry/sphere.html" target="_blank" rel="noopener">球</a>的体积：</p>
<div class="mc-orig-center">
<div class="mc-orig-box mc-orig-large"><img src="/images/geometry/sphere-radius.svg" alt="球的半径" height="180" width="180"><br>
体积 = <span class="mc-orig-intbl"><em>4</em> <strong>3</strong></span> &times; <span class="mc-orig-times">&pi;</span> &times; r<sup>3</sup></div>
</div>

<p>另见<a href="https://www.mathsisfun.com/geometry/sphere-volume-area.html" target="_blank" rel="noopener">球的体积与面积</a>。</p>
<p><a href="https://www.mathsisfun.com/geometry/cone.html" target="_blank" rel="noopener">圆锥</a>的体积：</p>
<div class="mc-orig-center">
<div class="mc-orig-box mc-orig-large"><img src="/images/geometry/cone-dimensions.svg" alt="圆锥尺寸：h = 高，r = 半径，s = 斜边长度" height="226" width="233"><br>
体积 = <span class="mc-orig-intbl"><em>1</em> <strong>3</strong></span> <span class="mc-orig-times"> π</span> × r<sup>2 </sup>× h</div>
</div>

<p><a href="https://www.mathsisfun.com/geometry/cylinder.html" target="_blank" rel="noopener">圆柱</a>的体积：</p>
<div class="mc-orig-center">
<div class="mc-orig-box mc-orig-large"><img src="/images/geometry/cylinder-dimensions.svg" alt="圆柱尺寸：r = 半径，h = 高" height="186" width="215"><br>
体积 = <span class="mc-orig-times">π</span> × r<sup>2 </sup>× h</div>
</div>

<h3>更多！</h3>

<p>还有更多，见<a href="https://www.mathsisfun.com/geometry/common-3d-shapes.html" target="_blank" rel="noopener">常见立体图形</a></p>
<p>&nbsp;</p>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/solid-geometry.html" target="_blank" rel="noopener">立体几何</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
