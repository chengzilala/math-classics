---
id: integral-intro
title: 积分入门
faithful: true
seo_title: "积分入门：把切片加起来求整体，积分是求导的逆运算"
section: calculus
chapter: integration
category: 微积分
level: 高中
summary: "积分是把「切片」加起来求整体的方法；它是求导的逆运算，切片宽度 Δx 趋近于零时记作 dx。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "2x 的积分是什么？"
    answer: "x² + C"
    note: "因为 x² 的导数是 2x；所有导数为 2x 的函数都相差一个常数，所以加上 C。"
  - question: "水龙头以每秒 1 升的流速往水箱里放水，10 秒后水箱里多了多少水？"
    answer: "10 升"
    note: "流速 1 的积分是 x，10 秒时增加 1×10 = 10 升。"
  - question: "∫cos(x) dx 是多少？"
    answer: "sin(x) + C"
    note: "因为 sin(x) 的导数是 cos(x)。"
exercises:
  - kind: concept
    question: "求积分与求导数是什么关系？"
    options:
      - "互为逆运算（相反）"
      - "完全一样"
      - "毫无关系"
      - "积分是导数的平方"
    answer: 0
    hint: "原页说 finding an Integral is the reverse of finding a Derivative。"
    note: "求积分是求导数的逆运算。"
  - kind: calc
    question: "∫2x dx 等于什么？"
    options:
      - "x² + C"
      - "2 + C"
      - "x²"
      - "2x + C"
    answer: 0
    hint: "想一想哪个函数的导数是 2x。"
    note: "x² 的导数是 2x，所以 ∫2x dx = x² + C。"
  - kind: transfer
    question: "为什么求不定积分的结果要加上「+ C」？"
    options:
      - "因为常数的导数是零，原函数可能带着任意常数"
      - "因为 C 代表面积"
      - "因为 dx 等于 C"
      - "这只是随便写的符号"
    answer: 0
    hint: "原页说 x²、x²+4、x²+99 的导数都是 2x。"
    note: "常数的导数为零，所有导数为 2x 的函数都相差一个常数，所以末尾写 + C。"
checks:
  - label: "∫2x dx = x² + C 的验证：x² 的导数 2x 在 x=3 处"
    value: "2*3"
    expect: 6
  - label: "三角形面积 ½(x)(2x) 在 x=4 处"
    value: "0.5*4*(2*4)"
    expect: 16
  - label: "∫x³ dx = x⁴/4 + C 的验证：x⁴/4 的导数 x³ 在 x=2 处"
    value: "4*(2)**3/4"
    expect: 8
  - label: "∫cos(x) dx = sin(x) + C 的验证：sin(x) 的导数 cos(x) 在 x=0 处"
    value: "cos(0)"
    expect: 1
  - label: "流速 1 升/秒，10 秒增加的水量 1×10"
    value: "1*10"
    expect: 10
updated: "2026-12-17"
---

<p class="mc-orig-center">积分是把切片加起来、求出整体的方法。</p>
<p>积分可以用来求面积、体积、重心以及许多有用的东西。不过最容易的起点，是像这样求<b>函数与 x 轴之间的面积</b>：</p>
<p class="mc-orig-center"><img src="/images/calculus/integral-area.svg" alt="积分面积 = ？" height="165" width="217"><br>
这个面积是多少？</p>

<h2>切片</h2>

<div class="mc-orig-two">
<div class="mc-orig-lt">我们可以先算出函数在几个点处的值，然后像这样<b>把宽度为 <b>Δx</b> 的切片加起来</b>（不过答案不会很精确）：</div>
<div class="mc-orig-rt"><img src="/images/calculus/integral-area3.svg" alt="积分面积 大 Δx" height="183" width="217"></div>
<div class="mc-orig-lt">我们可以让 <b>Δx</b> 小得多，<b>把许多小切片加起来</b>（答案变得更好了）：</div>
<div class="mc-orig-rt"><img src="/images/calculus/integral-area1.svg" alt="积分面积 小 Δx" height="183" width="217"></div>
<div class="mc-orig-lt">而当切片的<b>宽度趋近于零</b>时，答案就趋近于<b>真正的答案</b>。<br><br>
<span class="mc-orig-large">现在我们把<b>Δx</b> 切片宽度趋近于零写成 <b>dx</b>。</span></div>
<div class="mc-orig-rt"><img src="/images/calculus/integral-area0.svg" alt="积分面积 dx" height="183" width="217"></div>
</div>

<h2>要加的东西也太多了！</h2>

<p>不过我们不必真的一块块去加，因为有一个「捷径」，那就是……</p>
<p class="mc-orig-center mc-orig-larger">……求积分是求导数的<b>逆运算</b>。</p>
<p class="mc-orig-center">（所以在继续往下读之前，你真的应该先了解<a href="https://www.mathsisfun.com/calculus/derivatives-introduction.html" target="_blank" rel="noopener">导数</a>！）</p>
<p>就像这里：</p>

<div class="mc-orig-example">
<h3>例：2x</h3>

<p class="mc-orig-center mc-orig-large">2x 的积分是 x<sup>2</sup>……</p>
<p class="mc-orig-center"><img src="/images/calculus/integral-vs-derivative.svg" alt="积分与导数" height="122" width="222"></p>
<p class="mc-orig-center mc-orig-larger">……因为 x<sup>2</sup> 的导数是 2x</p>
<p>（关于「+C」后面再说。）</p>
</div>

<p>这个简单的例子可以通过计算面积来验证：</p>
<p class="mc-orig-center"><img src="/images/calculus/integral-2x-graph.svg" alt="2x 的积分是 x²" height="168" width="171"></p>
<p class="mc-orig-center mc-orig-large">三角形面积 <em>=</em> <span class="mc-orig-intbl"><em>1</em><strong>2</strong></span>（底）（高） <em>=</em> <span class="mc-orig-intbl"><em>1</em><strong>2</strong></span>（x）（2x） <em>=</em> x<sup>2</sup></p>
<p>积分有时候就是这么简单！</p>

<h2>记号</h2>

<div class="mc-orig-two">
<div class="mc-orig-lt">「积分」的符号是一个漂亮的「S」（代表「Sum」，也就是把切片加起来的意思）：</div>
<div class="mc-orig-rt"><img src="/images/calculus/integral-notation-1.svg" alt="积分记号 " height="121" width="306"></div>
</div>

<table style="border: 0; margin:auto;">
<tr>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
</table>

<p>在积分符号后面，我们放上想要求积分的函数（称为被积函数），</p>
<p>最后以 <b>dx</b> 结尾，表示切片沿 x 方向（并且宽度趋近于零）。</p>
<p>答案是这样写的：</p>
<p class="mc-orig-center"><img src="/images/calculus/integral-notation-2.svg" alt="2x dx 的积分 = x² + C" height="50" width="294"></p>

<h2>加上 C</h2>

<p>我们把答案写成 <span class="mc-orig-larger">x<sup>2</sup></span>，可为什么要 <span class="mc-orig-larger">+C</span> 呢？</p>
<p>这就是「积分常数」。它的存在是因为<b>所有导数等于 2x 的函数</b>：</p>
<p class="mc-orig-center"><img src="/images/calculus/integrals-vs-derivative.svg" alt="许多积分对应同一个导数" height="147" width="259"></p>
<ul>
<li><b>x<sup>2</sup></b> 的导数是 <b>2x</b>，</li>
<li><b>x<sup>2</sup>+4</b> 的导数也是 <b>2x</b>，</li>
<li><b>x<sup>2</sup>+99</b> 的导数也是 <b>2x</b>，</li>
<li>以此类推！</li>
</ul>
<p>因为常数的导数是零。</p>
<p>所以当我们<b>反过来</b>运算（求积分）时，我们只知道 <b>2x</b>，但原来那个函数里可能带着一个<b>取值任意的常数</b>。</p>
<p>于是我们把这个想法收尾，只需在末尾写上 <span class="mc-orig-larger">+ C</span>。</p>

<h2>一个实际的例子：水龙头和水箱</h2>

<p class="mc-orig-float-lt"><img src="/images/calculus/integral-tap-tank.svg" alt="积分 水龙头 水箱" height="165" width="169"></p>
<p>我们用一只水龙头往水箱里放水。</p>
<p>输入（积分之前）是水龙头流出的<b>流速</b>。</p>
<p>把这个流量积分（把所有一小份一小份的水加起来），就得到水箱里的<b>水量</b>。</p>
<div style="clear:both"></div>

<p>想象一个恒定的<b>流速</b> 1：</p>
<p class="mc-orig-center"><img src="/images/calculus/integral-tap-tank-constant.svg" alt="积分 水龙头 水箱 恒定流速" height="284" width="385"></p>
<p>流速为 <b>1</b> 时，水箱里的水量增加 <b>x</b>。这就是<b>积分</b>！</p>
<p class="mc-orig-center mc-orig-large">1 的积分是 x</p>

<div class="mc-orig-example">
<p>流速为每秒 1 升时，水量每秒钟增加 1 升，所以 10 秒后增加 10 升，60 秒后增加 60 升，如此类推。</p>
<p>流速一直维持在 <b>1</b>，而水量增加 <b>x</b></p>
</div>

<p><i><b>反过来说也成立：</b></i></p>
<p>如果水箱里的水量增加 <b> x</b>，那么流速一定是 <b>1。</b></p>
<div style="clear:both"></div>

<p class="mc-orig-center mc-orig-large">x 的导数是 1</p>

<p>这说明积分与导数是互逆的！</p>
<p class="mc-orig-center"><img src="/images/calculus/integral-vs-derivative-1-x.svg" alt="积分与导数" height="124" width="191"></p>
<div class="mc-orig-gap"></div>

<h3>现在换成越来越快的流速</h3>

<p>想象流速从 0 开始逐渐增大（也许有个电机在慢慢拧开水龙头）：</p>
<p class="mc-orig-center"><img src="/images/calculus/integral-tap-tank-2x.svg" alt="积分 水龙头 水箱 流速 2x 得到水量 x^2" height="287" width="381"></p>
<p>流速越来越大，水箱也越装越快：</p>
<ul>
<li>积分：流速为 <b>2x</b> 时，水箱水量增加 <b>x<sup>2</sup></b></li>
<li>求导：如果水箱水量增加 <b>x<sup>2</sup></b>，那么流速一定是 <b>2x</b></li>
</ul>
<p class="mc-orig-center"><img src="/images/calculus/integral-vs-derivative.svg" alt="积分与导数" height="122" width="222"></p>
<p>可以这样写下来：</p>

<div class="mc-orig-two">
<div class="mc-orig-lt">对流速 <b>2x</b> 积分，告诉我们水的体积：</div>
<div class="mc-orig-rt"><span class="mc-orig-center mc-orig-larger"><span style="font-size:150%;">∫</span>2x dx <em>=</em> x<sup>2</sup> + C</span></div>
<div class="mc-orig-lt">对体积 <b>x<sup>2</sup>+C</b> 求导，就把流速还给我们：</div>
<div class="mc-orig-rt"><span class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>(x<sup>2</sup> + C) <em>=</em> 2x</span></div>
</div>

<div class="mc-orig-gap"></div>
<p class="mc-orig-float-rt"><img src="/images/calculus/integral-tap-tank-graphs3.svg" alt="积分 水龙头 水箱 图表" height="182" width="381"></p>
<p>而且看，我们还能给那个「C」一个漂亮的解释……也许水箱里本来就有水！</p>
<ul>
<li>水流依然让水量增加相同的量</li>
<li>而水量的增加量又能把流速还给我们</li>
</ul>
<p>这教导我们要永远记得「+C」。</p>

<h2>其他函数</h2>

<p>其他函数怎么积分呢？</p>
<p>如果我们运气够好，在某个导数的<b>结果</b>一侧找到了这个函数，那么（知道导数和积分互为逆运算）我们就有了答案。但记得要加上 C。</p>

<div class="mc-orig-example">
<h3>例：<span style="font-size:150%;">∫</span>cos(x) dx 是多少？</h3>

<p class="mc-orig-float-rt"><img src="/images/calculus/integral-vs-derivative-sin-cos.svg" alt="积分与导数，cos(x) 与 sin(x)" height="122" width="251"></p>
<p>从<a href="https://www.mathsisfun.com/calculus/derivatives-rules.html" target="_blank" rel="noopener">导数法则表</a>里我们看到 sin(x) 的导数是 cos(x)，所以：</p>
<p class="mc-orig-center"><span class="mc-orig-larger"><span style="font-size:150%;">∫</span>cos(x) dx <em>=</em> sin(x) + C</span></p>
</div>

<p>不过很多这样的「反向」工作已经有人做过了（见<a href="https://www.mathsisfun.com/calculus/integration-rules.html" target="_blank" rel="noopener">积分法则</a>）。</p>

<div class="mc-orig-example">
<h3>例：<span style="font-size:150%;">∫</span>x<sup>3</sup> dx 是多少？</h3>

<p>在<a href="https://www.mathsisfun.com/calculus/integration-rules.html" target="_blank" rel="noopener">积分法则</a>里有一条「幂法则」说：</p>
<p class="mc-orig-center mc-orig-larger"><span style="font-size:150%;">∫</span>x<sup>n</sup> dx <em>=</em> <span class="mc-orig-intbl"><em>x<sup>n+1</sup></em><strong>n+1</strong></span> + C</p>
<p>我们可以把 n=3 代进这条法则：</p>
<p class="mc-orig-center mc-orig-larger"><span style="font-size:150%;">∫</span>x<sup>3 </sup>dx <em>=</em> <span class="mc-orig-intbl"><em>x<sup>4</sup></em><strong>4</strong></span> + C</p>
</div>

<p class="mc-orig-larger">会用这些法则，是学好积分的关键。</p>
<p>所以把法则学会，然后<b>多练</b>。</p>
<div class="mc-orig-center80">
<p class="mc-orig-center"><b>学会<a href="https://www.mathsisfun.com/calculus/integration-rules.html" target="_blank" rel="noopener">积分法则</a>，练！练！练！</b><br>
（下面有一些题目，让你先练练手）</p>
</div>

<h2>定积分与不定积分</h2>

<p>到目前为止，我们做的一直是<b>不定积分</b>。</p>
<p><b>定积分</b>则有真正要计算的上下限（写在「S」的底部和顶部）：</p>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/calculus/indefinite-integral.gif" alt="不定积分" height="210" width="195"></td>
<td>&nbsp;</td>
<td><img src="/images/calculus/definite-integral.gif" alt="定积分" height="210" width="195"></td>
</tr>
<tr style="text-align:center;">
<td><b>不定</b>积分</td>
<td>&nbsp;</td>
<td><b>定</b>积分</td>
</tr>
</table>

<p>想了解更多，请阅读<a href="https://www.mathsisfun.com/calculus/integration-definite.html" target="_blank" rel="noopener">定积分</a>。</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=6824&amp;site=1&amp;qs=6824_6825_6826_6827_6828_6829_6830_6831_6832_6833" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6825&amp;site=1&amp;qs=6824_6825_6826_6827_6828_6829_6830_6831_6832_6833" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6826&amp;site=1&amp;qs=6824_6825_6826_6827_6828_6829_6830_6831_6832_6833" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6827&amp;site=1&amp;qs=6824_6825_6826_6827_6828_6829_6830_6831_6832_6833" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6828&amp;site=1&amp;qs=6824_6825_6826_6827_6828_6829_6830_6831_6832_6833" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6829&amp;site=1&amp;qs=6824_6825_6826_6827_6828_6829_6830_6831_6832_6833" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6830&amp;site=1&amp;qs=6824_6825_6826_6827_6828_6829_6830_6831_6832_6833" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6831&amp;site=1&amp;qs=6824_6825_6826_6827_6828_6829_6830_6831_6832_6833" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6832&amp;site=1&amp;qs=6824_6825_6826_6827_6828_6829_6830_6831_6832_6833" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6833&amp;site=1&amp;qs=6824_6825_6826_6827_6828_6829_6830_6831_6832_6833" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/calculus/integration-rules.html" target="_blank" rel="noopener">积分法则</a></li>
<li><a href="https://www.mathsisfun.com/calculus/derivative-vs-integral.html" target="_blank" rel="noopener">导数与积分的图示入门</a></li>
<li><a href="/topics/calculus/">微积分索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/calculus/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：「积分法则」「导数与积分的图示入门」本站尚未收录，先打开数学乐原文。</p>
</div>
