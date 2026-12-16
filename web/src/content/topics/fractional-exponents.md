---
id: fractional-exponents
title: 分数指数
faithful: true
seo_title: "分数指数怎么算？½、⅓ 次方与根式、图像动画图文讲解"
section: algebra
chapter: exponents-roots
category: 代数
level: 高中
summary: "分数指数 1/n 表示开 n 次方根：9^(1/2) = √9，而 m/n 表示先乘方 m 次、再开 n 次方根（顺序随意）。"
interaction: algebra-expr
interaction_note: "拖动代数式里的滑块，感受分数指数与根式的关系。"
examples:
  - question: "9^(1/2) 等于多少？"
    answer: "3"
    note: "1/2 次方是平方根，所以 9^(1/2) = √9 = 3。"
  - question: "27^(1/3) 等于多少？"
    answer: "3"
    note: "1/3 次方是立方根，所以 27^(1/3) = ∛27 = 3。"
  - question: "4^(3/2) 等于多少？"
    answer: "8"
    note: "4^(3/2) = (√4)³ = 2³ = 8。"
  - question: "27^(4/3) 等于多少？"
    answer: "81"
    note: "27^(4/3) = (∛27)⁴ = 3⁴ = 81。"
exercises:
  - kind: concept
    question: "指数 1/2 表示什么？"
    options:
      - 平方根
      - 立方根
      - 平方
      - 一半
    answer: 0
    hint: "1/2 次方就是平方根。"
    note: "9^(1/2) = √9。"
  - kind: calc
    question: "16^(1/4) 等于多少？"
    options:
      - "2"
      - "4"
      - "8"
      - "1/2"
    answer: 0
    hint: "什么数连乘 4 次等于 16？"
    note: "2 × 2 × 2 × 2 = 16，所以 16^(1/4) = 2。"
  - kind: transfer
    question: "27^(4/3) 等于多少？"
    options:
      - "81"
      - "108"
      - "3"
      - "531441"
    answer: 0
    hint: "先取立方根，再乘 4 次方。"
    note: "27^(4/3) = (∛27)⁴ = 3⁴ = 81。"
checks:
  - label: 9 的 1/2 次方
    value: "9**(1/2)"
    expect: "3"
  - label: 9 的 1/2 次方乘自己
    value: "9**(1/2)*9**(1/2)"
    expect: "9"
  - label: 16 的 1/4 次方
    value: "16**(1/4)"
    expect: "2"
  - label: 27 的 1/3 次方
    value: "27**(1/3)"
    expect: "3"
  - label: 4 的 3/2 次方
    value: "4**(3/2)"
    expect: "8"
  - label: 27 的 4/3 次方
    value: "27**(4/3)"
    expect: "81"
  - label: 4 的 3 次方
    value: "4**3"
    expect: "64"
  - label: 64 的平方根
    value: "sqrt(64)"
    expect: "8"
  - label: 531441 的立方根
    value: "531441**(1/3)"
    expect: "81"
updated: "2026-12-16"
---

<p class="mc-orig-center">也叫<b>「根式」</b>或<b>「有理指数」</b></p>

<h2>整数指数</h2>

<div style="background: hsl(214, 100%, 96%); border-radius: 10px; padding: 10px 16px;">
<p>首先，我们看看整数<a href="https://www.mathsisfun.com/exponent.html" target="_blank" rel="noopener">指数</a>：</p>
<p class="mc-orig-float-lt"><img src="/images/algebra/exponent-8-2.svg" alt="8 的 2 次方" height="132" width="143"></p>
<p>一个数的指数说在<b>乘法</b>里要<b>用这个数几次</b>。</p>
<p class="mc-orig-larger">在这个例子里：<b>8<sup>2</sup> <em>=</em> 8 × 8 <em>=</em> 64</b></p>
<div style="clear:both"></div>
<div class="mc-orig-words">用话来说：8<sup>2</sup> 可以叫「8 的二次方」「8 的 2 次方」，或者干脆叫「8 的平方」</div>
</div>

<div class="mc-orig-example">
<p>另一个例子：<span class="mc-orig-larger"><b>5<sup>3</sup> <em>=</em> 5 × 5 × 5 <em>=</em> 125</b></span></p>
</div>

<h2>分数指数</h2>

<p>但如果指数是个分数呢？</p>

<table style="border: 0; margin:auto;">
<tr>
<td>
<p><span class="mc-orig-intbl"><em>1</em><strong>2</strong></span> 的指数是<b>平方根</b></p>
<p><span class="mc-orig-intbl"><em>1</em><strong>3</strong></span> 的指数是<b>立方根</b></p>
<p><span class="mc-orig-intbl"><em>1</em><strong>4</strong></span> 的指数是<b>4 次方根</b></p>
<p>依此类推！</p></td>
<td style="width:20px;">&nbsp;</td>
<td><img src="/images/algebra/exponent-fractional-1.svg" alt="分数指数：4^(1/2) = 4 的平方根，依此类推" height="167" width="107"></td>
</tr>
</table>

<h2>为什么？</h2>

<p>我们用一个例子来看看为什么。</p>
<p>首先，<a href="https://www.mathsisfun.com/algebra/exponent-laws.html" target="_blank" rel="noopener">指数定律</a>告诉我们相乘时怎么处理指数：</p>

<div class="mc-orig-example">
<h3>例子：x<sup>2</sup>x<sup>3</sup> <em>=</em> (xx)(xxx) <em>=</em> xxxxx <em>=</em> x<sup>5</sup></h3>

<p>这说明 <b>x<sup>2</sup>x<sup>3</sup> <em>=</em> x<sup>(2+3)</sup> <em>=</em> x<sup>5</sup></b></p>
</div>
<p>那我们就用分数指数来试试：</p>

<div class="mc-orig-example">
<h3>例子：9<sup>½</sup> × 9<sup>½</sup> 是多少？</h3>

<div style="display:table;margin:10px auto;">
<div style="display:table-row"><span style="display:table-cell;text-align:right;padding-right:.5em;">9<sup>½</sup> × 9<sup>½</sup></span><span style="display:table-cell;"><em>=</em> 9<sup>(½+½)</sup></span></div>
<div style="display:table-row"><span style="display:table-cell;"></span><span style="display:table-cell;"><em>=</em> 9<sup>(1)</sup></span></div>
<div style="display:table-row"><span style="display:table-cell;"></span><span style="display:table-cell;"><em>=</em> 9</span></div>
</div>

<p>所以 <span class="mc-orig-larger">9<sup>½</sup></span> 自己乘自己得到 9。</p>
<p>那么，一个数自己乘自己得到另一个数，我们叫它什么？那个另一个数的<a href="https://www.mathsisfun.com/square-root.html" target="_blank" rel="noopener">平方根</a>！</p>
<p>看：</p>
<p class="mc-orig-center mc-orig-larger">√9 × √9 <em>=</em> 9</p>
<p>而且：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">9<sup>½</sup> × 9<sup>½</sup> <em>=</em> 9</span></p>
<p>所以 <span class="mc-orig-larger">9<sup>½</sup></span> 和 <span class="mc-orig-larger">√9</span> 是一样的</p>
</div>

<h2>试试另一个分数</h2>

<p>我们再来试一次，不过这次用四分之一（1/4）作指数：</p>

<div class="mc-orig-example">
<h3>例子：</h3>

<div style="display:table;margin:10px auto;">
<div style="display:table-row"><span style="display:table-cell;text-align:right;padding-right:.5em;">16<sup>¼</sup> × 16<sup>¼</sup> × 16<sup>¼</sup> × 16<sup>¼</sup></span><span style="display:table-cell;"><em>=</em> 16<sup>(¼+¼+¼+¼)</sup></span></div>
<div style="display:table-row"><span style="display:table-cell;"></span><span style="display:table-cell;"><em>=</em> 16<sup>(1)</sup></span></div>
<div style="display:table-row"><span style="display:table-cell;"></span><span style="display:table-cell;"><em>=</em> 16</span></div>
</div>

<p>所以 <span class="mc-orig-larger">16<sup>¼</sup></span> 在乘法里用 4 次得到 16，</p>
<p class="mc-orig-center">因此<b> <span class="mc-orig-larger">16<sup>¼</sup></span> 是 16 的一个 4 次方根</b></p>
</div>

<h2>一般规则</h2>

<p>它对 <b>½</b> 管用，对 <b>¼</b> 也管用，事实上它普遍成立：</p>
<p class="mc-orig-center mc-orig-larger">x<sup>1/<b>n</b></sup> <em>=</em> x 的 <b>n</b> 次方根</p>
<p>换句话说：</p>
<div class="mc-orig-def"> 像 <b>1/n</b> 这样的分数指数表示<b>开 n 次方根</b>：
<p class="mc-orig-center mc-orig-large">x<sup>1/n</sup>  <em>=</em>  <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">n</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">x</span></p>
</div>

<div class="mc-orig-example">
<h3>例子：27<sup>1/3</sup> 是多少？</h3>

<p>答案：27<sup>1/3</sup> <em>=</em> <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">3</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">27</span> <em>=</em> 3</p>
</div>

<h2>更复杂的分数呢？</h2>

<p>像 <span class="mc-orig-large">4<sup>3/2</sup></span> 这样的分数指数呢？</p>
<p class="mc-orig-center">那其实是说做一次<b>立方</b>（3）和一次<b>平方根</b>（1/2），顺序随意。</p>
<p>让我解释一下。</p>
<p>一个分数（像 <b>m/n</b>）可以拆成两部分：</p>
<ul>
<li>整数部分（<b>m</b>），以及</li>
<li>分数（<b>1/n</b>）部分</li>
</ul>
<p>所以，因为 <b>m/n <em>=</em> m × (1/n)</b>，我们可以这样做：</p>
<p class="mc-orig-center mc-orig-large">x<sup>m/n</sup>  <em>=</em>  x<sup>(m × 1/n)</sup>  <em>=</em>  (x<sup>m</sup>)<sup>1/n</sup> <em>=</em>  <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">n</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">x<sup>m</sup></span></p>
<p>顺序无关紧要，所以 <b>m/n <em>=</em> (1/n) × m</b> 也同样成立：</p>
<p class="mc-orig-center mc-orig-large">x<sup>m/n</sup>  <em>=</em>  x<sup>(1/n × m)</sup>  <em>=</em>  (x<sup>1/n</sup>)<sup>m</sup> <em>=</em>  (<span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">n</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">x</span> )<sup>m</sup></p>
<p>于是我们得到：</p>
<div class="mc-orig-def"> 像 <b>m/n</b> 这样的分数指数表示：

<div style="display:table;margin:10px auto;">
<div style="display:table-row"><span style="display:table-cell;text-align:right;padding-right:1em;">先做 <b>m 次方</b>，再开 <b>n 次方根</b>：</span><span style="display:table-cell;">x<sup>m/n</sup> &nbsp;= <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">n</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">x<sup>m</sup></span></span></div>
<div style="display:table-row"><span style="display:table-cell;text-align:center;">或</span><span style="display:table-cell;"></span></div>
<div style="display:table-row"><span style="display:table-cell;text-align:right;padding-right:1em;">先开 <b>n 次方根</b>，再做 <b>m 次方</b>：</span><span style="display:table-cell;">x<sup>m/n</sup> &nbsp;=&nbsp; (<span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">n</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">x</span> )<sup>m</sup></span></div>
</div>
<p>随你选！</p>
</div>

<div class="mc-orig-gap"></div>
<p>一些例子：</p>

<div class="mc-orig-example">
<h3>例子：4<sup>3/2</sup> 是多少？</h3>

<p class="mc-orig-center mc-orig-large">4<sup>3/2</sup> <em>=</em> 4<sup>3×(1/2)</sup> <em>=</em> √(4<sup>3</sup>) <em>=</em> √(4×4×4) <em>=</em> √(64) <em>=</em> <b>8</b></p>
<p class="mc-orig-center">或者</p>
<p class="mc-orig-center mc-orig-large">4<sup>3/2</sup> <em>=</em> 4<sup>(1/2)×3</sup> <em>=</em> (√4)<sup>3</sup> <em>=</em> (2)<sup>3</sup> <em>=</em> <b>8</b></p>
<p>两种方法结果都一样。</p>
</div>

<div class="mc-orig-example">
<h3>例子：27<sup>4/3</sup> 是多少？</h3>

<p class="mc-orig-center mc-orig-large">27<sup>4/3</sup> <em>=</em> 27<sup>4×(1/3)</sup> <em>=</em> <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">3</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">27<sup>4</sup></span> <em>=</em> <span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">3</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">531441</span> <em>=</em> <b>81</b></p>
<p class="mc-orig-center">或者</p>
<p class="mc-orig-center mc-orig-large">27<sup>4/3</sup> <em>=</em> 27<sup>(1/3)×4</sup> <em>=</em> (<span class="mc-orig-nthroot" style="font-size:75%;display:inline-block;margin-left:-0.5em;transform:translateX(0.8em) translateY(-1em);">3</span><span style="font-size:120%;">√</span><span class="mc-orig-overline">27</span> )<sup>4</sup> <em>=</em> (3)<sup>4</sup> <em>=</em> <b>81</b></p>
<p>第二种方法肯定更容易！</p>
</div>

<h2>现在……玩玩图像吧！</h2>

<p>看看在这个动画里，当你摆弄分数时，曲线是多么<i>平滑</i>地变化，这说明分数指数这个想法配合得非常好：</p>

<div class="mc-mif-widget" data-mif-widget="exponent-graph"></div>
<p>可以试试：</p>
<ul>
<li>从 m=1、n=1 开始，然后慢慢增大 n，这样你就能看到 1/2、1/3 和 1/4</li>
<li>然后试试 m=2，把 n 上下滑动，看看 2/3 这样的分数</li>
<li>现在试着让指数变成 −1</li>
<li>最后试试增大 m，再减小 n，然后<i>减小</i> m，再<i>增大</i> n：曲线应该会绕来绕去</li>
</ul>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=321&amp;site=1&amp;qs=321_322_1089_1090_1091_1092_2266_3997_17_2267" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=322&amp;site=1&amp;qs=321_322_1089_1090_1091_1092_2266_3997_17_2267" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1089&amp;site=1&amp;qs=321_322_1089_1090_1091_1092_2266_3997_17_2267" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1090&amp;site=1&amp;qs=321_322_1089_1090_1091_1092_2266_3997_17_2267" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1091&amp;site=1&amp;qs=321_322_1089_1090_1091_1092_2266_3997_17_2267" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1092&amp;site=1&amp;qs=321_322_1089_1090_1091_1092_2266_3997_17_2267" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2266&amp;site=1&amp;qs=321_322_1089_1090_1091_1092_2266_3997_17_2267" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3997&amp;site=1&amp;qs=321_322_1089_1090_1091_1092_2266_3997_17_2267" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17&amp;site=1&amp;qs=321_322_1089_1090_1091_1092_2266_3997_17_2267" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2267&amp;site=1&amp;qs=321_322_1089_1090_1091_1092_2266_3997_17_2267" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/exponent-laws.html" target="_blank" rel="noopener">指数定律</a></li>
<li><a href="https://www.mathsisfun.com/exponent.html" target="_blank" rel="noopener">指数</a></li>
<li><a href="https://www.mathsisfun.com/index-notation-powers.html" target="_blank" rel="noopener">10 的幂</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数菜单</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 4 项先打开数学乐原文。</p>
</div>
