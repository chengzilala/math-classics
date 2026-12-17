---
id: trigonometry-intro
title: 三角函数入门
faithful: true
seo_title: "三角函数入门：sin、cos、tan 是什么意思？图文讲解"
section: geometry
chapter: triangles-advanced
category: 几何
level: 高中
summary: "三角函数讲的是三角形里边的比值：正弦、余弦、正切，帮我们求角度和距离。"
interaction: triangle-classify
interaction_note: 拖动三角形的顶点，看三个内角怎样变化。
examples:
  - question: "35° 的正弦值是多少（用 2.8、4.0、4.9 的三角形）？"
    answer: "0.57..."
    note: "sin(35°) = 对边 / 斜边 = 2.8 / 4.9 = 0.57..."
  - question: "斜边是 20 米、仰角是 45°，树有多高？"
    answer: "14.14 米"
    note: "sin(45°) = 0.7071...，对边 = 20 × 0.7071... = 14.14 米。"
  - question: "370° 的余弦是多少？"
    answer: "0.985"
    note: "370° − 360° = 10°，cos(370°) = cos(10°) = 0.985。"
  - question: "−3 弧度的正弦是多少？"
    answer: "−0.141"
    note: "−3 + 2π = 3.283...，sin(−3) = sin(3.283...) = −0.141。"
exercises:
  - kind: concept
    question: "在直角三角形中，sin θ 等于哪两条边的比？"
    options:
      - 对边 ÷ 斜边
      - 邻边 ÷ 斜边
      - 对边 ÷ 邻边
      - 斜边 ÷ 对边
    answer: 0
    hint: 正弦是「对边比斜边」。
    note: "sin = 对边 / 斜边；cos = 邻边 / 斜边；tan = 对边 / 邻边。"
  - kind: calc
    question: "已知 sin(45°) ≈ 0.7071，斜边是 20，对边约是多少？"
    options:
      - "14.14"
      - "20.71"
      - "28.28"
      - "0.71"
    answer: 0
    hint: "对边 = 斜边 × sin(45°)。"
    note: "20 × 0.7071... = 14.142...，约 14.14。"
  - kind: transfer
    question: "一个三角形已知两个角是 76° 和 34°，第三个角 C 是多少？"
    options:
      - "70°"
      - "110°"
      - "90°"
      - "无法确定"
    answer: 0
    hint: "三角形三个内角加起来是 180°。"
    note: "180° − 76° − 34° = 70°。"
checks:
  - label: 35° 的正弦
    value: "sin(35*pi/180)"
    expect: "0.573576436351046"
  - label: 45° 的正弦
    value: "sin(45*pi/180)"
    expect: "0.7071067811865476"
  - label: 树的高度
    value: "20*sin(45*pi/180)"
    expect: "14.142135623730951"
  - label: 370° 的余弦等于 10° 的余弦
    value: "cos(370*pi/180) - cos(10*pi/180)"
    expect: "0"
  - label: 10° 的余弦
    value: "cos(10*pi/180)"
    expect: "0.984807753012208"
  - label: −3 弧度的正弦
    value: "sin(-3)"
    expect: "-0.1411200080598672"
  - label: 三角形缺角 C
    value: "180 - 76 - 34"
    expect: "70"
updated: "2026-12-17"
---

<p class="mc-orig-words"><i><b>三角函数</b>：来自希腊语 trigonon「三角形」+ metron「测量」</i></p>
<p class="mc-orig-center mc-orig-large">想学三角函数吗？这里有一份快速概览。<br>
点链接看更多，或者去<a href="https://www.mathsisfun.com/algebra/trigonometry-index.html" target="_blank" rel="noopener">三角函数目录</a></p>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/triangle-sss.svg" alt="三角形" height="131" width="220"></td>
<td><span class="mc-orig-larger"><b>三角函数</b>……说的全都是<b>三角形</b>。</span></td>
</tr>
</table>
<p class="mc-orig-center">三角函数帮我们求角度和距离，在科学、工程、电子游戏等地方用得很多！</p>

<h2>直角三角形</h2>

<p>最值得关注的三角形是<a href="https://www.mathsisfun.com/right_angle_triangle.html" target="_blank" rel="noopener">直角三角形</a>。直角用角落里的小方块表示：</p>
<p class="mc-orig-center"><img src="/images/adjacent-opposite-hypotenuse.svg" alt="标出对边、邻边和斜边的三角形" height="190" width="326"></p>
<p>另一个角通常标成 <span class="mc-orig-large">θ</span>，于是三条边就叫做：</p>
<ul>
<li><b>邻边</b>：挨着角 <span class="mc-orig-large">θ</span> 的边（adjacent，意思是「相邻」）</li>
<li><b>对边</b>：对着角 <span class="mc-orig-large">θ</span> 的边</li>
<li>最长的那条边是<b>斜边</b></li>
</ul>

<div class="mc-orig-gap"></div>

<div class="mc-orig-fun">

<h3>为什么是直角三角形？</h3>

<p>这个三角形为什么这么重要？</p>
<p>想象一下，我们能量出横向和纵向的距离，却想知道直接走过去的距离和角度：</p>
<p class="mc-orig-center"><img src="/images/trig-why-dist.svg" alt="标出对边、邻边和斜边的三角形" height="163" width="189"></p>
<p>三角函数能找出那个缺少的角度和距离。</p>
<p>又或者，我们知道一个距离和一个角度，需要「把点画到」横向和纵向的位置上：</p>
<p class="mc-orig-center"><img src="/images/trig-why-screen.svg" alt="标出对边、邻边和斜边的三角形" height="149" width="238"></p>
<p>这类问题在工程、电脑动画等地方很常见。</p>
<p>而三角函数能给出答案！</p>
</div>

<h2>正弦、余弦和正切</h2>

<p>三角函数里最主要的是<a href="https://www.mathsisfun.com/sine-cosine-tangent.html" target="_blank" rel="noopener">正弦、余弦和正切</a></p>
<p class="mc-orig-center mc-orig-large">它们就是直角三角形的一条边除以另一条边。</p>
<p>对于任意角「<b><i>θ</i></b>」：</p>
<p class="mc-orig-center"><img src="/images/sin-cos-tan.svg" alt="sin=对边/斜边 cos=邻边/斜边 tan=对边/邻边" height="181" width="468"></p>
<p class="mc-orig-center"><i>（正弦、余弦和正切常缩写为 <span class="mc-orig-large">sin、cos 和 tan</span>。）</i></p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<h3>例子：35° 的正弦是多少？</h3>

<p class="mc-orig-float-lt"><img src="/images/triangle-28-40-49.gif" alt="边长 2.8、4.0、4.9，有一个 35° 角的三角形" height="117" width="159"></p>
<p>用这个三角形（边长只取一位小数）：</p>
<p class="mc-orig-center mc-orig-large">sin(35°) <em>=</em> <span class="mc-orig-intbl"><em>对边</em><strong>斜边</strong></span> <em>=</em> <span class="mc-orig-intbl"><em>2.8</em><strong>4.9</strong></span> <em>=</em> <b>0.57...</b></p>
<div style="clear:both"></div>

</div>

<p>这个三角形可以更大、更小或者转个方向，但<b>那个角永远对应那个比值</b>。</p>
<p>计算器上有 sin、cos 和 tan 可以帮我们，那就来看看怎么用：</p>

<div class="mc-orig-example">
<div class="mc-orig-gap"></div><span class="mc-orig-float-rt"><img src="/images/trig-45-sin.svg" alt="45° 的直角三角形，斜边 20" height="138" width="185"></span>

<h3>例子：这棵树有多高？</h3>

<p>我们够不到树顶，于是往后退开，量出一个角度（用量角器）和一段距离（用激光测距）：</p>
<ul>
<li>我们知道<b>斜边</b></li>
<li>我们想知道<b>对边</b></li>
</ul>
<p><b>正弦</b>就是<b>对边 / 斜边</b>的比值：</p>
<p class="mc-orig-center mc-orig-large">sin(45°) <em>=</em> <span class="mc-orig-intbl"> <em>对边</em> <strong>斜边</strong> </span></p>
<p class="mc-orig-float-lt"><img src="/images/calculator-sin-cos-tan.jpg" alt="计算器上的 sin、cos、tan" height="75" width="118"></p>
<p>拿出计算器，输入「45」，再按「sin」键：</p>
<p class="mc-orig-center mc-orig-large">sin(45°) <em>=</em> <b>0.7071...</b></p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-def">这个 <b>0.7071...</b> 是什么意思？它是边长的比值，也就是说，对边大约是斜边的 <i>0.7071</i> 倍。</div>
<div class="mc-orig-gap"></div>

<p>现在我们可以用 <b>0.7071...</b> 替换 sin(45°)：</p>
<p class="mc-orig-center mc-orig-large"><b>0.7071...</b> <em>=</em> <span class="mc-orig-intbl"> <em>对边</em> <strong>斜边</strong> </span></p>
<p>我们还知道斜边是 <b>20</b>：</p>
<p class="mc-orig-center mc-orig-large">0.7071... <em>=</em> <span class="mc-orig-intbl"> <em>对边</em> <strong><b>20</b></strong></span></p>
<p>要解出来，先两边同乘 20：</p>
<p class="mc-orig-center mc-orig-large">20 × 0.7071... <em>=</em> 对边</p>
<p>最后：</p>
<p class="mc-orig-center mc-orig-large">对边 <em>=</em> <b>14.14m</b>（保留两位小数）</p>
</div>
等你更有经验了，可以像这样快速算出来：

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/trig-45-sin.svg" alt="45° 的直角三角形，斜边 20" height="138" width="185"></p>

<h3>例子：这棵树有多高？</h3>

<div style="clear:both"></div>

<div class="mc-orig-two">
<span class="mc-orig-lt">先写公式：</span><span class="mc-orig-rt">sin(45°) <em>=</em> <span class="mc-orig-intbl"> <em>对边</em> <strong>斜边</strong> </span></span>
<span class="mc-orig-lt">我们知道：</span><span class="mc-orig-rt">0.7071... <em>=</em> <span class="mc-orig-intbl"> <em>对边</em> <strong>20</strong> </span></span>
<span class="mc-orig-lt">交换两边：</span><span class="mc-orig-rt"><span class="mc-orig-intbl"> <em>对边</em> <strong>20</strong> </span> <em>=</em> 0.7071...</span>
<span class="mc-orig-lt">两边同乘 <b>20</b>： </span><span class="mc-orig-rt">对边 <em>=</em> 0.7071... × 20</span>
<span class="mc-orig-lt">计算：</span><span class="mc-orig-rt"><span class="mc-orig-large">对边 <em>=</em> <b>14.14</b><br>
（保留两位小数）</span></span>
</div>

<p class="mc-orig-larger">这棵树高 14.14 米</p>
</div>

<h2>试试正弦、余弦和正切</h2>

<p>玩一会儿（把鼠标四处移动），熟悉不同角度的正弦、余弦和正切值，比如 0°、30°、45°、60° 和 90°。</p>

<div class="mc-mif-widget" data-mif-widget="trig-circle-triangle"></div>

<p>也可以试试 120°、135°、180°、240°、270° 等等，注意按<a href="https://www.mathsisfun.com/data/cartesian-coordinates.html" target="_blank" rel="noopener">笛卡尔坐标</a>的规则，位置可以是<b>正的或负的</b>，所以正弦、余弦和正切也会在正负之间变化。</p>
<p>所以<b>三角函数也和<a href="https://www.mathsisfun.com/geometry/circle.html" target="_blank" rel="noopener">圆</a>有关</b>！</p>
<div style="clear:both"></div>

<p class="mc-orig-float-rt"><img src="/images/unit-circle.svg" alt="单位圆" height="222" width="242"></p>

<h2>单位圆</h2>

<p>你刚才玩的就是<a href="https://www.mathsisfun.com/geometry/unit-circle.html" target="_blank" rel="noopener">单位圆</a>。</p>
<p>它是一个半径为 1、圆心在 0 的圆。</p>
<p>因为半径是 1，所以我们可以直接量出正弦、余弦和正切。</p>
<p>这里可以看到正弦函数是怎样由单位圆画出来的：</p>

<div class="mc-mif-widget" data-mif-widget="trig-circle-sine"></div>

<p><i>注：你可以看看<a href="https://www.mathsisfun.com/algebra/trig-sin-cos-tan-graphs.html" target="_blank" rel="noopener">正弦、余弦和正切画出的漂亮图像</a>。</i></p>

<h2>角度与弧度</h2>

<p>角度可以用<a href="https://www.mathsisfun.com/geometry/degrees.html" target="_blank" rel="noopener">度</a>或<a href="https://www.mathsisfun.com/geometry/radians.html" target="_blank" rel="noopener">弧度</a>表示。这里有几个例子：</p>

<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<td class="mc-orig-simple-table__head" scope="col">角</td>
<td class="mc-orig-simple-table__head" scope="col">度</td>
<td class="mc-orig-simple-table__head" scope="col">弧度</td>
</tr>
<tr style="text-align:center;">
<td style="width:200px;">直角 <img src="/images/symbols/right-angle.svg" alt="直角"></td>
<td style="width:100px;">90°</td>
<td style="width:100px;"><span class="mc-orig-times">π</span>/2</td>
</tr>
<tr style="text-align:center;">
<td style="width:200px;">平角 __</td>
<td style="width:100px;">180°</td>
<td style="width:100px;"><span class="mc-orig-times">π</span></td>
</tr>
<tr style="text-align:center;">
<td style="width:200px;">一整圈 <img src="/images/symbols/circle.svg" alt="圆"></td>
<td style="width:100px;">360°</td>
<td style="width:100px;">2<span class="mc-orig-times">π</span></td>
</tr>
</table>

<h2>重复的规律</h2>

<p>因为角是<b>绕着圆一圈一圈转的</b>，所以正弦、余弦和正切函数<b>每转一整圈就重复一次</b>（见<a href="https://www.mathsisfun.com/algebra/amplitude-period-frequency-phase-shift.html" target="_blank" rel="noopener">振幅、周期、相位偏移与频率</a>）。</p>
<p class="mc-orig-center"><img src="/images/cosine-repeating.svg" alt="余弦每 360 度重复一次" height="156" width="404"></p>
<p>当我们要算一个大于一整圈 360°（2<span class="mc-orig-times">π</span> 弧度）的角的函数值时，就减去足够多的整圈，把它拉回 360°（2<span class="mc-orig-times">π</span> 弧度）以内：</p>

<div class="mc-orig-example">
<h3>例子：370° 的余弦是多少？</h3>

<p>370° 大于 360°，所以我们减去 360°</p>
<p class="mc-orig-center">370° − 360° <em>=</em> 10°</p>
<p class="mc-orig-larger">cos(370°) <em>=</em> cos(10°) <em>=</em> <b>0.985</b>（保留三位小数）</p>
</div>

<p>当角小于零时，就加上整圈。</p>

<div class="mc-orig-example">
<h3>例子：−3 弧度的正弦是多少？</h3>

<p>−3 小于 0，所以我们加上 2<span class="mc-orig-times">π</span> 弧度</p>
<p class="mc-orig-center">−3 + 2<span class="mc-orig-times">π</span> <em>=</em> −3 + 6.283... <em>=</em> 3.283... 弧度</p>
<p class="mc-orig-larger">sin(−3) <em>=</em> sin(3.283...) <em>=</em> <b>−0.141</b>（保留三位小数）</p>
</div>

<h2>解三角形</h2>

<p>三角函数对一般三角形也有用，不只是直角三角形。</p>
<p>它帮我们<a href="https://www.mathsisfun.com/algebra/trig-solving-triangles.html" target="_blank" rel="noopener">解三角形</a>。「解」的意思是找出缺少的边和角。</p>

<div class="mc-orig-example">
<h3>例子：求缺少的角「C」</h3>

<p class="mc-orig-center"><img src="/images/trig-asaex1.gif" alt="三角 ASA 例子" height="125" width="175"></p>
<p>角 <b>C</b> 可以用<a href="https://www.mathsisfun.com/proof180deg.html" target="_blank" rel="noopener">三角形内角和为 180°</a>来求：</p>
<p class="mc-orig-center mc-orig-larger">所以 C <em>=</em> 180° − 76° − 34° <em>=</em> <b>70°</b></p>
</div>

<p>我们也能求缺少的边长。一般规则是：</p>
<p class="mc-orig-center"><b>只要知道三条边或三个角中的任意 3 个，就能求出另外 3 个</b><br>
（只知道三个角的情况除外）</p>
<p class="mc-orig-center mc-orig-large">更多细节见<a href="https://www.mathsisfun.com/algebra/trig-solving-triangles.html" target="_blank" rel="noopener">解三角形</a>。</p>

<h2>其他函数（余切、正割、余割）</h2>

<p>和正弦、余弦、正切类似，还有另外三个<b>三角函数</b>，也是由一条边除以另一条边得到的：</p>
<p class="mc-orig-float-lt"><img src="/images/adjacent-opposite-hypotenuse.svg" alt="标出对边、邻边和斜边的三角形" height="190" width="326"></p>

<table class="mc-orig-center" style="border-spacing: 5px;">
<tr>
<td><div style="text-align: right;">余割函数：</div></td>
<td><b>csc(<i>θ</i>) <em>=</em> 斜边&nbsp;/&nbsp;对边</b></td>
</tr>
<tr>
<td><div style="text-align: right;">正割函数：</div></td>
<td><b>sec(<i>θ</i>) <em>=</em> 斜边&nbsp;/&nbsp;邻边</b></td>
</tr>
<tr>
<td><div style="text-align: right;">余切函数：</div></td>
<td><b>cot(<i>θ</i>) <em>=</em> 邻边&nbsp;/&nbsp;对边</b></td>
</tr>
</table>
<div class="mc-orig-gap"></div>

<h2>三角恒等式与三角形恒等式</h2>

<p>等你的三角函数学得更好了，可以学这些：</p>

<table class="mc-orig-center">
<tr>
<td style="text-align:center;"><img src="/images/triangle-abc.svg" alt="直角三角形" height="109" width="189"></td>
<td><p><a href="https://www.mathsisfun.com/algebra/trigonometric-identities.html" target="_blank" rel="noopener">三角恒等式</a>是对所有<b>直角三角形</b>都成立的等式。</p></td>
</tr>
<tr>
<td style="text-align:center;"><img src="/images/triangle-sss.svg" alt="三角形" height="131" width="220"></td>
<td><p><a href="https://www.mathsisfun.com/algebra/triangle-identities.html" target="_blank" rel="noopener">三角形恒等式</a>是对所有三角形都成立的等式（它们不必有直角）。</p></td>
</tr>
</table>
<div class="mc-orig-gap"></div>

<p class="mc-orig-center">祝你成为三角形（和圆）专家！</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/trigonometry-index.html" target="_blank" rel="noopener">三角函数目录</a></li>
<li><a href="https://www.mathsisfun.com/sine-cosine-tangent.html" target="_blank" rel="noopener">正弦、余弦和正切</a></li>
<li><a href="https://www.mathsisfun.com/geometry/unit-circle.html" target="_blank" rel="noopener">单位圆</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数目录</a></li>
</ul>
</div>
