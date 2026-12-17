---
id: derivative-applications
title: 导数的应用
faithful: true
seo_title: "用导数求最大值与最小值：二阶导数检验与完整例题"
section: calculus
chapter: derivatives
category: 微积分
level: 高中
summary: "函数的最值出现在图像「变平」的地方，也就是斜率为零、导数为零的地方；再用二阶导数检验判断这是最大值还是最小值。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "一个球被抛到空中，高度 h = 3 + 14t − 5t²，最大高度是多少？"
    answer: "12.8 米（在 t = 1.4 秒时）"
    note: "求导得 h' = 14 − 10t，令它为 0 得 t = 1.4；代入原式得 h = 3 + 19.6 − 9.8 = 12.8。"
  - question: "y = 5x³ + 2x² − 3x 的极大值点和极小值点在哪里？"
    answer: "x = −3/5 是极大值点，x = +1/3 是极小值点"
    note: "y' = 15x² + 4x − 3 的零点是 x = −3/5 与 +1/3；y'' = 30x + 4，在 −3/5 处为 −14 < 0，在 +1/3 处为 +14 > 0。"
  - question: "y = x³ − 6x² + 12x − 5 的极值情况如何？"
    answer: "y' 只有 x = 2 一个零点，而 y'' 在 x = 2 处等于 0，检验失效"
    note: "y' = 3x² − 12x + 12，y'' = 6x − 12；图像在 x = 2 处是拐点（鞍点），不是极值点。"
exercises:
  - kind: concept
    question: "函数在极大值或极小值处，它的图像有什么特点？"
    options:
      - "变平了，斜率为零"
      - "最陡，斜率为无穷大"
      - "断开"
      - "与 y 轴相交"
    answer: 0
    hint: "原页说最大值或最小值总是出现在函数「变平」的地方。"
    note: "图像变平的地方斜率为零，也就是导数为零。"
  - kind: calc
    question: "h = 3 + 14t − 5t² 的导数是 h' = 14 − 10t，令 h' = 0，t 是多少？"
    options:
      - "1.4"
      - "14"
      - "10"
      - "3"
    answer: 0
    hint: "解方程 14 − 10t = 0。"
    note: "10t = 14，所以 t = 14/10 = 1.4。"
  - kind: transfer
    question: "如果一个函数的斜率在 x 处为零，且二阶导数在 x 处小于 0，那么 x 处是？"
    options:
      - "极大值"
      - "极小值"
      - "鞍点"
      - "无法判断"
    answer: 0
    hint: "原页「二阶导数检验」第一条。"
    note: "二阶导数小于 0，说明斜率在减小，是极大值。"
checks:
  - label: "h = 3 + 14t − 5t² 在 t = 1.4 处的斜率 14 − 10t"
    value: "14 - 10*1.4"
    expect: 0
  - label: "t = 1.4 时的高度 3 + 14t − 5t²"
    value: "3 + 14*1.4 - 5*1.4**2"
    expect: 12.8
  - label: "y = 5x³ + 2x² − 3x 的二阶导数在 x = −3/5 处 30x + 4"
    value: "30*(-3/5) + 4"
    expect: -14
  - label: "y = 5x³ + 2x² − 3x 的二阶导数在 x = +1/3 处 30x + 4"
    value: "30*(1/3) + 4"
    expect: 14
  - label: "y = x³ − 6x² + 12x − 5 的一阶导数在 x = 2 处 3x² − 12x + 12"
    value: "3*(2)**2 - 12*2 + 12"
    expect: 0
  - label: "y = x³ − 6x² + 12x − 5 的二阶导数在 x = 2 处 6x − 12"
    value: "6*2 - 12"
    expect: 0
updated: "2026-12-17"
---

<p class="mc-orig-center">函数在什么时候处于高点和低点？微积分可以帮上忙！</p>

<p>最大值是一个高点，最小值是一个低点：</p>

<p class="mc-orig-center"><img src="/images/calculus/function-min-max.svg" alt="函数的局部最小值和最大值" height="190" width="376"></p>

<p>在一个平滑变化的函数中，最大值或最小值总是出现在函数<b>变平</b>的地方（<b>鞍点</b>除外）。</p>

<p><b><i>哪里是平的？</i></b>&nbsp; <span class="mc-orig-large"><a href="https://www.mathsisfun.com/geometry/slope.html" target="_blank" rel="noopener">斜率</a>为零的地方。</span></p>

<p><b><i>哪里斜率是零？</i></b>&nbsp; <span class="mc-orig-large"><a href="https://www.mathsisfun.com/calculus/derivatives-introduction.html" target="_blank" rel="noopener">导数</a>为零的地方。</span></p>

<p>我们直接看一个例子：</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/calculus/quadratic-1b.svg" alt="二次函数图像" height="290" width="170"></p>

<div class="mc-orig-h3">例：一个球被抛到空中。它在任一时刻 t 的高度由下式给出：
<p class="mc-orig-center mc-orig-larger">h = 3 + 14t − 5t<sup>2</sup></p>
<p>它的最大高度是多少？</p>
</div>

<p>&nbsp;</p>
<p>用<b>导数</b>可以求出这个函数的斜率：</p>
<p class="mc-orig-center mc-orig-larger">h' = 0 + 14 − 5(2t)<br>
	= 14 − 10t</p>
<p>（这个导数是怎么求出来的，见本例子下方的说明。）</p>
<p>&nbsp;</p>
<p class="mc-orig-float-rt"><img src="/images/calculus/quadratic-1b-slope.svg" alt="二次函数图像" height="290" width="170"></p>
<p>现在找出<b>斜率是零</b>的时刻：</p>
<div class="mc-orig-so">14 − 10t = 0</div>
<div class="mc-orig-so">10t = 14</div>
<div class="mc-orig-so">t = 14 / 10 = <b>1.4</b></div>
<p>斜率在 <b>t = 1.4 秒</b> 时为零。</p>
<p>那一刻的高度是：</p>
<div class="mc-orig-so">h = 3 + 14×1.4 − 5×1.4<sup>2</sup></div>
<div class="mc-orig-so">h = 3 + 19.6 − 9.8 = <b>12.8</b></div>
<p>所以：</p>
<p class="mc-orig-center mc-orig-larger">最大高度是 <b>12.8 米</b>（在 t = 1.4 秒时）</p>
</div>

<div class="mc-orig-center80">

<h3>导数快速回顾</h3>

<p><a href="https://www.mathsisfun.com/calculus/derivatives-introduction.html" target="_blank" rel="noopener">导数</a>基本上就是求函数的斜率。</p>
<p>在上面的例子中，我们拿到的是：</p>
<p class="mc-orig-center mc-orig-larger">h = 3 + 14t − 5t<sup>2</sup></p>
<p>求出了这个导数：</p>
<p class="mc-orig-center mc-orig-larger">h' = 0 + 14 − 5(2t)<br>
= 14 − 10t</p>
<p class="mc-orig-center">它就是这个函数在任一时刻 <b>t</b> 的<b>斜率</b></p>
<p class="mc-orig-float-rt"><img src="/images/calculus/slope-examples.svg" alt="斜率示例：y=3，斜率=0；y=2x，斜率=2" height="250" width="139"></p>
<p>用的是这些<a href="https://www.mathsisfun.com/calculus/derivatives-rules.html" target="_blank" rel="noopener">求导法则</a>：</p>
<ul>
<li><b>常数</b>（比如 3）的斜率是 0</li>
<li>像 2x 这样的<b>直线</b>斜率是 2，所以 14t 的斜率是 14</li>
<li><b>平方</b>函数 t<sup>2</sup> 的斜率是 2t，所以 5t<sup>2</sup> 的斜率是 5(2t)</li>
<li>然后把它们加起来：<span class="mc-orig-center mc-orig-larger">0 + 14 − 5(2t)</span></li>
</ul>
<div style="clear:both"></div>
</div>

<h2>最小值还是最大值？</h2>

<p>从图像上我们已经看到了，它是<b>最大值</b>！</p>
<p>但除此之外：导数又来救场了。</p>
<p>取<b>斜率的导数</b>（原函数的<a href="https://www.mathsisfun.com/calculus/second-derivative.html" target="_blank" rel="noopener">二阶导数</a>）：</p>
<p class="mc-orig-center mc-orig-larger">14 − 10t 的导数是 <b>−10</b></p>
<p>这意味着斜率在不断变小（每次减 10）：从左往右，斜率一开始是正的（函数上升），经过零（平点），然后变成负的（函数下降）：</p>
<p class="mc-orig-center"><img src="/images/calculus/function-max.svg" alt="斜率先正、再零、后负" height="190" width="376"><br>
斜率不断变小（并且经过 0），意味着这是一个最大值。</p>
<div class="mc-orig-words">
<p>这叫作<b>二阶导数检验</b>。</p>
</div>
<p>在上图中我画出了前后两段的斜率，但实际做检验时，是<b>在斜率等于零的那个点</b>上做：</p>
<div class="mc-orig-center80">

<h3>二阶导数检验</h3>

<p>当函数的<b>斜率在 x 处为零</b>，而<b>x 处的二阶导数</b>是：</p>
<ul>
<li>小于 0，它是局部最大值</li>
<li>大于 0，它是局部最小值</li>
<li>等于 0，则检验失效（不过可能还有别的办法来判断）</li>
</ul>
</div>
<p>&nbsp;</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">二阶导数：</div>
<div class="mc-orig-rt">小于 0 是最大值</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">大于 0 是最小值</div>
</div>

<p>&nbsp;</p>

<div class="mc-orig-example">
<h3>例：求下列函数的极大值和极小值：</h3>

<p class="mc-orig-center mc-orig-larger">y = 5x<sup>3</sup> + 2x<sup>2</sup> − 3x</p>
<p>它的导数（斜率）是：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>y = 15x<sup>2</sup> + 4x − 3</p>
<p>这是一个<a href="https://www.mathsisfun.com/algebra/quadratic-equation.html" target="_blank" rel="noopener">二次式</a>，它的零点是：</p>
<ul>
<li>x = −3/5</li>
<li>x = +1/3</li>
</ul>
<p>它们会是极大值还是极小值？（先别看图像！）</p>
<p>&nbsp;</p>
<p><a href="https://www.mathsisfun.com/calculus/second-derivative.html" target="_blank" rel="noopener">二阶导数</a>是 <b>y'' = 30x + 4</b></p>
<p>在 x = −3/5 处：</p>
<div class="mc-orig-so">y'' = 30(−3/5) + 4 = −14</div>
<div class="mc-orig-so">它小于 0，所以 −3/5 是局部最大值</div>
<p>在 x = +1/3 处：</p>
<div class="mc-orig-so">y'' = 30(+1/3) + 4 = +14</div>
<div class="mc-orig-so">它大于 0，所以 +1/3 是局部最小值</div>
<p>（现在可以看图像了。）</p>
<p class="mc-orig-center"><img src="/images/calculus/5x3-2x2-3x.gif" alt="5x^3 2x^2 3x" height="199" width="196"></p>
</div>

<h2>名词</h2>

<div class="mc-orig-words">
<p>高点叫作<b>最大值</b>（复数 <i><b>maxima</b></i>）。</p>
<p>低点叫作<b>最小值</b>（复数 <i><b>minima</b></i>）。</p>
<p>最大值或最小值的统称是<b>极值</b>（复数 <b>extrema</b>）。</p>
<p>当别处可能有更高（或更低）的点，但附近没有时，我们说<b>局部</b>最大值（或最小值）。</p>
</div>

<h2>再来一个例子</h2>

<div class="mc-orig-example">
<h3>例：求下列函数的极大值和极小值：</h3>

<p class="mc-orig-center mc-orig-larger">y = x<sup>3</sup> − 6x<sup>2</sup> + 12x − 5</p>
<p>它的导数是：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>y = 3x<sup>2</sup> − 12x + 12</p>
<p>这是一个<a href="https://www.mathsisfun.com/algebra/quadratic-equation.html" target="_blank" rel="noopener">二次式</a>，只有一个零点 <b>x = 2</b></p>
<p>它是最大值还是最小值？</p>
<p>&nbsp;</p>
<p><a href="https://www.mathsisfun.com/calculus/second-derivative.html" target="_blank" rel="noopener">二阶导数</a>是 <b>y'' = 6x − 12</b></p>
<p>在 x = 2 处：</p>
<div class="mc-orig-so">y'' = 6(2) − 12 = 0</div>
<div class="mc-orig-so">它等于 0，所以检验失效</div>
<p>原因在这里：</p>
<p class="mc-orig-center"><img src="/images/calculus/x3-6x2-12x-5.gif" alt="x^3 6x^2 12x 5" height="207" width="171"></p>
<p>它是一个<a href="https://www.mathsisfun.com/calculus/inflection-points.html" target="_blank" rel="noopener">拐点</a>（「鞍点」）……斜率确实变成了零，但它既不是最大值也不是最小值。</p>
</div>

<p>&nbsp;</p>

<h2>必须可导</h2>

<p>还有一个重要的技术问题：</p>
<p>函数必须是<b><a href="https://www.mathsisfun.com/calculus/differentiable.html" target="_blank" rel="noopener">可导</a></b>的（导数在定义域的每一点都必须存在）。</p>

<div class="mc-orig-example">
<h3>例：函数 f(x) = |x|（<a href="https://www.mathsisfun.com/sets/function-absolute-value.html" target="_blank" rel="noopener">绝对值</a>）怎么样？</h3>

<table style="border: 0; margin:auto;">
<tr>
<td>&nbsp;</td>
<td>|x| 长这样：</td>
<td>&nbsp;</td>
<td><img src="/images/sets/function-absolute.svg" alt="绝对值函数" height="241" width="241"></td>
</tr>
</table>

<p>在 x=0 处它有一个尖点！</p>
<p>事实上它在这一点不可导（在<a href="https://www.mathsisfun.com/calculus/differentiable.html" target="_blank" rel="noopener">可导</a>那一页有说明）。</p>
<p>所以绝对值函数不能使用求导的方法。</p>
</div>

<p>函数还必须<a href="https://www.mathsisfun.com/calculus/continuity.html" target="_blank" rel="noopener">连续</a>，但凡是可导的函数也一定连续，所以这一点已经满足了。</p>
<p>&nbsp;</p>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=8915&amp;site=1&amp;qs=8915_8916_8917_8921_8922_8924_8918_8919_8920_8923" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8916&amp;site=1&amp;qs=8915_8916_8917_8921_8922_8924_8918_8919_8920_8923" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8917&amp;site=1&amp;qs=8915_8916_8917_8921_8922_8924_8918_8919_8920_8923" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8921&amp;site=1&amp;qs=8915_8916_8917_8921_8922_8924_8918_8919_8920_8923" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8922&amp;site=1&amp;qs=8915_8916_8917_8921_8922_8924_8918_8919_8920_8923" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8924&amp;site=1&amp;qs=8915_8916_8917_8921_8922_8924_8918_8919_8920_8923" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8918&amp;site=1&amp;qs=8915_8916_8917_8921_8922_8924_8918_8919_8920_8923" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8919&amp;site=1&amp;qs=8915_8916_8917_8921_8922_8924_8918_8919_8920_8923" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8920&amp;site=1&amp;qs=8915_8916_8917_8921_8922_8924_8918_8919_8920_8923" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8923&amp;site=1&amp;qs=8915_8916_8917_8921_8922_8924_8918_8919_8920_8923" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/calculus/stationary-points.html" target="_blank" rel="noopener">驻点</a></li>
<li><a href="/topics/calculus/">微积分索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/calculus/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：「驻点」本站尚未收录，先打开数学乐原文。</p>
</div>
