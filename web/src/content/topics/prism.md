---
id: prism
title: 棱柱
faithful: true
seo_title: "棱柱是什么？三棱柱、五棱柱、表面积与体积公式图文讲解"
section: geometry
chapter: solids
category: 几何
level: 初中
summary: "棱柱是有相同两端、平面侧面、沿长度方向横截面始终相同的立体图形；所有侧面都是平行四边形，体积 = 底面积 × 高。"
interaction: parallelogram-area
interaction_note: "拖动平行四边形，看底、高与面积的关系（棱柱的侧面就是平行四边形）。"
examples:
  - question: "一个棱柱的底面积是 25 m²，底面周长是 24 m，长度是 12 m，它的表面积是多少？"
    answer: "338 m²"
    note: "表面积 = 2 × 底面积 + 底面周长 × 长度 = 2 × 25 + 24 × 12 = 50 + 288 = 338（m²）。"
  - question: "一个棱柱的底面积是 25 m²，高是 12 m，它的体积是多少？"
    answer: "300 m³"
    note: "体积 = 底面积 × 高 = 25 × 12 = 300（m³）。"
  - question: "一个三棱柱的底面积是 10，高是 6，它的体积是多少？"
    answer: "60"
    note: "体积 = 底面积 × 高 = 10 × 6 = 60。"
  - question: "一个正方体的棱长是 5，它的体积是多少？"
    answer: "125"
    note: "正方体也是棱柱，底面积是 5 × 5 = 25，高是 5，体积 = 25 × 5 = 125。"
exercises:
  - kind: concept
    question: "下面哪一句正确描述了棱柱？"
    options:
      - 两端相同、所有面都是平的，并且沿长度方向的横截面始终相同
      - 有一条弯曲的侧面，两端是圆
      - 两端是同一个点，底面是圆
      - 侧面都是三角形
    answer: 0
    hint: "棱柱的所有面都是平的，没有曲面。"
    note: "棱柱有相同的两端、平的各个面，沿长度方向横截面始终相同；有曲面的不是棱柱。"
  - kind: calc
    question: "一个棱柱的底面积是 25 m²，高是 12 m，它的体积是多少？"
    options:
      - "300 m³"
      - "37 m³"
      - "150 m³"
      - "25 m³"
    answer: 0
    hint: "体积 = 底面积 × 高。"
    note: "25 × 12 = 300（m³）。"
  - kind: transfer
    question: "一个棱柱的底面积是 10，底面周长是 14，长度是 5，它的表面积是多少？"
    options:
      - "90"
      - "70"
      - "50"
      - "140"
    answer: 0
    hint: "表面积 = 2 × 底面积 + 底面周长 × 长度。"
    note: "2 × 10 + 14 × 5 = 20 + 70 = 90。"
checks:
  - label: 底面积 25 底面周长 24 长度 12 的棱柱表面积
    value: "2*25 + 24*12"
    expect: "338"
  - label: 底面积 25 高 12 的棱柱体积
    value: "25*12"
    expect: "300"
  - label: 底面积 10 高 6 的棱柱体积
    value: "10*6"
    expect: "60"
  - label: 棱长 5 的正方体体积
    value: "5**3"
    expect: "125"
  - label: 底面积 10 底面周长 14 长度 5 的棱柱表面积
    value: "2*10 + 14*5"
    expect: "90"
updated: "2026-12-17"
---

<p class="mc-orig-center"><i>转到<a href="#Area">表面积</a>或<a href="#Volume">体积</a>。</i></p>
<p class="mc-orig-float-rt"><img src="/images/geometry/poly-pent-prism.svg" alt="紫色 3D 五棱柱" style="zoom:2;" height="73" width="113"></p>
<p class="mc-orig-larger">棱柱是一个立体物体，它有：</p>
<div class="mc-orig-bigul">
<ul>
	<li>相同的两端</li>
	<li>平的各个面</li>
	<li>并且沿着它的长度方向有相同的<b><a href="https://www.mathsisfun.com/geometry/cross-sections.html" target="_blank" rel="noopener">横截面</a></b>！</li>
</ul>
</div>

<div class="mc-orig-gap"></div>

<p><b>横截面</b>是笔直切过物体所得到的形状。</p>
<p class="mc-orig-float-lt"><img src="/images/geometry/prism-cross-section.jpg" alt="切开三棱柱，露出三角形的横截面" height="186" width="173"></p>
<p>这个物体的横截面是一个<b>三角形</b>……</p>
<p>……沿着它的长度方向都有相同的横截面……</p>
<p>……所以它是一个<b>三棱柱。</b></p>

<div class="mc-mif-widget" data-mif-widget="geom-prism-grow"></div>

	<table style="border: 0;">
		<tr>
			<td style="text-align:right;">
<p class="mc-orig-large">试着在一张纸上画一个<b>图形</b><br>
（用直线画）</p>
<p class="mc-orig-large">然后想象它从纸面向上延伸……<br>
……那就是一个棱柱！</p></td>
			<td><img src="/images/geometry/prism-draw.gif" alt="画一个棱柱" height="147" width="172"></td>
		</tr>
	</table>
<p class="mc-orig-float-lt"><img src="/images/geometry/prism-not-cylinder.jpg" alt="棱柱不是圆柱" height="202" width="138"></p>


<h2>没有曲线！</h2>

<p>棱柱是一个<a href="https://www.mathsisfun.com/geometry/polyhedron.html" target="_blank" rel="noopener">多面体</a>，意思是它的所有面都是平的！</p>
<div class="mc-orig-center80">
<p class="mc-orig-center mc-orig-larger">没有弯曲的侧面。</p>
</div>

<p>例如，<b><a href="https://www.mathsisfun.com/geometry/cylinder.html" target="_blank" rel="noopener">圆柱</a>不是棱柱</b>，因为它有弯曲的侧面。</p>


<h2>底面</h2>

<p class="mc-orig-center"><img src="/images/geometry/bases.svg" alt="底面" height="104" width="145"><br>
棱柱的两端是平行的，<br>
而且每一端都叫作底面。</p>


<h2>侧面</h2>

<p class="mc-orig-center"><img src="/images/geometry/prism-sides-small.svg" alt="棱柱的侧面是平行的" height="183" width="114"><br>
棱柱的侧面是<a href="https://www.mathsisfun.com/geometry/parallelogram.html" target="_blank" rel="noopener">平行四边形</a><br>
（对边平行的四边形）</p>


<h2>这些都是棱柱：</h2>

<div style="overflow:auto">

	<table style="border: 0; margin:auto;">
		<tr style="text-align:center;">
			<td class="mc-orig-large" colspan="2"> <hr></td>
		</tr>
		<tr style="text-align:center;">
			<td class="mc-orig-large">方形棱柱：</td>
			<td class="mc-orig-large">横截面：</td>
		</tr>
		<tr style="text-align:center;">
			<td><img src="/images/geometry/cuboid.svg" alt="长方体" height="133" width="188"></td>
			<td><img src="/images/geometry/square.svg" alt="正方形" height="100" width="100"></td>
		</tr>
		<tr style="text-align:center;">
			<td colspan="2" class="mc-orig-large"> <hr></td>
		</tr>
		<tr style="text-align:center;">
			<td class="mc-orig-large">正方体：</td>
			<td class="mc-orig-large">横截面：</td>
		</tr>
		<tr style="text-align:center;">
			<td><img src="/images/geometry/cube.svg" alt="正方体" height="139" width="138"></td>
			<td><img src="/images/geometry/square.svg" alt="正方形" height="100" width="100"></td>
		</tr>
		<tr style="text-align:center;">
			<td colspan="2">（是的，正方体是棱柱，因为沿着它的长度方向<br>
都是正方形）<br>
（另见<a href="https://www.mathsisfun.com/geometry/cuboids-rectangular-prisms.html" target="_blank" rel="noopener">长方体／矩形棱柱</a>）</td>
		</tr>
		<tr style="text-align:center;">
			<td colspan="2"> <hr></td>
		</tr>
		<tr style="text-align:center;">
			<td class="mc-orig-large">三棱柱：</td>
			<td class="mc-orig-large">横截面：</td>
		</tr>
		<tr style="text-align:center;">
			<td><img src="/images/geometry/tri-prism.svg" alt="三棱柱" height="172" width="217"></td>
			<td><img src="/images/geometry/triangle.svg" alt="三角形" height="89" width="103"></td>
		</tr>
		<tr style="text-align:center;">
			<td colspan="2" class="mc-orig-large"> <hr></td>
		</tr>
		<tr style="text-align:center;">
			<td class="mc-orig-large">五棱柱：</td>
			<td class="mc-orig-large">横截面：</td>
		</tr>
		<tr style="text-align:center;">
			<td><br>
<img src="/images/geometry/poly-pent-prism.svg" alt="紫色 3D 五棱柱" height="73" width="113"></td>
			<td><img src="/images/geometry/pentagon.svg" alt="五边形" height="97" width="102"></td>
		</tr>
		<tr style="text-align:center;">
			<td colspan="2"> <hr></td>
		</tr>
	</table>
</div>

<p class="mc-orig-center">还有更多！</p>

<div class="mc-orig-example">
	<p class="mc-orig-float-rt"><img src="/images/geometry/honeycomb3.jpg" alt="蜂巢特写" height="219" width="300"></p>

	<h3>例子：蜂巢</h3>

	<p>蜜蜂把蜂蜜储存在<b>六棱柱</b>里。</p>
	<p>两端是六边形，6 个侧面是长方形。</p>
</div>

<div class="mc-orig-example">
	<p class="mc-orig-float-rt"><img src="/images/geometry/snowflake2.jpg" alt="六角形冰晶" height="384" width="359"></p>

	<h3>例子：这个六角形冰晶。</h3>

	<p><br>
它看起来像一个六边形，但因为它有一定厚度，它实际上是一个六棱柱！</p>
	<div class="mc-orig-gap"></div>

<p><i>照片由 NASA / Alexey Kljatov 拍摄。</i></p>
</div>


<h2>正棱柱与不规则棱柱</h2>

<p>前面所有的例子都是<b>正</b>棱柱，因为它们的横截面是正多边形（换句话说，它是一个所有边长相等、所有角也相等的形状。）</p>
<p>下面是一个<b>不规则棱柱</b>的例子：</p>

	<table style="border: 0; margin:auto;">
		<tr style="text-align:center;">
			<td class="mc-orig-large">不规则五棱柱：</td>
			<td class="mc-orig-large">&nbsp;</td>
			<td class="mc-orig-large">&nbsp;</td>
		</tr>
		<tr style="text-align:center;">
			<td rowspan="2"><br>
<img src="/images/geometry/irr-pentagonal-prism.png" alt="不规则五棱柱" height="119" width="181"></td>
			<td>&nbsp;</td>
			<td><img src="/images/geometry/irregular-pentagon.png" alt="不规则五边形" height="110" width="141"></td>
		</tr>
		<tr style="text-align:center;">
			<td>&nbsp;</td>
			<td>横截面</td>
		</tr>
		<tr style="text-align:center;">
			<td colspan="3">它之所以「不规则」，是因为它的<br>
横截面的形状不是「正」的。</td>
		</tr>
	</table> <a id="Area"></a>


<h2>直棱柱与斜棱柱</h2>

<p>当两端完全对齐时，它是直棱柱，否则它就是斜棱柱：</p>
<p class="mc-orig-center"><img src="/images/geometry/prism-oblique.svg" alt="直棱柱与斜棱柱" height="171" width="221"></p>


<h2>棱柱的表面积</h2>

<p class="mc-orig-float-lt"><img src="/images/geometry/prism-area-perimeter.svg" alt="棱柱的底面积、底面周长和长度" height="222" width="197"></p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-two"> <span class="mc-orig-lt">表面积 = &nbsp;</span><span class="mc-orig-rt"><span class="mc-orig-large">2 × 底面积<br>
+ 底面周长 × 长度 </span></span></div>

<div style="clear:both"></div>

<div class="mc-orig-example">
	<h3>例子：一个棱柱的底面积是 25&nbsp;m<sup>2</sup>、底面周长是 24 m、长度是 12 m，它的表面积是多少：</h3><br>


	<div class="mc-orig-two"> <span class="mc-orig-lt">表面积 </span><span class="mc-orig-rt">= 2 × 底面积 + 底面周长 × 长度</span><span class="mc-orig-lt"></span><span class="mc-orig-rt">= 2 × 25 <span class="mc-orig-center"> m<sup>2</sup></span> + 24 m × 12 m</span><span class="mc-orig-lt"></span><span class="mc-orig-rt">= 50 <span class="mc-orig-center"> m<sup>2</sup></span> + 288 <span class="mc-orig-center"> m<sup>2</sup></span></span><span class="mc-orig-lt"></span><span class="mc-orig-rt"><span class="mc-orig-center">= <b>338 m<sup>2</sup></b></span></span></div>

</div><br>


<p>（注意：我们有一个<a href="https://www.mathsisfun.com/area-calculation-tool.html" target="_blank" rel="noopener">面积计算工具</a>）</p> <a id="Volume"></a>


<h2>棱柱的体积</h2>

<p>棱柱的<b>体积</b>是<b>底面积</b>乘以<b>与底面成直角的高</b>。</p>
<p class="mc-orig-float-lt"><img src="/images/geometry/prism-volume.svg" alt="棱柱的体积" height="187" width="253"></p>
<p class="mc-orig-large mc-orig-center">体积 = 底面积 × 高</p>

<div class="mc-orig-example">
	<h3>例子：一个棱柱的底面积是 25&nbsp;m<sup>2</sup>，高是 12 m，它的体积是多少：<br></h3>

	<div class="mc-orig-two"> <span class="mc-orig-lt">体积 </span><span class="mc-orig-rt">= 底面积 × 高</span><span class="mc-orig-lt"></span><span class="mc-orig-rt">= 25 m<sup>2</sup> × 12 m</span><span class="mc-orig-lt"></span><span class="mc-orig-rt">= <b>300 m<sup>3</sup></b></span></div>

</div>

<p class="mc-orig-float-rt"><img src="/images/geometry/prism-volume-right.svg" alt="棱柱的体积" height="178" width="237"></p>
<p>对于<b>直棱柱</b>，高和长度是相同的。</p>
<div class="mc-orig-tip">注意，底面不一定非得在地上！</div>
<div class="mc-orig-gap"></div>

<p>在下面玩一玩。当它「倾斜」时公式也成立，但记住高是与底面成直角的：</p>

<div class="mc-mif-widget" data-mif-widget="geom-oblique-pri4"></div>

<div style="clear:both"></div>
<p>原因就在这里：</p>
<p class="mc-orig-center"><img src="/images/geometry/prism-stack-right.jpg" alt="竖直叠放的扑克牌组成直棱柱" height="182" width="188"> <img src="/images/geometry/prism-stack-oblique.jpg" alt="倾斜叠放的扑克牌组成斜棱柱" height="180" width="241"><br>
这叠牌可以倾斜，但体积仍然相同</p>
<div class="mc-orig-gap"></div>


<h2>更多关于侧面</h2>

<p class="mc-orig-float-lt"><img src="/images/geometry/prism-sides.svg" alt="棱柱的侧面" height="397" width="410"></p>
<p>棱柱的侧面是<a href="https://www.mathsisfun.com/geometry/parallelogram.html" target="_blank" rel="noopener">平行四边形</a>（<span class="mc-orig-center">对边平行的四边形</span>）</p>
<div class="mc-orig-gap"></div>

<p>棱柱可以向一侧倾斜，成为<b>斜棱柱</b>，但两端仍然平行，侧面仍然是平行四边形！</p>
<div class="mc-orig-gap"></div>

<p>但如果两端<b>不平行</b>，它就<b>不是棱柱</b>。</p>
<div style="clear:both"></div>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=639&amp;site=1&amp;qs=639_640_863_1826_1827_864_3379_3377_3378_7649" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=640&amp;site=1&amp;qs=639_640_863_1826_1827_864_3379_3377_3378_7649" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=863&amp;site=1&amp;qs=639_640_863_1826_1827_864_3379_3377_3378_7649" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1826&amp;site=1&amp;qs=639_640_863_1826_1827_864_3379_3377_3378_7649" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1827&amp;site=1&amp;qs=639_640_863_1826_1827_864_3379_3377_3378_7649" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=864&amp;site=1&amp;qs=639_640_863_1826_1827_864_3379_3377_3378_7649" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3379&amp;site=1&amp;qs=639_640_863_1826_1827_864_3379_3377_3378_7649" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3377&amp;site=1&amp;qs=639_640_863_1826_1827_864_3379_3377_3378_7649" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3378&amp;site=1&amp;qs=639_640_863_1826_1827_864_3379_3377_3378_7649" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7649&amp;site=1&amp;qs=639_640_863_1826_1827_864_3379_3377_3378_7649" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/prism-vs-cylinder.html" target="_blank" rel="noopener">棱柱与圆柱</a></li>
<li><a href="https://www.mathsisfun.com/geometry/polyhedron.html" target="_blank" rel="noopener">多面体</a></li>
<li><a href="https://www.mathsisfun.com/geometry/cuboids-rectangular-prisms.html" target="_blank" rel="noopener">长方体／矩形棱柱</a></li>
<li><a href="https://www.mathsisfun.com/platonic_solids.html" target="_blank" rel="noopener">柏拉图立体</a></li>
<li><a href="https://www.mathsisfun.com/geometry/cylinder.html" target="_blank" rel="noopener">圆柱</a></li>
<li><a href="https://www.mathsisfun.com/geometry/cone.html" target="_blank" rel="noopener">圆锥</a></li>
<li><a href="https://www.mathsisfun.com/geometry/sphere.html" target="_blank" rel="noopener">球</a></li>
<li><a href="https://www.mathsisfun.com/geometry/torus.html" target="_blank" rel="noopener">圆环体</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
