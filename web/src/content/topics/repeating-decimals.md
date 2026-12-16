---
id: repeating-decimals
title: 循环小数
faithful: true
seo_title: "循环小数"
section: numbers
chapter: decimals
category: 数
level: 初中
summary: 把每个数位乘以它的位值再相加，就是小数展开；有些展开会永远重复同一段数字，叫循环小数。
interaction: fractions-decimal
interaction_note: 展开一个小数或分数，看每个数字乘它的位值后的样子。
examples:
  - question: "563 的展开式"
    answer: "5×100 + 6×10 + 3×1"
    note: 563 就是每一位数字乘以它的位值（百位、十位、个位）之后的和。
  - question: "37.29 的展开式"
    answer: "3×10 + 7×1 + 2×1/10 + 9×1/100"
    note: 乘完之后是 30 + 7 + 0.2 + 0.09。
  - question: "1/8 的小数展开"
    answer: "0.125 = 1×1/10 + 2×1/100 + 5×1/1000"
    note: 1/8 的展开是有限的，到千分位就结束。
  - question: "1/3 的小数展开"
    answer: "0.33... = 3×1/10 + 3×1/100 + 3×1/1000 + ..."
    note: 3 会一直重复下去，这就是循环小数。
  - question: "1/7 的循环节"
    answer: "0.142857142857..."
    note: 「142857」永远重复，可以写成 0.142857 上面画一条线。
checks:
  - label: 563 的展开式求和
    value: "5*100 + 6*10 + 3*1"
    expect: "563"
  - label: 37.29 的展开式求和
    value: "3*10 + 7*1 + 2/10 + 9/100"
    expect: "37.29"
  - label: 1/8 写成小数
    value: "1/8"
    expect: "0.125"
  - label: 1/8 的各位和
    value: "1/10 + 2/100 + 5/1000"
    expect: "0.125"
  - label: 1/7 的循环节
    value: "142857 * 7"
    expect: "999999"
exercises:
  - kind: concept
    question: 563 的展开式 5×100 + 6×10 + 3×1 等于多少？
    options:
      - "563"
      - "536"
      - "5630"
      - "653"
    answer: 0
    hint: 每一位数字乘的是它的位值：百位、十位、个位。
    note: 500 + 60 + 3 = 563，所以 563 是各位数字乘位值后的和。
  - kind: calc
    question: 37.29 展开并乘完之后是多少？
    options:
      - "30 + 7 + 0.2 + 0.09"
      - "30 + 7 + 0.02 + 0.9"
      - "37 + 0.29"
      - "3 + 7 + 2 + 9"
    answer: 0
    hint: 2 在十分位乘 1/10，9 在百分位乘 1/100。
    note: 3×10 + 7×1 + 2×0.1 + 9×0.01 = 30 + 7 + 0.2 + 0.09。
  - kind: transfer
    question: 1/7 的小数可以写成 0.142857142857...，它的循环节是哪一个？
    options:
      - "142857"
      - "1428"
      - "857"
      - "7"
    answer: 0
    hint: 看哪一段数字在不断重复出现。
    note: 1/7 = 0.142857142857...，「142857」永远重复，可以在上面画一条线表示。
updated: "2026-12-16"
---

<p>我们可以像这样展开一个<a href="https://www.mathsisfun.com/whole-numbers.html" target="_blank" rel="noopener">整数</a>：</p>
<div class="mc-orig-center mc-orig-large">563 &nbsp;=&nbsp; 5×100 + 6×10 + 3×1</div>
<div class="mc-orig-gap"></div>

<div class="mc-orig-center"><img src="/numbers/images/number-563.svg" height="100" width="177" alt="563 展开成 5 个百、6 个十和 3 个一"></div>

<p>所以 563 就是每一位数字乘以它的<a href="https://www.mathsisfun.com/place-value.html" target="_blank" rel="noopener">位值</a>（百位、十位、个位）之后的<b>和</b>。</p>
<p>我们也可以对一个像 37.29 这样的<a href="https://www.mathsisfun.com/decimals.html" target="_blank" rel="noopener">小数</a>做同样的事：</p>
<div class="mc-orig-center mc-orig-large">37.29 &nbsp;=&nbsp; 3×10 + 7×1 + 2×<span class="mc-orig-f"><u>1</u><em>10</em></span> + 9×<span class="mc-orig-f"><u>1</u><em>100</em></span></div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-center"><img src="/numbers/images/number-37-29.svg" height="144" width="272" alt="37.29 展开成 3 个十、7 个一、2 个十分之一和 9 个百分之一"></div>

<p>乘完之后是这样的：</p>
<p class="mc-orig-center mc-orig-large">37.29 = 30 + 7 + 0.2 + 0.09</p>
<p>这就是小数展开！</p>
<div class="mc-orig-headsup">

<h3>小心那个「th」！</h3>

<p>不要把 <b>十</b>（10）和 <b>十分之一</b>（<span class="mc-orig-f"><u>1</u><em>10</em></span>）搞混，<br>
也不要把 <b>百</b>（100）和 <b>百分之一</b>（<span class="mc-orig-f"><u>1</u><em>100</em></span>）搞混。「分之」表示它是分数！</p>
</div>

## 分数

<p>我们也可以对一个分数做小数展开：</p>
<div class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>1</u><em>8</em></span> &nbsp;=&nbsp; 0.125 &nbsp;=&nbsp; 1×<span class="mc-orig-f"><u>1</u><em>10</em></span> + 2×<span class="mc-orig-f"><u>1</u><em>100</em></span> + 5×<span class="mc-orig-f"><u>1</u><em>1000</em></span></div>

<p>有时候展开会永远进行下去：</p>
<div class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>1</u><em>3</em></span> &nbsp;=&nbsp; 0.33... &nbsp;=&nbsp; 3×<span class="mc-orig-f"><u>1</u><em>10</em></span> + 3×<span class="mc-orig-f"><u>1</u><em>100</em></span> + 3×<span class="mc-orig-f"><u>1</u><em>1000</em></span> + ...</div>

<div class="mc-orig-center80">
<p>这些叫做「循环」小数，它们可以有像这样重复的模式：</p>
<div class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>1</u><em>7</em></span> &nbsp;=&nbsp; 0.142857142857...（「142857」永远重复）</div>
<p>我们可以在重复的部分上面画一条线来表示它，像这样：</p>
<div class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>1</u><em>7</em></span> &nbsp;=&nbsp; 0.<span class="mc-orig-overline">142857</span>（「142857」永远重复）</div>
</div>

<p>有些数的小数展开也可能是永远<b>不</b>循环的。它们叫做<a href="https://www.mathsisfun.com/irrational-numbers.html" target="_blank" rel="noopener">无理数</a>，永远不是分数，一个著名的例子是 <span class="mc-orig-times">&pi;</span>（<a href="https://www.mathsisfun.com/numbers/pi.html" target="_blank" rel="noopener">圆周率</a>）：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt"><b class="mc-orig-times">&pi;</b></div>
<div class="mc-orig-rt">= 3.14159265...（一直进行下去，从不重复）</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 3×1 + 1×<span class="mc-orig-f"><u>1</u><em>10</em></span> + 4×<span class="mc-orig-f"><u>1</u><em>100</em></span> + 1×<span class="mc-orig-f"><u>1</u><em>1000</em></span> + 5×<span class="mc-orig-f"><u>1</u><em>10000</em></span> + ...</div>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/place-value.html" target="_blank" rel="noopener">位值</a></li>
<li><a href="https://www.mathsisfun.com/numbers/numbers-compose-decompose.html" target="_blank" rel="noopener">数的组成与分解</a></li>
<li><a href="https://www.mathsisfun.com/numbers/index.html" target="_blank" rel="noopener">数的索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 3 项先打开数学乐原文；其中「位值」「数的组成与分解」本站已有对应主题页，可从课程目录进入。</p>
</div>
