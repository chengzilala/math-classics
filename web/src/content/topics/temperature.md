---
id: temperature
title: 温度换算——摄氏度与华氏度
faithful: true
seo_title: "摄氏度和华氏度怎么换算：公式、速算技巧与对照表"
section: measurement
chapter: measurement-basics
category: 测量
level: 小学
summary: "摄氏度与华氏度是两种主要温标：水的冰点分别是 0°C 和 32°F，沸点分别是 100°C 和 212°F，可用公式互相换算。"
interaction: unit-convert
interaction_note: "在工具里试着输入数值，体验温度单位的换算。"
examples:
  - question: "把 25°C（一个暖和的天气）换算成华氏度。"
    answer: "77°F"
    note: "先除以 5：25 ÷ 5 = 5；再乘 9：5 × 9 = 45；再加 32：45 + 32 = 77°F。"
  - question: "把 98.6°F（正常体温）换算成摄氏度。"
    answer: "37°C"
    note: "先减 32：98.6 − 32 = 66.6；再乘 5：66.6 × 5 = 333；再除以 9：333 ÷ 9 = 37°C。"
  - question: "把 20°C（一个晴好的日子）换算成华氏度。"
    answer: "68°F"
    note: "20 × 2 = 40，减去 10% 得 40 − 4 = 36，再加 32 得 68°F。"
exercises:
  - kind: concept
    question: "水在摄氏度下的沸点是多少？"
    options:
      - "0°C"
      - "100°C"
      - "32°C"
      - "212°C"
    answer: 1
    hint: "在标准气压下，水的沸点是 100°C。"
    note: "水在 100°C 沸腾，对应 212°F。"
  - kind: calc
    question: "把 25°C 换算成华氏度是多少？"
    options:
      - "45°F"
      - "57°F"
      - "77°F"
      - "97°F"
    answer: 2
    hint: "除以 5，乘 9，再加 32。"
    note: "25 ÷ 5 = 5，5 × 9 = 45，45 + 32 = 77°F。"
  - kind: transfer
    question: "正常体温 98.6°F 换算成摄氏度是多少？"
    options:
      - "32°C"
      - "37°C"
      - "66.6°C"
      - "100°C"
    answer: 1
    hint: "先减 32，再乘 5，再除以 9。"
    note: "98.6 − 32 = 66.6，66.6 × 5 = 333，333 ÷ 9 = 37°C。"
checks:
  - label: "25°C 换算为华氏度"
    value: "25/5*9+32"
    expect: 77
  - label: "98.6°F 换算为摄氏度"
    value: "(98.6-32)*5/9"
    expect: "37"
  - label: "20°C 换算为华氏度"
    value: "20*1.8+32"
    expect: 68
  - label: "10°C 换算为华氏度（加 40 法）"
    value: "(10+40)*9/5-40"
    expect: 50
  - label: "水的沸点换算"
    value: "100*9/5+32"
    expect: 212
updated: "2026-12-17"
---

<div class="mc-orig-float-rt"><img src="/images/measure/thermom.svg" alt="显示温度的圆形表盘温度计" height="172" width="229"></div>
<p>主要有两种温标：</p>
<ul>
	<li><strong>°C</strong>，<b>摄氏温标</b>（公制的一部分，大多数国家使用）</li>
	<li><strong>°F</strong>，<b>华氏温标</b>（美国使用）</li>
</ul>
<p>它们测量的是同一件事（温度！），只是用的数字不同。</p>

<h3 id="tool">摄氏度（<strong>°C</strong>）/ 华氏度（<strong>°F</strong>）快速换算：</h3>

<div style="float:left; margin: 20px 10px 5px 0; width:210px;">

<div class="mc-mif-widget" data-mif-widget="thermometer-convert"></div>
</div>

<div>
<p style=" margin-top: 30px;">在任意一个框里输入数值</p>
<div class="mc-orig-gap"></div>

<p>或者用滑块</p>
<p>或者用<a href="https://www.mathsisfun.com/measure/thermometer.html" target="_blank" rel="noopener">交互式温度计</a></p>
<p style="min-width:250px;">或者用这个方法：</p>
<div class="mc-orig-simple-table">

	<table style="border: 0; margin:auto;">
		<tr>
			<td style="text-align:center; width:80px;"><strong>°C&nbsp;换&nbsp;°F</strong></td>
			<td>除以 5，再乘 9，再加 32</td>
		</tr>
		<tr>
			<td style="text-align:center; width:80px;"><strong>°F&nbsp;换&nbsp;°C</strong></td>
			<td>减 32，再乘 5，再除以 9</td>
		</tr>
	</table>
</div>

<p class="mc-orig-center">（<a href="#explanation">解释见下文……</a>）</p>
</div>

<div style="clear:both"></div>

<h2>典型温度</h2>

<p>（只有<b>粗体</b>的是完全相同的）</p>
<div class="mc-orig-simple-table">

	<table style="border: 0; margin:auto;">
		<tr>
			<td style="width:60px; " >&nbsp;</td>
			<th scope="col" class="mc-orig-center">°C</th>
			<th scope="col" class="mc-orig-center">°F</th>
			<th scope="col">说明</th>
		</tr>
		<tr>
			<td style="background-color: #ff0000;">&nbsp;</td>
			<td style="text-align:center;">220</td>
			<td style="text-align:center;">430</td>
			<td>热烤箱</td>
		</tr>
		<tr>
			<td style="background-color: #f62734;">&nbsp;</td>
			<td style="text-align:center;">180</td>
			<td style="text-align:center;">360</td>
			<td>中等烤箱</td>
		</tr>
		<tr>
			<td style="background-color: #e4434d;">&nbsp;</td>
			<td style="text-align:center;"><b>100</b></td>
			<td style="text-align:center;"><b>212</b></td>
			<td>水沸腾</td>
		</tr>
		<tr>
			<td style="background-color: #cf6269;">&nbsp;</td>
			<td style="text-align:center;"><b>40</b></td>
			<td style="text-align:center;"><b>104</b></td>
			<td>热水澡</td>
		</tr>
		<tr>
			<td style="background-color: #bd7e82;">&nbsp;</td>
			<td style="text-align:center;"><b>37</b></td>
			<td style="text-align:center;"><b>98.6</b></td>
			<td>体温</td>
		</tr>
		<tr>
			<td style="background-color: #a89d9d;">&nbsp;</td>
			<td style="text-align:center;"><b>30</b></td>
			<td style="text-align:center;"><b>86</b></td>
			<td> 海滩天气</td>
		</tr>
		<tr>
			<td style="background-color: #a4a3b0;">&nbsp;</td>
			<td style="text-align:center;">21</td>
			<td style="text-align:center;">70</td>
			<td> 室温</td>
		</tr>
		<tr>
			<td style="background-color: #a3b8c3;">&nbsp;</td>
			<td style="text-align:center;"><b>10</b></td>
			<td style="text-align:center;"><b>50</b></td>
			<td> 凉爽的一天</td>
		</tr>
		<tr>
			<td style="background-color: #a3c5d7;">&nbsp;</td>
			<td style="text-align:center;"><b>0</b></td>
			<td style="text-align:center;"><b> 32</b></td>
			<td> 水的冰点</td>
		</tr>
		<tr>
			<td style="background-color: #a3cfe7;">&nbsp;</td>
			<td style="text-align:center;">−18</td>
			<td style="text-align:center;">0</td>
			<td>非常冷的一天</td>
		</tr>
		<tr>
			<td style="background-color: #a2daf8;">&nbsp;</td>
			<td style="text-align:center;"><b>−40</b></td>
			<td style="text-align:center;"><b>−40</b></td>
			<td> 极冷的一天<br>
（而且两个数字一样！）</td>
		</tr>
	</table>
</div>

<p class="mc-orig-float-lt"><img src="/images/art/sage-pup-front.svg" alt="正在思考的小狗 Sage" height="87" width="50"></p>

<h2>一些小窍门：</h2>

<p>下面这三种换算，我们可以“把数字倒过来”（误差在 1° 以内）：</p>
<p class="mc-orig-center mc-orig-large"><i> °C &nbsp; °F<br>
28 ⇄ 82<br>
16 ⇄ 61<br>
04 ⇄ 40</i></p>
<p>150°C 到 200°C 范围的烤箱温度：<b>把 °C 翻倍就得到 °F</b>（误差在 8°F 以内）：</p>
<div class="mc-orig-simple-table">

	<table class="mc-orig-center">
		<tr>
			<td>°C</td>
			<td>°F<br>
估算值</td>
			<td><i>°F<br>
实际值</i></td>
		</tr>
		<tr>
			<td>200</td>
			<td>400</td>
			<td><i>392</i></td>
		</tr>
		<tr>
			<td>180</td>
			<td>360</td>
			<td><i>356</i></td>
		</tr>
		<tr>
			<td>160</td>
			<td>320</td>
			<td><i>320</i></td>
		</tr>
		<tr>
			<td>150</td>
			<td>300</td>
			<td><i>302</i></td>
		</tr>
	</table>
</div>

<p>反过来：300°F 到 400°F 的范围，我们可以<b>把 °F 减半就得到 °C</b>（误差在 4°C 以内）。</p>

<h2 id="explanation">解释</h2>

<p><b>摄氏度</b>和<b>华氏度</b>测量的是同一件事（温度！），只是用的数字不同：</p>
<ul>
	<li>沸腾的水（在正常气压下）在<b>摄氏度里是 100°，在华氏度里是 212°</b></li>
	<li>而水结冰时，在<b>摄氏度里是 0°，在华氏度里是 32°</b></li>
</ul>
<p>就像这样：</p>
<p class="mc-orig-center"><img src="/images/measure/temp-freeze-boil.svg" alt="比较摄氏度与华氏度的冰点和沸点" height="400" width="360"></p>
<p>看看这张图，注意：</p>
<ul>
	<li>两个温标从不同的数字开始（0 和 32），所以我们需要加或减 32</li>
	<li>两个温标上升的速率不同（100 和 180），所以我们也需要乘</li>
</ul>
<p>于是，要换算：</p>
<div class="mc-orig-so"> 从摄氏度到华氏度：先乘 <span class="mc-orig-f"><u>180</u><em>100</em></span>，再加 32</div>
<div class="mc-orig-so"> 从华氏度到摄氏度：先减 32，再乘 <span class="mc-orig-f"><u>100</u><em>180</em></span></div>
<div style="clear:both"></div>
<p><span class="mc-orig-f"><u>180</u><em>100</em></span> 可以化简为 <b><span class="mc-orig-f"><u>9</u><em>5</em></span></b>，而 <span class="mc-orig-f"><u>100</u><em>180</em></span> 可以化简为 <b><span class="mc-orig-f"><u>5</u><em>9</em></span></b>，于是得到：</p>
<div style="clear:both">
<div class="mc-orig-def mc-orig-center mc-orig-large">
<p><strong>°C 换 °F：</strong>除以 5，再乘 9，再加 32</p>
<p><strong>°F 换 °C：</strong>减 32，再乘 5，再除以 9</p>
</div>
</div><br>

<div class="mc-orig-example">
	<h3>例子：把 25°C<i>（一个暖和的天气）</i>换算成华氏度</h3>

	<p><i>先：</i>25° / 5 = 5<br>
<i>再：</i>5 × 9 = 45<br>
<i>再：</i>45 + 32 = <b>77°F</b></p>
	</div>

<div class="mc-orig-example">
	<h3>例子：把 98.6°F<i>（正常体温）</i>换算成摄氏度</h3>

	<p><i>先：</i>98.6° − 32 = 66.6<br>
<i>再：</i>66.6 × 5 = 333<br>
<i>再：</i>333 / 9 = <b> 37°C</b></p>
	</div>
<p>如果愿意，我们可以交换除和乘的顺序，但加或减不能变。所以这样也可以：</p>

<div class="mc-orig-example">
	<h3>例子：再把 98.6°F 换算成摄氏度（再来一次）</h3>

	<p><i>先：</i>98.6° − 32 = 66.6<br>
<i>再：</i>66.6 / 9 = 7.4<br>
<i>再：</i>7.4 × 5 = <b> 37° C</b></p>
	<p>（和之前答案一样，这样算更简单还是更难？）</p>
	</div>
<p>我们可以把它们写成公式：</p>
<div class="mc-orig-def mc-orig-center mc-orig-large">摄氏度到华氏度：&nbsp;（°C × <span class="mc-orig-f"><u>9</u><em>5</em></span>）+ 32 = °F<br>
华氏度到摄氏度：&nbsp;（°F − 32）× <span class="mc-orig-f"><u>5</u><em>9</em></span> = °C</div>&nbsp;

<h2>其他可行的方法</h2>

<h3>用 1.8 代替 9/5</h3>

<p>9/5 等于 1.8，所以也可以用这个方法：</p>
<div class="mc-orig-def mc-orig-center mc-orig-large">摄氏度到华氏度：&nbsp; °C × 1.8 + 32 = °F<br>
华氏度到摄氏度：&nbsp;（°F − 32）/ 1.8 = °C</div>
<p><br></p>
<p>为了让“×1.8”更好算，我们可以<b>乘 2 再减去 10%</b>，不过它只适用于从 °C 到 °F：</p>
<div class="mc-orig-def mc-orig-center mc-orig-large">摄氏度到华氏度：&nbsp;（°C × 2）减去 10% + 32 = °F</div>

<div class="mc-orig-example">
	<h3>例子：把 20°C<i>（一个晴好的日子）</i>换算成华氏度</h3>

	<ul>
		<li><b>20</b>×2 = 40</li>
		<li>减去 10% 是 40−4 = 36</li>
		<li>36+32 = <b>68°F</b></li>
	</ul>
	</div>
<div class="mc-orig-gap"></div>

<h3>加 40、乘、减 40</h3>

<p>因为两个温标在 <b>−40°</b> 相交（−40°C 等于 −40°F），我们可以：</p>
<ul>
	<li>加 40，</li>
	<li>乘 5/9（°F 换 °C），或乘 9/5（°C 换 °F）</li>
	<li>减 40</li>
</ul>
<p>就像这样：</p>
<div class="mc-orig-def mc-orig-center mc-orig-large">摄氏度到华氏度：&nbsp; 加 40，乘 9/5，再减 40<br>
华氏度到摄氏度：&nbsp; 加 40，乘 5/9，再减 40</div>

<div class="mc-orig-example">
	<h3>例子：把 10°C<i>（一个凉爽的日子）</i>换算成华氏度</h3>

	<ul>
		<li><b>10</b>+40 = 50</li>
		<li>50×9/5 = 90</li>
		<li>90−40 = <b>50°F</b></li>
	</ul>
	</div>
<div class="mc-orig-gap"></div>

<h3>快，但<b>不准确</b></h3>

<div class="mc-orig-def mc-orig-center mc-orig-large">摄氏度到华氏度：&nbsp; 翻倍，再加 30<br>
华氏度到摄氏度：&nbsp; 减 30，再减半</div>
<p>°C → °F 的例子：</p>
<ul>
	<li><b>0°C</b> → 0+30 → <b>30°F</b>（低了 2°）</li>
	<li><b>10°C</b> → 20+30 → <b>50°F</b>（正好！）</li>
	<li><b>30°C</b> → 60+30 → <b>90°F</b>（高了 4°）</li>
	<li><b>180°C</b> → 360+30 → <b>390°F</b>（高了 34°，不行）</li>
</ul>
<p>°F → °C 的例子：</p>
<ul>
	<li><b>40°F</b> → 10/2 → <b>5°C</b>（几乎对）</li>
	<li><b>80°F</b> → 50/2 → <b>25°C</b>（低了约 2°）</li>
	<li><b>120°F</b> → 90/2 → <b>45°C</b>（低了约 4°）</li>
	<li><b>450°F</b> → 420/2 → <b>210°C</b>（低了约 22°，不行）</li>
</ul>
<div class="mc-orig-gap"></div>

<div class="mc-orig-def">
<p class="mc-orig-float-rt"><img src="/images/measure/temperature-particles.gif" alt="温度升高时粒子振动加快的动画" height="107" width="175"></p>
<p>脚注：<b>温度</b>是衡量物体内粒子运动快慢的物理量。</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1041&amp;site=1&amp;qs=1041_1042_1043_1044_3724_3725_3726_3727_3728_3729" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1042&amp;site=1&amp;qs=1041_1042_1043_1044_3724_3725_3726_3727_3728_3729" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1043&amp;site=1&amp;qs=1041_1042_1043_1044_3724_3725_3726_3727_3728_3729" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1044&amp;site=1&amp;qs=1041_1042_1043_1044_3724_3725_3726_3727_3728_3729" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3724&amp;site=1&amp;qs=1041_1042_1043_1044_3724_3725_3726_3727_3728_3729" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3725&amp;site=1&amp;qs=1041_1042_1043_1044_3724_3725_3726_3727_3728_3729" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3726&amp;site=1&amp;qs=1041_1042_1043_1044_3724_3725_3726_3727_3728_3729" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3727&amp;site=1&amp;qs=1041_1042_1043_1044_3724_3725_3726_3727_3728_3729" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3728&amp;site=1&amp;qs=1041_1042_1043_1044_3724_3725_3726_3727_3728_3729" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3729&amp;site=1&amp;qs=1041_1042_1043_1044_3724_3725_3726_3727_3728_3729" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/measure/thermometer.html" target="_blank" rel="noopener">交互式温度计</a></li>
<li><a href="https://www.mathsisfun.com/measure/metric-us-customary-conversion-charts.html" target="_blank" rel="noopener">公制与美制换算表</a></li>
<li><a href="https://www.mathsisfun.com/measure/us-customary-metric-conversion.html" target="_blank" rel="noopener">如何把美制换算成公制</a></li>
<li><a href="https://www.mathsisfun.com/measure/metric-us-customary-conversion.html" target="_blank" rel="noopener">如何把公制换算成美制</a></li>
<li><a href="https://www.mathsisfun.com/unit-conversion-tool.html" target="_blank" rel="noopener">单位换算器</a></li>
<li><a href="https://www.mathsisfun.com/measure/index.html" target="_blank" rel="noopener">测量索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
