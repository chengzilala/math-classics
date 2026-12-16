---
id: like-terms
title: 合并同类项
faithful: true
seo_title: "合并同类项是什么意思？同类项与非同类项的判断、合并方法图文讲解 + 在线练习"
section: algebra
chapter: algebra-basics
category: 代数
level: 初中
summary: "同类项就是所含字母（以及它们的指数，比如 x² 里的 2）都相同的项；也就是说，彼此「相像」的项。"
interaction: algebra-expr
interaction_note: "拖动滑块改变字母的值，看合并同类项前后的式子值是否一样。"
examples:
  - question: "7x、x、−2x 是同类项吗？"
    answer: "是"
    note: "它们的字母都是 x，所以是同类项；系数可以不同。"
  - question: "2x、2x²、2y、2xy 是同类项吗？"
    answer: "不是（非同类项）"
    note: "因为 x、x²、y 和 xy 都不相同。"
  - question: "7x + x 合并同类项等于多少？"
    answer: "8x"
    note: "7x 与 x 是同类项，把它们加起来得到 8x。"
  - question: "化简 4x³ + 3x² − 7 − x² + 2。"
    answer: "4x³ + 2x² − 5"
    note: "合并同类项：(4x³) + (3x² − x²) + (2 − 7) = 4x³ + 2x² − 5。"
exercises:
  - kind: concept
    question: "下面哪一组是同类项？"
    options:
      - "7x 和 −2x"
      - "2x 和 2x²"
      - "3y 和 3xy"
      - "5y 和 12y²"
    answer: 0
    hint: "字母和它们的指数都相同的项才是同类项。"
    note: "7x 和 −2x 的字母都是 x，指数也相同，是同类项。"
  - kind: calc
    question: "7x + x 合并同类项等于多少？"
    options:
      - "8x"
      - "7x²"
      - "8x²"
      - "7"
    answer: 0
    hint: "同类项直接把系数相加。"
    note: "7x + x = 8x。"
  - kind: transfer
    question: "化简 4x³ + 3x² − 7 − x² + 2，结果是？"
    options:
      - "4x³ + 2x² − 5"
      - "4x³ + 4x² − 5"
      - "4x³ + 2x² − 9"
      - "7x³ − 5"
    answer: 0
    hint: "先分别放在一起：4x³、(3x² − x²)、(2 − 7)。"
    note: "4x³ + (3x² − x²) + (2 − 7) = 4x³ + 2x² − 5。"
checks:
  - label: "7x + x 合并后的系数"
    value: "7 + 1"
    expect: "8"
  - label: "3x² − x² 合并后的系数"
    value: "3 - 1"
    expect: "2"
  - label: "常数项 2 − 7"
    value: "2 - 7"
    expect: "-5"
  - label: "x = 1 时原式的值"
    value: "4*1**3 + 3*1**2 - 7 - 1**2 + 2"
    expect: "1"
  - label: "x = 1 时合并后式子的值"
    value: "4*1**3 + 2*1**2 - 5"
    expect: "1"
  - label: "x = 2 时原式的值"
    value: "4*2**3 + 3*2**2 - 7 - 2**2 + 2"
    expect: "35"
  - label: "x = 2 时合并后式子的值"
    value: "4*2**3 + 2*2**2 - 5"
    expect: "35"
updated: "2026-12-16"
---

<div class="mc-orig-video">
<iframe src="https://www.youtube.com/embed/BXHum43XtfE" title="合并同类项" loading="lazy" allowfullscreen></iframe>
</div>

<div class="mc-orig-center"><img src="/images/algebra/expression-term.svg" alt="项" height="136" width="196"></div>
<p>「同类项」就是所含字母（以及它们的<a href="https://www.mathsisfun.com/exponent.html" target="_blank" rel="noopener">指数</a>，比如 x<sup>2</sup> 里的 2）相同的<b>项</b>。</p>
<p>也就是说，彼此「相像」的项。</p>
<p>注意：<b>系数</b>（你乘的那个数，比如 5x 里的「5」）可以不同。</p>

<div class="mc-orig-example">
	<h3>例：</h3>

	<div class="mc-orig-box-row mc-orig-larger" style="gap: 1rem;">
	<div class="mc-orig-box">7<b>x</b></div>
<div class="mc-orig-box"><b>x</b></div>
<div class="mc-orig-box">−2<b>x</b></div>
</div>

<p>它们都是<b>同类项</b>，因为字母都是 <b>x</b></p>
</div>

<div class="mc-orig-example">
	<h3>例：</h3>

	<div class="mc-orig-box-row mc-orig-larger">
	<div class="mc-orig-box">(1/3)<b>xy<sup>2</sup></b></div>
<div class="mc-orig-box">−2<b>xy<sup>2</sup></b></div>
<div class="mc-orig-box">6<b>xy<sup>2</sup></b></div>
<div class="mc-orig-box"><b>xy<sup>2</sup></b>/2</div>
</div>

<p>它们都是<b>同类项</b>，因为字母都是 <b>xy<sup>2</sup></b></p>
</div>

<h2>非同类项</h2>

<p>如果它们不是同类项，就叫「<b>非同类项</b>」：</p>

<div class="mc-orig-example">
	<h3>例：这些都是<b>非同类项</b>，因为字母和/或它们的指数不同：</h3><br>

	<div class="mc-orig-box-row mc-orig-larger">
	<div class="mc-orig-box">2<b style="color:blue;">x</b></div>
<div class="mc-orig-box">2<b style="color:red;">x<sup>2</sup></b></div>
<div class="mc-orig-box">2<b style="color:green;">y</b></div>
<div class="mc-orig-box">2<b style="color:orange;">xy</b></div>
</div>

<p>因为 <b>x</b>、<b>x<sup>2</sup></b>、<b>y</b> 和 <b>xy</b> 都不相同</p>
</div>

<div class="mc-orig-example">
	<h3>例：这些也是<b>非同类项</b></h3><br>

	<div class="mc-orig-box-row mc-orig-larger">
	<div class="mc-orig-box">−3xy</div>
<div class="mc-orig-box">−3y</div>
<div class="mc-orig-box">12y<sup>2</sup></div>
</div>

<p>因为 <b>xy</b>、<b>y</b> 和 <b>y<sup>2</sup></b> 都不相同</p>
</div>

<h2>合并同类项</h2>

<p>你可以把<b>同类项</b>加起来，合并成一项：</p>

<div class="mc-orig-example">
	<h3>例：7<b>x</b> + <b>x</b></h3>

	<p>它们都是<b>同类项</b>，所以直接把它们加起来就行：</p>
	<p class="mc-orig-center mc-orig-larger">7<b>x</b> + <b>x</b> = 8<b>x</b></p>
</div>

<div class="mc-orig-fun">

<h3>顺便说一句……为什么不写成「1x」？</h3>

<p>写成 <b>x</b> 更简单，而且太常见了，写「1x」反而看着奇怪。</p>
</div>
<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
	<h3>例：4<b>x<sup>3</sup></b> + 3<b>x<sup>2</sup></b> − 7 − <b>x<sup>2</sup></b> + 2</h3>

	<p>其中有些项是<b>同类项</b>。</p>
	<p>把<b>同类项</b>放在一起：</p>
	<p class="mc-orig-center">(4<b>x<sup>3</sup></b>) + (3<b>x<sup>2</sup></b> − <b>x<sup>2</sup></b>) + (2 − 7)</p>
	<p>然后合并<b>同类项</b>：</p>
	<p class="mc-orig-center">4<b>x<sup>3</sup></b> + 2<b>x<sup>2</sup></b> − 5</p>
	<p>完成了！</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-center"> <img src="/images/sage/sage-balls-frisbees.avif" alt="Sage 和一堆同类的东西" height="227" width="300"><br>
Sage 和一堆同类的东西</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=2051&amp;site=1&amp;qs=2051_2052_5498_5499_5500_2053_2054_5520_5521_5522" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2052&amp;site=1&amp;qs=2051_2052_5498_5499_5500_2053_2054_5520_5521_5522" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5498&amp;site=1&amp;qs=2051_2052_5498_5499_5500_2053_2054_5520_5521_5522" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5499&amp;site=1&amp;qs=2051_2052_5498_5499_5500_2053_2054_5520_5521_5522" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5500&amp;site=1&amp;qs=2051_2052_5498_5499_5500_2053_2054_5520_5521_5522" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2053&amp;site=1&amp;qs=2051_2052_5498_5499_5500_2053_2054_5520_5521_5522" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2054&amp;site=1&amp;qs=2051_2052_5498_5499_5500_2053_2054_5520_5521_5522" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5520&amp;site=1&amp;qs=2051_2052_5498_5499_5500_2053_2054_5520_5521_5522" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5521&amp;site=1&amp;qs=2051_2052_5498_5499_5500_2053_2054_5520_5521_5522" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5522&amp;site=1&amp;qs=2051_2052_5498_5499_5500_2053_2054_5520_5521_5522" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/introduction.html" target="_blank" rel="noopener">代数入门</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 2 项先打开数学乐原文；其中「用字母表示数」本站已有对应主题页，可从课程目录进入。</p>
</div>
