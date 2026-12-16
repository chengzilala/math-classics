---
id: exponent-laws
title: 指数定律
faithful: true
seo_title: "指数定律：同底数幂相乘、相除与幂的乘方图文讲解"
section: algebra
chapter: exponents-roots
category: 代数
level: 初中
summary: "指数定律来自三个想法：指数说在乘法里用几次，负指数表示除法，分数指数 1/n 表示开 n 次方根。"
interaction: algebra-expr
interaction_note: "拖动代数式里的滑块，先感受指数与底数的关系。"
examples:
  - question: "a⁷ 展开写成什么？"
    answer: "a × a × a × a × a × a × a = aaaaaaa"
    note: "把字母写在一起就表示相乘。"
  - question: "x²x³ 等于多少？"
    answer: "x⁵"
    note: "x²x³ = (xx)(xxx) = xxxxx = x⁵。"
  - question: "4^(3/2) 等于多少？"
    answer: "8"
    note: "4^(3/2) = (²√4)³ = 2³ = 8。"
  - question: "4^(3²) 等于多少？"
    answer: "262144"
    note: "先算上面的指数：3² = 9，所以 4^(3²) = 4⁹ = 262144。"
exercises:
  - kind: concept
    question: "同底数幂相乘 xᵐxⁿ，结果等于什么？"
    options:
      - "x^(m+n)"
      - "x^(m×n)"
      - "x^(m−n)"
    answer: 0
    hint: "先把 x 乘 m 次，再乘 n 次，一共几次？"
    note: "xᵐxⁿ = x^(m+n)。"
  - kind: calc
    question: "2⁴/2² 等于多少？"
    options:
      - "4"
      - "8"
      - "2"
      - "16"
    answer: 0
    hint: "2⁴/2² = (2×2×2×2)/(2×2)。"
    note: "2⁴/2² = 2×(2×2×2×2)/(2×2) = 2×2 = 4。"
  - kind: transfer
    question: "4^(3²) 等于多少？"
    options:
      - "262144"
      - "4096"
      - "64"
      - "512"
    answer: 0
    hint: "先算最上面的指数 3²。"
    note: "4^(3²) = 4⁹ = 262144。"
checks:
  - label: 5 的 2 次方
    value: "5**2"
    expect: "25"
  - label: 5 的 0 次方
    value: "5**0"
    expect: "1"
  - label: 5 的负 1 次方
    value: "5**(-1)"
    expect: "0.2"
  - label: 2 的 4 次方除以 2 的 2 次方
    value: "2**4/2**2"
    expect: "4"
  - label: (x^3)^4 的指数
    value: "3*4"
    expect: "12"
  - label: 4 的 3/2 次方
    value: "4**(3/2)"
    expect: "8"
  - label: 4 的 3 的 2 次方次方
    value: "4**(3**2)"
    expect: "262144"
  - label: (xy)^3 取 x=2、y=3
    value: "(2*3)**3"
    expect: "216"
  - label: (x/y)^3 取 x=6、y=2
    value: "(6/2)**3"
    expect: "27"
  - label: x^(2/3) 取 x=8
    value: "8**(2/3)"
    expect: "4"
  - label: x^4/x^2 取 x=3
    value: "3**4/3**2"
    expect: "9"
updated: "2026-12-16"
---

<p class="mc-orig-center">指数也叫<b>幂</b>（Powers）或<b>指标</b>（Indices）</p>
<p class="mc-orig-float-lt"><img src="/images/algebra/exponent-8-2.svg" alt="8 的平方示意图：8 是底数，2 是指数" height="132" width="143"></p>
<p>一个数的<b>指数</b>说在<b>乘法</b>里要<b>用这个数几次</b>。</p>
<p class="mc-orig-larger">在这个例子里：<b>8<sup>2</sup> = 8 × 8 = 64</b></p>
<div style="clear:both"></div>
<div class="mc-orig-words">用话来说：8<sup>2</sup> 可以叫「8 的二次方」「8 的 2 次方」，或者干脆叫「8 的平方」</div>
<p>自己试试看：</p>

<div class="mc-mif-widget" data-mif-widget="exponent-calc"></div>

<p class="mc-orig-center mc-orig-large">所以指数让我们不用把很多乘法一个个写出来！</p>

<div class="mc-orig-example">
<h3>例子：<span class="mc-orig-larger">a<b><sup>7</sup></b></span></h3>

<p class="mc-orig-center mc-orig-larger">a<b><sup>7</sup></b> = a × a × a × a × a × a × a = aaaaaaa</p>
</div>

<p>注意到我们是怎么把字母写在一起表示相乘的了吗？这里我们会经常这样做。</p>

<div class="mc-orig-example">
<h3>例子：x<sup>6</sup> = xxxxxx</h3>

</div>

<h2>定律的关键</h2>

<p class="mc-orig-center mc-orig-large">把所有的字母都写下来，是理解这些定律的关键</p>

<div class="mc-orig-example">
<h3>例子：x<sup>2</sup>x<sup>3</sup> = (xx)(xxx) = xxxxx = x<sup>5</sup></h3>

<p>这说明 <b>x<sup>2</sup>x<sup>3</sup> = x<sup>5</sup></b>，不过这个后面再细说！</p>
</div>

<p>所以，拿不准的时候，只要记得把所有字母都写下来（指数说写几个就写几个），看看能不能想明白就行。</p><a id="ideas"></a>

<h2>你只需要知道……</h2>

<p>「指数定律」（也叫「指数法则」）来自<b>三个想法</b>：</p>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/style/pencil-paper.gif" alt="铅笔在纸上写字的图标" height="35" width="39"></td>
<td>指数说在<b>乘法</b>里要<b>用这个数几次</b><b>。</b></td>
</tr>
<tr>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td><img src="/images/style/turn-over.gif" alt="卡片翻面的图标" height="41" width="45"></td>
<td><b>负指数</b>表示<b>除法</b>，因为乘法的反面就是除法</td>
</tr>
<tr>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td><img src="/images/style/pie-slice.gif" alt="代表整体中一部分的馅饼切片" height="42" width="43"></td>
<td>

<table>
<tr>
<td>像 <b>1/n</b> 这样的<a href="https://www.mathsisfun.com/algebra/exponent-fractional.html" target="_blank" rel="noopener">分数指数</a>，表示<b>开<a href="https://www.mathsisfun.com/numbers/nth-root.html" target="_blank" rel="noopener">n 次方根</a></b>：</td>
<td>x<sup>(<span class="mc-orig-f"><u>1</u><em>n</em></span>)</sup> = <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">n</span><span style="font-size:120%;">√</span><span style="text-decoration:overline;">x</span></td>
</tr>
</table></td>
</tr>
</table><br>

<p class="mc-orig-center mc-orig-large">如果你理解了这些，那你就理解了指数！</p>
<p class="mc-orig-center">下面所有的定律都是基于这些想法的。</p>

<h2>指数定律</h2>

<p>这些就是它们的定律（解释在后面）：</p>
<div class="mc-orig-beach">

<table class="mc-orig-center" style="border-collapse: separate; border-spacing: 3px;">
<tr style="text-align:center;">
<th scope="col">定律</th>
<th scope="col">例子</th>
</tr>
<tr style="text-align:center;">
<td><span class="mc-orig-large">x<sup>1</sup> = x</span></td>
<td>6<sup>1</sup> = 6</td>
</tr>
<tr style="text-align:center;">
<td><span class="mc-orig-large">x<sup>0</sup> = 1</span></td>
<td>7<sup>0</sup> = 1</td>
</tr>
<tr style="text-align:center;">
<td><span class="mc-orig-large">x<sup>-1</sup> = 1/x</span></td>
<td>4<sup>-1</sup> = 1/4</td>
</tr>
<tr style="text-align:center;">
<td class="mc-orig-large"><br>
</td>
<td><br>
</td>
</tr>
<tr style="text-align:center;">
<td><span class="mc-orig-large">x<sup>m</sup>x<sup>n</sup> = x<sup>m+n</sup></span></td>
<td>x<sup>2</sup>x<sup>3</sup> = x<sup>2+3</sup> = x<sup>5</sup></td>
</tr>
<tr style="text-align:center;">
<td><span class="mc-orig-large">x<sup>m</sup>/x<sup>n</sup> = x<sup>m-n</sup></span></td>
<td>x<sup>6</sup>/x<sup>2</sup> = x<sup>6-2</sup> = x<sup>4</sup></td>
</tr>
<tr style="text-align:center;">
<td><span class="mc-orig-large">(x<sup>m</sup>)<sup>n</sup> = x<sup>mn</sup></span></td>
<td>(x<sup>2</sup>)<sup>3</sup> = x<sup>2×3</sup> = x<sup>6</sup></td>
</tr>
<tr style="text-align:center;">
<td><span class="mc-orig-large">(xy)<sup>n</sup> = x<sup>n</sup>y<sup>n</sup></span></td>
<td>(xy)<sup>3</sup> = x<sup>3</sup>y<sup>3</sup></td>
</tr>
<tr style="text-align:center;">
<td><span class="mc-orig-large">(x/y)<sup>n</sup> = x<sup>n</sup>/y<sup>n</sup></span></td>
<td>(x/y)<sup>2</sup> = x<sup>2</sup> / y<sup>2</sup></td>
</tr>
<tr style="text-align:center;">
<td><span class="mc-orig-large">x<sup>-n</sup> = 1/x<sup>n</sup></span></td>
<td>x<sup>-3</sup> = 1/x<sup>3</sup></td>
</tr>
<tr>
<td colspan="2">还有关于分数指数的定律：</td>
</tr>
<tr style="text-align:center;">
<td class="mc-orig-large"> x<sup>m/n</sup> &nbsp;= <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">n</span><span style="font-size:120%;">√</span><span style="text-decoration:overline;">x<sup>m</sup></span><br>
&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;= (<span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">n</span><span style="font-size:120%;">√</span><span style="text-decoration:overline;">x</span> )<sup>m</sup></td>
<td class="mc-orig-large"> x<sup>2/3</sup> &nbsp;= <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">3</span><span style="font-size:120%;">√</span><span style="text-decoration:overline;">x<sup>2</sup></span><br>
&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;= (<span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">3</span><span style="font-size:120%;">√</span><span style="text-decoration:overline;">x</span> )<sup>2</sup></td>
</tr>
</table>
</div>

<div class="mc-orig-tip"><b>小心的安全提示：</b><br>
• 对于 <b>x<sup>m</sup> / x<sup>n</sup></b>，需要 <b>x ≠ 0</b>，因为不能除以零。<br>
• 对于 <b>x<sup>m/n</sup></b>，如果 <b>n</b> 是偶数，那么要 <b>x ≥ 0</b>，以免出现<a href="https://www.mathsisfun.com/numbers/complex-numbers.html" target="_blank" rel="noopener">复数根</a>。 </div>

<!-- LAWS_PART_2 -->
