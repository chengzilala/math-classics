---
id: quadrilaterals
title: 四边形
faithful: true
seo_title: "四边形：正方形、长方形、菱形、平行四边形、梯形、风筝形图文讲解"
section: geometry
chapter: shapes
category: 几何
level: 小学
summary: "四边形有四条边、四个顶点，内角和是 360°；正方形、长方形、菱形、平行四边形、梯形、风筝形各有各的性质。"
interaction: quad-shapes
interaction_note: "拖动四边形的四个顶点，看看它能变成哪种四边形。"
examples:
  - question: "四条边都相等、四个角都是直角的四边形是什么？"
    answer: "正方形"
    note: "正方形既是长方形（四个角都是 90°），也是菱形（四条边都相等）。"
  - question: "只有一组对边平行的四边形叫什么？"
    answer: "梯形"
    note: "有一组对边平行的四边形叫梯形；两组对边都平行的叫平行四边形。"
  - question: "长方形的长是 8、宽是 5，它的内角和是多少度？"
    answer: "360°"
    note: "任何四边形的内角和都是 360°。"
  - question: "一个四边形有 4 条边、4 个顶点，它有几个内角？"
    answer: "4 个"
    note: "四边形有 4 个内角，它们加起来是 360°。"
exercises:
  - kind: concept
    question: "下面哪种四边形两组对边都平行且相等？"
    options:
      - 平行四边形
      - 梯形
      - 风筝形
      - 一般四边形
    answer: 0
    hint: "注意“两组”还是“一组”。"
    note: "两组对边分别平行的四边形是平行四边形；梯形只有一组对边平行。"
  - kind: calc
    question: "一个四边形的三个内角分别是 90°、90°、80°，第四个角是多少度？"
    options:
      - 100°
      - 90°
      - 110°
      - 80°
    answer: 0
    hint: "四边形的内角和是 360°。"
    note: "360° − 90° − 90° − 80° = 100°。"
  - kind: transfer
    question: "正方形、长方形、平行四边形之间，哪种说法是对的？"
    options:
      - 正方形是特殊的长方形，长方形是特殊的平行四边形
      - 正方形和长方形没有关系
      - 梯形也是平行四边形
      - 平行四边形一定是长方形
    answer: 0
    hint: "想想：正方形的条件是不是比长方形更严格？"
    note: "正方形满足长方形的全部条件，长方形满足平行四边形的全部条件；梯形只有一组对边平行，不属于平行四边形。"
checks:
  - label: 四边形内角和
    value: "360"
    expect: "360"
  - label: 已知三个内角求第四个内角
    value: "360 - 90 - 90 - 80"
    expect: "100"
  - label: 长方形四个直角之和
    value: "4*90"
    expect: "360"
  - label: 边长 5 的正方形四条边总长
    value: "4*5"
    expect: "20"
  - label: 长 7 宽 3 的长方形四条边总长
    value: "2*(7+3)"
    expect: "20"
  - label: 对边为 7 和 4 的平行四边形四边总长
    value: "2*(7+4)"
    expect: "22"
updated: "2026-12-17"
---

<div class="mc-orig-center"><img src="/images/geometry/quadrilaterals.jpg" alt="四边形窗户"></div>
<div class="mc-orig-gap"></div>
<p class="mc-orig-float-lt"><img src="/images/geometry/quadrilaterals-examples.svg" alt="四边形" style="max-width: 100%" height="186" width="316"></p>
<p>四边形（Quadrilateral）的意思就是“四条边”<br>
（<i>quad</i> 是四，<i>lateral</i> 是边）。</p>
<p><b>四边形</b>有<b>四条边</b>，是<b>二维的</b>（平面的图形）、<b>封闭的</b>（线首尾相连），而且边是<b>直的</b>。</p>
<div style="clear: both;"></div>

<h2>动手试一试</h2>
<p>拖动这些点：</p>

<div class="mc-mif-widget" data-mif-widget="geom-quad-choose"></div>

<p class="mc-orig-center"><i>（也可以看这个<a href="https://www.mathsisfun.com/geometry/quadrilaterals-interactive.html" target="_blank" rel="noopener">交互式四边形</a>）</i></p>

<h2>性质</h2>

<p>一个四边形有：</p>
<ul>
	<li>四条边</li>
	<li>四个顶点（角）</li>
	<li>内角加起来是 <b>360 度</b>：</li>
</ul>
<p class="mc-orig-center"><img src="/images/geometry/quadrilateral-angles.svg" alt="四边形的角" height="205" width="468"></p>
<p class="mc-orig-center">试着画一个四边形，再量一量它的角。它们加起来应该是 <b>360°</b></p>

<h2>四边形的种类</h2>

<p>四边形有一些特殊的种类：</p>
<p class="mc-orig-center"><img src="/images/geometry/quadrilaterals.svg" alt="四边形的种类" style="max-width: 100%" height="137" width="646"></p>
<p>有些种类也包含在其他种类的定义里！比如<b>正方形</b>、<b>菱形</b>和<b>长方形</b>也都是<b><i>平行四边形</i></b>。<a href="#tree">看下面</a>了解更多。</p>

<p>我们一个一个来看：</p>

<h2>长方形</h2>

<p class="mc-orig-center"><img src="/images/geometry/rectangle-angles.svg" alt="长方形" height="113" width="158"><i><br>
每个角上的小方块表示“直角”</i></p>
<p><a href="https://www.mathsisfun.com/geometry/rectangle.html" target="_blank" rel="noopener">长方形</a>是一个四条边的图形，它的每个角都是<a href="https://www.mathsisfun.com/rightangle.html" target="_blank" rel="noopener">直角</a>（90°）。</p>
<p>而且<b>对边</b><a href="https://www.mathsisfun.com/geometry/parallel-lines.html" target="_blank" rel="noopener">平行</a>并且长度相等。</p>

<h2>正方形</h2>

<p class="mc-orig-center"><img src="/images/geometry/square-angles.svg" alt="正方形" height="144" width="140"><i><br>
每个角上的小方块表示“直角”</i></p>
<p><a href="https://www.mathsisfun.com/geometry/square.html" target="_blank" rel="noopener">正方形</a>的四条边都相等（标着 “s”），而且每个角都是直角（90°）</p>
<p>它的对边也互相平行。</p>
<p>正方形也符合<b>长方形</b>的定义（所有角都是 90°），也符合<b>菱形</b>的定义（所有边长度都相等）。</p>

<h2>菱形</h2>

<p class="mc-orig-center"><img src="/images/geometry/rhombus-angles.svg" alt="菱形" height="141" width="168"></p>
<p><a href="https://www.mathsisfun.com/geometry/rhombus.html" target="_blank" rel="noopener">菱形</a>是一个四条边长度都相等的四边形（标着 “s”）。</p>
<p>它的对边平行<i>而且</i>对角相等。</p>
<p class="mc-orig-float-rt"><img src="/images/geometry/rhombus-diagonals.svg" alt="菱形的对角线" height="105" width="168"></p>
<p>还有一件有意思的事：它的对角线（虚线）在中间以直角相交。换句话说，它们互相“平分”（切成两半），而且相交成直角。</p>
<p>菱形有时也叫 <b>rhomb</b> 或 <b>diamond</b>。</p>

<h2>平行四边形</h2>

<p class="mc-orig-center"><img src="/images/geometry/parallelogram-angles.svg" alt="平行四边形" height="100" width="168"></p>
<p><a href="https://www.mathsisfun.com/geometry/parallelogram.html" target="_blank" rel="noopener">平行四边形</a>的对边平行且长度相等。它的对角也相等（“A” 角相等，“B” 角相等）。</p>
<p class="mc-orig-center mc-orig-larger">注意：正方形、长方形和菱形都是平行四边形！</p>

<div class="mc-orig-example">
	<h3>例子：</h3>

	<p class="mc-orig-float-rt"><span class="mc-orig-center"><img src="/images/geometry/square-angles.svg" alt="正方形" height="144" width="140"></span></p>
	<p>一个<b>平行四边形</b>，如果：</p>
	<ul>
		<li>所有边都相等，并且</li>
		<li>“A” 角和 “B” 角都是直角</li>
	</ul>
	<p>它就是<b>正方形</b>！</p>
</div>

<div class="mc-orig-gap"></div>

<h2>梯形（英国叫 Trapezium）</h2>

	<table style="border: 0; margin: auto;">
		<tr style="text-align: center;">
			<td><img src="/images/geometry/trapez.svg" alt="梯形（Trapezoid）" height="122" width="204"></td>
			<td style="width: 20px;">&nbsp;</td>
			<td><img src="/images/geometry/trapez-isosceles.svg" alt="等腰梯形" height="122" width="204"></td>
		</tr>
		<tr style="text-align: center;">
			<td>

<div class="mc-orig-center">梯形</div></td>
			<td>&nbsp;</td>
			<td>
<div class="mc-orig-center">等腰梯形</div></td>
		</tr>
	</table>
<p><a href="https://www.mathsisfun.com/geometry/trapezoid.html" target="_blank" rel="noopener">梯形</a>（<i>英国叫 trapezium</i>）有一组对边平行。</p>
<p>而 <b>trapezium</b>（<i>英国叫 trapezoid</i>）是一个没有平行边的四边形：</p>

	<table class="mc-orig-center" style="border-spacing: 5px;">
		<tr>
			<td style="text-align: center;">&nbsp;</td>
			<td style="text-align: center;">Trapezoid</td>
			<td style="text-align: center;">Trapezium</td>
		</tr>
		<tr>
			<td style="text-align: center;">在美国：</td>
			<td class="mc-orig-center" style="background-color: #fff6d6;">一组对边平行</td>
			<td class="mc-orig-center" style="background-color: #dff0ff;">没有平行边</td>
		</tr>
		<tr>
			<td colspan="3" class="mc-orig-center">&nbsp;</td>
		</tr>
		<tr>
			<td style="text-align: center;">在英国：</td>
			<td class="mc-orig-center" style="background-color: #dff0ff;">没有平行边</td>
			<td class="mc-orig-center" style="background-color: #fff6d6;">一组对边平行</td>
		</tr>
		<tr>
			<td colspan="3" class="mc-orig-center"><i>（美国和英国的定义正好对调了！）</i></td>
		</tr>
	</table>
<p><b>等腰</b>梯形，如上图所示，左右两条边长度相等，它们与底边相交的角也相等。</p>

<h2>风筝形</h2>

<p class="mc-orig-center"><img src="/images/geometry/kite.svg" alt="风筝形" height="181" width="130"></p>
<p>嘿，它看起来（通常）就像一只<a href="https://www.mathsisfun.com/geometry/kite.html" target="_blank" rel="noopener">风筝</a>。</p>
<p>它有<b>两组</b>边：</p>
<p class="mc-orig-center mc-orig-larger">每组都由两条首尾相连、长度相等的边组成。</p>
<p>另外：</p>
<ul>
	<li>两组边相交处的角相等</li>
	<li>对角线（上面画成虚线）相交成直角</li>
	<li>其中一条对角线<i>平分</i>（正好切成两半）另一条</li>
</ul>
<div class="mc-orig-gap"></div>
<div class="mc-orig-gap"></div>
<p class="mc-orig-center">……特殊的四边形就这些了。</p>
<div class="mc-orig-gap"></div>

<h2>不规则四边形</h2>

<p>唯一<a href="https://www.mathsisfun.com/geometry/regular-polygons.html" target="_blank" rel="noopener">正</a>（所有边相等、所有角相等）的四边形是正方形。所以其他所有四边形都是<b>不规则的</b>。</p>
<div class="mc-orig-gap"></div>

<h2>“家谱”图</h2>

<p id="tree">四边形的定义是<b>包含式</b>的。</p>

<div class="mc-orig-example">
	<h3>例子：正方形也是长方形。</h3>

	<p>所以我们在长方形的定义里<b>包含</b>了正方形。</p>
	<p><i>（我们<b>不会</b>说“所有角都是 90° 就是长方形，除非所有边都相等，那就变成正方形”。）</i></p>
	</div>

<p>这看起来可能有点奇怪，因为在日常生活中我们觉得正方形<b>不是</b>长方形……但在数学里它<b>就是</b>。</p>
<p>用下面的图，我们可以回答这样的问题：</p>
<ul>
	<li>正方形是一种长方形吗？（是）</li>
	<li>长方形是一种风筝形吗？（不是）</li>
</ul>
<p class="mc-orig-center"><img src="/images/geometry/quadrilateral-class.svg" alt="四边形分类" height="571" width="531"></p>

<h2>复杂四边形</h2>

<p>没错！当两条边交叉时，我们叫它“复杂”或“自相交”四边形，就像这些：</p>
<p class="mc-orig-center"><img src="/images/geometry/quadrilaterals-complex.svg" alt="复杂四边形" height="145" width="386"></p>
<p class="mc-orig-center">它们仍然有 4 条边，只是有两条边交叉了。</p>

<h2>多边形</h2>

<p>四边形是一种<a href="https://www.mathsisfun.com/geometry/polygons.html" target="_blank" rel="noopener">多边形</a>。事实上它是一个 4 边多边形，就像三角形是 3 边多边形、五边形是 5 边多边形一样，以此类推。</p>

<h2>动手玩一玩</h2>

<p>现在你已经认识了不同的种类，可以玩玩<a href="https://www.mathsisfun.com/geometry/quadrilaterals-interactive.html" target="_blank" rel="noopener">交互式四边形</a>了。</p>

<h2>其他名称</h2>

<p>四边形有时也叫：</p>
<div>
<ul>
	<li><b>四角形（Quadrangle）</b>（“<i>四个角</i>”），听起来像 “triangle”</li>
	<li><b>四边多边形（Tetragon）</b>（“<i>四条边的多边形</i>”），听起来像 “pentagon”、“hexagon” 等等</li>
</ul>
</div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=621&amp;site=1&amp;qs=621_622_623_624_763_764_2128_2129_3230_3231" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=622&amp;site=1&amp;qs=621_622_623_624_763_764_2128_2129_3230_3231" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=623&amp;site=1&amp;qs=621_622_623_624_763_764_2128_2129_3230_3231" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=624&amp;site=1&amp;qs=621_622_623_624_763_764_2128_2129_3230_3231" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=763&amp;site=1&amp;qs=621_622_623_624_763_764_2128_2129_3230_3231" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=764&amp;site=1&amp;qs=621_622_623_624_763_764_2128_2129_3230_3231" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2128&amp;site=1&amp;qs=621_622_623_624_763_764_2128_2129_3230_3231" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2129&amp;site=1&amp;qs=621_622_623_624_763_764_2128_2129_3230_3231" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3230&amp;site=1&amp;qs=621_622_623_624_763_764_2128_2129_3230_3231" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3231&amp;site=1&amp;qs=621_622_623_624_763_764_2128_2129_3230_3231" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/polygons.html" target="_blank" rel="noopener">多边形</a></li>
<li><a href="https://www.mathsisfun.com/geometry/quadrilaterals-interactive.html" target="_blank" rel="noopener">交互式四边形</a></li>
<li><a href="https://www.mathsisfun.com/rightangle.html" target="_blank" rel="noopener">直角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/parallel-lines.html" target="_blank" rel="noopener">平行</a></li>
<li><a href="https://www.mathsisfun.com/geometry/parallelogram-in-quadrilateral.html" target="_blank" rel="noopener">任意四边形中的平行四边形</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
