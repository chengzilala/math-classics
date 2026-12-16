---
id: radicals
title: 根式与化简
faithful: true
seo_title: "根式（Surd）是什么？√2、√4、∛27 能不能化简的图文讲解"
section: algebra
chapter: exponents-roots
category: 代数
level: 高中
summary: "当一个数没法化简到去掉平方根（或立方根等）时，它就是根式：√2 是根式，√4 = 2 不是根式。"
interaction: algebra-expr
interaction_note: "拖动代数式里的滑块，感受根式与有理数的关系。"
examples:
  - question: "√2 是根式吗？"
    answer: "是，因为没法再化简"
    note: "√2 = 1.4142135……，没法化简成不含根号的形式。"
  - question: "√4 是根式吗？"
    answer: "不是，因为它能化简成 2"
    note: "√4 = 2，是不含根号的整数。"
  - question: "∛27 能化简吗？"
    answer: "能，∛27 = 3"
    note: "3 × 3 × 3 = 27，所以 ∛27 = 3，不是根式。"
  - question: "√¼ 能化简吗？"
    answer: "能，√¼ = ½ = 0.5"
    note: "½ × ½ = ¼，所以它不是根式。"
exercises:
  - kind: concept
    question: "什么情况下一个数才是根式（surd）？"
    options:
      - 它是根，并且是无理数
      - 任何带根号的数都是根式
      - 它的小数能写完
    answer: 0
    hint: "能化简去掉根号的就不是根式。"
    note: "当它是根并且是无理数时，它才是根式。"
  - kind: calc
    question: "∛27 等于多少？"
    options:
      - "3"
      - "9"
      - "27"
      - "√3"
    answer: 0
    hint: "3 × 3 × 3 = 27。"
    note: "∛27 = 3，所以它不是根式。"
  - kind: transfer
    question: "下面哪一个不是根式？"
    options:
      - "√4"
      - "√2"
      - "√3"
      - "∛11"
    answer: 0
    hint: "看看哪个能化简成不带根号的数。"
    note: "√4 = 2 能化简，不是根式；√2、√3、∛11 都不能化简。"
checks:
  - label: 2 的平方根
    value: "sqrt(2)"
    expect: "sqrt(2)"
  - label: 2 的平方根的平方
    value: "sqrt(2)**2"
    expect: "2"
  - label: 4 的平方根
    value: "sqrt(4)"
    expect: "2"
  - label: 四分之一的平方根
    value: "sqrt(1/4)"
    expect: "0.5"
  - label: 27 的立方根
    value: "27**(1/3)"
    expect: "3"
  - label: 11 的立方根的立方
    value: "(11**(1/3))**3"
    expect: "11"
  - label: 3 的 5 次方根
    value: "(3**(1/5))**5"
    expect: "3"
  - label: 2 的平方根乘自己
    value: "sqrt(2)*sqrt(2)"
    expect: "2"
  - label: 3 的平方
    value: "3**2"
    expect: "9"
updated: "2026-12-16"
---

<p class="mc-orig-large">当我们没法把一个数化简到去掉平方根（或立方根等）时，它就是一个根式（surd）。</p>

<div class="mc-orig-example">
<h3>例子：<span style="font-size: 120%">√</span><span class="mc-orig-overline">2</span>（2 的平方根）没法再化简，所以它是一个<b>根式</b></h3>

</div>

<div class="mc-orig-example">
<h3>例子：<span style="font-size: 120%">√</span><span class="mc-orig-overline">4</span>（4 的平方根）<b>可以</b>化简（成 2），所以它<b>不是根式</b>！</h3>

</div>

<p>看看这些例子（包括立方根和一个 5 次方根）：</p>
<div class="mc-orig-simple-table">

<table style="border: 0; margin:auto;">
<tr style="text-align:center;">
<th scope="col">数</th>
<th scope="col">化简后</th>
<th scope="col">写成小数</th>
<th scope="col">是根式吗？</th>
</tr>
<tr style="text-align:center;">
<td><span style="font-size: 120%">√</span><span class="mc-orig-overline">2</span></td>
<td><span style="font-size: 120%">√</span><span class="mc-orig-overline">2</span></td>
<td>1.4142135……（等等）</td>
<td><b>根式</b></td>
</tr>
<tr style="text-align:center;">
<td><span style="font-size: 120%">√</span><span class="mc-orig-overline">3</span></td>
<td><span style="font-size: 120%">√</span><span class="mc-orig-overline">3</span></td>
<td>1.7320508……（等等）</td>
<td><b>根式</b></td>
</tr>
<tr style="text-align:center;">
<td><span style="font-size: 120%">√</span><span class="mc-orig-overline">4</span></td>
<td>2</td>
<td>2</td>
<td><i>不是根式</i></td>
</tr>
<tr style="text-align:center;">
<td><span style="font-size: 120%">√</span><span class="mc-orig-overline">¼</span></td>
<td>½</td>
<td>0.5</td>
<td><i>不是根式</i></td>
</tr>
<tr style="text-align:center;">
<td><sup>3</sup><span style="font-size: 120%">√</span><span class="mc-orig-overline">11</span></td>
<td><sup>3</sup><span style="font-size: 120%">√</span><span class="mc-orig-overline">11</span></td>
<td>2.2239800……（等等）</td>
<td><b>根式</b></td>
</tr>
<tr style="text-align:center;">
<td><sup>3</sup><span style="font-size: 120%">√</span><span class="mc-orig-overline">27</span></td>
<td>3</td>
<td>3</td>
<td><i>不是根式</i></td>
</tr>
<tr style="text-align:center;">
<td><sup>5</sup><span style="font-size: 120%">√</span><span class="mc-orig-overline">3</span></td>
<td><sup>5</sup><span style="font-size: 120%">√</span><span class="mc-orig-overline">3</span></td>
<td>1.2457309……（等等）</td>
<td><b>根式</b></td>
</tr>
</table><br>

</div>

<p>根式的小数会一直写下去、永不循环，它们也是<a href="https://www.mathsisfun.com/irrational-numbers.html" target="_blank" rel="noopener">无理数</a>。</p>
<p><br></p>
<div style="margin:20px 0;padding:10px 18px;border-left:4px solid hsl(214, 100%, 80%);background:hsl(214, 100%, 96%);border-radius:8px;">
<p>我们是怎么得到「surd」（根式）这个词的？</p>
<p>嗯，大约在公元 820 年，<i>al-Khwarizmi</i>（花拉子米，这位波斯人，也是「Algorithm」（算法）这个名字的来源）把无理数叫作「inaudible」……后来被翻译成拉丁语 <i><b>surdus</b></i>（「聋的」或「哑的」）</p>
<p>而现在 surd 表示<b>无理数的根</b>。</p>
</div>

<h2>结论</h2>

<div class="mc-orig-bigul">
<ul>
<li>当它是<b>根</b>并且是<b>无理数</b>时，它就是根式</li>
<li>但<b>不是所有</b>根都是根式</li>
</ul>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=2043&amp;site=1&amp;qs=2043_320_2044_3162_3163_3865_3866_3867_3868_3869" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=320&amp;site=1&amp;qs=2043_320_2044_3162_3163_3865_3866_3867_3868_3869" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2044&amp;site=1&amp;qs=2043_320_2044_3162_3163_3865_3866_3867_3868_3869" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3162&amp;site=1&amp;qs=2043_320_2044_3162_3163_3865_3866_3867_3868_3869" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3163&amp;site=1&amp;qs=2043_320_2044_3162_3163_3865_3866_3867_3868_3869" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3865&amp;site=1&amp;qs=2043_320_2044_3162_3163_3865_3866_3867_3868_3869" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3866&amp;site=1&amp;qs=2043_320_2044_3162_3163_3865_3866_3867_3868_3869" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3867&amp;site=1&amp;qs=2043_320_2044_3162_3163_3865_3866_3867_3868_3869" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3868&amp;site=1&amp;qs=2043_320_2044_3162_3163_3865_3866_3867_3868_3869" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3869&amp;site=1&amp;qs=2043_320_2044_3162_3163_3865_3866_3867_3868_3869" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/irrational-numbers.html" target="_blank" rel="noopener">无理数</a></li>
<li><a href="https://www.mathsisfun.com/square-root.html" target="_blank" rel="noopener">平方根</a></li>
<li><a href="https://www.mathsisfun.com/numbers/simplify-square-roots.html" target="_blank" rel="noopener">化简平方根</a></li>
<li><a href="https://www.mathsisfun.com/scientific-calculator.html" target="_blank" rel="noopener">科学计算器</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 4 项先打开数学乐原文。</p>
</div>
