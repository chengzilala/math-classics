---
id: roman-numerals
title: 罗马数字
faithful: true
seo_title: "罗马数字：I、V、X、L、C、D、M 的符号表、组合规则与转换工具"
section: numbers
chapter: number-systems
category: 数
level: 小学
summary: "古罗马人用一种特别的方法来表示数，比如用 C 表示 100、用 IX 表示 9。"
interaction: counting-line
interaction_note: "输入阿拉伯数字或罗马数字，立即互相转换。"
examples:
  - question: "1984 用罗马数字怎么写？"
    answer: "MCMLXXXIV"
    note: "1000 = M，900 = CM，80 = LXXX，4 = IV，合起来就是 MCMLXXXIV。"
  - question: "6 用罗马数字怎么写？"
    answer: "VI"
    note: "VI = V + I = 5 + 1 = 6。"
  - question: "LXX 表示多少？"
    answer: "70"
    note: "LXX = L + X + X = 50 + 10 + 10 = 70。"
  - question: "MCMIX 表示多少？"
    answer: "1909"
    note: "1000 + 900 + 9 = 1909。"
exercises:
  - kind: concept
    question: "罗马数字里，当符号出现在比它大的符号前面时，应该怎么算？"
    options:
      - 减去它
      - 加上它
      - 保持不变
    answer: 0
    hint: 符号在大数前面时是减去。
    note: "例如 IV = V − I = 5 − 1 = 4。"
  - kind: calc
    question: "IX 表示多少？"
    options:
      - "9"
      - "11"
      - "6"
      - "4"
    answer: 0
    hint: I 在 X 前面，要减去 I。
    note: "IX = X − I = 10 − 1 = 9。"
  - kind: transfer
    question: "40 用罗马数字怎么写？"
    options:
      - "XL"
      - "LX"
      - "XXXX"
      - "XC"
    answer: 0
    hint: 40 就是 50 减 10。
    note: "XL = L − X = 50 − 10 = 40。"
checks:
  - label: VI 的值
    value: "5 + 1"
    expect: "6"
  - label: LXX 的值
    value: "50 + 10 + 10"
    expect: "70"
  - label: IV 的值
    value: "5 - 1"
    expect: "4"
  - label: IX 的值
    value: "10 - 1"
    expect: "9"
  - label: XL 的值
    value: "50 - 10"
    expect: "40"
  - label: 1984 的分拆相加
    value: "1000 + 900 + 80 + 4"
    expect: "1984"
  - label: MCMIX 的值
    value: "1000 + 900 + 9"
    expect: "1909"
updated: "2026-12-17"
---

<div class="mc-orig-video">
<iframe src="https://www.youtube.com/embed/IuioW-43Vtg" title="罗马数字" loading="lazy" allowfullscreen></iframe>
</div>

<p class="mc-orig-float-lt"><img src="/images/numbers/roman-mcmix.jpg" alt="罗马数字 mcmix" height="154" width="300"></p>
<p style="min-width:200px;">古罗马人用一种特别的方法来表示数</p>

<div class="mc-orig-example">
<p>例子：他们用 <b>C</b> 表示 <b>100</b><br>
用 <b>IX</b> 表示 <b>9</b></p>
</div>
<p><i>继续往下读，了解罗马数字；或者直接跳到<a href="#convert">罗马数字转换工具</a></i></p>

<h2>罗马数字的符号</h2>

<p>罗马数字以这些符号为基础：</p>
<table class="mc-orig-simple-table" style="margin: auto;">
<tr>
<th scope="col">1</th>
<th scope="col">5</th>
<th scope="col">10</th>
<th scope="col">50</th>
<th scope="col">100</th>
<th scope="col">500</th>
<th scope="col">1000</th>
</tr>
<tr>
<td style="width:40px;" class="mc-orig-center"><b>I</b></td>
<td style="width:40px;" class="mc-orig-center"><b>V</b></td>
<td style="width:40px;" class="mc-orig-center"><b>X</b></td>
<td style="width:40px;" class="mc-orig-center"><b>L</b></td>
<td style="width:40px;" class="mc-orig-center"><b>C</b></td>
<td style="width:40px;" class="mc-orig-center"><b>D</b></td>
<td style="width:40px;" class="mc-orig-center"><b>M</b></td>
</tr>
</table>

<h2>基本组合</h2>

<p>它们可以这样组合起来：</p>
<table class="mc-orig-simple-table" style="margin: auto;">
<tr>
<th scope="col">1</th>
<th scope="col">2</th>
<th scope="col">3</th>
<th scope="col">4</th>
<th scope="col">5</th>
<th scope="col">6</th>
<th scope="col">7</th>
<th scope="col">8</th>
<th scope="col">9</th>
</tr>
<tr>
<td style="width:40px;" class="mc-orig-center"><b>I</b></td>
<td style="width:40px;" class="mc-orig-center"><b>II</b></td>
<td style="width:40px;" class="mc-orig-center"><b>III</b></td>
<td style="width:40px;" class="mc-orig-center"><b>IV</b></td>
<td style="width:40px;" class="mc-orig-center"><b>V</b></td>
<td style="width:40px;" class="mc-orig-center"><b>VI</b></td>
<td style="width:40px;" class="mc-orig-center"><b>VII</b></td>
<td style="width:40px;" class="mc-orig-center"><b>VIII</b></td>
<td style="width:40px;" class="mc-orig-center"><b>IX</b></td>
</tr>
</table>

<p><br></p>
<table class="mc-orig-simple-table" style="border: 0; margin: auto;">
<tr>
<th scope="col">10</th>
<th scope="col">20</th>
<th scope="col">30</th>
<th scope="col">40</th>
<th scope="col">50</th>
<th scope="col">60</th>
<th scope="col">70</th>
<th scope="col">80</th>
<th scope="col">90</th>
</tr>
<tr>
<td style="width:40px;" class="mc-orig-center"><b>X</b></td>
<td style="width:40px;" class="mc-orig-center"><b>XX</b></td>
<td style="width:40px;" class="mc-orig-center"><b>XXX</b></td>
<td style="width:40px;" class="mc-orig-center"><b>XL</b></td>
<td style="width:40px;" class="mc-orig-center"><b>L</b></td>
<td style="width:40px;" class="mc-orig-center"><b>LX</b></td>
<td style="width:40px;" class="mc-orig-center"><b>LXX</b></td>
<td style="width:40px;" class="mc-orig-center"><b>LXXX</b></td>
<td style="width:40px;" class="mc-orig-center"><b>XC</b></td>
</tr>
</table>

<p><br></p>
<table class="mc-orig-simple-table" style="border: 0; margin: auto;">
<tr>
<th scope="col">100</th>
<th scope="col">200</th>
<th scope="col">300</th>
<th scope="col">400</th>
<th scope="col">500</th>
<th scope="col">600</th>
<th scope="col">700</th>
<th scope="col">800</th>
<th scope="col">900</th>
</tr>
<tr>
<td style="width:40px;" class="mc-orig-center"><b>C</b></td>
<td style="width:40px;" class="mc-orig-center"><b>CC</b></td>
<td style="width:40px;" class="mc-orig-center"><b>CCC</b></td>
<td style="width:40px;" class="mc-orig-center"><b>CD</b></td>
<td style="width:40px;" class="mc-orig-center"><b>D</b></td>
<td style="width:40px;" class="mc-orig-center"><b>DC</b></td>
<td style="width:40px;" class="mc-orig-center"><b>DCC</b></td>
<td style="width:40px;" class="mc-orig-center"><b>DCCC</b></td>
<td style="width:40px;" class="mc-orig-center"><b>CM</b></td>
</tr>
</table>

<h2>组成数字——规则</h2>

<div class="mc-orig-tip">
<p>当一个符号出现在<b>比它大</b>（或相等）的符号<b>后面</b>时，就把它<b>加上</b>去</p>
<ul>
<li>例子：VI <em>=</em> V + I <em>=</em> 5 + 1 <em>=</em> 6</li>
<li>例子：LXX <em>=</em> L + X + X <em>=</em> 50 + 10 + 10 <em>=</em> 70</li>
</ul>
</div>
<div class="mc-orig-tip">
<p>但如果符号出现在<b>比它大</b>的符号<b>前面</b>，就把它<b>减去</b></p>
<ul>
<li>例子：IV <em>=</em> V − I <em>=</em> 5 − 1 <em>=</em> 4</li>
<li>例子：IX <em>=</em> X − I <em>=</em> 10 − 1 <em>=</em> 9</li>
</ul>
</div>
<p class="mc-orig-center mc-orig-large">要记住：写在<b>大</b>数后面就<b>加</b>上去（英文口诀：<b>A</b>fter Larger is <b>A</b>dded）</p>
<div class="mc-orig-tip">
<p>同一个符号不要连续用超过三次（不过有时会用 IIII 表示 4，尤其是在钟表上）</p>
</div>

<h2>怎样转换成罗马数字</h2>

<p>把这个数拆成千、百、十和个，然后依次把每一部分写出来。</p>

<div class="mc-orig-example">
<h3 class="mc-orig-larger">例子：把 1984 转换成罗马数字。</h3>

<p class="mc-orig-float-rt"><img src="/images/numbers/roman-1984.svg" alt="罗马数字 1984" height="179" width="268"></p>
<p class="mc-orig-large">把 1984 拆成 1000、900、80 和 4，然后逐个转换</p>
<ul>
<li>1000 <em>=</em> M</li>
<li>900 <em>=</em> CM</li>
<li>80 <em>=</em> LXXX</li>
<li>4 <em>=</em> IV</li>
</ul>
<p>1000 + 900 + 80 + 4 <em>=</em> 1984，所以 <b>1984 <em>=</em> MCMLXXXIV</b></p>
</div>

<p class="mc-orig-float-lt"><img src="/images/numbers/roman-medical-xavier.svg" alt="罗马数字 MeDiCaL XaVIer" height="189" width="247"></p>

<h2>怎样记住</h2>

<p>想一想「MeDiCaL XaVIer」。<br>
它按从 1000 到 1 的降序包含了罗马数字。</p>
<div style="clear:both"></div>
<p class="mc-orig-fun mc-orig-center">就拿我来说，我喜欢罗马数字！</p>

<h2>非常大的数</h2>

<p>大于 1,000 的数，是在符号的上方加一条横线，表示「乘以 1,000」，但这些并不常用：</p>
<table class="mc-orig-simple-table" style="border: 0; margin:auto;">
<tr>
<th scope="col" style="width:50px;" class="mc-orig-center">5,000</th>
<th scope="col" style="width:50px;" class="mc-orig-center">10,000</th>
<th scope="col" style="width:50px;" class="mc-orig-center">50,000</th>
<th scope="col" style="width:50px;" class="mc-orig-center">100,000</th>
<th scope="col" style="width:50px;" class="mc-orig-center">500,000</th>
<th scope="col" style="width:50px;" class="mc-orig-center">1,000,000</th>
</tr>
<tr>
<td style="width:50px;" class="mc-orig-center"><span class="mc-orig-overline"><b>V</b></span></td>
<td style="width:50px;" class="mc-orig-center"><span class="mc-orig-overline"><b>X</b></span></td>
<td style="width:50px;" class="mc-orig-center"><span class="mc-orig-overline"><b>L</b></span></td>
<td style="width:50px;" class="mc-orig-center"><span class="mc-orig-overline"><b>C</b></span></td>
<td style="width:50px;" class="mc-orig-center"><span class="mc-orig-overline"><b>D</b></span></td>
<td style="width:50px;" class="mc-orig-center"><span class="mc-orig-overline"><b>M</b></span></td>
</tr>
</table>

<h2 id="convert">转换工具</h2>

<p>你可以在这里和罗马数字互相转换：</p>

<div class="mc-mif-widget" data-mif-widget="roman-converter"></div>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=375&amp;site=1&amp;qs=375_2034_2035_2036_2037_2038_2039_5113_5114_5115" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2034&amp;site=1&amp;qs=375_2034_2035_2036_2037_2038_2039_5113_5114_5115" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2035&amp;site=1&amp;qs=375_2034_2035_2036_2037_2038_2039_5113_5114_5115" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2036&amp;site=1&amp;qs=375_2034_2035_2036_2037_2038_2039_5113_5114_5115" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2037&amp;site=1&amp;qs=375_2034_2035_2036_2037_2038_2039_5113_5114_5115" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2038&amp;site=1&amp;qs=375_2034_2035_2036_2037_2038_2039_5113_5114_5115" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2039&amp;site=1&amp;qs=375_2034_2035_2036_2037_2038_2039_5113_5114_5115" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5113&amp;site=1&amp;qs=375_2034_2035_2036_2037_2038_2039_5113_5114_5115" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5114&amp;site=1&amp;qs=375_2034_2035_2036_2037_2038_2039_5113_5114_5115" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5115&amp;site=1&amp;qs=375_2034_2035_2036_2037_2038_2039_5113_5114_5115" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/decimals.html" target="_blank" rel="noopener">十进制数</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 1 项先打开数学乐原文；其中「小数入门」本站已有对应主题页，可从课程目录进入。</p>
</div>
