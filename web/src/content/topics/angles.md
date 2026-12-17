---
id: angles
title: 角
faithful: true
seo_title: "角是什么？锐角、直角、钝角、平角、周角与角的命名图文讲解"
section: geometry
chapter: angles
category: 几何
level: 小学
summary: "角衡量转动的多少；按大小分为锐角、直角、钝角、平角、周角和优角，角有顶点和两条边，还可以用字母或三个点来命名。"
interaction: triangle-classify
interaction_note: "拖动角的一条边，看角的度数和名称怎么变化。"
examples:
  - question: "一个角正好是 90°，它叫什么角？"
    answer: "直角"
    note: "正好 90° 的角是直角。"
  - question: "一个角大于 90° 但小于 180°，它叫什么角？"
    answer: "钝角"
    note: "大于 90° 且小于 180° 的角是钝角。"
  - question: "一个角正好是 180°，它叫什么角？"
    answer: "平角"
    note: "正好 180° 的角是平角，两条边成一条直线。"
  - question: "−67° 的角是向哪个方向转的？"
    answer: "顺时针"
    note: "正角逆时针转，负角顺时针转，所以 −67° 是顺时针转 67°。"
exercises:
  - kind: concept
    question: "一个大于 180° 的角叫什么？"
    options:
      - 优角（反射角）
      - 锐角
      - 钝角
      - 平角
    answer: 0
    hint: "超过 180° 的角有专门的名称。"
    note: "大于 180° 的角叫优角（reflex angle）；锐角小于 90°，钝角在 90° 到 180° 之间。"
  - kind: calc
    question: "一个平角减去一个直角，剩下多少度？"
    options:
      - 90°
      - 180°
      - 0°
      - 45°
    answer: 0
    hint: "平角是 180°，直角是 90°。"
    note: "180° − 90° = 90°，剩下的还是一个直角。"
  - kind: transfer
    question: "用三个字母给角命名时，中间的字母表示什么？"
    options:
      - 角的顶点
      - 角的一条边
      - 角的大小
      - 角的名称
    answer: 0
    hint: "中间的字母是角“真正所在”的位置。"
    note: "用三个字母命名时，中间的字母就是角的顶点；比如角 “a” 也可以叫 “BAC”。"
checks:
  - label: 平角减直角
    value: "180 - 90"
    expect: "90"
  - label: 周角减平角
    value: "360 - 180"
    expect: "180"
  - label: 直角的两倍
    value: "90*2"
    expect: "180"
  - label: 负角 -67 的大小
    value: "abs(-67)"
    expect: "67"
  - label: 两个直角拼起来
    value: "90 + 90"
    expect: "180"
  - label: 四个直角拼成周角
    value: "4*90"
    expect: "360"
updated: "2026-12-17"
---

<div class="mc-orig-video">
<iframe src="https://www.youtube.com/embed/dFgaNHiaYw4" title="角" loading="lazy" allowfullscreen></iframe>
</div>

<p class="mc-orig-center"><i><b>角衡量的是转动的多少</b></i></p>

<h2>角的名称</h2>

<h3>角越大，名称就变：</h3>

<p class="mc-orig-center"><img src="/images/geometry/angle-types.svg" alt="角的类型" height="83" width="527"></p>
<div class="mc-orig-simple-table">

	<table style="border: 0; margin: auto;">
		<tr>
			<th scope="col">角的类型</th>
			<th scope="col">说明</th>
		</tr>
		<tr>
			<td><a href="https://www.mathsisfun.com/acute.html" target="_blank" rel="noopener">锐角</a></td>
			<td>小于 90°</td>
		</tr>
		<tr>
			<td><a href="https://www.mathsisfun.com/rightangle.html" target="_blank" rel="noopener">直角</a></td>
			<td>正好 90°</td>
		</tr>
		<tr>
			<td><a href="https://www.mathsisfun.com/obtuse.html" target="_blank" rel="noopener">钝角</a></td>
			<td>大于 90° 但<br>
小于 180°</td>
		</tr>
		<tr>
			<td><a href="https://www.mathsisfun.com/geometry/straight-angle.html" target="_blank" rel="noopener">平角</a></td>
			<td>正好 180°</td>
		</tr>
		<tr>
			<td><a href="https://www.mathsisfun.com/reflex.html" target="_blank" rel="noopener">优角</a></td>
			<td>大于 180°</td>
		</tr>
		<tr>
			<td><a href="https://www.mathsisfun.com/geometry/full-rotation.html" target="_blank" rel="noopener">周角</a></td>
			<td>正好 360°</td>
		</tr>
	</table>
</div>

<p>动手试一试：</p>
<div style="width: 400px; margin: auto;">

<div class="mc-mif-widget" data-mif-widget="geom-angle-drag"></div>

</div>

<div class="mc-orig-simple-table">

	<table style="border: 0; margin: auto;">
		<tr>
			<td>

<h3>一张图看懂</h3>

<p>这张图可能更容易记住：</p>
<p>另外：<b>锐角（Acute）、钝角（Obtuse）</b>和<b>优角（Reflex）</b>是按字母顺序排列的。</p></td>
			<td><img src="/images/geometry/angle-types-together.svg" alt="各种角放在一张图里" height="174" width="193"></td>
		</tr>
	</table>
</div>

<p class="mc-orig-center"><img src="/images/geometry/acute-text.svg" alt="acute" height="83" width="204"><br>
另外：字母 “A” 里也有一个锐角。</p>

<h2>注意你量的是哪个角</h2>

	<table style="border: 0; margin: auto;">
		<tr style="text-align: center;">
			<td><img src="/images/geometry/angle-obtuse-vs-reflex.svg" alt="钝角和优角的对比" height="141" width="167"></td>
		</tr>
		<tr style="text-align: center;">
			<td>较小的那个角是<b>钝角</b>，<br>
但较大的那个角是<b>优角</b></td>
		</tr>
	</table>

<p>所以给角命名时，一定要弄清楚<b>问的是哪一个角</b>！</p>

<h2>正角和负角</h2>

<p>从一条线开始量角时：</p>
<ul>
	<li><b>正</b>角沿<a href="https://www.mathsisfun.com/geometry/clockwise-counterclockwise.html" target="_blank" rel="noopener">逆时针</a>方向转（和钟表指针转动的方向相反）</li>
	<li><b>负</b>角沿顺时针方向转</li>
</ul>
<p class="mc-orig-center"><img src="/images/geometry/positive-negative-angle.svg" alt="正角和负角" height="126" width="285"></p>

<div class="mc-orig-example">
	<h3>例子：−67°</h3>

	<p class="mc-orig-center"><img src="/images/geometry/negative-67-angle.svg" alt="负 67 度" height="84" width="111"></p>
</div>

<div class="mc-orig-gap"></div>
<p class="mc-orig-float-lt"><img src="/images/geometry/angle.svg" alt="角" height="158" width="135"></p>

<h2>角的组成</h2>

<p>角的拐角点叫<b>顶点</b></p>
<p>两条直的边叫<b>边</b>（角的边）</p>
<p>角就是两条边之间的<i>转动量</i>。</p>
<div class="mc-orig-gap"></div>

<h2>怎么给角标名称</h2>

<p class="mc-orig-float-rt"><img src="/images/geometry/angles.svg" alt="角" height="195" width="186"></p>
<p>给角标名称主要有两种方法：</p>
<p>1. 给角起一个名字，通常用小写字母，比如 <b>a</b> 或 <b>b</b>，有时也用希腊字母，比如 <span class="mc-orig-times">α</span>（alpha）或 <b>θ</b>（theta）</p>
<p>2. 或者用图形上确定这个角的三个字母，中间的字母就是角所在的位置（它的顶点）。</p>
<p>例子：角 “<b>a</b>” 就是 “<b>BAC</b>”，角 “<b>θ</b>” 就是 “<b>BCD</b>”</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=800&amp;site=1&amp;qs=800_801_802_803_804_805_3276_3277_3278_3279" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=801&amp;site=1&amp;qs=800_801_802_803_804_805_3276_3277_3278_3279" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=802&amp;site=1&amp;qs=800_801_802_803_804_805_3276_3277_3278_3279" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=803&amp;site=1&amp;qs=800_801_802_803_804_805_3276_3277_3278_3279" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=804&amp;site=1&amp;qs=800_801_802_803_804_805_3276_3277_3278_3279" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=805&amp;site=1&amp;qs=800_801_802_803_804_805_3276_3277_3278_3279" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3276&amp;site=1&amp;qs=800_801_802_803_804_805_3276_3277_3278_3279" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3277&amp;site=1&amp;qs=800_801_802_803_804_805_3276_3277_3278_3279" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3278&amp;site=1&amp;qs=800_801_802_803_804_805_3276_3277_3278_3279" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3279&amp;site=1&amp;qs=800_801_802_803_804_805_3276_3277_3278_3279" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/degrees.html" target="_blank" rel="noopener">度（角）</a></li>
<li><a href="https://www.mathsisfun.com/geometry/parallel-lines.html" target="_blank" rel="noopener">平行线与角的对</a></li>
<li><a href="https://www.mathsisfun.com/geometry/supplementary-angles.html" target="_blank" rel="noopener">补角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/complementary-angles.html" target="_blank" rel="noopener">余角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/interior-angles.html" target="_blank" rel="noopener">内角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/exterior-angles.html" target="_blank" rel="noopener">外角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
