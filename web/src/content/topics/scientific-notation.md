---
id: scientific-notation
title: 科学记数法
faithful: true
seo_title: "科学记数法：怎么把大数小数写成 a × 10ⁿ（含工程记数法）"
section: numbers
chapter: powers
category: 数
level: 初中
summary: "科学记数法把数写成两部分：一个 1 到 10 之间的数字，乘以 10 的某次幂。"
interaction: percent-bar
interaction_note: "拖动滑块，看小数点在科学记数法里怎样移动。"
examples:
  - question: "700 用科学记数法怎么写？"
    answer: "7 × 10²"
    note: "700 = 7 × 100 = 7 × 10²。"
  - question: "4,900,000,000 用科学记数法怎么写？"
    answer: "4.9 × 10⁹"
    note: "1,000,000,000 = 10⁹，所以 4,900,000,000 = 4.9 × 10⁹。"
  - question: "0.0055 用科学记数法怎么写？"
    answer: "5.5 × 10⁻³"
    note: "0.0055 = 5.5 × 0.001 = 5.5 × 10⁻³。"
  - question: "3.2 用科学记数法怎么写？"
    answer: "3.2 × 10⁰"
    note: "小数点不用移动，所以幂是 10⁰。"
exercises:
  - kind: concept
    question: "科学记数法里「数字」部分要在什么范围？"
    options:
      - 1 和 10 之间
      - 1 和 100 之间
      - 0 和 1 之间
      - 任何数都行
    answer: 0
    hint: 数字部分可以是 1，但绝不能是 10 或更大。
    note: "数字部分要在 1 和 10 之间（可以是 1，但绝不能是 10 或更大）。"
  - kind: calc
    question: "385,000,000 用科学记数法怎么写？"
    options:
      - "3.85 × 10⁸"
      - "3.85 × 10⁹"
      - "38.5 × 10⁷"
      - "3.85 × 10⁷"
    answer: 0
    hint: "100,000,000 = 10⁸。"
    note: "385,000,000 = 3.85 × 10⁸。"
  - kind: transfer
    question: "工程记数法只用 3 的倍数的十次幂，27,000 写成？"
    options:
      - "27 × 10³"
      - "2.7 × 10³"
      - "2.7 × 10⁴"
      - "270 × 10³"
    answer: 0
    hint: "27,000 = 27 × 1,000 = 27 × 10³。"
    note: "工程记数法里 27,000 写成 27 × 10³。"
checks:
  - label: 700 除以 100
    value: "700/100"
    expect: "7"
  - label: 4,900,000,000 里的 4.9
    value: "4900000000/10**9"
    expect: "4.9"
  - label: 385,000,000 里的 3.85
    value: "385000000/10**8"
    expect: "3.85"
  - label: 5326.6 里的 5.3266
    value: "5326.6/10**3"
    expect: "5.3266"
  - label: 0.0055 里的 5.5
    value: "0.0055*10**3"
    expect: "5.5"
  - label: 芯片体积的数字部分
    value: "2.56*1.4*2.75"
    expect: "9.856"
  - label: 芯片体积的 10 的幂
    value: "10**(-6)*10**(-7)*10**(-4)*10**17"
    expect: "1"
  - label: 19,300 米写成千米
    value: "19300/1000"
    expect: "19.3"
  - label: 0.00012 秒写成 120 × 10⁻⁶
    value: "0.00012*10**6"
    expect: "120"
updated: "2026-12-16"
---

<p><b>科学记数法</b>（英国也叫<a href="https://www.mathsisfun.com/algebra/standard-form.html" target="_blank" rel="noopener">标准形式</a>）是一种特殊的写数方法：</p>

<table class="mc-orig-simple-table" style="border: 0; margin: auto;">
<tr>
<td style="text-align: right;">像这样：</td>
<td style="width: 30px;">&nbsp;</td>
<td style="text-align: center;"><img src="/images/numbers/scientific-notation-a.svg" alt="数字 700 表示成 7 乘 10 的平方" height="51" width="257"></td>
</tr>
<tr>
<td style="text-align: right;">&nbsp;</td>
<td style="width: 30px;">&nbsp;</td>
<td style="text-align: center;">&nbsp;</td>
</tr>
<tr>
<td style="text-align: right;">或者这样：</td>
<td style="width: 30px;">&nbsp;</td>
<td style="text-align: center;"><img src="/images/numbers/scientific-notation-b.svg" alt="49 亿 表示成 4.9 乘 10 的 9 次方" height="53" width="391"></td>
</tr>
</table>

<p>它让非常大或非常小的值变得好用。</p>

<h2>好，它是怎么运作的？</h2>

<div class="mc-orig-example">
<h3>例子：700</h3>

<p>为什么 700 在科学记数法里写成 <span class="mc-orig-center"><b>7 × 10<sup>2</sup></b> 呢？</span></p>
<div class="mc-orig-so"> 700 = 7 × 100</div>

<div class="mc-orig-so">而 100 = 10<sup>2</sup> <i>（见<a href="https://www.mathsisfun.com/index-notation-powers.html" target="_blank" rel="noopener">10 的幂</a>）</i>
</div>

<div class="mc-orig-so">所以 700 = <b>7 × 10<sup>2</sup></b></div>

<p class="mc-orig-center"><b>700</b> 和 <b>7 × 10<sup>2</sup></b> 的值一样，只是写法不同。</p>
</div>

<div class="mc-orig-example">
<h3>例子：4,900,000,000</h3>

<p>&nbsp; &nbsp; 1,000,000,000 = 10<sup>9</sup>，<br>
所以 4,900,000,000 = <b>4.9 × 10<sup>9</sup></b>（科学记数法）</p>
</div>

<div class="mc-orig-example">
<div class="mc-orig-float-rt"><img src="/images/physics/moon-full.jpg" alt="月亮" height="185" width="187"></div>

<h3>例子：地球到月球大约 385,000,000 米</h3>

<p>&nbsp;100,000,000 = 10<sup>8</sup>，<br>
385,000,000 = <b>3.85 × 10<sup>8</sup></b>（科学记数法）</p>
</div>

<p class="mc-orig-larger">这个数写成<b>两部分</b>：</p>
<div class="mc-orig-bigul">
<ul>
<li>只是<b>数字</b>，小数点放在第一个数字后面，后面跟着</li>
<li><b>× 10 的<a href="https://www.mathsisfun.com/index-notation-powers.html" target="_blank" rel="noopener">某次幂</a></b>，它把小数点放到该去的位置<br>
（也就是显示小数点要移动几位）。</li>
</ul>
</div>

<p class="mc-orig-center"><img src="/images/numbers/scientific-notation.svg" alt="把 5326.6 转成科学记数法，显示小数点的移动" height="91" width="318"><br>
在这个例子里，5326.6 写成 <b>5.3266 × 10<sup>3</sup></b>，<br>
因为 5326.6 = 5.3266 × 1000 = 5.3266 × 10<sup>3</sup></p>

<h2>自己试试看</h2>

<p>输入一个数，看看它的科学记数法：</p>

<div class="mc-mif-widget" data-mif-widget="sci-notation"></div>

<p>现在试着自己用科学记数法：</p>

<div class="mc-mif-widget" data-mif-widget="sci-notation-num"></div>

<h2>其他写法</h2>

<p class="mc-orig-float-rt"><b style="font: 36px Arial; color: blue;">3.1 × 10^8</b></p>
<p>我们可以用 <b>^</b> 符号（在键盘 6 上面），因为它好打。</p>

<div class="mc-orig-example">
<h3>例子：<b>3 ×</b> <b>10^4 和 3 × 10<sup>4</sup> 一样</b></h3>

<p class="mc-orig-center mc-orig-large">3 × 10^4 = 3 × 10 × 10 × 10 × 10 = 30,000</p>
</div>

<p>计算器常常像这样用「E」或「e」：</p>
<p class="mc-orig-center"><img src="/images/numbers/calculator-e-notation.jpg" alt="计算器屏幕显示 3.12E4" height="50" width="200"></p>
<div style="clear: both;"></div>

<div class="mc-orig-example">
<h3>例子：<b>6E+</b><b>5 和 6 × 10<sup>5</sup> 一样</b></h3>

<p class="mc-orig-center mc-orig-large">6E+5 = 6 × 10 × 10 × 10 × 10 × 10 = 600,000</p>
</div>

<div class="mc-orig-example">
<h3>例子：<b>3.12E4</b><b> 和 3.12 × 10<sup>4</sup> 一样</b></h3>

<p class="mc-orig-center mc-orig-large">3.12E4 = 3.12 × 10 × 10 × 10 × 10 = 31,200</p>
</div>

<h2>怎么做</h2>

<p class="mc-orig-center"><b>要找出 10 的幂，就想「我要把小数点移动几位？」</b></p>

<table class="mc-orig-simple-table" style="border: 0;">
<tr>
<td><img src="/images/style/left-arrow.gif" alt="左箭头" height="46" width="46"></td>
<td>当这个数是 10 或更大时，小数点要往<b>左</b>移，10 的幂是<b>正</b>的。</td>
</tr>
<tr>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td><img src="/images/style/right-arrow.gif" alt="右箭头" height="46" width="46"></td>
<td>
<p>当这个数比 1 小时，小数点要往<b>右</b>移，所以 10 的幂是<b>负</b>的。</p></td>
</tr>
</table>

<div class="mc-orig-example">
<h3>例子：0.0055 写成 <b>5.5 × 10<sup>-3</sup></b></h3>

<p><br>
因为 0.0055 = 5.5 × 0.001 = 5.5 × 10<sup>-3</sup></p>
</div>

<div class="mc-orig-example">
<h3>例子：3.2 写成 <b>3.2 × 10<sup>0</sup></b></h3>

<p><br>
我们根本不用移动小数点，所以幂是 <b>10<sup>0</sup></b></p>
<p>但它现在已经是科学记数法了</p>
</div>

<h2>检查一下！</h2>

<p>把数放进科学记数法之后，只要检查：</p>
<ul>
<li>「数字」部分在 1 和 10 之间（可以是 1，但绝不能是 10 或更大）</li>
<li>「幂」部分准确显示小数点要移动几位</li>
</ul>

<h2>为什么用它？</h2>

<p>因为处理非常大或非常小的数时它更方便，这在科学和工程工作中很常见。</p>

<div class="mc-orig-example">
<h3>例子：写（和读）1.3 × 10<sup>-9</sup> 比 0.0000000013 更容易</h3>

</div>

<p>它也能让计算更容易，就像这个例子：</p>

<div class="mc-orig-example">
<h3>例子：计算机芯片里的一小块空间，量出来宽 0.00000256 米、长 0.00000014 米、高 0.000275 米。</h3>

<p><b>它的体积是多少？</b></p>
<p>让我们先把三个长度换成科学记数法：</p>
<ul>
<li>宽：0.000 002 56 米 = 2.56×10<sup>-6</sup></li>
<li>长：0.000 000 14 米 = 1.4×10<sup>-7</sup></li>
<li>高：0.000 275 米 = 2.75×10<sup>-4</sup></li>
</ul>
<p>然后把数字部分相乘（先不管 ×10）：</p>
<p>2.56 × 1.4 × 2.75 = 9.856</p>
<p>最后，把 ×10 的部分相乘：</p>
<p>10<sup>-6</sup> × 10<sup>-7</sup> × 10<sup>-4</sup> = 10<sup>-17</sup>（比看起来容易，只要把 <b>−6、−4 和 −7 加在一起</b>）</p>
<p class="mc-orig-larger">结果是 <b>9.856×10<sup>-17</sup> 米<sup>3</sup></b></p>
</div>

<p>它在科学里用得很多：</p>

<div class="mc-orig-example">
<div class="mc-orig-float-rt"><img src="/images/physics/sun-horizon.jpg" alt="太阳" height="111" width="150"></div>

<h3>例子：太阳、月亮和行星</h3>

<p>我们的太阳质量是 1.988 × 10<sup>30</sup> 千克。</p>
<p>比写 1,988,000,000,000,000,000,000,000,000,000 千克容易<br>
（而且那个数会给人一种「很多位都准确」的错觉。）</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-simple-table">

<table style="border: 0; margin: auto;">
<tr>
<td>

<h3>玩一玩！</h3>

<p>在<a href="https://www.mathsisfun.com/gravity-freeplay.html" target="_blank" rel="noopener">重力自由玩</a>里<br>
使用科学记数法</p></td>
<td><a href="https://www.mathsisfun.com/gravity-freeplay.html" target="_blank" rel="noopener"><img src="/images/numbers/gravity-freeplay-thumb.gif" alt="重力自由玩" height="103" width="245"></a></td>
</tr>
</table>
</div>

<div class="mc-orig-gap"></div>

<p>它还能省空间！下面是在棋盘上每个格子上翻倍会发生的事：</p>
<p class="mc-orig-center"><img src="/images/numbers/chess-board-double.svg" alt="棋盘显示每个格子上数字的指数增长" height="410" width="410"><br>
数值经过四舍五入，所以 53,6870,912 显示成 5×10<sup>8</sup></p>
<p>最后那个值显示为 9×10<sup>18</sup>，实际是 9,223,372,036,854,775,808</p>

<h2>工程记数法</h2>

<p>工程记数法像科学记数法，只不过我们只用 3 的倍数的十次幂（比如 10<sup>3</sup>、10<sup>-3</sup>、10<sup>12</sup> 等等）。</p>

<div class="mc-orig-example">
<h3>例子：</h3>

<ul>
<li>2,700 写成 <b>2.7 × 10<sup>3</sup></b></li>
<li>27,000 写成 <b>27 × 10<sup>3</sup></b></li>
<li>270,000 写成 <b>270 × 10<sup>3</sup></b></li>
<li>2,700,000 写成 <b>2.7 × 10<sup>6</sup></b></li>
</ul>
</div>

<div class="mc-orig-example">
<h3>例子：0.00012 写成 <b>120 × 10<sup>-6</sup></b></h3>

</div>

<p>注意，「数字」部分现在可以在 1 到 1,000 之间（可以是 1，但绝不能是 1,000）。</p>
<p>好处是我们能把 <b>×10</b> 换成<a href="https://www.mathsisfun.com/metric-numbers.html" target="_blank" rel="noopener">公制数</a>。于是我们可以用标准词（如千、百万）、前缀（如 kilo、mega）或者符号（k、M 等等）</p>
<p class="mc-orig-center"><img src="/images/measure/metric-prefixes.svg" alt="公制前缀" height="84" width="397"><br>
3 的幂正好配上我们的<a href="https://www.mathsisfun.com/metric-numbers.html" target="_blank" rel="noopener">公制数</a>系统：<br>
10<sup>6</sup> 是 <b>mega</b>，10<sup>3</sup> 是 <b>kilo</b>，10<sup>-3</sup> 是 <b>milli</b>，等等。</p>

<div class="mc-orig-example">
<p>例子：19,300 米写成 <b>19.3 × 10<sup>3</sup> 米，或 19.3 千米</b></p>
</div>

<div class="mc-orig-example">
<p>例子：0.00012 秒写成 <b>120 × 10<sup>-6</sup> 秒，或 120 微秒</b></p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1340&amp;site=1&amp;qs=1340_1341_1342_1344_1345_5077_5078_5079_1343_1346_1347_5080" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1341&amp;site=1&amp;qs=1340_1341_1342_1344_1345_5077_5078_5079_1343_1346_1347_5080" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1342&amp;site=1&amp;qs=1340_1341_1342_1344_1345_5077_5078_5079_1343_1346_1347_5080" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1344&amp;site=1&amp;qs=1340_1341_1342_1344_1345_5077_5078_5079_1343_1346_1347_5080" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1345&amp;site=1&amp;qs=1340_1341_1342_1344_1345_5077_5078_5079_1343_1346_1347_5080" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5077&amp;site=1&amp;qs=1340_1341_1342_1344_1345_5077_5078_5079_1343_1346_1347_5080" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5078&amp;site=1&amp;qs=1340_1341_1342_1344_1345_5077_5078_5079_1343_1346_1347_5080" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5079&amp;site=1&amp;qs=1340_1341_1342_1344_1345_5077_5078_5079_1343_1346_1347_5080" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1343&amp;site=1&amp;qs=1340_1341_1342_1344_1345_5077_5078_5079_1343_1346_1347_5080" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1346&amp;site=1&amp;qs=1340_1341_1342_1344_1345_5077_5078_5079_1343_1346_1347_5080" target="_blank" rel="noopener">问题10&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1347&amp;site=1&amp;qs=1340_1341_1342_1344_1345_5077_5078_5079_1343_1346_1347_5080" target="_blank" rel="noopener">问题11&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5080&amp;site=1&amp;qs=1340_1341_1342_1344_1345_5077_5078_5079_1343_1346_1347_5080" target="_blank" rel="noopener">问题12&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/index-notation-powers.html" target="_blank" rel="noopener">10 的幂</a></li>
<li><a href="https://www.mathsisfun.com/decimals.html" target="_blank" rel="noopener">小数</a></li>
<li><a href="https://www.mathsisfun.com/metric-numbers.html" target="_blank" rel="noopener">公制数</a></li>
<li><a href="https://www.mathsisfun.com/measure/lengths-small-large.html" target="_blank" rel="noopener">从非常小到非常大的长度</a></li>
<li><a href="https://www.mathsisfun.com/exponent.html" target="_blank" rel="noopener">指数</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 5 项先打开数学乐原文；其中「小数」「指数」本站已有对应主题页，可从课程目录进入。</p>
</div>
