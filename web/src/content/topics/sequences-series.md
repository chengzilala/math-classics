---
id: sequences-series
title: 数列与级数
faithful: true
seo_title: "什么是数列？通项规律、等差等比与斐波那契数列图文讲解"
section: algebra
chapter: advanced-algebra
category: 代数
level: 高中
summary: "数列是一列按顺序排好的东西（通常是数）；找到它的规律，就能写出任意一项。"
interaction: algebra-expr
interaction_note: "进阶代数页保留交互入口；本页按数学乐原文，用规律与公式来观察数列。"
examples:
  - question: "数列 {3, 5, 7, 9, ...} 的规律可以写成什么？"
    answer: "2n + 1"
    note: "n = 1 时得 3，n = 2 时得 5，n = 3 时得 7。"
  - question: "用规律 2n + 1 计算，第 100 项是多少？"
    answer: "201"
    note: "2 × 100 + 1 = 201。"
  - question: "等差数列 {1, 4, 7, 10, ...} 的规律是什么？"
    answer: "x_n = 3n − 2"
    note: "每一项比前一项多 3，第 n 项就是 3n − 2。"
  - question: "三角形数数列 {1, 3, 6, 10, ...} 的第 5 项是多少？"
    answer: "15"
    note: "x_5 = 5(5+1)/2 = 15。"
  - question: "斐波那契数列 {0, 1, 1, 2, 3, 5, 8, ...} 的第 6 项是多少？"
    answer: "8"
    note: "x_6 = x_5 + x_4 = 5 + 3 = 8。"
exercises:
  - kind: concept
    question: "下面哪个是有限数列？"
    options:
      - "{1, 3, 5, 7}"
      - "{1, 2, 3, 4, ...}"
      - "{20, 25, 30, 35, ...}"
      - "{0, 1, 0, 1, ...}"
    answer: 0
    hint: "有限数列有最后一项，不会一直延续下去。"
    note: "{1, 3, 5, 7} 只有 4 项，是有限数列。"
  - kind: calc
    question: "用规律 x_n = 2n + 1 计算第 10 项，结果是？"
    options:
      - "21"
      - "20"
      - "19"
      - "11"
    answer: 0
    hint: "把 n = 10 代入 2n + 1。"
    note: "2 × 10 + 1 = 21。"
  - kind: transfer
    question: "三角形数数列 {1, 3, 6, 10, ...} 的第 6 项是多少？"
    options:
      - "21"
      - "15"
      - "28"
      - "20"
    answer: 0
    hint: "用规律 x_n = n(n+1)/2，把 n = 6 代入。"
    note: "6 × (6+1)/2 = 42/2 = 21。"
checks:
  - label: "2n+1 取 n=1"
    value: "2*1 + 1"
    expect: "3"
  - label: "2n+1 取 n=2"
    value: "2*2 + 1"
    expect: "5"
  - label: "2n+1 取 n=100"
    value: "2*100 + 1"
    expect: "201"
  - label: "3n−2 取 n=4"
    value: "3*4 - 2"
    expect: "10"
  - label: "2 的 4 次方"
    value: "2**4"
    expect: "16"
  - label: "三角形数第 5 项"
    value: "5*(5+1)/2"
    expect: "15"
  - label: "三角形数第 6 项"
    value: "6*(6+1)/2"
    expect: "21"
  - label: "斐波那契第 6 项"
    value: "5 + 3"
    expect: "8"
  - label: "a_4 = (−1/4)^4"
    value: "(-1/4)**4"
    expect: "1/256"
  - label: "a_3 = (−1/3)^3"
    value: "(-1/3)**3"
    expect: "-1/27"
  - label: "前 3 个奇数之和"
    value: "1 + 3 + 5"
    expect: "9"
updated: "2026-12-16"
---

<p class="mc-orig-center"><i>你可以在<a href="https://www.mathsisfun.com/numberpatterns.html" target="_blank" rel="noopener">常见数字规律</a>中读到数列的简明入门。</i></p>

<h2>什么是数列？</h2>

<div class="mc-orig-center80">
<p class="mc-orig-center mc-orig-larger">数列是一列按顺序排好的东西（通常是数）。</p>
</div>

<p class="mc-orig-center"><img src="/images/algebra/sequence.svg" alt="依次为 3、5、7、9 的数列，箭头表示它们的先后顺序" style="max-width:100%" height="168" width="422"></p>

<h2>无限还是有限</h2>

<p class="mc-orig-center mc-orig-larger">当数列一直延续下去、永不停止时，它叫作<b>无限数列</b>，<br>
否则它就是一个<b>有限数列</b></p>

<div class="mc-orig-example">
<h3>例子：</h3>

<p>{1, 2, 3, 4, ...} 是一个非常简单的数列（而且它是<b>无限数列</b>）</p>
<p>{20, 25, 30, 35, ...} 也是一个无限数列</p>
<p>{1, 3, 5, 7} 是前 4 个奇数的数列（而且是<b>有限数列</b>）</p>
<p>{4, 3, 2, 1} 是从 4 到 1 <b>倒着数</b></p>
<p>{1, 2, 4, 8, 16, 32, ...} 是一个每一项都翻倍的无限数列</p>
<p>{a, b, c, d, e} 是按<b>字母表顺序</b>排列的前 5 个字母的数列</p>
<p>{f, r, e, d} 是名字「fred」中字母组成的数列</p>
<p>{0, 1, 0, 1, 0, 1, ...} 是 0 和 1 <b>交替出现</b>的数列（没错，它们是有顺序的，这里的顺序就是交替）</p>
</div>

<h2>按顺序</h2>

<p>当我们说各项「按顺序」时，<b>顺序是什么</b>可以由我们自己定义！它们可以正着走、倒着走……也可以交替出现……或者任何我们想要的顺序！</p>

<h2>像集合一样</h2>

<p>数列很像<a href="https://www.mathsisfun.com/sets/sets-introduction.html" target="_blank" rel="noopener">集合</a>，区别在于：</p>
<ul>
<li>各项是<b>有顺序的</b>（集合里顺序无所谓）</li>
<li>同一个值可以出现很多次（集合里只能出现一次）</li>
</ul>

<div class="mc-orig-example">
<p>例子：{0, 1, 0, 1, 0, 1, ...} 是 0 和 1 交替出现的<b>数列</b>。</p>
<p>对应的<b>集合</b>只是 {0,1}</p>
</div>

<h2>记法</h2>

<p>数列也使用和集合相同的<b>记法</b>：</p>
<div class="mc-orig-center mc-orig-larger">{3, 5, 7, ...}</div>
<div class="mc-orig-center">把每个元素列出来，用逗号隔开，<br>
然后在整个外面加上花括号。</div>
<div class="mc-orig-def">
<p class="mc-orig-center">花括号 <span class="mc-orig-large">{ }</span> 有时叫作「集合括号」或「大括号」。</p>
</div>

<h2>规律</h2>

<p>数列通常都有一个<b>规律</b>，也就是找出每一项的值的方法。</p>

<div class="mc-orig-example">
<p>例子：数列 {3, 5, 7, 9, ...} 从 3 开始，每次都跳 2：</p>
<p class="mc-orig-center"><img src="/images/algebra/arithmetic-sequence-3-2.svg" alt="从 3 开始、每次加 2 跳到 5、7、9 的数列" height="88" width="363"></p>
</div>

<h2>写成公式</h2>

<p>说「<i>从 3 开始，每次都跳 2</i>」当然可以，但它没法帮我们算出：</p>
<ul>
<li>第 10 项，</li>
<li>第 100 项，或</li>
<li>第 <i><b>n</b></i> 项，这里的 <i><b>n</b></i> 可以是任何我们想要的项数</li>
</ul>
<div class="mc-orig-center80">
<p class="mc-orig-center mc-orig-large">所以，我们想要一个含有「<span class="mc-orig-larger">n</span>」的公式（这里的 <span class="mc-orig-larger">n</span> 是任何项数）。</p>
</div>

<h3>那么，{3, 5, 7, 9, ...} 的规律会是什么呢？</h3>

<p>首先，我们看到这个数列每次都增加 2，所以我们可以<b>猜</b>规律大概是「2 乘以 n」（这里的「n」是项数）。我们来试一试：</p>
<p class="mc-orig-center mc-orig-large">测试规律：2n</p>
<div class="mc-orig-beach">

<table style="border: 0; margin: auto;">
<tr style="text-align:center;">
<th scope="col">n</th>
<th scope="col">项</th>
<th scope="col">测试规律</th>
</tr>
<tr style="text-align:center;">
<td><b>1</b></td>
<td>3</td>
<td>2<b>n</b> = 2×<b>1</b> = <b>2</b></td>
</tr>
<tr style="text-align:center;">
<td><b>2</b></td>
<td>5</td>
<td>2<b>n</b> = 2×<b>2</b> = <b>4</b></td>
</tr>
<tr style="text-align:center;">
<td><b>3</b></td>
<td>7</td>
<td>2<b>n</b> = 2×<b>3</b> = <b>6</b></td>
</tr>
</table>
</div>

<p>这「<b>差不多</b>」可以……但每次都<b>低了</b> 1，所以我们试着把它改成：</p>
<p class="mc-orig-center mc-orig-large">测试规律：2n+1</p>
<div class="mc-orig-beach">

<table style="border: 0; margin: auto;">
<tr style="text-align:center;">
<th scope="col">n</th>
<th scope="col">项</th>
<th scope="col">测试规律</th>
</tr>
<tr style="text-align:center;">
<td><b>1</b></td>
<td>3</td>
<td>2<b>n</b>+1 = 2×<b>1</b> + 1 = 3</td>
</tr>
<tr style="text-align:center;">
<td><b>2</b></td>
<td>5</td>
<td>2<b>n</b>+1 = 2×<b>2</b> + 1 = 5</td>
</tr>
<tr style="text-align:center;">
<td><b>3</b></td>
<td>7</td>
<td>2<b>n</b>+1 = 2×<b>3</b> + 1 = 7</td>
</tr>
</table>
</div>

<p class="mc-orig-center"><b>成功了！</b></p>
<p>所以，与其说「从 3 开始，每次都跳 2」，我们不如写成这样：</p>
<p class="mc-orig-center mc-orig-larger"><b>2n+1</b></p>

<div class="mc-orig-example">
<p>现在我们就可以计算了，比如<b>第 100 项</b>：</p>
<p class="mc-orig-center">2 × 100 + 1 = <b>201</b></p>
</div>

<h2>很多规律</h2>

<p>不过数学的力量很强大：我们常常能找到<b>不止一个规律</b>，都符合同一个数列。</p>

<div class="mc-orig-example">
<h3>例子：数列 {3, 5, 7, 9, ...}</h3>

<p>我们刚才已经说明，{3, 5, 7, 9, ...} 的一个规律是：<b>2n + 1</b></p>
<p class="mc-orig-center">它给出的数列是：{3, 5, 7, 9, 11, 13, ...}</p>
<p>但我们能不能找到另一个开头一样的规律呢？</p>
<p>比如<b>「不含 1 的奇数」</b>：</p>
<p class="mc-orig-center">这样得到的是：{3, 5, 7, 9, 23, 25, ...}</p>
<p>前几项是一样的，但<b>后面数列就变了</b>！</p>
<p>我们还可以找到更多符合 <b>{3, 5, 7, 9, ...}</b> 的规律。真的可以。</p>
</div>

<p>这就是为什么最好说<b>「一个规律」</b>而不是<b>「那个规律」</b>，除非我们确定说的是哪一个规律。</p>

<h2>规律的记法</h2>

<p>为了更方便地使用规律，我们常用这种特别的写法：</p>
<div class="mc-orig-beach">

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/algebra/sequence-term.svg" alt="在 x 下标 n 的表达式中，指出 x 是项、n 是项数" height="85" width="218"></td>
<td>
<ul>
<li class="mc-orig-larger"><b>x<sub>n</sub></b> 是项</li>
<li class="mc-orig-larger"><b>n</b> 是项数</li>
</ul></td>
</tr>
</table><br>

</div>

<div class="mc-orig-example">
<p>例子：要说「第 5 项」，我们写成：<span class="mc-orig-larger">x<sub>5</sub></span></p>
</div>

<p>所以，<b>{3, 5, 7, 9, ...}</b> 的规律可以写成一个这样的等式：</p>
<p class="mc-orig-center mc-orig-larger">x<sub>n</sub> = 2n+1</p>
<p>要计算第 10 项，我们可以写：</p>
<p class="mc-orig-center mc-orig-large">x<sub>10</sub> = 2<b>n</b>+1 = 2×<b>10</b>+1 = 21</p>
<p class="mc-orig-center"><i>你能用这个方法算出 <span class="mc-orig-larger">x<sub>50</sub></span>（第 50 项）吗？</i></p>
<div class="mc-orig-tip">我们也可以用别的字母，比如 <b>a<sub>n</sub></b>、<b>u<sub>n</sub></b> 等等。它们的意思都一样！</div>

<div class="mc-orig-example">
<h3>例子：计算这个数列的前 4 项：</h3>
<p class="mc-orig-center">{a<sub>n</sub>} = { (−1/n)<sup>n</sup> }</p>

<p>计算：</p>
<ul>
<li>a<sub>1</sub> = (−1/1)<sup>1</sup> = −1</li>
<li>a<sub>2</sub> = (−1/2)<sup>2</sup> = 1/4</li>
<li>a<sub>3</sub> = (−1/3)<sup>3</sup> = −1/27</li>
<li>a<sub>4</sub> = (−1/4)<sup>4</sup> = 1/256</li>
</ul>
<p>答案：</p>
<p class="mc-orig-center mc-orig-larger">{a<sub>n</sub>} = { −1, 1/4, −1/27, 1/256, ... }</p>
<p>可以看到符号在交替（负、正、负……），而且数字越来越小。</p>
</div>

<h2>特殊的数列</h2>

<p>现在我们来看一些特殊的数列，以及它们的规律。</p>

<h2>等差数列</h2>

<p>在<a href="https://www.mathsisfun.com/algebra/sequences-sums-arithmetic.html" target="_blank" rel="noopener">等差数列</a>中，<b>每一项与下一项的差是一个常数</b>。</p>
<p>换句话说，我们每次加上同一个值……一直加到无穷。</p>

<div class="mc-orig-example">
<h3>例子：</h3>

<div class="mc-orig-center mc-orig-large">1, 4, 7, 10, 13, 16, 19, 22, 25, ...</div>
<div class="mc-orig-center">
<p>这个数列每两个数之间的差都是 3。<br>
它的规律是 <b>x<sub>n</sub> = 3n-2</b></p>
</div>

</div>

<p><b>一般来说</b>，我们可以把一个等差数列写成这样：</p>
<p class="mc-orig-center mc-orig-large">{a, a+d, a+2d, a+3d, ... }</p>
<p>其中：</p>
<ul>
<li><b>a</b> 是第一项，</li>
<li><b>d</b> 是各项之间的差（叫作<b>「公差」</b>）</li>
</ul>
<p>我们可以写出规律：</p>
<p class="mc-orig-center mc-orig-larger">x<sub>n</sub> = a + d(n−1)</p>
<p class="mc-orig-center">（我们用「n−1」，是因为第 1 项里用不到 <b>d</b>。）</p>

<h2>等比数列</h2>

<p>在<a href="https://www.mathsisfun.com/algebra/sequences-sums-geometric.html" target="_blank" rel="noopener">等比数列</a>中，每一项都是把前一项<b>乘以</b>同一个<b>常数</b>得到的。</p>

<div class="mc-orig-example">
<h3>例子：</h3>

<div class="mc-orig-center mc-orig-large">2, 4, 8, 16, 32, 64, 128, 256, ...</div>
<p class="mc-orig-center">这个数列每两个数之间的倍数是 2。<br>
它的规律是 <b>x<sub>n</sub> = 2<sup>n</sup></b></p>
</div>

<p><b>一般来说</b>，我们可以把一个等比数列写成这样：</p>
<p class="mc-orig-center mc-orig-large">{a, ar, ar<sup>2</sup>, ar<sup>3</sup>, ... }</p>
<p>其中：</p>
<ul>
<li><b>a</b> 是第一项，</li>
<li><b>r</b> 是各项之间的倍数（叫作<b>「公比」</b>）</li>
</ul>
<div class="mc-orig-center80">
<p>注意：当公比（r）= 0 时，数列会变得非常简单：</p>
<ul>
<li>第一项是 a</li>
<li>之后的每一项都是 0，因为我们要一直乘以零</li>
<li>数列：{a, 0, 0, 0, ...}</li>
</ul>
</div>

<p>规律是：</p>
<p class="mc-orig-center mc-orig-larger">x<sub>n</sub> = ar<sup>(n−1)</sup></p>
<p class="mc-orig-center">（我们用「n−1」，因为 <span class="mc-orig-large">ar<sup>0</sup></span> 才是第 1 项）</p>

<h2 id="triangular">三角形数</h2>

<div class="mc-orig-center mc-orig-large">1, 3, 6, 10, 15, 21, 28, 36, 45, ...</div>
<p><a href="https://www.mathsisfun.com/algebra/triangular-numbers.html" target="_blank" rel="noopener">三角形数数列</a>来自一种排成三角形的圆点图案：</p>
<p class="mc-orig-center"><img src="/images/numbers/triangular-number-dots.svg" alt="用三角形排列的圆点表示 1、3、6、10 和 15" style="max-width:100%" height="146" width="395"></p>
<p>再加一行圆点，把所有圆点数一遍，就能得到数列中的下一个数。</p>
<p class="mc-orig-center">不过用这个规律更简单：</p>
<p class="mc-orig-center mc-orig-larger">x<sub>n</sub> = n(n+1)/2</p>

<div class="mc-orig-example">
<p>例子：</p>
<ul>
<li>第 5 个三角形数是 x<sub>5</sub> = 5(5+1)/2 = <b>15</b>，</li>
<li>第 6 个是 x<sub>6</sub> = 6(6+1)/2 = <b>21</b></li>
</ul>
</div>

<h2>平方数</h2>

<div class="mc-orig-center mc-orig-large">1, 4, 9, 16, 25, 36, 49, 64, 81, ...</div>
<p>下一个数就是把它在数列中的位置平方得到的。</p>
<p class="mc-orig-center mc-orig-larger"><b> x<sub>n</sub> = n<sup>2</sup></b></p>

<h2>立方数</h2>

<div class="mc-orig-center mc-orig-large">1, 8, 27, 64, 125, 216, 343, 512, 729, ...</div>
<p>下一个数就是把它在数列中的位置立方得到的。</p>
<p class="mc-orig-center mc-orig-larger"><b> x<sub>n</sub> = n<sup>3</sup></b></p>

<h2>斐波那契数列</h2>

<p>这就是<a href="https://www.mathsisfun.com/numbers/fibonacci-sequence.html" target="_blank" rel="noopener">斐波那契数列</a></p>
<div class="mc-orig-center mc-orig-large">0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ...</div>
<p>下一个数是把<b>它前面的两个数相加</b>得到的：</p>
<ul>
<li>2 是它前面的两个数相加（1+1）得到的</li>
<li>21 是它前面的两个数相加（8+13）得到的</li>
<li>以此类推……</li>
</ul>
<p class="mc-orig-center mc-orig-larger"><b> x<sub>n</sub> = x<sub>n-1</sub> + x<sub>n-2</sub></b></p>
<p>这个规律很有趣，因为它取决于前两项的值。</p>
<div class="mc-orig-words">
<p>像这样的规律叫作<b>递推</b>公式。</p>
<p>要使用递推公式，我们还需要知道最开始的几项。对斐波那契数列来说，我们从 x<sub>0</sub> = 0 和 x<sub>1</sub> = 1 开始。</p>
</div>

<p>斐波那契数列是<b>从 0 开始</b>编号的，像这样：</p>
<div class="mc-orig-box-row" style="gap:0">
<div class="mc-orig-box">
<div>n =</div>
<div>x<sub>n</sub> =</div>
</div>
<div class="mc-orig-box">
<div>0</div>
<div>0</div>
</div>
<div class="mc-orig-box">
<div>1</div>
<div>1</div>
</div>
<div class="mc-orig-box">
<div>2</div>
<div>1</div>
</div>
<div class="mc-orig-box">
<div>3</div>
<div>2</div>
</div>
<div class="mc-orig-box">
<div>4</div>
<div>3</div>
</div>
<div class="mc-orig-box">
<div>5</div>
<div>5</div>
</div>
<div class="mc-orig-box">
<div>6</div>
<div>8</div>
</div>
<div class="mc-orig-box">
<div>7</div>
<div>13</div>
</div>
<div class="mc-orig-box">
<div>8</div>
<div>21</div>
</div>
<div class="mc-orig-box">
<div>9</div>
<div>34</div>
</div>
<div class="mc-orig-box">
<div>10</div>
<div>55</div>
</div>
<div class="mc-orig-box">
<div>11</div>
<div>89</div>
</div>
<div class="mc-orig-box">
<div>12</div>
<div>144</div>
</div>
<div class="mc-orig-box">
<div>13</div>
<div>233</div>
</div>
<div class="mc-orig-box">
<div>14</div>
<div>377</div>
</div>
<div class="mc-orig-box" style="justify-content: center;">
<div>...</div>
</div>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<p>例子：第「6」项是这样算出来的：</p>
<p class="mc-orig-center"><b> x<sub>6</sub> = x<sub>6-1</sub> + x<sub>6-2</sub> = x<sub>5</sub> + x<sub>4</sub> = 5 + 3 = 8</b></p>
</div>

<h2>级数与部分和</h2>

<p>现在你已经了解了数列，接下来要学的就是怎么把它们加起来。读一读<a href="https://www.mathsisfun.com/algebra/partial-sums.html" target="_blank" rel="noopener">部分和</a>这一页吧。</p>
<div class="mc-orig-words">
<p>当我们把数列的<b>一部分</b>加<b>起来</b>时，叫作<a href="https://www.mathsisfun.com/algebra/partial-sums.html" target="_blank" rel="noopener">部分和</a>。</p>
<p>而把<b>无限</b>数列加<b>起来</b>，叫作「级数」（听起来像是数列的另一个名字，但它其实是一个和）。见<a href="https://www.mathsisfun.com/algebra/infinite-series.html" target="_blank" rel="noopener">无穷级数</a>。</p>
</div>

<div class="mc-orig-example">
<h3>例子：奇数</h3>

<p class="mc-orig-center">数列：<b>{1, 3, 5, 7, ...}</b></p>
<p class="mc-orig-center">级数：<b>1 + 3 + 5 + 7 + ...</b></p>
<p class="mc-orig-center">前 3 项的部分和：<b>1 + 3 + 5</b></p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=595&amp;site=1&amp;qs=595_1242_596_1243_597_3009_3010_1244_3011_3012" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1242&amp;site=1&amp;qs=595_1242_596_1243_597_3009_3010_1244_3011_3012" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=596&amp;site=1&amp;qs=595_1242_596_1243_597_3009_3010_1244_3011_3012" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1243&amp;site=1&amp;qs=595_1242_596_1243_597_3009_3010_1244_3011_3012" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=597&amp;site=1&amp;qs=595_1242_596_1243_597_3009_3010_1244_3011_3012" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3009&amp;site=1&amp;qs=595_1242_596_1243_597_3009_3010_1244_3011_3012" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3010&amp;site=1&amp;qs=595_1242_596_1243_597_3009_3010_1244_3011_3012" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1244&amp;site=1&amp;qs=595_1242_596_1243_597_3009_3010_1244_3011_3012" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3011&amp;site=1&amp;qs=595_1242_596_1243_597_3009_3010_1244_3011_3012" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3012&amp;site=1&amp;qs=595_1242_596_1243_597_3009_3010_1244_3011_3012" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/sequences-finding-rule.html" target="_blank" rel="noopener">数列 - 找出规律</a></li>
<li><a href="https://www.mathsisfun.com/numberpatterns.html" target="_blank" rel="noopener">常见数字规律</a></li>
<li><a href="https://www.mathsisfun.com/algebra/sequence-diff-tool.html" target="_blank" rel="noopener">数列差值工具</a></li>
<li><a href="https://www.mathsisfun.com/algebra/infinite-series.html" target="_blank" rel="noopener">无穷级数</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 5 项先打开数学乐原文。</p>
</div>
