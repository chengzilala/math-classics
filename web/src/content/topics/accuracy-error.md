---
id: accuracy-error
title: 准确度与精确度
faithful: true
seo_title: "准确度与精确度：区别、偏差、准确度等级与答案取位"
section: measurement
chapter: rates
category: 测量
level: 初中
summary: "准确度是测量值与真实值有多接近，精确度是各次测量值彼此之间有多接近；还要当心系统性的偏差，并让最终答案匹配最不精确的那次测量。"
interaction: unit-convert
interaction_note: "在单位换算器里试着把不同单位的测量值互相换算。"
examples:
  - question: "如果每次测量都打中同一个错误的地方，这算准确还是精确？"
    answer: "很精确，但不准确"
    note: "精确度看各次测量值彼此多接近；准确度看是否接近真实值。"
  - question: "一把只标到厘米的尺子，准确度等级是多少？"
    answer: "半厘米"
    note: "准确度等级是测量单位两侧各半个单位。"
  - question: "“大约 2 英尺”换算成毫米该写多少？"
    answer: "600 mm"
    note: "609.6 mm 显得过于精确，应匹配最不精确的那次测量。"
exercises:
  - kind: concept
    question: "准确度指的是什么？"
    options:
      - "测量值与真实值有多接近"
      - "各次测量值彼此之间有多接近"
      - "测量工具的价格"
      - "测量值保留了几位小数"
    answer: 0
    hint: "准确看的是和“实际（真实）值”的距离。"
    note: "准确度是测量值与实际（真实）值的接近程度；精确度是各测量值彼此的接近程度。"
  - kind: calc
    question: "一把只标到厘米的尺子，它的准确度等级是多少？"
    options:
      - "半个厘米"
      - "1 个厘米"
      - "2 个厘米"
      - "十分之一个厘米"
    answer: 0
    hint: "准确度等级是单位两侧各半个单位。"
    note: "只能量到最接近的 1 cm，所以准确度等级是半厘米。"
  - kind: transfer
    question: "已知狗的高度“大约 2 英尺”，换算后该取哪个答案？"
    options:
      - "600 mm"
      - "609.6 mm"
      - "60 mm"
      - "6 mm"
    answer: 0
    hint: "最终答案应与最不精确的那次测量相匹配。"
    note: "2 英尺 = 609.6 mm，但“大约 2 英尺”只精确到百毫米，所以取 600 mm。"
checks:
  - label: "厘米尺子的准确度等级（半个单位）"
    value: "1/2"
    expect: 0.5
  - label: "6.5 到 7.5 之间的范围"
    value: "7.5-6.5"
    expect: 1
  - label: "7 到 9 之间的范围"
    value: "9-7"
    expect: 2
  - label: "2 英尺等于多少毫米"
    value: "2*304.8"
    expect: 609.6
updated: "2026-12-17"
---

<p class="mc-orig-center"><i>它们的意思略有不同！</i></p>

<h3>准确度：</h3>

<p class="mc-orig-center">准确度是测量值与<b>实际（真实）值</b>有多接近。</p>

<h3>精确度：</h3>

<p class="mc-orig-center">精确度是各个测量值彼此之间有多接近。</p>


<h2>例子</h2>

<p>下面是<a href="https://www.mathsisfun.com/number-line.html" target="_blank" rel="noopener">数轴</a>上的几个数值的例子：</p>
<p class="mc-orig-center"><img src="/images/data/accuracy-precision.svg" alt="准确度与精确度" height="121" width="278"></p>
<p>还有一个射箭靶子上的例子：</p>
<div class="mc-orig-center">
<div class="mc-orig-box-plain"><img src="/images/hi-accuracy-low-precision.svg" alt="高准确度、低精确度" height="182" width="180"><br>
<b>高准确度</b><br>
低精确度</div>

<div class="mc-orig-box-plain"><img src="/images/low-accuracy-hi-precision.svg" alt="低准确度、高精确度" height="182" width="180"><br>
低准确度<br>
<b>高精确度</b></div>

<div class="mc-orig-box-plain"><img src="/images/hi-accuracy-hi-precision.svg" alt="高准确度、高精确度" height="182" width="180"><br>
<b>高准确度<br>
高精确度</b></div>

</div>

<div class="mc-orig-example">
	<h3>例子：踢中门柱</h3>

	<p class="mc-orig-float-rt"><img src="/images/soccer-teams.jpg" alt="足球球门" height="86" width="209"></p>
	<p>如果你在踢足球，总是踢中右边的门柱而不是进球，那么你<b>不</b>准确，但<b>确实</b>很精确！</p>
</div>


<h2>怎么记？</h2>

<ul class="disc">
	<li>准（a<b>C</b>curate）就是“对”（<b>C</b>orrect，正中靶心）</li>
	<li>精（p<b>R</b>ecise）就是“重复”（<b>R</b>epeating，打中同一个地方，但也许不是正确的地方）</li>
</ul>


<h2>偏差（别让精确度骗了你！）</h2>

<p>当我们多次测量某个东西，所有数值都很接近时，如果存在“<b>偏差</b>”，它们<b>可能</b>全都错了</p>
<p><b>偏差</b>是一种系统性的（固有的）误差，它让所有测量值都按某个固定量偏错。</p>
<div class="mc-orig-float-rt"> <img src="/images/measure/scales-digital-1kg.svg" alt="电子秤显示 1 kg" height="192" width="215"></div>

<h3>偏差的例子</h3>

<ul>
	<li>秤上什么都没放，却读作“1 kg”</li>
	<li>你量身高时总是穿着厚底鞋</li>
	<li>一只秒表在按下后要过半秒才停</li>
</ul>
<p>在每一种情况里，<b>所有</b>测量值都错了相同的量。这就是偏差。</p>


<h2>准确度等级</h2>

<p>测量工具的准确度取决于它能测到多小。</p>

<div class="mc-orig-example">
	<h3>例子：尺子</h3>

	<div class="mc-orig-center"><img src="/images/measure/ruler-cm-only.svg" alt="尺子" height="46" width="394"></div>
<p>一把只标到 cm（厘米）的尺子，只能量到最接近的 1 cm，所以它的准确度等级是半厘米。</p>
</div>

<p>作为一般规则：</p>
<div class="mc-orig-def">
<p>准确度等级是测量单位两侧各<b>半个单位</b>。</p>
</div>

<h3>例子：</h3>

<div class="mc-orig-simple-table">

	<table style="border: 0; margin:auto;">
		<tr style="text-align:center;">
			<td>当仪器以“1”为单位测量时<br>
任何在 <b>6½</b> 和 <b>7½</b> 之间的值都会被记作 <b>“7”</b></td>
			<td><img src="/images/accuracy-1.svg" alt="7 加减 0.5" height="108" width="215"></td>
		</tr>
		<tr style="text-align:center;">
			<td>当仪器以“2”为单位测量时<br>
任何在 <b>7</b> 和 <b>9</b> 之间的值都会被记作 <b>“8”</b></td>
			<td><img src="/images/accuracy-2.svg" alt="8 加减 1" height="108" width="215"></td>
		</tr>
	</table>
</div>

<p class="mc-orig-center"><i>（这里箭头指向同一个位置，但测量值却不同。更多内容见<a href="https://www.mathsisfun.com/measure/error-measurement.html" target="_blank" rel="noopener">测量中的误差</a>）</i></p>

<h3>答案</h3>

<p>我们的<b>最终答案</b>应该与<b>最不精确</b>的那次测量的精确度相匹配。</p>

<div class="mc-orig-example">
	<p class="mc-orig-float-rt"><img src="/images/art/sage-looks.svg" alt="狗" height="212" width="122"></p>

	<h3>例子：我们被告知这只狗大约有 2 英尺高。</h3>

	<p>我们可以把它换算成 609.6 mm，但这暗示我们知道狗的高度非常精确，精确到十分之一毫米。</p>
	<p>为了与“大约 2 英尺”的精确度相匹配，我们应该用 <b>600 mm</b>。</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=5000&amp;site=1&amp;qs=5000_1872_1873_1874_1875_3788_3789_3790_3791_5001" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1872&amp;site=1&amp;qs=5000_1872_1873_1874_1875_3788_3789_3790_3791_5001" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1873&amp;site=1&amp;qs=5000_1872_1873_1874_1875_3788_3789_3790_3791_5001" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1874&amp;site=1&amp;qs=5000_1872_1873_1874_1875_3788_3789_3790_3791_5001" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1875&amp;site=1&amp;qs=5000_1872_1873_1874_1875_3788_3789_3790_3791_5001" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3788&amp;site=1&amp;qs=5000_1872_1873_1874_1875_3788_3789_3790_3791_5001" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3789&amp;site=1&amp;qs=5000_1872_1873_1874_1875_3788_3789_3790_3791_5001" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3790&amp;site=1&amp;qs=5000_1872_1873_1874_1875_3788_3789_3790_3791_5001" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3791&amp;site=1&amp;qs=5000_1872_1873_1874_1875_3788_3789_3790_3791_5001" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5001&amp;site=1&amp;qs=5000_1872_1873_1874_1875_3788_3789_3790_3791_5001" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/measure/error-measurement.html" target="_blank" rel="noopener">测量中的误差</a></li>
<li><a href="https://www.mathsisfun.com/data/standard-deviation.html" target="_blank" rel="noopener">标准差与方差</a></li>
<li><a href="https://www.mathsisfun.com/length-conversion.html" target="_blank" rel="noopener">如何换算长度</a></li>
<li><a href="https://www.mathsisfun.com/measure/metric-system-numbers.html" target="_blank" rel="noopener">公制里一些有趣的数字</a></li>
<li><a href="https://www.mathsisfun.com/unit-conversion-tool.html" target="_blank" rel="noopener">单位换算器</a></li>
<li><a href="https://www.mathsisfun.com/data/index.html" target="_blank" rel="noopener">概率与统计索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
