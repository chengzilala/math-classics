---
id: derivative-intro
title: 导数入门
faithful: true
seo_title: "导数是什么？从斜率到 Δx 趋近 0 的推导图文讲解"
section: calculus
chapter: derivatives
category: 微积分
level: 高中
summary: "导数告诉我们函数在任意一点处的斜率（变化率）：先取一小段差，算出平均斜率，再让 Δx 缩小、趋近于零。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "f(x) = x² 的导数是什么？"
    answer: "2x"
    note: "按斜率公式化简 ((x+Δx)² − x²)/Δx = 2x + Δx，再让 Δx 趋近 0，得到 2x。"
  - question: "x² 在 x=2 处的斜率是多少？"
    answer: "4"
    note: "导数是 2x，代入 x=2 得 2×2 = 4。"
  - question: "x³ 的导数是什么？"
    answer: "3x²"
    note: "同样用斜率公式化简，得到 3x²。"
exercises:
  - kind: concept
    question: "导数描述的是函数在一点处的什么？"
    options:
      - "斜率（变化率）"
      - "函数值的大小"
      - "函数的最大值"
      - "定义域的宽度"
    answer: 0
    hint: "原页开头说「It is all about slope!」。"
    note: "导数告诉我们函数在任意一点处的斜率或「变化率」。"
  - kind: calc
    question: "已知 f(x) = x² 的导数是 2x，那么 x=5 处的斜率是多少？"
    options:
      - "10"
      - "5"
      - "25"
      - "2"
    answer: 0
    hint: "把 x=5 代入 2x。"
    note: "2x = 2×5 = 10。"
  - kind: transfer
    question: "我们把「Δx 趋近于 0」写成什么？"
    options:
      - "dx"
      - "d"
      - "Δ"
      - "dy"
    answer: 0
    hint: "原页定义框第一句。"
    note: "我们用 dx 代替「Δx 趋近于 0」。"
checks:
  - label: "x=2 处 x² 的斜率 2x"
    value: "2*2"
    expect: 4
  - label: "x=5 处 x² 的斜率 2x"
    value: "2*5"
    expect: 10
  - label: "x=3 处 x³ 的导数 3x²"
    value: "3*(3)**2"
    expect: 27
  - label: "展开式 (x+Δx)² 中 2x·Δx 的系数（x=1, Δx=1 时）"
    value: "(1+1)**2 - 1**2 - 1**2"
    expect: 2
  - label: "cos(x)sin(x) 的导数在 x=0 处的值 cos²0−sin²0"
    value: "cos(0)**2 - sin(0)**2"
    expect: 1
updated: "2026-12-17"
---

<p class="mc-orig-center">全都在于斜率！</p>

<table style="border: 0; margin:auto;">
<tr>
<td class="mc-orig-large">
<p class="mc-orig-center mc-orig-large">斜率 <em>=</em> <span class="mc-orig-intbl"><em>y 的变化</em><strong>x 的变化</strong></span></p></td>
<td style="width:30px;">&nbsp;</td>
<td><img src="/images/algebra/slope.svg" alt="梯度" height="173" width="273"></td>
</tr>
</table>
<div class="mc-orig-gap"></div>

<table style="border: 0; margin:auto;">
<tr>
<td>
<p>我们可以求出两点之间的<b>平均</b>斜率。</p>
<div class="mc-orig-gap"></div></td>
<td>&nbsp;</td>
<td><img src="/images/calculus/slope-average.svg" alt="平均斜率 = 24/15" height="181" width="163"></td>
</tr>
<tr>
<td>
<p>但我们怎么求<b>某一点处</b>的斜率呢？</p>
<p>根本没什么可量的！</p></td>
<td>&nbsp;</td>
<td><img src="/images/calculus/slope-0-0.svg" alt="斜率 0/0 = ????" height="181" width="163"></td>
</tr>
<tr>
<td>
<p>不过用导数时，我们先取一个小小的差……</p>
<p class="mc-orig-center">……然后让它<b>缩小、趋近于零</b>。</p></td>
<td>&nbsp;</td>
<td><img src="/images/calculus/slope-dy-dx.svg" alt="斜率 delta y / delta x" height="225" width="273"></td>
</tr>
</table>

<h2>让我们求一个导数！</h2>

<p>要求函数 <span class="mc-orig-large">y <em>=</em> f(x)</span> 的导数，我们用斜率公式：</p>
<p class="mc-orig-center mc-orig-large">斜率 <em>=</em> <span class="mc-orig-intbl"> <em>y 的变化</em> <strong>x 的变化</strong> </span> <em>=</em> <span class="mc-orig-intbl"><em>Δy</em><strong>Δx</strong></span></p>
<p class="mc-orig-float-rt"><img src="/images/calculus/slope-dy-dx2.svg" alt="斜率 delta x 与 delta y" height="165" width="265"></p>
<p>而且（从图中）我们看到：</p>

<table class="mc-orig-center" style="border-spacing: 3px;">
<tr>
<td><span class="mc-orig-center">x 从</span></td>
<td>&nbsp;</td>
<td style="text-align:center;"><span class="mc-orig-center"><span class="mc-orig-large">x</span></span></td>
<td style="text-align:center;">变到</td>
<td style="text-align:center;"><span class="mc-orig-center"><span class="mc-orig-large">x+Δx</span></span></td>
</tr>
<tr>
<td><span class="mc-orig-center">y 从</span></td>
<td>&nbsp;</td>
<td style="text-align:center;"><span class="mc-orig-center"><span class="mc-orig-large">f(x)</span></span></td>
<td style="text-align:center;">变到</td>
<td style="text-align:center;"><span class="mc-orig-center"><span class="mc-orig-large">f(x+Δx)</span></span></td>
</tr>
</table>
<p>现在照这几步做：</p>
<ul>
<li>代入这个斜率公式：<span class="mc-orig-intbl mc-orig-large"> <em>Δy</em><strong>Δx</strong></span> <em>=</em> <span class="mc-orig-intbl mc-orig-large"><em>f(x+Δx) − f(x)</em><strong>Δx</strong></span></li>
<li>尽可能化简</li>
<li>然后让 <span class="mc-orig-large"><b>Δx</b></span> 缩小、趋近于零</li>
</ul>
<div style="clear:both"></div>
<p>就像这样：</p>

<div class="mc-orig-example">
<h3>例：函数 <b>f(x) <em>=</em> x<sup>2</sup></b></h3>

<div class="mc-orig-gap"></div>

<div class="mc-orig-two" style="align-items: center;">
<div class="mc-orig-lt">斜率公式是：</div>

<div class="mc-orig-rt"><span class="mc-orig-intbl"> <em>f(x+Δx) − f(x)</em> <strong>Δx</strong> </span></div>
<div class="mc-orig-lt">代入 <span class="mc-orig-large">f(x) <em>=</em> x<sup>2</sup></span>：</div>

<div class="mc-orig-rt"><span class="mc-orig-intbl"> <em>(x+Δx)<sup>2</sup> − x<sup>2</sup></em> <strong>Δx</strong> </span></div>
<div class="mc-orig-lt"><a href="https://www.mathsisfun.com/algebra/expanding.html" target="_blank" rel="noopener">展开</a> (x+Δx)<sup>2</sup> 得 x<sup>2</sup>+2x Δx+(Δx)<sup>2</sup>：
</div>
<div class="mc-orig-rt"><span class="mc-orig-intbl"> <em>x<sup>2</sup> + 2x Δx + (Δx)<sup>2</sup> − x<sup>2</sup></em> <strong>Δx</strong> </span></div>
<div class="mc-orig-lt">化简（x<sup>2</sup> 与 −x<sup>2</sup> 抵消）：</div>
<div class="mc-orig-rt"><span class="mc-orig-intbl"> <em>2x Δx + (Δx)<sup>2</sup></em> <strong>Δx</strong> </span></div>
<div class="mc-orig-lt">再化简（分子分母同除以 <span class="mc-orig-large">Δx）</span>：</div>
<div class="mc-orig-rt">2x + Δx</div>
<div class="mc-orig-lt">然后，<b>当 <span class="mc-orig-large">Δx</span> 趋近 0</b> 时，我们得到：</div>
<div class="mc-orig-rt">2x</div>
</div>

<p class="mc-orig-center mc-orig-larger">结果：<b> x<sup>2</sup></b> 的导数是 <b>2x</b></p>
<p>换句话说，x 处的斜率是 <b>2x</b></p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-def">
<p>我们把「<b>Δx 趋近于 0</b>」写成 <b>dx</b>。</p>
<p>而「……的导数」通常写成 <span class="mc-orig-intbl mc-orig-large"><em>d</em><strong>dx</strong></span> 这样：</p>
<p class="mc-orig-center"><span class="mc-orig-larger"><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>x<sup>2</sup> <em>=</em> 2x</span><br>
<i>「<b>x<sup>2</sup></b> 的导数等于 <b>2x</b>」</i><br>
或者简单说<i>「d dx of <b>x<sup>2</sup></b> equals <b>2x</b>」</i></p>
</div><br>

<h3>那么 <b><span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>x<sup>2</sup> <em>=</em> 2x</b> 是什么意思？</h3>

<p class="mc-orig-float-rt"><img src="/images/calculus/slope-x2-2.svg" alt="x^2 在 2 处的斜率为 4" height="206" width="165"></p>
<p>它表示：对于函数 x<sup>2</sup>，任意一点处的斜率或「变化率」是 <span class="mc-orig-center"> <b>2x</b>。</span></p>
<p>所以当 <b>x=2</b> 时斜率是 <b>2x <em>=</em> 4</b>，如图所示：</p>
<p>而当 <b>x=5</b> 时斜率是 <b>2x <em>=</em> 10</b>，以此类推。</p>
<div class="mc-orig-def">
<p>注意：<span class="mc-orig-large">f’(x)</span> 也可以表示「……的导数」：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">f’(x) <em>=</em> 2x</span><br>
<i>「f(x) 的导数等于 2x」</i><br>
或者简单说<i>「f-dash of x equals 2x」</i></p>
</div>

<div class="mc-orig-gap"></div>

<p>我们再来试一个例子。</p>

<div class="mc-orig-example">
<h3>例：<span class="mc-orig-intbl"><em>d</em><strong>dx</strong></span>x<sup>3</sup> 是多少？</h3>

<p>我们知道 <b>f(x) <em>=</em> x<sup>3</sup></b>，也能算出 <b>f(x+Δx)</b>，那就开始吧：</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-two"> <span class="mc-orig-lt">斜率公式：</span><span class="mc-orig-rt"><span class="mc-orig-intbl"> <em>f(x+Δx) − f(x)</em> <strong>Δx</strong> </span></span>
<div class="mc-orig-lt">代入 <span class="mc-orig-large">f(x) <em>=</em> x<sup>3</sup></span>：</div>

<div class="mc-orig-rt"><span class="mc-orig-intbl"><em>(x+Δx)<sup>3</sup> − x<sup>3</sup></em> <strong>Δx</strong> </span></div>
<p>使用 (x+Δx)<sup>3</sup> <em>=</em> x<sup>3</sup> + 3x<sup>2</sup> Δx + 3x (Δx)<sup>2</sup> + (Δx)<sup>3</sup></p>
<span class="mc-orig-lt">替换 (x+Δx)<sup>3</sup>：</span><span class="mc-orig-rt"><span class="mc-orig-intbl"> <em>x<sup>3</sup> + 3x<sup>2</sup> Δx + 3x (Δx)<sup>2</sup> + (Δx)<sup>3</sup> − x<sup>3</sup></em> <strong>Δx</strong> </span></span> <span class="mc-orig-lt">化简（x<sup>3</sup> 与 −x<sup>3</sup> 抵消）：</span><span class="mc-orig-rt"><span class="mc-orig-intbl"> <em>3x<sup>2</sup> Δx + 3x (Δx)<sup>2</sup> + (Δx)<sup>3</sup></em> <strong>Δx</strong> </span></span>
<span class="mc-orig-lt">再化简（分子分母同除以 <span class="mc-orig-large">Δx）</span>：</span><span class="mc-orig-rt"> 3x<sup>2</sup> + 3x Δx + (Δx)<sup>2</sup></span>
<span class="mc-orig-lt">当 <span class="mc-orig-large">Δx</span> 趋近 0 时，我们得到：</span><span class="mc-orig-rt">3x<sup>2</sup></span>

</div>

<p class="mc-orig-center mc-orig-larger">结果：<b> x<sup>3</sup></b> 的导数是 <b>3x<sup>2</sup></b></p>
</div>

<p>用<a href="https://www.mathsisfun.com/calculus/derivative-plotter.html" target="_blank" rel="noopener">导数绘图器</a>动手玩一玩。</p>
<div class="mc-orig-gap"></div>

<h2>其他函数的导数</h2>

<p>用同样的方法，我们可以求出其他函数（正弦、余弦、对数等等）的导数。</p>
<div class="mc-orig-center80">
<p class="mc-orig-center">但<b>实际上</b>，求导数通常用的是：</p>
<p class="mc-orig-center mc-orig-large"><a href="https://www.mathsisfun.com/calculus/derivatives-rules.html" target="_blank" rel="noopener">求导法则</a></p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<h3>例：sin(x) 的导数是多少？</h3>

<p>在<a href="https://www.mathsisfun.com/calculus/derivatives-rules.html" target="_blank" rel="noopener">求导法则</a>里，它被列为 <span class="mc-orig-large">cos(x)</span></p>
<p>做完了。</p>
</div>

<p>不过用这些法则也可能挺麻烦！</p>

<div class="mc-orig-example">
<h3>例：cos(x)sin(x) 的导数是多少？</h3>

<p>如果我们试图把 cos(x) 的导数乘以 sin(x) 的导数，会得到一个<b>错误</b>的答案……！</p>
<p>我们应该用「乘积法则」，<a href="https://www.mathsisfun.com/calculus/derivatives-rules.html" target="_blank" rel="noopener">求导法则</a>页上有解释。</p>
<p>而它算出来其实是 <span class="mc-orig-large">cos<sup>2</sup>(x) − sin<sup>2</sup>(x)</span></p>
</div>

<p>所以你的下一步就是：学会怎么用这些法则。</p>
<div class="mc-orig-gap"></div>

<h2>记号</h2>

<p>「缩小、趋近于零」其实是用<a href="https://www.mathsisfun.com/calculus/limits.html" target="_blank" rel="noopener">极限</a>这样写的：</p>
<div class="mc-orig-center mc-orig-larger">f’(x) <em>=</em> <span class="mc-orig-lim"><em>lim</em><strong>Δx→0</strong></span> <span class="mc-orig-intbl"><em>f(x+Δx) − f(x)</em><strong>Δx</strong></span></div>
<p class="mc-orig-center">「<b>f</b> 的导数等于<br>
当 <span class="mc-orig-large">Δ</span>x 趋近零时，<span class="mc-orig-large">f(x+Δx) - f(x) 除以 </span><span class="mc-orig-large">Δx</span> 的极限」</p>
<div class="mc-orig-gap"></div>

<p>有时导数也会这样写<span class="mc-orig-center">（在<a href="https://www.mathsisfun.com/calculus/derivatives-dy-dx.html" target="_blank" rel="noopener">作为 dy/dx 的导数</a>里有解释）</span>：</p>
<div class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"><em>dy</em><strong>dx</strong></span> <em>=</em> <span class="mc-orig-intbl"><em>f(x+dx) − f(x)</em><strong>dx</strong></span></div>
<div class="mc-orig-gap"></div>

<p>求导数的这个过程叫做「求导」（differentiation）。</p>
<div class="mc-orig-words">
<p>你做「求导」……是为了得到一个「导数」。</p>
</div>

<h2>接下来去哪？</h2>

<p>去学怎么用<a href="https://www.mathsisfun.com/calculus/derivatives-rules.html" target="_blank" rel="noopener">求导法则</a>求导数，然后多多练习：</p>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=6790&amp;site=1&amp;qs=6790_6791_6792_6793_6794_6795_6796_6797_6798_6799" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6791&amp;site=1&amp;qs=6790_6791_6792_6793_6794_6795_6796_6797_6798_6799" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6792&amp;site=1&amp;qs=6790_6791_6792_6793_6794_6795_6796_6797_6798_6799" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6793&amp;site=1&amp;qs=6790_6791_6792_6793_6794_6795_6796_6797_6798_6799" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6794&amp;site=1&amp;qs=6790_6791_6792_6793_6794_6795_6796_6797_6798_6799" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6795&amp;site=1&amp;qs=6790_6791_6792_6793_6794_6795_6796_6797_6798_6799" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6796&amp;site=1&amp;qs=6790_6791_6792_6793_6794_6795_6796_6797_6798_6799" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6797&amp;site=1&amp;qs=6790_6791_6792_6793_6794_6795_6796_6797_6798_6799" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6798&amp;site=1&amp;qs=6790_6791_6792_6793_6794_6795_6796_6797_6798_6799" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6799&amp;site=1&amp;qs=6790_6791_6792_6793_6794_6795_6796_6797_6798_6799" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="/topics/calculus/differentiation-rules/">求导法则</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/calculus/derivatives-rules.html" target="_blank" rel="noopener">原文↗</a></li>
<li><a href="https://www.mathsisfun.com/calculus/difference-quotient.html" target="_blank" rel="noopener">差商</a></li>
<li><a href="/topics/calculus/">微积分索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/calculus/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：「差商」本站尚未收录，先打开数学乐原文。</p>
</div>
