---
id: rational-numbers
title: 有理数
faithful: true
seo_title: "有理数"
section: numbers
chapter: counting
category: 数
level: 小学
summary: 有理数可以由一个整数除以另一个整数得到，写成分数 p/q，其中 q 不能为零。
interaction: fractions-decimal
interaction_note: 拖动滑块自己造一个分数，看看它等于多少。
examples:
  - question: 例子：1.5 是有理数
    answer: "1.5 = 3/2"
    note: 3 和 2 都是整数，所以 1.5 是有理数。
  - question: 例子：5 写成 5/1
    answer: "5/1 = 5"
    note: 任何整数都可以写成分母是 1 的分数，所以都是有理数。
  - question: 例子：0.111… 写成 1/9
    answer: "1/9 = 0.111…"
    note: 它的小数最终进入循环模式，所以是有理数。
  - question: 例子：√2 不是有理数
    answer: "不能写成分数"
    note: 2 的平方根不能写成一个简单的分数，所以它是无理数。
exercises:
  - kind: concept
    question: 下面哪个数是有理数？
    options:
      - "√2"
      - "π"
      - "1.75"
      - "0.101001000…（不循环）"
    answer: 2
    hint: 看它能不能写成两个整数的比。
    note: 1.75 = 7/4，两个都是整数，所以是有理数；√2 和 π 是无理数。
  - kind: calc
    question: 55/100 等于多少？
    options:
      - "0.55"
      - "5.5"
      - "0.055"
      - "55"
    answer: 0
    hint: 把 55 除以 100，小数点向左移两位。
    note: 55/100 = 0.55，是有理数。
  - kind: transfer
    question: 为什么分数的分母不能是零？
    options:
      - 因为除以零没有定义
      - 因为零是偶数
      - 因为零没有因数
      - 因为零不是整数
    answer: 0
    hint: 想一想分东西时，能不能把东西分给零个人。
    note: 除以零是没有定义的，所以 q 不能等于零。
checks:
  - label: 1.5 写成 3/2
    value: "3 / 2"
    expect: "1.5"
  - label: 1.75 写成 7/4
    value: "7 / 4"
    expect: "1.75"
  - label: 1/1000 等于 0.001
    value: "1 / 1000"
    expect: "0.001"
  - label: 253/10 等于 25.3
    value: "253 / 10"
    expect: "25.3"
updated: "2026-12-16"
---

<p class="mc-orig-center">一个<b>有理数</b>可以由一个整数除以另一个整数得到。<br>
<i>（<a href="https://www.mathsisfun.com/whole-numbers.html" target="_blank" rel="noopener">整数</a>本身没有小数部分。）</i></p>

<div class="mc-orig-example">
<h3>例子：</h3>
<p><b>1.5 是有理数</b>，因为 <span class="mc-orig-larger">1.5 = <span class="mc-orig-f"><u>3</u><em>2</em></span></span>（3 和 2 都是整数）</p>
<p class="mc-orig-center"><img src="/images/numbers/rational.svg" alt="有理数 1.5 写成 2 分之 3" width="192" height="82"></p>
</div>

<p class="mc-orig-center mc-orig-larger">我们日常生活中用到的大多数数都是有理数。</p>
<p>你可以用下面的滑块自己造几个有理数：</p>

<div class="mc-mif-widget" data-mif-widget="rational-slider"></div>

<p>这里还有一些例子：</p>

<table class="mc-orig-simple-table">
<tr>
<th scope="col">数</th>
<th scope="col">写成分数</th>
<th scope="col">是有理数吗？</th>
</tr>
<tr>
<td>5</td>
<td>5/1</td>
<td>是</td>
</tr>
<tr>
<td>1.75</td>
<td>7/4</td>
<td>是</td>
</tr>
<tr>
<td>1000</td>
<td>1000/1</td>
<td>是</td>
</tr>
<tr>
<td>.001</td>
<td>1/1000</td>
<td>是</td>
</tr>
<tr>
<td>−0.1</td>
<td>−1/10</td>
<td>是</td>
</tr>
<tr>
<td>0.111...</td>
<td>1/9</td>
<td>是</td>
</tr>
<tr>
<td>√2<br>（2 的平方根）</td>
<td class="mc-orig-larger">？</td>
<td><b class="mc-orig-larger">不！</b></td>
</tr>
</table>

<p>哎呀！2 的平方根不能写成一个简单的分数！这样的数还有很多，而且因为它们是<b>非有理数</b>，所以被称为<a href="https://www.mathsisfun.com/irrational-numbers.html" target="_blank" rel="noopener">无理数</a>。</p>
<p>另一个著名的<b>无理数</b>是<a href="https://www.mathsisfun.com/numbers/pi.html" target="_blank" rel="noopener">圆周率 Pi（<span class="mc-orig-times">π</span>）</a>：</p>
<p class="mc-orig-center"><img src="/images/numbers/pi-irrational.svg" alt="圆周率符号 Pi 及其小数展开，说明它是无理数" width="322" height="79"></p>

## 小数

<div class="mc-orig-glow">
<p><b>有理数</b>的小数表示会<b>结束</b>，或者<b>最终进入循环模式</b>（例如 0.111…、0.1666… 或 0.037037…）。</p>
<p><b>无理数</b>的小数表示会永远继续下去，而且<b>不会进入循环模式</b>。</p>
</div>

## 有理数的正式定义

<p>更正式地说：</p>

<div class="mc-orig-def">
<p class="mc-orig-center"><i>有理数是可以写成 <b>p/q</b> 形式的数，<br>
其中 <b>p</b> 和 <b>q</b> 是<a href="https://www.mathsisfun.com/whole-numbers.html" target="_blank" rel="noopener">整数</a>，且 <b>q</b> 不等于零。</i></p>
</div>

<p>所以，有理数可以是：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>p</u><em>q</em></span></p>
<p class="mc-orig-center">其中 q 不是零。</p>
<p class="mc-orig-glow mc-orig-center">为什么 <b>q</b> 不能是零？因为<a href="https://www.mathsisfun.com/numbers/dividing-by-zero.html" target="_blank" rel="noopener">除以零</a>是没有定义的！</p>

### 例子：

<table class="mc-orig-simple-table">
<tr>
<th scope="col">p</th>
<th scope="col">q</th>
<th scope="col">p / q</th>
<th scope="col">=</th>
</tr>
<tr>
<td>1</td>
<td>1</td>
<td>1/1</td>
<td>1</td>
</tr>
<tr>
<td>1</td>
<td>2</td>
<td>1/2</td>
<td>0.5</td>
</tr>
<tr>
<td>55</td>
<td>100</td>
<td>55/100</td>
<td>0.55</td>
</tr>
<tr>
<td>1</td>
<td>1000</td>
<td>1/1000</td>
<td>0.001</td>
</tr>
<tr>
<td>253</td>
<td>10</td>
<td>253/10</td>
<td>25.3</td>
</tr>
<tr>
<td>7</td>
<td>0</td>
<td>7/0</td>
<td><b>不！「q」不能是零！</b></td>
</tr>
</table>

<p>只要记住：q 不能是零。</p>

## 使用有理数

<table style="border: 0;">
<tr>
<td><img src="/images/arithmetic.jpg" alt="加、减、乘、除的符号" width="90" height="74"></td>
<td>
<p>觉得处理「p/q」这种形式很棘手？别担心！我们有一份指南，让有理数的运算变得轻松又有趣：</p>
<p class="mc-orig-center"><a href="https://www.mathsisfun.com/algebra/rational-numbers-operations.html" target="_blank" rel="noopener">有理数的加、减、乘、除</a></p>
</td>
</tr>
</table>

<div class="mc-orig-fun">
<h3>有趣的事实……</h3>
<p>古希腊数学家<i><b>毕达哥拉斯</b></i>相信所有数都是有理数，但他的一名学生<i><b>希帕索斯</b></i>证明了（据推测是用几何方法）你<b>不能</b>把 2 的平方根写成分数，所以它是<i>无理数</i>。</p>
<p>但毕达哥拉斯的追随者无法接受无理数的存在，据说希帕索斯因此被淹死在海里，作为众神的惩罚！</p>
</div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1667&amp;site=1&amp;qs=1667_1668_3984_3983_5347_9002_9072_9000_9001_9071" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1668&amp;site=1&amp;qs=1667_1668_3984_3983_5347_9002_9072_9000_9001_9071" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3984&amp;site=1&amp;qs=1667_1668_3984_3983_5347_9002_9072_9000_9001_9071" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3983&amp;site=1&amp;qs=1667_1668_3984_3983_5347_9002_9072_9000_9001_9071" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5347&amp;site=1&amp;qs=1667_1668_3984_3983_5347_9002_9072_9000_9001_9071" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9002&amp;site=1&amp;qs=1667_1668_3984_3983_5347_9002_9072_9000_9001_9071" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9072&amp;site=1&amp;qs=1667_1668_3984_3983_5347_9002_9072_9000_9001_9071" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9000&amp;site=1&amp;qs=1667_1668_3984_3983_5347_9002_9072_9000_9001_9071" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9001&amp;site=1&amp;qs=1667_1668_3984_3983_5347_9002_9072_9000_9001_9071" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9071&amp;site=1&amp;qs=1667_1668_3984_3983_5347_9002_9072_9000_9001_9071" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/irrational-numbers.html" target="_blank" rel="noopener">无理数</a></li>
<li><a href="https://www.mathsisfun.com/scientific-calculator.html" target="_blank" rel="noopener">科学计算器</a></li>
<li><a href="/topics/numbers/">数索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/numbers/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。「无理数」「科学计算器」本站尚未收录，先打开数学乐原文；「数索引」进本站对应课程目录（旁附原文链接）。</p>
</div>
