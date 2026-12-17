---
id: time
title: 时间——AM/PM 与 24 小时制
faithful: true
seo_title: "时间怎么读：AM/PM 与 24 小时制的区别和换算"
section: measurement
chapter: measurement-basics
category: 测量
level: 小学
summary: "一天 24 小时、每小时 60 分钟；时间可用 24 小时制或 AM/PM（12 小时制）表示，两者可以互相换算。"
interaction: unit-convert
interaction_note: "试着理解时间单位之间的换算。"
examples:
  - question: "4:45 PM 用 24 小时制怎么表示？"
    answer: "16:45"
    note: "下午 1:00 到 11:59 加 12 小时：4 + 12 = 16，所以是 16:45。"
  - question: "23:30 用 AM/PM 怎么表示？"
    answer: "11:30 PM"
    note: "13:00 到 23:59 减 12 小时并标成 PM：23 − 12 = 11，所以是 11:30 PM。"
  - question: "12:35 AM 用 24 小时制怎么表示？"
    answer: "00:35"
    note: "一天的第一个小时（12 午夜到 12:59 AM）减 12 小时：12 − 12 = 0，所以是 00:35。"
exercises:
  - kind: concept
    question: "“12 正午”是 24 小时制里的几点？"
    options:
      - "00:00"
      - "12:00"
      - "24:00"
      - "06:00"
    answer: 1
    hint: "正午是一天的中间。"
    note: "12 正午就是 24 小时制的 12:00。"
  - kind: calc
    question: "4:45 PM 用 24 小时制怎么表示？"
    options:
      - "04:45"
      - "14:45"
      - "16:45"
      - "20:45"
    answer: 2
    hint: "下午的时间要加 12 小时。"
    note: "4 + 12 = 16，所以 4:45 PM = 16:45。"
  - kind: transfer
    question: "23:30 用 AM/PM 怎么表示？"
    options:
      - "11:30 AM"
      - "11:30 PM"
      - "1:30 PM"
      - "10:30 PM"
    answer: 1
    hint: "13:00 到 23:59 减 12 小时，标成 PM。"
    note: "23 − 12 = 11，所以 23:30 = 11:30 PM。"
checks:
  - label: "4:45 PM 换算为 24 小时制的小时"
    value: "4+12"
    expect: 16
  - label: "23:30 换算为 12 小时制的小时"
    value: "23-12"
    expect: 11
  - label: "12:35 AM 换算为 24 小时制的小时"
    value: "12-12"
    expect: 0
  - label: "一天有多少分钟"
    value: "24*60"
    expect: 1440
updated: "2026-12-17"
---

<div class="mc-orig-float-lt">
<div class="mc-mif-widget" data-mif-widget="clock-digital"></div>
</div>
<p class="mc-orig-center mc-orig-large" style="width: 300px;">通常时间写成<b>时:分</b></p>
<p>一天有 24 小时，每小时有 60 分钟。</p>

<div class="mc-orig-example">
	<p>例子：<b><span class="mc-orig-larger">10:25</span></b> 表示 10 小时 25 分钟</p>
	</div>

<h2>显示时间</h2>

<div class="mc-mif-widget" data-mif-widget="clock-write"></div>

<div>表示时间主要有两种方式：“24 小时制”或“AM/PM”：</div>
<div class="mc-orig-def"><b>24 小时制：</b>时间表示成从午夜起过了多少小时多少分钟。</div>
<div class="mc-orig-def"><b>AM/PM</b>（也叫“12 小时制”）：一天被分成：
<ul style="margin: 10px 0 0 0;">
	<li>从午夜到正午的 12 小时（<b>AM</b> 时段），以及</li>
	<li>从正午到午夜的另外 12 小时（<b>PM</b> 时段）。</li>
</ul>
</div>
<p>就像这样（试着拖动滑块）：</p>

<div class="mc-mif-widget" data-mif-widget="time-am-pm"></div>
<p class="mc-orig-center"><img src="/images/measure/day-am-pm.svg" alt="一天的 AM 与 PM" height="204" width="535"></p>
<div class="mc-orig-simple-table">

	<table style="border: 0; margin: auto;">
		<tr>
			<th style="width:190px;" scope="col">
<div class="mc-orig-center"><b>AM</b></div></th>
			<th style="width:190px;" scope="col">
<div class="mc-orig-center"><b>PM</b></div></th>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>A</b>nte <b>M</b>eridiem*<br>
<i>拉丁语，意思是“正午之前”</i></div></td>
			<td>
<div class="mc-orig-center"><b>P</b>ost <b>M</b>eridiem*<br>
<i>拉丁语，意思是“正午之后”</i></div></td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center">午夜到正午</div></td>
			<td>
<div class="mc-orig-center">正午到午夜</div></td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center mc-orig-large">24 小时制：<br>
00:00 到 11:59</div></td>
			<td>
<div class="mc-orig-center mc-orig-large">24 小时制：<br>
12:00 到 23:59</div></td>
		</tr>
	</table>
</div>

<p class="mc-orig-center"><i>*到底拼作 “Meridiem” 还是 “Meridian”？看<a href="#meridiem">这里</a>。</i></p>

<h2>把 AM/PM 换算成 24 小时制</h2>

<p><b>正午之后的任何小时都加 12</b>（一天的第一个小时则减 12）：</p>
<p>一天的第一个小时（12 午夜到 12:59 AM），减 12 小时</p>
<div class="mc-orig-so">例子：12 午夜 = 00:00，12:35 AM = 00:35</div>
<p>从 1:00 AM 到 12:59 PM，不变</p>
<div class="mc-orig-so">例子：11:20 AM = 11:20，12:30 PM = 12:30</div>
<p>从 1:00 PM 到 11:59 PM，加 12 小时</p>
<div class="mc-orig-so">例子：4:45 PM = 16:45，11:50 PM = 23:50</div><br>

<h2>把 24 小时制换算成 AM/PM</h2>

<p>一天的第一个小时（00:00 到 00:59），加 12 小时，标成 “AM”</p>
<div class="mc-orig-so">例子：00:10 = 12:10 AM，00:40 = 12:40 AM</div>
<p>从 01:00 到 11:59，直接标成 “AM”</p>
<div class="mc-orig-so">例子：01:15 = 1:15 AM，11:25 = 11:25 AM</div>
<p>从 12:00 到 12:59，直接标成 “PM”</p>
<div class="mc-orig-so">例子：12:10 = 12:10 PM，12:55 = 12:55 PM</div>
<p>从 13:00 到 23:59，减 12 小时，标成 “PM”</p>
<div class="mc-orig-so">例子：14:55 = 2:55 PM，23:30 = 11:30 PM</div>

<h2>对照表</h2>

<p>下面是 24 小时制与 AM/PM 的并排对照：</p>

<div class="mc-orig-simple-table">
	<table style="border: 0; margin:auto; color:black;">
		<tr style="text-align:right;">
			<td colspan="2" style="background-color:#FFFFCC">
<div class="mc-orig-center"></div>
<div class="mc-orig-center"><b>例子：整点</b></div></td>
			<td><br>
</td>
			<td colspan="2" style="background-color:#FFFFCC">
<div class="mc-orig-center"><b>例子：过 10 分</b></div></td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#FFFFCC">
<div class="mc-orig-center"><b>24 小时制</b></div></td>
			<td style="background-color:#FFFFCC"> <b>AM / PM</b></td>
			<td><br>
</td>
			<td style="background-color:#FFFFCC">
<div class="mc-orig-center"><b>24 小时制</b></div></td>
			<td style="background-color:#FFFFCC"> <b>AM / PM</b></td>
		</tr>
		<tr style="text-align:right;">
			<td>&nbsp;</td>
			<td>&nbsp;</td>
			<td>&nbsp;</td>
			<td>&nbsp;</td>
			<td>&nbsp;</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#5577BB"><b>00:00</b></td>
			<td style="background-color:#5577BB"><b>12 午夜</b></td>
			<td><br>
</td>
			<td style="background-color:#5577BB"><b>00:10</b></td>
			<td style="background-color:#5577BB"><b>12:10 AM</b></td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#5577BB">01:00</td>
			<td style="background-color:#5577BB">1:00 AM</td>
			<td>&nbsp;</td>
			<td style="background-color:#5577BB">01:10</td>
			<td style="background-color:#5577BB">1:10 AM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#6688BB">02:00</td>
			<td style="background-color:#6688BB">2:00 AM</td>
			<td>&nbsp;</td>
			<td style="background-color:#6688BB">02:10</td>
			<td style="background-color:#6688BB">2:10 AM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#7788BB">03:00</td>
			<td style="background-color:#7788BB">3:00 AM</td>
			<td>&nbsp;</td>
			<td style="background-color:#7788BB">03:10</td>
			<td style="background-color:#7788BB">3:10 AM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#8899BB">04:00</td>
			<td style="background-color:#8899BB">4:00 AM</td>
			<td>&nbsp;</td>
			<td style="background-color:#8899BB">04:10</td>
			<td style="background-color:#8899BB">4:10 AM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#99AABB">05:00</td>
			<td style="background-color:#99AABB">5:00 AM</td>
			<td>&nbsp;</td>
			<td style="background-color:#99AABB">05:10</td>
			<td style="background-color:#99AABB">5:10 AM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#AABBCC">06:00</td>
			<td style="background-color:#AABBCC">6:00 AM</td>
			<td>&nbsp;</td>
			<td style="background-color:#AABBCC">06:10</td>
			<td style="background-color:#AABBCC">6:10 AM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#AABBCC">07:00</td>
			<td style="background-color:#AABBCC">7:00 AM</td>
			<td>&nbsp;</td>
			<td style="background-color:#AABBCC">07:10</td>
			<td style="background-color:#AABBCC">7:10 AM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#BBCCCC">08:00</td>
			<td style="background-color:#BBCCCC">8:00 AM</td>
			<td>&nbsp;</td>
			<td style="background-color:#BBCCCC">08:10</td>
			<td style="background-color:#BBCCCC">8:10 AM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#CCDDCC">09:00</td>
			<td style="background-color:#CCDDCC">9:00 AM</td>
			<td>&nbsp;</td>
			<td style="background-color:#CCDDCC">09:10</td>
			<td style="background-color:#CCDDCC">9:10 AM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#DDEECC">10:00</td>
			<td style="background-color:#DDEECC">10:00 AM</td>
			<td>&nbsp;</td>
			<td style="background-color:#DDEECC">10:10</td>
			<td style="background-color:#DDEECC">10:10 AM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#EEEECC">11:00</td>
			<td style="background-color:#EEEECC">11:00 AM</td>
			<td>&nbsp;</td>
			<td style="background-color:#EEEECC">11:10</td>
			<td style="background-color:#EEEECC">11:10 AM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#FFFFCC"><b>12:00</b></td>
			<td style="background-color:#FFFFCC"><b>12 正午</b></td>
			<td>&nbsp;</td>
			<td style="background-color:#FFFFCC"><b>12:10</b></td>
			<td style="background-color:#FFFFCC"><b>12:10 PM</b></td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#EEEECC">13:00</td>
			<td style="background-color:#EEEECC">1:00 PM</td>
			<td>&nbsp;</td>
			<td style="background-color:#EEEECC">13:10</td>
			<td style="background-color:#EEEECC">1:10 PM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#DDEECC">14:00</td>
			<td style="background-color:#DDEECC">2:00 PM</td>
			<td>&nbsp;</td>
			<td style="background-color:#DDEECC">14:10</td>
			<td style="background-color:#DDEECC">2:10 PM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#CCDDCC">15:00</td>
			<td style="background-color:#CCDDCC">3:00 PM</td>
			<td>&nbsp;</td>
			<td style="background-color:#CCDDCC">15:10</td>
			<td style="background-color:#CCDDCC">3:10 PM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#BBCCCC">16:00</td>
			<td style="background-color:#BBCCCC">4:00 PM</td>
			<td>&nbsp;</td>
			<td style="background-color:#BBCCCC">16:10</td>
			<td style="background-color:#BBCCCC">4:10 PM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#AABBCC">17:00</td>
			<td style="background-color:#AABBCC">5:00 PM</td>
			<td>&nbsp;</td>
			<td style="background-color:#AABBCC">17:10</td>
			<td style="background-color:#AABBCC">5:10 PM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#AABBCC">18:00</td>
			<td style="background-color:#AABBCC">6:00 PM</td>
			<td>&nbsp;</td>
			<td style="background-color:#AABBCC">18:10</td>
			<td style="background-color:#AABBCC">6:10 PM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#99AABB">19:00</td>
			<td style="background-color:#99AABB">7:00 PM</td>
			<td>&nbsp;</td>
			<td style="background-color:#99AABB">19:10</td>
			<td style="background-color:#99AABB">7:10 PM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#8899BB">20:00</td>
			<td style="background-color:#8899BB">8:00 PM</td>
			<td>&nbsp;</td>
			<td style="background-color:#8899BB">20:10</td>
			<td style="background-color:#8899BB">8:10 PM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#7788BB">21:00</td>
			<td style="background-color:#7788BB">9:00 PM</td>
			<td>&nbsp;</td>
			<td style="background-color:#7788BB">21:10</td>
			<td style="background-color:#7788BB">9:10 PM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#6688BB">22:00</td>
			<td style="background-color:#6688BB">10:00 PM</td>
			<td>&nbsp;</td>
			<td style="background-color:#6688BB">22:10</td>
			<td style="background-color:#6688BB">10:10 PM</td>
		</tr>
		<tr style="text-align:right;">
			<td style="background-color:#5577BB">23:00</td>
			<td style="background-color:#5577BB">11:00 PM</td>
			<td>&nbsp;</td>
			<td style="background-color:#5577BB">23:10</td>
			<td style="background-color:#5577BB">11:10 PM</td>
		</tr>
	</table>
</div>

<h2>午夜与正午</h2>

<p>“12 AM”和“12 PM”容易让人混淆，所以我们更愿意说“12 午夜”和“12 正午”。</p>

<h2>午夜算哪一天？</h2>

<p>午夜还有一个问题：没有任何信息能告诉我们“这是一天的开始还是结束”。</p>

<div class="mc-orig-example">
	<p style="float:right; margin: 0 0 5px 10px;"><img src="/images/holiday.jpg" alt="假期" height="180" width="120"></p>
	<p>想象你的朋友说，他们要在 3 月 12 日的“午夜”出发去度假，你该哪天到那里跟他们道别呢？</p>
	<p>你是 11 日到（假设他们在 12 日一开始就出发），还是 12 日到（假设他们在 12 日结束时才出发）？</p>
	<div class="mc-orig-indent50px">
	<p>最好用：</p>
	<ul>
		<li>11:59 PM 或 12:01 AM，或者</li>
		<li>23:59 或 00:01（24 小时制）</li>
	</ul>
	<p>铁路、航空公司和军队实际上就是这么做的。</p>
	</div>
</div>

<p>所以，当你看到“优惠截止到 10 月 15 日午夜”这样的话，就让他们用午夜前一分钟或后一分钟来表示，这样就不会混淆了！</p>
<p>&nbsp;</p>
<div class="mc-orig-words">

<h3 id="meridiem">关于 “Meridiem” 与 “Meridian” 的脚注</h3>

<p>“AM”应该写成 “ante meridi<b>em</b>” 还是 “ante meridi<b>an</b>”（PM 同理）？</p>
<p>官方（根据美国、澳大利亚和英国词典的说法）也是更常见的 AM 拼法是拉丁语短语 “ante <b>meridiem</b>”。我推荐用这个拼法！</p>
<p>但人们<i>有时</i>也会用 “ante meridian” 这个说法（这里的 “meridian” 指的是太阳升到最高点时天空中那条假想的线）。</p>
</div>

<p>&nbsp;</p>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=3698&amp;site=1&amp;qs=3698_3699_3700_3701_3702_3703_3704_3705_3658_3660" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3699&amp;site=1&amp;qs=3698_3699_3700_3701_3702_3703_3704_3705_3658_3660" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3700&amp;site=1&amp;qs=3698_3699_3700_3701_3702_3703_3704_3705_3658_3660" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3701&amp;site=1&amp;qs=3698_3699_3700_3701_3702_3703_3704_3705_3658_3660" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3702&amp;site=1&amp;qs=3698_3699_3700_3701_3702_3703_3704_3705_3658_3660" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3703&amp;site=1&amp;qs=3698_3699_3700_3701_3702_3703_3704_3705_3658_3660" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3704&amp;site=1&amp;qs=3698_3699_3700_3701_3702_3703_3704_3705_3658_3660" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3705&amp;site=1&amp;qs=3698_3699_3700_3701_3702_3703_3704_3705_3658_3660" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3658&amp;site=1&amp;qs=3698_3699_3700_3701_3702_3703_3704_3705_3658_3660" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3660&amp;site=1&amp;qs=3698_3699_3700_3701_3702_3703_3704_3705_3658_3660" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/time-add-subtract.html" target="_blank" rel="noopener">时间的加减</a></li>
<li><a href="https://www.mathsisfun.com/time-clocks.html" target="_blank" rel="noopener">时钟——数字钟与指针钟</a></li>
<li><a href="https://www.mathsisfun.com/sun-clock.html" target="_blank" rel="noopener">日晷</a></li>
<li><a href="https://www.mathsisfun.com/measure/clock-date-time.html" target="_blank" rel="noopener">日期与时间时钟</a></li>
<li><a href="https://www.mathsisfun.com/time-zones-world.html" target="_blank" rel="noopener">世界时区</a></li>
<li><a href="https://www.mathsisfun.com/earth-orbit.html" target="_blank" rel="noopener">地球轨道与日照</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
