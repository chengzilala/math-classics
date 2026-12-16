---
id: inequality-systems
title: 不等式组
faithful: true
seo_title: "不等式组怎么解？两边同加同减、乘除负数与变号规则图文讲解"
section: algebra
chapter: inequalities
category: 代数
level: 初中
summary: "解不等式就像解方程，目标是把未知数单独留在不等号左边；两边同加同减不影响方向，乘除负数或左右互换时不等号要反过来。"
interaction: counting-line
interaction_note: "拖动数轴上的两个点（3 和 7），它们保持同一个比；拖过零点时看它们怎样互换位置。"
examples:
  - question: "解不等式 x + 2 > 12。"
    answer: "x > 10"
    note: "两边同时减 2：x + 2 − 2 > 12 − 2，化简得 x > 10。"
  - question: "解不等式 x + 3 < 7。"
    answer: "x < 4"
    note: "两边同时减 3：x + 3 − 3 < 7 − 3，得 x < 4。"
  - question: "解不等式 3y < 15。"
    answer: "y < 5"
    note: "两边同时除以 3（正数，不等号方向不变）：y < 5。"
  - question: "解不等式 −2y < −8。"
    answer: "y > 4"
    note: "两边同时除以 −2，并把不等号反过来：y > 4。"
  - question: "解不等式 (x − 3) / 2 < −5。"
    answer: "x < −7"
    note: "两边同时乘 2 得 x − 3 < −10，再两边同时加 3 得 x < −7。"
exercises:
  - kind: concept
    question: "解不等式时，两边同时乘以或除以一个负数，不等号要怎么变？"
    options:
      - "把不等号反过来"
      - "保持不变"
      - "变成等号"
      - "直接去掉"
    answer: 0
    hint: 想一想从 3 到 7 是增加，从 −3 到 −7 却是减少。
    note: "乘以或除以负数时，必须把不等号反过来（例如 < 变成 >）。"
  - kind: concept
    question: "把 12 < x + 5 两边减 5 得到 7 < x。按习惯把 x 写在左边，应该写成什么？"
    options:
      - "x > 7"
      - "x < 7"
      - "x ≥ 7"
      - "x ≤ 7"
    answer: 0
    hint: 交换左右两边时，不等号也要跟着反过来。
    note: "7 < x 交换两边并反向，就是 x > 7。"
  - kind: calc
    question: "解不等式 −2y < −8，y 的范围是什么？"
    options:
      - "y > 4"
      - "y < 4"
      - "y > −4"
      - "y < −4"
    answer: 0
    hint: "两边同时除以 −2，别忘了把不等号反过来。"
    note: "−2y ÷ (−2) > −8 ÷ (−2)，得到 y > 4。"
  - kind: transfer
    question: "解 −2 < (6 − 2x) / 3 < 4，x 的范围是什么？"
    options:
      - "−3 < x < 6"
      - "3 < x < 6"
      - "−6 < x < 3"
      - "−3 < x < −6"
    answer: 0
    hint: "先让每部分乘 3，再减 6，再除以 −2（记得反向）。"
    note: "每部分乘 3 得 −6 < 6 − 2x < 12；减 6 得 −12 < −2x < 6；除以 −2 并反向得 6 > x > −3，即 −3 < x < 6。"
checks:
  - label: "x + 2 > 12 的解（12 − 2）"
    value: "12 - 2"
    expect: "10"
  - label: "x + 3 < 7 的解（7 − 3）"
    value: "7 - 3"
    expect: "4"
  - label: "3y < 15 的解（15 ÷ 3）"
    value: "15 / 3"
    expect: "5"
  - label: "12 < x + 5 的解（12 − 5）"
    value: "12 - 5"
    expect: "7"
  - label: "−2y < −8 的解（−8 ÷ −2）"
    value: "(-8) / (-2)"
    expect: "4"
  - label: "(x − 3) / 2 < −5 的解（−10 + 3）"
    value: "-10 + 3"
    expect: "-7"
  - label: "两边不等式左端点 x = −3 处的值"
    value: "(6 - 2*(-3)) / 3"
    expect: "4"
  - label: "两边不等式右端点 x = 6 处的值"
    value: "(6 - 2*6) / 3"
    expect: "-2"
  - label: "化简 7 + 3"
    value: "7 + 3"
    expect: "10"
updated: "2026-12-16"
---

<p>有时候，我们需要解像下面这样的<a href="https://www.mathsisfun.com/algebra/inequality.html" target="_blank" rel="noopener">不等式</a>：</p>
<p><br></p>

<table class="mc-orig-simple-table" style="border-spacing: 5px">
<tr>
<th scope="col">符号</th>
<th scope="col">文字</th>
<th scope="col">例子</th>
</tr>
<tr>
<td class="mc-orig-center mc-orig-large">&gt;</td>
<td>大于</td>
<td>x + 3 <b>&gt;</b> 2</td>
</tr>
<tr>
<td class="mc-orig-center mc-orig-large">&lt;</td>
<td>小于</td>
<td>7x <b>&lt;</b> 28</td>
</tr>
<tr>
<td class="mc-orig-center mc-orig-large">≥</td>
<td>大于或等于</td>
<td>5 <b>≥</b> x − 1</td>
</tr>
<tr>
<td class="mc-orig-center mc-orig-large">≤</td>
<td>小于或等于</td>
<td>2y + 1 <b>≤</b> 7</td>
</tr>
</table>

<h2>解不等式</h2>

<p><b>我们的目标</b>是让 <span class="mc-orig-large">x</span>（或者不管是什么字母）<b>单独</b>留在不等号的左边：</p>

<table class="mc-orig-simple-table" style="border: 0; margin: auto">
<tr>
<td style="text-align: right">像这样：</td>
<td style="width: 30px">&nbsp;</td>
<td class="mc-orig-large">x &lt; 5</td>
</tr>
<tr>
<td style="text-align: right">或者：</td>
<td style="width: 30px">&nbsp;</td>
<td class="mc-orig-large">y ≥ 11</td>
</tr>
</table>
<p>这就叫「解出来了」。</p>

<div class="mc-orig-example">
<h3>例子：x + 2 &gt; 12</h3>

<p>两边同时减 2：</p>
<p class="mc-orig-center mc-orig-larger">x + 2 − 2 &gt; 12 − 2</p>
<p>化简：</p>
<p class="mc-orig-center mc-orig-larger">x &gt; 10</p>
<p><b>解出来了！</b></p>
</div>

<h2>怎么解</h2>

<p>解不等式和解<a href="https://www.mathsisfun.com/algebra/equations-solving.html" target="_blank" rel="noopener">方程</a>非常像，我们做的大部分事情都一样……</p>
<p class="mc-orig-center mc-orig-larger">……但我们也必须注意<b>不等式的方向</b>。</p>
<p class="mc-orig-center mc-orig-larger"><img src="/numbers/images/greater-than-symbol.svg" alt="指向右边的大于号" height="104" width="236"><br>方向：箭头「指」向哪一边<br></p>
<div class="mc-orig-center80">
<p>有些操作会<b>改变方向</b>！</p>
<p class="mc-orig-center"><span class="mc-orig-large">&lt;</span> 变成 <span class="mc-orig-large">&gt;</span></p>
<p class="mc-orig-center"><span class="mc-orig-large">&gt;</span> 变成 <span class="mc-orig-large">&lt;</span></p>
<p class="mc-orig-center"><span class="mc-orig-large">≤</span> 变成 <span class="mc-orig-large">≥</span></p>
<p class="mc-orig-center"><span class="mc-orig-large">≥</span> 变成 <span class="mc-orig-large">≤</span></p>
</div>

<h2>可以放心做的操作</h2>

<p>这些操作<b>不会影响</b>不等号的方向：</p>
<ul class="mc-orig-list">
<li>两边同时加上（或减去）一个数</li>
<li>两边同时乘以（或除以）一个<b>正数</b></li>
<li>化简其中的一边</li>
</ul>

<div class="mc-orig-example">
<h3>例子：3x &lt; 7+3</h3>

<p>我们可以先化简 7+3，而不影响不等式：</p>
<p class="mc-orig-center mc-orig-larger">3x &lt; 10</p>
</div>

<p><span class="mc-orig-large">但是</span>，这些操作<b>会改变</b>不等式的方向（比如「&lt;」变成「&gt;」）：</p>
<ul class="mc-orig-list">
<li>两边同时乘以（或除以）一个<b>负数</b></li>
<li>交换左边和右边</li>
</ul>

<div class="mc-orig-example">
<h3>例子：2y+7 &lt; 12</h3>

<p>当我们交换左边和右边时，也必须<b>改变不等式的方向</b>：</p>
<p class="mc-orig-center mc-orig-larger">12 <b>&gt;</b> 2y+7</p>
</div>
