---
id: binary-numbers
title: 二进制
faithful: true
seo_title: "二进制数制：只用 0 和 1 的数数、位值、与十进制互相转换图文讲解"
section: numbers
chapter: number-systems
category: 数
level: 拓展
summary: "二进制数只由 0 和 1 组成。"
interaction: counting-line
interaction_note: "按播放键，看二进制计数器一位一位地进位。"
examples:
  - question: "二进制的 1111 用十进制表示是多少？"
    answer: "15"
    note: "8 + 4 + 2 + 1 = 15。"
  - question: "二进制的 1001 用十进制表示是多少？"
    answer: "9"
    note: "8 + 0 + 0 + 1 = 9。"
  - question: "二进制的 1.1 用十进制表示是多少？"
    answer: "1.5"
    note: "1 + 1/2 = 1.5。"
  - question: "把十进制的 13 转换成二进制是多少？"
    answer: "1101"
    note: "13 = 8 + 4 + 1，所以是 1101₂。"
exercises:
  - kind: concept
    question: "二进制里一共有几个数字可用？"
    options:
      - "2"
      - "10"
      - "1"
      - "8"
    answer: 0
    hint: 二进制只用 0 和 1。
    note: "二进制只有 0 和 1 两个数字。"
  - kind: calc
    question: "二进制的 1101 等于十进制多少？"
    options:
      - "13"
      - "11"
      - "12"
      - "10"
    answer: 0
    hint: "1×8 + 1×4 + 0×2 + 1。"
    note: "8 + 4 + 0 + 1 = 13。"
  - kind: transfer
    question: "十进制的 13 用二进制怎么写？"
    options:
      - "1101"
      - "1011"
      - "1110"
      - "1001"
    answer: 0
    hint: "13 = 8 + 4 + 1。"
    note: "8 的位写 1，4 的位写 1，2 的位写 0，1 的位写 1，得到 1101₂。"
checks:
  - label: 二进制 1101 的值
    value: "1*8 + 1*4 + 0*2 + 1"
    expect: "13"
  - label: 二进制 1101.101 的值
    value: "1*8 + 1*4 + 0*2 + 1 + 1*(1/2) + 0*(1/4) + 1*(1/8)"
    expect: "13.625"
  - label: 二进制 10.1 的值
    value: "1*2 + 0*1 + 1*(1/2)"
    expect: "2.5"
  - label: 二进制 1111 的值
    value: "8 + 4 + 2 + 1"
    expect: "15"
  - label: 二进制 1001 的值
    value: "8 + 0 + 0 + 1"
    expect: "9"
  - label: 二进制 1.1 的值
    value: "1 + 1*(1/2)"
    expect: "1.5"
  - label: 二进制 10.11 的值
    value: "2 + 0 + 1/2 + 1/4"
    expect: "2.75"
  - label: 三次翻倍
    value: "2**4"
    expect: "16"
  - label: 把 13 一直减到 0
    value: "13 - 8 - 4 - 1"
    expect: "0"
updated: "2026-12-17"
---

<p>二进制数只由 <b>0</b> 和 <b>1</b> 组成。</p>

<table style="border: 0; margin:auto;">
<tr style="text-align:center;">
<td class="mc-orig-huge">110100</td>
</tr>
<tr style="text-align:center;">
<td>一个二进制数的例子</td>
</tr>
</table>
<p>二进制里没有 2、3、4、5、6、7、8 或 9！</p>
<p>二进制数在数学内外都有很多用途。</p>
<p class="mc-orig-center"><img src="/images/numbers/digital-world.jpg" alt="电路板上发光的二进制数字 0 和 1" height="144" width="360"><br>
事实上，数字世界用的就是<a href="https://www.mathsisfun.com/binary-digits.html" target="_blank" rel="noopener">二进制数字</a>。</p>

<h2>我们怎样用二进制数数？</h2>

<p>这就像用十进制数数，只不过我们更快用完数字（只有 0 和 1）。</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<td class="mc-orig-large mc-orig-center">二进制</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td class="mc-orig-large mc-orig-center">0</td>
<td>&nbsp;</td>
<td>我们从 0 开始</td>
</tr>
<tr>
<td class="mc-orig-large mc-orig-center">1</td>
<td>&nbsp;</td>
<td>然后是 1</td>
</tr>
<tr>
<td class="mc-orig-large mc-orig-center">???</td>
<td>&nbsp;</td>
<td>但接着没有表示 2 的符号了……我们怎么办？</td>
</tr>
</table>

<div class="mc-orig-center80">
<p class="mc-orig-larger">那么，十进制里我们怎么数数？</p>

<table style="border: 0; margin:auto;">
<tr>
<td style="width:20px;">&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">0</td>
<td>&nbsp;</td>
<td>从 0 开始</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">...</td>
<td>&nbsp;</td>
<td>数 1、2、3、4、5、6、7、8，然后……</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">9</td>
<td>&nbsp;</td>
<td>这是十进制里的<b>最后一个数字</b></td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>0</td>
<td>&nbsp;</td>
<td>于是我们又回到 0，但在左边加上 <span class="mc-orig-hilite">1</span></td>
</tr>
</table>
</div>

<div class="mc-orig-gap"></div>
<p>二进制里也做同样的事……</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large mc-orig-center">二进制</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">0</td>
<td>&nbsp;</td>
<td>我们从 0 开始</td>
</tr>
<tr>
<td>•</td>
<td class="mc-orig-large" style="text-align: right;">1</td>
<td>&nbsp;</td>
<td>然后是 1</td>
</tr>
<tr>
<td>••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>0</td>
<td>&nbsp;</td>
<td>现在又回到 0，但<b>在左边加上 <span class="mc-orig-hilite">1</span></b></td>
</tr>
<tr>
<td>•••</td>
<td class="mc-orig-large" style="text-align: right;">11</td>
<td>&nbsp;</td>
<td>再加 1</td>
</tr>
<tr>
<td>••••</td>
<td class="mc-orig-large" style="text-align: right;">???</td>
<td>&nbsp;</td>
<td>可是现在……？</td>
</tr>
</table>

<div class="mc-orig-center80">
<p class="mc-orig-larger">十进制里会怎样？</p>

<table style="border: 0; margin:auto;">
<tr>
<td class="mc-orig-large mc-orig-center">&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">99</td>
<td>&nbsp;</td>
<td>当我们用完了数字，我们就……</td>
</tr>
<tr>
<td class="mc-orig-large mc-orig-center">&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>00</td>
<td>&nbsp;</td>
<td>……又回到 0，但在左边加上 <span class="mc-orig-hilite">1</span><br>
</td>
</tr>
</table>
</div>

<div class="mc-orig-gap"></div>
<p>而这就是我们在二进制里做的……</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large mc-orig-center">二进制</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">0</td>
<td>&nbsp;</td>
<td>我们从 0 开始</td>
</tr>
<tr>
<td>•</td>
<td class="mc-orig-large" style="text-align: right;">1</td>
<td>&nbsp;</td>
<td>然后是 1</td>
</tr>
<tr>
<td>••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td>•••</td>
<td class="mc-orig-large" style="text-align: right;">11</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>00</td>
<td>&nbsp;</td>
<td>又回到 0，并在左边的数上加一……<br>
……但那个数已经是 1 了，所以它也回到 0……<br>
……然后 1 被加到左边<i>下一个位置</i>上</td>
</tr>
<tr>
<td>•••••</td>
<td class="mc-orig-large" style="text-align: right;">101</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••••</td>
<td class="mc-orig-large" style="text-align: right;">110</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••••••</td>
<td class="mc-orig-large" style="text-align: right;">111</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>000</td>
<td>&nbsp;</td>
<td>又回到 0（三位全都归零），<br>
在左边加上 1</td>
</tr>
<tr>
<td>•••••••••</td>
<td class="mc-orig-large" style="text-align: right;">1001</td>
<td>&nbsp;</td>
<td>以此类推！</td>
</tr>
</table>

<div class="mc-orig-gap"></div>
<p>看看这个小演示是怎么做的（按播放键）：</p>

<div class="mc-mif-widget" data-mif-widget="number-odometer"></div>
<div class="mc-orig-tip">二进制的「10」和十进制的「十」意思<b>不</b>一样。它说的是我们有 1 个「基数（2）」，0 个「一」，也就是 1 × 2 + 0 = <b>2</b></div>

<h2>十进制与二进制</h2>

<p>这里是一些等值的数：</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr style="text-align:center;">
<th scope="col">十进制：</th>
<td>0</td>
<td>1</td>
<td>2</td>
<td>3</td>
<td>4</td>
<td>5</td>
<td>6</td>
<td>7</td>
<td>8</td>
<td>9</td>
<td>10</td>
<td>11</td>
<td>12</td>
<td>13</td>
<td>14</td>
<td>15</td>
</tr>
<tr style="text-align:center;">
<th scope="col">二进制：</th>
<td>0</td>
<td>1</td>
<td>10</td>
<td>11</td>
<td>100</td>
<td>101</td>
<td>110</td>
<td>111</td>
<td>1000</td>
<td>1001</td>
<td>1010</td>
<td>1011</td>
<td>1100</td>
<td>1101</td>
<td>1110</td>
<td>1111</td>
</tr>
</table>

<h3>对称</h3>

<p class="mc-orig-float-lt"><img src="/images/style/yin-yang.svg" alt="黑白两仪的阴阳符号" height="120" width="120"></p>
<div class="mc-orig-gap"></div>
<p>二进制数还有一种美丽而优雅的图案：</p>
<style>
.mc-binary-pattern { border-collapse: collapse; font-family: monospace; font-weight: bold; text-align: center; user-select: none; font-size: 1rem; line-height: 1; margin-left: auto; margin-right: auto; }
.mc-binary-pattern td { width: 1.5rem; height: 1rem; padding: 0 4px; border: 1px solid #ffffff; }
.mc-binary-pattern .b0 { background-color: #e0f2fe; color: #0284c7; }
.mc-binary-pattern .b1 { background-color: #034085; color: #ffffff; }
.mc-binary-pattern tr { position: relative; }
.mc-binary-pattern tr:hover { outline: 2px solid #0284c7; cursor: pointer; }
.mc-binary-pattern tr:hover::after { content: attr(data-binary); position: absolute; left: calc(100% + 8px); top: 50%; transform: translateY(-50%); background-color: #034085; color: #ffffff; font-family: monospace; font-size: 16px; font-weight: bold; padding: 2px 7px; border-radius: 4px; white-space: nowrap; pointer-events: none; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.15); z-index: 10; }
</style>

<table class="mc-binary-pattern" aria-label="从 0 到 15 的 4 位二进制数数表">
<tr data-binary="0000 = 0"><td class="b0">0</td><td class="b0">0</td><td class="b0">0</td><td class="b0">0</td></tr>
<tr data-binary="0001 = 1"><td class="b0">0</td><td class="b0">0</td><td class="b0">0</td><td class="b1">1</td></tr>
<tr data-binary="0010 = 2"><td class="b0">0</td><td class="b0">0</td><td class="b1">1</td><td class="b0">0</td></tr>
<tr data-binary="0011 = 3"><td class="b0">0</td><td class="b0">0</td><td class="b1">1</td><td class="b1">1</td></tr>
<tr data-binary="0100 = 4"><td class="b0">0</td><td class="b1">1</td><td class="b0">0</td><td class="b0">0</td></tr>
<tr data-binary="0101 = 5"><td class="b0">0</td><td class="b1">1</td><td class="b0">0</td><td class="b1">1</td></tr>
<tr data-binary="0110 = 6"><td class="b0">0</td><td class="b1">1</td><td class="b1">1</td><td class="b0">0</td></tr>
<tr data-binary="0111 = 7"><td class="b0">0</td><td class="b1">1</td><td class="b1">1</td><td class="b1">1</td></tr>
<tr data-binary="1000 = 8"><td class="b1">1</td><td class="b0">0</td><td class="b0">0</td><td class="b0">0</td></tr>
<tr data-binary="1001 = 9"><td class="b1">1</td><td class="b0">0</td><td class="b0">0</td><td class="b1">1</td></tr>
<tr data-binary="1010 = 10"><td class="b1">1</td><td class="b0">0</td><td class="b1">1</td><td class="b0">0</td></tr>
<tr data-binary="1011 = 11"><td class="b1">1</td><td class="b0">0</td><td class="b1">1</td><td class="b1">1</td></tr>
<tr data-binary="1100 = 12"><td class="b1">1</td><td class="b1">1</td><td class="b0">0</td><td class="b0">0</td></tr>
<tr data-binary="1101 = 13"><td class="b1">1</td><td class="b1">1</td><td class="b0">0</td><td class="b1">1</td></tr>
<tr data-binary="1110 = 14"><td class="b1">1</td><td class="b1">1</td><td class="b1">1</td><td class="b0">0</td></tr>
<tr data-binary="1111 = 15"><td class="b1">1</td><td class="b1">1</td><td class="b1">1</td><td class="b1">1</td></tr>
</table><br>

<p>这里是一些更大的值：</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr style="text-align:center;">
<th scope="col">十进制：</th>
<td>20</td>
<td>25</td>
<td>30</td>
<td>40</td>
<td>50</td>
<td>100</td>
<td>200</td>
<td>500</td>
</tr>
<tr style="text-align:center;">
<th scope="col">二进制：</th>
<td>10100</td>
<td>11001</td>
<td>11110</td>
<td>101000</td>
<td>110010</td>
<td>1100100</td>
<td>11001000</td>
<td>111110100</td>
</tr>
</table>

<p class="mc-orig-center mc-orig-large">「二进制简单得就像 1、10、11。」</p>
<p>现在看看怎样用二进制在手指上数到超过 1,000：</p>
<div class="mc-orig-activity"><a href="https://www.mathsisfun.com/numbers/binary-count-fingers.html" target="_blank" rel="noopener">活动：二进制数手指</a> </div>
<div class="mc-orig-gap"></div>

<h2>位置</h2>

<p>在<a href="https://www.mathsisfun.com/decimals.html" target="_blank" rel="noopener">十进制</a>里，有个位、十位、百位等等</p>
<p>在<b>二进制</b>里，有个位、二位、四位等等，像这样：</p>

<table class="mc-orig-simple-table" style="margin:auto; text-align:center;">
<tr>
<th scope="col">位值：</th>
<td style="width:55px;"><b>8</b></td>
<td style="width:55px;"><b>4</b></td>
<td style="width:55px;"><b>2</b></td>
<td style="width:55px;"><b>1</b></td>
</tr>
<tr>
<th scope="col">例子：</th>
<td>1</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
</table>
<p class="mc-orig-center mc-orig-large">这就是 1×8 + 1×4 + 0×2 + 1<br>
= <b>十进制里的 13</b></p>
<p class="mc-orig-center">所以<b>二进制里的 1101</b> = <b>十进制里的 13</b></p>
<p>我们可以<b>越过这个点</b>：</p>
<p class="mc-orig-center"><img src="/images/numbers/binary-number.svg" alt="二进制 1101.101 的位值表，数值从 8 到八分之一" height="184" width="489"></p>
<p class="mc-orig-center mc-orig-large">这就是 1×8 + 1×4 + 0×2 + 1 + 1×(<span class="mc-orig-f"><u>1</u><em>2</em></span>) + 0×(<span class="mc-orig-f"><u>1</u><em>4</em></span>) + 1×(<span class="mc-orig-f"><u>1</u><em>8</em></span>)<br>
= <b>十进制里的 13.625</b></p>
<div class="mc-orig-gap"></div>
<p>数字可以放在这个点的左边或右边，来表示大于 1 和小于 1 的值。</p>

<table class="mc-orig-center">
<tr>
<td colspan="2" class="mc-orig-huge">10.1</td>
</tr>
<tr>
<td style="width:105px;"><img src="/images/style/left.svg" alt="指向整数位值的左箭头" height="49" width="50"><img src="/images/style/dot-blue.svg" alt="蓝点" height="12" width="12"></td>
<td>点左边的数是整数（这个例子里是 10）</td>
</tr>
<tr>
<td class="mc-orig-larger">&nbsp;</td>
<td class="mc-orig-larger">&nbsp;</td>
</tr>
<tr>
<td colspan="2" class="mc-orig-large">当我们向左移动，每个数位都变得<b>大 2 倍</b>。</td>
</tr>
<tr>
<td class="mc-orig-larger">&nbsp;</td>
<td class="mc-orig-larger">&nbsp;</td>
</tr>
<tr>
<td style="text-align: right;"><img src="/images/style/dot-blue.svg" alt="蓝点" height="12" width="12"><img src="/images/style/right.svg" alt="指向小数位值的右箭头" height="49" width="50"></td>
<td>右边的第一位表示<b>一半</b>（1/2）</td>
</tr>
<tr>
<td class="mc-orig-larger">&nbsp;</td>
<td class="mc-orig-larger">&nbsp;</td>
</tr>
<tr>
<td class="mc-orig-larger">&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">当我们向右移动，每个数位都变得<b>小 2 倍</b>（只有一半大）</td>
</tr>
</table>
<div class="mc-orig-tip">这个点只是一个<b>点</b>（像小数点一样）。变化的是位值：在二进制里，它们是 2 的幂。</div>

<div class="mc-orig-example">
<h3>例子：10.1</h3>

<ul>
<li>「10」表示十进制里的 2，</li>
<li>「.1」表示一半，</li>
<li>所以二进制里的「10.1」是十进制里的 2.5</li>
</ul>
</div>

<div class="mc-orig-gap"></div>
<p class="mc-orig-center">你可以在<a href="https://www.mathsisfun.com/binary-decimal-hexadecimal-converter.html" target="_blank" rel="noopener">二进制到十进制到十六进制转换器</a>里做转换。</p>

<h2>翻倍</h2>

<p>每次都翻倍，就得到：</p>
<p class="mc-orig-center mc-orig-larger">1 &rarr; 2 &rarr; 4 &rarr; 8 &rarr; 16 &rarr; 32 &rarr; 64 &rarr; 128 &rarr; 256 &rarr; 512 &rarr; 1024 &rarr; 2048 &rarr; 4096 &rarr; 8192 &rarr; 16,384 &rarr; 32,768 &rarr; 65,536</p>
<p>在二进制位值表里，它看起来是这样：</p>

<table class="mc-orig-simple-table mc-orig-center">
<tr>
<th scope="col">16</th>
<th scope="col">15</th>
<th scope="col">14</th>
<th scope="col">13</th>
<th scope="col">12</th>
<th scope="col">11</th>
<th scope="col">10</th>
<th scope="col">9</th>
<th scope="col">8</th>
<th scope="col">7</th>
<th scope="col">6</th>
<th scope="col">5</th>
<th scope="col">4</th>
<th scope="col">3</th>
<th scope="col">2</th>
<th scope="col">1</th>
<th scope="col">0</th>
</tr>
<tr>
<td>65,536</td>
<td>32,768</td>
<td>16,384</td>
<td>8192</td>
<td>4096</td>
<td>2048</td>
<td>1024</td>
<td>512</td>
<td>256</td>
<td>128</td>
<td>64</td>
<td>32</td>
<td>16</td>
<td>8</td>
<td>4</td>
<td>2</td>
<td>1</td>
</tr>
</table>

<h2>词语</h2>

<div class="mc-orig-words">
<p><b>binary</b>（二进制）这个词来自「Bi-」，意思是二。我们在 "bicycle"（两个轮子）或 "binocular"（两只眼睛）这样的词里能看到 "bi-"。</p>
</div>

<div class="mc-orig-words">
<p>一个单独的二进制数字（比如「0」或「1」）叫做「比特」（bit）。</p>
<p>例如 <b>11010</b> 有五位长。</p>
<p><b>bit</b> 这个词是由「<b>b</b>inary dig<b>it</b>」拼成的</p>
</div>

<p>还有：</p>
<div class="mc-orig-words">
<p>大声读一个二进制数时，要一个数字一个数字地读。</p>
<p>例子：</p>
<ul>
<li>二进制的「10」读作<i>「一 零」</i>（不是「十」）</li>
<li>二进制的「101」读作<i>「一 零 一」</i></li>
</ul>
<p>这样可以防止人们以为它是十进制数。</p>
</div>

<h2>怎样表示一个数是二进制数</h2>

<p>要表示一个数是<i>二进制</i>数，在它后面写一个小小的 2，像这样：<b>101<sub>2</sub></b></p>
<p>这样人们就不会以为它是十进制数「101」（一百零一）。</p>

<h2>例子</h2>

<div class="mc-orig-example">
<h3>例子：1111<b><sub>2</sub></b> 用十进制表示是多少？</h3>

<ul>
<li>左边的「1」在「2×2×2」的位置上，所以表示 1×2×2×2（=8）</li>
<li>下一个「1」在「2×2」的位置上，所以表示 1×2×2（=4）</li>
<li>再下一个「1」在「2」的位置上，所以表示 1×2（=2）</li>
<li>最后一个「1」在个位上，所以表示 1</li>
<li>答案：1111<sub>2</sub> = 8+4+2+1 = 十进制里的 15</li>
</ul>
</div>

<div class="mc-orig-example">
<h3>例子：1001<b><sub>2</sub></b> 用十进制表示是多少？</h3>

<ul>
<li>左边的「1」在「2×2×2」的位置上，所以表示 1×2×2×2（=8）</li>
<li>「0」在「2×2」的位置上，所以表示 0×2×2（=0）</li>
<li>下一个「0」在「2」的位置上，所以表示 0×2（=0）</li>
<li>最后一个「1」在个位上，所以表示 1</li>
<li>答案：1001<sub>2</sub> = 8+0+0+1 = 十进制里的 9</li>
</ul>
</div>

<div class="mc-orig-example">
<h3>例子：1.1<b><sub>2</sub></b> 用十进制表示是多少？</h3>

<ul>
<li>左边的「1」在个位上，所以表示 1</li>
<li>右边的 1 在「一半」的位置上，所以表示 1×(1/2)</li>
<li>所以，1.1<sub>2</sub> 就是「1 又二分之一」= 十进制里的 1.5</li>
</ul>
</div>

<div class="mc-orig-example">
<h3>例子：10.11<b><sub>2</sub></b> 用十进制表示是多少？</h3>

<ul>
<li>左边的「1」在「2」的位置上，所以表示 1×2（=2）</li>
<li>「0」在个位上，所以表示 0</li>
<li>小数点右边的「1」在「一半」的位置上，所以表示 1×(1/2)</li>
<li>右边最后一个「1」在「四分之一」的位置上，所以表示 1×(1/4)</li>
<li>所以，10.11<sub>2</sub> 是 2+0+1/2+1/4 = 十进制里的 2.75</li>
</ul>
</div>

<p class="mc-orig-center mc-orig-large">「世界上有 10 种人，<br>
一种懂二进制数，另一种不懂。」</p>

<h2>怎样把十进制转换成二进制</h2>

<p>要把十进制数变成二进制，找出能放进它的<b>最大的 2 的幂</b>，减去它，然后一直做下去，直到什么都不剩：</p>

<div class="mc-orig-example">
<h3>例子：把 13 转换成二进制</h3>

<ul>
<li><b>8</b> 能放进 13 吗？13 − 8 = 5（在 8 的那一位写 <b>1</b>）</li>
<li><b>4</b> 能放进 5 吗？5 − 4 = 1（在 4 的那一位写 <b>1</b>）</li>
<li><b>2</b> 能放进 1 吗？不能（在 2 的那一位写 <b>0</b>）</li>
<li><b>1</b> 能放进 1 吗？能：1 − 1 = 0（在 1 的那一位写 <b>1</b>）</li>
<li>从左到右读出各位数字：<b>1101<sub>2</sub></b></li>
</ul>

<table class="mc-orig-simple-table" style="margin:auto; text-align:center;">
<tr>
<th scope="col">位值：</th>
<td style="width:55px;"><b>8</b></td>
<td style="width:55px;"><b>4</b></td>
<td style="width:55px;"><b>2</b></td>
<td style="width:55px;"><b>1</b></td>
</tr>
<tr>
<th scope="col">结果：</th>
<td>1</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
</table>
<p class="mc-orig-center">所以<b>十进制里的 13</b> = <b>1101<sub>2</sub></b></p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1991&amp;site=1&amp;qs=1991_1992_1993_1994_1995_1996_1997_1998_1999_2000" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1992&amp;site=1&amp;qs=1991_1992_1993_1994_1995_1996_1997_1998_1999_2000" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1993&amp;site=1&amp;qs=1991_1992_1993_1994_1995_1996_1997_1998_1999_2000" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1994&amp;site=1&amp;qs=1991_1992_1993_1994_1995_1996_1997_1998_1999_2000" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1995&amp;site=1&amp;qs=1991_1992_1993_1994_1995_1996_1997_1998_1999_2000" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1996&amp;site=1&amp;qs=1991_1992_1993_1994_1995_1996_1997_1998_1999_2000" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1997&amp;site=1&amp;qs=1991_1992_1993_1994_1995_1996_1997_1998_1999_2000" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1998&amp;site=1&amp;qs=1991_1992_1993_1994_1995_1996_1997_1998_1999_2000" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1999&amp;site=1&amp;qs=1991_1992_1993_1994_1995_1996_1997_1998_1999_2000" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2000&amp;site=1&amp;qs=1991_1992_1993_1994_1995_1996_1997_1998_1999_2000" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/binary-digits.html" target="_blank" rel="noopener">二进制数字</a></li>
<li><a href="https://www.mathsisfun.com/decimals.html" target="_blank" rel="noopener">十进制数</a></li>
<li><a href="https://www.mathsisfun.com/hexadecimals.html" target="_blank" rel="noopener">十六进制数制</a></li>
<li><a href="https://www.mathsisfun.com/binary-decimal-hexadecimal-converter.html" target="_blank" rel="noopener">二进制到十进制到十六进制转换器</a></li>
<li><a href="https://www.mathsisfun.com/binary-decimal-hexadecimal.html" target="_blank" rel="noopener">二进制、十进制和十六进制数</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 5 项先打开数学乐原文；其中「小数入门」本站已有对应主题页，可从课程目录进入。</p>
</div>
