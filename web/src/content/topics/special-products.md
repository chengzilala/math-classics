---
id: special-products
title: 乘法公式
faithful: true
seo_title: "乘法公式有哪些？完全平方与平方差三个特殊二项式乘积图文讲解"
section: algebra
chapter: polynomials
category: 代数
level: 初中
summary: "二项式相乘有三种特殊情况：完全平方（和、差）与平方差，记住它们能省时间。"
interaction: algebra-expr
interaction_note: "原页用逐步动画演示二项式相乘的展开过程；本站把动画做成点一下走一步，跟着看结果怎么来的。"
examples:
  - question: "展开 (y+1)²"
    answer: "y² + 2y + 1"
    note: "套用 (a+b)² = a² + 2ab + b²，其中 a = y，b = 1。"
  - question: "展开 (3x−4)²"
    answer: "9x² − 24x + 16"
    note: "套用 (a−b)² = a² − 2ab + b²，其中 a = 3x，b = 4。"
  - question: "展开 (4y+2)(4y−2)"
    answer: "16y² − 4"
    note: "套用平方差公式 (a+b)(a−b) = a² − b²，其中 a = 4y，b = 2。"
  - question: "哪两个二项式相乘能得到 4x² − 9？"
    answer: "(2x+3)(2x−3)"
    note: "4x² = (2x)²，9 = 3²，所以是平方差。"
exercises:
  - kind: concept
    question: "下面哪一个等于 a² − 2ab + b²？"
    options:
      - "(a−b)²"
      - "(a+b)²"
      - "(a+b)(a−b)"
      - "a² − b²"
    answer: 0
    hint: "中间那一项带减号。"
    note: "中间项带减号的完全平方公式是 (a−b)² = a² − 2ab + b²。"
  - kind: calc
    question: "展开 (x+3)² 得多少？"
    options:
      - "x² + 6x + 9"
      - "x² + 9"
      - "x² + 3x + 9"
      - "x² + 6x + 6"
    answer: 0
    hint: "别漏掉中间那一项 2ab。"
    note: "(x+3)² = x² + 2·x·3 + 3² = x² + 6x + 9。"
  - kind: transfer
    question: "哪两个二项式相乘能得到 x² − 16？"
    options:
      - "(x+4)(x−4)"
      - "(x+4)(x+4)"
      - "(x−4)(x−4)"
      - "(x+16)(x−16)"
    answer: 0
    hint: "x² − 16 是平方差：x² = (x)²，16 = 4²。"
    note: "平方差公式：(a+b)(a−b) = a² − b²，这里 a = x，b = 4。"
checks:
  - label: "y=2 时 (y+1)²"
    value: "(2+1)**2"
    expect: "9"
  - label: "y=2 时 y²+2y+1"
    value: "2**2 + 2*2 + 1"
    expect: "9"
  - label: "x=1 时 (3x−4)²"
    value: "(3*1-4)**2"
    expect: "1"
  - label: "x=1 时 9x²−24x+16"
    value: "9*1**2 - 24*1 + 16"
    expect: "1"
  - label: "y=1 时 (4y+2)(4y−2)"
    value: "(4*1+2)*(4*1-2)"
    expect: "12"
  - label: "y=1 时 16y²−4"
    value: "16*1**2 - 4"
    expect: "12"
  - label: "a=5, b=3 时 (a+b)²"
    value: "(5+3)**2"
    expect: "64"
  - label: "a=5, b=3 时 a²+2ab+b²"
    value: "5**2 + 2*5*3 + 3**2"
    expect: "64"
  - label: "a=5, b=3 时 (a+b)(a−b)"
    value: "(5+3)*(5-3)"
    expect: "16"
  - label: "a=5, b=3 时 a²−b²"
    value: "5**2 - 3**2"
    expect: "16"
  - label: "a=5, b=3 时 (a−b)²"
    value: "(5-3)**2"
    expect: "4"
  - label: "a=5, b=3 时 a²−2ab+b²"
    value: "5**2 - 2*5*3 + 3**2"
    expect: "4"
  - label: "x=2 时 (2x+3)(2x−3)"
    value: "(2*2+3)*(2*2-3)"
    expect: "7"
  - label: "x=2 时 4x²−9"
    value: "4*2**2 - 9"
    expect: "7"
updated: "2026-12-16"
---

<p class="mc-orig-center"><i>看看把一些二项式相乘会发生什么……</i></p>

<h2>二项式</h2>

<p>二项式就是有两项的<a href="https://www.mathsisfun.com/algebra/polynomials.html" target="_blank" rel="noopener">多项式</a>。</p>
<div class="mc-orig-center"><img src="/images/algebra/binomial.svg" alt="代数式 3x + 2，突出显示它的两个项" height="93" width="109"><br>
二项式的例子</div>

<h2>乘积</h2>

<p><b>乘积</b>（Product）就是相乘之后得到的结果。</p>
<div class="mc-orig-words">
<p>在代数里，<b>xy</b> 就是 <b>x</b> 乘以 <b>y</b>。</p>
<p>而 <b>(a+b)(a−b)</b> 就是 <b>(a+b)</b> 乘以 <b>(a−b)</b>。这里我们会经常用到它！</p>
</div>

<h2>特殊的二项式乘积</h2>

<p>所以二项式相乘得到的，就是……二项式乘积！</p>
<p>我们要看二项式相乘的<b>三种特殊情况</b>……它们就是<b>特殊的二项式乘积</b>。</p>

<h2>1. 二项式乘以它自己</h2>

<p>把一个二项式平方（换句话说，就是把它乘以它自己）会怎样……？</p>
<p class="mc-orig-center mc-orig-large">(a+b)<sup>2</sup> = (a+b)(a+b) = ……？</p>

<div class="mc-mif-widget" data-mif-widget="binom-prod-a"></div>

<p>结果是：</p>
<p class="mc-orig-center mc-orig-largest">(a+b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup></p>
<div class="mc-orig-center" style="margin:1.2rem auto 1.6rem;padding:1rem;background:#fff8e1;border-left:6px solid #ffd54f;border-right:6px solid #ffd54f;border-radius:18px;">别忘了中间那一项：a<sup>2</sup> + <b>2ab</b> + b<sup>2</sup></div>
<p>这幅图说明了为什么它成立：</p>
<p class="mc-orig-center"><img src="/images/algebra/x-y-2-diagram.svg" alt="面积模型：边长为 a+b 的正方形，面积等于 a² 加 2ab 加 b²" height="197" width="224"></p>

<h2>2. 相减乘相减</h2>

<p>如果平方的二项式里面是<b>减号</b>，又会怎样呢？</p>
<p class="mc-orig-center mc-orig-large">(a−b)<sup>2</sup> = (a−b)(a−b) = ……？</p>

<div class="mc-mif-widget" data-mif-widget="binom-prod-b"></div>

<p>结果是：</p>
<p class="mc-orig-center mc-orig-largest">(a−b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup></p>
<div class="mc-orig-center" style="margin:1.2rem auto 1.6rem;padding:1rem;background:#fff8e1;border-left:6px solid #ffd54f;border-right:6px solid #ffd54f;border-radius:18px;">中间那一项带减号：a<sup>2</sup> <b>− 2ab</b> + b<sup>2</sup></div>
<p>想知道为什么，就看 (a−b)<sup>2</sup> 的正方形是怎么由大正方形 a<sup>2</sup> 减去另外几块长方形得来的：</p>
<p class="mc-orig-center"><img src="/images/algebra/xmy-2-diagram.svg" alt="(a−b)² 的面积模型：从面积为 a² 的大正方形中减去多余部分" height="202" width="225"></p>
<div class="mc-orig-two">
<div class="mc-orig-lt">(a−b)<sup>2</sup></div>
<div class="mc-orig-rt">= a<sup>2</sup> − 2b(a−b) − b<sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= a<sup>2</sup> − 2ab + 2b<sup>2</sup> − b<sup>2&nbsp;</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= a<sup>2</sup> − 2ab + b<sup>2</sup></div>
</div>

<h2>3. 相加乘相减</h2>

<p>还有一种特殊情况…… (a+b) 乘以 (a−b) 呢？</p>
<p class="mc-orig-center mc-orig-large">(a+b)(a−b) = ……？</p>

<div class="mc-mif-widget" data-mif-widget="binom-prod-c"></div>

<p><b>+ab</b> 和 <b>−ab</b> 这两项互相抵消了，所以结果是：</p>
<p class="mc-orig-center mc-orig-largest">(a+b)(a−b) = a<sup>2</sup> − b<sup>2</sup></p>
<div class="mc-orig-center" style="margin:1.2rem auto 1.6rem;padding:1rem;background:#fff8e1;border-left:6px solid #ffd54f;border-right:6px solid #ffd54f;border-radius:18px;">中间那一项<b>没有</b>了</div>

<p>真有意思！结果变得非常简洁。</p>
<p>它叫做「<b>平方差</b>」（difference of two squares，两个平方就是 <b>a<sup>2</sup></b> 和 <b>b<sup>2</sup></b>）。</p>
<p>这幅图说明了为什么它成立：</p>
<div class="mc-orig-center"><img src="/images/algebra/bin-prod-add-sub.svg" alt="把 a²−b² 重新拼成 (a+b) 乘 (a−b) 的长方形" height="131" width="390"><br>
<span class="mc-orig-large">a<sup>2</sup> − b<sup>2</sup></span> &nbsp; 可以变成 &nbsp; <span class="mc-orig-large">(a+b)(a−b)</span></div>

<div class="mc-orig-tip">
<p>把 (a−b) 和 (a+b) 互换位置，也能得到：</p>
<p class="mc-orig-center mc-orig-largest">(a−b)(a+b) = a<sup>2</sup> − b<sup>2</sup></p>
</div>

<h2>三种情况</h2>

<p>这是我们刚刚得到的三个结果：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">(a+b)<sup>2</sup></div>
<div class="mc-orig-rt">= a<sup>2</sup> + 2ab + b<sup>2</sup></div>
<div class="mc-orig-lt">(a−b)<sup>2</sup></div>
<div class="mc-orig-rt">= a<sup>2</sup> − 2ab + b<sup>2</sup></div>
<div class="mc-orig-lt">(a+b)(a−b)</div>
<div class="mc-orig-rt">= a<sup>2</sup> − b<sup>2</sup></div>
</div>

<p>前两个叫做「完全平方三项式」，最后一个叫做「平方差」。</p>
<p>记住这些规律，它们能省时间，还能帮你解出很多代数谜题。</p>
<p>当然，我们也可以用<a href="https://www.mathsisfun.com/algebra/polynomials-multiplying.html" target="_blank" rel="noopener">多项式相乘</a>按更长的方法来算。</p>

<h2>怎么用它们</h2>

<p>到目前为止我们只用了 "a" 和 "b"，但它们可以是任何东西。</p>

<div class="mc-orig-example">
<h3>例子：<span class="mc-orig-large">(y+1)<sup>2</sup></span></h3>

<p>我们可以套用 (a+b)<sup>2</sup> 的情况，其中 "a" 是 y，"b" 是 1：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">(y+1)<sup>2</sup></div>
<div class="mc-orig-rt">= (y)<sup>2</sup> + 2(y)(1) + (1)<sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= y<sup>2</sup> + 2y + 1</div>
</div>

</div><br>

<div class="mc-orig-example">
<h3>例子：<span class="mc-orig-large">(3x−4)<sup>2</sup></span></h3>

<p>我们可以套用 (a−b)<sup>2</sup> 的情况，其中 "a" 是 3x，"b" 是 4：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">(3x−4)<sup>2</sup></div>
<div class="mc-orig-rt">= (3x)<sup>2</sup> − 2(3x)(4) + (4)<sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 9x<sup>2</sup> − 24x + 16</div>
</div>

</div><br>

<div class="mc-orig-example">
<h3>例子：<span class="mc-orig-large">(4y+2)(4y−2)</span></h3>

<p>我们知道结果就是平方差，因为：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">(a+b)(a−b) = a<sup>2</sup> − b<sup>2</sup></span></p>
<p>所以：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">(4y+2)(4y−2)</div>
<div class="mc-orig-rt">= (4y)<sup>2</sup> − (2)<sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 16y<sup>2</sup> − 4</div>
</div>

</div>

<p>有时候我们一眼就能看出答案的规律：</p>

<div class="mc-orig-example">
<h3>例子：哪两个二项式相乘能得到<span class="mc-orig-large"> 4x<sup>2</sup> − 9</span></h3>

<p>嗯……这是不是平方差？</p>
<p>是的！</p>
<p><b>4x<sup>2</sup></b> 就是 <b>(2x)<sup>2</sup></b>，而 <b>9</b> 就是 <b>(3)<sup>2</sup></b>，所以：</p>
<p class="mc-orig-center mc-orig-larger">4x<sup>2</sup> − 9 = (2x)<sup>2</sup> − (3)<sup>2</sup></p>
<p>而这个可以用平方差公式得到：</p>
<p class="mc-orig-center mc-orig-larger">(a+b)(a−b) = a<sup>2</sup> − b<sup>2</sup></p>
<p>就像这样（"a" 是 2x，"b" 是 3）：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">(2x+3)(2x−3)</div>
<div class="mc-orig-rt">= (2x)<sup>2</sup> − (3)<sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 4x<sup>2</sup> − 9</div>
</div>

<p>所以答案是：把 <b>(2x+3)</b> 和 <b>(2x−3)</b> 相乘，就能得到 <b>4x<sup>2</sup> − 9</b>。</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=356&amp;site=1&amp;qs=356_357_1110_1111_2284_2285_3200_3201_3202_3203" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=357&amp;site=1&amp;qs=356_357_1110_1111_2284_2285_3200_3201_3202_3203" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1110&amp;site=1&amp;qs=356_357_1110_1111_2284_2285_3200_3201_3202_3203" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1111&amp;site=1&amp;qs=356_357_1110_1111_2284_2285_3200_3201_3202_3203" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2284&amp;site=1&amp;qs=356_357_1110_1111_2284_2285_3200_3201_3202_3203" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2285&amp;site=1&amp;qs=356_357_1110_1111_2284_2285_3200_3201_3202_3203" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3200&amp;site=1&amp;qs=356_357_1110_1111_2284_2285_3200_3201_3202_3203" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3201&amp;site=1&amp;qs=356_357_1110_1111_2284_2285_3200_3201_3202_3203" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3202&amp;site=1&amp;qs=356_357_1110_1111_2284_2285_3200_3201_3202_3203" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3203&amp;site=1&amp;qs=356_357_1110_1111_2284_2285_3200_3201_3202_3203" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/polynomials-multiplying.html" target="_blank" rel="noopener">多项式相乘</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 2 项先打开数学乐原文。</p>
</div>
