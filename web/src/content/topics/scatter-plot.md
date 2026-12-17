---
id: scatter-plot
title: 散点图（XY 图）
faithful: true
seo_title: "散点图怎么看？最佳拟合线、插值外推与相关性图文讲解"
section: data
chapter: charts
category: 数据
level: 初中
summary: "散点图用许多点显示两组数据之间的关系；可以画「最佳拟合线」，用插值 / 外推估数，还能看出正相关与负相关。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "冰淇淋店 12 天的数据里，气温 25.1° 那天的销售额是多少？"
    answer: "$614"
    note: "查表格：25.1° 对应 $614，是 12 天里最高的。"
  - question: "用直线方程 y = 33x − 216 估算 21° 时的销售额是多少？"
    answer: "$477"
    note: "33 × 21 − 216 = 693 − 216 = 477。"
  - question: "用同一个方程外推 0° 时的销售额，结果是多少？"
    answer: "−$216"
    note: "33 × 0 − 216 = −216，说明外推太远了。"
exercises:
  - kind: concept
    question: "下面哪一句说的是「负相关」？"
    options:
      - "一个值增加时，另一个值减少"
      - "两个值一起增加"
      - "两组数据毫无关系"
      - "两个值都保持不变"
    answer: 0
    hint: "负相关的线是向下倾斜的。"
    note: "一个值增加时另一个值减少，就是负相关（线向下倾斜）。"
  - kind: calc
    question: "估出的两个点是 (12°, $180) 和 (25°, $610)，斜率 m 是多少（取整）？"
    options:
      - "33"
      - "43"
      - "13"
      - "30"
    answer: 0
    hint: "斜率 = y 的变化量 ÷ x 的变化量。"
    note: "($610 − $180) ÷ (25° − 12°) = 430 ÷ 13 ≈ 33。"
  - kind: transfer
    question: "「在已有的数据点范围之内找值」叫什么？"
    options:
      - "插值（Interpolation）"
      - "外推（Extrapolation）"
      - "相关（Correlation）"
      - "回归（Regression）"
    answer: 0
    hint: "在数据「里面」找值。"
    note: "在数据点范围内找值叫插值；在范围之外找值叫外推。"
checks:
  - label: "斜率分子：$610 − $180"
    value: "610-180"
    expect: 430
  - label: "斜率分母：25° − 12°"
    value: "25-12"
    expect: 13
  - label: "插值 21° 的销售额"
    value: "33*21-216"
    expect: 477
  - label: "外推 29° 的销售额"
    value: "33*29-216"
    expect: 741
updated: "2026-12-17"
---

<p class="mc-orig-float-lt"><img src="/images/data/scatter-plot.svg" alt="身高对体重的散点图" height="180" width="211"></p>
<p class="mc-orig-large">散点（XY）图上有许多点，用来显示两组数据之间的关系。</p>
<p>在这个例子里，每个点表示一个人的体重与身高。</p>
<p>（这些数据在图上用「<a href="https://www.mathsisfun.com/data/cartesian-coordinates.html" target="_blank" rel="noopener">笛卡尔（x,y）坐标</a>」画出）</p>

<h2>例：</h2>

<p>当地的冰淇淋店记录了每天卖出的冰淇淋数量与当天中午的气温。下面是他们最近 12 天的数据：</p>

	<table class="mc-orig-center" style="border-spacing: 4px;" border="3">
		<tr style="text-align:center;">
			<td colspan="2"><b><em>冰淇淋销售额与气温</em></b></td>
		</tr>
		<tr style="text-align:center;">
			<th scope="col">气温 °C</th>
			<th scope="col">冰淇淋销售额</th>
		</tr>
		<tr style="text-align:center;">
			<td>14.2°</td>
			<td>$215</td>
		</tr>
		<tr style="text-align:center;">
			<td>16.4°</td>
			<td>$325</td>
		</tr>
		<tr style="text-align:center;">
			<td>11.9°</td>
			<td>$185</td>
		</tr>
		<tr style="text-align:center;">
			<td>15.2°</td>
			<td>$332</td>
		</tr>
		<tr style="text-align:center;">
			<td>18.5°</td>
			<td>$406</td>
		</tr>
		<tr style="text-align:center;">
			<td>22.1°</td>
			<td>$522</td>
		</tr>
		<tr style="text-align:center;">
			<td>19.4°</td>
			<td>$412</td>
		</tr>
		<tr style="text-align:center;">
			<td>25.1°</td>
			<td>$614</td>
		</tr>
		<tr style="text-align:center;">
			<td>23.4°</td>
			<td>$544</td>
		</tr>
		<tr style="text-align:center;">
			<td>18.1°</td>
			<td>$421</td>
		</tr>
		<tr style="text-align:center;">
			<td>22.6°</td>
			<td>$445</td>
		</tr>
		<tr style="text-align:center;">
			<td>17.2°</td>
			<td>$408</td>
		</tr>
	</table>
<p>把这些数据画成<span>散点图</span>就是：</p>
<p class="mc-orig-center"><img src="/images/data/scatter-ice-cream1.svg" alt="冰淇淋销售额对气温的散点图" height="368" width="604"></p>
<p>现在很容易看出：<b>天气越暖，卖得越多</b>，不过这种关系并不是完全精确的。</p>

<h2>最佳拟合线</h2>

<p>我们还可以在散点图上画一条「最佳拟合线」（也叫「趋势线」）：</p>
<p class="mc-orig-center"><img src="/images/data/scatter-ice-cream1a.svg" alt="带拟合线的冰淇淋销售额对气温散点图" height="368" width="604"></p>
<p>尽量让这条线<b>尽可能靠近所有点</b>，线上的点和线下的点一样多。</p>
<p>不过为了更准确，我们可以用<a href="https://www.mathsisfun.com/data/least-squares-regression.html" target="_blank" rel="noopener">最小二乘回归</a>和<a href="https://www.mathsisfun.com/data/least-squares-calculator.html" target="_blank" rel="noopener">最小二乘计算器</a>来算出这条线。</p>

<h2>例：海平面上升</h2>

	<table style="border: 0;">
		<tr>
			<td>

<p>海平面上升的散点图：</p></td>
			<td><img src="/images/data/mean-sea-level.gif" alt="平均海平面" height="239" width="400"></td>
		</tr>
		<tr>
			<td>而这里我画上了一条「最佳拟合线」。</td>
			<td><img src="/images/data/mean-sea-level-line.gif" alt="带拟合线的平均海平面" height="239" width="400"></td>
		</tr>
	</table>

<h2>插值与外推</h2>

<p><b>插值</b>是在我们的数据点范围<b>之内</b>找一个值。</p>
<p class="mc-orig-center"><img src="/images/data/interpolate.svg" alt="插值" height="278" width="507"></p>
<p>这里我们用<b>线性插值</b>来估计 21 °C 时的销售额。</p>
<div style="clear:both"></div>
<div class="mc-orig-gap"></div>
<p><b>外推</b>是在我们的数据点范围<b>之外</b>找一个值。</p>
<p class="mc-orig-center"><img src="/images/data/extrapolate.svg" alt="外推" height="302" width="597"></p>
<p>这里我们用<b>线性外推</b>来估计 29 °C 时的销售额（比我们已有的任何气温都高）。</p>
<p>小心：<b>外推</b>可能给出误导性的结果，因为我们进入了「未知领域」。</p>
<div class="mc-orig-gap"></div>
<p>除了像上面那样用图之外，我们还可以列出一个公式来帮我们。</p>

<div class="mc-orig-example">
	<h3>例：直线方程</h3>

	<p>我们可以从上面的图里<a href="https://www.mathsisfun.com/algebra/line-equation-2points.html" target="_blank" rel="noopener">由两点估计一条直线方程</a></p>
	<p>让我们在靠近实际数值处估两个点：<b>（12°, $180）</b>和<b>（25°, $610）</b></p>
	<p>先求斜率：</p>
	<div class="mc-orig-two">
	<div class="mc-orig-lt">斜率「m」</div>
<div class="mc-orig-rt">= <span class="mc-orig-f"><u>y 的变化量</u><em>x 的变化量</em></span></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= <span class="mc-orig-f"><u>$610 − $180</u><em>25° − 12°</em></span></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">=&nbsp; <span class="mc-orig-f"><u>$430</u><em>13°</em></span> &nbsp;</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 33（取整）</div>
</div>

<div class="mc-orig-gap"></div>
<p>现在把斜率和点<b>（12°, $180）</b>代入<a href="https://www.mathsisfun.com/algebra/line-equation-point-slope.html" target="_blank" rel="noopener">「点斜式」公式</a>：</p>
<div class="mc-orig-two"> <span class="mc-orig-lt">从下式开始：</span><span class="mc-orig-rt">y − y<sub>1</sub> = m(x − x<sub>1</sub>)</span> <span class="mc-orig-lt">代入已知值：</span><span class="mc-orig-rt">y − 180 = 33(x − 12)</span> <span class="mc-orig-lt">两边加 180：</span><span class="mc-orig-rt">y = 33(x − 12) + 180</span> <span class="mc-orig-lt">展开 33(x − 12)：</span><span class="mc-orig-rt">y = 33x − 396 + 180</span> <span class="mc-orig-lt">化简：</span><span class="mc-orig-rt">y = 33x − 216</span></div>

<h4>&nbsp;</h4>

<h4>插值（INTERpolating）</h4>

<p>现在我们可以用这个方程来<b>插值</b> 21° 时的销售额：</p>
<p class="mc-orig-center mc-orig-larger">y = 33×21° − 216 = <b>$477</b></p>

<h4>&nbsp;</h4>

<h4>外推（EXTRApolating）</h4>

<p>再<b>外推</b> 29° 时的销售额：</p>
<p class="mc-orig-center mc-orig-larger">y = 33×29° − 216 = <b>$741</b></p>
<p>这些值和我们在图上得到的差不多。但这并不意味着它们更准确（或更不准确）。它们都只是估算。</p>
<p>不要把外推用得太远！0° 时你预计销售额是多少？</p>
<p class="mc-orig-center mc-orig-larger">y = 33×0° − 216 = <b>−$216</b></p>
<p>嗯……<b>负 $216</b>？我们外推得太远了！</p>
</div>

<p>注：这里我们用的是<b>线性</b>（基于<b>直线</b>）插值和外推，但还有很多其他类型，比如用多项式画出曲线等等。</p>

<h2>相关性</h2>

<p>当两组数据紧密联系在一起时，我们说它们有<b>高相关性</b>。</p>
<div class="mc-orig-words">
<p>Correlation（相关）这个词由 <b>Co-</b>（意思是「一起」）和 <b>Relation</b>（关系）组成</p>
</div>

<ul>
	<li>当两个值<b>一起增大</b>时，是<b>正</b>相关，</li>
	<li>当一个值增加而另一个值<b>减少</b>时，是<b>负</b>相关</li>
</ul>
<p>就像这样：</p>
<div class="mc-orig-center"><img src="/images/data/correlation-examples.svg" alt="相关程度" height="144" width="700"></div>
<p class="mc-orig-center">（<a href="https://www.mathsisfun.com/data/correlation.html" target="_blank" rel="noopener">了解更多关于相关性</a>）</p>

<h2>负相关</h2>

<p>相关性可以是负的，意思是<b>确实有</b>相关性，但一个值随另一个值增大而减小。</p>

<div class="mc-orig-example">
	<h3>例：出生率与收入</h3>

	<p>富裕国家的出生率往往<b>更低</b>：</p>
	<div class="mc-orig-simple-table">

	<table class="mc-orig-center" style="border: 0;">
		<tr>
			<th scope="col">国家</th>
			<th scope="col" style="text-align:right;">人均年产值</th>
			<th scope="col" style="text-align:right;">出生率</th>
		</tr>
		<tr>
			<td>Madagascar</td>
			<td style="text-align:right;">$800</td>
			<td style="text-align:right;">5.70</td>
		</tr>
		<tr>
			<td>India</td>
			<td style="text-align:right;">$3,100</td>
			<td style="text-align:right;">2.85</td>
		</tr>
		<tr>
			<td>Mexico</td>
			<td style="text-align:right;">$9,600</td>
			<td style="text-align:right;">2.49</td>
		</tr>
		<tr>
			<td>Taiwan</td>
			<td style="text-align:right;">$25,300</td>
			<td style="text-align:right;">1.57</td>
		</tr>
		<tr>
			<td>Norway</td>
			<td style="text-align:right;">$40,000</td>
			<td style="text-align:right;">1.78</td>
		</tr>
	</table>
</div>

<p>下面是大约 100 个不同国家的散点图。</p>
<p class="mc-orig-center"><img src="/images/data/gdp-vs-birth-rate.gif" alt="GDP 对出生率" height="200" width="434"></p>
<p class="mc-orig-center">它具有<b>负相关</b>（线向下倾斜）</p>
<p>注：我试着给数据拟合了一条直线，不过也许一条<b>曲线</b>会更合适，你觉得呢？</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=3773&amp;site=1&amp;qs=3773_3775_8669_8671_8673_8675_8677_8678_8701_8702_8703_8704" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3775&amp;site=1&amp;qs=3773_3775_8669_8671_8673_8675_8677_8678_8701_8702_8703_8704" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8669&amp;site=1&amp;qs=3773_3775_8669_8671_8673_8675_8677_8678_8701_8702_8703_8704" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8671&amp;site=1&amp;qs=3773_3775_8669_8671_8673_8675_8677_8678_8701_8702_8703_8704" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8673&amp;site=1&amp;qs=3773_3775_8669_8671_8673_8675_8677_8678_8701_8702_8703_8704" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8675&amp;site=1&amp;qs=3773_3775_8669_8671_8673_8675_8677_8678_8701_8702_8703_8704" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8677&amp;site=1&amp;qs=3773_3775_8669_8671_8673_8675_8677_8678_8701_8702_8703_8704" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8678&amp;site=1&amp;qs=3773_3775_8669_8671_8673_8675_8677_8678_8701_8702_8703_8704" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8701&amp;site=1&amp;qs=3773_3775_8669_8671_8673_8675_8677_8678_8701_8702_8703_8704" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8702&amp;site=1&amp;qs=3773_3775_8669_8671_8673_8675_8677_8678_8701_8702_8703_8704" target="_blank" rel="noopener">问题10&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8703&amp;site=1&amp;qs=3773_3775_8669_8671_8673_8675_8677_8678_8701_8702_8703_8704" target="_blank" rel="noopener">问题11&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8704&amp;site=1&amp;qs=3773_3775_8669_8671_8673_8675_8677_8678_8701_8702_8703_8704" target="_blank" rel="noopener">问题12&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/data/cartesian-coordinates.html" target="_blank" rel="noopener">笛卡尔（x,y）坐标</a></li>
<li><a href="https://www.mathsisfun.com/data/least-squares-regression.html" target="_blank" rel="noopener">最小二乘回归</a></li>
<li><a href="https://www.mathsisfun.com/data/curve-fit-tool.html" target="_blank" rel="noopener">曲线拟合工具</a></li>
<li><a href="https://www.mathsisfun.com/data/index.html" target="_blank" rel="noopener">数据索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
