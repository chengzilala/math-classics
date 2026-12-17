---
id: definite-integral
title: 定积分
faithful: true
seo_title: "定积分：上下限、计算步骤、负面积与五条性质"
section: calculus
chapter: integration
category: 微积分
level: 高中
summary: "定积分有起点 a 和终点 b：先求不定积分，再代入 b 减去代入 a；它算的是「x 轴上方面积减去下方面积」。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "∫₁² 2x dx 是多少？"
    answer: "3"
    note: "∫2x dx = x² + C；相减 (2²+C) − (1²+C) = 4 − 1 = 3，常数 C 抵消。"
  - question: "算 ∫₀¹ sin(x) dx 时，为什么直接算 −cos(1) 是错的？"
    answer: "0.460...（要减去 x=0 处的值）"
    note: "正确做法：−cos(1) − (−cos(0)) = −0.540... − (−1) = 0.460...。"
  - question: "y = cos(x) 从 x = 1 到 x = 3 与 x 轴之间的总面积是多少？"
    answer: "1.017..."
    note: "在 x = π/2 处分开算：0.158... + 0.859... = 1.017...。"
exercises:
  - kind: concept
    question: "定积分和不定积分最主要的区别是什么？"
    options:
      - "定积分有起点和终点（上下限 a 和 b）"
      - "不定积分没有积分号"
      - "定积分不需要求不定积分"
      - "定积分的结果一定带有 +C"
    answer: 0
    hint: "原页说 a Definite Integral has start and end values。"
    note: "定积分有上下限 a 和 b，算的是不定积分在 b 处减 a 处的值。"
  - kind: calc
    question: "∫₁² 2x dx 等于多少？"
    options:
      - "3"
      - "4"
      - "1"
      - "2 + C"
    answer: 0
    hint: "不定积分是 x²；算 2² − 1²。"
    note: "2² − 1² = 4 − 1 = 3。"
  - kind: transfer
    question: "当曲线一部分在 x 轴下方时，定积分算出来的是什么？"
    options:
      - "净值：轴上方面积减去轴下方面积"
      - "总的正面积"
      - "总是零"
      - "负无穷"
    answer: 0
    hint: "原页的定义框：∫ₐᵇ f(x) dx = (Area above x axis) − (Area below x axis)。"
    note: "定积分把轴下方的面积当作负的来算，得到「净值」。"
checks:
  - label: "∫₁² 2x dx = 2² − 1²"
    value: "2**2 - 1**2"
    expect: 3
  - label: "∫₀¹ sin(x) dx = −cos(1) − (−cos(0))"
    value: "-cos(1) - (-cos(0))"
    expect: "1 - cos(1)"
  - label: "∫₀.₅¹ cos(x) dx = sin(1) − sin(0.5)"
    value: "sin(1) - sin(0.5)"
    expect: "sin(1) - sin(1/2)"
  - label: "y=cos(x) 从 1 到 3 的总面积 = (1 − sin(1)) + (1 − sin(3))"
    value: "(sin(pi/2) - sin(1)) - (sin(3) - sin(pi/2))"
    expect: "2 - sin(1) - sin(3)"
  - label: "零长度区间 ∫₁¹ 2x dx = 1² − 1²"
    value: "1**2 - 1**2"
    expect: 0
updated: "2026-12-17"
---

<p class="mc-orig-center">你可能想先读<a href="https://www.mathsisfun.com/calculus/integration-introduction.html" target="_blank" rel="noopener">积分入门</a>！</p>

<h2>积分</h2>

<table style="border: 0;">
<tr>
<td><p><a href="https://www.mathsisfun.com/calculus/integration-introduction.html" target="_blank" rel="noopener">积分</a>可以用来求面积、体积、重心以及许多有用的东西。不过它常常被用来求像这样的<b>函数图像下方的面积</b>：</p></td>
<td>&nbsp;</td>
<td><span class="mc-orig-center"><img src="/images/calculus/integral-area.svg" alt="曲线下方涂成蓝色的面积" height="165" width="217"></span></td>
</tr>
<tr>
<td><p>这个面积是把<b>宽度趋近于零</b>的切片加起来（dx）求得的：</p>
<p>而且还有<a href="https://www.mathsisfun.com/calculus/integration-rules.html" target="_blank" rel="noopener">积分法则</a>帮我们得到答案。</p></td>
<td>&nbsp;</td>
<td><img src="/images/calculus/integral-area-dx.svg" alt="曲线下的面积被分成宽 dx 的细长竖条" height="170" width="217"></td>
</tr>
</table>

<h2>记号</h2>

<p class="mc-orig-float-rt"><img src="/images/calculus/integral-notation-1.svg" alt="积分符号后面是被积函数 f(x) 与微分 dx" height="121" width="306"></p>
<p>「积分」的符号是一个漂亮的「S」（代表「Sum」，也就是把切片加起来的意思）：</p>
<p>&nbsp;</p>
<p>在积分符号后面，我们放上想要求积分的函数（称为被积函数）。</p>
<p>最后以 <b>dx</b> 结尾，表示切片沿 x 方向（并且宽度趋近于零）。</p>

<h2>定积分</h2>

<p><b>定积分</b>有起点和终点：换句话说，有一个<b>区间</b> [a, b]。</p>
<p>a 和 b（称为上限、下限或边界）写在「S」的底部和顶部，像这样：</p>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/calculus/integral-definite.svg" alt="定积分记号：积分符号上标 b、下标 a" height="224" width="217"></td>
<td style="width:30px;">&nbsp;</td>
<td><img src="/images/calculus/integral-indefinite.svg" alt="不定积分" height="222" width="217"></td>
</tr>
<tr style="text-align:center;">
<td><b>定</b>积分<br>
（从 <b>a</b> 到 <b>b</b>）</td>
<td>&nbsp;</td>
<td><b>不定</b>积分<br>
（没有具体的上下限）</td>
</tr>
</table>

<p>求定积分的方法是：先算出 <b>a</b> 处和 <b>b</b> 处的<i>不定</i>积分，然后相减：</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/calculus/integral-def-1graph.svg" alt="直线 y=2x 的图像，x=1 到 x=2 之间的面积涂色" height="149" width="107"></p>

<h3>例：</h3>

<div class="mc-orig-center" style="font-size:18px;">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">2</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">1</div>
</div><div class="mc-orig-inttext">2x dx</div>
</div>

<p>题目要我们求的是从 1 到 2、关于 <b>2x</b> dx 的<b>定积分</b></p>
<p>首先，我们要找出<i><b>不定</b></i><b>积分</b>。</p>
<p>用<a href="https://www.mathsisfun.com/calculus/integration-rules.html" target="_blank" rel="noopener">积分法则</a>，我们得到 <b><span style="font-size:150%;">∫</span>2x dx = x<sup>2</sup> + C</b></p>
<p>现在把 1 和 2 分别代进去算：</p>
<ul>
<li>在 x=1 处：<span style="font-size:150%;">∫</span>2x dx = <b>1<sup>2</sup> + C</b></li>
<li>在 x=2 处：<span style="font-size:150%;">∫</span>2x dx = <b>2<sup>2</sup> + C</b></li>
</ul>
<p>相减：</p>
<div class="mc-orig-so">(2<sup>2</sup> + C) − (1<sup>2</sup> + C)</div>
<div class="mc-orig-so">2<sup>2</sup> + C − 1<sup>2</sup> − C</div>
<div class="mc-orig-so">4 − 1 + <span class="mc-orig-hilite">C − C</span> = 3</div>
<p>而「C」被抵消了……所以做<b>定积分时可以忽略 C</b>。</p>
<p>结果：</p>
<div class="mc-orig-center">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">2</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">1</div>
</div><div class="mc-orig-inttext">2x dx = <b>3</b></div>
</div>

<div class="mc-orig-gap"></div>

<p class="mc-orig-float-rt"><img src="/images/calculus/integral-def-12.svg" alt="y=2x 从 1 到 2 的面积等于 3" height="164" width="207"></p>
<p><b>验证</b>：这么简单的形状，我们也试试用几何方法算面积：</p>
<p class="mc-orig-center mc-orig-large">A = <span class="mc-orig-f"><u>2+4</u><em>2</em></span> × 1 = 3</p>
<p>是的，它的面积确实是 3。</p>
<p>（太棒了！）</p>
</div>

<p><b>记法</b>：通常把不定积分（不带 +C）写在方括号里，并在后面标上上下限 <b>a</b> 和 <b>b</b>，像这样：</p>

<div class="mc-orig-example">
<h3>例（续）</h3>

<p>答案要怎么表示：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">2</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">1</div>
</div><div class="mc-orig-inttext">2x dx</div>
</div>
<div class="mc-orig-rtlt">= <span style="font-size:140%;">[</span> x<sup>2</sup> <span style="font-size:140%;">]</span>
<div style="display:inline-block; text-align:center;transform: translateY(20%); font-size:90%;">
<div>2</div>
<div>1</div>
</div>
</div>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= 2<sup>2</sup> − 1<sup>2</sup></span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= <b>3</b></span>
</div>

</div>

<div class="mc-orig-gap"></div>

<p>我们再试另一个例子：</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/calculus/integral-def-5.svg" alt="y=cos(x) 从 0.5 到 1 的定积分图像" height="119" width="147"></p>

<h3>例：</h3>

<p class="mc-orig-center">从 0.5 到 1.0、关于 <b>cos(x)</b> dx 的定积分：</p>
<div class="mc-orig-center" style="font-size:18px;">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">1</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">0.5</div>
</div><div class="mc-orig-inttext">cos(x) dx</div>
</div>

<p>（注意：x 必须用<a href="https://www.mathsisfun.com/geometry/radians.html" target="_blank" rel="noopener">弧度</a>）</p>
<div class="mc-orig-gap"></div>

<p><i>不定</i>积分是：<span style="font-size:150%;"><b>∫</b></span><b>cos(x) dx = sin(x) + C</b></p>
<p>做定积分时可以忽略 C（就像上面看到的），于是得到：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">1</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">0.5</div>
</div><div class="mc-orig-inttext">cos(x) dx</div>
</div>
<div class="mc-orig-rtlt">= <span style="font-size:140%;">[</span> sin(x) <span style="font-size:140%;">]</span>
<div style="display:inline-block; text-align:center;transform: translateY(20%); font-size:90%;">
<div>1</div>
<div>0.5</div>
</div>
</div>
<span class="mc-orig-lt"></span><span class="mc-orig-rt"> = sin(1) − sin(0.5)</span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt"> = 0.841... − 0.479...</span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= <b>0.362...</b></span>
</div>

</div>

<p>再来看一个例子，它能说明一个重要的问题：</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/calculus/integral-def-9.svg" alt="y=sin(x) 从 0 到 1 的定积分图像" height="119" width="147"></p>

<h3>例：</h3>

<p class="mc-orig-center">从 0 到 1、关于 <b>sin(x)</b> dx 的定积分：</p>
<div class="mc-orig-center" style="font-size:18px;">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">1</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">0</div>
</div><div class="mc-orig-inttext">sin(x) dx</div>
</div>

<p><i>不定</i>积分是：<span style="font-size:150%;"><b>∫</b></span><b>sin(x) dx = −cos(x) + C</b></p>
<p>既然是从 0 开始，我们<b>可以</b>就直接算 x=1 处的积分吗？？</p>
<p class="mc-orig-center">−cos(1) = −0.540...</p>
<p>什么？结果是<b>负的</b>？可图像上看起来是正的呀。</p>
<p>嗯……我们犯了一个<b>错误</b>！</p>
<p>因为<b>我们还要减去 x=0 处的积分</b>。我们不该假设它等于零。</p>
<div class="mc-orig-gap"></div>

<p>那就好好地做：把两者相减：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">1</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">0</div>
</div><div class="mc-orig-inttext">sin(x) dx</div>
</div>
<div class="mc-orig-rtlt">= <span style="font-size:140%;">[</span> −cos(x) <span style="font-size:140%;">]</span>
<div style="display:inline-block; text-align:center;transform: translateY(20%); font-size:90%;">
<div>1</div>
<div>0</div>
</div>
</div>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= −cos(1) − (−cos(0))</span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= −0.540... − (−1)</span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= <b>0.460...</b> </span>
</div>

<p>这样就好多了！</p>
</div>

<p>不过曲线在坐标轴下方时，是<i><b>可以</b></i><b>出现负面积的</b>：</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/calculus/integral-def-cos-1-3.svg" alt="y=cos(x) 从 1 到 3 的定积分" height="127" width="212"></p>

<h3>例：</h3>

<p class="mc-orig-center">从 1 到 3、关于 <b>cos(x)</b> dx 的定积分：</p>
<div class="mc-orig-center" style="font-size:18px;">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">3</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">1</div>
</div><div class="mc-orig-inttext">cos(x) dx</div>
</div>

<p class="mc-orig-center">注意其中一部分是正的，一部分是负的。<br>
定积分算的是<b>净</b>值。</p>
<div class="mc-orig-gap"></div>

<p>我们来算一算：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">3</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">1</div>
</div><div class="mc-orig-inttext">cos(x) dx</div>
</div>
<div class="mc-orig-rtlt">= <span style="font-size:140%;">[</span> sin(x) <span style="font-size:140%;">]</span>
<div style="display:inline-block; text-align:center;transform: translateY(20%); font-size:90%;">
<div>3</div>
<div>1</div>
</div>
</div>
<span class="mc-orig-lt">
&nbsp;
</span> <span class="mc-orig-rtlt" style="vertical-align:middle;">= sin(3) − sin(1) </span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= 0.141... − 0.841...</span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= <b>−0.700...</b></span><span class="mc-orig-rt"></span>
</div>

<p>所以负的比正的多，净值是 −0.700……。</p>
</div>

<p>所以我们有一件重要的事要记住：</p>
<div class="mc-orig-def mc-orig-center" style="white-space: nowrap;">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">b</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">a</div>
</div><div class="mc-orig-inttext">f(x) dx&nbsp; =（x 轴上方的面积）−（x 轴下方的面积）</div>
</div>

<div class="mc-orig-gap"></div>

<p>试试用不同的起点和终点去积分 cos(x)，亲自看看正和负是怎么工作的。</p>

<h2>正面积</h2>

<p>但有时我们希望所有面积都算作<b>正的</b>（而不是把轴下面那部分减掉）。</p>
<p>那样的话，我们必须把面积<b>分开</b>计算，就像这个例子：</p>

<div class="mc-orig-example">
<span class="mc-orig-float-rt"><img src="/images/calculus/integral-def-cos-1-3p.svg" alt="y=cos(x) 从 1 到 3 轴上轴下都算正的面积" height="127" width="212"></span>
<h3>例：从 x = 1 到 x = 3，y = cos(x) 与 x 轴之间的<b>总面积</b>是多少？</h3>

<p>这和我们刚做的例子很像，只是现在我们希望<b>它们全是正的</b>（想象我们得把它刷上漆）。</p>
<p>所以现在要把各部分分开来做：</p>
<ul>
<li>一部分算 x 轴上方的面积</li>
<li>一部分算 x 轴下方的面积</li>
</ul>
<p>曲线在 x = <span class="mc-orig-times">π</span>/2 处穿过 x 轴，所以我们有：</p>
<p>从 1 到 <span class="mc-orig-times">π</span>/2：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto"><span class="mc-orig-times">π</span>/2</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">1</div>
</div><div class="mc-orig-inttext">cos(x) dx</div>
</div>
<span class="mc-orig-rtlt" style="vertical-align:middle;">= sin(<span class="mc-orig-times">π</span>/2) − sin(1) </span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= 1 − 0.841...</span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= <b>0.158...</b></span>
</div>

<p>从 <span class="mc-orig-times">π</span>/2 到 3：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">3</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom"><span class="mc-orig-times">π</span>/2</div>
</div><div class="mc-orig-inttext">cos(x) dx</div>
</div>
<span class="mc-orig-rtlt" style="vertical-align:middle;">= sin(3) − sin(<span class="mc-orig-times">π</span>/2) </span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= 0.141... − 1</span>
<span class="mc-orig-lt"></span><span class="mc-orig-rt">= <b>−0.859...</b></span>
</div>

<p>最后一个算出来是负的，但我们想让它为正，所以：</p>
<p class="mc-orig-center mc-orig-larger">总面积 = 0.158... <span class="mc-orig-hilite">+</span> 0.859... = <b>1.017</b>...</p>
<p>这和上一个例子的答案很不一样。</p>
</div>

<h2>连续</h2>

<p>对了，我们要积分的函数在 <b>a</b> 和 <b>b</b> 之间必须是<a href="https://www.mathsisfun.com/calculus/continuity.html" target="_blank" rel="noopener">连续的</a>：不能有洞、跳跃或竖直渐近线（函数向上／向下趋向无穷的地方）。</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/calculus/continuous-asymp-no.gif" alt="在上下限 a 与 b 之间有竖直渐近线的函数图像" height="109" width="147"></p>

<h3>例：</h3>

<p>在 <b>a</b> 和 <b>b</b> 之间出现竖直渐近线，会影响定积分。</p>
<div style="clear:both"></div>

</div>

<h2>性质</h2>

<h3>轴上面积 − 轴下面积</h3>

<p>积分把轴上方的面积加上，把轴下方的面积减去，得到一个「净值」：</p>
<div class="mc-orig-center" style="white-space: nowrap;">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">b</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">a</div>
</div><div class="mc-orig-inttext">f(x) dx&nbsp; = &nbsp;（x 轴上方的面积）−（x 轴下方的面积）</div>
</div>

<div class="mc-orig-gap"></div>

<h3>函数相加</h3>

<p><b>f+g</b> 的积分，等于 <b>f</b> 的积分加上 <b>g</b> 的积分：</p>
<div class="mc-orig-center" style="white-space: nowrap;">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">b</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">a</div>
</div><div class="mc-orig-inttext">f(x) + g(x) dx&nbsp; =</div>
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">b</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">a</div>
</div><div class="mc-orig-inttext">f(x) dx&nbsp; +</div>
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">b</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">a</div>
</div><div class="mc-orig-inttext">g(x) dx &nbsp;</div>
</div>

<div class="mc-orig-gap"></div>

<h3>反转区间</h3>

<p class="mc-orig-float-rt"><img src="/images/calculus/integral-def-propneg.svg" alt="定积分的区间反转性质" height="94" width="142"></p>
<p>把区间的方向反过来，得到原方向的相反数。</p>
<div class="mc-orig-center">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">b</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">a</div>
</div><div class="mc-orig-inttext">f(x) dx&nbsp; = &nbsp;−</div>
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">a</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">b</div>
</div><div class="mc-orig-inttext">f(x) dx</div>
</div>

<div class="mc-orig-gap"></div>

<h3>长度为零的区间</h3>

<p class="mc-orig-float-rt"><img src="/images/calculus/integral-def-prop0.svg" alt="定积分 面积为零" height="94" width="142"></p>
<p>当区间起点和终点在同一处时，结果是零：</p>
<div class="mc-orig-center">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">a</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">a</div>
</div><div class="mc-orig-inttext">f(x) dx&nbsp; =&nbsp; 0</div>
</div>

<h3>区间相加</h3>

<p class="mc-orig-float-rt"><img src="/images/calculus/integral-def-prop-add.svg" alt="从 a 到 b 的面积等于 a 到 c 加 c 到 b" height="94" width="142"></p>
<p>我们也可以把两个相邻的区间加起来：</p>
<div class="mc-orig-center">
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">b</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">a</div>
</div><div class="mc-orig-inttext">f(x) dx&nbsp; =</div>
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">c</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">a</div>
</div><div class="mc-orig-inttext">f(x) dx&nbsp; +</div>
<div class="mc-orig-intwrap">
<div class="mc-orig-intto">b</div>
<div class="mc-orig-intsymb">∫</div>
<div class="mc-orig-intfrom">c</div>
</div><div class="mc-orig-inttext">f(x) dx &nbsp;</div>
</div>

<h2>小结</h2>

<p><b>a</b> 与 <b>b</b> 之间的定积分，就是 <b>b</b> 处的不定积分减去 <b>a</b> 处的不定积分。</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=6864&amp;site=1&amp;qs=6864_6865_6866_6867_6868_6869_6870_6871_6872_6873_6874" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6865&amp;site=1&amp;qs=6864_6865_6866_6867_6868_6869_6870_6871_6872_6873_6874" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6866&amp;site=1&amp;qs=6864_6865_6866_6867_6868_6869_6870_6871_6872_6873_6874" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6867&amp;site=1&amp;qs=6864_6865_6866_6867_6868_6869_6870_6871_6872_6873_6874" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6868&amp;site=1&amp;qs=6864_6865_6866_6867_6868_6869_6870_6871_6872_6873_6874" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6869&amp;site=1&amp;qs=6864_6865_6866_6867_6868_6869_6870_6871_6872_6873_6874" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6870&amp;site=1&amp;qs=6864_6865_6866_6867_6868_6869_6870_6871_6872_6873_6874" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6871&amp;site=1&amp;qs=6864_6865_6866_6867_6868_6869_6870_6871_6872_6873_6874" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6872&amp;site=1&amp;qs=6864_6865_6866_6867_6868_6869_6870_6871_6872_6873_6874" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6873&amp;site=1&amp;qs=6864_6865_6866_6867_6868_6869_6870_6871_6872_6873_6874" target="_blank" rel="noopener">问题10&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6874&amp;site=1&amp;qs=6864_6865_6866_6867_6868_6869_6870_6871_6872_6873_6874" target="_blank" rel="noopener">问题11&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="/topics/calculus/integral-intro/">积分入门</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/calculus/integration-introduction.html" target="_blank" rel="noopener">原文↗</a></li>
<li><a href="/topics/calculus/">微积分索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/calculus/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
</div>

