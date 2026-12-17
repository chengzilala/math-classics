---
id: circle-theorems
title: 圆定理
faithful: true
seo_title: "圆定理：圆周角、半圆上的直角、圆内接四边形与切线角图文讲解"
section: geometry
chapter: circles-advanced
category: 几何
level: 高中
summary: "圆里关于角的一组定理：同弧所对的圆周角相等，圆周角是圆心角的一半，直径所对的圆周角是直角，圆内接四边形的对角相加等于 180°，切线与半径成直角。"
interaction: circle-area
interaction_note: "拖动圆上的点，看圆周角和圆心角、直径所对的角怎么变化。"
examples:
  - question: "∠PRQ = 62°，O 是圆心，∠POQ 是多少度？"
    answer: "124°"
    note: "圆心角是圆周角的两倍：∠POQ = 2 × 62° = 124°。"
  - question: "∠ADB = 32°，∠BXC = 85°，那么 ∠CBX 是多少度？"
    answer: "63°"
    note: "∠ACB = ∠ADB = 32°，也就是 ∠XCB = 32°；再由三角形内角和 180°：180° − 85° − 32° = 63°。"
  - question: "∠ACB 是直径所对的圆周角，∠ABC = 55°，那么 ∠BAC 是多少度？"
    answer: "35°"
    note: "直径所对的圆周角 ∠ACB = 90°；180° − 55° − 90° = 35°。"
  - question: "圆内接四边形 WXYZ 中，∠WZY = 69°，那么 ∠WXY 是多少度？"
    answer: "111°"
    note: "圆内接四边形的对角相加等于 180°：180° − 69° = 111°。"
exercises:
  - kind: concept
    question: "以圆的直径为边所对的圆周角是多少度？"
    options:
      - "90°"
      - "180°"
      - "45°"
      - "60°"
    answer: 0
    hint: "半圆上的角定理（泰勒斯定理）：圆心角是 180°，圆周角是它的一半。"
    note: "直径所对的圆心角是 180°（一条直线），所以圆周角是 180° ÷ 2 = 90°。"
  - kind: calc
    question: "圆周角 a = 40°，同一段弧所对的圆心角是多少度？"
    options:
      - "80°"
      - "40°"
      - "20°"
      - "140°"
    answer: 0
    hint: "圆周角是圆心角的一半。"
    note: "圆心角 = 2 × 圆周角 = 2 × 40° = 80°。"
  - kind: transfer
    question: "圆内接四边形的一个角是 85°，与它相对的角是多少度？"
    options:
      - "95°"
      - "85°"
      - "105°"
      - "180°"
    answer: 0
    hint: "圆内接四边形的对角相加等于 180°。"
    note: "180° − 85° = 95°。"
checks:
  - label: 圆周角 62 度对应的圆心角
    value: "2*62"
    expect: "124"
  - label: 三角形 BXC 中求角 CBX
    value: "180 - 85 - 32"
    expect: "63"
  - label: 半圆中求角 BAC
    value: "180 - 55 - 90"
    expect: "35"
  - label: 圆内接四边形对角
    value: "180 - 69"
    expect: "111"
  - label: 一半的直角关系
    value: "180/2"
    expect: "90"
updated: "2026-12-17"
---

<p class="mc-orig-center">关于角和圆的一些有趣的事情</p>

<h2>圆周角</h2>

<p>首先，来个定义：</p>
<div class="mc-orig-def">
<p class="mc-orig-center"><b>圆周角</b>：由坐在圆周上的点组成的角。</p>
</div>

<p class="mc-orig-center"><img src="/images/geometry/inscribed-angle.svg" alt="圆周角 ABC，顶点 B 在圆周上，端点为 A 和 C" height="194" width="198"><br>
<span class="mc-orig-larger">A 和 C 是“端点”<br>
B 是“顶点”</span></p>
<p>在这里玩一玩：</p>

<div class="mc-mif-widget" data-mif-widget="geom-circle-inscribe"></div>
<p class="mc-orig-center">当你移动点“B”时，角会发生什么变化？</p>

<h2>圆周角定理</h2>

<p>保持端点固定……</p>
<p class="mc-orig-center">……角 <span class="mc-orig-large">a°</span> <b>总是一样的</b>，<br>
无论它在端点之间同一段<b>弧</b>上的哪个位置：</p>
<p class="mc-orig-center"><img src="/images/geometry/inscribed-angle-2.svg" alt="同一段弧上不同顶点的圆周角，它们都等于 a 度" height="173" width="173"><br>
（叫做<b>同弧所对圆周角定理</b>）</p>
<p><b>而且</b>，圆周角 <span class="mc-orig-large">a°</span> 是圆心角 <span class="mc-orig-large">2a°</span> 的一半</p>
<p class="mc-orig-center"><img src="/images/geometry/inscribed-angle-1.svg" alt="圆周上的圆周角 a 与圆心处对应的圆心角 2a" height="173" width="173"><br>
（叫做<b>圆心角定理</b>）&nbsp;</p>
<p>在这里试一试（由于四舍五入，不总是精确）：</p>

<div class="mc-mif-widget" data-mif-widget="geom-circle-inscribe2"></div>

<div class="mc-orig-example">
	<h3>例子：∠POQ 是多少度？（O 是圆心）</h3>

	<p class="mc-orig-center"><img src="/images/geometry/inscribed-angle-ex1.svg" alt="圆中圆周角 PRQ 为 62 度，O 是圆心，要求圆心角 POQ" height="155" width="167"></p>
	<p>∠POQ = 2 × ∠PRQ = 2 × 62° = <b>124°</b></p>
</div>

<div class="mc-orig-example">
	<h3>例子：∠CBX 是多少度？</h3>

	<p class="mc-orig-float-lt"><img src="/images/geometry/inscribed-angle-ex2.svg" alt="圆上有 A、D、B、C、X 各点。角 ADB 是 32 度，角 BXC 是 85 度。X 在线段 BC 上" height="167" width="175"></p>
	<p>∠ADB = 32°，它也等于 ∠ACB。</p>
	<p>而且 ∠ACB 也等于 ∠XCB。</p>
	<p>所以在三角形 BXC 中，我们知道 ∠BXC = 85°，∠XCB = 32°</p>
	<p>现在用三角形内角和是 180°：</p>
	<div class="mc-orig-so">∠CBX + ∠BXC + ∠XCB = 180°</div>
	<div class="mc-orig-so">∠CBX + 85° + 32° = 180°</div>
	<div class="mc-orig-so">∠CBX = 63°</div>
</div>

<h2>半圆上的角（泰勒斯定理）</h2>

<p>以圆的直径为边所<b>对</b>的圆周角总是直角：</p>
<p class="mc-orig-center"><img src="/images/geometry/angle-semicircle-1.svg" alt="圆中有一条直径，以及这条直径所对的圆周角，清楚地标为 90 度" height="173" width="173"><br>
<i>（端点是圆直径的两端，<br>
顶点可以在圆周上的任何位置。）</i></p>
<p>在这里玩一玩：</p>

<div class="mc-mif-widget" data-mif-widget="geom-circle-thales"></div>

	<table style="border: 0; margin:auto;">
		<tr>
			<td>
<p>为什么？因为：</p>
<p>圆周角 <span class="mc-orig-large">90°</span> 是圆心角 <span class="mc-orig-large">180°</span> 的一半</p>
<p>（用上面的“圆心角定理”）</p></td>
			<td><img src="/images/geometry/angle-semicircle-1a.gif" alt="动画：半圆中 90 度的圆周角及其对应的 180 度圆心角（一条直线）" height="180" width="182"></td>
		</tr>
	</table>
<div class="mc-orig-gap"></div>

<h3>它成立的另一个好理由</h3>

<p class="mc-orig-float-lt"><img src="/images/geometry/angle-semicircle-2.gif" alt="动画：半圆中的内接三角形绕圆心旋转，拼成一个长方形，显示出直角" height="180" width="184"></p>
<p class="mc-orig-float-rt"><img src="/images/geometry/angle-semicircle-3.gif" alt="动画：突出显示旋转内接三角形所拼成长方形的边和角，强调 90 度的内角" height="182" width="183"></p>
<p>我们还可以把这个图形旋转 180° 来拼成一个长方形！</p>
<p>它<b>确实</b>是长方形，因为所有边都平行，而且两条对角线相等。</p>
<p>因此它的内角都是直角（90°）。</p>

<div class="mc-orig-example">
	<h3>例子：∠BAC 是多少度？</h3>

	<p class="mc-orig-center"><img src="/images/geometry/inscribed-angle-ex3.svg" alt="圆中有一条直径和内接三角形 ABC，其中角 ABC 是 55 度，要求角 BAC" height="162" width="183"></p>
	<p>半圆上的角定理告诉我们 ∠ACB = 90°</p>
	<p>现在用三角形内角和 180° 来求 ∠BAC：</p>
	<div class="mc-orig-so">∠BAC + 55° + 90° = 180°</div>
	<div class="mc-orig-so">∠BAC = 35°</div>
</div>

<div class="mc-orig-gap"></div>
<p class="mc-orig-center"><img src="/images/geometry/angle-semicircle-4.gif" alt="动画：以直径为边所对的圆周角，顶点沿圆周移动，始终保持 90 度" height="98" width="183"><br>
就是这样！无论那个角在圆周上的<b>哪里</b>，<br>
它<b>总是 90°</b></p>

<h3>找圆心</h3>

<p class="mc-orig-float-rt"><img src="/images/geometry/circle-theorems-diameters.svg" alt="通过从直角画出两条垂直的直径来找圆心" height="173" width="173"></p>
<p>我们可以用这个想法来找一个圆的圆心：</p>
<ul>
	<li>从圆周上任意一点画一个直角，然后沿着两条边与圆相交的地方画出直径</li>
	<li>再换一条不同的直径做一次</li>
</ul>
<p>两条直径交叉的地方就是圆心！</p>
<p><br></p>

<h3>由两个相对的点画圆</h3>

<p>当我们知道圆上两个相对的点时，我们就能画出这个圆。</p>
<p>在那些点上放些大头针或钉子，然后像这样用一把木工直角尺：</p>
<p class="mc-orig-center"><img src="/images/geometry/circle-theorems-thales-draw.svg" alt="让木工直角尺贴着两个固定的钉子滑动来画圆" height="218" width="236"></p>
<p>因为直角尺的角总是 90°，在保持两条边都贴着钉子的同时滑动它，就会迫使这个角画出一个完美的半圆。</p>

<h2>圆内接四边形</h2>

	<table style="border: 0;">
		<tr>
			<td>

<p style="text-align: right;">一个“圆内接”<a href="https://www.mathsisfun.com/quadrilaterals.html" target="_blank" rel="noopener">四边形</a>的每个顶点都在圆周上：</p></td>
			<td><img src="/images/geometry/quadrilateral-cyclic-1.svg" alt="圆内画着一个四边形，它的四个顶点都在圆周上，这就是圆内接四边形" height="173" width="173"></td>
		</tr>
		<tr>
			<td>

<p id="firstHeading3">圆内接四边形的<b>对角相加等于 180°</b>：</p>
<div class="mc-orig-center">a + c = 180°<br>
b + d = 180°</div></td>
			<td><img src="/images/geometry/quadrilateral-cyclic-2.svg" alt="圆内接四边形，对角分别标为 a 和 c、b 和 d，说明对角相加等于 180 度（a+c=180，b+d=180）" height="173" width="173"></td>
		</tr>
	</table>

<div class="mc-orig-example">
	<h3>例子：∠WXY 是多少度？</h3>

	<p class="mc-orig-center"><img src="/images/geometry/inscribed-angle-ex4.svg" alt="圆内接四边形 WXYZ，角 WZY 标为 69 度，要求与 WZY 相对的角 WXY" height="154" width="165"></p>
	<p>圆内接四边形的对角相加等于 180°</p>
	<div class="mc-orig-so">∠WZY + ∠WXY = 180°</div>
	<div class="mc-orig-so">69° + ∠WXY = 180°</div>
	<div class="mc-orig-so">∠WXY = 111°</div>
</div>

<div class="mc-orig-gap"></div>
<p class="mc-orig-float-lt"><img src="/images/geometry/angle-tangent.svg" alt="圆与一条直线相切于一点。从圆心到切点画了一条半径，它与切线成直角（90 度）" height="232" width="227"></p>

<h2>切线角</h2>

<p><a href="https://www.mathsisfun.com/geometry/tangent-secant-lines.html" target="_blank" rel="noopener">切线</a>只在一点接触圆。</p>
<p>它总是与圆的半径成直角。</p>
<div style="clear:both"></div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1012&amp;site=1&amp;qs=1012_3240_1013_3241_1014_3242_1015_3243_1016_3244" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3240&amp;site=1&amp;qs=1012_3240_1013_3241_1014_3242_1015_3243_1016_3244" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1013&amp;site=1&amp;qs=1012_3240_1013_3241_1014_3242_1015_3243_1016_3244" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3241&amp;site=1&amp;qs=1012_3240_1013_3241_1014_3242_1015_3243_1016_3244" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1014&amp;site=1&amp;qs=1012_3240_1013_3241_1014_3242_1015_3243_1016_3244" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3242&amp;site=1&amp;qs=1012_3240_1013_3241_1014_3242_1015_3243_1016_3244" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1015&amp;site=1&amp;qs=1012_3240_1013_3241_1014_3242_1015_3243_1016_3244" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3243&amp;site=1&amp;qs=1012_3240_1013_3241_1014_3242_1015_3243_1016_3244" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1016&amp;site=1&amp;qs=1012_3240_1013_3241_1014_3242_1015_3243_1016_3244" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3244&amp;site=1&amp;qs=1012_3240_1013_3241_1014_3242_1015_3243_1016_3244" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/circle.html" target="_blank" rel="noopener">圆</a></li>
<li><a href="https://www.mathsisfun.com/geometry/circle-chords.html" target="_blank" rel="noopener">圆的弦</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
