---
id: odd-even
title: 奇数与偶数
faithful: true
seo_title: "奇数与偶数"
section: numbers
chapter: counting
category: 数
level: 小学
summary: 两两配对，如果多出来一个，它就是奇数；能被 2 整除的整数是偶数。
interaction: counting-line
interaction_note: 拖动滑块在数轴上选一个整数，看它是奇数还是偶数。
examples:
  - question: 例子：−24、0、6 和 38 都是偶数
    answer: "−24、0、6、38 都是偶数"
    note: 它们都能被 2 整除，最后一位数字都是 0、2、4、6 或 8。
  - question: 例子：−3、1、7 和 35 都是奇数
    answer: "−3、1、7、35 都是奇数"
    note: 它们都不能被 2 整除，最后一位数字都是 1、3、5、7 或 9。
  - question: 例子：偶数加偶数
    answer: "2 + 4 = 6，结果是偶数"
    note: 偶数加偶数、奇数加奇数都得到偶数；偶数加奇数得到奇数。
exercises:
  - kind: concept
    question: 下面哪个数是偶数？
    options:
      - "7"
      - "12"
      - "25"
      - "31"
    answer: 1
    hint: 看最后一位数字是不是 0、2、4、6 或 8。
    note: 12 的最后一位是 2，能被 2 整除；7、25、31 的最后一位都是奇数。
  - kind: calc
    question: 奇数 5 加奇数 7 得到什么数？
    options:
      - 偶数
      - 奇数
      - 无法确定
      - 既奇又偶
    answer: 0
    hint: 两个多出来的正好配成一对。
    note: 5 + 7 = 12，是偶数；奇数加奇数总是偶数。
  - kind: transfer
    question: 零是奇数还是偶数？
    options:
      - 奇数
      - 偶数
      - 都不是
      - 看情况
    answer: 1
    hint: 想一想 0 能不能被 2 整除，它最后一位是什么。
    note: 0 能被 2 整除，且以 0 结尾，所以零是偶数。
checks:
  - label: 偶数加偶数还是偶数
    value: "2 + 4"
    expect: "6"
  - label: 奇数加奇数得到偶数
    value: "3 + 5"
    expect: "8"
  - label: 偶数乘奇数得到偶数
    value: "4 * 7"
    expect: "28"
  - label: 奇数乘奇数还是奇数
    value: "5 * 7"
    expect: "35"
updated: "2026-12-16"
---

<p class="mc-orig-center"><img src="/images/numbers/even-odd.svg" alt="偶数与奇数" width="319" height="112"></p>

## 配对

<p>把它们两两<b>配对</b>。如果多出来一个，它就是奇数：</p>
<p class="mc-orig-center"><img src="/images/numbers/pair-leftover.svg" alt="5 与 6 的配对比较" width="375" height="123"></p>

## 偶数

<p>任何能被 2 整除的<a href="https://www.mathsisfun.com/whole-numbers.html" target="_blank" rel="noopener">整数</a>都是<b>偶数</b>。</p>
<p>最后一位数字是 <span class="mc-orig-larger">0</span>、<span class="mc-orig-larger">2</span>、<span class="mc-orig-larger">4</span>、<span class="mc-orig-larger">6</span> 或 <span class="mc-orig-larger">8</span></p>

<div class="mc-orig-example">
<p>例子：−24、0、6 和 38 都是偶数</p>
</div>

## 奇数

<p>任何<b>不能</b>被 2 整除的整数都是<b>奇数</b>。</p>
<p>最后一位数字是 <span class="mc-orig-larger">1</span>、<span class="mc-orig-larger">3</span>、<span class="mc-orig-larger">5</span>、<span class="mc-orig-larger">7</span> 或 <span class="mc-orig-larger">9</span></p>

<div class="mc-orig-example">
<p>例子：−3、1、7 和 35 都是奇数</p>
</div>

<p>奇数都在偶数之间。</p>
<div style="height: 16px; clear: both;"></div>
<div class="mc-orig-tip">
<h3>零是偶数吗？</h3>
<p>是的，零是偶数。原因如下：</p>
<ul>
<li>它以 0 结尾（0 在我们的偶数列表里）</li>
<li>在数轴上，它正好位于奇数 −1 和 1 的正中间</li>
</ul>
</div>

## 加与减

<p>当我们把奇数或偶数相加（或相减）时，结果总是：</p>

<table class="mc-orig-simple-table">
<tr>
<th scope="col">运算</th>
<th scope="col">结果</th>
<th scope="col">例子<br>（<span class="mc-orig-orange">橙色</span>是奇数<br><span class="mc-orig-blue">蓝色</span>是偶数）</th>
</tr>
<tr>
<td>偶 + 偶</td>
<td>偶</td>
<td><span class="mc-orig-blue">2</span> + <span class="mc-orig-blue">4</span> = <span class="mc-orig-blue">6</span></td>
</tr>
<tr>
<td>偶 + 奇</td>
<td>奇</td>
<td><span class="mc-orig-blue">6</span> + <span class="mc-orig-orange">3</span> = <span class="mc-orig-orange">9</span></td>
</tr>
<tr>
<td>奇 + 偶</td>
<td>奇</td>
<td><span class="mc-orig-orange">5</span> + <span class="mc-orig-blue">12</span> = <span class="mc-orig-orange">17</span></td>
</tr>
<tr>
<td>奇 + 奇</td>
<td>偶</td>
<td><span class="mc-orig-orange">3</span> + <span class="mc-orig-orange">5</span> = <span class="mc-orig-blue">8</span></td>
</tr>
</table>

<p>（用减法代替加法时，结果也一样。）</p>

<h3>为什么奇 + 奇 = 偶？</h3>

<p>因为那两个多出来的正好配成一对！</p>
<p class="mc-orig-center"><img src="/images/numbers/odd-odd-even.svg" alt="奇数加奇数等于偶数" width="354" height="182"></p>

## 乘法

<p>当我们把奇数或偶数相乘时，结果总是：</p>

<table class="mc-orig-simple-table">
<tr>
<th scope="col">运算</th>
<th scope="col">结果</th>
<th scope="col">例子<br>（<span class="mc-orig-orange">橙色</span>是奇数<br><span class="mc-orig-blue">蓝色</span>是偶数）</th>
</tr>
<tr>
<td>偶 × 偶</td>
<td>偶</td>
<td><span class="mc-orig-blue">4</span> × <span class="mc-orig-blue">8</span> = <span class="mc-orig-blue">32</span></td>
</tr>
<tr>
<td>偶 × 奇</td>
<td>偶</td>
<td><span class="mc-orig-blue">4</span> × <span class="mc-orig-orange">7</span> = <span class="mc-orig-blue">28</span></td>
</tr>
<tr>
<td>奇 × 偶</td>
<td>偶</td>
<td><span class="mc-orig-orange">5</span> × <span class="mc-orig-blue">8</span> = <span class="mc-orig-blue">40</span></td>
</tr>
<tr>
<td>奇 × 奇</td>
<td>奇</td>
<td><span class="mc-orig-orange">5</span> × <span class="mc-orig-orange">7</span> = <span class="mc-orig-orange">35</span></td>
</tr>
</table>

## 奇趣事实

<p>每个奇数的英文里都有一个字母「e」！</p>
<div style="height: 16px; clear: both;"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=4818&amp;site=1&amp;qs=4818_4819_4820_6173_6658_6180_6181_6665_6666_6667_6182" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=4819&amp;site=1&amp;qs=4818_4819_4820_6173_6658_6180_6181_6665_6666_6667_6182" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=4820&amp;site=1&amp;qs=4818_4819_4820_6173_6658_6180_6181_6665_6666_6667_6182" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6173&amp;site=1&amp;qs=4818_4819_4820_6173_6658_6180_6181_6665_6666_6667_6182" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6658&amp;site=1&amp;qs=4818_4819_4820_6173_6658_6180_6181_6665_6666_6667_6182" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6180&amp;site=1&amp;qs=4818_4819_4820_6173_6658_6180_6181_6665_6666_6667_6182" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6181&amp;site=1&amp;qs=4818_4819_4820_6173_6658_6180_6181_6665_6666_6667_6182" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6665&amp;site=1&amp;qs=4818_4819_4820_6173_6658_6180_6181_6665_6666_6667_6182" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6666&amp;site=1&amp;qs=4818_4819_4820_6173_6658_6180_6181_6665_6666_6667_6182" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6667&amp;site=1&amp;qs=4818_4819_4820_6173_6658_6180_6181_6665_6666_6667_6182" target="_blank" rel="noopener">问题10&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6182&amp;site=1&amp;qs=4818_4819_4820_6173_6658_6180_6181_6665_6666_6667_6182" target="_blank" rel="noopener">问题11&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/number-line.html" target="_blank" rel="noopener">数轴</a></li>
<li><a href="/topics/numbers/">数索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/numbers/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
</div>
