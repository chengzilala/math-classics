---
id: differentiation-rules
title: 求导法则
faithful: true
seo_title: "求导公式表：常见函数导数、和差积商与链式法则 例子讲解"
section: calculus
chapter: derivatives
category: 微积分
level: 高中
summary: "求导有一套可以照着用的法则：常数、幂、指数、对数、三角函数的导数，加上和差、乘积、商与链式法则。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "sin(x) 的导数是什么？"
    answer: "cos(x)"
    note: "查表即得：sin(x) 的导数是 cos(x)。"
  - question: "x³ 的导数是什么？"
    answer: "3x²"
    note: "用幂法则（n=3）：xⁿ 的导数是 nxⁿ⁻¹，所以是 3x³⁻¹ = 3x²。"
  - question: "5x³ 的导数是什么？"
    answer: "15x²"
    note: "常数乘法法则：5 × 3x² = 15x²。"
exercises:
  - kind: concept
    question: "常数值（比如 3）的斜率（导数）是多少？"
    options:
      - "0"
      - "3"
      - "1"
      - "不存在"
    answer: 0
    hint: "恒为常数的水平线斜率为零。"
    note: "常数值的斜率总是 0，所以常数的导数是 0。"
  - kind: calc
    question: "用幂法则求 x⁴ 的导数。"
    options:
      - "4x³"
      - "x³"
      - "4x⁴"
      - "3x⁴"
    answer: 0
    hint: "把幂 4 乘到前面，幂降 1。"
    note: "xⁿ 的导数是 nxⁿ⁻¹，所以 x⁴ 的导数是 4x³。"
  - kind: transfer
    question: "「乘积法则」说的是什么？"
    options:
      - "fg 的导数是 f g’ + f’ g"
      - "fg 的导数是 f’ g’"
      - "fg 的导数是 f’ + g’"
      - "fg 的导数是 f/g"
    answer: 0
    hint: "表上 Product Rule 一行。"
    note: "乘积法则：fg 的导数是 f g’ + f’ g。"
checks:
  - label: "x³ 的导数在 x=2 处 3x²"
    value: "3*(2)**2"
    expect: 12
  - label: "x²+x³ 的导数在 x=2 处 2x+3x²"
    value: "2*2 + 3*(2)**2"
    expect: 16
  - label: "5z²+z³−7z⁴ 的导数在 z=1 处"
    value: "10*1 + 3*(1)**2 - 28*(1)**3"
    expect: -15
  - label: "cos(x)sin(x) 的导数在 x=0 处 cos²0−sin²0"
    value: "cos(0)**2 - sin(0)**2"
    expect: 1
  - label: "(5x−2)³ 的导数在 x=1 处 15(5x−2)²"
    value: "15*(5*1-2)**2"
    expect: 135
  - label: "sin(x²) 的导数在 x=1 处 2x cos(x²)"
    value: "2*1*cos(1**2)"
    expect: "2*cos(1)"
updated: "2026-12-17"
---

<p class="mc-orig-center"><i><a href="https://www.mathsisfun.com/calculus/derivatives-introduction.html" target="_blank" rel="noopener">导数</a>告诉我们函数在任意一点处的斜率。</i></p>

<p class="mc-orig-float-rt"><img src="/images/calculus/slope-examples.svg" alt="斜率例子：y=3, 斜率=0；y=2x, 斜率=2" height="250" width="139"></p>

<p>有一些<b>法则</b>可以照着用，帮我们求出很多导数。</p>

<p>比如：</p>

<ul>
<li><b>常数</b>值（比如 3）的斜率总是 0</li>
<li><b>直线</b>比如 2x 的斜率是 2，3x 的斜率是 3，依此类推</li>
<li>等等</li>

</ul>

<p>下面是一些有用的法则，能帮你求出许多函数的导数（<a href="#examples">例子在下面</a>）。注意：小撇记号 <span class="mc-orig-hilite">’</span> 表示<b>……的导数</b>，f 和 g 是函数。</p>

<div style="clear:both"></div>

<div class="mc-orig-beach">

<table style="border: 0; margin:auto;">
<tr>
<th scope="col">常见函数</th>
<th scope="col" class="mc-orig-center" width="120">函数<br>
</th>
<th scope="col" class="mc-orig-center" width="120">导数<br>
</th>
</tr>
<tr>
<td>常数</td>
<td style="text-align:center;">c</td>
<td style="text-align:center;">0</td>
</tr>
<tr>
<td>直线</td>
<td style="text-align:center;">x</td>
<td style="text-align:center;">1</td>
</tr>
<tr>
<td>&nbsp;</td>
<td style="text-align:center;">ax</td>
<td style="text-align:center;">a</td>
</tr>
<tr>
<td>平方</td>
<td style="text-align:center;">x<sup>2</sup></td>
<td style="text-align:center;">2x</td>
</tr>
<tr>
<td>平方根</td>
<td style="text-align:center;">√x</td>
<td style="text-align:center;">(½)x<sup>-½</sup></td>
</tr>
<tr>
<td>指数</td>
<td style="text-align:center;">e<sup>x</sup></td>
<td style="text-align:center;">e<sup>x</sup></td>
</tr>
<tr>
<td>&nbsp;</td>
<td style="text-align:center;">a<sup>x</sup></td>
<td style="text-align:center;">ln(a) a<sup>x</sup></td>
</tr>
<tr>
<td>对数</td>
<td style="text-align:center;">ln(x)</td>
<td style="text-align:center;">1/x</td>
</tr>
<tr>
<td>&nbsp;</td>
<td style="text-align:center;">log<sub>a</sub>(x)</td>
<td style="text-align:center;">1 / (x ln(a))</td>
</tr>
<tr>
<td>三角函数（x 以<a href="https://www.mathsisfun.com/geometry/radians.html" target="_blank" rel="noopener">弧度</a>为单位）</td>
<td style="text-align:center;">sin(x)</td>
<td style="text-align:center;">cos(x)</td>
</tr>
<tr>
<td>&nbsp;</td>
<td style="text-align:center;">cos(x)</td>
<td style="text-align:center;">−sin(x)</td>
</tr>
<tr>
<td>&nbsp;</td>
<td style="text-align:center;">tan(x)</td>
<td style="text-align:center;">sec<sup>2</sup>(x)</td>
</tr>
<tr>
<td>反三角函数</td>
<td style="text-align:center;">sin<sup>-1</sup>(x)</td>
<td style="text-align:center;">1/√(1−x<sup>2</sup>)</td>
</tr>
<tr>
<td>&nbsp;</td>
<td style="text-align:center;">cos<sup>-1</sup>(x)</td>
<td style="text-align:center;">−1/√(1−x<sup>2</sup>)</td>
</tr>
<tr>
<td>&nbsp;</td>
<td style="text-align:center;">tan<sup>-1</sup>(x)</td>
<td style="text-align:center;">1/(1+x<sup>2</sup>)</td>
</tr>
<tr>
<td>&nbsp;</td>
<td style="text-align:center;">&nbsp;</td>
<td style="text-align:center;">&nbsp;</td>
</tr>
<tr>
<th scope="col">法则</th>
<th scope="col" class="mc-orig-center">函数<br>
</th>
<th scope="col" class="mc-orig-center">导数<br>
</th>
</tr>
<tr>
<td>乘以常数</td>
<td style="text-align:center;">cf</td>
<td style="text-align:center;">cf’</td>
</tr>
<tr>
<td><a href="https://www.mathsisfun.com/calculus/power-rule.html" target="_blank" rel="noopener">幂法则</a></td>
<td style="text-align:center;">x<sup>n</sup></td>
<td style="text-align:center;">nx<sup>n−1</sup></td>
</tr>
<tr>
<td>和法则</td>
<td style="text-align:center;">f + g</td>
<td style="text-align:center;">f’ + g’</td>
</tr>
<tr>
<td>差法则</td>
<td style="text-align:center;">f − g</td>
<td style="text-align:center;">f’ − g’</td>
</tr>
<tr>
<td><a href="https://www.mathsisfun.com/calculus/product-rule.html" target="_blank" rel="noopener">乘积法则</a></td>
<td style="text-align:center;">fg</td>
<td style="text-align:center;">f g’ + f’ g</td>
</tr>
<tr>
<td>商法则</td>
<td style="text-align:center;">f/g</td>
<td style="text-align:center;"><span class="mc-orig-intbl"><em>f’ g − g’ f</em><strong>g<sup>2</sup></strong></span></td>
</tr>
<tr>
<td>倒数法则</td>
<td style="text-align:center;">1/f</td>
<td style="text-align:center;">−f’/f<sup>2</sup></td>
</tr>
<tr>
<td>&nbsp;</td>
<td style="text-align:center;">&nbsp;</td>
<td style="text-align:center;">&nbsp;</td>
</tr>
<tr>
<td><a href="https://www.mathsisfun.com/calculus/chain-rule.html" target="_blank" rel="noopener">链式法则</a>
（用 ’ 表示）</td>
<td style="text-align:center;">f(g(x))</td>
<td style="text-align:center;">f’(g(x))g’(x)</td>
</tr>
<tr>
<td>链式法则<br>
（写成<a href="https://www.mathsisfun.com/sets/functions-composition.html" target="_blank" rel="noopener">「函数的复合」</a>）</td>
<td style="text-align:center;">f º g</td>
<td style="text-align:center;">(f’ º g) × g’</td>
</tr>
<tr>
<td>链式法则
（用 <span class="mc-orig-intbl">
<em>d</em>
<strong>dx</strong>
</span> 表示）</td>
<td colspan="2" class="mc-orig-center"><span class="mc-orig-intbl">
<em>dy</em>
<strong>dx</strong>
</span> <em>=</em> <span class="mc-orig-intbl">
<em>dy</em>
<strong>du</strong>
</span><span class="mc-orig-intbl">
<em>du</em>
<strong>dx</strong>
</span></td>
</tr>
</table>

<div class="mc-orig-words">

<p>「……的导数」也可以写成 <span class="mc-orig-intbl">
<em>d</em>
<strong>dx</strong>
</span></p>

<p>所以 <span class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl">
<em>d</em>
<strong>dx</strong>
</span>sin(x)</span> 和 <span class="mc-orig-center mc-orig-large">sin(x)’</span> 都表示「sin(x) 的导数」</p>

</div>

</div>

<h2><a name="examples"></a>例子</h2>

<div class="mc-orig-example">
<h3>例：sin(x) 的导数是多少？</h3>

<p>从上面的表里查到它是 <b>cos(x)</b></p>

<p>可以写成：</p>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>sin(x) <em>=</em> cos(x)</p>

<p>或者：</p>

<p class="mc-orig-center mc-orig-large">sin(x)’ <em>=</em> cos(x)</p>

</div>

<h3>幂法则</h3>

<div class="mc-orig-example">
<h3>例：<span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>x<sup>3</sup> 是多少？</h3>

<p>这个问题问的是「x<sup>3</sup> 的导数是多少？」</p>

<p>我们可以用<a href="https://www.mathsisfun.com/calculus/power-rule.html" target="_blank" rel="noopener">幂法则</a>，这里 n=3：</p>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>x<sup>n</sup> <em>=</em> nx<sup>n−1</sup></p>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>x<sup>3</sup> <em>=</em> 3x<sup>3−1</sup> <em>=</em> <b>3x<sup>2</sup></b></p>

<p>（换句话说，x<sup>3</sup> 的导数是 3x<sup>2</sup>）</p>
</div>

<p>所以就是这么简单：</p>

<p class="mc-orig-center"><img src="/images/calculus/power-rule.svg" alt="幂法则 x^3 -> 3x^2" height="107" width="66"><br>
「用幂相乘<br>
再把幂减 1」</p>

<p>它也可以用在这样的情况：</p>

<div class="mc-orig-example">
<h3>例：<span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>(1/x) 是多少？</h3>

<p>1/x 也就是 <b>x<sup>-1</sup></b></p>

<p>对幂法则，这里 n <em>=</em> −1：</p>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>x<sup>n</sup> <em>=</em> nx<sup>n−1</sup></p>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>x<sup>−1</sup> <em>=</em> −1x<sup>−1−1</sup></p>

<p class="mc-orig-center mc-orig-large">= −x<sup>−2</sup></p>

<p class="mc-orig-center mc-orig-large">= <span class="mc-orig-intbl"><em>−1</em><strong>x<sup>2</sup></strong></span></p>

</div>

<p>所以我们刚做的就是：</p>

<p class="mc-orig-center"><img src="/images/calculus/power-rule-1.svg" alt="幂法则 x^-1 -> -x^-2" height="107" width="73"><br>
化简后就是 <b>−1/x<sup>2</sup></b></p>

<h3>乘以常数</h3>

<div class="mc-orig-example">
<h3>例：<span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>5x<sup>3 </sup> 是多少？</h3>

<p class="mc-orig-center mc-orig-large">cf 的导数 <em>=</em> cf’</p>

<p class="mc-orig-center mc-orig-large">5f 的导数 <em>=</em> 5f’</p>

<p>我们知道（由幂法则）：</p>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>x<sup>3</sup> <em>=</em> 3x<sup>3−1</sup> <em>=</em> 3x<sup>2</sup></p>

<p>所以：</p>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>5x<sup>3</sup> <em>=</em> 5<span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>x<sup>3</sup> <em>=</em> 5 × 3x<sup>2</sup> <em>=</em> <b>15x<sup>2</sup></b></p>

</div>

<h3>和法则</h3>

<div class="mc-orig-example">
<h3>例：x<sup>2</sup>+x<sup>3 </sup> 的导数是多少？</h3>

<p>和法则说的是：</p>

<p class="mc-orig-center mc-orig-large">f + g 的导数 <em>=</em> f’ + g’</p>

<p>所以我们可以分别算出每个导数，再把它们加起来。</p>

<p>用幂法则：</p>

<ul>
<li><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>x<sup>2</sup> <em>=</em> 2x</li>
<li><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>x<sup>3</sup> <em>=</em> 3x<sup>2</sup></li>

</ul>

<p>所以：</p>

<p class="mc-orig-center mc-orig-large">x<sup>2</sup> + x<sup>3</sup> 的导数 <em>=</em> <b>2x + 3x<sup>2</sup></b></p>

</div>

<h3>差法则</h3>

<p>我们对哪一个字母求导不一定非得是 <b>x</b>，可以是任何字母。这里就用 <b>v</b>：</p>

<div class="mc-orig-example">
<h3>例：<span class="mc-orig-intbl"><em>d</em><strong>dv</strong></span>(v<sup>3</sup>−v<sup>4</sup>) 是多少？</h3>

<p>差法则说</p>

<p class="mc-orig-center mc-orig-large">f − g 的导数 <em>=</em> f’ − g’</p>

<p>所以我们可以分别算出每个导数，再把它们相减。</p>

<p>用幂法则：</p>

<ul>
<li><span class="mc-orig-intbl"><em>d</em><strong>dv</strong></span>v<sup>3</sup> <em>=</em> 3v<sup>2</sup></li>
<li><span class="mc-orig-intbl"><em>d</em><strong>dv</strong></span>v<sup>4</sup> <em>=</em> 4v<sup>3</sup></li>

</ul>

<p>所以：</p>

<p class="mc-orig-center mc-orig-large">v<sup>3</sup> − v<sup>4</sup> 的导数 <em>=</em> <b> 3v<sup>2</sup> − 4v<sup>3</sup></b></p>

</div>

<h3>和、差、乘以常数与幂法则一起用</h3>

<div class="mc-orig-example">
<h3>例：<span class="mc-orig-intbl"><em>d</em><strong>dz</strong></span>(5z<sup>2</sup> + z<sup>3</sup> − 7z<sup>4</sup>) 是多少？</h3>

<p>用幂法则：</p>

<ul>
<li><span class="mc-orig-intbl"><em>d</em><strong>dz</strong></span>z<sup>2</sup> <em>=</em> 2z</li>
<li><span class="mc-orig-intbl"><em>d</em><strong>dz</strong></span>z<sup>3</sup> <em>=</em> 3z<sup>2</sup></li>
<li><span class="mc-orig-intbl"><em>d</em><strong>dz</strong></span>z<sup>4</sup> <em>=</em> 4z<sup>3</sup></li>

</ul>

<p>所以：</p>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl"><em>d</em><strong>dz</strong></span>(5z<sup>2</sup> + z<sup>3</sup> − 7z<sup>4</sup>) <em>=</em> 5 × 2z + 3z<sup>2</sup> − 7 × 4z<sup>3</sup><br>
= <b>10z + 3z<sup>2</sup> − 28z<sup>3</sup></b></p>

</div>

<div class="mc-orig-gap"></div>

<h3>乘积法则</h3>

<div class="mc-orig-example">
<h3>例：cos(x)sin(x) 的导数是多少？</h3>

<p>乘积法则说：</p>

<p class="mc-orig-center mc-orig-large">fg 的导数 <em>=</em> f g’ + f’ g</p>

<p>在我们这里：</p>

<ul>
<li>f <em>=</em> cos</li>
<li>g <em>=</em> sin</li>

</ul>

<p>我们知道（从上表中）：</p>

<ul>
<li><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>cos(x) <em>=</em> −sin(x)</li>
<li><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>sin(x) <em>=</em> cos(x)</li>

</ul>

<p>所以：</p>

<p class="mc-orig-center mc-orig-large">cos(x)sin(x) 的导数 <em>=</em> cos(x)cos(x) − sin(x)sin(x)<br>
<br>
= <b>cos<sup>2</sup>(x) − sin<sup>2</sup>(x)</b></p>

</div>

<div class="mc-orig-gap"></div>

<h3>商法则</h3>

<p>帮你记住：</p>

<p class="mc-orig-center mc-orig-large">(<span class="mc-orig-intbl"><em>f</em><strong>g</strong></span>)’ <em>=</em> <span class="mc-orig-intbl"><em>gf’ − fg’</em><strong>g<sup>2</sup></strong></span></p>

<p>「高分母」的导数是：</p>

<p class="mc-orig-center"><i><span class="mc-orig-large">「下乘上导，减上乘下导，分数线下一平方」</span></i></p>

<div class="mc-orig-example">
<h3>例：cos(x)/x 的导数是多少？</h3>

<p>在我们这里：</p>

<ul>
<li>f <em>=</em> cos</li>
<li>g <em>=</em> x</li>

</ul>

<p>我们知道（从上表中）：</p>

<ul>
<li>f' <em>=</em> −sin(x)</li>
<li>g' <em>=</em> 1</li>

</ul>

<p>所以：</p>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl"><em>cos(x)</em><strong>x</strong></span> 的导数 <em>=</em> <span class="mc-orig-intbl"><em>下乘上导 − 上乘下导</em><strong>下平方</strong></span></p>

<p class="mc-orig-center mc-orig-large">= <span class="mc-orig-intbl"><em>x(−sin(x)) − cos(x)(1)</em><strong>x<sup>2</sup></strong></span></p>

<p class="mc-orig-center mc-orig-large">= −<span class="mc-orig-intbl"><em>xsin(x) + cos(x)</em><strong>x<sup>2</sup></strong></span></p>

</div>

<div class="mc-orig-gap"></div>

<h3>倒数法则</h3>

<div class="mc-orig-example">
<h3>例：<span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>(1/x) 是多少？</h3>

<p>倒数法则说：</p>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl"><em>1</em><strong>f</strong></span> 的导数 <em>=</em> <span class="mc-orig-intbl"><em>−f’</em><strong>f<sup>2</sup></strong></span></p>

<p><b>这里 f(x)= x，我们知道 f’(x) <em>=</em> 1</b></p>

<p>所以：</p>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl"><em>1</em><strong>x</strong></span> 的导数 <em>=</em> <span class="mc-orig-intbl"><em>−1</em><strong>x<sup>2</sup></strong></span></p>

<p>这上面用幂法则得到的结果是一样的。</p>

</div>

<h3>链式法则</h3>

<div class="mc-orig-example">
<h3>例：<span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>sin(x<sup>2</sup>) 是多少？</h3>

<p><b>sin(x<sup>2</sup>)</b> 由 <b>sin()</b> 和 <b>x<sup>2</sup></b> 组成：</p>

<ul>
<li>f(g) <em>=</em> sin(g)</li>
<li>g(x) <em>=</em> x<sup>2</sup></li>

</ul>

<p>链式法则说：</p>

<p class="mc-orig-center mc-orig-large">f(g(x)) 的导数 <em>=</em> f'(g(x))g'(x)</p>

<p>各自的导数是：</p>

<ul>
<li>f'(g) <em>=</em> cos(g)</li>
<li>g'(x) <em>=</em> 2x</li>

</ul>

<p>所以：</p>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>sin(x<sup>2</sup>) <em>=</em> cos(g(x)) (2x)</p>

<p class="mc-orig-center mc-orig-large">= 2x cos(x<sup>2</sup>)</p>

</div>

<p>链式法则还可以写成另一种形式：<span class="mc-orig-intbl"><em>dy</em><strong>dx</strong></span> <em>=</em> <span class="mc-orig-intbl"><em>dy</em><strong>du</strong></span><span class="mc-orig-intbl"><em>du</em><strong>dx</strong></span></p>

<p>我们用这个公式把上一个例子再算一遍：</p>

<div class="mc-orig-example">
<h3>例：<span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>sin(x<sup>2</sup>) 是多少？</h3>

<p class="mc-orig-center"><span class="mc-orig-intbl"><em>dy</em><strong>dx</strong></span> <em>=</em> <span class="mc-orig-intbl"><em>dy</em><strong>du</strong></span><span class="mc-orig-intbl"><em>du</em><strong>dx</strong></span></p>

<p>令 u <em>=</em> x<sup>2</sup>，于是 y <em>=</em> sin(u)：</p>

<p class="mc-orig-center"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span> sin(x<sup>2</sup>) <em>=</em> <span class="mc-orig-intbl"><em>d</em><strong>du</strong></span>sin(u)<span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>x<sup>2</sup></p>

<p>分别求导：</p>

<p class="mc-orig-center"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span> sin(x<sup>2</sup>) <em>=</em> cos(u) (2x)</p>

<p>代回 u <em>=</em> x<sup>2</sup> 并化简：</p>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span> sin(x<sup>2</sup>) <em>=</em> 2x cos(x<sup>2</sup>)</p>

<p>和之前结果一样（谢天谢地！）</p>

</div>

<p>链式法则再举几个例子：</p>

<div class="mc-orig-example">
<h3>例：<span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>(1/cos(x)) 是多少？</h3>

<p><b>1/cos(x)</b> 由 <b>1/g</b> 和 <b>cos()</b> 组成：</p>

<ul>
<li>f(g) <em>=</em> 1/g</li>
<li>g(x) <em>=</em> cos(x)</li>

</ul>

<p>链式法则说：</p>

<p class="mc-orig-center mc-orig-large">f(g(x)) 的导数 <em>=</em> f’(g(x))g’(x)</p>

<p>各自的导数是：</p>

<ul>
<li>f'(g) <em>=</em> −1/(g<sup>2</sup>)</li>
<li>g'(x) <em>=</em> −sin(x)</li>

</ul>

<p>所以：</p>

<p class="mc-orig-center mc-orig-large">(1/cos(x))’ <em>=</em> <span class="mc-orig-intbl"><em>−1</em><strong>g(x)<sup>2</sup></strong></span>(−sin(x))</p>

<p class="mc-orig-center mc-orig-large"><b>= <span class="mc-orig-intbl"><em>sin(x)</em><strong>cos<sup>2</sup>(x)</strong></span></b></p>

<p>注：<span class="mc-orig-intbl"><em>sin(x)</em><strong>cos<sup>2</sup>(x)</strong></span> 也等于 <span class="mc-orig-intbl"><em>tan(x)</em><strong>cos(x)</strong></span> 或许多其他形式。</p>

</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<h3>例：<span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>(5x−2)<sup>3</sup> 是多少？</h3>

<p>链式法则说：</p>

<p class="mc-orig-center mc-orig-large">f(g(x)) 的导数 <em>=</em> f’(g(x))g’(x)</p>

<p><b>(5x−2)<sup>3</sup></b> 由 <b>g<sup>3</sup></b> 和 <b>5x−2</b> 组成：</p>

<ul>
<li>f(g) <em>=</em> g<sup>3</sup></li>
<li>g(x) <em>=</em> 5x−2</li>

</ul>

<p>各自的导数是：</p>

<ul>
<li>f'(g) <em>=</em> 3g<sup>2</sup>（用幂法则）</li>
<li>g'(x) <em>=</em> 5</li>

</ul>

<p>所以：</p>

<p class="mc-orig-center mc-orig-large"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>(5x−2)<sup>3</sup> <em>=</em> (3g(x)<sup>2</sup>)(5) <em>=</em> 15(5x−2)<sup>2</sup></p>

</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=6800&amp;site=1&amp;qs=6800_6801_6802_6803_6804_6805_6806_6807_6808_6809_6810_6811_6812" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6801&amp;site=1&amp;qs=6800_6801_6802_6803_6804_6805_6806_6807_6808_6809_6810_6811_6812" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6802&amp;site=1&amp;qs=6800_6801_6802_6803_6804_6805_6806_6807_6808_6809_6810_6811_6812" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6803&amp;site=1&amp;qs=6800_6801_6802_6803_6804_6805_6806_6807_6808_6809_6810_6811_6812" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6804&amp;site=1&amp;qs=6800_6801_6802_6803_6804_6805_6806_6807_6808_6809_6810_6811_6812" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6805&amp;site=1&amp;qs=6800_6801_6802_6803_6804_6805_6806_6807_6808_6809_6810_6811_6812" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6806&amp;site=1&amp;qs=6800_6801_6802_6803_6804_6805_6806_6807_6808_6809_6810_6811_6812" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6807&amp;site=1&amp;qs=6800_6801_6802_6803_6804_6805_6806_6807_6808_6809_6810_6811_6812" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6808&amp;site=1&amp;qs=6800_6801_6802_6803_6804_6805_6806_6807_6808_6809_6810_6811_6812" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6809&amp;site=1&amp;qs=6800_6801_6802_6803_6804_6805_6806_6807_6808_6809_6810_6811_6812" target="_blank" rel="noopener">问题10&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6810&amp;site=1&amp;qs=6800_6801_6802_6803_6804_6805_6806_6807_6808_6809_6810_6811_6812" target="_blank" rel="noopener">问题11&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6811&amp;site=1&amp;qs=6800_6801_6802_6803_6804_6805_6806_6807_6808_6809_6810_6811_6812" target="_blank" rel="noopener">问题12&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6812&amp;site=1&amp;qs=6800_6801_6802_6803_6804_6805_6806_6807_6808_6809_6810_6811_6812" target="_blank" rel="noopener">问题13&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="/topics/calculus/derivative-intro/">导数入门</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/calculus/derivatives-introduction.html" target="_blank" rel="noopener">原文↗</a></li>
<li><a href="https://www.mathsisfun.com/calculus/derivatives-partial.html" target="_blank" rel="noopener">偏导数</a></li>
<li><a href="/topics/calculus/">微积分索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/calculus/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：「偏导数」本站尚未收录，先打开数学乐原文。</p>
</div>
