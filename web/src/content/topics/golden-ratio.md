---
id: golden-ratio
title: 黄金比例
faithful: true
seo_title: "黄金比例是什么？φ = 1.618… 的定义、公式、五角星与斐波那契数列图文讲解"
section: numbers
chapter: number-systems
category: 数
level: 拓展
summary: "黄金比例（符号是希腊字母 φ）是一个特殊的数，大约等于 1.618。"
interaction: counting-line
interaction_note: "拖动滑块，调整线段的长短，让「全长 ÷ 长段」等于「长段 ÷ 短段」。"
examples:
  - question: "3 ÷ 2 等于多少？"
    answer: "1.5"
    note: "3/2 = 1.5，斐波那契数对越大，比值越接近黄金比例。"
  - question: "φ² 等于什么？"
    answer: "φ + 1（约 2.618）"
    note: "φ² = φ + 1，也就是 φ² − φ − 1 = 0。"
  - question: "0.5 + 2.236068/2 约等于多少？"
    answer: "1.618034"
    note: "φ = 1/2 + √5/2，√5 大约是 2.236068。"
  - question: "8 乘以 φ 约等于多少？"
    answer: "12.94427..."
    note: "8 × 1.618034... = 12.94427...，四舍五入是 13。"
exercises:
  - kind: concept
    question: "黄金比例满足下面哪个等式？"
    options:
      - "φ = 1 + 1/φ"
      - "φ = 1 − 1/φ"
      - "φ = 2 + φ"
    answer: 0
    hint: "把 φ = 1 + 1/φ 两边同乘以 φ 看看。"
    note: "φ² = φ + 1，两边除以 φ 就得到 φ = 1 + 1/φ。"
  - kind: calc
    question: "0.5 + 2.236068/2 约等于多少？"
    options:
      - "1.618034"
      - "1.518034"
      - "2.236068"
      - "1.118034"
    answer: 0
    hint: "先算 2.236068/2 = 1.118034，再加上 0.5。"
    note: "φ = 1/2 + √5/2 ≈ 0.5 + 1.118034 = 1.618034。"
  - kind: transfer
    question: "相邻的斐波那契数 233 与 377 的比值是多少？"
    options:
      - "1.618025751..."
      - "1.618055556..."
      - "1.5"
      - "1.666666666..."
    answer: 0
    hint: "用 377 除以 233。"
    note: "377/233 ≈ 1.618025751...，非常接近 φ。"
checks:
  - label: φ 的平方等于 φ 加 1
    value: "((1+sqrt(5))/2)**2"
    expect: "((1+sqrt(5))/2) + 1"
  - label: φ 等于 1 加 1/φ
    value: "1 + 1/((1+sqrt(5))/2)"
    expect: "(1+sqrt(5))/2"
  - label: 2 倍的 φ 减 1 等于 5 的平方根
    value: "2*((1+sqrt(5))/2) - 1"
    expect: "sqrt(5)"
  - label: φ 的立方等于 2 加 5 的平方根
    value: "((1+sqrt(5))/2)**3"
    expect: "2 + sqrt(5)"
  - label: 黄金比例等于 2 乘 sin(54°)
    value: "2*sin(54*pi/180)"
    expect: "(1+sqrt(5))/2"
  - label: 8 乘 φ
    value: "8*((1+sqrt(5))/2)"
    expect: "4 + 4*sqrt(5)"
  - label: 192 与 16 的比值 B/A
    value: "16/192"
    expect: "1/12"
  - label: 208 与 16 的比值 B/A
    value: "208/16"
    expect: "13"
updated: "2026-12-17"
---

<div class="mc-orig-float-lt"><span style="color:goldenrod;font:120px Arial;">φ</span></div>
<p>黄金比例<i>（符号是左图所示的希腊字母「phi」）</i><br>
是一个特殊的数，大约等于 1.618</p>
<p>它出现在几何、艺术、建筑和其他领域里很多次。</p>

<h2>它背后的想法</h2>

<table style="border: 0; margin:auto;">
<tr>
<td>
<p>当我们把一条线分成两段，使得：</p>
<div style="text-align:center; padding: 3px; background-color:hsl(214,100%,93%);">全长除以长的一段</div>
<div style="text-align:center;"><b><i>也等于</i></b></div>
<div style="text-align:center; padding: 3px; background-color:hsl(214,100%,93%);">长的一段除以短的一段</div></td>
</tr>
</table><br>
<p class="mc-orig-center"><img src="/images/numbers/golden-ratio.svg" alt="黄金比例 (a+b)/a = a/b = 1.618..." height="261" width="375"></p>
<p>自己试试看（使用滑块）：</p>

<div class="mc-mif-widget" data-mif-widget="golden-ratio"></div>

<h2>美</h2>

<p class="mc-orig-float-lt"><img src="/images/numbers/golden-rectangle.svg" alt="黄金矩形" height="155" width="188"></p>
<p>这个矩形是照着黄金比例做的，看起来像不像一个典型的画框？</p>
<p>一些艺术家和建筑师相信，黄金比例造就了最悦目、最美的形状。</p>
<div style="clear:both"></div>
<div class="mc-orig-center80">
<p class="mc-orig-center"><b>你</b>觉得它是「最悦目的矩形」吗？</p>
<p class="mc-orig-center">也许你觉得是，也许不觉得，那都由你！</p>
</div>
<p class="mc-orig-float-rt"><img src="/images/numbers/parthenon-golden-ratio.jpg" alt="帕特农神庙与黄金比例" height="201" width="325"></p>
<div class="mc-orig-gap"></div>
<p>许多建筑和艺术品里都有黄金比例，比如希腊的帕特农神庙，但人们并不真正知道它当初是不是就那样设计的。</p>

<h2>实际的数值</h2>

<p>黄金比例等于：</p>
<p class="mc-orig-center" style="color:goldenrod;font-size:140%;"><b>1.61803398874989484820...</b>（以及更多位。）</p>
<p>这些数字一直写下去，没有规律。事实上，黄金比例已知是一个<a href="https://www.mathsisfun.com/irrational-numbers.html" target="_blank" rel="noopener">无理数</a>，后面我会告诉你更多。</p>

<h2>公式</h2>

<p>我们在上面看到，黄金比例有这个性质：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"><em>a</em><strong>b</strong></span> <em>=</em> <span class="mc-orig-intbl"><em>a + b</em><strong>a</strong></span></p>
<p>我们可以把右边的分数拆开，再做这样的替换：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"><em>a</em><strong>b</strong></span> <em>=</em> <span class="mc-orig-intbl"><em>a</em><strong>a</strong></span> + <span class="mc-orig-intbl"><em>b</em><strong>a</strong></span><br>
&darr; &nbsp;&nbsp; &nbsp; &darr; &nbsp;&nbsp; &nbsp; &darr;<br>
φ <em>=</em> &nbsp;1 + <span class="mc-orig-intbl"><em>1</em><strong>φ</strong></span></p>
<p>所以黄金比例可以用它自己来定义！</p>
<p>让我们只用几位数字来检验一下：</p>
<div class="mc-orig-two"> <span class="mc-orig-lt"><span style="color:goldenrod;font-size:140%;">φ</span></span><span class="mc-orig-rt">= 1 + <span class="mc-orig-intbl"><em>1</em><strong>1.618</strong></span></span><span class="mc-orig-lt"></span><span class="mc-orig-rt">= 1 + 0.61805...</span><span class="mc-orig-lt"></span><span class="mc-orig-rt">= 1.61805...</span></div>
<p>用更多位数，我们就会更精确。</p>

<h2>幂（指数）</h2>

<p>让我们试试乘以 <span style="color:goldenrod;font-size:140%;">φ</span>：</p>
<p class="mc-orig-center mc-orig-larger">φ <em>=</em> 1 + <span class="mc-orig-intbl"><em>1</em><strong>φ</strong></span><br>
&darr; &nbsp; &nbsp; &darr; &nbsp; &nbsp; &darr;<br>
φ<sup>2</sup> <em>=</em> φ + 1</p>
<p>结果非常简单漂亮。再乘一次！</p>
<p class="mc-orig-center mc-orig-larger">φ<sup>2</sup> <em>=</em> φ + 1<br>
&darr; &nbsp; &nbsp; &darr; &nbsp; &nbsp; &darr;<br>
φ<sup>3</sup> <em>=</em> φ<sup>2</sup> + φ</p>
<p>这个规律一直继续下去！这里是一个简短的列表：</p>
<div class="mc-orig-simple-table">
<table class="mc-orig-center">
<tr>
<td>φ</td>
<td>=</td>
<td>1</td>
<td>+</td>
<td>φ<sup>-1</sup></td>
<td style="width:20px;"></td>
<td>1.618...</td>
</tr>
<tr>
<td>φ<sup>2</sup></td>
<td>=</td>
<td>φ</td>
<td>+</td>
<td>1</td>
<td style="width:20px;"></td>
<td>2.618...</td>
</tr>
<tr>
<td>φ<sup>3</sup></td>
<td>=</td>
<td>φ<sup>2</sup></td>
<td>+</td>
<td>φ</td>
<td style="width:20px;"></td>
<td>4.236...</td>
</tr>
<tr>
<td>φ<sup>4</sup></td>
<td>=</td>
<td>φ<sup>3</sup></td>
<td>+</td>
<td>φ<sup>2</sup></td>
<td style="width:20px;"></td>
<td>6.854...</td>
</tr>
</table></div>
<p>注意每一项都是它前面两项之和！这和斐波那契数列背后的想法是一样的（见下文）。</p>

<h2>计算它</h2>

<p>你可以用这个公式自己试着算出 <span style="color:goldenrod;font-size:140%;">φ</span>。</p>
<p>先<b>猜</b>一个值，然后一遍又一遍地做这个计算：</p>
<ul>
<li>A）用 1 除以你的值（=1/值）</li>
<li>B）加 1</li>
<li>C）现在用<i>那个</i>值，再从 A 重新开始</li>
</ul>
<p>用计算器的话，就一直按「1/x」、「+」、「1」、「=」，一圈一圈地按下去。</p>
<p>我从 2 开始，得到了这个：</p>
<div class="mc-orig-center80">
<div style="display:grid;grid-template-columns:repeat(3,auto);justify-content:center;gap:4px 22px;margin:10px 0;">
<div style="text-align:center;font-size:1.2em;">值</div>
<div style="text-align:center;font-size:1.2em;">1/值</div>
<div style="text-align:center;font-size:1.2em;">1/值 + 1</div>
<div style="text-align:center;">2</div>
<div style="text-align:center;">1/2 <em>=</em> 0.5</div>
<div style="text-align:center;">0.5 + 1 <em>=</em> <b>1.5</b></div>
<div style="text-align:center;">1.5</div>
<div style="text-align:center;">1/1.5 <em>=</em> 0.666...</div>
<div style="text-align:center;">0.666... + 1 <em>=</em> <b>1.666...</b></div>
<div style="text-align:center;">1.666...</div>
<div style="text-align:center;">1/1.666... <em>=</em> 0.6</div>
<div style="text-align:center;">0.6 + 1 <em>=</em> <b>1.6</b></div>
<div style="text-align:center;">1.6</div>
<div style="text-align:center;">1/1.6 <em>=</em> 0.625</div>
<div style="text-align:center;">0.625 + 1 <em>=</em> <b>1.625</b></div>
<div style="text-align:center;">1.625</div>
<div style="text-align:center;">1/1.625 <em>=</em> 0.6153...</div>
<div style="text-align:center;">0.6154... + 1 <em>=</em> <b>1.6153...</b></div>
<div style="text-align:center;">1.6153...</div>
<div style="text-align:center;">以此类推</div>
<div style="text-align:center;"></div>
</div>
</div>
<p>我们越往下算，它就越接近 <span style="color:goldenrod;font-size:140%;">φ</span>。</p>
<p>不过还有更好的方法，能很快把它算到小数点后几千位。</p>
<p class="mc-orig-float-rt"><img src="/images/numbers/golden-ratio-construct-1.svg" alt="黄金比例作图：第 1 步" height="221" width="188"></p>

<h2>把它画出来</h2>

<p>下面是用黄金比例画一个矩形的一种方法：</p>
<ul>
<li>画一个边长为「1」的正方形</li>
<li>在一条边的中点处点一个点</li>
<li>从这个点画一条线到相对的一个角</li>
</ul>
<div style="clear:both"></div>
<p class="mc-orig-float-rt"><img src="/images/numbers/golden-ratio-construct.svg" alt="黄金比例作图" height="215" width="261"></p>
<ul>
<li>现在把那条线转到沿着正方形的边</li>
<li>然后你就可以把正方形延长成一个符合黄金比例的矩形！</li>
</ul>
<div style="clear:both"></div>
<p>（<b><span class="mc-orig-intbl"><em>√5</em><strong>2</strong></span></b> 是从哪儿来的？见脚注*）</p>

<h2>快速计算方法</h2>

<p>上面的那个矩形给了我们一个黄金比例的简单公式。</p>
<p>当短边是 <b>1</b> 时，长边是 <b><span class="mc-orig-intbl"><em>1</em><strong>2</strong></span>+<span class="mc-orig-intbl"><em>√5</em><strong>2</strong></span></b>，所以：</p>
<div class="mc-orig-def">
<p class="mc-orig-center mc-orig-large">φ <em>=</em> <span class="mc-orig-intbl"><em>1</em><strong>2</strong></span> + <span class="mc-orig-intbl"><em>√5</em><strong>2</strong></span></p>
</div>
<p>5 的平方根大约是 2.236068，所以黄金比例大约是 0.5 + 2.236068/2 <em>=</em> 1.618034。需要的时候，这是个很容易的计算方法。</p>
<div class="mc-orig-fun">
<p><b>有趣的事实</b>：黄金比例也等于 <b>2 × sin(54°)</b>，拿出计算器验证一下吧！</p>
</div>

<h2>斐波那契数列</h2>

<p>黄金比例和<a href="https://www.mathsisfun.com/numbers/fibonacci-sequence.html" target="_blank" rel="noopener">斐波那契数列</a>之间有一种特殊的关系：</p>
<p class="mc-orig-center"><span class="mc-orig-large">0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ...</span></p>
<p class="mc-orig-center">（下一个数由它前面两个数相加得到。）</p>
<p>这里有一个惊喜：当我们取任意两个相邻的<i>（一个接一个）</i>斐波那契数，<b>它们的比值非常接近黄金比例</b>。</p>
<p>事实上，斐波那契数对越大，近似值就越接近。</p>
<p>我们来试几个：</p>
<table style="border: 0; margin:auto;">
<tr>
<th scope="col">
<div style="text-align: right;">A</div></th>
<th scope="col">
<div style="text-align: right;">B</div></th>
<th scope="col">&nbsp;</th>
<th scope="col">B/A</th>
</tr>
<tr>
<td style="width:50px;">
<div style="text-align: right;">2</div></td>
<td style="width:50px;">
<div style="text-align: right;">3</div></td>
<td style="width:20px;">&nbsp;</td>
<td style="width:100px;">1.5</td>
</tr>
<tr>
<td style="width:50px;">
<div style="text-align: right;">3</div></td>
<td style="width:50px;">
<div style="text-align: right;">5</div></td>
<td style="width:20px;">&nbsp;</td>
<td style="width:100px;">1.666666666...</td>
</tr>
<tr>
<td style="width:50px;">
<div style="text-align: right;">5</div></td>
<td style="width:50px;">
<div style="text-align: right;">8</div></td>
<td style="width:20px;">&nbsp;</td>
<td style="width:100px;">1.6</td>
</tr>
<tr>
<td style="width:50px;">
<div style="text-align: right;">8</div></td>
<td style="width:50px;">
<div style="text-align: right;">13</div></td>
<td style="width:20px;">&nbsp;</td>
<td style="width:100px;">1.625</td>
</tr>
<tr>
<td>
<div style="text-align: right;">&vellip;</div></td>
<td>
<div style="text-align: right;">&vellip;</div></td>
<td>&nbsp;</td>
<td>&vellip;</td>
</tr>
<tr>
<td style="width:50px;">
<div style="text-align: right;">144</div></td>
<td style="width:50px;">
<div style="text-align: right;">233</div></td>
<td style="width:20px;">&nbsp;</td>
<td style="width:100px;">1.618055556...</td>
</tr>
<tr>
<td style="width:50px;">
<div style="text-align: right;">233</div></td>
<td style="width:50px;">
<div style="text-align: right;">377</div></td>
<td style="width:20px;">&nbsp;</td>
<td style="width:100px;">1.618025751...</td>
</tr>
<tr>
<td>
<div style="text-align: right;">&vellip;</div></td>
<td>
<div style="text-align: right;">&vellip;</div></td>
<td>&nbsp;</td>
<td>&vellip;</td>
</tr>
</table>
<p>我们不必从 <b>2 和 3</b> 开始，这里我随便选了 <b>192 和 16</b>（得到了数列 <i>192, 16,208,224,432,656, 1088, 1744, 2832, 4576, 7408, 11984, 19392, 31376, ...</i>）：</p>
<table style="border: 0; margin:auto;">
<tr>
<th scope="col">
<div style="text-align: right;">A</div></th>
<th scope="col">
<div style="text-align: right;">B</div></th>
<th scope="col">&nbsp;</th>
<th scope="col">
<div>B / A</div></th>
</tr>
<tr>
<td style="width:50px;">
<div style="text-align: right;"><b>192</b></div></td>
<td style="width:50px;">
<div style="text-align: right;"><b>16</b></div></td>
<td style="width:20px;">&nbsp;</td>
<td style="width:100px;">0.08333333...</td>
</tr>
<tr>
<td style="width:50px;">
<div style="text-align: right;">16</div></td>
<td style="width:50px;">
<div style="text-align: right;">208</div></td>
<td style="width:20px;">&nbsp;</td>
<td style="width:100px;">13</td>
</tr>
<tr>
<td style="width:50px;">
<div style="text-align: right;">208</div></td>
<td style="width:50px;">
<div style="text-align: right;">224</div></td>
<td style="width:20px;">&nbsp;</td>
<td style="width:100px;">1.07692308...</td>
</tr>
<tr>
<td style="width:50px;">
<div style="text-align: right;">224</div></td>
<td style="width:50px;">
<div style="text-align: right;">432</div></td>
<td style="width:20px;">&nbsp;</td>
<td style="width:100px;">1.92857143...</td>
</tr>
<tr>
<td>
<div style="text-align: right;">&vellip;</div></td>
<td>
<div style="text-align: right;">&vellip;</div></td>
<td>&nbsp;</td>
<td>&vellip;</td>
</tr>
<tr>
<td style="width:50px;">
<div style="text-align: right;">7408</div></td>
<td style="width:50px;">
<div style="text-align: right;">11984</div></td>
<td style="width:20px;">&nbsp;</td>
<td style="width:100px;">1.61771058...</td>
</tr>
<tr>
<td style="width:50px;">
<div style="text-align: right;">11984</div></td>
<td style="width:50px;">
<div style="text-align: right;">19392</div></td>
<td style="width:20px;">&nbsp;</td>
<td style="width:100px;">1.61815754...</td>
</tr>
<tr>
<td>
<div style="text-align: right;">&vellip;</div></td>
<td>
<div style="text-align: right;">&vellip;</div></td>
<td>&nbsp;</td>
<td>&vellip;</td>
</tr>
</table>

<h2>最无理的数</h2>

<p>我认为黄金比例是<b>最</b><a href="https://www.mathsisfun.com/irrational-numbers.html" target="_blank" rel="noopener">无理</a>的数。原因如下……</p>
<table style="border: 0; margin:auto;">
<tr>
<td>我们之前看到，黄金比例可以用它自己来定义，<br>
像这样：</td>
</tr>
<tr>
<td class="mc-orig-center mc-orig-larger">φ <em>=</em> 1 + <span class="mc-orig-intbl"><em>1</em><strong>φ</strong></span></td>
</tr>
<tr>
<td><i>（用数字来说：1.61803... <em>=</em> 1 + 1/1.61803...）</i></td>
</tr>
<tr>
<td>&nbsp;</td>
</tr>
<tr>
<td>它可以展开成这个无限延伸的分数<br>
（叫做<i>「连分数」</i>）：</td>
</tr>
<tr>
<td class="mc-orig-center mc-orig-larger"><img src="/images/numbers/phi-continued-fraction.svg" alt="phi 的连分数：phi = 1+1/(1+1/(1+1/(1+1/..." height="76" width="199"></td>
</tr>
</table><br>
<p class="mc-orig-center mc-orig-large">所以，它巧妙地夹在简单分数之间。</p>
<p>注：很多其他的无理数也接近有理数，比如 <a href="https://www.mathsisfun.com/numbers/pi.html" target="_blank" rel="noopener">圆周率</a> <em>=</em> 3.14159265... 就相当接近 22/7 <em>=</em> 3.1428571...</p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-float-lt"><img src="/images/geometry/pentagram-lengths.svg" alt="五角星的线段长度" height="275" width="220"></p>

<h2>五角星</h2>

<p>不，这不是巫术！五角星更以神秘或神圣的符号而闻名。而且它里面含有黄金比例：</p>
<ul>
<li>a/b <em>=</em> 1.618...</li>
<li>b/c <em>=</em> 1.618...</li>
<li>c/d <em>=</em> 1.618...</li>
</ul>
<p>阅读更多：<a href="https://www.mathsisfun.com/geometry/pentagram.html" target="_blank" rel="noopener">五角星</a>。</p>

<h2>其他名称</h2>

<p>黄金比例有时也被称为<b>黄金分割</b>、<b>黄金中项</b>、<b>黄金数</b>、<b>神圣比例</b>、<b>神圣分割</b>和<b>黄金比</b>。</p>

<h2>给好学者的脚注</h2>

<div class="mc-orig-def">
<h3>* √5/2 是从哪儿来的？</h3>
<p class="mc-orig-float-rt"><img src="/images/numbers/golden-ratio-r5-2.svg" alt="黄金比例：2 分之根号 5" height="221" width="188"></p>
<p>借助<a href="https://www.mathsisfun.com/pythagoras.html" target="_blank" rel="noopener">勾股定理</a>：</p>
<p class="mc-orig-so">c<sup>2</sup> <em>=</em> a<sup>2</sup> + b<sup>2</sup></p>
<p class="mc-orig-so">c<sup>2</sup> <em>=</em> (<span class="mc-orig-intbl"><em>1</em><strong>2</strong></span>)<sup>2</sup> + 1<sup>2</sup></p>
<p class="mc-orig-so">c<sup>2</sup> <em>=</em> <span class="mc-orig-intbl"><em>1</em><strong>4</strong></span> + 1</p>
<p class="mc-orig-so">c<sup>2</sup> <em>=</em> <span class="mc-orig-intbl"><em>5</em><strong>4</strong></span></p>
<p class="mc-orig-so">c <em>=</em> √(<span class="mc-orig-intbl"><em>5</em><strong>4</strong></span>)</p>
<p class="mc-orig-so">c <em>=</em> <span class="mc-orig-intbl"><em>√5</em><strong>2</strong></span></p>
</div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-def">
<h3>用求根公式来解</h3>
<p>我们可以用这种方法求出 <span style="color:goldenrod;font-size:140%;">φ</span> 的值：</p>
<div class="mc-orig-two"> <span class="mc-orig-lt">从：</span><span class="mc-orig-rt">φ <em>=</em> 1 + <span class="mc-orig-intbl"><em>1</em><strong>φ</strong></span></span><span class="mc-orig-lt">两边同乘以 φ：</span><span class="mc-orig-rt">φ<sup>2</sup> <em>=</em> φ + 1</span><span class="mc-orig-lt">整理成：</span><span class="mc-orig-rt">φ<sup>2</sup> − φ − 1 <em>=</em> 0</span></div>
<p>这是一个<a href="https://www.mathsisfun.com/algebra/quadratic-equation.html" target="_blank" rel="noopener">一元二次方程</a>，我们可以用求根公式：</p>
<p class="mc-orig-center mc-orig-larger">φ <em>=</em> <span class="mc-orig-intbl"> <em>−b ± √(b<sup>2 </sup>− 4ac)</em> <strong>2a</strong></span></p>
<p>代入 <b>a=1</b>、<b>b=−1</b> 和 <b>c=−1</b>，得到：</p>
<p class="mc-orig-center mc-orig-larger">φ <em>=</em> <span class="mc-orig-intbl"> <em>1 ± √(1+ 4)</em> <strong>2</strong></span></p>
<p>正根化简后就是：</p>
<p class="mc-orig-center mc-orig-larger">φ <em>=</em> <span class="mc-orig-intbl"><em>1</em><strong>2</strong></span> + <span class="mc-orig-intbl"><em>√5</em><strong>2</strong></span></p>
<p>哒哒！</p>
</div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-def">
<h3>开普勒三角形</h3>
<div class="mc-orig-two"> <span class="mc-orig-lt">我们在上面看到：</span><span class="mc-orig-rt">φ<sup>2</sup> <em>=</em> φ + 1</span><span class="mc-orig-lt">而勾股定理说，直角三角形满足：</span><span class="mc-orig-rt">c<sup>2</sup> <em>=</em> a<sup>2</sup> + b<sup>2</sup></span></div>
<p>这启发了一位叫约翰内斯·开普勒的人创造了这个三角形：</p>
<p class="mc-orig-center"><img src="/images/numbers/kepler-triangle.svg" alt="开普勒三角形" height="354" width="327"></p>
<p>它真的很酷，因为：</p>
<ul>
<li>它把勾股定理和 <span style="color:goldenrod;font-size:140%;">φ</span> 放在了一起</li>
<li>三条边的比是 <b style="color:goldenrod;font-size:140%;">1 : √φ : φ</b>，构成一个<a href="https://www.mathsisfun.com/algebra/sequences-sums-geometric.html" target="_blank" rel="noopener">等比数列</a></li>
</ul>
</div>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=2014&amp;site=1&amp;qs=2014_2015_15017_8339_8340_8341_8342_15014_15015_8342" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2015&amp;site=1&amp;qs=2014_2015_15017_8339_8340_8341_8342_15014_15015_8342" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=15017&amp;site=1&amp;qs=2014_2015_15017_8339_8340_8341_8342_15014_15015_8342" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8339&amp;site=1&amp;qs=2014_2015_15017_8339_8340_8341_8342_15014_15015_8342" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8340&amp;site=1&amp;qs=2014_2015_15017_8339_8340_8341_8342_15014_15015_8342" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8341&amp;site=1&amp;qs=2014_2015_15017_8339_8340_8341_8342_15014_15015_8342" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8342&amp;site=1&amp;qs=2014_2015_15017_8339_8340_8341_8342_15014_15015_8342" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=15014&amp;site=1&amp;qs=2014_2015_15017_8339_8340_8341_8342_15014_15015_8342" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=15015&amp;site=1&amp;qs=2014_2015_15017_8339_8340_8341_8342_15014_15015_8342" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8342&amp;site=1&amp;qs=2014_2015_15017_8339_8340_8341_8342_15014_15015_8342" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/numbers/nature-golden-ratio-fibonacci.html" target="_blank" rel="noopener">自然与黄金比例</a></li>
<li><a href="https://www.mathsisfun.com/numbers/fibonacci-sequence.html" target="_blank" rel="noopener">斐波那契数列</a></li>
<li><a href="https://www.mathsisfun.com/geometry/pentagram.html" target="_blank" rel="noopener">五角星</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 4 项先打开数学乐原文；其中「斐波那契数列」本站已有对应主题页，可从课程目录进入。</p>
</div>
