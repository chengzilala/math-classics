---
id: circle-area
title: 圆的面积
faithful: true
seo_title: "圆的面积怎么算？公式、计算器与例题图文讲解"
section: geometry
chapter: perimeter-area
category: 几何
level: 小学
summary: "圆的面积 = π × 半径的平方，也可写成 (π/4) × 直径² 或 周长² / 4π。"
interaction: circle-area
interaction_note: 拖动半径的滑块，看圆的周长和面积一起变化（π 取 3.14）。
examples:
  - question: 半径 2 厘米的圆，面积是多少平方厘米（π 取 3.14）？
    answer: "12.56"
    note: 3.14 × 2 × 2 = 12.56 平方厘米。
  - question: 半径 4 厘米的圆，周长是多少厘米（π 取 3.14）？
    answer: "25.12"
    note: 2 × 3.14 × 4 = 25.12 厘米。
  - question: 半径 5 厘米的圆，面积是多少平方厘米（π 取 3.14）？
    answer: "78.5"
    note: 5 × 5 = 25，3.14 × 25 = 78.5 平方厘米。
  - question: 圆的半径从 3 厘米变成 6 厘米，面积变成原来的几倍？
    answer: "4"
    note: 半径变成 2 倍，面积要乘两次 2，变成 4 倍。
exercises:
  - kind: concept
    question: 圆的面积公式是哪一个？
    options:
      - πr²
      - 2πr
      - πr
      - r²
    answer: 0
    hint: 面积带「平方」，周长才是一次。
    note: 2πr 是周长；面积是 πr²，r² 表示 r × r，不要写成 r × 2。
  - kind: calc
    question: 半径 3 厘米的圆，面积是多少平方厘米（π 取 3.14）？
    options:
      - 28.26 平方厘米
      - 18.84 平方厘米
      - 9.42 平方厘米
      - 28.26 厘米
    answer: 0
    hint: 先算 3 × 3，再乘 3.14。
    note: 3 × 3 = 9，3.14 × 9 = 28.26 平方厘米；18.84 是它的周长。
  - kind: transfer
    question: 一个圆的半径变成原来的 2 倍，面积变成原来的几倍？
    options:
      - 4 倍
      - 2 倍
      - 8 倍
      - 不变
    answer: 0
    hint: 面积公式里半径要乘两次。
    note: 新面积 = π × (2r)² = 4 × πr²，所以是原来的 4 倍。
checks:
  - label: 半径 2 的圆面积
    value: "3.14*2*2"
    expect: "12.56"
  - label: 半径 4 的圆周长
    value: "2*3.14*4"
    expect: "25.12"
  - label: 半径 5 的圆面积
    value: "3.14*5*5"
    expect: "78.5"
  - label: 半径翻倍面积变几倍
    value: "(3.14*6*6)/(3.14*3*3)"
    expect: "4"
  - label: 半径 3 的圆面积（保留两位小数）
    value: "3.141592653589793*3**2"
    expect: "28.274333882308138"
  - label: 圆与正方形面积之比 π/4
    value: "3.141592653589793/4"
    expect: "0.7853981633974483"
  - label: 边长 3 的正方形面积
    value: "3**2"
    expect: "9"
  - label: 宽 3 的圆真实面积（π/4 × 3²）
    value: "(3.141592653589793/4)*3**2"
    expect: "7.0685834705770345"
  - label: 直径 0.4 的孔面积（π/4 × 0.4²）
    value: "(3.141592653589793/4)*0.4**2"
    expect: "0.12566370614359172"
updated: "2026-12-17"
---

<p>下面先讲怎样<a href="#how">计算面积</a>，不过先来看看计算器：</p>

<h3>计算器</h3>

<p>输入<a href="https://www.mathsisfun.com/geometry/circle.html" target="_blank" rel="noopener">圆</a>的<b>半径、直径、周长</b>或<b>面积</b>，就能求出另外三个。计算是「实时」完成的：</p>

<div class="mc-mif-widget" data-mif-widget="circle-dia-circ"></div>

<h2 id="how">怎样计算面积</h2>

<p><span class="mc-orig-lt">圆的面积是</span>：</p>
<div class="mc-orig-two"> <span class="mc-orig-lt"><span class="mc-orig-times">π</span>（<a href="https://www.mathsisfun.com/numbers/pi.html" target="_blank" rel="noopener">圆周率</a>）乘半径的<a href="https://www.mathsisfun.com/square-root.html" target="_blank" rel="noopener">平方</a>：</span><span class="mc-orig-rt">A <em>=</em> <span class="mc-orig-times">π</span> r<sup>2</sup></span>
 <span class="mc-orig-lt">或者，当你知道直径时：</span><span class="mc-orig-rt">A <em>=</em> (<span class="mc-orig-times">π</span>/4) × D<sup>2</sup></span>
<span class="mc-orig-lt">或者，当你知道周长时：</span><span class="mc-orig-rt">A <em>=</em> C<sup>2</sup> / 4<span class="mc-orig-times">π</span></span>

</div>

<div class="mc-orig-example">
<h3>例子：半径是 3 米的圆，面积是多少？</h3>

<p class="mc-orig-center"><img src="/images/circle-area-ex.svg" alt="半径 3 的圆" height="119" width="119"></p>
<p class="mc-orig-center">半径 <em>=</em> r <em>=</em> 3</p>
<div class="mc-orig-two"> <span class="mc-orig-lt"><span class="mc-orig-larger">面积</span></span><span class="mc-orig-rt"><span class="mc-orig-larger">= <span class="mc-orig-times">π</span> r<sup>2</sup></span></span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt"><span class="mc-orig-larger">= <span class="mc-orig-times">π</span> × 3<sup>2</sup></span></span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt"><span class="mc-orig-larger">= 3.14159... × (3 × 3)</span></span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt"><span class="mc-orig-larger">= <b>28.27 米<sup>2</sup></b>（保留两位小数）</span></span>
</div>
</div>

<h2>怎样记住它？</h2>

<p class="mc-orig-center"><img src="/images/circle-area-pie-are-squared.svg" alt="圆的面积是 πr²（但派通常是圆的！）" height="199" width="235"><br>
为了帮你记住，可以想「派 是 平方」（Pie Are Squared）<br>
（虽然「派」通常是<i>圆的</i>）</p>

<h2>把圆和正方形比一比</h2>

<p>把圆的面积和正方形比一比，挺有意思的：</p>
<p class="mc-orig-center"><img src="/images/circle-area-vs-square.svg" alt="圆的面积大约是正方形的 80%" height="129" width="264"></p>
<p class="mc-orig-center">一个圆的面积大约是同样宽度的正方形面积的 <b>80%</b>。<br>
实际的值是 (<span class="mc-orig-times">π</span>/4) <em>=</em> 0.785398... <em>=</em> <b>78.5398...%</b></p>
<p class="mc-orig-center">为什么呢？因为正方形的面积是 <b>w<sup>2</sup></b><br>
而圆的面积是 <b>(<span class="mc-orig-times">π</span>/4)</b> <b>× w<sup>2</sup></b></p>

<div class="mc-orig-example">
<h3>例子：把一个正方形和宽 3 米的圆比一比</h3>

<p>正方形的面积 <em>=</em> w<sup>2</sup> <em>=</em> 3<sup>2</sup> = <b>9 米<sup>2</sup></b></p>
<p>圆的面积估计 <em>=</em> 正方形面积的 80% <em>=</em> 9 的 80% <em>=</em> <b>7.2 米<sup>2</sup></b></p>
<p>圆的真实面积 <em>=</em> (<span class="mc-orig-times">π</span>/4) × D<sup>2</sup> <em>=</em> (<span class="mc-orig-times">π</span>/4) × 3<sup>2</sup> = <b>7.07 米<sup>2</sup></b>（保留两位小数）</p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-center">估计的 <b>7.2 米<sup>2</sup></b> 和真实的 <b>7.07 米<sup>2</sup></b> 相差不大</p>
</div>

<h2>一个真实的例子</h2>

<div class="mc-orig-example">
<h3>例子：马克斯正在盖一座房子。第一步是钻孔，然后在孔里灌满混凝土。</h3>

<p>这些孔<b>宽 0.4 米</b>、<b>深 1 米</b>，马克斯每个孔要订多少混凝土？</p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-float-lt"><img src="/images/circle-auger.jpg" alt="圆形螺旋钻" height="154" width="90"></p>
<p>这些孔的（<a href="https://www.mathsisfun.com/geometry/cross-sections.html" target="_blank" rel="noopener">横截面</a>）是圆形的，因为是用螺旋钻钻出来的。</p>
<p>直径是 0.4 米，所以面积是：</p>
<p class="mc-orig-float-rt"><img src="/images/circle-area-ex2.svg" alt="圆的面积例子" height="225" width="143"></p>

<div class="mc-orig-two">
<div class="mc-orig-lt">A</div>
<div class="mc-orig-rt">= (<span class="mc-orig-times">π</span>/4) × D<sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= (3.14159.../4) × 0.4<sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 0.7854... × 0.16</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= <b>0.126 米<sup>2</sup></b>（保留三位小数）</div>
</div>

<p>而且每个孔<b>深 1 米</b>，所以：</p>
<p class="mc-orig-center">体积 <em>=</em> 0.126 米<sup>2</sup> × 1 米 <em>=</em> <b>0.126 米<sup>3</sup></b></p>
<p class="mc-orig-larger">所以马克斯应该为每个孔订 0.126 立方米混凝土。</p>
<div class="mc-orig-gap"></div>
<p>注意：马克斯也可以这样<b>估算</b>面积：</p>

<div class="mc-orig-two">
<div class="mc-orig-lt">算一个正方形孔： </div>
<div class="mc-orig-rt">0.4 × 0.4 <em>=</em> <b>0.16 米<sup>2</sup></b></div>
<div class="mc-orig-lt">取其 80%（用来估算圆）：</div>
<div class="mc-orig-rt">80% × 0.16 米<sup>2</sup> <em>=</em> <b>0.128 米<sup>2</sup></b></div>
<div class="mc-orig-lt">那么 1 米深的孔的体积是：</div>
<div class="mc-orig-rt"><b>0.128 米<sup>3</sup></b></div>
</div>

<p>估得很不错！</p>
</div>

<p>最后，再给你一个有趣的东西：</p>
<p class="mc-orig-center">看看<a href="https://www.mathsisfun.com/geometry/circle-area-lines.html" target="_blank" rel="noopener">用线求圆的面积</a></p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/circle.html" target="_blank" rel="noopener">圆</a></li>
<li><a href="https://www.mathsisfun.com/geometry/circle-area-by-sectors.html" target="_blank" rel="noopener">用扇形求圆的面积</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何目录</a></li>
</ul>
</div>
