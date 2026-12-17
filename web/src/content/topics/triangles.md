---
id: triangles
title: 三角形
faithful: true
seo_title: "三角形：等边、等腰、不等边与锐角、直角、钝角三角形图文讲解"
section: geometry
chapter: shapes
category: 几何
level: 小学
summary: "三角形有三条边和三个角，三个角加起来总是 180°；按边分等边、等腰、不等边，按角分锐角、直角、钝角。"
interaction: triangle-classify
interaction_note: "拖动三角形的顶点，看边和角怎么变，以及它属于哪一类。"
examples:
  - question: "一个三角形有两个角分别是 70° 和 50°，第三个角是多少度？"
    answer: "60°"
    note: "三角形三个角加起来是 180°，180° − 70° − 50° = 60°。"
  - question: "一个直角三角形有两条直角边相等，它的另外两个角各是多少度？"
    answer: "45°"
    note: "180° − 90° = 90°，两个相等的角平分 90°，每个是 45°。"
  - question: "三角形的底是 20、高是 12，面积是多少？"
    answer: "120"
    note: "面积 = ½ × 底 × 高 = ½ × 20 × 12 = 120。"
  - question: "三条边是 3、4、5 的三角形，周长是多少？"
    answer: "12"
    note: "周长 = 3 + 4 + 5 = 12。"
exercises:
  - kind: concept
    question: "三条边都相等的三角形叫什么？"
    options:
      - 等边三角形
      - 等腰三角形
      - 不等边三角形
      - 直角三角形
    answer: 0
    hint: "三条边都相等，三个角也都相等，都是 60°。"
    note: "三条边都相等的是等边三角形；只有两条边相等的是等腰三角形。"
  - kind: calc
    question: "一个三角形有两个角分别是 65° 和 45°，第三个角是多少度？"
    options:
      - 70°
      - 80°
      - 110°
      - 60°
    answer: 0
    hint: "三角形三个角加起来是 180°。"
    note: "180° − 65° − 45° = 70°。"
  - kind: transfer
    question: "一个三角形有一个角大于 90°，按角来分它是什么三角形？"
    options:
      - 钝角三角形
      - 锐角三角形
      - 直角三角形
      - 等边三角形
    answer: 0
    hint: "有一个角大于 90° 就是钝角三角形。"
    note: "锐角三角形三个角都小于 90°；直角三角形有一个角正好 90°；钝角三角形有一个角大于 90°。"
checks:
  - label: 等边三角形每个角
    value: "180/3"
    expect: "60"
  - label: 已知两角 70 和 50 求第三角
    value: "180 - 70 - 50"
    expect: "60"
  - label: 直角等腰三角形每个锐角
    value: "(180 - 90)/2"
    expect: "45"
  - label: 底 20 高 12 的三角形面积
    value: "20*12/2"
    expect: "120"
  - label: 边 3 4 5 的三角形周长
    value: "3 + 4 + 5"
    expect: "12"
  - label: 三个 60 度加起来
    value: "60 + 60 + 60"
    expect: "180"
updated: "2026-12-17"
---

<div class="mc-orig-video">
<iframe src="https://www.youtube.com/embed/c2ZWPA3kduw" title="三角形" loading="lazy" allowfullscreen></iframe>
</div>

<p class="mc-orig-float-rt"><img src="/images/geometry/triangle-angles.svg" alt="带三个角的三角形" height="83" width="143"></p>

<table style="border: 0; margin: auto;">
<tr>
<td><img src="/images/style/right-arrow.gif" alt="右箭头" height="46" width="46"></td>
<td>&nbsp;</td>
<td><p class="mc-orig-large">三角形有三条边和三个角</p></td>
</tr>
<tr>
<td><img src="/images/style/right-arrow.gif" alt="右箭头" height="46" width="46"></td>
<td>&nbsp;</td>
<td><p class="mc-orig-large">三个角加起来总是 180°</p></td>
</tr>
</table>

<h2>等边、等腰和不等边</h2>

<p>三角形有三个特别的名称，用来说明有几条边（或几个角）是相等的。<br>
<br>
可以有 <b>3</b> 条、<b>2</b> 条或<b>没有</b>相等的边／角：</p>
<div class="mc-orig-simple-table">

	<table class="mc-orig-center" style="border-spacing: 5px;" border="1">
		<tr>
			<td style="text-align: center;"><img src="/images/geometry/triangle-equilateral.svg" alt="等边三角形" height="96" width="111"></td>
			<td>

<h3>等边三角形</h3>

<p><b>三条</b>边相等<br>
<b>三个</b>角相等，总是 60°</p></td>
		</tr>
		<tr>
			<td style="text-align: center;"><img src="/images/geometry/triangle-isosceles.svg" alt="等腰三角形" height="111" width="98"></td>
			<td>

<h3>等腰三角形</h3>

<p><b>两条</b>边相等<br>
<b>两个</b>角相等</p></td>
		</tr>
		<tr>
			<td style="text-align: center;"><img src="/images/geometry/triangle-scalene.svg" alt="不等边三角形" height="61" width="106"></td>
			<td>

<h3>不等边三角形</h3>

<p><b>没有</b>相等的边<br>
<b>没有</b>相等的角</p></td>
		</tr>
	</table><br>

</div>

<p><b>怎么记？</b>按字母顺序，它们分别对应 3、2、0：</p>
<ul class="mc-orig-disc">
	<li><b>等边（Equilateral）</b>：<b>“equal”</b>-lateral（lateral 的意思是边），所以三条边都<b>相等</b></li>
	<li><b>等腰（Isosceles）</b>：意思是“两条腿相等”，我们有<b>两条腿</b>，对吧？另外 i<b>SOS</b>celes 有两条相等的<b>“S</b> 边”，中间连着一条<b>“O</b> 边”（odd，单独的边）</li>
	<li><b>不等边（Scalene）</b>：意思是“不均匀”或“奇怪”，所以没有相等的边</li>
</ul>

<h2>是什么类型的角？</h2>

<p>三角形也可以按里面<b>角的类型</b>来命名<i>：</i></p>
<div class="mc-orig-simple-table">

	<table class="mc-orig-center" style="border-spacing: 5px;" border="1">
		<tr>
			<td><img src="/images/geometry/triangle-acute.svg" alt="锐角三角形" height="66" width="108"></td>
			<td>

<h3>锐角三角形</h3>

<p>所有角都小于 90°</p></td>
		</tr>
		<tr>
			<td><img src="/images/geometry/triangle-right.svg" alt="直角三角形" height="66" width="108"></td>
			<td>

<h3>直角三角形</h3>

<p>有一个直角（90°）</p></td>
		</tr>
		<tr>
			<td><img src="/images/geometry/triangle-obtuse.svg" alt="钝角三角形" height="67" width="116"></td>
			<td>

<h3>钝角三角形</h3>

<p>有一个角大于 90°</p></td>
		</tr>
	</table><br>

</div>

<h2>把名称组合起来</h2> 有时一个三角形会有两个名称，比如：<br>

<div class="mc-orig-beach">

	<table class="mc-orig-center" style="border-spacing: 5px;" border="1">
		<tr>
			<td><img src="/images/geometry/triangle-right-isosceles.svg" alt="直角等腰三角形" height="95" width="95"></td>
			<td>

<h3>直角等腰三角形</h3>

<p>有一个直角（90°），还有两个相等的角<br>
<br>
你能猜到这两个相等的角是多少度吗？</p></td>
		</tr>
	</table>
</div>

<h2>动手玩一玩……</h2>

<p>试试拖动这些点，拼出不同的三角形：</p>

<div class="mc-mif-widget" data-mif-widget="geom-tri-type"></div>
<p>你可能也喜欢玩<a href="https://www.mathsisfun.com/geometry/triangles-interactive.html" target="_blank" rel="noopener">交互式三角形</a>。</p>

<h2>角</h2>

<p>三个内角加起来总是 180°</p>

<div class="mc-mif-widget" data-mif-widget="geom-tri-angles"></div>

<h2>周长</h2>

<p>周长是绕着三角形边缘走一圈的距离：只要把三条边加起来：</p>

<div class="mc-mif-widget" data-mif-widget="geom-tri-perim"></div>

<h2>面积</h2>

<div class="mc-orig-gap"></div><span class="mc-orig-float-rt"><img src="/images/geometry/triangle-b-h.svg" alt="底为 b、高为 h 的三角形" height="137" width="177"></span>
<p>面积是<b>底乘以高的一半</b>。</p>
<ul>
	<li>“b” 是沿着底边的长度</li>
	<li>“h” 是高（与底边成直角量出来的高度）</li>
</ul>
<p class="mc-orig-center mc-orig-large">面积 <em>=</em> ½ × b × h</p>
<p>这个公式对所有三角形都适用。</p>
<p>注意：这个公式还有一种更简单的写法 <b class="mc-orig-large">bh/2</b></p>

<div class="mc-orig-example">
	<h3>例子：这个三角形的面积是多少？</h3>

	<p class="mc-orig-center"><img src="/images/geometry/triangle-area-example.svg" alt="高为 12、底为 20 的三角形" height="135" width="217"></p>
	<p class="mc-orig-center"><i>（注意：12 是<b>高</b>，不是左边的长度）</i></p>
	<div class="mc-orig-gap"></div>

<p class="mc-orig-center">高 <em>=</em> h <em>=</em> 12</p>
<p class="mc-orig-center">底 <em>=</em> b <em>=</em> 20</p>
<p class="mc-orig-center mc-orig-larger">面积 <em>=</em> ½ × b × h <em>=</em> ½ × 20 × 12 <em>=</em> <b>120</b></p>
</div>

<p>底可以是任意一条边，只要保证<b>“高”是与“底”成直角量出来的</b>：</p>

<div class="mc-mif-widget" data-mif-widget="geom-tri-area"></div>
<p>（注意：也可以用三条边的长度来计算面积，方法是<a href="https://www.mathsisfun.com/geometry/herons-formula.html" target="_blank" rel="noopener">海伦公式</a>。）</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-fun">

<h3>为什么面积是“bh 的一半”？</h3>

<p>想象你把三角形“复制”一份（绕上面的一条边翻转），拼成一个像正方形一样的图形（一个<a href="https://www.mathsisfun.com/geometry/parallelogram.html" target="_blank" rel="noopener">平行四边形</a>），它可以变成一个简单的<a href="https://www.mathsisfun.com/quadrilaterals.html" target="_blank" rel="noopener">长方形</a>：</p>
<p class="mc-orig-center"><img src="/images/geometry/triangle-area.svg" alt="三角形面积" style="max-width: 100%" height="244" width="542"></p>
<p class="mc-orig-center">这样整个面积就是 <b>bh</b>，这是两个三角形加起来的面积，所以单个三角形就是 <b>½ × bh</b>。</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=6702&amp;site=1&amp;qs=6702_6708_720_3134_5032_627_723_3132_3133_7502" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=6708&amp;site=1&amp;qs=6702_6708_720_3134_5032_627_723_3132_3133_7502" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=720&amp;site=1&amp;qs=6702_6708_720_3134_5032_627_723_3132_3133_7502" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3134&amp;site=1&amp;qs=6702_6708_720_3134_5032_627_723_3132_3133_7502" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5032&amp;site=1&amp;qs=6702_6708_720_3134_5032_627_723_3132_3133_7502" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=627&amp;site=1&amp;qs=6702_6708_720_3134_5032_627_723_3132_3133_7502" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=723&amp;site=1&amp;qs=6702_6708_720_3134_5032_627_723_3132_3133_7502" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3132&amp;site=1&amp;qs=6702_6708_720_3134_5032_627_723_3132_3133_7502" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3133&amp;site=1&amp;qs=6702_6708_720_3134_5032_627_723_3132_3133_7502" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7502&amp;site=1&amp;qs=6702_6708_720_3134_5032_627_723_3132_3133_7502" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/triangles-interactive.html" target="_blank" rel="noopener">交互式三角形</a></li>
<li><a href="https://www.mathsisfun.com/right_angle_triangle.html" target="_blank" rel="noopener">直角三角形</a></li>
<li><a href="https://www.mathsisfun.com/proof180deg.html" target="_blank" rel="noopener">三角形内角和为 180° 的证明</a></li>
<li><a href="https://www.mathsisfun.com/pythagoras.html" target="_blank" rel="noopener">勾股定理</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
