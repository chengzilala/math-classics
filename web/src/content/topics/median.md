---
id: median
title: 怎样求中位数的值
faithful: true
seo_title: "中位数怎么求？奇数个、偶数个数的中位数 + 公式 (n+1)/2 + 在线练习"
section: data
chapter: statistics
category: 数据
level: 初中
summary: "中位数是把一组数排好序后位于正中间的那个数；如果有偶数个数，就取中间两个数的平均值。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，看中位数怎么跟着变化。"
examples:
  - question: "12、3、5 的中位数是多少？"
    answer: "5"
    note: "排好序是 3、5、12，正中间是 5。"
  - question: "14 个数排序后中间两个数是 21 和 23，中位数是多少？"
    answer: "22"
    note: "(21 + 23) ÷ 2 = 22。"
  - question: "45 个数的中位数排在第几位？"
    answer: "第 23 位"
    note: "(45 + 1) ÷ 2 = 23。"
exercises:
  - kind: concept
    question: "求中位数时，第一步应该做什么？"
    options:
      - "把数按大小顺序排好"
      - "把所有数加起来"
      - "找出出现次数最多的数"
      - "用最大数减最小数"
    answer: 0
    hint: "中位数是排好序后正中间的数。"
    note: "先把数按大小顺序排列，再找正中间。"
  - kind: calc
    question: "3、13、7、5、21 的中位数是多少？"
    options:
      - "7"
      - "5"
      - "13"
      - "12"
    answer: 0
    hint: "排好序是 3、5、7、13、21。"
    note: "排好序后正中间（第 3 个）是 7。"
  - kind: transfer
    question: "66 个数的中位数，要看排序后哪两个数？"
    options:
      - "第 33 个和第 34 个"
      - "第 32 个和第 33 个"
      - "第 33 个和第 35 个"
      - "第 34 个和第 35 个"
    answer: 0
    hint: "(66 + 1) ÷ 2 = 33.5。"
    note: "33.5 表示中间两个数是第 33 个和第 34 个，再把它们相加除以 2。"
checks:
  - label: "12、3、5 的中位数"
    value: "sorted([12,3,5])[1]"
    expect: 5
  - label: "21 与 23 的中点"
    value: "(21+23)/2"
    expect: 22
  - label: "45 个数的中间位置"
    value: "(45+1)/2"
    expect: 23
  - label: "66 个数的中间位置"
    value: "(66+1)/2"
    expect: 33.5
updated: "2026-12-17"
---

<div class="mc-orig-center"><i>它就是一组排好序的数里正中间的那个。</i></div>

<h2>中位数的值</h2>

<p>中位数是一组排好序的数里<i><b>“正中间”</b></i>的那个数。</p>
<p class="mc-orig-center"><img src="/images/data/median.svg" alt="一组数里正中间的那个数" height="80" width="279"></p>

<h2>怎样求中位数的值</h2>

<p>求中位数，先把数按<b>大小顺序</b>排好，再找<b>正中间</b>。</p>

<div class="mc-orig-example">
	<h3>例子：求 <b>12、3 和 5</b> 的中位数</h3>

	<p>把它们按顺序排好：</p>
	<p class="mc-orig-center mc-orig-large">3、5、12</p>
	<p>正中间是 <b>5</b>，所以中位数是 <b>5</b>。</p>
</div>

<h3>&nbsp;</h3>

<div class="mc-orig-example">
	<h3>例子：3、13、7、5、21、23、39、23、40、23、14、12、56、23、29</h3>

	<p>把这些数按顺序排好，得到：</p>
	<p class="mc-orig-mono mc-orig-center">3、5、7、12、13、14、21、23、23、23、23、29、39、40、56</p>
	<div class="mc-orig-gap"></div>
<p>一共有<b>十五个</b>数。正中间的是<b>第八个</b>数：</p>
<p class="mc-orig-mono mc-orig-center">3、5、7、12、13、14、21、<span class="mc-orig-largest">23</span>、23、23、23、29、39、40、56</p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-center mc-orig-larger">这组数的中位数是 <b>23</b>。</p>
<div class="mc-orig-gap"></div>
<p>（列表里有些数相同，这没有关系。）</p>
</div>

<h2>中间有两个数</h2>

<p>但是，如果数的个数是<b>偶数</b>，情况会有一点点不同。<br>
<br>
这时我们要找出<b>中间的一对</b>数，再找它们<b>正中间</b>的那个值。方法很简单：把它们加起来，再除以二。</p>

<div class="mc-orig-example">
	<h3>例子：3、13、7、5、21、23、23、40、23、14、12、56、23、29</h3>

	<p>把这些数按顺序排好，得到：</p>
	<p class="mc-orig-mono mc-orig-center">3、5、7、12、13、14、21、23、23、23、23、29、40、56</p>
	<div class="mc-orig-gap"></div>
<p>现在一共有<b>十四个</b>数，所以没有唯一的正中间数，而是有<b>一对中间数</b>：</p>
<p class="mc-orig-mono mc-orig-center">3、5、7、12、13、14、<span class="mc-orig-largest">21</span>、<span class="mc-orig-largest">23</span>、23、23、23、29、40、56</p>
<div class="mc-orig-gap"></div>
<p>在这个例子里，中间两个数是 <b>21 和 23</b>。</p>
<p>要找它们正中间的值，就把它们加起来，再除以 2：</p>
<p class="mc-orig-center"><b>21 + 23 <em>=</em> 44</b><br>
然后 <b>44&nbsp;÷&nbsp;2 <em>=</em> 22</b></p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-center mc-orig-larger">所以这个例子里的<b>中位数</b>是 <b>22</b>。</p>
<div class="mc-orig-gap"></div>
<p>（注意：22 并不在那组数里……但这没关系，因为列表里有一半的数比它小，一半的数比它大。）</p>
</div>

<h2>轮到你了</h2>

<div class="mc-mif-widget" data-mif-widget="median-drag"></div>

<h2>中间在哪里？</h2>

<p>快速找到中间位置的方法：</p>
<p class="mc-orig-center"><b>数一数一共有多少个数，加 1，再除以 2</b></p>

<div class="mc-orig-example">
	<h3>例子：一共有 45 个数</h3>

	<p>45 加 1 是 46，再除以 2 得到 <b>23</b></p>
	<p>所以中位数是排好序的列表里的<b>第 23 个数</b>。</p>
	</div>

<div class="mc-orig-example">
	<h3>例子：一共有 66 个数</h3>

	<p>66 加 1 是 67，再除以 2 得到 <b>33.5</b></p>
	<p><b>33 又二分之一？</b> 这表示排好序的列表里的<b>第 33 个和第 34 个</b>数是中间的两个数。</p>
	<p>所以求中位数：把<b>第 33 个和第 34 个</b>数加起来，再除以 2。</p>
	</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=693&amp;site=1&amp;qs=693_1457_739_1458_1459_3055_3056_3057_3792_3793" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1457&amp;site=1&amp;qs=693_1457_739_1458_1459_3055_3056_3057_3792_3793" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=739&amp;site=1&amp;qs=693_1457_739_1458_1459_3055_3056_3057_3792_3793" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1458&amp;site=1&amp;qs=693_1457_739_1458_1459_3055_3056_3057_3792_3793" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1459&amp;site=1&amp;qs=693_1457_739_1458_1459_3055_3056_3057_3792_3793" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3055&amp;site=1&amp;qs=693_1457_739_1458_1459_3055_3056_3057_3792_3793" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3056&amp;site=1&amp;qs=693_1457_739_1458_1459_3055_3056_3057_3792_3793" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3057&amp;site=1&amp;qs=693_1457_739_1458_1459_3055_3056_3057_3792_3793" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3792&amp;site=1&amp;qs=693_1457_739_1458_1459_3055_3056_3057_3792_3793" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3793&amp;site=1&amp;qs=693_1457_739_1458_1459_3055_3056_3057_3792_3793" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/mean.html" target="_blank" rel="noopener">平均数</a></li>
<li><a href="https://www.mathsisfun.com/mode.html" target="_blank" rel="noopener">众数</a></li>
<li><a href="https://www.mathsisfun.com/data/central-measures.html" target="_blank" rel="noopener">集中趋势的度量</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
