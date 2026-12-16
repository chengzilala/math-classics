---
id: inequalities
title: 一元一次不等式
faithful: true
seo_title: "一元一次不等式是什么？大于、小于与含等号符号图文讲解"
section: algebra
chapter: inequalities
category: 代数
level: 初中
summary: "不等式告诉我们数值之间的相对大小：数学不总是关于「等于」，有时我们只知道某个量大于或小于另一个量。"
interaction: counting-line
interaction_note: 拖动数轴上的两个点，感受数值比较与大小关系。
examples:
  - question: "亚历克斯和比利赛跑，比利赢了。我们不知道他们跑得有多快，但能确定什么关系？"
    answer: "b > a"
    note: "「b」表示比利的速度，「a」表示亚历克斯的速度，「>」表示「大于」。"
  - question: "亚历克斯参加 15 岁以下少年足球赛，他的年龄可以怎么写？"
    answer: "年龄 < 15"
    note: "小的一头指向「年龄」，因为年龄小于 15。"
  - question: "看电影必须年满 13 岁，你的年龄要求怎么写？"
    answer: "年龄 ≥ 13"
    note: "「≥」表示「大于或等于」。"
  - question: "5 > 2 和 7 < 9 分别怎么用中文读？"
    answer: "5 大于 2；7 小于 9"
    note: "「>」读作大于，「<」读作小于。"
exercises:
  - kind: concept
    question: "「>」这个符号表示什么？"
    options:
      - "大于"
      - "小于"
      - "大于或等于"
      - "小于或等于"
    answer: 0
    hint: 符号宽的一边对着较大的数。
    note: "「>」表示「大于」，例如 5 > 2。"
  - kind: concept
    question: "7 < 9 中，符号的小头指向哪个数？"
    options:
      - "7"
      - "9"
      - "7 和 9 中间"
      - "哪边都不指"
    answer: 0
    hint: 小的一头总是指向较小的数。
    note: "7 比 9 小，所以符号的小头指向 7。"
  - kind: calc
    question: "下面哪个式子表示「x 大于或等于 1」？"
    options:
      - "x ≥ 1"
      - "x ≤ 1"
      - "x > 1"
      - "x < 1"
    answer: 0
    hint: 「≥」把「大于」和「等于」合在一起。
    note: "x ≥ 1 表示 x 大于或等于 1。"
  - kind: transfer
    question: "看电影必须年满 13 岁。下面哪句话和「年龄 ≥ 13」意思相同？"
    options:
      - "年龄大于或等于 13 岁"
      - "年龄正好是 13 岁"
      - "年龄小于 13 岁"
      - "年龄只可以大于 13 岁，不能等于 13 岁"
    answer: 0
    hint: 「≥」里的「等号」说明正好 13 岁也可以。
    note: "「年龄 ≥ 13」就是「大于或等于 13」：13 岁可以，比 13 岁大也可以。"
checks:
  - label: "5 > 2 的差"
    value: "5 - 2"
    expect: "3"
  - label: "7 < 9 时 9 与 7 的差"
    value: "9 - 7"
    expect: "2"
  - label: "小于 15 的最大整数"
    value: "15 - 1"
    expect: "14"
  - label: "年满 13 岁的界限（正好 13 岁）"
    value: "13 - 13"
    expect: "0"
  - label: "比利 8 快、亚历克斯 6 快时的速度差"
    value: "8 - 6"
    expect: "2"
updated: "2026-12-16"
---

<p class="mc-orig-center"><b>不等式</b>告诉我们数值之间的<b>相对大小</b>。</p>
<p>数学并不总是关于「等于」；有时候我们只知道某个量大于或小于另一个量。</p>

<div class="mc-orig-example">
<h3>例子：亚历克斯和比利赛跑，比利赢了！</h3>

<p>我们知道什么？</p>
<p>我们不知道他们跑得<b>有多快</b>，但我们知道比利跑得比亚历克斯快：</p>
<p class="mc-orig-center mc-orig-large">比利跑得比亚历克斯快</p>
<p>我们可以这样写下来：</p>
<p class="mc-orig-center mc-orig-large">b &gt; a</p>
<p>（这里「b」表示比利跑得有多快，「&gt;」表示「大于」，「a」表示亚历克斯跑得有多快）</p>
</div>

<p class="mc-orig-center mc-orig-larger">像这样的式子，我们叫作<b>不等式</b>（因为它们不是「相等」的）</p>

<div class="mc-orig-tip">
<h3>两个方向都成立</h3>

<p>如果比利比亚历克斯快（<b>b &gt; a</b>），那么亚历克斯就比利慢（<b>a &lt; b</b>）。</p>
<p>不管符号在哪一边，它的小头总是指向较小的那个数！</p>
</div>

<h2>大于或小于</h2>

<p>最常见的两个不等式是：</p>

<table class="mc-orig-simple-table" style="border-spacing: 5px;">
<tr>
<th scope="col">符号</th>
<th scope="col">文字</th>
<th scope="col">用法示例</th>
</tr>
<tr>
<td class="mc-orig-center mc-orig-larger">&gt;</td>
<td>大于</td>
<td>5 &gt; 2</td>
</tr>
<tr>
<td class="mc-orig-center mc-orig-larger">&lt;</td>
<td>小于</td>
<td>7 &lt; 9</td>
</tr>
<tr height="6">
<td><br></td>
<td><br></td>
<td><br></td>
</tr>
</table>

<p>它们很容易记住：「小」的那一头总是指向较小的数，就像这样：</p>
<p class="mc-orig-center"><img src="/numbers/images/greater-than-symbol.svg" alt="大于号：宽的一边标着 BIG（大），尖的一边标着 small（小）" height="104" width="236"></p>
<p class="mc-orig-center">大于号：<b>大 &gt; 小</b></p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/algebra/images/soccer-ball.svg" alt="黑白相间的足球" height="200" width="200"></p>

<h3>例子：亚历克斯参加 15 岁以下少年足球赛。亚历克斯多大了？</h3>

<p>我们不知道亚历克斯<b>确切</b>多大，因为这里没有说「等于」。</p>
<p>但我们<b>确实知道</b>他「小于 15 岁」，所以可以写成：</p>
<p class="mc-orig-center mc-orig-large">年龄 &lt; 15</p>
<p>小的一头指向「年龄」，因为年龄小于 15。</p>
</div>

<h2>……或者等于！</h2>

<p>不等式里也可以包含「等于」，比如：</p>

<table class="mc-orig-simple-table" style="border-spacing: 5px;">
<tr>
<th scope="col">符号</th>
<th scope="col">文字</th>
<th scope="col">用法示例</th>
</tr>
<tr>
<td class="mc-orig-center mc-orig-larger">≥</td>
<td>大于<b>或等于</b></td>
<td>x ≥ 1</td>
</tr>
<tr>
<td class="mc-orig-center mc-orig-larger">≤</td>
<td>小于<b>或等于</b></td>
<td>y ≤ 3</td>
</tr>
</table>
<p><br></p>

<div class="mc-orig-example">
<h3>例子：看电影必须年满 13 岁。</h3>

<p>这里的「不等式」说的是<b>你的年龄</b>和<b>13 岁</b>之间的关系。</p>
<p>你的年龄必须「大于<b>或</b>等于 13」，写成：</p>
<p class="mc-orig-center mc-orig-large">年龄 ≥ 13</p>
</div>

<h2>比较数值</h2>

<p class="mc-orig-center mc-orig-large">用<a href="https://www.mathsisfun.com/algebra/compare-numbers-10.html" target="_blank" rel="noopener">与 10 比较</a>来练习 &gt;、&lt; 和 =</p>
<p class="mc-orig-center mc-orig-large">在<a href="https://www.mathsisfun.com/equal-less-greater.html" target="_blank" rel="noopener">小于或大于</a>里了解更多关于不等式的知识</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1717&amp;site=1&amp;qs=1717_1718_1719_1720_3143_3144_3145_3146_3858_3859" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1718&amp;site=1&amp;qs=1717_1718_1719_1720_3143_3144_3145_3146_3858_3859" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1719&amp;site=1&amp;qs=1717_1718_1719_1720_3143_3144_3145_3146_3858_3859" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1720&amp;site=1&amp;qs=1717_1718_1719_1720_3143_3144_3145_3146_3858_3859" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3143&amp;site=1&amp;qs=1717_1718_1719_1720_3143_3144_3145_3146_3858_3859" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3144&amp;site=1&amp;qs=1717_1718_1719_1720_3143_3144_3145_3146_3858_3859" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3145&amp;site=1&amp;qs=1717_1718_1719_1720_3143_3144_3145_3146_3858_3859" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3146&amp;site=1&amp;qs=1717_1718_1719_1720_3143_3144_3145_3146_3858_3859" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3858&amp;site=1&amp;qs=1717_1718_1719_1720_3143_3144_3145_3146_3858_3859" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3859&amp;site=1&amp;qs=1717_1718_1719_1720_3143_3144_3145_3146_3858_3859" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/equal-less-greater.html" target="_blank" rel="noopener">小于或大于</a></li>
<li><a href="https://www.mathsisfun.com/algebra/compare-numbers.html" target="_blank" rel="noopener">比较数</a></li>
<li><a href="https://www.mathsisfun.com/algebra/inequality-solving.html" target="_blank" rel="noopener">解不等式</a></li>
<li><a href="https://www.mathsisfun.com/algebra/inequality-properties.html" target="_blank" rel="noopener">不等式的性质</a></li>
<li><a href="https://www.mathsisfun.com/algebra/inequality-questions-solving.html" target="_blank" rel="noopener">解不等式应用题</a></li>
<li><a href="https://www.mathsisfun.com/algebra/graphing-linear-inequalities.html" target="_blank" rel="noopener">画线性不等式的图像</a></li>
<li><a href="https://www.mathsisfun.com/data/inequality-grapher.html" target="_blank" rel="noopener">不等式绘图器</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 7 项先打开数学乐原文；其中「解不等式」本站已有对应主题页，可从课程目录进入。</p>
</div>
