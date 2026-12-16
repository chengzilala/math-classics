---
id: expanding
title: 整式乘法与展开
faithful: true
seo_title: "整式乘法怎么展开？去括号、分配律与一步一步动画讲解"
section: algebra
chapter: polynomials
category: 代数
level: 初中
summary: "「展开」就是去掉括号：把括号外面的数或式子，乘遍括号里面的每一项。"
interaction: algebra-expr
interaction_note: "原页用逐步动画演示每一项怎么展开；本站把动画做成点一下走一步，照着练一遍。"
examples:
  - question: "展开 3 × (5+2)"
    answer: "3 × 5 + 3 × 2 = 15 + 6 = 21"
    note: "3 要乘括号里面的每一个数。"
  - question: "展开 a(b + c)"
    answer: "ab + ac"
    note: "a 分别乘 b 和 c。"
  - question: "展开 3(x + 6)"
    answer: "3x + 18"
    note: "3 · x = 3x，3 · 6 = 18。"
  - question: "展开 −3(a − 5)"
    answer: "−3a + 15"
    note: "负负得正：−3 · −5 = +15。"
  - question: "展开 2x(x − a)"
    answer: "2x² − 2ax"
    note: "2x · x = 2x²，2x · −a = −2ax。"
exercises:
  - kind: concept
    question: "「展开」a(b + c) 是什么意思？"
    options:
      - "把 a 分别乘进括号里的 b 和 c"
      - "只把 a 乘 b"
      - "把括号里面的数相加"
      - "把 a 和 b 相加"
    answer: 0
    hint: "括号里的东西要当成一个整体「包裹」。"
    note: "展开就是把括号外面的因数乘遍括号里面的每一项：a(b + c) = ab + ac。"
  - kind: calc
    question: "展开 3(x + 6) 得多少？"
    options:
      - "3x + 18"
      - "3x + 6"
      - "x + 18"
      - "3x + 9"
    answer: 0
    hint: "3 分别乘 x 和 6。"
    note: "3 · x = 3x，3 · 6 = 18，所以 3(x + 6) = 3x + 18。"
  - kind: transfer
    question: "展开 −3(a − 5) 得多少？"
    options:
      - "−3a + 15"
      - "−3a − 15"
      - "−3a − 5"
      - "3a + 15"
    answer: 0
    hint: "负负得正：−3 · −5 = +15。"
    note: "−3(a − 5) = −3a + (−3)(−5) = −3a + 15。"
checks:
  - label: "3 × (5+2)"
    value: "3*(5+2)"
    expect: "21"
  - label: "展开后的 3×5 + 3×2"
    value: "3*5 + 3*2"
    expect: "21"
  - label: "a=2, b=3, c=4 时 a(b+c)"
    value: "2*(3+4)"
    expect: "14"
  - label: "a=2, b=3, c=4 时 ab+ac"
    value: "2*3 + 2*4"
    expect: "14"
  - label: "x=5 时 3(x+6)"
    value: "3*(5+6)"
    expect: "33"
  - label: "x=5 时 3x+18"
    value: "3*5 + 18"
    expect: "33"
  - label: "a=2 时 −3(a−5)"
    value: "-3*(2-5)"
    expect: "9"
  - label: "a=2 时 −3a+15"
    value: "-3*2 + 15"
    expect: "9"
  - label: "x=2, a=3 时 2x(x−a)"
    value: "2*2*(2-3)"
    expect: "-4"
  - label: "x=2, a=3 时 2x²−2ax"
    value: "2*2**2 - 2*3*2"
    expect: "-4"
  - label: "a=2, b=3, c=4 时 a(2−b+c)"
    value: "2*(2-3+4)"
    expect: "6"
  - label: "a=2, b=3, c=4 时 2a−ab+ac"
    value: "2*2 - 2*3 + 2*4"
    expect: "6"
updated: "2026-12-16"
---

<div class="mc-orig-video">
<iframe src="https://www.youtube.com/embed/FS_ULbGOr_w" title="整式乘法与展开" loading="lazy" allowfullscreen></iframe>
</div>

<p class="mc-orig-center">「展开」的意思是<b>去掉</b> <span class="mc-orig-large">( )</span><br>
但我们得用正确的方法！</p>
<p><span class="mc-orig-large">( )</span> 叫做「圆括号」（parentheses），也叫「<a href="https://www.mathsisfun.com/algebra/brackets.html" target="_blank" rel="noopener">括号</a>」（brackets）。</p>
<div class="mc-orig-def">
<p><span class="mc-orig-large">( )</span> 里面的东西，要当成一个「包裹」。</p>
<p>所以做乘法时：乘遍「包裹」里面的每一样东西。</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<h3>例子：展开 3 × (5+2)</h3>

<p>答案：</p>
<p class="mc-orig-center"><img src="/images/algebra/expanding-ex1.svg" alt="3 乘以 (5+2) 的展开图：箭头从 3 指向 5、从 3 指向 2，得到 3×5 加 3×2" height="49" width="263"></p>
<p>现在就展开好了。</p>
<p>我们也可以把计算做完：</p>
<p class="mc-orig-center mc-orig-larger">3 × (5+2) = <b>3 × 5</b> + <b>3 × 2</b><br>
&nbsp; &nbsp; = 15 + 6<br>
= 21 &nbsp;</p>
</div>

<h2>在代数里</h2>

<p>在代数里，把两个东西并排写在一起，通常就表示相乘。</p>
<p class="mc-orig-center">所以 <b>3(a+b)</b> 的意思是：把 <b>3</b> 乘以 <b>(a+b)</b></p>
<p>下面是一个用字母 <b>a</b>、<b>b</b> 和 <b>c</b> 代替数字来展开的例子：</p>

<div class="mc-mif-widget" data-mif-widget="expand-abc"></div>

<p>再看一个带数字的例子。注意 3 和 6 中间的「·」表示相乘，所以 <b>3·6 = 18</b>：</p>

<div class="mc-mif-widget" data-mif-widget="expand-3x6"></div>

<p><a href="https://www.mathsisfun.com/multiplying-negatives.html" target="_blank" rel="noopener">负数相乘</a>有特别的规则：负数乘正数得负数，但两个负数相乘得正数：</p>

<div class="mc-mif-widget" data-mif-widget="expand-3am5"></div>

<p>这里 <b>−3 · −5 = +15</b>（答案是正的）。再看一个第二项是负数的例子：</p>

<div class="mc-mif-widget" data-mif-widget="expand-2x-xa"></div>

<p>所以第二项是负的，因为 <b>2x · −a = −2ax</b>（写成「−2ax」也比「−2xa」更整齐）。</p>
<p>这个例子还有一个有意思的地方：x 被<a href="https://www.mathsisfun.com/square-root.html" target="_blank" rel="noopener">平方</a>了（x<sup>2</sup>）。</p>
<p>最后一个例子，括号里面有三项：</p>

<div class="mc-mif-widget" data-mif-widget="expand-a-2bc"></div>

<p>同样的规则照样适用：乘遍 ( ) 里面的每一样东西。</p>
<p>再给一个提示：一眼就能看出的乘法（像 <b>a · 2</b>）直接算出来；需要多想一步的（像 <b>a · −b</b>）就留到下一行再写。</p>

<h2>多个乘多个</h2>

<div class="mc-orig-center80">
<p>像这样的式子，我们该怎么做？</p>
<p class="mc-orig-center mc-orig-larger">(x + 2y)(3x − 4y)</p>
<p class="mc-orig-center">去读<a href="https://www.mathsisfun.com/algebra/polynomials-multiplying.html" target="_blank" rel="noopener">多项式相乘</a>就能发现！</p>
</div>

<h2>总结</h2>

<p>乘遍 ( ) 里面的每一样东西。</p>
<p>分两步来做：</p>
<ul>
	<li>先把所有的乘法写出来</li>
	<li>再把这些乘法算出来</li>
</ul>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=328&amp;site=1&amp;qs=328_329_2096_2097_3166_3167_3168_3169_3874_3875" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=329&amp;site=1&amp;qs=328_329_2096_2097_3166_3167_3168_3169_3874_3875" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2096&amp;site=1&amp;qs=328_329_2096_2097_3166_3167_3168_3169_3874_3875" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2097&amp;site=1&amp;qs=328_329_2096_2097_3166_3167_3168_3169_3874_3875" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3166&amp;site=1&amp;qs=328_329_2096_2097_3166_3167_3168_3169_3874_3875" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3167&amp;site=1&amp;qs=328_329_2096_2097_3166_3167_3168_3169_3874_3875" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3168&amp;site=1&amp;qs=328_329_2096_2097_3166_3167_3168_3169_3874_3875" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3169&amp;site=1&amp;qs=328_329_2096_2097_3166_3167_3168_3169_3874_3875" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3874&amp;site=1&amp;qs=328_329_2096_2097_3166_3167_3168_3169_3874_3875" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3875&amp;site=1&amp;qs=328_329_2096_2097_3166_3167_3168_3169_3874_3875" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 1 项先打开数学乐原文。</p>
</div>
