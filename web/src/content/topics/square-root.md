---
id: square-root
title: 平方根
faithful: true
seo_title: "平方根怎么算？平方与平方根的图解、滑块与手算方法"
section: numbers
chapter: powers
category: 数
level: 初中
summary: "平方根是让一个数自己乘自己得到原数的那个值：9 的平方根是 3。"
interaction: percent-bar
interaction_note: "拖动滑块，看平方与平方根怎样互逆变化。"
examples:
  - question: "3 的平方是多少？"
    answer: "9"
    note: "3² = 3 × 3 = 9。"
  - question: "(−5) 的平方是多少？"
    answer: "25"
    note: "负数乘负数得正数：(−5) × (−5) = 25。"
  - question: "25 的平方根是什么？"
    answer: "−5 和 +5"
    note: "(−5) × (−5) = 25，5 × 5 = 25。"
  - question: "√36 等于多少？"
    answer: "6"
    note: "36 的平方根是 6 和 −6，但根号 √36 只给正结果 6。"
exercises:
  - kind: concept
    question: "9 的平方根是什么？"
    options:
      - "3 和 −3"
      - "只有 3"
      - "只有 −3"
      - "81"
    answer: 0
    hint: 3 × 3 = 9，(−3) × (−3) 也等于 9。
    note: "9 的平方根是 3 和 −3。"
  - kind: calc
    question: "√25 等于多少？"
    options:
      - "5"
      - "−5"
      - "±5"
      - "625"
    answer: 0
    hint: 根号 √ 只给正的结果。
    note: "25 的平方根有 −5 和 +5，但 √25 = 5。"
  - kind: transfer
    question: "3.1623 × 3.1623 = 10.00014，说明 3.1623 是 √10 的什么？"
    options:
      - 近似值
      - 精确值
      - 完全平方数
      - 平方根符号
    answer: 0
    hint: 小数永远不会结束，算出来的只是接近的值。
    note: "√10 的小数无限不循环，3.1623 只是近似值。"
checks:
  - label: 3 的平方
    value: "3**2"
    expect: "9"
  - label: (−5) 的平方
    value: "(-5)**2"
    expect: "25"
  - label: 9 的平方根
    value: "sqrt(9)"
    expect: "3"
  - label: 25 的平方根
    value: "sqrt(25)"
    expect: "5"
  - label: 36 的平方根
    value: "sqrt(36)"
    expect: "6"
  - label: 4 的平方
    value: "4**2"
    expect: "16"
  - label: 1.1 的平方
    value: "1.1**2"
    expect: "1.21"
  - label: 0.5 的平方
    value: "0.5**2"
    expect: "0.25"
  - label: 3.1623 的平方
    value: "3.1623**2"
    expect: "10.00014129"
updated: "2026-12-16"
---

<p class="mc-orig-center">先学平方，平方根就简单了。</p>

<h2>怎样把一个数平方</h2>

<p class="mc-orig-center mc-orig-larger">把一个数平方：<b>让它自己乘自己</b></p>

<div class="mc-orig-example">
<h3>例子：3 的平方是多少？</h3>

<table class="mc-orig-center" style="border-spacing: 15px;">
<tr>
<td class="mc-orig-larger">3 的平方</td>
<td class="mc-orig-larger">=</td>
<td><img src="/images/algebra/3-squared-box.svg" alt="由 3 乘 3 个小方块组成的大正方形，共 9 块" height="152" width="152"></td>
<td class="mc-orig-larger">= 3 × 3 = <b>9</b></td>
</tr>
</table>

</div>

<div class="mc-orig-gap"></div>
<p>「平方」常常写成一个小小的 2，像这样：</p>
<p class="mc-orig-center"><img src="/images/algebra/4-squared.svg" alt="4 的平方是 16" height="89" width="184"><br>
这读作 <i><b>「4 的平方等于 16」</b></i><span class="mc-orig-larger"><br>
</span>（那个小小的 2 说这个数在乘法里出现两次）</p>

<h2>从 0<sup>2</sup> 到 5<sup>2</sup> 的平方</h2>

<div class="mc-orig-two">
<div class="mc-orig-lt">0 的平方 =</div>
<div class="mc-orig-rt">0<sup>2</sup> = 0 × 0 = <b>0</b></div>
<div class="mc-orig-lt">1 的平方 =</div>
<div class="mc-orig-rt">1<sup>2</sup> = 1 × 1 = <b>1</b></div>
<div class="mc-orig-lt">2 的平方 =</div>
<div class="mc-orig-rt">2<sup>2</sup> = 2 × 2 = <b>4</b></div>
<div class="mc-orig-lt">3 的平方 =</div>
<div class="mc-orig-rt">3<sup>2</sup> = 3 × 3 = <b>9</b></div>
<div class="mc-orig-lt">4 的平方 =</div>
<div class="mc-orig-rt">4<sup>2</sup> = 4 × 4 = <b>16</b></div>
<div class="mc-orig-lt">5 的平方 =</div>
<div class="mc-orig-rt">5<sup>2</sup> = 5 × 5 = <b>25</b></div>
</div>

<div class="mc-orig-gap"></div>

<table class="mc-orig-simple-table" style="border: 0; margin: auto;">
<tr>
<td style="text-align: right;">这些平方也在<br>
<a href="https://www.mathsisfun.com/tables.html" target="_blank" rel="noopener">乘法表</a>上：</td>
<td style="text-align: right;">&nbsp;</td>
<td><img src="/images/squares-times-table.gif" alt="乘法表里的平方" height="122" width="151"></td>
</tr>
</table>

<h2>负数</h2>

<p>当我们把一个<b>负数</b>平方，会发生什么？</p>

<div class="mc-orig-example">
<h3>例子：把 (−5) 平方会怎样？</h3>

<p>答案：</p>
<p class="mc-orig-center mc-orig-larger">(−5) × (−5) = <b>25</b></p>
<p class="mc-orig-center">（因为<a href="https://www.mathsisfun.com/multiplying-negatives.html" target="_blank" rel="noopener">负数乘负数得正数</a>）</p>
</div>

<p>这挺有意思！</p>
<p class="mc-orig-center mc-orig-larger">把<b>负</b>数平方，得到的是<b>正</b>结果。</p>
<p>和把一个正数平方完全一样：</p>
<p class="mc-orig-center"><img src="/images/algebra/square-root-pos-neg.svg" alt="5 的平方（5×5）是 25，−5 的平方（−5×−5）也是 25。" height="69" width="313"></p>
<p class="mc-orig-center">（想了解得更详细，读<a href="https://www.mathsisfun.com/algebra/square-root.html" target="_blank" rel="noopener">代数里的平方与平方根</a>）</p>

<h2>平方根</h2>

<p class="mc-orig-large">一个<b>平方根</b>反着走：</p>
<p class="mc-orig-center"><img src="/images/algebra/square-vs-square-root.svg" alt="9 的平方根是 3" height="118" width="168"></p>
<p class="mc-orig-center"><span class="mc-orig-larger">3 的平方是 9，所以 <b>9 的平方根是 3</b></span></p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-def">
<p>一个数的平方根是……</p>
<div class="mc-orig-center mc-orig-large">……一个<b>自己乘自己</b>就能得到原数的值。</div>
<p><b>9</b> 的平方根是……</p>
<div class="mc-orig-center mc-orig-large">……<b>3</b>，因为<b>把 3 自己乘自己</b>就得到 <b>9</b>。</div>
</div>

<p>这就像在问：</p>
<div class="mc-orig-center80">
<p class="mc-orig-center mc-orig-large">什么东西自己乘自己能等于这个数？</p>
</div>

<table class="mc-orig-center">
<tr>
<td><img src="/images/numbers/tree-root.svg" alt="一棵树干上写着 9、树根上写着 3 的树" height="222" width="184"></td>
<td>

<p><b>帮你记住</b>它，想想树的根：</p>
<p class="mc-orig-center"><i>「我知道这棵树</i><i>，但它是哪条根长出来的？」</i></p>
<p>在这个例子里，树是「9」，根是「3」。</p></td>
</tr>
</table>
<p>这里有一些平方与平方根：</p>
<div class="mc-orig-simple-table">

<table class="mc-orig-center mc-orig-larger" border="1">
<tr style="text-align: center;">
<td colspan="3"><img src="/images/algebra/powers-square-arrows.svg" alt="平方与平方根" height="89" width="226"></td>
</tr>
<tr style="text-align: center;">
<td class="mc-orig-large" style="width: 110px;">1</td>
<td class="mc-orig-larger" style="width: 30px;">&nbsp;</td>
<td class="mc-orig-larger" style="width: 110px;">1</td>
</tr>
<tr style="text-align: center;">
<td class="mc-orig-large">2</td>
<td class="mc-orig-larger">&nbsp;</td>
<td class="mc-orig-larger">4</td>
</tr>
<tr style="text-align: center;">
<td class="mc-orig-large">3</td>
<td class="mc-orig-larger">&nbsp;</td>
<td class="mc-orig-larger">9</td>
</tr>
<tr style="text-align: center;">
<td class="mc-orig-large">4</td>
<td class="mc-orig-larger">&nbsp;</td>
<td class="mc-orig-larger">16</td>
</tr>
<tr style="text-align: center;">
<td class="mc-orig-large">5</td>
<td class="mc-orig-larger">&nbsp;</td>
<td class="mc-orig-larger">25</td>
</tr>
<tr style="text-align: center;">
<td class="mc-orig-large"><div class="mc-orig-center">6</div></td>
<td class="mc-orig-larger">&nbsp;</td>
<td class="mc-orig-larger">36</td>
</tr>
<tr style="text-align: center;">
<td class="mc-orig-large"><div class="mc-orig-center">7</div></td>
<td class="mc-orig-larger">&nbsp;</td>
<td class="mc-orig-larger">49</td>
</tr>
</table>
</div>

<h2>一般来说</h2>

<p class="mc-orig-larger">它对所有数都成立。</p>
<p>试试下面的滑块（注意：'...' 表示小数会一直延续下去）：</p>

<div class="mc-mif-widget" data-mif-widget="sqrt-slider"></div>
<p>用滑块回答这些问题：</p>
<ul>
<li><b>8</b> 的平方根是多少？</li>
<li><b>9</b> 的平方根是多少？</li>
<li><b>10</b> 的平方根是多少？</li>
<li><b>1</b> 的平方是多少？</li>
<li><b>1.1</b> 的平方是多少？</li>
<li><b>0.5</b> 的平方是多少？</li>
<li><b>0.1</b> 的平方是多少？</li>
</ul>

<h2>负数</h2>

<p>我们前面发现可以把负数平方：</p>

<div class="mc-orig-example">
<h3>例子：(−3) 的平方</h3>

<p class="mc-orig-center mc-orig-larger">(−3) × (−3) = <b>9</b></p>
</div>

<p>当然 3 × 3 = <b>9</b> 也是。</p>
<p class="mc-orig-center mc-orig-larger">所以 9 的平方根可以是 <b>−3</b> 或 <b>+3</b></p>

<div class="mc-orig-example">
<h3>例子：25 的平方根是什么？</h3>

<p class="mc-orig-center mc-orig-larger">(−5) × (−5) = 25</p>
<p class="mc-orig-center mc-orig-larger">5 × 5 = 25</p>
<p>所以 25 的平方根是 <b>−5</b> 和 <b>+5</b></p>
</div>

<h2>平方根符号</h2>

<div class="mc-orig-float-lt" style="margin: 15px;"><img src="/images/algebra/square-root.svg" alt="表示平方根的根号" height="71" width="44"></div>
<p>这是表示「平方根」的专用符号，它像一枚对勾，<br>
很可能源自拉丁语词 <i>radix</i>（根）的字母「r」。<br>
<br>
它叫<i><b>根号</b></i>，总能让数学看起来很神气！</p>
<p>我们可以这样用它：</p>
<p class="mc-orig-center"><img src="/images/algebra/square-root-9.svg" alt="9 的平方根是 3" height="33" width="98"><br>
我们读作 <i><b>「9 的平方根等于 3」</b></i></p>

<div class="mc-orig-example">
<h3>例子：√25 是多少？</h3>

<p>25 = 5 × 5，换句话说，当把 5 自己乘自己（5 × 5）就得到 25</p>
<p><b>所以答案是：</b></p>
<p class="mc-orig-center mc-orig-larger">√25 = 5</p>
</div>

<div class="mc-orig-headsup">
<p>但等等！平方根<b>也可以是 −5</b> 吧？因为 (−5) × (−5) = <b>25</b> 也一样。</p>
<ul>
<li>嗯，<b>25 的平方根</b>可以是 −5 或 +5</li>
<li>但用<b>根号 <span class="mc-orig-larger">√</span></b> 时，我们只给出<b>正的（或零）结果</b></li>
</ul>
<div class="mc-orig-words">
<p>这个正结果叫作<b>主平方根</b>。</p>
</div>

</div>

<div class="mc-orig-example">
<h3>例子：</h3>

<p class="mc-orig-center">36 的平方根是 <span class="mc-orig-larger">6 <b>和</b> −6</span></p>
<p class="mc-orig-center">但 <span class="mc-orig-larger">√36 = 6</span>（不是 −6）</p>
</div>

<h2>完全平方数</h2>

<p><b>完全平方数</b>，也叫<b>平方数</b>，是<a href="https://www.mathsisfun.com/whole-numbers.html" target="_blank" rel="noopener">整数</a>的平方：</p>
<div class="mc-orig-simple-table">

<table class="mc-orig-center">
<tr>
<td>&nbsp;</td>
<td style="text-align: right;"><b>完全<br>
平方数</b></td>
</tr>
<tr>
<td>0</td>
<td style="text-align: right;"><b>0</b></td>
</tr>
<tr>
<td>1</td>
<td style="text-align: right;"><b>1</b></td>
</tr>
<tr>
<td>2</td>
<td style="text-align: right;"><b>4</b></td>
</tr>
<tr>
<td>3</td>
<td style="text-align: right;"><b>9</b></td>
</tr>
<tr>
<td>4</td>
<td style="text-align: right;"><b>16</b></td>
</tr>
<tr>
<td>5</td>
<td style="text-align: right;"><b>25</b></td>
</tr>
<tr>
<td>6</td>
<td style="text-align: right;"><b>36</b></td>
</tr>
<tr>
<td>7</td>
<td style="text-align: right;"><b>49</b></td>
</tr>
<tr>
<td>8</td>
<td style="text-align: right;"><b>64</b></td>
</tr>
<tr>
<td>9</td>
<td style="text-align: right;"><b>81</b></td>
</tr>
<tr>
<td>10</td>
<td style="text-align: right;"><b>100</b></td>
</tr>
<tr>
<td>11</td>
<td style="text-align: right;"><b>121</b></td>
</tr>
<tr>
<td>12</td>
<td style="text-align: right;"><b>144</b></td>
</tr>
<tr>
<td>13</td>
<td style="text-align: right;"><b>169</b></td>
</tr>
<tr>
<td>14</td>
<td style="text-align: right;"><b>196</b></td>
</tr>
<tr>
<td>15</td>
<td style="text-align: right;"><b>225</b></td>
</tr>
<tr>
<td>&nbsp;</td>
<td style="text-align: right;">以此类推……</td>
</tr>
</table>
</div>

<p>尽量把它们记到 12。</p>

<h2>计算平方根</h2>

<p>算完全平方数的平方根很容易，但算其他数的平方根<b>非常难</b>。</p>

<div class="mc-orig-example">
<h3>例子：√10 是多少？</h3>

<p>嗯，3 × 3 = 9，4 × 4 = 16，所以我们可以猜答案在 3 和 4 之间。</p>
<ul>
<li>试试 3.5：<i>3.5 × 3.5 = 12.25</i></li>
<li>试试 3.2：<i>3.2 × 3.2 = 10.24</i></li>
<li>试试 3.1：<i>3.1 × 3.1 = 9.61</i></li>
<li>……</li>
</ul>
<p>离 10 越来越近了，但要得到一个好答案得花很长时间！</p>

<table style="border: 0; margin: auto;">
<tr>
<td>
<p class="mc-orig-float-lt"><a href="https://www.mathsisfun.com/calculator-precision.html" target="_blank" rel="noopener"><img src="/images/style/calculator.svg" alt="计算器" height="120" width="88"></a></p>
<p>到这一步，我拿出计算器，它显示：</p>
<div class="mc-orig-center">
<p><i>3.1622776601683793319988935444327</i></p>
</div>

<p>但数字会一直延伸下去，没有任何规律。</p>
<p>所以连计算器的答案都<b>只是一个<i>近似值</i>！</b></p></td>
</tr>
</table>
<p class="mc-orig-center mc-orig-large">因为小数永远不会结束，我们通常会把答案<b><a href="https://www.mathsisfun.com/rounding-numbers.html" target="_blank" rel="noopener">四舍五入</a></b>：</p>
<p class="mc-orig-center mc-orig-large">√10 = <b>3.162</b>（四舍五入到 3 位小数）。</p>
<p><i>注：这类数叫<a href="https://www.mathsisfun.com/irrational-numbers.html" target="_blank" rel="noopener">无理数</a>，想了解更多可以看一看。</i></p>
</div>

<h2>最简单的平方根算法</h2>

<table class="mc-orig-simple-table" style="border: 0; margin: auto;">
<tr>
<td><img src="/images/calculator-square-root.gif" alt="平方根键" height="58" width="57"></td>
<td>&nbsp;</td>
<td class="mc-orig-larger">用计算器上的平方根键！</td>
<td class="mc-orig-larger">&nbsp;</td>
<td class="mc-orig-larger"><span class="mc-orig-float-lt"><img src="/images/numbers/square-root-button.jpg" alt="平方根键" height="69" width="124"></span></td>
</tr>
</table>

<p>同时也要用常识确认答案是对的。</p>

<h2>有趣的平方根算法</h2>

<p>有一种有趣的求平方根的方法，叫<b>除与平均法</b>（Divide and Average Method）。每转一圈就更准确一点。</p>
<p>先<b>猜</b>一个数，例如，我们猜 4 是 10 的平方根：</p>
<div class="mc-orig-float-lt"><img src="/images/style/rotate.svg" alt="表示循环或重复过程的旋转箭头。" height="96" width="87"></div>

<ul class="mc-orig-list-large">
<li><b>除</b>：用你的数除以猜测值（10 / 4 = 2.5）</li>
<li><b>加</b>：把结果加到猜测值上（4 + 2.5 = 6.5）</li>
<li><b>减半</b>：除以 2（6.5 / 2 = 3.25）</li>
<li>把它设为<b>新的猜测值</b>，然后重复这些步骤</li>
</ul>
<ul class="mc-orig-disc">
<li>第一次尝试把我们从 4 得到 <b>3.25</b></li>
<li>再来一次得到 <b>3.163</b></li>
<li>再来一次得到 <b>3.1623</b></li>
</ul>
<p>转了 3 圈之后，答案是 3.1623，这已经相当好，因为：</p>
<p class="mc-orig-center"><b>3.1623 &times; 3.1623 = 10.00014</b></p>
<p>现在……<b>你</b>为什么不试试用这个方法算 2 的平方根呢？</p>

<h3>怎样猜</h3>

<p>如果我们得为一个难数猜平方根，比如「82,163」……？</p>
<p>在那种情况下，我们可以想：「82,163」有 5 位数，所以平方根可能有 3 位数（100&times;100=10,000），而 8（第一个数字）的平方根大约是 3（3&times;3=9），所以 300 是个好开头。</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-fun">

<h3>平方根日</h3>

<p>2016 年 4 月 4 日是平方根日，因为日期看起来像 <b>4/4/16</b></p>
<p>下一个是 2025 年 5 月 5 日（5/5/25）</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=309&amp;site=1&amp;qs=309_310_315_1082_1083_2040_3156_2041_2042_3154" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=310&amp;site=1&amp;qs=309_310_315_1082_1083_2040_3156_2041_2042_3154" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=315&amp;site=1&amp;qs=309_310_315_1082_1083_2040_3156_2041_2042_3154" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1082&amp;site=1&amp;qs=309_310_315_1082_1083_2040_3156_2041_2042_3154" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1083&amp;site=1&amp;qs=309_310_315_1082_1083_2040_3156_2041_2042_3154" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2040&amp;site=1&amp;qs=309_310_315_1082_1083_2040_3156_2041_2042_3154" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3156&amp;site=1&amp;qs=309_310_315_1082_1083_2040_3156_2041_2042_3154" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2041&amp;site=1&amp;qs=309_310_315_1082_1083_2040_3156_2041_2042_3154" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2042&amp;site=1&amp;qs=309_310_315_1082_1083_2040_3156_2041_2042_3154" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3154&amp;site=1&amp;qs=309_310_315_1082_1083_2040_3156_2041_2042_3154" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/square-root.html" target="_blank" rel="noopener">代数里的平方与平方根</a></li>
<li><a href="https://www.mathsisfun.com/geometry/paper-sizes.html" target="_blank" rel="noopener">纸张尺寸（基于 √2）</a></li>
<li><a href="https://www.mathsisfun.com/irrational-numbers.html" target="_blank" rel="noopener">无理数</a></li>
<li><a href="https://www.mathsisfun.com/surds.html" target="_blank" rel="noopener">根式</a></li>
<li><a href="https://www.mathsisfun.com/scientific-calculator.html" target="_blank" rel="noopener">科学计算器</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 6 项先打开数学乐原文。</p>
</div>
