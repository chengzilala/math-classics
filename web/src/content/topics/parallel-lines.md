---
id: parallel-lines
title: 平行线与截线
faithful: true
seo_title: "平行线与截线：同位角、内错角、外错角、同旁内角图文讲解"
section: geometry
chapter: angles
category: 几何
level: 初中
summary: "两条直线永远保持相同距离、不相交就是平行；平行线被截线所截时，会形成同位角、内错角、外错角、同旁内角等有固定关系的角对，可以用来判定两直线是否平行。"
interaction: triangle-classify
interaction_note: "拖动直线上的点，观察各角对之间的关系。"
examples:
  - question: "两条直线被截线所截，一对同位角都是 110°，这两条直线平行吗？"
    answer: "平行"
    note: "同位角相等（110° = 110°），可以判定两条直线平行。"
  - question: "两条直线被截线所截，一对同旁内角分别是 81° 和 101°，它们加起来是多少度？这两条直线平行吗？"
    answer: "182°，不平行"
    note: "同旁内角要相加等于 180° 两直线才平行；81° + 101° = 182° ≠ 180°，所以不平行。"
  - question: "两条平行线被截线所截，一对内错角都是 70°，另一条内错角是多少度？"
    answer: "70°"
    note: "两直线平行时，内错角相等，所以都是 70°。"
  - question: "两条平行线被截线所截，一对同旁内角中一个是 65°，另一个是多少度？"
    answer: "115°"
    note: "两直线平行时，同旁内角相加等于 180°，180° − 65° = 115°。"
exercises:
  - kind: concept
    question: "两条平行线被一条截线所截，下面哪一组角一定相等？"
    options:
      - 同位角
      - 同旁内角
      - 平角
      - 周角
    answer: 0
    hint: "同位角在两条直线的同一侧、截线的同一方向。"
    note: "两直线平行时，同位角相等、内错角相等、外错角相等；同旁内角相加等于 180°。"
  - kind: calc
    question: "两条平行线被截线所截，一个内错角是 70°，与它对应的另一个内错角是多少度？"
    options:
      - 70°
      - 110°
      - 20°
      - 180°
    answer: 0
    hint: "两直线平行时，内错角相等。"
    note: "两直线平行，内错角相等，所以另一个也是 70°。"
  - kind: transfer
    question: "两条直线被截线所截，一对同旁内角分别是 100° 和 80°，这两条直线平行吗？"
    options:
      - 平行，因为 100° + 80° = 180°
      - 不平行，因为同旁内角不相等
      - 不平行，因为 100° + 80° ≠ 180°
      - 无法判断
    answer: 0
    hint: "同旁内角相加是 180° 就可以判定平行。"
    note: "同旁内角相加等于 180°，所以两直线平行。"
checks:
  - label: 同旁内角 81 加 101
    value: "81 + 101"
    expect: "182"
  - label: 同旁内角 65 的补角
    value: "180 - 65"
    expect: "115"
  - label: 同旁内角 100 与 80 之和
    value: "100 + 80"
    expect: "180"
  - label: 同位角 110 相等时的差
    value: "110 - 110"
    expect: "0"
  - label: 同旁内角 70 的补角
    value: "180 - 70"
    expect: "110"
  - label: 一对同旁内角之和
    value: "75 + 105"
    expect: "180"
updated: "2026-12-17"
---

<h2>平行线</h2>

<p>如果两条<a href="https://www.mathsisfun.com/geometry/line.html" target="_blank" rel="noopener">直线</a>始终相距同样的距离（叫“等距”），并且永远不相交，它们就是平行的。记住：</p>

<h3 class="mc-orig-center">始终相距同样的距离，永远不碰到<i>。</i></h3>

<p>下面的每个例子里，红线都和蓝线平行：</p>
<div class="mc-orig-box-row">
<div class="mc-orig-box"><img src="/images/geometry/parallel.svg" alt="两条水平平行线，一条红色一条蓝色，保持固定距离" height="78" width="196"><br>
例 1</div>
<div class="mc-orig-box"><img src="/images/geometry/parallel-also.svg" alt="两条倾斜的平行线，一条红色一条蓝色，保持固定距离" height="76" width="191"><br>
例 2</div>
</div>

<p>平行线也指向同一个方向。</p>
<div class="mc-orig-fun">
<p class="mc-orig-center">平行线有那么多共同点，可惜它们永远不会相遇！</p>
</div>

<h3>动手试一试：</h3>

<div class="mc-mif-widget" data-mif-widget="geom-parallel"></div>

<h2>角的对</h2>

<p class="mc-orig-float-rt"><img src="/images/geometry/parallel-angle-example.svg" alt="平行线被截线所截，形成八个标号的角" height="208" width="175"></p>
<p>当平行线被另一条线（叫<a href="https://www.mathsisfun.com/geometry/transversal.html" target="_blank" rel="noopener">截线</a>）穿过时，就会出现特殊的角关系。</p>
<p>在这个例子里，许多角相等，组成了有专门名称的<b>角对</b>。</p>
<div class="mc-orig-gap"></div>
<p>点击下面每个名称，看它被高亮出来：</p>
<div style="clear: both;"></div>

<div class="mc-mif-widget" data-mif-widget="geom-parallel-pair"></div>
<p>现在在这里玩一玩。试着拖动点，选择不同的角类型。你也可以把“平行”打开或关掉：</p>

<div class="mc-mif-widget" data-mif-widget="geom-line-para"></div>
<div class="mc-orig-gap"></div>

<div style="border: 1px solid #d4a017; border-left: 7px solid #d4a017; border-right: 7px solid #d4a017; padding: 0 2rem; margin: 30px 0; border-radius: 9px; background: #fff9e6;">
<p>如果平行线图里我们只知道<i>一个</i>角，能不能把其他所有角都求出来？</p>
</div>

<h2>判定平行线</h2>

<p>这些特殊的<b>角对</b>中，有一些可以用来判断两条直线是不是真的平行：</p>
<div class="mc-orig-box-row">
<div class="mc-orig-box" style="min-width: 200px;">

	<table style="border: 0; margin: auto; min-width: 300px;">
		<tr>
			<td>

	<table style="border: 0;">
		<tr style="text-align: center;">
			<td class="mc-orig-larger">只要有一组……</td>
			<td><i>例子：<br>
（见右图）</i></td>
		</tr>
		<tr style="text-align: center;">
			<td><a href="https://www.mathsisfun.com/geometry/corresponding-angles.html" target="_blank" rel="noopener">同位角</a>相等</td>
			<td><i>a = e</i></td>
		</tr>
		<tr style="text-align: center;">
			<td>或</td>
			<td>&nbsp;</td>
		</tr>
		<tr style="text-align: center;">
			<td><a href="https://www.mathsisfun.com/geometry/alternate-interior-angles.html" target="_blank" rel="noopener">内错角</a>相等</td>
			<td><i>c = f</i></td>
		</tr>
		<tr style="text-align: center;">
			<td>或</td>
			<td>&nbsp;</td>
		</tr>
		<tr style="text-align: center;">
			<td><a href="https://www.mathsisfun.com/geometry/alternate-exterior-angles.html" target="_blank" rel="noopener">外错角</a>相等</td>
			<td><i>b = g</i></td>
		</tr>
		<tr style="text-align: center;">
			<td>或</td>
			<td>&nbsp;</td>
		</tr>
		<tr style="text-align: center;">
			<td><a href="https://www.mathsisfun.com/geometry/consecutive-interior-angles.html" target="_blank" rel="noopener">同旁内角</a>相加等于 180&deg;</td>
			<td><i>d + f = 180&deg;</i></td>
		</tr>
		<tr style="text-align: center;">
			<td class="mc-orig-larger">&nbsp;</td>
			<td>&nbsp;</td>
		</tr>
		<tr style="text-align: center;">
			<td colspan="2" class="mc-orig-larger">……那么这两条直线就<b>平行</b></td>
		</tr>
	</table></td>
			<td></td>
		</tr>
	</table>
</div>

<div class="mc-orig-box" style="align-self: flex-start;"><img src="/images/geometry/parallel-lines-pair.svg" alt="平行线被截线所截，各角标为 a 到 h，方便对比" height="208" width="169"></div>
</div>

<h2>例子</h2>

<div class="mc-orig-beach">

	<table style="border: 0; margin: auto;">
		<tr>
			<td style="text-align: right;">这两条直线<b>是</b>平行的，因为有一对<a href="https://www.mathsisfun.com/geometry/corresponding-angles.html" target="_blank" rel="noopener">同位角</a>相等。</td>
			<td style="width: 220px;"><img src="/images/geometry/parallel-angle-example3.gif" alt="两条平行线被截线所截，相等的同位角都是 110 度" style="border: 3px solid aqua; border-radius: 3px; background-color: aqua;" height="200" width="219"></td>
		</tr>
		<tr>
			<td style="text-align: right;"><img src="/images/geometry/parallel-angle-example2.gif" alt="两条不平行的直线，同旁内角为 81 度和 101 度" style="border: 3px solid aqua; border-radius: 3px; background-color: aqua;" height="199" width="200"></td>
			<td style="width: 220px;">这两条直线<b>不是</b>平行的，因为一对<a href="https://www.mathsisfun.com/geometry/consecutive-interior-angles.html" target="_blank" rel="noopener">同旁内角</a>相加不等于 180&deg;（81&deg; + 101&deg; = 182&deg;）</td>
		</tr>
		<tr>
			<td style="text-align: right;">这两条直线<b>是</b>平行的，因为一对<a href="https://www.mathsisfun.com/geometry/alternate-interior-angles.html" target="_blank" rel="noopener">内错角</a>相等</td>
			<td style="width: 220px;"><img src="/images/geometry/parallel-angle-example1.gif" alt="两条平行线，相等的内错角都是 70 度" style="border: 3px solid aqua; border-radius: 3px; background-color: aqua;" height="200" width="220"></td>
		</tr>
	</table>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=813&amp;site=1&amp;qs=813_814_1783_3298_815_816_1784_1785_3299_3300" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=814&amp;site=1&amp;qs=813_814_1783_3298_815_816_1784_1785_3299_3300" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1783&amp;site=1&amp;qs=813_814_1783_3298_815_816_1784_1785_3299_3300" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3298&amp;site=1&amp;qs=813_814_1783_3298_815_816_1784_1785_3299_3300" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=815&amp;site=1&amp;qs=813_814_1783_3298_815_816_1784_1785_3299_3300" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=816&amp;site=1&amp;qs=813_814_1783_3298_815_816_1784_1785_3299_3300" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1784&amp;site=1&amp;qs=813_814_1783_3298_815_816_1784_1785_3299_3300" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1785&amp;site=1&amp;qs=813_814_1783_3298_815_816_1784_1785_3299_3300" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3299&amp;site=1&amp;qs=813_814_1783_3298_815_816_1784_1785_3299_3300" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3300&amp;site=1&amp;qs=813_814_1783_3298_815_816_1784_1785_3299_3300" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/angle180.html" target="_blank" rel="noopener">直线上的角</a></li>
<li><a href="https://www.mathsisfun.com/angle360.html" target="_blank" rel="noopener">一个点周围的角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/transversal.html" target="_blank" rel="noopener">截线</a></li>
<li><a href="https://www.mathsisfun.com/geometry/congruent-angles.html" target="_blank" rel="noopener">全等角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/vertical-angles.html" target="_blank" rel="noopener">对顶角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
