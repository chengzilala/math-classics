---
id: adding-fractions
title: 分数加减
faithful: true
seo_title: "分数加减法怎么算？通分、约分图文讲解 + 在线练习"
section: numbers
chapter: fractions
category: 数
level: 小学
summary: 分母相同，分子直接加减；分母不同，先通分成同样大小的份，再加减。
interaction: fraction-sum
interaction_note: 拖动两条色条改变分子：分母相同时分子直接加，分母不同时先看它怎么通分。
examples:
  - question: 1/4 + 1/4 等于多少？
    answer: 1/2
    note: 分母不变，分子 1 + 1 = 2，得到 2/4，约成 1/2。
  - question: 3/8 + 1/8 等于多少？
    answer: 1/2
    note: 3 + 1 = 4，得到 4/8，约成 1/2。
  - question: 3/4 + 1/8 等于多少？
    answer: 7/8
    note: 先把 3/4 通分成 6/8，6/8 + 1/8 = 7/8。
  - question: 7/8 − 1/2 等于多少？
    answer: 3/8
    note: 1/2 通分成 4/8，7/8 − 4/8 = 3/8。
exercises:
  - kind: concept
    question: 1/4 + 1/4 时，分母 4 要怎么处理？
    options:
      - 分母不变，只加分子
      - 分母也相加，得到 2/8
      - 分母变成 4 × 4 = 16
    answer: 0
    hint: 分母说的是「分成几份」，份的大小没变，份数才变。
    note: 分母只定「每一份多大」，所以分母不变，分子相加。
  - kind: calc
    question: 3/4 + 1/8 等于多少？
    options:
      - 7/8
      - 4/12
      - 1/2
      - 5/8
    answer: 0
    hint: 先把 3/4 通分成分母 8。
    note: 3/4 = 6/8，6/8 + 1/8 = 7/8。
  - kind: transfer
    question: 7/8 − 1/2 等于多少？
    options:
      - 3/8
      - 6/8
      - 1/8
      - 3/2
    answer: 0
    hint: 减法同样要先通分。
    note: 1/2 = 4/8，7/8 − 4/8 = 3/8，减完记得看能不能约分。
checks:
  - label: 同分母相加
    value: "1/4 + 1/4"
    expect: "1/2"
  - label: 3/8 加 1/8
    value: "3/8 + 1/8"
    expect: "1/2"
  - label: 通分后相加
    value: "3/4 + 1/8"
    expect: "7/8"
  - label: 通分后相减
    value: "7/8 - 1/2"
    expect: "3/8"
updated: "2026-12-16"
order: 4
---

<div class="mc-orig-video">
<iframe src="https://www.youtube.com/embed/PGSG8gJWt1g" title="分数相加" loading="lazy" allowfullscreen></iframe>
</div>

<div class="mc-orig-def">
<p class="mc-orig-float-rt"><img src="/numbers/images/fraction.svg" alt="图：圆被分成 4 份，其中 3 份涂色" height="107" width="320"></p>
<p>像 <span class="mc-orig-larger"><span class="mc-orig-f"><u>3</u><em>4</em></span></span> 这样的分数，表示整体被分成 4 份，我们有其中的 3 份。</p>
</div>

### 分数相加有三个简单步骤：

<div class="mc-orig-bigul">
<ul>
<li>第 1 步：确保下面的数（<b>分母</b>）相同</li>
<li>第 2 步：把上面的数（<b>分子</b>）相加，把答案写在<b>分母</b>上</li>
<li>第 3 步：化简分数（如果可能）</li>
</ul>
</div>

<h2>例子：</h2>

<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>4</em></span> + <span class="mc-orig-f"><u>1</u><em>4</em></span></p>

<p><b>第 1 步</b>。下面的数（分母）已经相同了。直接进入第 2 步。</p>
<p><b>第 2 步</b>。把上面的数相加，把答案写在相同的分母上：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>4</em></span> + <span class="mc-orig-f"><u>1</u><em>4</em></span> = <span class="mc-orig-f"><u>1 + 1</u><em>4</em></span> = <span class="mc-orig-f"><u>2</u><em>4</em></span></p>

<p><b>第 3 步</b>。化简分数：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>2</u><em>4</em></span> = <span class="mc-orig-f"><u>1</u><em>2</em></span></p>
<p>用图表示就像这样：</p>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-f"><u>1</u><em>4</em></span></td>
<td>+</td>
<td><span class="mc-orig-f"><u>1</u><em>4</em></span></td>
<td>=</td>
<td><span class="mc-orig-f"><u>2</u><em>4</em></span></td>
<td>=</td>
<td><span class="mc-orig-f"><u>1</u><em>2</em></span></td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-1-4.svg" alt="1/4" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-1-4.svg" alt="1/4" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-2-4.svg" alt="2/4" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-1-2.svg" alt="1/2" height="90" width="90"></td>
</tr>
</table>

<p class="mc-orig-center">……而且你看到 <span class="mc-orig-f"><u>2</u><em>4</em></span> 用 <span class="mc-orig-f"><u>1</u><em>2</em></span> 表示更简单了吗？（见<a href="https://www.mathsisfun.com/equivalent_fractions.html" target="_blank" rel="noopener">等值分数</a>。）</p>
<div class="mc-orig-gap"></div>

<h2>例子：</h2>

<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>3</em></span> + <span class="mc-orig-f"><u>1</u><em>6</em></span></p>

<p><b>第 1 步</b>：下面的数不一样。看到切片大小不一样了吗？</p>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-f"><u>1</u><em>3</em></span></td>
<td>+</td>
<td><span class="mc-orig-f"><u>1</u><em>6</em></span></td>
<td>=</td>
<td>?</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-1-3.svg" alt="1/3" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-1-6.svg" alt="1/6" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-huh.svg" alt="切片大小不同的披萨上面有个问号" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-blank.svg" alt="空白" height="90" width="90"></td>
</tr>
</table>

<p>在继续之前，我们需要让它们变得相同，因为这样<b>不能</b>相加。</p>
<p>数字「6」是「3」的两倍，所以要让下面的数相同，我们可以把第一个分数的上边和下边同时乘 <b>2</b>，像这样：</p>

<table class="mc-orig-table-plain">
<tr>
<td class="mc-orig-large mc-orig-center">× 2</td>
</tr>
<tr>
<td><img src="/images/style/arrow-rt-over.svg" alt="右上方箭头" height="30" width="79"></td>
</tr>
</table>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-f"><u>1</u><em>3</em></span></td>
<td><b>&nbsp;&nbsp;=&nbsp;&nbsp;</b></td>
<td><span class="mc-orig-f"><u>2</u><em>6</em></span></td>
</tr>
</table>

<table class="mc-orig-table-plain">
<tr>
<td><img src="/images/style/arrow-rt-under.svg" alt="右下方箭头" height="30" width="79"></td>
</tr>
<tr>
<td class="mc-orig-large mc-orig-center">× 2</td>
</tr>
</table>

<p class="mc-orig-center mc-orig-large">重要：把<b>上边和下边</b>同时乘相同的数，<br>
分数的值才保持不变</p>
<p>现在两个分数下面的数相同了（都是「6」），题目看起来就像这样：</p>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-f"><u>2</u><em>6</em></span></td>
<td>+</td>
<td><span class="mc-orig-f"><u>1</u><em>6</em></span></td>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-2-6.svg" alt="2/6" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-1-6.svg" alt="1/6" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-blank.svg" alt="空白" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-blank.svg" alt="空白" height="90" width="90"></td>
</tr>
</table>

<p>下面的数现在相同了，所以可以进入第 2 步。</p>
<div class="mc-orig-gap"></div>
<p><b>第 2 步</b>：把上面的数相加，写在相同的分母上：</p>
<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>2</u><em>6</em></span> + <span class="mc-orig-f"><u>1</u><em>6</em></span> = <span class="mc-orig-f"><u>2 + 1</u><em>6</em></span> = <span class="mc-orig-f"><u>3</u><em>6</em></span></p>
<p>用图表示就像这样：</p>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-f"><u>2</u><em>6</em></span></td>
<td>+</td>
<td><span class="mc-orig-f"><u>1</u><em>6</em></span></td>
<td>=</td>
<td><span class="mc-orig-f"><u>3</u><em>6</em></span></td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-2-6.svg" alt="2/6" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-1-6.svg" alt="1/6" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-3-6.svg" alt="3/6" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-blank.svg" alt="空白" height="90" width="90"></td>
</tr>
</table>
<p><br></p>
<p><b>第 3 步</b>：化简分数：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>3</u><em>6</em></span> = <span class="mc-orig-f"><u>1</u><em>2</em></span></p>
<div class="mc-orig-gap"></div>
<p>用图表示，整个答案就像这样：</p>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-f"><u>2</u><em>6</em></span></td>
<td>+</td>
<td><span class="mc-orig-f"><u>1</u><em>6</em></span></td>
<td>=</td>
<td><span class="mc-orig-f"><u>3</u><em>6</em></span></td>
<td>=</td>
<td><span class="mc-orig-f"><u>1</u><em>2</em></span></td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-2-6.svg" alt="2/6" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-1-6.svg" alt="1/6" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-3-6.svg" alt="3/6" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-1-2.svg" alt="1/2" height="90" width="90"></td>
</tr>
</table>
<div class="mc-orig-gap"></div>

### 用笔和纸

<p>下面是用笔和纸来做的方法（按播放按钮）：</p>

<div class="mc-mif-widget" data-mif-widget="pen-paper" data-pen="add"></div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-simple-table">
<table style="border: 0; margin: auto;">
<tr>
<td><a href="https://www.mathsisfun.com/numbers/fractions-addition-animation.html" target="_blank" rel="noopener"><img src="/numbers/images/adding-fractions-thumb.gif" alt="分数加法缩略图" height="114" width="150"></a></td>
<td>&nbsp;</td>
<td>
<h3>来玩玩！</h3>
<p>试试<a href="https://www.mathsisfun.com/numbers/fractions-addition-animation.html" target="_blank" rel="noopener">分数加法图解</a>。</p>
</td>
</tr>
</table>
</div>

<h2>帮助记忆的口诀</h2>

<p class="mc-orig-center mc-orig-large"><i><span class="mc-orig-times">♫</span> 「如果相加或相减是你的目标，<br>
下面的数必须相同！</i><i><br>
<span class="mc-orig-times">♫</span> 「变下边，用乘或除，<br>
但同样的操作也要用在上边，</i><i><br>
<span class="mc-orig-times">♫</span> 「别忘了化简，<br>
在说再见之前」</i></p>

<h2>例子：</h2>

<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>3</em></span> + <span class="mc-orig-f"><u>1</u><em>5</em></span></p>
<p>同样，下面的数不一样（切片大小不同）！</p>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-f"><u>1</u><em>3</em></span></td>
<td>+</td>
<td><span class="mc-orig-f"><u>1</u><em>5</em></span></td>
<td>=</td>
<td>?</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-1-3.svg" alt="1/3" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-1-5.svg" alt="1/5" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-huh.svg" alt="切片大小不同的披萨上面有个问号" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-blank.svg" alt="空白" height="90" width="90"></td>
</tr>
</table>

<p>但让我们试试把它们分成更小的份，<b>让每一份大小相同</b>：</p>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-f"><u>5</u><em>15</em></span></td>
<td>+</td>
<td><span class="mc-orig-f"><u>3</u><em>15</em></span></td>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-5-15.svg" alt="5/15" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-3-15.svg" alt="3/15" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-blank.svg" alt="空白" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-blank.svg" alt="空白" height="90" width="90"></td>
</tr>
</table>

<p>第一个分数：上边和下边同时乘 5，得到 <span class="mc-orig-f"><u>5</u><em>15</em></span>：</p>

<table class="mc-orig-table-plain">
<tr>
<td class="mc-orig-larger mc-orig-center">× 5</td>
</tr>
<tr>
<td><img src="/images/style/arrow-rt-over.svg" alt="右上方箭头" height="30" width="79"></td>
</tr>
</table>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-f"><u>1</u><em>3</em></span></td>
<td><b>&nbsp;&nbsp;=&nbsp;&nbsp;</b></td>
<td><span class="mc-orig-f"><u>5</u><em>15</em></span></td>
</tr>
</table>

<table class="mc-orig-table-plain">
<tr>
<td><img src="/images/style/arrow-rt-under.svg" alt="右下方箭头" height="30" width="79"></td>
</tr>
<tr>
<td class="mc-orig-larger mc-orig-center">× 5</td>
</tr>
</table>

<p>第二个分数：上边和下边同时乘 3，得到 <span class="mc-orig-f"><u>3</u><em>15</em></span>：</p>

<table class="mc-orig-table-plain">
<tr>
<td class="mc-orig-larger mc-orig-center">× 3</td>
</tr>
<tr>
<td><img src="/images/style/arrow-rt-over.svg" alt="右上方箭头" height="30" width="79"></td>
</tr>
</table>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-f"><u>1</u><em>5</em></span></td>
<td><b>&nbsp;&nbsp;=&nbsp;&nbsp;</b></td>
<td><span class="mc-orig-f"><u>3</u><em>15</em></span></td>
</tr>
</table>

<table class="mc-orig-table-plain">
<tr>
<td><img src="/images/style/arrow-rt-under.svg" alt="右下方箭头" height="30" width="79"></td>
</tr>
<tr>
<td class="mc-orig-larger mc-orig-center">× 3</td>
</tr>
</table>

<p>下面的数现在相同了，所以我们可以继续把上面的数相加：</p>

<table class="mc-orig-table-plain">
<tr>
<td><span class="mc-orig-f"><u>5</u><em>15</em></span></td>
<td>+</td>
<td><span class="mc-orig-f"><u>3</u><em>15</em></span></td>
<td>=</td>
<td><span class="mc-orig-f"><u>8</u><em>15</em></span></td>
<td>&nbsp;</td>
<td>&nbsp;</td>
</tr>
<tr>
<td><img src="/images/fractions/pizza-5-15.svg" alt="5/15" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-3-15.svg" alt="3/15" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-8-15.svg" alt="8/15" height="90" width="90"></td>
<td class="mc-orig-larger">&nbsp;</td>
<td><img src="/images/fractions/pizza-blank.svg" alt="空白" height="90" width="90"></td>
</tr>
</table>

<p>结果已经是最简了，所以这就是答案：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>3</em></span> + <span class="mc-orig-f"><u>1</u><em>5</em></span> = <span class="mc-orig-f"><u>8</u><em>15</em></span></p>

<h2>让分母相同</h2>

<p>在前面的例子里，我们怎么知道要把它们切成十五分之一，好让分母相同呢？我们只是把两个分母相乘（3 × 5 = 15）。</p>
<p>在这里了解让分母相同的两种主要方法：</p>
<ul>
<li><a href="https://www.mathsisfun.com/numbers/common-denominator.html" target="_blank" rel="noopener">公分母法</a>，或者</li>
<li><a href="https://www.mathsisfun.com/least-common-denominator.html" target="_blank" rel="noopener">最小公分母法</a></li>
</ul>
<p>两种都行，用你喜欢的那个！</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/cupcakes.jpg" alt="撒了糖粒的糖霜纸杯蛋糕" height="117" width="185"></p>

<h3>例子：纸杯蛋糕</h3>

<p>你想做纸杯蛋糕来卖：</p>
<ul>
<li>一位朋友能提供原料，条件是把销售额的 <span class="mc-orig-f"><u>1</u><em>3</em></span> 给他</li>
<li>而市集摊位要花销售额的 <span class="mc-orig-f"><u>1</u><em>4</em></span></li>
</ul>
<p>总共是多少？</p>
<div class="mc-orig-gap"></div>
<p>我们需要把 <span class="mc-orig-f"><u>1</u><em>3</em></span> 和 <span class="mc-orig-f"><u>1</u><em>4</em></span> 相加：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>1</u><em>3</em></span> + <span class="mc-orig-f"><u>1</u><em>4</em></span> = <span class="mc-orig-f"><u>?</u><em>?</em></span></p>
<p><b>先</b>让下面的数（分母）相同。</p>
<p>把 <span class="mc-orig-f"><u>1</u><em>3</em></span> 的上边和下边同时乘 <b>4</b>：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>1×4</u><em>3×4</em></span> + <span class="mc-orig-f"><u>1</u><em>4</em></span> = <span class="mc-orig-f"><u>?</u><em>?</em></span></p>
<p>再把 <span class="mc-orig-f"><u>1</u><em>4</em></span> 的上边和下边同时乘 <b>3</b>：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>1×4</u><em>3×4</em></span> + <span class="mc-orig-f"><u>1×3</u><em>4×3</em></span> = <span class="mc-orig-f"><u>?</u><em>?</em></span></p>
<p><b>现在</b>做计算：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>4</u><em>12</em></span> + <span class="mc-orig-f"><u>3</u><em>12</em></span> = <span class="mc-orig-f"><u>4+3</u><em>12</em></span> = <span class="mc-orig-f"><u>7</u><em>12</em></span></p>
<div class="mc-orig-gap"></div>
<p>答案：销售额的 <span class="mc-orig-f"><u>7</u><em>12</em></span> 用于原料和摊位成本。</p>
</div>

<div class="mc-orig-gap"></div>

<h2>带分数相加</h2>

<p>我们有一篇专门的（更进阶的）页面：<a href="https://www.mathsisfun.com/numbers/fractions-mixed-addition.html" target="_blank" rel="noopener">带分数相加</a>。</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=930&amp;site=1&amp;qs=930_931_1399_932_1400_933_1401_1402_3564_3565" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=931&amp;site=1&amp;qs=930_931_1399_932_1400_933_1401_1402_3564_3565" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1399&amp;site=1&amp;qs=930_931_1399_932_1400_933_1401_1402_3564_3565" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=932&amp;site=1&amp;qs=930_931_1399_932_1400_933_1401_1402_3564_3565" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1400&amp;site=1&amp;qs=930_931_1399_932_1400_933_1401_1402_3564_3565" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=933&amp;site=1&amp;qs=930_931_1399_932_1400_933_1401_1402_3564_3565" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1401&amp;site=1&amp;qs=930_931_1399_932_1400_933_1401_1402_3564_3565" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1402&amp;site=1&amp;qs=930_931_1399_932_1400_933_1401_1402_3564_3565" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3564&amp;site=1&amp;qs=930_931_1399_932_1400_933_1401_1402_3564_3565" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3565&amp;site=1&amp;qs=930_931_1399_932_1400_933_1401_1402_3564_3565" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/fractions.html" target="_blank" rel="noopener">分数入门</a></li>
<li><a href="https://www.mathsisfun.com/simplifying-fractions.html" target="_blank" rel="noopener">约分与最简分数</a></li>
<li><a href="https://www.mathsisfun.com/equivalent_fractions.html" target="_blank" rel="noopener">等值分数</a></li>
<li><a href="https://www.mathsisfun.com/least-common-multiple.html" target="_blank" rel="noopener">最小公倍数</a></li>
<li><a href="https://www.mathsisfun.com/least-common-multiple-tool.html" target="_blank" rel="noopener">最小公倍数工具</a></li>
<li><a href="https://www.mathsisfun.com/least-common-denominator.html" target="_blank" rel="noopener">最小公分母</a></li>
<li><a href="https://www.mathsisfun.com/fractions_subtraction.html" target="_blank" rel="noopener">分数相减</a></li>
<li><a href="https://www.mathsisfun.com/fractions_multiplication.html" target="_blank" rel="noopener">分数相乘</a></li>
<li><a href="https://www.mathsisfun.com/fractions_division.html" target="_blank" rel="noopener">分数相除</a></li>
<li><a href="https://www.mathsisfun.com/fractions-menu.html" target="_blank" rel="noopener">分数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 10 项先打开数学乐原文；其中「分数入门」「约分与最简分数」「等值分数」「分数相乘」本站已有对应主题页，可从课程目录进入。</p>
</div>
