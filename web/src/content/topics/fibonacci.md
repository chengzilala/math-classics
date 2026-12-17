---
id: fibonacci
title: 斐波那契数列
faithful: true
seo_title: "斐波那契数列是什么？0, 1, 1, 2, 3, 5… 的规律、黄金比例与历史图文讲解"
section: numbers
chapter: number-systems
category: 数
level: 拓展
summary: "斐波那契数列是这串数：0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ...，后一个数由前面两个数相加得到。"
interaction: counting-line
interaction_note: "输入两个起始数，看每次相加得到的比值怎样一步步接近黄金比例。"
examples:
  - question: "上面数列里 21 和 34 之后的下一个数是多少？"
    answer: "55"
    note: "21 + 34 = 55。"
  - question: "第 9 项 x9 等于多少？"
    answer: "34"
    note: "x9 = x8 + x7 = 21 + 13 = 34。"
  - question: "用黄金比例算 x6，计算器（只输入 6 位小数）得到多少？"
    answer: "8.00000033"
    note: "更精确的计算会更接近 8。"
  - question: "8 后面的下一项大约是 8φ，四舍五入是多少？"
    answer: "13"
    note: "8 × 1.618034... = 12.94427...，四舍五入得 13。"
exercises:
  - kind: concept
    question: "斐波那契数列里，后一个数是怎么得到的？"
    options:
      - 前面两个数相加
      - 前一个数加 2
      - 前一个数乘以 2
    answer: 0
    hint: "看看 1+1=2，1+2=3，2+3=5。"
    note: "斐波那契数列的规则是 xn = xn−1 + xn−2。"
  - kind: calc
    question: "数列 0, 1, 1, 2, 3, 5, 8, 13, 21, 34 的下一个数是多少？"
    options:
      - "55"
      - "47"
      - "68"
      - "89"
    answer: 0
    hint: "把最后两个数相加。"
    note: "21 + 34 = 55。"
  - kind: transfer
    question: "8 后面的一项约等于 8 × φ，四舍五入后是多少？"
    options:
      - "13"
      - "12"
      - "14"
      - "21"
    answer: 0
    hint: "8 × 1.618034... = 12.94427...。"
    note: "12.94427... 四舍五入是 13。"
checks:
  - label: 21 + 34 得到下一项
    value: "21 + 34"
    expect: "55"
  - label: 第 9 项 x8 + x7
    value: "21 + 13"
    expect: "34"
  - label: 用比内公式算第 12 项
    value: "(((1+sqrt(5))/2)**12 - (1-(1+sqrt(5))/2)**12)/sqrt(5)"
    expect: "144"
  - label: 用比内公式算第 15 项
    value: "(((1+sqrt(5))/2)**15 - (1-(1+sqrt(5))/2)**15)/sqrt(5)"
    expect: "610"
  - label: 8 乘 φ
    value: "8*((1+sqrt(5))/2)"
    expect: "4 + 4*sqrt(5)"
  - label: 233 与 144 的比值
    value: "233/144"
    expect: "233/144"
  - label: 1/89 的值
    value: "1/89"
    expect: "1/89"
updated: "2026-12-17"
---

<p>斐波那契数列是这串数：</p>
<p class="mc-orig-center"><span class="mc-orig-large">0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ...</span></p>
<p>下一个数由前面两个数相加得到：</p>
<ul>
<li>2 是它前面两个数相加得到的（1+1），</li>
<li>3 是它前面两个数相加得到的（1+2），</li>
<li>5 是（2+3），</li>
<li>以此类推！</li>
</ul>
<div class="mc-orig-example">例子：上面数列里的下一个数是 21+34 <em>=</em> <b>55</b>
</div>
<p>就是这么简单！</p>
<p>这里有一个更长的列表：</p>
<p class="mc-orig-center">0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584, 4181, 6765, 10946, 17711, 28657, 46368, 75025, 121393, 196418, 317811, 514229, ...</p>
<p class="mc-orig-center"><i>你能算出接下来的几个数吗？</i></p>

<h2>组成一个螺旋</h2>

<p>我们可以用斐波那契数做边长来画正方形，把它们一个挨一个摆好，就能得到一个漂亮的螺旋：</p>
<p class="mc-orig-center"><img src="/images/numbers/fibonacci-spiral.svg" alt="斐波那契螺旋" style="max-width:100%" height="281" width="453"><br>
<b>斐波那契螺旋</b><br>
看到这些正方形拼得多整齐了吗？<br>
比如 5 和 8 合成 13，8 和 13 合成 21，以此类推。</p>
<p class="mc-orig-center"><img src="/images/numbers/sunflower.jpg" alt="向日葵" height="283" width="400"><br>
这种螺旋在大自然里也能找到！<br>
参见：<a href="https://www.mathsisfun.com/numbers/nature-golden-ratio-fibonacci.html" target="_blank" rel="noopener">自然、黄金比例与斐波那契</a></p>

<h2>规则</h2>

<p>斐波那契数列可以写成一个「规则」（参见<a href="https://www.mathsisfun.com/algebra/sequences-series.html" target="_blank" rel="noopener">数列与级数</a>）。</p>
<p>首先，各项从 0 开始编号，像这样：</p>
<div style="display:flex;flex-wrap:wrap;justify-content:flex-start;gap:1px;padding:10px 0;">
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">n <em>=</em> </span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">x<sub>n</sub> <em>=</em></span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">0</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">0</span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">1</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">1</span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">2</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">1</span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">3</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">2</span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">4</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">3</span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">5</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">5</span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">6</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">8</span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">7</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">13</span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">8</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">21</span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">9</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">34</span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">10</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">55</span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">11</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">89</span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">12</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">144</span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">13</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">233</span></div>
<div style="display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">14</span><span style="font-weight:bold;color:hsl(214,65%,46%);font-size:1.1em;">377</span></div>
<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border:1px solid #ccc;padding:8px 5px;min-width:40px;box-sizing:border-box;line-height:1.3;"><span style="font-style:italic;white-space:nowrap;">...</span></div>
</div>
<p>所以第 6 项叫作 <span class="mc-orig-larger">x<sub>6</sub></span>（它等于 8）。</p>
<div class="mc-orig-simple-table">
<table style="border: 0; margin:auto;">
<tr>
<td>
<p>例子：<b>第 8</b> 项是<br>
<b>第 7</b> 项加上<b>第 6</b> 项：</p>
<p class="mc-orig-center"><br>
<span class="mc-orig-larger">x<sub>8</sub> <em>=</em> x<sub>7</sub> + x<sub>6</sub></span></p></td>
<td><img src="/images/numbers/fibonacci-rule.gif" alt="斐波那契" height="136" width="269"></td>
</tr>
</table>
</div>
<p>所以我们可以写出<b>规则</b>：</p>
<p class="mc-orig-center mc-orig-larger"><b> x<sub>n</sub> <em>=</em> x<sub>n−1</sub> + x<sub>n−2</sub></b></p>
<p>其中：</p>
<ul>
<li><b>x<sub>n</sub></b> 是第「n」项</li>
<li><b>x<sub>n−1</sub></b> 是前一项（n−1）</li>
<li><b>x<sub>n−2</sub></b> 是再前一项（n−2）</li>
</ul>
<div class="mc-orig-example">
<h3>例子：第 9 项是这样算出来的：</h3>
<div class="mc-orig-two">
<div class="mc-orig-lt"><span class="mc-orig-larger">x<sub>9</sub></span></div>
<div class="mc-orig-rt"><span class="mc-orig-larger">= x<sub>9−1</sub> + x<sub>9−2</sub></span></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt"><span class="mc-orig-larger">= x<sub>8</sub> + x<sub>7</sub></span></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt"><span class="mc-orig-larger">= 21 + 13 </span></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt"><span class="mc-orig-larger">= 34</span></div>
</div>
</div>
<div class="mc-orig-words">
<p>像这样的规则叫作<b>递推</b>公式。</p>
<p>要使用递推公式，我们也需要知道开头几项。对斐波那契数列来说，我们从 x<sub>0</sub> <em>=</em> 0 和 x<sub>1</sub> <em>=</em> 1 开始。</p>
</div>

<h2>黄金比例</h2>

<p class="mc-orig-float-lt"><img src="/images/numbers/golden-rectangle.svg" alt="黄金矩形" height="155" width="188"></p>
<p>这里还有一个惊喜。</p>
<p>当我们取任意两个相邻的<i>（一个一个挨着的）</i>斐波那契数，它们的比值非常接近<a href="https://www.mathsisfun.com/numbers/golden-ratio.html" target="_blank" rel="noopener">黄金比例</a>「<b>φ</b>」，它大约等于 <b>1.618034...</b></p>
<p>黄金比例在艺术、建筑和大自然里都能找到。</p>
<p>事实上，斐波那契数对越大，近似值就越接近。我们来试几个：</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<th scope="col">
<div style="text-align: right;">a</div></th>
<th scope="col">
<div style="text-align: right;">b</div></th>
<th scope="col">&nbsp;</th>
<th scope="col">
<div>b / a</div></th>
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
<div style="text-align: right;">...</div></td>
<td>
<div style="text-align: right;">...</div></td>
<td>&nbsp;</td>
<td>...</td>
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
<div style="text-align: right;">...</div></td>
<td>
<div style="text-align: right;">...</div></td>
<td>&nbsp;</td>
<td>...</td>
</tr>
</table>
<p>你自己试试一些起始值：</p>

<div class="mc-mif-widget" data-mif-widget="fibonacci-blocks"></div>

<p>要得到好的数值可能需要多试一会儿，但这说明并不是只有斐波那契数列才能做到这一点！</p>

<h2>用黄金比例计算斐波那契数</h2>

<p>更令人惊讶的是，我们可以用黄金比例来<b>计算任意一个斐波那契数</b>：</p>
<p class="mc-orig-center mc-orig-larger">x<sub>n</sub> <em>=</em> <span class="mc-orig-f"><u>φ<sup>n</sup> − (1−φ)<sup>n</sup></u><em>√5</em></span></p>
<p>算出来的答案<b>正好是整数</b>，与前面两项相加的结果完全相等。</p>
<div class="mc-orig-example">
<h3>例子：x<sub>6</sub></h3>
<p class="mc-orig-center mc-orig-large">x<sub>6</sub> <em>=</em> <span class="mc-orig-f"><u>(1.618034...)<sup>6</sup> − (1−1.618034...)<sup>6</sup></u><em>√5</em></span></p>
<p>我用计算器算这个（只把黄金比例输入到 6 位小数）时，得到的答案是 <b>8.00000033</b>，更精确的计算会更接近 8。</p>
<p>试试 n=12，看看你得到什么。</p>
</div>
<p>你也可以把前一个斐波那契数乘以黄金比例，再四舍五入，来算下一个斐波那契数（适用于大于 1 的数）：</p>
<div class="mc-orig-example">
<h3>例子：8 后面的下一项是什么？</h3>
<p>它就是 8 乘以 φ：</p>
<p class="mc-orig-center">8φ <em>=</em> 8 × 1.618034...<br>
<em>=</em> 12.94427...<br>
<em>=</em> <b>13</b>（四舍五入）</p>
</div>

<h2>一些有趣的事</h2>

<div class="mc-orig-fun">
<h3>一个奇怪的事实：</h3>
<p>这串数依次是偶、<b>奇</b>、<b>奇</b>、偶、<b>奇</b>、<b>奇</b>、偶、<b>奇</b>、<b>奇</b>、……：</p>
<div class="mc-orig-beach">
<table class="mc-orig-center">
<tr>
<td style="text-align:center; padding: 8px;">0</td>
<td style="text-align:center; padding: 8px;"><b>1</b></td>
<td style="text-align:center; padding: 8px;"><b>1</b></td>
<td style="text-align:center; padding: 8px;">2</td>
<td style="text-align:center; padding: 8px;"><b>3</b></td>
<td style="text-align:center; padding: 8px;"><b>5</b></td>
<td style="text-align:center; padding: 8px;">8</td>
<td style="text-align:center; padding: 8px;"><b>13</b></td>
<td style="text-align:center; padding: 8px;"><b>21</b></td>
<td style="text-align:center; padding: 8px;">34</td>
<td style="text-align:center; padding: 8px;"><b>55</b></td>
<td style="text-align:center; padding: 8px;"><b>89</b></td>
<td style="text-align:center; padding: 8px;">144</td>
<td style="text-align:center; padding: 8px;"><b>233</b></td>
<td style="text-align:center; padding: 8px;"><b>377</b></td>
<td style="text-align:center; padding: 8px;">610</td>
<td style="text-align:center; padding: 8px;">...</td>
</tr>
</table>
</div>
<p>为什么？</p>
<p>因为<b>两个奇数相加得到偶数</b>，而<b>偶数和奇数相加（不管顺序如何）得到奇数。</b><br></p>
</div><br>
<div class="mc-orig-fun">
<h3>卢卡斯数</h3>
<p>从 <b>2</b> 和 <b>1</b> 开始，我们得到「卢卡斯数」。它们越来越接近黄金比例的幂（<a href="https://www.mathsisfun.com/exponent.html" target="_blank" rel="noopener">指数</a>）：</p>
<div class="mc-orig-simple-table">
<table style="border: 0; margin:auto">
<tr>
<th scope="col" style="text-align:right;">卢卡斯<br>
数</th>
<th scope="col" style="text-align:right; width:34px;">n</th>
<th scope="col" style="text-align:right; width:104px;">φ<sup>n</sup></th>
</tr>
<tr>
<td style="text-align:right"><b>2</b></td>
<td style="text-align:right">0</td>
<td style="text-align:right">1.0000...</td>
</tr>
<tr>
<td style="text-align:right"><b>1</b></td>
<td style="text-align:right">1</td>
<td style="text-align:right">1.6180...</td>
</tr>
<tr>
<td style="text-align:right">3</td>
<td style="text-align:right">2</td>
<td style="text-align:right">2.6180...</td>
</tr>
<tr>
<td style="text-align:right">4</td>
<td style="text-align:right">3</td>
<td style="text-align:right">4.2361...</td>
</tr>
<tr>
<td style="text-align:right">7</td>
<td style="text-align:right">4</td>
<td style="text-align:right">6.8541...</td>
</tr>
<tr>
<td style="text-align:right">11</td>
<td style="text-align:right">5</td>
<td style="text-align:right">11.0902...</td>
</tr>
<tr>
<td style="text-align:right">18</td>
<td style="text-align:right">6</td>
<td style="text-align:right">17.9443...</td>
</tr>
<tr>
<td style="text-align:right">29</td>
<td style="text-align:right">7</td>
<td style="text-align:right">29.0344...</td>
</tr>
<tr>
<td style="text-align:right">47</td>
<td style="text-align:right">8</td>
<td style="text-align:right">46.9787...</td>
</tr>
<tr>
<td style="text-align:right">76</td>
<td style="text-align:right">9</td>
<td style="text-align:right">76.0132...</td>
</tr>
<tr>
<td style="text-align:right">123</td>
<td style="text-align:right">10</td>
<td style="text-align:right">122.9919...</td>
</tr>
<tr>
<td style="text-align:right">199</td>
<td style="text-align:right">11</td>
<td style="text-align:right">199.0050...</td>
</tr>
<tr>
<td style="text-align:right">...</td>
<td style="text-align:right">...</td>
<td style="text-align:center">...</td>
</tr>
</table>
</div>
<p>例如，第 <b>15</b> 个卢卡斯数大约是 φ<sup>15</sup> <em>=</em> 1364.0007...，所以它正好是 <b>1364</b>。你自己试试看！</p>
</div>
<div class="mc-orig-fun">
<h3>再来看斐波那契数列：</h3>
<div class="mc-orig-beach">
<table class="mc-orig-center" style="border-spacing: 0px;">
<tr>
<td style="text-align:center; width:60px;"><i>n <em>=</em></i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>0</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>1</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>2</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>3</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>4</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>5</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>6</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>7</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>8</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>9</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>10</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>11</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>12</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>13</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>14</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>15</i></td>
<td style="text-align:center; padding: 0 6px 0 6px;"><i>...</i></td>
</tr>
<tr>
<td style="text-align:center; width:60px;">x<sub>n</sub> <em>=</em></td>
<td style="text-align:center; padding: 0 6px 0 6px;">0</td>
<td style="text-align:center; padding: 0 6px 0 6px;">1</td>
<td style="text-align:center; padding: 0 6px 0 6px;">1</td>
<td style="text-align:center; padding: 0 6px 0 6px;">2</td>
<td style="text-align:center; padding: 0 6px 0 6px;">3</td>
<td style="text-align:center; padding: 0 6px 0 6px;">5</td>
<td style="text-align:center; padding: 0 6px 0 6px;">8</td>
<td style="text-align:center; padding: 0 6px 0 6px;">13</td>
<td style="text-align:center; padding: 0 6px 0 6px;">21</td>
<td style="text-align:center; padding: 0 6px 0 6px;">34</td>
<td style="text-align:center; padding: 0 6px 0 6px;">55</td>
<td style="text-align:center; padding: 0 6px 0 6px;">89</td>
<td style="text-align:center; padding: 0 6px 0 6px;">144</td>
<td style="text-align:center; padding: 0 6px 0 6px;">233</td>
<td style="text-align:center; padding: 0 6px 0 6px;">377</td>
<td style="text-align:center; padding: 0 6px 0 6px;">610</td>
<td style="text-align:center; padding: 0 6px 0 6px;">...</td>
</tr>
</table>
</div>
<p>这里有一个有趣的规律：</p>
<ul>
<li>看看数 <b>x<sub>3</sub> <em>=</em> 2</b>。每第 <b>3</b> 个数都是 <b>2</b> 的倍数（2, 8, 34, 144, 610, ...）</li>
<li>看看数 <b>x<sub>4</sub> <em>=</em> 3</b>。每第 <b>4</b> 个数都是 <b>3</b> 的倍数（3, 21, 144, ...）</li>
<li>看看数 <b>x<sub>5</sub> <em>=</em> 5</b>。每第 <b>5</b> 个数都是 <b>5</b> 的倍数（5, 55, 610, ...）</li>
</ul>
<p>以此类推（每第 <b>n</b> 个数都是 <b>x<sub>n</sub></b> 的倍数）。</p>
</div><br>
<div class="mc-orig-fun">
<h3>1/89 <em>=</em> 0.011235955056179775...</h3>
<p>注意到开头几位数字（0, 1, 1, 2, 3, 5）正好是斐波那契数列了吗？</p>
<p>从某种意义上说，<b>所有</b>数字都是，只不过多位数（13、21 等等）会像这样<b>重叠</b>在一起：</p>
<table style="border: 0; margin:auto;">
<tr>
<td>0.0</td>
</tr>
<tr>
<td>0.01</td>
</tr>
<tr>
<td>0.001</td>
</tr>
<tr>
<td>0.0002</td>
</tr>
<tr>
<td>0.00003</td>
</tr>
<tr>
<td>0.000005</td>
</tr>
<tr>
<td>0.0000008</td>
</tr>
<tr>
<td>0.00000013</td>
</tr>
<tr>
<td>0.000000021</td>
</tr>
<tr>
<td>&nbsp; &nbsp; ... 以此类推 ...</td>
</tr>
<tr>
<td style="border-top: 2px solid"><b>0.011235955056179775...</b>&nbsp; <em>=</em> &nbsp;1/89</td>
</tr>
</table><br>
</div><br>
<div class="mc-orig-fun">
<h3>斐波那契诗</h3>
<div style="margin-left: 20px;"> 我<br>
写了<br>
一首诗<br>
写一串<br>
怎么也停不下来<br>
每一行都等于前面的<br>
两行合起来 听着简单 却能飞快<br>
多到收不住 直到我完全不知道该怎么继续满足<br>
&nbsp; &nbsp; 这个斐波那契玩意儿<br>
<p><i>作者：Rod Pierce</i></p>
</div>
</div>

<h2>零以下的项</h2>

<p>这个数列在零以下也同样成立，就像这样：</p>
<table class="mc-orig-center" style="border-spacing: 5px;">
<tr>
<td style="text-align:center; width:60px;"><i>n <em>=</em></i></td>
<td style="text-align:center; width:35px;"><i>...</i></td>
<td style="text-align:center; width:35px;"><i>−6</i></td>
<td style="text-align:center; width:35px;"><i>−5</i></td>
<td style="text-align:center; width:35px;"><i>−4</i></td>
<td style="text-align:center; width:35px;"><i>−3</i></td>
<td style="text-align:center; width:35px;"><i>−2</i></td>
<td style="text-align:center; width:35px;"><i>−1</i></td>
<td style="text-align:center; width:35px;"><i><b>0</b></i></td>
<td style="text-align:center; width:35px;"><i>1</i></td>
<td style="text-align:center; width:35px;"><i>2</i></td>
<td style="text-align:center; width:35px;"><i>3</i></td>
<td style="text-align:center; width:35px;"><i>4</i></td>
<td style="text-align:center; width:35px;"><i>5</i></td>
<td style="text-align:center; width:35px;"><i>6</i></td>
<td style="text-align:center; width:35px;"><i>...</i></td>
</tr>
<tr class="mc-orig-large">
<td style="text-align:center; width:60px;">x<sub>n</sub> <em>=</em></td>
<td style="text-align:center; width:35px;">...</td>
<td style="text-align:center; width:35px;">−8</td>
<td style="text-align:center; width:35px;">5</td>
<td style="text-align:center; width:35px;">−3</td>
<td style="text-align:center; width:35px;">2</td>
<td style="text-align:center; width:35px;">−1</td>
<td style="text-align:center; width:35px;">1</td>
<td style="text-align:center; width:35px;">0</td>
<td style="text-align:center; width:35px;">1</td>
<td style="text-align:center; width:35px;">1</td>
<td style="text-align:center; width:35px;">2</td>
<td style="text-align:center; width:35px;">3</td>
<td style="text-align:center; width:35px;">5</td>
<td style="text-align:center; width:35px;">8</td>
<td style="text-align:center; width:35px;">...</td>
</tr>
</table>
<p class="mc-orig-center"><i>（自己验证一下：每个数都是它前面两个数相加得到的！）</i></p>
<p>事实上，零以下的数列和零以上的数列数字相同，只是它们遵循<span class="mc-orig-mono">+-+-</span>... 这样的正负交替规律。可以写成这样：</p>
<p class="mc-orig-center"><span class="mc-orig-large"><b>x</b><sub>−n</sub> <em>=</em> (−1)<sup>n+1</sup> <b>x</b><sub>n</sub></span></p>
<p>意思是：第「−n」项等于 <span class="mc-orig-large">(−1)<sup>n+1</sup></span> 乘以第「n」项，而 <span class="mc-orig-large">(−1)<sup>n+1</sup></span> 这个值正好造出了正确的 +1、−1、+1、−1、…… 的规律。</p>

<h2>历史</h2>

<p>斐波那契并不是第一个知道这个数列的人，早在数百年前印度就已经知道它了！</p>
<p class="mc-orig-float-rt"><img src="/images/numbers/fibonacci.jpg" alt="斐波那契画像" height="326" width="268"></p>

<h2>关于斐波那契这个人</h2>

<p>他的真名是 Leonardo Pisano Bogollo，1170 年至 1250 年间生活在意大利。</p>
<p>「斐波那契」是他的绰号，大致意思是「波那契之子」。</p>
<p>除了因斐波那契数列而闻名之外，他还帮助把<a href="https://www.mathsisfun.com/place-value.html" target="_blank" rel="noopener">印度-阿拉伯数字</a>（就像我们现在用的数字 0、1、2、3、4、5、6、7、8、9）传播到欧洲，取代了<a href="https://www.mathsisfun.com/roman-numerals.html" target="_blank" rel="noopener">罗马数字</a>（I、II、III、IV、V 等等）。这为我们所有人省去了很多麻烦！谢谢你，列奥纳多。</p>
<p class="mc-orig-float-lt"><img src="/images/style/balloons.svg" alt="气球" height="140" width="103"></p>

<h2>斐波那契日</h2>

<p>斐波那契日是 11 月 23 日，因为它的数字是「1、1、2、3」，正好是数列的一部分。所以下一个 11 月 23 日，告诉所有人吧！</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=15008&amp;site=1&amp;qs=15008_15010_15011_1738_8338_8343_15009_15012_15013_3012" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=15010&amp;site=1&amp;qs=15008_15010_15011_1738_8338_8343_15009_15012_15013_3012" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=15011&amp;site=1&amp;qs=15008_15010_15011_1738_8338_8343_15009_15012_15013_3012" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1738&amp;site=1&amp;qs=15008_15010_15011_1738_8338_8343_15009_15012_15013_3012" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8338&amp;site=1&amp;qs=15008_15010_15011_1738_8338_8343_15009_15012_15013_3012" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8343&amp;site=1&amp;qs=15008_15010_15011_1738_8338_8343_15009_15012_15013_3012" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=15009&amp;site=1&amp;qs=15008_15010_15011_1738_8338_8343_15009_15012_15013_3012" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=15012&amp;site=1&amp;qs=15008_15010_15011_1738_8338_8343_15009_15012_15013_3012" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=15013&amp;site=1&amp;qs=15008_15010_15011_1738_8338_8343_15009_15012_15013_3012" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3012&amp;site=1&amp;qs=15008_15010_15011_1738_8338_8343_15009_15012_15013_3012" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/numbers/golden-ratio.html" target="_blank" rel="noopener">黄金比例</a></li>
<li><a href="https://www.mathsisfun.com/numbers/nature-golden-ratio-fibonacci.html" target="_blank" rel="noopener">自然、黄金比例与斐波那契数</a></li>
<li><a href="https://www.mathsisfun.com/numberpatterns.html" target="_blank" rel="noopener">数的规律</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 3 项先打开数学乐原文；其中「黄金比例」本站已有对应主题页，可从课程目录进入。</p>
</div>

