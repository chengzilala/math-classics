---
id: rounding
title: 四舍五入与有效数字
faithful: true
seo_title: "四舍五入与有效数字"
section: numbers
chapter: decimals
category: 数
level: 小学
summary: 四舍五入是把数变简单但保持接近原值：要保留的最后一位的下一位小于 5 就舍去，5 或更大就进 1。
interaction: decimal-place
interaction_note: 输入数字和有效数字位数，看四舍五入后的结果。
examples:
  - question: "例子：73 四舍五入到最近的十位是 70"
    answer: "70"
    note: 73 离 70 比离 80 更近；但 76 会向上进到 80。
  - question: "例子：把 74 四舍五入到最近的 10"
    answer: "70"
    note: 要保留十位的 7，下一位 4 小于 5，所以 7 不变（向下舍去）。
  - question: "例子：把 86 四舍五入到最近的 10"
    answer: "90"
    note: 要保留十位的 8，下一位 6 是 5 或更大，所以 8 变成 9（向上进位）。
  - question: "3.1416 四舍五入到百分位"
    answer: "3.14"
    note: 下一位（1）小于 5，所以百分位保持不变。
  - question: "1.2735 四舍五入到 3 位小数"
    answer: "1.274"
    note: 下一位（5）是 5 或更大，所以进 1。
  - question: "0.0165 四舍五入到 2 位有效数字"
    answer: "0.017"
    note: 前导零不算有效数字，从 1 开始数两位，下一位 5 是 5 或更大。
exercises:
  - kind: concept
    question: 把 74 四舍五入到最近的 10，结果是多少？
    options:
      - "70"
      - "75"
      - "80"
      - "74"
    answer: 0
    hint: 看要保留的那一位的下一位：4 小于 5。
    note: 十位是 7，下一位 4 小于 5，所以 74 向下舍去到 70。
  - kind: calc
    question: 3.1416 四舍五入到百分位是多少？
    options:
      - "3.14"
      - "3.15"
      - "3.142"
      - "3.1"
    answer: 0
    hint: 百分位就是小数点后第二位。
    note: 下一位（1）小于 5，所以百分位保持不变，得 3.14。
  - kind: transfer
    question: 0.0165 四舍五入到 2 位有效数字是多少？
    options:
      - "0.017"
      - "0.016"
      - "0.02"
      - "0.0165"
    answer: 0
    hint: 前面的零不算有效数字，从第一个非零数字开始数。
    note: 从 1 开始数两位是 1、6，下一位 5 是 5 或更大，所以进 1 得 0.017。
checks:
  - label: 73 四舍五入到十位
    value: "floor(73/10 + 1/2)*10"
    expect: "70"
  - label: 86 四舍五入到十位
    value: "floor(86/10 + 1/2)*10"
    expect: "90"
  - label: 3.1416 四舍五入到百分位
    value: "floor(3.1416*100 + 1/2)/100"
    expect: "3.14"
  - label: 12690 四舍五入到千位
    value: "floor(12690/1000 + 1/2)*1000"
    expect: "13000"
  - label: 1.239 三位有效数字
    value: "floor(1.239*100 + 1/2)/100"
    expect: "1.24"
  - label: 0.0165 两位有效数字
    value: "floor(0.0165*1000 + 1/2)/1000"
    expect: "0.017"
  - label: 134.9 一位有效数字
    value: "floor(134.9/100 + 1/2)*100"
    expect: "100"
updated: "2026-12-16"
---

## 什么是「四舍五入」？

<p>四舍五入就是把一个数变<b>简单</b>，同时让它的值保持接近原来的值。</p>
<p><i>结果是没那么精确，但更好用。</i></p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/numbers/images/round-70s.svg" alt="73 四舍五入到十位是 70，76 是 80" height="78" width="164"></p>
<p>例子：<b>73</b> 四舍五入到最近的十位是 <b>70</b>，因为 73 离 70 比离 80 更近。但 76 会<b>向上</b>进到 80。</p>
</div>

## 常用方法

<p>有<a href="https://www.mathsisfun.com/numbers/rounding-methods.html" target="_blank" rel="noopener">好几种不同的四舍五入方法</a>。这里我们看的是<b>常用方法</b>，也就是大多数人用的那一种：</p>
<p class="mc-orig-center mc-orig-larger">「5 或更大就进位」</p>

<p>先看几个例子（解释在后面）：</p>

<div class="mc-mif-widget" data-mif-widget="pen-paper" data-pen="tens"></div>

<div class="mc-orig-gap"></div>

<div class="mc-mif-widget" data-mif-widget="pen-paper" data-pen="hundredths"></div>

## 怎样四舍五入

<ul>
<li>先确定哪一位是要<b>保留</b>的最后一位</li>
<li>如果<b>下一位</b>小于 5，就保持不变（这叫做<i>向下舍去</i>）</li>
<li>但下一位是 5 或更大，就把它加 1（这叫做<i>向上进位</i>）</li>
</ul>

<div class="mc-orig-example">
<h3>例子：把 74 四舍五入到最近的 10</h3>

<ul>
<li>我们要保留「7」（它在十位上）</li>
<li>下一位是「4」，小于 5，所以「7」不用变</li>
</ul>
<p><b>答案：70</b></p>
<p>（74 被「向下舍去」）</p>
</div>

<div class="mc-orig-example">
<h3>例子：把 86 四舍五入到最近的 10</h3>

<ul>
<li>我们要保留「8」</li>
<li>下一位是「6」，是 5 或更大，所以把「8」加 1 变成「9」</li>
</ul>
<p><b>答案：90</b></p>
<p>（86 被「向上进位」）</p>
</div>

<p>当第一位<b>被去掉</b>的数字是 5 或更大时，把最后一位<b>保留</b>的数字加 1。</p>

## 为什么 5 要进位？

<p>5 正好在中间……所以我们<b>可以</b>向上也可以向下。但我们需要一个大家都同意的方法。</p>
<p class="mc-orig-center">想一想体育：每支队伍的人数应该一样，对吧？</p>

<table style="border: 0; margin: auto;">
<tr>
<td><img src="/images/soccer-teams.jpg" alt="足球队伍" height="86" width="209"></td>
<td>
<ul>
<li>0、1、2、3 和 4 属于「向下」队</li>
<li>5、6、7、8 和 9 属于「向上」队</li>
</ul>
</td>
</tr>
</table>

<p><i>这就是四舍五入的「常用」方法。</i>想了解<a href="https://www.mathsisfun.com/numbers/rounding-methods.html" target="_blank" rel="noopener">其他四舍五入方法</a>可以看这里。</p>
<p class="mc-orig-fun">有个农夫在田里数出 87 头牛，但他向上取整后就说自己有 90 头。</p>

## 小数的四舍五入

<p>先想清楚做完之后会剩下哪个数。</p>
<ul>
<li>四舍五入到<b>十分位</b>，就是小数点后保留<b>一个数字</b></li>
<li>四舍五入到<b>百分位</b>，就是小数点后保留<b>两个数字</b></li>
<li>依此类推</li>
</ul>

<div class="mc-orig-example">
<h3>3.1416 四舍五入到百分位是 3.14</h3>

<p class="mc-orig-center">因为下一位（1）小于 5</p>
</div>

<div class="mc-orig-example">
<h3>3.1416 四舍五入到千分位是 3.142</h3>

<p class="mc-orig-center">因为下一位（6）大于 5</p>
</div>

<div class="mc-orig-example">
<h3>1.2735 四舍五入到十分位是 1.3</h3>

<p class="mc-orig-center">因为下一位（7）是 5 或更大</p>
</div>

<p>要四舍五入到「几位小数」，就从小数点数起那么多位：</p>

<div class="mc-orig-example">
<h3>1.2735 四舍五入到 3 位小数是 1.274</h3>

<p class="mc-orig-center">因为下一位（5）是 5 或更大</p>
</div>

## 整数的四舍五入

<p>我们可能想四舍五入到十位、百位等等。这时，我们把被去掉的数字用零代替。</p>

<div class="mc-orig-example">
<h3>134.9 四舍五入到十位是 130</h3>

<p class="mc-orig-center">因为下一位（4）小于 5</p>
</div>

<div class="mc-orig-example">
<h3>12,690 四舍五入到千位是 13,000</h3>

<p class="mc-orig-center">因为下一位（6）是 5 或更大</p>
</div>

<div class="mc-orig-example">
<h3>15.239 四舍五入到个位是 15</h3>

<p class="mc-orig-center">因为下一位（2）小于 5</p>
</div>

## 四舍五入到有效数字

<p>要四舍五入到「几位」有效数字，<b>从左往右数</b>数位，然后从那里开始四舍五入。</p>

<div class="mc-orig-example">
<h3>1.239 四舍五入到 3 位有效数字是 1.24</h3>

<p class="mc-orig-center">因为下一位（9）是 5 或更大</p>
</div>

<div class="mc-orig-example">
<h3>134.9 四舍五入到 1 位有效数字是 100</h3>

<p class="mc-orig-center">因为下一位（3）小于 5</p>
</div>

<p>当有前导零（例如 0.006）时，不要数它们，因为它们只是用来说明这个数有多小：</p>

<div class="mc-orig-example">
<h3>0.0165 四舍五入到 2 位有效数字是 0.017</h3>

<p class="mc-orig-center">因为下一位（5）是 5 或更大</p>
</div>

<p class="mc-orig-center"><img src="/numbers/images/significant-digits.svg" alt="有效数字" height="200" width="251"></p>

## 有效数字计算器

<div class="mc-mif-widget" data-mif-widget="sig-calc"></div>

<p>（试试增大或减小有效数字的位数。也试试前面有很多零的数，比如 0.00314、0.0000314 等等）</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=951&amp;site=1&amp;qs=951_952_953_954_955_1329_1330_1331_3481_3482" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=952&amp;site=1&amp;qs=951_952_953_954_955_1329_1330_1331_3481_3482" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=953&amp;site=1&amp;qs=951_952_953_954_955_1329_1330_1331_3481_3482" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=954&amp;site=1&amp;qs=951_952_953_954_955_1329_1330_1331_3481_3482" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=955&amp;site=1&amp;qs=951_952_953_954_955_1329_1330_1331_3481_3482" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1329&amp;site=1&amp;qs=951_952_953_954_955_1329_1330_1331_3481_3482" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1330&amp;site=1&amp;qs=951_952_953_954_955_1329_1330_1331_3481_3482" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1331&amp;site=1&amp;qs=951_952_953_954_955_1329_1330_1331_3481_3482" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3481&amp;site=1&amp;qs=951_952_953_954_955_1329_1330_1331_3481_3482" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3482&amp;site=1&amp;qs=951_952_953_954_955_1329_1330_1331_3481_3482" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/decimals.html" target="_blank" rel="noopener">小数</a></li>
<li><a href="https://www.mathsisfun.com/decimals-menu.html" target="_blank" rel="noopener">小数索引</a></li>
<li><a href="https://www.mathsisfun.com/numbers/number-line-zoom.html" target="_blank" rel="noopener">可缩放数轴</a></li>
<li><a href="https://www.mathsisfun.com/numbers/rounding-methods.html" target="_blank" rel="noopener">四舍五入的方法</a></li>
<li><a href="https://www.mathsisfun.com/numbers/rounding-tool.html" target="_blank" rel="noopener">四舍五入工具</a></li>
<li><a href="https://www.mathsisfun.com/index-notation-powers.html" target="_blank" rel="noopener">10 的幂</a></li>
<li><a href="https://www.mathsisfun.com/metric-numbers.html" target="_blank" rel="noopener">公制数</a></li>
<li><a href="https://www.mathsisfun.com/converting-decimals-fractions.html" target="_blank" rel="noopener">小数化分数</a></li>
<li><a href="https://www.mathsisfun.com/converting-fractions-decimals.html" target="_blank" rel="noopener">分数化小数</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 9 项先打开数学乐原文；其中「小数」「可缩放数轴」「分数与小数互化」本站已有对应主题页，可从课程目录进入。</p>
</div>
