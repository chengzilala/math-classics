---
id: algebraic-expressions
title: 用字母表示数
faithful: true
seo_title: "用字母表示数（代数入门）：什么数减 2 等于 4？图文讲解 + 在线练习"
section: algebra
chapter: algebra-basics
category: 代数
level: 初中
summary: "代数很好玩——我们会去解谜题！在代数里，我们用字母（通常是 x 或 y）代替空白方框，表示还不知道的数。"
interaction: algebra-expr
interaction_note: "拖动滑块改变字母的值，看式子的结果怎样跟着变化。"
examples:
  - question: "什么数减去 2 等于 4？用字母 x 表示这个数。"
    answer: "x = 6"
    note: "6 − 2 = 4，所以空白方框里的数是 6，写成 x − 2 = 4，解得 x = 6。"
  - question: "解 x + 5 = 12。"
    answer: "x = 7"
    note: "两边都减去 5：x + 5 − 5 = 12 − 5，得到 x + 0 = 7，所以 x = 7。"
  - question: "为什么用字母 x，而不用空方框？"
    answer: "写起来、说起来都更方便"
    note: "写「x」比画空方框容易；如果有好几个空方框，还能每个用一个不同的字母。"
  - question: "为了保持平衡，对等号一边做的事，另一边要怎么做？"
    answer: "也要做同样的事"
    note: "对等号一边做的事，必须对另一边也做，天平才能保持平衡。"
exercises:
  - kind: concept
    question: "在代数里，x − 2 = 4 中的字母 x 表示什么？"
    options:
      - "我们还不知道的数（未知数）"
      - "数字 2"
      - "减号"
      - "数字 0"
    answer: 0
    hint: "字母通常叫未知数或变量。"
    note: "字母（这里是 x）表示「我们还不知道这个数」，通常叫未知数或变量。"
  - kind: calc
    question: "解 x + 5 = 12，x 等于多少？"
    options:
      - "7"
      - "17"
      - "5"
      - "12"
    answer: 0
    hint: "两边都减去 5。"
    note: "x + 5 − 5 = 12 − 5，得到 x + 0 = 7，所以 x = 7。"
  - kind: transfer
    question: "要解 x − 2 = 4，我们在两边都加 2，因为加 2 是减 2 的什么？"
    options:
      - "相反运算"
      - "相同运算"
      - "平方运算"
      - "没有关系"
    answer: 0
    hint: "去掉一项，就用它的相反运算。"
    note: "加法是减法的相反运算；两边都加 2 得到 x + 0 = 6，所以 x = 6。"
checks:
  - label: "谜题的答案：6 − 2"
    value: "6 - 2"
    expect: "4"
  - label: "解 x + 5 = 12：12 − 5"
    value: "12 - 5"
    expect: "7"
  - label: "检验 x = 7：7 + 5"
    value: "7 + 5"
    expect: "12"
  - label: "解 x − 2 = 4：4 + 2"
    value: "4 + 2"
    expect: "6"
  - label: "两边同减 5 后：5 − 5"
    value: "5 - 5"
    expect: "0"
  - label: "x + 0 的结果：6 + 0"
    value: "6 + 0"
    expect: "6"
updated: "2026-12-16"
---

<p class="mc-orig-center"><i>代数很好玩——我们会去解谜题！</i></p>

<h2>一个谜题</h2>

<p>缺失的数字是多少？</p>
<div class="mc-orig-center" style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px;margin:12px 0;">
<div style="display:inline-block;width:40px;height:3rem;border:2px solid;vertical-align:middle;"></div>
<div style="display:inline-block;height:3rem;line-height:3rem;font-size:1.6rem;font-weight:bold;">−</div>
<div style="display:inline-block;height:3rem;line-height:3rem;font-size:1.6rem;font-weight:bold;">2</div>
<div style="display:inline-block;height:3rem;line-height:3rem;font-size:1.6rem;font-weight:bold;">=</div>
<div style="display:inline-block;height:3rem;line-height:3rem;font-size:1.6rem;font-weight:bold;">4</div>
</div>

<p>好了，答案是 6，对吧？因为 <b>6 − 2 <em>=</em> 4</b>。简单得很。</p>
<p>而在代数里，我们不用空白方框，我们用<b>字母</b>（通常是 x 或 y，但什么字母都行）。所以我们写成：</p>
<div class="mc-orig-center" style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px;margin:12px 0;">
<div style="display:inline-block;height:3rem;line-height:3rem;font-size:1.6rem;font-weight:bold;"><b><i>x</i></b></div>
<div style="display:inline-block;height:3rem;line-height:3rem;font-size:1.6rem;font-weight:bold;">−</div>
<div style="display:inline-block;height:3rem;line-height:3rem;font-size:1.6rem;font-weight:bold;">2</div>
<div style="display:inline-block;height:3rem;line-height:3rem;font-size:1.6rem;font-weight:bold;">=</div>
<div style="display:inline-block;height:3rem;line-height:3rem;font-size:1.6rem;font-weight:bold;">4</div>
</div>

<p>真的就这么简单。字母（这里是 x）只是表示「我们还不知道这个数」，通常叫做<b>未知数</b>或<b>变量</b>。</p>
<p>当我们解出来时，我们写成：</p>
<div class="mc-orig-center" style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px;margin:12px 0;">
<div style="display:inline-block;height:3rem;line-height:3rem;font-size:1.6rem;font-weight:bold;"><b><i>x</i></b></div>
<div style="display:inline-block;height:3rem;line-height:3rem;font-size:1.6rem;font-weight:bold;">=</div>
<div style="display:inline-block;height:3rem;line-height:3rem;font-size:1.6rem;font-weight:bold;">6</div>
</div>

<h2>为什么要用字母？</h2>

<p>因为：</p>
<ul class="mc-orig-list">
	<li>写「x」比画空方框更容易（说「x」也比说「空方框」更容易）</li>
	<li>如果有好几个空方框（好几个「未知数」），我们可以每个用一个不同的字母</li>
</ul>
<p>所以 <b><span class="mc-orig-larger">x</span></b> 就是比一个空方框更好。我们可不是想用它拼单词！</p>
<p>而且它不一定得是 <b><span class="mc-orig-larger">x</span></b>，也可以是 <b><span class="mc-orig-larger">y</span></b> 或 <b><span class="mc-orig-larger">w</span></b>……或者我们喜欢的任何字母或符号。</p>

<h2>怎么解</h2>

<p>代数就像一个谜题：我们从像「x − 2 <em>=</em> 4」这样的式子开始，想得到像「x <em>=</em> 6」这样的结果。</p>
<p>但不要只说「<i>显然</i> x = 6」，用这套简洁的分步方法：</p>
<ul>
	<li>想清楚<b>要去掉什么</b>才能得到「x <em>=</em> ……」</li>
	<li>用<b>做相反运算</b>的办法去掉它（加法是减法的相反运算）</li>
	<li><b>两边</b>都要做同样的运算</li>
</ul>
<p>这里有个例子：</p>
<div class="mc-orig-box-row" style="align-items:flex-start;">
<div class="mc-orig-box" style="min-width:110px;vertical-align:top;">
<p style="margin:0 0 4px;">我们要<br>
去掉<br>
「−2」</p>
<img src="/images/algebra/x24a.gif" alt="x − 2 = 4" height="42" width="114">
</div>
<div class="mc-orig-box" style="min-width:110px;vertical-align:top;">
<p style="margin:0 0 4px;">去掉它，就<b>做<br>
相反运算</b>，<br>
这里就是加 2</p>
<img src="/images/algebra/x24b.gif" alt="x − 2 = 4，在左边加 2" height="100" width="114">
</div>
<div class="mc-orig-box" style="min-width:110px;vertical-align:top;">
<p style="margin:0 0 4px;"><br>
两边<br>
<b>都做</b></p>
<img src="/images/algebra/x24c.gif" alt="x − 2 = 4，左边和右边都加 2" height="97" width="122">
</div>
<div class="mc-orig-box" style="min-width:110px;vertical-align:top;">
<p style="margin:0 0 4px;"><br>
<br>
就得到……</p>
<img src="/images/algebra/x24d.gif" alt="x + 0 就是 6" height="29" width="113">
</div>
<div class="mc-orig-box" style="min-width:110px;vertical-align:top;">
<p style="margin:0 0 4px;"><b><i><br>
<br>
解出来了！</i></b></p>
<img src="/images/algebra/x24e.gif" alt="x 是 6" height="29" width="77">
</div>
</div>

<h2>为什么要在两边都加 2？</h2>

<h3>为了「保持平衡」……</h3>

<div class="mc-orig-center" style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;">
<div class="mc-orig-box" style="min-width:200px;vertical-align:top;">
<table style="border:0;margin:auto;">
<tr><td>&nbsp;</td></tr>
<tr><td><img src="/images/algebra/balance-1.gif" alt="天平：x − 2 与 4 平衡" height="109" width="200"></td></tr>
<tr><td style="text-align:center;">平衡</td></tr>
</table>
</div>
<div class="mc-orig-box" style="min-width:200px;vertical-align:top;">
<table style="border:0;margin:auto;">
<tr><td style="text-align:left;">左边加 2</td></tr>
<tr><td><img src="/images/algebra/balance-2.gif" alt="不平衡：x − 2 + 2 与 4" height="107" width="200"></td></tr>
<tr><td><b>不平衡了！</b></td></tr>
</table>
</div>
<div class="mc-orig-box" style="min-width:200px;vertical-align:top;">
<table style="border:0;margin:auto;">
<tr><td style="text-align:right;">右边也加 2</td></tr>
<tr><td><img src="/images/algebra/balance-3.gif" alt="平衡：x − 2 + 2 与 4 + 2" height="109" width="200"></td></tr>
<tr><td style="text-align:center;">又平衡了</td></tr>
</table>
</div>
</div>

<div style="clear:both"></div>

<p class="mc-orig-center mc-orig-larger">为了保持平衡，我们对等号<b>一边</b>做的事，<br>
也必须对<b>另一边</b>做！</p>

<div class="mc-orig-activity">
<p><i>你可以在<a href="https://www.mathsisfun.com/algebra/add-subtract-balance.html" target="_blank" rel="noopener">代数天平动画</a>里自己试试。</i></p>
</div>

<h2>另一个谜题</h2>

<div class="mc-orig-example">
	<h3>例：解 x + 5 <em>=</em> 12</h3>

	<p>我们想让 <b>x</b> 单独待着，可是 <b>+5</b> 挡在那里。让我们做相反的运算把它去掉：两边都减去 5。</p>
	<div class="mc-orig-two">
		<div class="mc-orig-lt">从下式开始：</div><div class="mc-orig-rt">x + 5 <em>=</em> 12</div>
		<div class="mc-orig-lt">从<b>两边</b>都减去 5：</div><div class="mc-orig-rt">x + 5 <b>−5</b> <em>=</em> 12 <b>−5</b></div>
		<div class="mc-orig-lt">算一算 <b>5 − 5 <em>=</em> 0</b> 和 <b>12 − 5 <em>=</em> 7</b>：</div><div class="mc-orig-rt">x + 0 <em>=</em> 7</div>
		<div class="mc-orig-lt">也就是：</div><div class="mc-orig-rt"><b>x <em>=</em> 7</b></div>
		<div class="mc-orig-lt">&nbsp;</div><div class="mc-orig-rt"><b><i>解出来了！</i></b></div>
	</div>

	<p>（检查一下：<b>7 + 5 <em>=</em> 12</b> 吗？是的！）</p>
</div>

<h2>自己试一下</h2>

<p>现在用这份<a href="https://www.mathsisfun.com/worksheets/ws-algebra.html?steps=1&amp;n=10&amp;amin=2&amp;amax=9&amp;ops=a&amp;seed=5394" target="_blank" rel="noopener">简单代数练习单</a>练一练，然后核对你的答案。试着用我们这里展示的步骤，而不是只靠猜！</p>
<p>也试试下面的问题，然后继续学<a href="https://www.mathsisfun.com/algebra/introduction-multiply.html" target="_blank" rel="noopener">代数入门——乘法</a></p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1725&amp;site=1&amp;qs=1725_1726_1727_1728_3135_3136_3137_3138_3850_3851" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1726&amp;site=1&amp;qs=1725_1726_1727_1728_3135_3136_3137_3138_3850_3851" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1727&amp;site=1&amp;qs=1725_1726_1727_1728_3135_3136_3137_3138_3850_3851" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1728&amp;site=1&amp;qs=1725_1726_1727_1728_3135_3136_3137_3138_3850_3851" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3135&amp;site=1&amp;qs=1725_1726_1727_1728_3135_3136_3137_3138_3850_3851" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3136&amp;site=1&amp;qs=1725_1726_1727_1728_3135_3136_3137_3138_3850_3851" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3137&amp;site=1&amp;qs=1725_1726_1727_1728_3135_3136_3137_3138_3850_3851" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3138&amp;site=1&amp;qs=1725_1726_1727_1728_3135_3136_3137_3138_3850_3851" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3850&amp;site=1&amp;qs=1725_1726_1727_1728_3135_3136_3137_3138_3850_3851" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3851&amp;site=1&amp;qs=1725_1726_1727_1728_3135_3136_3137_3138_3850_3851" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/introduction-multiply.html" target="_blank" rel="noopener">代数入门——乘法</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 2 项先打开数学乐原文。</p>
</div>
