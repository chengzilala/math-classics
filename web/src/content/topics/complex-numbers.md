---
id: complex-numbers
title: 复数
faithful: true
seo_title: "复数是什么？a + bi、虚数单位 i、共轭、复数的加减乘除图文讲解"
section: numbers
chapter: number-systems
category: 数
level: 高中
summary: "复数是实数与虚数的组合，形如 a + bi，其中 i = √−1。"
interaction: counting-line
interaction_note: "复数的实部和虚部都可以在复平面上找到对应位置。"
examples:
  - question: "3 + 2i 的实部和虚部各是多少？"
    answer: "实部 3，虚部 2"
    note: "在 a + bi 里，a 是实部，b 是虚部。"
  - question: "(3 + 2i) + (1 + 7i) 等于多少？"
    answer: "4 + 9i"
    note: "实部相加 3 + 1 = 4，虚部相加 2i + 7i = 9i。"
  - question: "(3 + 2i)(1 + 7i) 等于多少？"
    answer: "−11 + 23i"
    note: "用 FOIL：3 + 21i + 2i + 14i² = 3 + 23i − 14 = −11 + 23i。"
  - question: "3 + 4i 的模 |z| 是多少？"
    answer: "5"
    note: "|z| = √(3² + 4²) = √25 = 5。"
  - question: "5 − 3i 的共轭复数是什么？"
    answer: "5 + 3i"
    note: "共轭就是把中间的符号变号。"
exercises:
  - kind: concept
    question: "复数 z = a + bi 里，虚数单位 i 等于什么？"
    options:
      - "√−1"
      - "−1"
      - "√1"
      - "0"
    answer: 0
    hint: "i 的平方等于 −1。"
    note: "i = √−1，所以 i² = −1。"
  - kind: calc
    question: "(3 + 2i) + (1 + 7i) 等于多少？"
    options:
      - "4 + 9i"
      - "4 + 5i"
      - "2 − 5i"
      - "3 + 14i"
    answer: 0
    hint: "实部加实部，虚部加虚部。"
    note: "(3 + 1) + (2 + 7)i = 4 + 9i。"
  - kind: calc
    question: "(3 + 2i)(1 + 7i) 等于多少？"
    options:
      - "−11 + 23i"
      - "3 + 14i"
      - "17 + 23i"
      - "−11 + 19i"
    answer: 0
    hint: "用 (ac − bd) + (ad + bc)i 这条规则。"
    note: "(3×1 − 2×7) + (3×7 + 2×1)i = −11 + 23i。"
  - kind: transfer
    question: "(2 + 3i) ÷ (4 − 5i) 等于多少？"
    options:
      - "−7/41 + (22/41)i"
      - "−7/41 − (22/41)i"
      - "7/41 + (22/41)i"
      - "(2 + 3i)(4 + 5i)"
    answer: 0
    hint: "上下同乘以分母的共轭 4 + 5i。"
    note: "上面得 −7 + 22i，下面得 4² + 5² = 41，所以是 −7/41 + (22/41)i。"
checks:
  - label: i 的平方
    value: "I**2"
    expect: "-1"
  - label: 复数相加
    value: "(3 + 2*I) + (1 + 7*I)"
    expect: "4 + 9*I"
  - label: 复数相加（第二例）
    value: "(3 + 5*I) + (4 - 3*I)"
    expect: "7 + 2*I"
  - label: 复数相乘
    value: "(3 + 2*I)*(1 + 7*I)"
    expect: "-11 + 23*I"
  - label: (1 + i) 的平方
    value: "(1 + I)**2"
    expect: "2*I"
  - label: 3 + 4i 的模
    value: "abs(3 + 4*I)"
    expect: "5"
  - label: 共轭相乘
    value: "(4 - 5*I)*(4 + 5*I)"
    expect: "41"
  - label: 复数除法
    value: "(2 + 3*I)/(4 - 5*I)"
    expect: "-7/41 + 22*I/41"
  - label: 3 + 4i 的辐角
    value: "atan(4/3)"
    expect: "0.9272952180016122"
updated: "2026-12-17"
---

<p class="mc-orig-center"><img src="/images/numbers/complex-example.svg" alt="复数 7 + 3i：实部是 7，虚部是 3i" height="58" width="157"> <i><br>
一个复数</i></p>

<div class="mc-orig-def">
<p class="mc-orig-center">复数是一个<br>
<b>实数</b>与一个<b>虚数</b>的组合</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-words">
<p class="mc-orig-large"><a href="https://www.mathsisfun.com/numbers/real-numbers.html" target="_blank" rel="noopener">实数</a>是像这样的数：</p>
<div class="mc-orig-box-row mc-orig-large">
<div class="mc-orig-box">1</div>
<div class="mc-orig-box">12.38</div>
<div class="mc-orig-box">−0.8625</div>
<div class="mc-orig-box">3/4</div>
<div class="mc-orig-box">√2</div>
<div class="mc-orig-box">1998</div>
</div>
<p>几乎你能想到的任何数都是实数！</p>
</div>

<div class="mc-orig-words">
<p class="mc-orig-large"><a href="https://www.mathsisfun.com/numbers/imaginary-numbers.html" target="_blank" rel="noopener">虚数</a>——<b>平方</b>之后得到<b>负数</b>的数。</p>
<p>通常这不会发生，因为：</p>
<ul>
<li>当我们把一个正数<a href="https://www.mathsisfun.com/square-root.html" target="_blank" rel="noopener">平方</a>时，得到的是正数；</li>
<li>当我们把一个负数平方时，得到的也是正数（因为<a href="https://www.mathsisfun.com/multiplying-negatives.html" target="_blank" rel="noopener">负乘负得正</a>），例如 <b>−2 × −2 = +4</b></li>
</ul>
<p>不过就想象这样的数存在吧，因为我们需要它。</p>
</div>

<p>我们再详细聊聊虚数……</p>

<div class="mc-orig-def">
<p>「单位」虚数（就像实数里的 <span class="mc-orig-large">1</span>）是 <span class="mc-orig-large">i</span>，它是 −1 的平方根</p>
<p class="mc-orig-center"><img src="/images/numbers/imaginary-square-root.svg" alt="字母 i 等于 −1 的平方根" height="44" width="135"></p>
<p>当我们把 <span class="mc-orig-large">i</span> 平方，就得到 <span class="mc-orig-large">−1</span></p>
<p class="mc-orig-larger mc-orig-center">i<sup>2</sup> = −1</p>
<p>虚数的例子：</p>
<div class="mc-orig-box-row mc-orig-large">
<div class="mc-orig-box">3i</div>
<div class="mc-orig-box">1.04i</div>
<div class="mc-orig-box">−2.8i</div>
<div class="mc-orig-box">3i/4</div>
<div class="mc-orig-box">(√2)i</div>
<div class="mc-orig-box">1998i</div>
</div>
<p>我们一直留着那个小小的「i」，来提醒我们它还要乘以 √−1</p>
<div class="mc-orig-headsup">
<p><b>要小心！</b>虽然我们写作 <b>i = √−1</b>，但标准的平方根法则（比如 √a × √b = √(ab)）对负数并不成立。</p>
<p>最稳妥的做法是直接用 <b>i<sup>2</sup> = −1</b> 这条法则。</p>
</div>
</div>

<h2>复数</h2>

<p>当我们把一个实数和一个虚数组合在一起，就得到一个<b>复数</b>：</p>
<p class="mc-orig-center"><img src="/images/numbers/complex-number.svg" alt="公式 a + bi：a 是实部，bi 是虚部" height="80" width="290"></p>

<h3>例子：</h3>
<div class="mc-orig-box-row mc-orig-large">
<div class="mc-orig-box">1 + i</div>
<div class="mc-orig-box">39 + 3i</div>
<div class="mc-orig-box">0.8 − 2.2i</div>
<div class="mc-orig-box">−2 + <span class="mc-orig-times">π</span>i</div>
<div class="mc-orig-box">√2 + i/2</div>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-center80">
<h3>一个数能是两个数的组合吗？</h3>
<p class="mc-orig-float-rt"><img src="/images/fractions/pizza-3-8.svg" alt="8 块中剩下 3 块的披萨" height="90" width="90"></p>
<p>我们能用一个数由另外两个数组成吗？当然可以！</p>
<p>我们一直在用<a href="https://www.mathsisfun.com/fractions.html" target="_blank" rel="noopener">分数</a>这么做。分数 <span class="mc-orig-f"><u>3</u><em>8</em></span> 就是一个由 3 和 8 组成的数。我们知道它的意思是「8 等份中的 3 份」。</p>
<p>而复数其实也就是<b>两个数加在一起</b>（一个实数和一个虚数）。</p>
</div>

<h2>任意一部分都可以是 0</h2>

<p>所以，一个复数有一个实部和一个虚部。</p>
<p>但任意一部分都可以是 <b>0</b>，所以 <span class="mc-orig-large">所有实数和虚数也都是复数</span>。</p>
<div class="mc-orig-simple-table">
<table class="mc-orig-center">
<tr>
<th style="width: 120px;" scope="col">复数</th>
<th style="width: 120px;" scope="col">实部</th>
<th style="width: 120px;" scope="col">虚部</th>
<th scope="col">&nbsp;</th>
</tr>
<tr>
<td style="width:120px;">3 + 2<span class="mc-orig-large">i</span></td>
<td style="width:120px;">3</td>
<td style="width:120px;">2</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="width:120px;">5</td>
<td style="width:120px;">5</td>
<td style="width:120px;"><b>0</b></td>
<td>纯实数</td>
</tr>
<tr>
<td style="width:120px;">−6i</td>
<td style="width:120px;"><b>0</b></td>
<td style="width:120px;">−6</td>
<td>纯虚数</td>
</tr>
</table>
</div>

<h2>很复杂吗？</h2>

<div class="mc-orig-words">
<p class="mc-orig-float-rt"><img src="/images/numbers/building-complex.jpg" alt="建筑群" height="151" width="150"></p>
<p>「复数（complex）」<b>并不</b>是「复杂（complicated）」的意思。</p>
<p>它的意思是：两种数——实数和虚数——合在一起组成一个<b>复合体（complex）</b>，就像一座建筑群（building complex，几栋连在一起的楼）一样。</p>
</div>

<h2>直观解释</h2>

<p>你知道数轴是怎么向<b>左右</b>延伸的吧？</p>
<p>那我们就让虚数向<b>上下</b>延伸：</p>
<p class="mc-orig-center"><img src="/images/algebra/complex-plane.svg" alt="复平面" height="250" width="250"><br>
<br>
我们就得到了<a href="https://www.mathsisfun.com/algebra/complex-plane.html" target="_blank" rel="noopener">复平面</a></p>
<p>现在，一个复数可以表示成一个点：</p>
<p class="mc-orig-center"><img src="/images/algebra/complex-plane-3-4i.svg" alt="复平面网格上标出点 3 + 4i：向右 3 格、向上 4 格" height="332" width="332"><br>
复数 3 + 4<b>i</b></p>

<h2>性质</h2>

<p>字母 <b>z</b> 常用来表示一个复数：</p>
<p class="mc-orig-center mc-orig-large mc-orig-larger">z = a + bi</p>
<ul>
<li><b>z</b> 是一个复数</li>
<li><b>a</b> 和 <b>b</b> 是<a href="https://www.mathsisfun.com/numbers/real-numbers.html" target="_blank" rel="noopener">实数</a></li>
<li><b>i</b> 是单位虚数 = √−1</li>
</ul>
<p>我们用 <b>Re</b> 和 <b>Im</b> 来表示实部和虚部，像这样：</p>
<p class="mc-orig-center mc-orig-larger">Re(z) = a<br>
Im(z) = b</p>
<p><b>z</b> 的<a href="https://www.mathsisfun.com/algebra/conjugate.html" target="_blank" rel="noopener">共轭</a>（把中间的符号变号）用一个星号表示：</p>
<p class="mc-orig-center mc-orig-larger">z<sup>*</sup> = a − bi</p>
<p>我们也可以用角度和距离来表示（叫做<b>极坐标形式</b>）：</p>
<p class="mc-orig-center"><img src="/images/algebra/complex-plane-3-4i-polar.svg" alt="复平面：3+4i 的极坐标是距离 5、角度 0.927" height="332" width="332"></p>
<p>所以复数 <b>3 + 4i</b> 也可以表示成<b>距离 5</b> 和<b>角度 0.927 弧度</b>。要在两种形式之间转换，请用<a href="https://www.mathsisfun.com/polar-cartesian-coordinates.html" target="_blank" rel="noopener">直角坐标与极坐标的转换</a>。</p>
<p><b>z</b> 的大小（模）是：</p>
<p class="mc-orig-center mc-orig-larger">|z| = √(a<sup>2</sup> + b<sup>2</sup>)</p>
<p><b>z</b> 的角度，也叫 <b>Arg(z)</b>，是：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">Arg(z) = tan<sup>-1</sup>(b/a)</span><br>
（其中 a&gt;0）</p>

<div class="mc-orig-example">
<h3>例子：<b>z = 3 + 4i</b></h3>
<div class="mc-orig-float-rt"><img src="/images/algebra/complex-plane-arg.svg" alt="复平面上的 z=3+4i" height="297" width="297"></div>
<ul class="mc-orig-disc">
<li><b>z</b> 是一个复数</li>
<li>3 和 4 是实数</li>
<li>Re(z) = 3</li>
<li>Im(z) = 4</li>
<li>|z|&nbsp;= √(3<sup>2</sup> + 4<sup>2</sup>) = 5</li>
<li>Arg(z) = tan<sup>-1</sup>(4/3) = 0.927... 弧度</li>
<li>z<sup>*</sup> = 3 − 4i</li>
</ul>
</div>

<h2>加法</h2>

<p>两个复数相加，就是把各自的每一部分分别相加：</p>
<p class="mc-orig-center mc-orig-larger">(a+b<b>i</b>) + (c+d<b>i</b>) = (a+c) + (b+d)<b>i</b></p>

<div class="mc-orig-example">
<h3>例子：把复数 <b>3 + 2<i>i</i></b> 和 <b>1 + 7<i>i</i></b> 相加</h3>
<ul>
<li>把实数相加，然后</li>
<li>把虚数相加：</li>
</ul>
<p class="mc-orig-center">(3 + 2<span class="mc-orig-large">i</span>) + (1 + 7<span class="mc-orig-large">i</span>)<br>
= 3 + 1 + (2 + 7)<i><b>i</b></i><br>
= 4 + 9<span class="mc-orig-large">i</span></p>
</div>

<p>我们再试一个：</p>

<div class="mc-orig-example">
<h3>例子：把复数 <b>3 + 5<i>i</i></b> 和 <b>4 − 3<i>i</i></b> 相加</h3>
<p class="mc-orig-center">(3 + 5<i><b>i</b></i>) + (4 − 3<i><b>i</b></i>)<br>
= 3 + 4 + (5 − 3)<i><b>i</b></i><br>
= 7 + 2<i><b>i</b></i></p>
<p>在复平面上就是：</p>
<p class="mc-orig-center"><img src="/images/algebra/complex-plane-vector-add.svg" alt="复平面上的向量加法" height="187" width="236"></p>
</div>

<h2>乘法</h2>

<p>两个复数相乘：</p>
<p class="mc-orig-center"><b>第一个复数的每一部分</b>都要乘以<br>
<b>第二个复数的每一部分</b></p>
<p>只要用「FOIL」就行，它代表「<b>F</b>irsts、<b>O</b>uters、<b>I</b>nners、<b>L</b>asts」（首项、外项、内项、末项），详见<a href="https://www.mathsisfun.com/algebra/polynomials-multiplying.html" target="_blank" rel="noopener">二项式乘法</a>：</p>
<table style="border: 0; margin:auto;">
<tr>
<td> <img src="/images/algebra/foil-complex.svg" alt="FOIL" height="133" width="238"></td>
<td>
<ul>
<li>首项 Firsts：<b>a × c</b></li>
<li>外项 Outers：<b>a × d<i>i</i></b></li>
<li>内项 Inners：<b>b<i>i</i> × c</b></li>
<li>末项 Lasts：<b>b<i>i</i> × d<i>i</i></b></li>
</ul></td>
</tr>
<tr style="text-align:center;">
<td colspan="2">
<p class="mc-orig-larger">(a+b<i><b>i</b></i>)(c+d<i><b>i</b></i>) = ac + ad<b><i>i</i></b> + bc<b><i>i</i></b> + bd<b><i>i</i><sup>2</sup></b></p></td>
</tr>
</table>
<p>像这样：</p>

<div class="mc-orig-example">
<h3>例子：(3 + 2<span class="mc-orig-large">i</span>)(1 + 7<span class="mc-orig-large">i</span>)</h3>
<div class="mc-orig-two">
<div class="mc-orig-lt">(3 + 2<span class="mc-orig-large">i</span>)(1 + 7<span class="mc-orig-large">i</span>)</div>
<div class="mc-orig-rt">= 3×1 + 3×7<span class="mc-orig-large">i</span> + 2<span class="mc-orig-large">i</span>×1 + 2<span class="mc-orig-large">i</span>×7<span class="mc-orig-large">i</span></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 3 + 21<span class="mc-orig-large">i</span> + 2<span class="mc-orig-large">i</span> + 14<span class="mc-orig-large">i</span><sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 3 + 21<span class="mc-orig-large">i</span> + 2<span class="mc-orig-large">i</span> − 14</div>
<div class="mc-orig-rt" style="grid-column:1 / -1;justify-self:center;text-align:center;color:inherit;font-size:0.95rem;">（因为 i<sup>2</sup> = −1）</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= −11 + 23<span class="mc-orig-large">i</span></div>
</div>
</div>

<p>还有这个：</p>

<div class="mc-orig-example">
<h3>例子：(1 + <span class="mc-orig-large">i</span>)<sup>2</sup></h3>
<div class="mc-orig-two">
<div class="mc-orig-lt">(1 + <span class="mc-orig-large">i</span>)(1 + <span class="mc-orig-large">i</span>)</div>
<div class="mc-orig-rt">= 1×1 + 1×<span class="mc-orig-large">i</span> + 1×<span class="mc-orig-large">i</span> + <span class="mc-orig-large">i</span><sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 1 + 2<span class="mc-orig-large">i</span> − 1</div>
<div class="mc-orig-rt" style="grid-column:1 / -1;justify-self:center;text-align:center;color:inherit;font-size:0.95rem;">（因为 i<sup>2</sup> = −1）</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 0 + 2<span class="mc-orig-large">i</span></div>
</div>
</div>

<h3>不过还有更快的办法！</h3>

<p>用这条规则：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">(a+b<b>i</b>)(c+d<b>i</b>) = (ac−bd) + (ad+bc)<b>i</b></span></p>

<div class="mc-orig-example">
<p>例子：(3 + 2<span class="mc-orig-large">i</span>)(1 + 7<span class="mc-orig-large">i</span>) = (3×1 − 2×7) + (3×7 + 2×1)<span class="mc-orig-large">i</span> = −11 + 23<span class="mc-orig-large">i</span></p>
</div>

<h3>为什么这条规则成立？</h3>

<p>它其实只是「FOIL」稍微整理了一下：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">从下式开始：</div>
<div class="mc-orig-rt">(a+b<b>i</b>)(c+d<b>i</b>)</div>
<div class="mc-orig-lt">FOIL 法：</div>
<div class="mc-orig-rt">ac + ad<b>i</b> + bc<b>i</b> + bd<b>i</b><sup>2</sup></div>
<div class="mc-orig-lt"><b>i</b><sup>2</sup> = −1：</div>
<div class="mc-orig-rt">ac + ad<b>i</b> + bc<b>i</b> − bd</div>
<div class="mc-orig-lt">合并同类项：</div>
<div class="mc-orig-rt">(ac − bd) + (ad + bc)<b>i</b></div>
</div>
<p>于是我们就得到了 <span class="mc-orig-large">(ac − bd) + (ad + bc)<b>i</b> </span> 这个规律。</p>
<p>这条规则当然更快，但要是忘了，只要记住 FOIL 法就行。</p>

<h3>我们来试试 <b>i<sup>2</sup></b></h3>

<p>就图个好玩，我们用这个方法算算 <span class="mc-orig-large">i<sup>2</sup></span></p>

<div class="mc-orig-example">
<h3>例子：i<sup>2</sup></h3>
<p>我们可以把 <span class="mc-orig-larger">i</span> 写成带实部和虚部的形式：<span class="mc-orig-larger">0 + i</span></p>
<div class="mc-orig-two">
<div class="mc-orig-lt">i<sup>2</sup></div>
<div class="mc-orig-rt">= (0 + i)<sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= (0 + i)(0 + i)</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= (0×0 − 1×1) + (0×1 + 1×0)<b>i</b></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= −1 + 0<b>i</b></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt"><span class="mc-orig-larger">= <b>−1</b></span></div>
</div>
</div>

<p>这和 <span class="mc-orig-large">i<sup>2</sup> = −1</span> 的定义正好吻合</p>
<p>所以一切都配合得非常好！</p>
<p>更多内容请看<a href="https://www.mathsisfun.com/algebra/complex-number-multiply.html" target="_blank" rel="noopener">复数乘法</a>。</p>

<h2>共轭</h2>

<p>过一会儿我们就要用到共轭了！</p>
<p><a href="https://www.mathsisfun.com/algebra/conjugate.html" target="_blank" rel="noopener">共轭</a>就是<b>把中间的符号变号</b>，像这样：</p>
<p class="mc-orig-center"><img src="/images/numbers/complex-conjugate.svg" alt="复共轭" height="92" width="264"></p>
<p>共轭可以用一个小星号表示，也可以在它上面画一条横线：</p>

<div class="mc-orig-example">
<h3>例子：</h3>
<p class="mc-orig-center"><span class="mc-orig-overline">5 − 3<b>i</b></span> = 5 + 3<b>i</b></p>
</div>

<h2>除法</h2>

<p>共轭可以用来帮助做复数的除法。</p>
<p>诀窍是<b>把上下都乘以</b>分母的<b>共轭</b>。</p>

<div class="mc-orig-example">
<h3>例子：做这个除法：</h3>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>2 + 3<b>i</b></u><em><span class="mc-orig-larger">4 − 5<b>i</b></span></em></span></p>
<p>上下同乘以 <span class="mc-orig-larger">4 − 5<b>i</b></span> 的共轭：</p>
<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>2 + 3<b>i</b></u><em>4 − 5<b>i</b></em></span>×<span class="mc-orig-f"><u>4 + 5<b>i</b></u><em>4 + 5<b>i</b></em></span> = <span class="mc-orig-f"><u>8 + 10<b>i</b> + 12<b>i</b> + 15<b>i</b><sup>2</sup></u><em>16 + 20<b>i</b> − 20<b>i</b> − 25<b>i</b><sup>2</sup></em></span></p>
<p>现在记住 <span class="mc-orig-larger">i<sup>2</sup> = −1</span>，所以：</p>
<p class="mc-orig-center mc-orig-large">= <span class="mc-orig-f"><u>8 + 10<b>i</b> + 12<b>i</b> − 15</u><em>16 + 20<b>i</b> − 20<b>i</b> + 25</em></span></p>
<p>合并同类项（注意分母里 <span class="mc-orig-larger">20<b>i</b> − 20<b>i</b></span> 正好抵消了！）：</p>
<p class="mc-orig-center mc-orig-large">= <span class="mc-orig-f"><u>−7 + 22<b>i</b></u><em>41</em></span></p>
<p>最后，我们应该把答案写回 <span class="mc-orig-larger">a + b<b>i</b></span> 的形式：</p>
<p class="mc-orig-center mc-orig-larger">= <span class="mc-orig-f"><u>−7 </u><em><span class="mc-orig-larger">41</span></em></span> + <span class="mc-orig-f"><u>22</u><em><span class="mc-orig-larger">41</span></em></span><b>i</b></p>
<p>完成！</p>
</div>

<p>是的，是得算一会儿。但它是<b>能做出来</b>的。</p>

<h2>乘以共轭</h2>

<p>不过还有一种更快的方法。</p>
<p>在上面的例子里，分母上发生的事很有意思：</p>
<p class="mc-orig-center mc-orig-large">(4 − 5<b>i</b>)(4 + 5<b>i</b>) = 16 + 20<b>i</b> − 20<b>i</b> − 25<b>i</b><sup>2</sup></p>
<p>中间两项（20<b>i</b> − 20<b>i</b>）抵消了：</p>
<p class="mc-orig-center mc-orig-large">(4 − 5<b>i</b>)(4 + 5<b>i</b>) = 16 − 25<b>i</b><sup>2</sup></p>
<p>又因为 <span class="mc-orig-larger"><b>i</b><sup>2</sup> = −1</span>：</p>
<p class="mc-orig-center mc-orig-large">(4 − 5<b>i</b>)(4 + 5<b>i</b>) = 16 + 25</p>
<p>而 16 和 25 正好（神奇地）是 4 和 5 的平方：</p>
<p class="mc-orig-center mc-orig-large">(4 − 5<b>i</b>)(4 + 5<b>i</b>) = 4<sup>2</sup> + 5<sup>2</sup></p>
<p>结果真是相当简洁。一般的规则是：</p>
<div class="mc-orig-def">
<p class="mc-orig-center"><span class="mc-orig-larger">(a + b<b>i</b>)(a − b<b>i</b>) = a<sup>2</sup></span><span class="mc-orig-larger"> + b<sup>2</sup></span></p>
</div>
<p>做除法的时候，这能帮我们省时间，像这样：</p>

<div class="mc-orig-example">
<h3>例子：我们再试一次</h3>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>2 + 3<b>i</b></u><em><span class="mc-orig-larger">4 − 5<b>i</b></span></em></span></p>
<p>上下同乘以 <span class="mc-orig-larger">4 − 5<b>i</b></span> 的共轭：</p>
<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>2 + 3<b>i</b></u><em>4 − 5<b>i</b></em></span> × <span class="mc-orig-f"><u>4 + 5<b>i</b></u><em>4 + 5<b>i</b></em></span> = <span class="mc-orig-f"><u>8 + 10<b>i</b> + 12<b>i</b> + 15<b>i</b><sup>2</sup></u><em>16 + 25</em></span></p>
<p class="mc-orig-center mc-orig-large">= <span class="mc-orig-f"><u>−7 + 22<b>i</b></u><em>41</em></span></p>
<p>然后写回 <span class="mc-orig-larger">a + b<b>i</b></span> 的形式：</p>
<p class="mc-orig-center mc-orig-larger">= <span class="mc-orig-f"><u>−7 </u><em><span class="mc-orig-larger">41</span></em></span> + <span class="mc-orig-f"><u>22</u><em><span class="mc-orig-larger">41</span></em></span><b>i</b></p>
<p>完成！</p>
</div>

<div class="mc-orig-gap"></div>

<h2>记号</h2>

<p>我们常用 <b>z</b> 表示一个复数，用 <b>Re()</b> 表示实部，用 <b>Im()</b> 表示虚部，像这样：</p>
<p class="mc-orig-center"><img src="/images/numbers/complex-re-im.svg" alt="复数的 Re() 和 Im()" height="85" width="180"></p>
<p>它在复平面上看起来是这样的：</p>
<p class="mc-orig-center"><img src="/images/algebra/complex-plane-z-example.svg" alt="复平面 z 的例子" height="187" width="236"></p>

<div class="mc-orig-gap"></div>

<h2>曼德博集合</h2>

<table style="border: 0; margin:auto;">
<tr>
<td> <img src="/images/numbers/mandelbrot-set.jpg" alt="曼德博集合" height="225" width="300"></td>
<td>
<p>美丽的<a href="https://www.mathsisfun.com/numbers/mandelbrot.html" target="_blank" rel="noopener">曼德博集合</a>（就是这幅图）就是建立在复数之上的。</p>
<p>它是把简单的式子 <b>z</b><sup>2</sup>+<b>c</b>（两个都是复数）一次又一次地代回 <b>z</b>，看会发生什么而画出来的。</p>
<p>颜色表示 <b>z</b><sup>2</sup>+<b>c</b> 增长得有多快，黑色表示它保持在某个范围内。</p></td>
</tr>
<tr>
<td style="text-align:right;">
<p>这是把曼德博集合放大后得到的一幅图</p></td>
<td> <img src="/images/numbers/mandelbroot-zoom-a.jpg" alt="放大的曼德博集合" height="224" width="300"></td>
</tr>
<tr>
<td style="text-align:right;">再看上一幅图的中心，再放大一点：</td>
<td> <img src="/images/numbers/mandelbroot-zoom-b.jpg" alt="进一步放大的曼德博集合" height="224" width="300"></td>
</tr>
</table>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=440&amp;site=1&amp;qs=440_1070_273_1071_1072_443_3991_271_3992_3993" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1070&amp;site=1&amp;qs=440_1070_273_1071_1072_443_3991_271_3992_3993" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=273&amp;site=1&amp;qs=440_1070_273_1071_1072_443_3991_271_3992_3993" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1071&amp;site=1&amp;qs=440_1070_273_1071_1072_443_3991_271_3992_3993" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1072&amp;site=1&amp;qs=440_1070_273_1071_1072_443_3991_271_3992_3993" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=443&amp;site=1&amp;qs=440_1070_273_1071_1072_443_3991_271_3992_3993" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3991&amp;site=1&amp;qs=440_1070_273_1071_1072_443_3991_271_3992_3993" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=271&amp;site=1&amp;qs=440_1070_273_1071_1072_443_3991_271_3992_3993" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3992&amp;site=1&amp;qs=440_1070_273_1071_1072_443_3991_271_3992_3993" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3993&amp;site=1&amp;qs=440_1070_273_1071_1072_443_3991_271_3992_3993" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/sets/number-types.html" target="_blank" rel="noopener">常用数集</a></li>
<li><a href="https://www.mathsisfun.com/algebra/complex-plane.html" target="_blank" rel="noopener">复平面</a></li>
<li><a href="https://www.mathsisfun.com/numbers/mandelbrot.html" target="_blank" rel="noopener">曼德博集合</a></li>
<li><a href="https://www.mathsisfun.com/numbers/complex-number-calculator.html" target="_blank" rel="noopener">复数计算器</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 4 项先打开数学乐原文，后续会逐步补上中文页。</p>
</div>
