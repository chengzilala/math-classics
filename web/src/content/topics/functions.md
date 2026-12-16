---
id: functions
title: 函数是什么
faithful: true
seo_title: "函数是什么：输入、关系、输出与集合定义图文讲解"
section: algebra
chapter: functions
category: 代数
level: 初中
summary: "函数把一个输入对应到一个输出：每个输入值都正好有一个输出值。"
interaction: linear-function
interaction_note: "拖动下方的直线图，感受输入与输出的对应关系。"
examples:
  - question: "「乘以 2」这个函数，输入是 50，输出是多少？"
    answer: "100"
    note: "50 × 2 = 100。"
  - question: "f(x) = x²，输入是 4，输出是多少？"
    answer: "16"
    note: "f(4) = 4² = 16。"
  - question: "树每年长 20 cm，h(age) = age × 20。年龄 10 年时高度是多少？"
    answer: "200 cm"
    note: "h(10) = 10 × 20 = 200 cm。"
  - question: "f(x) = 1 − x + x²，f(2) 等于多少？"
    answer: "3"
    note: "f(2) = 1 − 2 + 2² = 3。"
exercises:
  - kind: concept
    question: "函数必须满足下面哪一条？"
    options:
      - 每个输入值都正好有一个输出值
      - 每个输入值可以有两个输出值
      - 有的输入值可以没有输出
    answer: 0
    hint: 回顾「函数的两件重要的事」。
    note: "函数要覆盖每个输入，而且一个输入只能对应一个输出。"
  - kind: calc
    question: "关系 x → x³，当 x = 1.1 时输出是多少？"
    options:
      - "1.331"
      - "1.1"
      - "3.3"
      - "11"
    answer: 0
    hint: "1.1 × 1.1 × 1.1。"
    note: "1.1³ = 1.331。"
  - kind: transfer
    question: "集合 {(2,4), (2,5), (7,3)} 是函数吗？"
    options:
      - 不是，因为输入 2 对应了 4 和 5 两个输出
      - 是，因为每个输入都在集合里
      - 是，因为输出都是整数
      - 不是，因为 7 只有一个输出
    answer: 0
    hint: "检查同一个输入是否出现了两个不同的输出。"
    note: "输入 2 同时对应 4 和 5，不是「唯一输出」，所以不是函数。"
checks:
  - label: f(4) = x² 的输出
    value: "4**2"
    expect: "16"
  - label: 1.1 的立方
    value: "1.1**3"
    expect: "1.331"
  - label: (−0.1) 的立方
    value: "(-0.1)**3"
    expect: "-0.001"
  - label: 3 的立方
    value: "3**3"
    expect: "27"
  - label: 树 10 年的高度
    value: "10*20"
    expect: "200"
  - label: f(2) = 1 − x + x²
    value: "1-2+2**2"
    expect: "3"
  - label: 年龄 3.2 年的树高
    value: "3.2*20"
    expect: "64"
updated: "2026-12-16"
---

<p class="mc-orig-center"><span class="mc-orig-larger">函数把一个输入和一个输出关联起来。</span></p>

<p class="mc-orig-float-lt"><img src="/images/sets/function-cogs.svg" alt="函数齿轮" height="137" width="200"></p>

<p><br></p>

<p>它就像一台有输入和输出的机器。</p>
<p>而输出总是以某种方式和输入联系在一起。</p>

<div style="clear:both"></div>

<div class="mc-orig-simple-table">
<table class="mc-orig-center" style="border: 0; margin:auto;">
<tr>
<td class="mc-orig-huge">&nbsp; f(x) &nbsp;</td>
<td>
<p>「<b>f(x) = ...</b>」是写函数最经典的写法。<br>
还有别的写法，你以后会看到！</p>
</td>
</tr>
</table>
</div>

<h2>输入、关系、输出</h2>

<p>我们会有很多种理解函数的方式，但总离不开三个主要部分：</p>
<ul>
<li>输入</li>
<li>关系</li>
<li>输出</li>
</ul>

<div class="mc-orig-example">
<h3>例子：「乘以 2」是一个很简单的函数。</h3>

<p>这是它的三个部分：</p>

<div class="mc-orig-center">
<table class="mc-orig-table mc-orig-center" style="border-spacing: 5px;" border="1">
<tr>
<th scope="col" class="mc-orig-center">输入</th>
<th scope="col" class="mc-orig-center"><b><i>关系</i></b></th>
<th scope="col" class="mc-orig-center">输出</th>
</tr>
<tr>
<td style="text-align:center;">0</td>
<td style="text-align:center;">× 2</td>
<td style="text-align:center;">0</td>
</tr>
<tr>
<td style="text-align:center;">1</td>
<td style="text-align:center;">× 2</td>
<td style="text-align:center;">2</td>
</tr>
<tr>
<td style="text-align:center;">7</td>
<td style="text-align:center;">× 2</td>
<td style="text-align:center;">14</td>
</tr>
<tr>
<td style="text-align:center;">10</td>
<td style="text-align:center;">× 2</td>
<td style="text-align:center;">20</td>
</tr>
<tr>
<td style="text-align:center;">...</td>
<td style="text-align:center;">...</td>
<td style="text-align:center;">...</td>
</tr>
</table>
</div>

<p>如果输入是 50，输出是多少？</p>
</div>

<h2>函数的一些例子</h2>

<ul class="mc-orig-disc">
<li><b>x<sup>2</sup></b>（平方）是一个函数</li>
<li><b>x<sup>3</sup>+1</b> 也是一个函数</li>
<li><a href="https://www.mathsisfun.com/sine-cosine-tangent.html" target="_blank" rel="noopener">正弦、余弦和正切</a>是三角学里用到的函数</li>
<li>还有多得多！</li>
</ul>

<p>不过我们不去看某一个具体的函数……<br>
<span class="mc-orig-indent50px">……而是来看函数的<b>一般想法</b>。</span></p>

<h2>名字</h2>

<p>首先，给函数起个<b>名字</b>很有用。</p>
<p>最常见的名字是「<i><b>f</b></i>」，但也可以用别的名字，比如「<i><b>g</b></i>」……甚至想的话叫「<i><b>橘子酱</b></i>」也行。</p>
<p>不过我们就用「f」吧：</p>
<p class="mc-orig-center"><img src="/images/sets/function-fx-x2.svg" alt="f(x) = x^2" height="92" width="381"></p>
<p class="mc-orig-center mc-orig-larger">我们读作<i>「f 在 x 处等于 x 的平方」</i></p>
<p><b>进入</b>函数的东西写在函数名后面的括号 () 里：</p>
<p class="mc-orig-center mc-orig-larger">所以 <b><i>f(x)</i></b> 告诉我们这个函数叫「<b><i>f</i></b>」，而「<b><i>x</i></b>」<b>进</b>到里面去</p>
<p>而且我们通常会看到函数对输入做了什么：</p>
<p class="mc-orig-center mc-orig-larger"><b><i>f(x) = x<sup>2</sup></i></b> 告诉我们函数「<i><b>f</b></i>」拿起「<i><b>x</b></i>」把它平方。</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<p>例子：对于 <b>f(x) = x<sup>2</sup></b>：</p>
<ul>
<li>输入 4</li>
<li>得到输出 16</li>
</ul>
<p class="mc-orig-center">实际上我们可以写成 <b>f(4) = 16</b>。</p>
</div>

<div class="mc-orig-gap"></div>

<h2>「x」只是个占位符！</h2>

<p>不用太在意「x」，它只是在那里告诉我们输入放到哪里、会经历什么。</p>
<p>它可以是任何东西！</p>

<div class="mc-orig-center80">
<p>所以这个函数：</p>
<p class="mc-orig-center mc-orig-larger">f(x) = 1 − x + x<sup>2</sup></p>
<p>和下面这些是同一个函数：</p>
<ul>
<li>f(q) = 1 − q + q<sup>2</sup></li>
<li>h(A) = 1 − A + A<sup>2</sup></li>
<li>w(θ) = 1 − θ + θ<sup>2</sup></li>
</ul>
<p>变量（x、q、A 等）只是在那里告诉我们把数值放到哪里：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">f(<b>2</b>) = 1 − <b>2</b> + <b>2</b><sup>2</sup> = 3</span></p>
</div>

<div class="mc-orig-gap"></div>

<h2>有时函数没有名字</h2>

<p>有时候函数没有名字，我们会看到这样的东西：</p>
<p class="mc-orig-center mc-orig-larger">y = x<sup>2</sup></p>
<p>但仍然有：</p>
<ul>
<li>输入（x）</li>
<li>关系（平方）</li>
<li>以及输出（y）</li>
</ul>

<h2>关联</h2>

<p>开头我们说函数<b>像</b>一台机器。但函数其实并没有皮带、齿轮或任何会动的零件，也不会真的破坏我们放进去的东西！</p>
<p class="mc-orig-center mc-orig-larger">函数把一个输入<i><b>关联</b></i>到一个输出。</p>
<p>说「<b>f(4) = 16</b>」就像说 4 以某种方式和 16 有关系。或者说 4 → 16</p>

<div class="mc-orig-example">
<p class="mc-orig-float-lt"><img src="/images/sets/tree.jpg" alt="树" height="148" width="172"></p>
<p>例子：这棵树每年长 20 cm，所以树的高度和它的年龄<i><b>相关</b></i>，用函数 <i><b>h</b></i> 表示：</p>
<p class="mc-orig-center"><b><i>h</i>(age) = age × 20</b></p>
<p>所以，如果年龄是 10 年，高度就是：</p>
<p class="mc-orig-center"><span class="mc-orig-larger"><i>h</i>(10) = 10 × 20 = 200 cm</span></p>
<p>这里是一些示例数值：</p>
<div class="mc-orig-center">
<table class="mc-orig-table mc-orig-center" style="border-spacing: 5px;" border="1">
<tr>
<th scope="col" style="text-align:center;">age</th>
<th scope="col" style="text-align:center;"><b><i>h</i>(age) = age × 20</b></th>
</tr>
<tr>
<td style="text-align:center;">0</td>
<td style="text-align:center;">0</td>
</tr>
<tr>
<td style="text-align:center;">1</td>
<td style="text-align:center;">20</td>
</tr>
<tr>
<td style="text-align:center;">3.2</td>
<td style="text-align:center;">64</td>
</tr>
<tr>
<td style="text-align:center;">15</td>
<td style="text-align:center;">300</td>
</tr>
<tr>
<td style="text-align:center;">...</td>
<td style="text-align:center;">...</td>
</tr>
</table>
</div>
</div>

<div class="mc-orig-gap"></div>

<h2>函数会处理什么种类的东西？</h2>

<div class="mc-orig-indent50px">
<p class="mc-orig-larger"><i>「数」</i>看起来是显而易见的答案，但是……</p>
</div>

<table class="mc-orig-center">
<tr>
<td><br></td>
<td>
<p>……<b>哪些</b>数？</p>
<p>例如，树高函数 <b><i>h</i>(age) = age×20</b> 对小于零的年龄就毫无意义。</p>
</td>
</tr>
<tr>
<td><br></td>
<td>……它也可以是字母（「A」→「B」），或者身份代码（「A6309」→「通过」），或者更奇怪的东西。</td>
</tr>
</table>
<p>所以我们需要<b>更有力</b>的东西，这就是<a href="https://www.mathsisfun.com/sets/sets-introduction.html" target="_blank" rel="noopener">集合</a>登场的地方：</p>
<div class="mc-orig-simple-table">
<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/sets/various-reals.svg" alt="各种实数" height="61" width="115"></td>
<td>
<h3>集合就是一堆东西的汇集。</h3>
<p>这里是一些例子：</p>
<div class="mc-orig-indent50px">
<ul>
<li>偶数集合：{..., -4, -2, 0, 2, 4, ...}</li>
<li>衣服集合：{"帽子","衬衫",...}</li>
<li>质数集合：{2, 3, 5, 7, 11, 13, 17, ...}</li>
<li>小于 10 的 3 的正倍数：{3, 6, 9}</li>
</ul>
</div>
</td>
</tr>
</table>
</div>

<p>集合里的每一个<b>东西</b>（比如「4」或「帽子」）叫做<b>成员</b>，或者<b>元素</b>。</p>
<p>所以，函数取<b>一个集合的元素</b>，并给出<b>一个集合的元素</b>。</p>

<h2>函数是特别的</h2>

<p>但是函数有<b>特别的规则</b>：</p>

<ul>
<li>它必须对<b>每一个</b>可能的输入值都管用</li>
<li>而且对每个输入值只有<b>一种关系</b></li>
</ul>
<p>这可以用一句定义来说：</p>
<div class="mc-orig-def">
<p class="mc-orig-float-lt"><img src="/images/sets/function-sets.svg" alt="函数从集合 X 到 Y" height="157" width="253"></p>

<h3 class="mc-orig-center">函数的正式定义</h3>

<p class="mc-orig-center mc-orig-larger">函数把一个集合的<b>每一个元素</b><br>
和另一个集合（可以是同一个集合）里的<b>正好一个</b>元素关联起来。</p>
</div>

<div class="mc-orig-gap"></div>

<h2>两件重要的事！</h2>

<table style="border: 0; margin:auto;">
<tr>
<td class="mc-orig-center">
<p class="mc-orig-larger">1.</p></td>
<td style="width:550px;">
<p><span class="mc-orig-larger">「……每一个元素……」</span>意思是 <b>X</b> 里的每个元素都关联到 <b>Y</b> 里的某个元素。</p>
<p>我们说这个函数<i><b>覆盖</b></i>了 <b>X</b>（把它的每个元素都关联了）。</p>
<p>（不过 <b>Y</b> 里有些元素可能完全没被关联到，这没关系。）</p></td>
</tr>
</table>

<table style="border: 0; margin:auto;">
<tr>
<td class="mc-orig-center">
<p class="mc-orig-larger">2.</p></td>
<td style="width:550px;">
<p><span class="mc-orig-larger">「……正好一个……」</span>意思是函数是<i><b>单值的</b></i>。它不会对同一个输入给出 2 个或更多的结果。</p>
<p class="mc-orig-center mc-orig-large">所以「f(2) = 7 <b>或</b> 9」是不对的！</p></td>
</tr>
</table>

<table style="border: 0; margin:auto;">
<tr style="text-align:center;">
<td colspan="3">
<p>「一对多」<b>不</b>允许，但「多对一」<b>是</b>允许的：</p></td>
</tr>
<tr style="text-align:center;">
<td><img src="/images/sets/function-sets-1-2.gif" alt="函数" height="119" width="175"></td>
<td style="width:40px;">&nbsp;</td>
<td><img src="/images/sets/function-sets-2-1.gif" alt="函数" height="126" width="203"></td>
</tr>
<tr style="text-align:center;">
<td>（一对多）</td>
<td>&nbsp;</td>
<td>（多对一）</td>
</tr>
<tr style="text-align:center;">
<td>这在函数里是<b>不行</b>的</td>
<td style="width:40px;">&nbsp;</td>
<td>但这在函数里<b>是行</b>的</td>
</tr>
</table>
<p>当一种关系<b>不</b>遵守这两条规则时，它<b>就不是函数</b>……它仍然是一种<b>关系</b>，只是不是函数。</p>

<div class="mc-orig-example">
<h3>例子：关系 x → x<sup>2</sup></h3>

<p class="mc-orig-center"><img src="/images/sets/function-sets-x2.svg" alt="函数" height="157" width="253"></p>
<p class="mc-orig-center">也可以写成一张表：</p>

<div class="mc-orig-center">
<table class="mc-orig-table mc-orig-center" border="1">
<tr>
<th scope="col" class="mc-orig-center">X: x</th>
<th scope="col" class="mc-orig-center">Y: x<sup>2</sup></th>
</tr>
<tr>
<td style="text-align:center;">3</td>
<td style="text-align:center;">9</td>
</tr>
<tr>
<td style="text-align:center;">1</td>
<td style="text-align:center;">1</td>
</tr>
<tr>
<td style="text-align:center;">0</td>
<td style="text-align:center;">0</td>
</tr>
<tr>
<td style="text-align:center;">4</td>
<td style="text-align:center;">16</td>
</tr>
<tr>
<td style="text-align:center;">-4</td>
<td style="text-align:center;">16</td>
</tr>
<tr>
<td style="text-align:center;">...</td>
<td style="text-align:center;">...</td>
</tr>
</table>
</div><br>

<p><b>它是一个函数</b>，因为：</p>
<ul>
<li>X 里的每个元素都关联到 Y</li>
<li>X 里没有哪个元素有两条或更多关系</li>
</ul>
<p>所以它遵守规则。</p>
<p>（注意 <b>4</b> 和 <b>-4</b> 都关联到 <b>16</b>，这是允许的。）</p>
</div>

<div class="mc-orig-example">
<h3>例子：这个关系<b>不是</b>函数：</h3>

<p class="mc-orig-center"><img src="/images/sets/relation-not-function.svg" alt="函数" height="157" width="253"></p>
<p>它是一<b>种关系</b>，但<b>不是函数</b>，原因如下：</p>
<ul>
<li>X 里的值「3」在 Y 里没有关联</li>
<li>X 里的值「4」在 Y 里没有关联</li>
<li>值「5」关联到 Y 里不止一个值</li>
</ul>
<p>（但是 Y 里的「6」没有被关联到，这倒没关系）</p>
</div>

<div class="mc-orig-gap"></div>

<p class="mc-orig-float-lt"><img src="/images/sets/vertical-line-test.svg" alt="函数不是单值的" height="177" width="230"></p>

<h2>竖线检验</h2>

<p>在图象上，<b>单值</b>的意思是没有哪条竖线会穿过不止一个值。</p>
<p>如果它<b>穿过不止一次</b>，那它仍是一条合法的曲线，但<b>不是函数</b>。</p>
<p class="mc-orig-center80">有些类型的函数有更严格的规则，想多了解可以读<a href="https://www.mathsisfun.com/sets/injective-surjective-bijective.html" target="_blank" rel="noopener">单射、满射与双射</a></p>

<h2>无穷多个</h2>

<p>我举的例子只有少数几个值，但函数通常作用在有无穷多个元素的集合上。</p>

<div class="mc-orig-example">
<h3>例子：y = x<sup>3</sup></h3>

<ul>
<li>输入集合「X」是所有<a href="https://www.mathsisfun.com/numbers/real-numbers.html" target="_blank" rel="noopener">实数</a></li>
<li>输出集合「Y」也是所有实数</li>
</ul>
<p>我们没法把所有的值都列出来，所以这里只举几个例子：</p>

<table class="mc-orig-table mc-orig-center" border="1">
<tr>
<th scope="col" class="mc-orig-center">X: x</th>
<th scope="col" class="mc-orig-center">Y: x<sup>3</sup></th>
</tr>
<tr>
<td style="text-align:center; width:90px;">-2</td>
<td style="text-align:center; width:90px;">-8</td>
</tr>
<tr>
<td style="text-align:center; width:90px;">-0.1</td>
<td style="text-align:center; width:90px;">-0.001</td>
</tr>
<tr>
<td style="text-align:center; width:90px;">0</td>
<td style="text-align:center; width:90px;">0</td>
</tr>
<tr>
<td style="text-align:center; width:90px;">1.1</td>
<td style="text-align:center; width:90px;">1.331</td>
</tr>
<tr>
<td style="text-align:center; width:90px;">3</td>
<td style="text-align:center; width:90px;">27</td>
</tr>
<tr>
<td style="text-align:center; width:90px;">以此类推……</td>
<td style="text-align:center; width:90px;">以此类推……</td>
</tr>
</table>
<div class="mc-orig-gap"></div>
</div>

<h2>定义域、陪域与值域</h2>

<p>在我们上面的例子里</p>
<ul>
<li>集合「X」叫做<b>定义域</b>（Domain），</li>
<li>集合「Y」叫做<b>陪域</b>（Codomain），而</li>
<li>Y 里被指向的那些元素（函数实际产生的值）组成的集合叫做<b>值域</b>（Range）</li>
</ul>
<p>如果你想知道更多，我们有一个专门的页面讲<a href="https://www.mathsisfun.com/sets/domain-range-codomain.html" target="_blank" rel="noopener">定义域、值域与陪域</a>。</p>

<h2>名字真多！</h2>

<p>函数在数学里已经用了很长时间，出现了很多不同的名字和写法。</p>
<p>这里是一些你应该熟悉的常用术语：</p>
<p class="mc-orig-center"><img src="/images/sets/function-parts.svg" alt="函数的各个部分" height="245" width="579"></p>

<div class="mc-orig-example">
<h3>例子：<b>z = 2u<sup>3</sup></b>：</h3>

<ul>
<li>「u」可以叫做「自变量」</li>
<li>「z」可以叫做「因变量」（它<b>取决于</b> u 的值）</li>
</ul>
</div>

<div class="mc-orig-example">
<h3>例子：<b>f(4) = 16</b>：</h3>

<ul>
<li>「4」可以叫做「自变量值（参数）」</li>
<li>「16」可以叫做「函数值」</li>
</ul>
</div>

<div class="mc-orig-example">
<h3>例子：<b>h(year) = 20 × year</b>：</h3>

<p class="mc-orig-center"><img src="/images/sets/parameter.svg" alt="参数" height="180" width="395"></p>
<ul>
<li>h() 是函数</li>
<li>「year」可以叫做「参数」，或者「变量」</li>
</ul>

<p class="mc-orig-words"><i>在<b>软件</b>里，「year」叫做参数（parameter），而传给参数的值叫做变量（variable）！</i></p>
</div>

<p>我们常常把函数叫做「f(x)」，而实际上函数是「f」。</p>

<h2>有序对</h2>

<p>还有一种思考函数的方式：</p>
<p class="mc-orig-center mc-orig-larger">把函数的输入和输出写成一个「有序对」，比如 (4,16)。</p>
<p>它们叫<b>有序</b>对，因为输入总是在前，输出在后：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">(输入, 输出)</span></p>
<p>所以看起来是这样：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">( <b>x</b>, <b>f(x)</b> )</span></p>

<div class="mc-orig-example">
<p>例子：</p>
<p class="mc-orig-center"><b>(4,16)</b> 意思是函数接收「4」并给出「16」</p>
</div>

<h3>有序对的集合</h3>

<p>于是函数也可以定义成一个有序对的<b>集合</b>：</p>

<div class="mc-orig-example">
<p>例子：<b>{(2,4), (3,5), (7,3)}</b> 是一个函数，它表示</p>
<p class="mc-orig-center">「2 关联到 4」「3 关联到 5」以及「7 关联到 3」。</p>
<p>另外，注意：</p>
<ul>
<li>定义域是 <b>{2,3,7}</b>（输入值）</li>
<li>而值域是 <b>{4,5,3}</b>（输出值）</li>
</ul>
</div>

<p>但函数必须是<b>单值的</b>，所以我们也可以说</p>
<p class="mc-orig-center mc-orig-larger">「如果它包含 (a, b) 和 (a, c)，那么 b 必须等于 c」</p>
<p>这不过是说：输入「a」不能产生两个不同的结果。</p>

<div class="mc-orig-example">
<p>例子：{(<b>2</b>,<b>4</b>), (<b>2</b>,<b>5</b>), (7,3)} <b>不是</b>函数，因为 {2,4} 和 {2,5} 意味着 2 可能关联到 4 <b>或</b> 5。</p>
<p>换句话说，它不是函数，因为它<b>不是单值的</b>。</p>
</div>

<h3>&nbsp;</h3>

<p class="mc-orig-float-lt"><a href="https://www.mathsisfun.com/data/cartesian-coordinates-interactive.html" target="_blank" rel="noopener"><img src="/images/data/interactive-cartesian-coordinates.gif" alt="交互式笛卡尔坐标" height="150" width="150"></a></p>

<h3>有序对的好处</h3>

<p>我们可以把它们画成图象……</p>
<p>……因为它们也是<a href="https://www.mathsisfun.com/data/cartesian-coordinates.html" target="_blank" rel="noopener">坐标</a>！</p>
<p>所以一组坐标也是一个函数（前提是它们遵守上面的规则）。</p>
<div class="mc-orig-gap"></div>

<h2>函数可以分片</h2>

<p>我们可以创建根据输入值表现不同的函数。</p>

<div class="mc-orig-example">
<h3>例子：一个分两段的函数：</h3>

<ul>
<li>当 x 小于 0 时，给出 5，</li>
<li>当 x 是 0 或更大时，给出 x<sup>2</sup></li>
</ul>

<div class="mc-orig-center">
<table style="border: 0;">
<tr>
<td><img src="/images/sets/function-piecewise-c.gif" alt="分段函数" height="189" width="176"></td>
<td style="width:20px;">&nbsp;</td>
<td>这里是一些示例数值：<br>
<table class="mc-orig-table mc-orig-center" border="1">
<tr>
<th scope="col" style="text-align:center; width:50px;">x</th>
<th scope="col" style="text-align:center; width:50px;">y</th>
</tr>
<tr>
<td style="text-align:center; width:50px;">-3</td>
<td style="text-align:center; width:50px;">5</td>
</tr>
<tr>
<td style="text-align:center;">-1</td>
<td style="text-align:center;">5</td>
</tr>
<tr>
<td style="text-align:center;">0</td>
<td style="text-align:center;">0</td>
</tr>
<tr>
<td style="text-align:center;">2</td>
<td style="text-align:center;">4</td>
</tr>
<tr>
<td style="text-align:center;">4</td>
<td style="text-align:center;">16</td>
</tr>
<tr>
<td style="text-align:center;">...</td>
<td style="text-align:center;">...</td>
</tr>
</table></td>
</tr>
</table>
</div>
</div>

<p>更多内容见<a href="https://www.mathsisfun.com/algebra/functions-piecewise.html" target="_blank" rel="noopener">分段函数</a>。</p>

<h2>显式与隐式</h2>

<p>最后一个话题：术语「显式」和「隐式」。</p>
<p><b>显式</b>是函数直接告诉我们怎样从 x 走到 y，比如：</p>
<div class="mc-orig-center80">
<p class="mc-orig-center mc-orig-larger">y = x<sup>3</sup> − 3</p>
<p class="mc-orig-center"><i>知道 x，就能求出 y</i></p>
</div>

<p>这就是我们经常打交道的经典 <span class="mc-orig-larger">y = f(x)</span> 风格。</p>
<p><b>隐式</b>是<b>没有</b>直接给出的情况，比如：</p>

<div class="mc-orig-center80">
<p class="mc-orig-center"><span class="mc-orig-larger">x<sup>2</sup> − 3xy + y<sup>3</sup> = 0</span></p>
<p class="mc-orig-center"><i>知道 x 时，怎样求出 y？</i></p>
</div>

<p>要从 x 直接走到 y 可能很难（甚至不可能！）。</p>
<p class="mc-orig-words">「隐式」来自「隐含」，换句话说就是<b>间接地</b>表示。</p>

<h2>画图象</h2>

<ul>
<li><a href="https://www.mathsisfun.com/data/function-grapher.html" target="_blank" rel="noopener">函数图象器</a>只能处理显式函数，</li>
<li><a href="https://www.mathsisfun.com/data/grapher-equation.html" target="_blank" rel="noopener">方程图象器</a>两种都能处理（但要多花一点时间，有时还会画错）</li>
</ul>

<h2>总结</h2>

<ul class="mc-orig-large">
<li>函数把一个输入<b>关联</b>到一个输出</li>
<li>函数从一个集合（<b>定义域</b>）里取元素，把它们关联到另一个集合（<b>陪域</b>）里的元素</li>
<li>所有输出（实际被关联到的值）合起来叫做<b>值域</b></li>
<li>函数是一种<b>特别</b>的关系，其中：
<ul>
<li>定义域里的<b>每个元素</b>都包含在内，而且</li>
<li>任何输入只产生<b>一个输出</b>（不是这个<b>或</b>那个）</li>
</ul>
</li>
<li>一个输入和它对应的输出合起来叫做<b>有序对</b></li>
<li>所以函数也可以看成<b>有序对的集合</b></li>
</ul>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=5571&amp;site=1&amp;qs=5571_5572_535_5207_5301_1173_7281_533_8414_8430" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5572&amp;site=1&amp;qs=5571_5572_535_5207_5301_1173_7281_533_8414_8430" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=535&amp;site=1&amp;qs=5571_5572_535_5207_5301_1173_7281_533_8414_8430" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5207&amp;site=1&amp;qs=5571_5572_535_5207_5301_1173_7281_533_8414_8430" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5301&amp;site=1&amp;qs=5571_5572_535_5207_5301_1173_7281_533_8414_8430" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1173&amp;site=1&amp;qs=5571_5572_535_5207_5301_1173_7281_533_8414_8430" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7281&amp;site=1&amp;qs=5571_5572_535_5207_5301_1173_7281_533_8414_8430" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=533&amp;site=1&amp;qs=5571_5572_535_5207_5301_1173_7281_533_8414_8430" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8414&amp;site=1&amp;qs=5571_5572_535_5207_5301_1173_7281_533_8414_8430" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8430&amp;site=1&amp;qs=5571_5572_535_5207_5301_1173_7281_533_8414_8430" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/sets/injective-surjective-bijective.html" target="_blank" rel="noopener">单射、满射与双射</a></li>
<li><a href="https://www.mathsisfun.com/sets/domain-range-codomain.html" target="_blank" rel="noopener">定义域、值域与陪域</a></li>
<li><a href="https://www.mathsisfun.com/sets/sets-introduction.html" target="_blank" rel="noopener">集合入门</a></li>
<li><a href="https://www.mathsisfun.com/sets/index.html" target="_blank" rel="noopener">集合索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 4 项先打开数学乐原文，后续会逐步补上中文页。</p>
</div>
