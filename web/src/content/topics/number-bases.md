---
id: number-bases
title: 进制转换
faithful: true
seo_title: "数制与进制：二进制、三进制、八进制、十二进制、十六进制与六十进制怎样数数"
section: numbers
chapter: number-systems
category: 数
level: 拓展
summary: "我们每天都用「十进制」，但还有别的进制：二进制只用 0 和 1，三进制只用 0、1 和 2……"
interaction: counting-line
interaction_note: "选择进制和位值，看里程表怎样一位一位地进位。"
examples:
  - question: "二进制里的 10 表示十进制多少？"
    answer: "2"
    note: "1 个「二」加 0 个「一」，1×2 + 0 = 2。"
  - question: "三进制里的 20 表示十进制多少？"
    answer: "6"
    note: "2×3 + 0 = 6。"
  - question: "十六进制里的 A 表示十进制多少？"
    answer: "10"
    note: "十六进制用 A 表示 10。"
  - question: "十二进制里的 10 表示十进制多少？"
    answer: "12"
    note: "1 个「十二」加 0 个「一」，1×12 = 12。"
exercises:
  - kind: concept
    question: "五进制（base 5）里一共有几个数字可用？"
    options:
      - "5"
      - "4"
      - "10"
      - "2"
    answer: 0
    hint: 五进制从 0 开始，到 4 结束。
    note: "五进制用 0、1、2、3、4 这 5 个数字。"
  - kind: calc
    question: "三进制里的 21 等于十进制多少？"
    options:
      - "7"
      - "21"
      - "5"
      - "6"
    answer: 0
    hint: "2×3 + 1。"
    note: "2×3 + 1 = 7。"
  - kind: transfer
    question: "十二进制里的「B」表示十进制多少？"
    options:
      - "11"
      - "12"
      - "10"
      - "13"
    answer: 0
    hint: 十二进制用 A 表示 10，再往后一个就是 B。
    note: "十二进制里 A = 10，B = 11。"
checks:
  - label: 三进制 21 的值
    value: "2*3 + 1"
    expect: "7"
  - label: 五进制 14 的值
    value: "1*5 + 4"
    expect: "9"
  - label: 七进制 16 的值
    value: "1*7 + 6"
    expect: "13"
  - label: 九进制 18 的值
    value: "1*9 + 8"
    expect: "17"
  - label: 十二进制 10 的值
    value: "1*12 + 0"
    expect: "12"
  - label: 十六进制 10 的值
    value: "1*16 + 0"
    expect: "16"
  - label: 四进制 33 的值
    value: "3*4 + 3"
    expect: "15"
  - label: 六十能被 2 整除
    value: "60/2"
    expect: "30"
  - label: 六十能被 15 整除
    value: "60/15"
    expect: "4"
updated: "2026-12-17"
---

<h2>十进制</h2>

<p>我们每天都用「十进制」，它就是我们的<a href="https://www.mathsisfun.com/place-value.html" target="_blank" rel="noopener">十进制记数法</a>，有 10 个数字：</p>
<p class="mc-orig-center mc-orig-larger" style="letter-spacing: 4px;">0 1 2 3 4 5 6 7 8 9</p>
<p>我们这样数数：</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">0</td>
<td>&nbsp;</td>
<td>从 0 开始</td>
</tr>
<tr>
<td>•</td>
<td class="mc-orig-large" style="text-align: right;">1</td>
<td>&nbsp;</td>
<td>然后是 1</td>
</tr>
<tr>
<td>••</td>
<td class="mc-orig-large" style="text-align: right;">2</td>
<td>&nbsp;</td>
<td>然后是 2</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">⋮</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••••••••</td>
<td class="mc-orig-large" style="text-align: right;">9</td>
<td>&nbsp;</td>
<td>一直到 9</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
•</td>
<td class="mc-orig-large" style="text-align: right;">11</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
••</td>
<td class="mc-orig-large" style="text-align: right;">12</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">⋮</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
•••••••••</td>
<td class="mc-orig-large" style="text-align: right;">19</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
••••••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">2</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
••••••••••<br>
•</td>
<td class="mc-orig-large" style="text-align: right;">21</td>
<td>&nbsp;</td>
<td>以此类推！</td>
</tr>
</table>

<p>你看到第二列是怎样记录有多少个十的吗？所以 <b>21</b> 就是：</p>
<div class="mc-orig-box-row">
<div class="mc-orig-box"><b>十位</b><br>
2</div>
<div class="mc-orig-box"><b>个位</b><br>
1</div>
</div>

<div class="mc-orig-gap"></div>
<p class="mc-orig-large">但还有别的进制！</p>

<h2>二进制（Base 2）只有 2 个数字：0 和 1</h2>

<p>我们用<a href="https://www.mathsisfun.com/binary-number-system.html" target="_blank" rel="noopener">二进制</a>这样数数：</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">0</td>
<td>&nbsp;</td>
<td>从 0 开始</td>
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
<td>又回到 0，并在左边的数上加 1……<br>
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

<h3>演示</h3>

<p>看看这个小演示是怎么做的（按播放键）：</p>

<div class="mc-mif-widget" data-mif-widget="number-odometer"></div>
<p>左边每一列都乘以基数（这里是 2）：</p>

<div class="mc-orig-box-row">

<div class="mc-orig-box">...</div>

<div class="mc-orig-box"><b>十六位</b><br>
2×2×2×2</div>

<div class="mc-orig-box"><b>八位</b><br>
2×2×2</div>

<div class="mc-orig-box"><b>四位</b><br>
2×2</div>

<div class="mc-orig-box"><b>二位</b><br>
2</div>

<div class="mc-orig-box"><b>个位</b><br>
1</div>

</div>

<p class="mc-orig-center">也可以试试十进制，以及 3 或 4 之类的其他进制。<br>
这会帮助你理解这些不同的进制是怎么运作的。</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-tip">

<h3><b>ten</b> 与 <b>10</b></h3>

<p><b>ten</b>（十）这个词表示这么多：<span class="mc-orig-larger">••••••••••</span></p>
<p>数字 <b>10</b> 表示<b>一个我们的基数</b>，再加零个一</p>
</div>

<p><span class="mc-orig-larger">在二进制里</span>：<b>10</b> 的意思是「一个二、零个一」：</p>
<div class="mc-orig-box-row">
<div class="mc-orig-box"><b>二位</b><br>
1</div>
<div class="mc-orig-box"><b>个位</b><br>
0</div>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-words"><p>不用十进制时，试着把 <b>10</b> 读成「一零」而不是「十」。这能防止你的大脑不小心想到十根手指！</p></div>

<h2>三进制（Base 3）有 3 个数字：0、1 和 2</h2>

<p>我们这样数数：</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">0</td>
<td>&nbsp;</td>
<td>从 0 开始</td>
</tr>
<tr>
<td>•</td>
<td class="mc-orig-large" style="text-align: right;">1</td>
<td>&nbsp;</td>
<td>然后是 1</td>
</tr>
<tr>
<td>••</td>
<td class="mc-orig-large" style="text-align: right;">2</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td>••••</td>
<td class="mc-orig-large" style="text-align: right;">11</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••••</td>
<td class="mc-orig-large" style="text-align: right;">12</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">2</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td>•••••••</td>
<td class="mc-orig-large" style="text-align: right;">21</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••••••</td>
<td class="mc-orig-large" style="text-align: right;">22</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>00</td>
<td>&nbsp;</td>
<td>又回到 0，并在左边的数上加 1……<br>
……但那个数已经是 2 了，所以它也回到 0……<br>
……然后 1 被加到左边<i>下一个位置</i>上</td>
</tr>
<tr>
<td>••••••••••</td>
<td class="mc-orig-large" style="text-align: right;">101</td>
<td>&nbsp;</td>
<td>以此类推！</td>
</tr>
</table>

<h2>四进制（Base 4）有 4 个数字：0、1、2 和 3</h2>

<p>我们这样数数：</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">0</td>
<td>&nbsp;</td>
<td>从 0 开始</td>
</tr>
<tr>
<td>•</td>
<td class="mc-orig-large" style="text-align: right;">1</td>
<td>&nbsp;</td>
<td>然后是 1</td>
</tr>
<tr>
<td>••</td>
<td class="mc-orig-large" style="text-align: right;">2</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••</td>
<td class="mc-orig-large" style="text-align: right;">3</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td>•••••</td>
<td class="mc-orig-large" style="text-align: right;">11</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••••</td>
<td class="mc-orig-large" style="text-align: right;">12</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••••••</td>
<td class="mc-orig-large" style="text-align: right;">13</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">2</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td>•••••••••</td>
<td class="mc-orig-large" style="text-align: right;">21</td>
<td>&nbsp;</td>
<td>以此类推！</td>
</tr>
</table>
<h2>五进制（Base 5）有 5 个数字：0、1、2、3 和 4</h2>

<p>我们这样数数：</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">0</td>
<td>&nbsp;</td>
<td>从 0 开始</td>
</tr>
<tr>
<td>•</td>
<td class="mc-orig-large" style="text-align: right;">1</td>
<td>&nbsp;</td>
<td>然后是 1</td>
</tr>
<tr>
<td>••</td>
<td class="mc-orig-large" style="text-align: right;">2</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••</td>
<td class="mc-orig-large" style="text-align: right;">3</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••</td>
<td class="mc-orig-large" style="text-align: right;">4</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td>••••••</td>
<td class="mc-orig-large" style="text-align: right;">11</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••••••</td>
<td class="mc-orig-large" style="text-align: right;">12</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••••••</td>
<td class="mc-orig-large" style="text-align: right;">13</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••••••••</td>
<td class="mc-orig-large" style="text-align: right;">14</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">2</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
•</td>
<td class="mc-orig-large" style="text-align: right;">21</td>
<td>&nbsp;</td>
<td>以此类推！</td>
</tr>
</table>

<h2>六进制（Base 6）有 6 个数字：0、1、2、3、4 和 5</h2>

<p>我们这样数数：</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">0</td>
<td>&nbsp;</td>
<td>从 0 开始</td>
</tr>
<tr>
<td>•</td>
<td class="mc-orig-large" style="text-align: right;">1</td>
<td>&nbsp;</td>
<td>然后是 1</td>
</tr>
<tr>
<td>••</td>
<td class="mc-orig-large" style="text-align: right;">2</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••</td>
<td class="mc-orig-large" style="text-align: right;">3</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••</td>
<td class="mc-orig-large" style="text-align: right;">4</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••••</td>
<td class="mc-orig-large" style="text-align: right;">5</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td>•••••••</td>
<td class="mc-orig-large" style="text-align: right;">11</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••••••</td>
<td class="mc-orig-large" style="text-align: right;">12</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••••••••</td>
<td class="mc-orig-large" style="text-align: right;">13</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••••••••</td>
<td class="mc-orig-large" style="text-align: right;">14</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
•</td>
<td class="mc-orig-large" style="text-align: right;">15</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">2</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
•••</td>
<td class="mc-orig-large" style="text-align: right;">21</td>
<td>&nbsp;</td>
<td>以此类推！</td>
</tr>
</table>

<h2>七进制（Base 7）有 7 个数字：0、1、2、3、4、5 和 6</h2>

<p>我们这样数数：</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">0</td>
<td>&nbsp;</td>
<td>从 0 开始</td>
</tr>
<tr>
<td>•</td>
<td class="mc-orig-large" style="text-align: right;">1</td>
<td>&nbsp;</td>
<td>然后是 1</td>
</tr>
<tr>
<td>••</td>
<td class="mc-orig-large" style="text-align: right;">2</td>
<td>&nbsp;</td>
<td>然后是 2</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">⋮</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••••</td>
<td class="mc-orig-large" style="text-align: right;">6</td>
<td>&nbsp;</td>
<td>一直到 6</td>
</tr>
<tr>
<td>•••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td>••••••••</td>
<td class="mc-orig-large" style="text-align: right;">11</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••••••••</td>
<td class="mc-orig-large" style="text-align: right;">12</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">⋮</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
•••</td>
<td class="mc-orig-large" style="text-align: right;">16</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">2</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
•••••</td>
<td class="mc-orig-large" style="text-align: right;">21</td>
<td>&nbsp;</td>
<td>以此类推！</td>
</tr>
</table>

<h2>八进制（Base 8）有 8 个数字</h2>

<p class="mc-orig-float-rt"><img src="/images/numbers/paws-8.svg" alt="两只各长四个脚趾的狗爪，一共八个脚趾，代表八进制。" height="108" width="200"></p>
<p>如果小狗统治世界，它们也许会使用八进制而不是十进制：</p>
<p class="mc-orig-center mc-orig-larger" style="letter-spacing: 4px;">0 1 2 3 4 5 6 7</p>
<div style="clear:both"></div>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">0</td>
<td>&nbsp;</td>
<td>从 0 开始</td>
</tr>
<tr>
<td>•</td>
<td class="mc-orig-large" style="text-align: right;">1</td>
<td>&nbsp;</td>
<td>然后是 1</td>
</tr>
<tr>
<td>••</td>
<td class="mc-orig-large" style="text-align: right;">2</td>
<td>&nbsp;</td>
<td>然后是 2</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">⋮</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••••••</td>
<td class="mc-orig-large" style="text-align: right;">7</td>
<td>&nbsp;</td>
<td>一直到 7</td>
</tr>
<tr>
<td>••••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td>•••••••••</td>
<td class="mc-orig-large" style="text-align: right;">11</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••••••••</td>
<td class="mc-orig-large" style="text-align: right;">12</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">⋮</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
•••••</td>
<td class="mc-orig-large" style="text-align: right;">17</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">2</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
•••••••</td>
<td class="mc-orig-large" style="text-align: right;">21</td>
<td>&nbsp;</td>
<td>以此类推！</td>
</tr>
</table>

<h2>九进制（Base 9）有 9 个数字：</h2>

<p class="mc-orig-center mc-orig-larger" style="letter-spacing: 4px;">0 1 2 3 4 5 6 7 8</p>
<p>我们这样数数：</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">0</td>
<td>&nbsp;</td>
<td>从 0 开始</td>
</tr>
<tr>
<td>•</td>
<td class="mc-orig-large" style="text-align: right;">1</td>
<td>&nbsp;</td>
<td>然后是 1</td>
</tr>
<tr>
<td>••</td>
<td class="mc-orig-large" style="text-align: right;">2</td>
<td>&nbsp;</td>
<td>然后是 2</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">⋮</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>••••••••</td>
<td class="mc-orig-large" style="text-align: right;">8</td>
<td>&nbsp;</td>
<td>一直到 8</td>
</tr>
<tr>
<td>•••••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td>••••••••••</td>
<td class="mc-orig-large" style="text-align: right;">11</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
•</td>
<td class="mc-orig-large" style="text-align: right;">12</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">⋮</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
•••••••</td>
<td class="mc-orig-large" style="text-align: right;">18</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
••••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">2</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
•••••••••</td>
<td class="mc-orig-large" style="text-align: right;">21</td>
<td>&nbsp;</td>
<td>以此类推！</td>
</tr>
</table>

<h2>十进制（Base 10）有 10 个数字：</h2>

<p class="mc-orig-center mc-orig-larger" style="letter-spacing: 4px;">0 1 2 3 4 5 6 7 8 9</p>
<p>嗯……我们在开头聊过这个，这里再来一次：</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">0</td>
<td>&nbsp;</td>
<td>从 0 开始</td>
</tr>
<tr>
<td>•</td>
<td class="mc-orig-large" style="text-align: right;">1</td>
<td>&nbsp;</td>
<td>然后是 1</td>
</tr>
<tr>
<td>••</td>
<td class="mc-orig-large" style="text-align: right;">2</td>
<td>&nbsp;</td>
<td>然后是 2</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">⋮</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>•••••••••</td>
<td class="mc-orig-large" style="text-align: right;">9</td>
<td>&nbsp;</td>
<td>一直到 9</td>
</tr>
<tr>
<td>••••••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">1</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
•</td>
<td class="mc-orig-large" style="text-align: right;">11</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
••</td>
<td class="mc-orig-large" style="text-align: right;">12</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large" style="text-align: right;">⋮</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
•••••••••</td>
<td class="mc-orig-large" style="text-align: right;">19</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
••••••••••</td>
<td class="mc-orig-large" style="text-align: right;"><span class="mc-orig-hilite">2</span>0</td>
<td>&nbsp;</td>
<td>又回到 0，但在左边加上 1</td>
</tr>
<tr>
<td style="line-height:12px;">••••••••••<br>
••••••••••<br>
•</td>
<td class="mc-orig-large" style="text-align: right;">21</td>
<td>&nbsp;</td>
<td>以此类推！</td>
</tr>
</table>

<h2>十一进制（Base 11）</h2>

<p>十一进制（base 11）比十进制多需要一个数字，所以用 "A"，像这样：</p>

<table class="mc-orig-simple-table" style="border: 0;">
<tr style="text-align:center;">
<th scope="col">十进制：</th>
<td style="width:21px;">0</td>
<td style="width:21px;">1</td>
<td style="width:21px;">2</td>
<td style="width:21px;">3</td>
<td style="width:21px;">4</td>
<td style="width:21px;">5</td>
<td style="width:22px;">6</td>
<td style="width:20px;">7</td>
<td style="width:21px;">8</td>
<td style="width:21px;">9</td>
<td style="width:21px;">10</td>
<td style="width:21px;">11</td>
<td style="width:21px;">12</td>
<td style="width:21px;">...</td>
</tr>
<tr style="text-align:center;">
<th scope="col">十一进制：</th>
<td style="width:21px;">0</td>
<td style="width:21px;">1</td>
<td style="width:21px;">2</td>
<td style="width:21px;">3</td>
<td style="width:21px;">4</td>
<td style="width:21px;">5</td>
<td style="width:22px;">6</td>
<td style="width:20px;">7</td>
<td style="width:21px;">8</td>
<td style="width:21px;">9</td>
<td style="width:21px;"><b>A</b></td>
<td style="width:21px;">10</td>
<td style="width:21px;">11</td>
<td style="width:21px;">...</td>
</tr>
</table>
<div class="mc-orig-gap"></div>
<div class="mc-orig-words">
<p><b>字母！</b>当一个进制需要十个以上的数字时，我们就需要额外的符号。这里我们用 A、B、C 等等，但有些人用别的系统。</p>
</div>

<h2>十二进制（Base 12）</h2>

<p>十二进制（base 12）比十进制多需要两个数字，所以用 "A" 和 "B"：</p>

<table class="mc-orig-simple-table" style="border: 0;">
<tr style="text-align:center;">
<th scope="col">十进制：</th>
<td style="width:21px;">0</td>
<td style="width:21px;">1</td>
<td style="width:21px;">2</td>
<td style="width:21px;">3</td>
<td style="width:21px;">4</td>
<td style="width:21px;">5</td>
<td style="width:21px;">6</td>
<td style="width:21px;">7</td>
<td style="width:21px;">8</td>
<td style="width:21px;">9</td>
<td style="width:21px;">10</td>
<td style="width:21px;">11</td>
<td style="width:21px;">12</td>
<td style="width:21px;">13</td>
<td style="width:21px;">...</td>
</tr>
<tr style="text-align:center;">
<th scope="col">十二进制：</th>
<td style="width:21px;">0</td>
<td style="width:21px;">1</td>
<td style="width:21px;">2</td>
<td style="width:21px;">3</td>
<td style="width:21px;">4</td>
<td style="width:21px;">5</td>
<td style="width:21px;">6</td>
<td style="width:21px;">7</td>
<td style="width:21px;">8</td>
<td style="width:21px;">9</td>
<td style="width:21px;"><b>A</b></td>
<td style="width:21px;"><b>B</b></td>
<td style="width:21px;">10</td>
<td style="width:21px;">11</td>
<td style="width:21px;">...</td>
</tr>
</table>
<p class="mc-orig-float-rt"><img src="/images/numbers/paws-16.svg" alt="四只各长四个脚趾的狗爪，一共十六个脚趾，代表十六进制。" height="181" width="173"></p>

<h2>十六进制（Base 16）</h2>

<p>小狗也许很懂十六进制。</p>
<p>它用数字 <b>0 到 9</b>，然后是六个字母 <b>A 到 F</b>，像这样：</p>
<div style="clear:both"></div>

<table class="mc-orig-simple-table" style="border: 0;">
<tr style="text-align:center;">
<th scope="col">十进制：</th>
<td style="width:21px;">0</td>
<td style="width:21px;">1</td>
<td style="width:21px;">2</td>
<td style="width:21px;">3</td>
<td style="width:21px;">4</td>
<td style="width:21px;">5</td>
<td style="width:21px;">6</td>
<td style="width:21px;">7</td>
<td style="width:21px;">8</td>
<td style="width:21px;">9</td>
<td style="width:21px;">10</td>
<td style="width:21px;">11</td>
<td style="width:21px;">12</td>
<td style="width:21px;">13</td>
<td style="width:21px;">14</td>
<td style="width:21px;">15</td>
<td style="width:21px;">16</td>
<td style="width:21px;">17</td>
<td style="width:21px;">...</td>
</tr>
<tr style="text-align:center;">
<th scope="col">十六进制：</th>
<td style="width:21px;">0</td>
<td style="width:21px;">1</td>
<td style="width:21px;">2</td>
<td style="width:21px;">3</td>
<td style="width:21px;">4</td>
<td style="width:21px;">5</td>
<td style="width:21px;">6</td>
<td style="width:21px;">7</td>
<td style="width:21px;">8</td>
<td style="width:21px;">9</td>
<td style="width:21px;"><b>A</b></td>
<td style="width:21px;"><b>B</b></td>
<td style="width:21px;"><b>C</b></td>
<td style="width:21px;"><b>D</b></td>
<td style="width:21px;"><b>E</b></td>
<td style="width:21px;"><b>F</b></td>
<td style="width:21px;">10</td>
<td style="width:21px;">11</td>
<td style="width:21px;">...</td>
</tr>
</table>
<p>所以十六进制就是：</p>
<p class="mc-orig-center mc-orig-larger" style="letter-spacing: 3px;">0 1 2 3 4 5 6 7 8 9 A B C D E F</p>

<h2>二十进制（Base 20）</h2>

<p>用二十进制时，惯例是不用 <b>I</b>，因为它看起来像 <b>1</b>，所以 <b>J</b>=18、<b>K</b>=19，就像这张表：</p>

<table class="mc-orig-simple-table" style="border: 0;">
<tr style="text-align:center;">
<th scope="col">十进制：</th>
<td style="width:21px;">0</td>
<td style="width:21px;">1</td>
<td style="width:21px;">2</td>
<td style="width:21px;">3</td>
<td style="width:21px;">4</td>
<td style="width:21px;">5</td>
<td style="width:21px;">6</td>
<td style="width:21px;">7</td>
<td style="width:21px;">8</td>
<td style="width:21px;">9</td>
<td style="width:21px;">10</td>
<td style="width:21px;">11</td>
<td style="width:21px;">12</td>
<td style="width:21px;">13</td>
<td style="width:21px;">14</td>
<td style="width:21px;">15</td>
<td style="width:21px;">16</td>
<td style="width:21px;">17</td>
<td style="width:21px;">18</td>
<td style="width:21px;">19</td>
<td style="width:21px;">20</td>
<td style="width:21px;">...</td>
</tr>
<tr style="text-align:center;">
<th scope="col">二十进制：</th>
<td style="width:21px;">0</td>
<td style="width:21px;">1</td>
<td style="width:21px;">2</td>
<td style="width:21px;">3</td>
<td style="width:21px;">4</td>
<td style="width:21px;">5</td>
<td style="width:21px;">6</td>
<td style="width:21px;">7</td>
<td style="width:21px;">8</td>
<td style="width:21px;">9</td>
<td style="width:21px;"><b>A</b></td>
<td style="width:21px;"><b>B</b></td>
<td style="width:21px;"><b>C</b></td>
<td style="width:21px;"><b>D</b></td>
<td style="width:21px;"><b>E</b></td>
<td style="width:21px;"><b>F</b></td>
<td style="width:21px;"><b>G</b></td>
<td style="width:21px;"><b>H</b></td>
<td style="width:21px;"><b>J</b></td>
<td style="width:21px;"><b>K</b></td>
<td style="width:21px;">10</td>
<td style="width:21px;">...</td>
</tr>
</table>

<h2>六十进制（Base 60）</h2>

<p>六十进制像钟表一样运转！</p>
<p>它没有特殊的符号，就是 0 到 59 这些数，就像我们用小时和分钟一样。</p>

<div class="mc-mif-widget" data-mif-widget="clock-write"></div>
<div>主要的优点是 60 能被 2、3、4、5、6、10、12、15、20 和 30 整除，这让我们很容易划分小时和分钟。</div>

<h2>关于进制的更多内容</h2>

<div class="mc-orig-words">
<p>数的进制也叫作<b>基数</b>（radix）</p>
</div>

<h2>怎样表示进制</h2>

<p>要表示一个数是什么进制的，把进制写在右下角，像这样：</p>
<p class="mc-orig-center"><span class="mc-orig-largest"><b>101<sub>2</sub></b></span><b><sub><br>
</sub></b>这是二进制</p>
<p class="mc-orig-center"><span class="mc-orig-largest"><b>314<sub>8</sub></b></span><b><sub><br>
</sub></b>这是八进制</p>

<h2>总结</h2>

<p>一些选出来的进制：</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr class="mc-orig-center">
<th scope="col" style="width:75px;">数</th>
<th scope="col">二进制</th>
<th scope="col">三进制</th>
<th scope="col">四进制</th>
<th scope="col">八进制</th>
<th scope="col">十进制</th>
<th scope="col">十六进制</th>
</tr>
<tr style="word-break: break-all;">
<td></td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0</td>
</tr>
<tr>
<td>•</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>••</td>
<td>10</td>
<td>2</td>
<td>2</td>
<td>2</td>
<td>2</td>
<td>2</td>
</tr>
<tr>
<td>•••</td>
<td>11</td>
<td>10</td>
<td>3</td>
<td>3</td>
<td>3</td>
<td>3</td>
</tr>
<tr>
<td>••••</td>
<td>100</td>
<td>11</td>
<td>10</td>
<td>4</td>
<td>4</td>
<td>4</td>
</tr>
<tr>
<td>•••••</td>
<td>101</td>
<td>12</td>
<td>11</td>
<td>5</td>
<td>5</td>
<td>5</td>
</tr>
<tr>
<td style="word-break: break-all; line-height:12px;">••••••</td>
<td>110</td>
<td>20</td>
<td>12</td>
<td>6</td>
<td>6</td>
<td>6</td>
</tr>
<tr>
<td style="word-break: break-all; line-height:12px;">•••••••</td>
<td>111</td>
<td>21</td>
<td>13</td>
<td>7</td>
<td>7</td>
<td>7</td>
</tr>
<tr>
<td style="word-break: break-all; line-height:12px;">••••••••</td>
<td>1000</td>
<td>22</td>
<td>20</td>
<td>10</td>
<td>8</td>
<td>8</td>
</tr>
<tr>
<td style="word-break: break-all; line-height:12px;">•••••••••</td>
<td>1001</td>
<td>100</td>
<td>21</td>
<td>11</td>
<td>9</td>
<td>9</td>
</tr>
<tr>
<td style="word-break: break-all; line-height:12px;">••••••••••</td>
<td>1010</td>
<td>101</td>
<td>22</td>
<td>12</td>
<td>10</td>
<td>A</td>
</tr>
<tr>
<td style="word-break: break-all; line-height:12px;">•••••••••••</td>
<td>1011</td>
<td>102</td>
<td>23</td>
<td>13</td>
<td>11</td>
<td>B</td>
</tr>
<tr>
<td style="word-break: break-all; line-height:12px;">••••••••••••</td>
<td>1100</td>
<td>110</td>
<td>30</td>
<td>14</td>
<td>12</td>
<td>C</td>
</tr>
<tr>
<td style="word-break: break-all; line-height:12px;">•••••••••••••</td>
<td>1101</td>
<td>111</td>
<td>31</td>
<td>15</td>
<td>13</td>
<td>D</td>
</tr>
<tr>
<td style="word-break: break-all; line-height:12px;">••••••••••••••</td>
<td>1110</td>
<td>112</td>
<td>32</td>
<td>16</td>
<td>14</td>
<td>E</td>
</tr>
<tr>
<td style="word-break: break-all; line-height:12px;">•••••••••••••••</td>
<td>1111</td>
<td>120</td>
<td>33</td>
<td>17</td>
<td>15</td>
<td>F</td>
</tr>
<tr>
<td style="word-break: break-all; line-height:12px;">••••••••••••••••</td>
<td>10000</td>
<td>121</td>
<td>100</td>
<td>20</td>
<td>16</td>
<td>10</td>
</tr>
</table>

<div class="mc-orig-gap"></div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/place-value.html" target="_blank" rel="noopener">位值</a></li>
<li><a href="https://www.mathsisfun.com/base-conversion-method.html" target="_blank" rel="noopener">进制转换方法</a></li>
<li><a href="https://www.mathsisfun.com/hexadecimals.html" target="_blank" rel="noopener">十六进制</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 3 项先打开数学乐原文；其中「位值」本站已有对应主题页，可从课程目录进入。</p>
</div>

