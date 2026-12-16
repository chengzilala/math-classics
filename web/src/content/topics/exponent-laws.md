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

<h2>定律解释</h2>

<p>上面最前面的三条定律（<span class="mc-orig-large">x<sup>1</sup> = x</span>、<span class="mc-orig-large">x<sup>0</sup> = 1</span> 和 <span class="mc-orig-large">x<sup>-1</sup> = 1/x</span>）只是指数自然序列的一部分。看看这个：</p>
<div class="mc-orig-simple-table">

<table class="mc-orig-center" style="border-collapse: separate; border-spacing: 5px;">
<tr style="text-align:center;">
<th scope="col" colspan="4">例子：5 的幂</th>
</tr>
<tr>
<td style="text-align:center;">&nbsp;</td>
<td style="text-align:center;">……依此类推……</td>
<td style="text-align:center;">&nbsp;</td>
<td rowspan="7"><img src="/images/algebra/larger-smaller-5.svg" alt="5 的幂向上每层大 5 倍、向下每层小 5 倍的示意图" height="199" width="69"></td>
</tr>
<tr>
<td><b>5<sup>2</sup></b></td>
<td><b>1 × 5 × 5</b></td>
<td>25</td>
</tr>
<tr>
<td><b>5<sup>1</sup></b></td>
<td><b>1 × 5</b></td>
<td>5</td>
</tr>
<tr>
<td><b>5<sup>0</sup></b></td>
<td><b>1</b></td>
<td>1</td>
</tr>
<tr>
<td><b>5<sup>-1</sup></b></td>
<td><b>1 ÷ 5</b></td>
<td>0.2</td>
</tr>
<tr>
<td><b>5<sup>-2</sup></b></td>
<td><b>1 ÷ 5 ÷ 5</b></td>
<td>0.04</td>
</tr>
<tr>
<td style="text-align:center;">&nbsp;</td>
<td style="text-align:center;">……依此类推……</td>
<td style="text-align:center;">&nbsp;</td>
</tr>
</table>
</div>

<p>盯着那张表看一会儿……注意正指数、零指数和负指数其实是同一个模式的一部分，也就是指数变大（或变小）时，结果就变成 5 倍大（或 5 倍小）。</p>

<h2>定律 x<sup>m</sup>x<sup>n</sup> = x<sup>m+n</sup></h2>

<p class="mc-orig-indent50px">对于 x<sup>m</sup>x<sup>n</sup>，我们最后把「x」乘了多少次？<i>答案：</i>先乘「m」次，<b>再</b>乘「n」次，一共「m+n」次。</p>

<div class="mc-orig-example">
<h3>例子：x<sup>2</sup>x<sup>3</sup> = (xx)(xxx) = xxxxx = x<sup>5</sup></h3>

<p class="mc-orig-indent50px">所以，x<sup>2</sup>x<sup>3</sup> = x<sup>(2+3)</sup> = x<sup>5</sup></p>
</div>

<h2>定律 x<sup>m</sup>/x<sup>n</sup> = x<sup>m-n</sup></h2>

<p class="mc-orig-indent50px">和上一个例子一样，我们最后把「x」乘了多少次？答案：先乘 <b>m</b> 次，然后<b>约掉</b>其中 <b>n</b> 次乘法（因为我们在除），剩下 <b>m−n</b> 次。</p>

<div class="mc-orig-example">
<h3>例子：2<sup>4</sup>/2<sup>2</sup> = (2×2×2×2) / (2×2) = 2×2 = 4</h3>

</div>

<div class="mc-orig-example">
<h3>例子：x<sup>4</sup>/x<sup>2</sup> = (xxxx) / (xx) = xx = x<sup>2</sup></h3>

<p class="mc-orig-indent50px">所以，x<sup>4</sup>/x<sup>2</sup> = x<sup>(4-2)</sup> = x<sup>2</sup></p>
</div>

<p class="mc-orig-indent50px">（记住 <b>x</b>/<b>x</b> = 1，所以每当你看到「线上」有一个 <b>x</b>、「线下」也有一个 <b>x</b>，就可以把它们约掉。）</p>
<p>这条定律也能告诉你为什么 <b>x<sup>0</sup>=1</b>：</p>

<div class="mc-orig-example">
<h3>例子：x<sup>2</sup>/x<sup>2</sup> = <b><b>x<sup>2-2</sup></b> = <b>x<sup>0</sup></b> =1</b></h3>

</div>

<h2>定律 (x<sup>m</sup>)<sup>n</sup> = x<sup>mn</sup></h2>

<p class="mc-orig-indent50px">先乘「m」次。然后<b>要把这件事做「n」次</b>，一共 m×n 次。</p>

<div class="mc-orig-example">
<h3>例子：(x<sup>3</sup>)<sup>4</sup> = (xxx)<sup>4</sup> = (xxx)(xxx)(xxx)(xxx) = xxxxxxxxxxxx = x<sup>12</sup></h3>

<p class="mc-orig-indent50px">所以 (x<sup>3</sup>)<sup>4</sup> = x<sup>3×4</sup> = x<sup>12</sup></p>
</div>

<h2>定律 (xy)<sup>n</sup> = x<sup>n</sup>y<sup>n</sup></h2>

<p class="mc-orig-indent50px">要说明这一条怎么成立，只要想着像这个例子里那样，把所有「x」和「y」重新排列：</p>

<div class="mc-orig-example">
<h3>例子：(xy)<sup>3</sup> = (xy)(xy)(xy) = xyxyxy = xxxyyy = (xxx)(yyy) = x<sup>3</sup>y<sup>3</sup></h3>

</div>

<h2>定律 (x/y)<sup>n</sup> = x<sup>n</sup>/y<sup>n</sup></h2>

<p class="mc-orig-indent50px">和上一个例子类似，只要把「x」和「y」重新排列</p>

<div class="mc-orig-example">
<h3>例子：(x/y)<sup>3</sup> = (x/y)(x/y)(x/y) = (xxx)/(yyy) = x<sup>3</sup>/y<sup>3</sup></h3>

</div>

<h2>定律 &nbsp; x<sup>m/n</sup> &nbsp;= <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">n</span><span style="font-size:110%;">√</span><span class="mc-orig-overline">x<sup>m</sup></span> &nbsp;= (<span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">n</span><span style="font-size:110%;">√</span><span class="mc-orig-overline">x</span> )<sup>m</sup></h2>

<p class="mc-orig-indent50px">好，这一条稍微复杂一点！</p>
<p class="mc-orig-indent50px">我建议你先读<a href="https://www.mathsisfun.com/algebra/exponent-fractional.html" target="_blank" rel="noopener">分数指数</a>，这样会更好理解。</p>
<p class="mc-orig-indent50px">总之，重要的想法是：</p>
<p class="mc-orig-indent50px mc-orig-center"><span class="mc-orig-larger">x<sup>1/<b>n</b></sup> = x 的 <b>n</b> 次方根</span></p>
<p class="mc-orig-indent50px">所以像 <span class="mc-orig-large">4<sup>3/2</sup></span> 这样的分数指数，其实是说做一次<b>立方</b>（3）和一次<b>平方根</b>（1/2），顺序随意，像这样：</p>

<div class="mc-orig-example">
<h3>例子：4<sup>3/2</sup></h3>

<div class="mc-orig-two">
<div class="mc-orig-lt">4<sup>3/2</sup></div>
<div class="mc-orig-rt"> = ( <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">2</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">4</span> )<sup>3</sup> = 2<sup>3</sup> = 8</div>
<div class="mc-orig-lt"><i>或者</i></div>
<div class="mc-orig-rt"> = <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">2</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">4<sup>3</sup></span> = <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">2</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">64</span> = 8</div>
</div>

</div>

<p class="mc-orig-indent50px">只要记得分数里 <b>m/n = m × (1/n)</b>：</p>

<div class="mc-orig-example">
<h3>例子：x<sup>(<span class="mc-orig-f"><u>m</u><em>n</em></span>)</sup> &nbsp;=&nbsp; x<sup>(m × <span class="mc-orig-f"><u>1</u><em>n</em></span>)</sup> &nbsp;=&nbsp; (x<sup>m</sup>)<sup>1/n</sup> &nbsp;=&nbsp; <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">n</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">x<sup>m</sup></span></h3>

</div>

<p class="mc-orig-indent50px">顺序无关紧要，所以 <b>m/n = (1/n) × m</b> 也同样成立：</p>

<div class="mc-orig-example">
<h3>例子：x<sup>(<span class="mc-orig-f"><u>m</u><em>n</em></span>)</sup> &nbsp;=&nbsp; x<sup>(<span class="mc-orig-f"><u>1</u><em>n</em></span> × m)</sup> &nbsp;=&nbsp; (x<sup>1/n</sup>)<sup>m</sup> &nbsp;=&nbsp; (<span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">n</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">x</span> )<sup>m</sup></h3>

</div>

<h2>指数的指数……</h2>

<p>这个例子呢？</p>
<p class="mc-orig-largest mc-orig-center">4<sup>3<sup>2</sup></sup></p>
<p>我们先算<b>最上面</b>的指数，所以这样计算：</p>

<table style="border: 0; margin:auto;">
<tr>
<td style="text-align:right;">从……开始：</td>
<td>&nbsp;</td>
<td style="text-align:center;"><span class="mc-orig-large">4<sup>3<sup>2</sup></sup></span></td>
</tr>
<tr>
<td style="text-align:right;">3<sup>2</sup> = 3×3：</td>
<td>&nbsp;</td>
<td style="text-align:center;"><span class="mc-orig-large">4<sup>9</sup></span></td>
</tr>
<tr>
<td style="text-align:right;">4<sup>9</sup> = 4×4×4×4×4×4×4×4×4：</td>
<td>&nbsp;</td>
<td class="mc-orig-large mc-orig-center">262144</td>
</tr>
</table>
<div class="mc-orig-gap"></div>

<h2>就这样！</h2>

<p><i>如果你觉得这些规则很难记住，那就记住这个：</i></p>
<p class="mc-orig-center mc-orig-larger">只要你理解了页面开头的<br>
<a href="#ideas">三个想法</a>，你就能自己把它们推出来：</p>
<ul>
<li>指数说在<b>乘法</b>里要<b>用这个数几次</b></li>
<li><b>负指数</b>表示<b>除法</b></li>
<li>像 <b>1/n</b> 这样的分数指数表示<b>开 n 次方根</b>： &nbsp; x<sup>(<span class="mc-orig-f"><u>1</u><em>n</em></span>)</sup> = <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">n</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">x</span>&nbsp;</li>
</ul>
<div class="mc-orig-gap"></div>

<h3>哦，还有一件事……如果 x = 0 呢？</h3>

<table style="border: 0; margin:auto;">
<tr>
<td>正指数（n&gt;0）</td>
<td style="width:20px;">&nbsp;</td>
<td>0<sup>n</sup> = 0</td>
</tr>
<tr>
<td>负指数（n&lt;0）</td>
<td>&nbsp;</td>
<td>0<sup>-n</sup> 是<b>没有定义的</b>（因为<a href="https://www.mathsisfun.com/numbers/dividing-by-zero.html" target="_blank" rel="noopener">除以 0</a> 没有定义）</td>
</tr>
<tr>
<td>指数 = 0</td>
<td>&nbsp;</td>
<td>0<sup>0</sup> ……<i>嗯</i>……看下面！</td>
</tr>
</table>

<div class="mc-orig-gap"></div>
<div class="mc-orig-fun">

<h3>0<sup>0</sup> 的怪事</h3>

<p>对于 0<sup>0</sup> 的正确值，有不同的说法</p>
<p>0<sup>0</sup> 可以是 1，也可能是 0，所以有人说它其实是「不确定的」：</p>

<table class="mc-orig-center">
<tr>
<td rowspan="3"><img src="/images/style/question.gif" alt="问号图标" height="47" width="26"></td>
<td>x<sup>0</sup> = 1，所以……</td>
<td> 0<sup>0</sup> = 1</td>
</tr>
<tr>
<td>0<sup>n</sup> = 0，所以……</td>
<td> 0<sup>0</sup> = 0</td>
</tr>
<tr>
<td>拿不准的时候……</td>
<td>0<sup>0</sup> = <i>「不确定的」</i></td>
</tr>
</table>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=323&amp;site=1&amp;qs=323_2215_2306_324_2216_2307_371_2217_2308_2309" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2215&amp;site=1&amp;qs=323_2215_2306_324_2216_2307_371_2217_2308_2309" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2306&amp;site=1&amp;qs=323_2215_2306_324_2216_2307_371_2217_2308_2309" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=324&amp;site=1&amp;qs=323_2215_2306_324_2216_2307_371_2217_2308_2309" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2216&amp;site=1&amp;qs=323_2215_2306_324_2216_2307_371_2217_2308_2309" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2307&amp;site=1&amp;qs=323_2215_2306_324_2216_2307_371_2217_2308_2309" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=371&amp;site=1&amp;qs=323_2215_2306_324_2216_2307_371_2217_2308_2309" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2217&amp;site=1&amp;qs=323_2215_2306_324_2216_2307_371_2217_2308_2309" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2308&amp;site=1&amp;qs=323_2215_2306_324_2216_2307_371_2217_2308_2309" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2309&amp;site=1&amp;qs=323_2215_2306_324_2216_2307_371_2217_2308_2309" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/exponent.html" target="_blank" rel="noopener">指数</a></li>
<li><a href="https://www.mathsisfun.com/algebra/exponent-fractional.html" target="_blank" rel="noopener">分数指数</a></li>
<li><a href="https://www.mathsisfun.com/index-notation-powers.html" target="_blank" rel="noopener">10 的幂</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数菜单</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 4 项先打开数学乐原文。</p>
</div>
