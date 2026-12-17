---
id: polygons
title: 多边形
faithful: true
seo_title: "多边形是什么？正多边形、凹凸、复杂多边形与名称图表图文讲解"
section: geometry
chapter: shapes
category: 几何
level: 小学
summary: "多边形是由直线段围成的封闭平面图形；按边和角的特点分为正多边形、不规则多边形、凸多边形、凹多边形、简单多边形和复杂多边形。"
interaction: perimeter
interaction_note: "拖动图形顶点，感受多边形的边与角。"
examples:
  - question: "一个正六边形的每个内角是多少度？"
    answer: "120°"
    note: "正 n 边形每个内角 = (n − 2) × 180° / n = (6 − 2) × 180° / 6 = 120°。"
  - question: "一个正五边形的每个内角是多少度？"
    answer: "108°"
    note: "(5 − 2) × 180° / 5 = 540° / 5 = 108°。"
  - question: "有 8 条边的正多边形叫什么？每个内角是多少度？"
    answer: "正八边形，135°"
    note: "(8 − 2) × 180° / 8 = 1080° / 8 = 135°。"
  - question: "一个多边形有一个内角大于 180°，它是凸多边形还是凹多边形？"
    answer: "凹多边形"
    note: "只要有一个内角大于 180°，它就是凹多边形（concave，里面有“cave”洞穴）。"
exercises:
  - kind: concept
    question: "下面哪一句描述的是正多边形？"
    options:
      - 所有角都相等，所有边都相等
      - 所有角都是直角
      - 边可以弯曲
      - 有开口，没有封闭
    answer: 0
    hint: "“正”要求角和边都齐全。"
    note: "正多边形所有角相等、所有边相等；其他情况都是不规则多边形。"
  - kind: calc
    question: "一个正十边形的每个内角是多少度？"
    options:
      - 144°
      - 135°
      - 150°
      - 140°
    answer: 0
    hint: "用公式 (n − 2) × 180° / n，n = 10。"
    note: "(10 − 2) × 180° / 10 = 8 × 180° / 10 = 144°。"
  - kind: transfer
    question: "一个多边形的两条边自己交叉了，它属于哪一类？"
    options:
      - 复杂多边形
      - 正多边形
      - 凸多边形
      - 简单多边形
    answer: 0
    hint: "简单多边形的边界只有一条、不自己交叉。"
    note: "边界自己交叉的多边形叫复杂多边形（例如五角星）；它的许多多边形规律不再成立。"
checks:
  - label: 正五边形的内角
    value: "(5 - 2)*180/5"
    expect: "108"
  - label: 正六边形的内角
    value: "(6 - 2)*180/6"
    expect: "120"
  - label: 正八边形的内角
    value: "(8 - 2)*180/8"
    expect: "135"
  - label: 正十边形的内角
    value: "(10 - 2)*180/10"
    expect: "144"
  - label: 正十二边形的内角
    value: "(12 - 2)*180/12"
    expect: "150"
  - label: 正七边形的内角约值
    value: "(7 - 2)*180/7"
    expect: "128.571428571"
updated: "2026-12-17"
---

<h3 class="mc-orig-center"><img src="/images/geometry/polygon-mosaic.jpg" alt="多边形镶嵌图案" height="145" width="624"><br>
多边形是由直线围成的<a href="https://www.mathsisfun.com/geometry/plane.html" target="_blank" rel="noopener">平面</a>图形。</h3>

<h2>它是多边形吗？</h2>

<p>多边形是由直线段组成的平面二维（2D）图形。它的边首尾相连，形成一个封闭的图形。没有缺口，也没有曲线。</p>
<div class="mc-orig-center">
<div class="mc-orig-box"><img src="/images/geometry/pentagon-irregular.svg" alt="不规则五边形" height="100" width="110"><br>
<b>是</b>多边形<br>
（边是直的）</div>
<div class="mc-orig-box"><img src="/images/geometry/pentagon-not.svg" alt="不是五边形（有曲线）" height="100" width="110"><br>
<b>不是</b>多边形<br>
（有一条曲线）</div>
<div class="mc-orig-box"><img src="/images/geometry/pentagon-not2.svg" alt="不是五边形（没封闭）" height="100" width="110"><br>
<b>不是</b>多边形<br>
（有开口，没封闭）</div>

</div>

<div class="mc-orig-words">
<p><b>多边形（Polygon）</b>这个词来自希腊语。<b>Poly-</b> 的意思是“多”，<b>-gon</b> 的意思是“角”。</p>
</div>

<div class="mc-orig-example">
	<div class="mc-orig-float-rt" style="margin-bottom: -20px;"><img src="/images/geometry/stop-sign.svg" alt="八边形停车标志" height="257" width="145"></div>

<h3>例子：停车标志</h3>

<p>停车标志就是一个正多边形的例子。</p>
<p>它有八条相等的边和八个相等的角，所以是正八边形。</p>
<p>你还能想到生活中更多的多边形吗？</p>
</div>

<h2>多边形的种类</h2>

<h3>正或不正</h3>

<p><b>正</b>多边形的所有角都相等，所有边也都相等。否则它就是<b>不规则的</b>。</p>

	<table style="border: 0; margin: auto;">
		<tr style="text-align: center;">
			<td><b><img src="/images/geometry/pentagon-regular.svg" alt="正五边形" height="100" width="110"></b></td>
			<td style="width: 40px;">&nbsp;</td>
			<td><b><img src="/images/geometry/pentagon-irregular.svg" alt="不规则五边形" height="100" width="110"></b></td>
		</tr>
		<tr style="text-align: center;">
			<td>正</td>
			<td>&nbsp;</td>
			<td>不规则</td>
		</tr>
	</table>
<div class="mc-orig-gap"></div>

<h3>凹或凸</h3>

<p><b>凸</b>多边形没有向内凹的角：内角都不超过 180°。</p>
<p>如果有一个内角大于 180°，这个多边形就是<b>凹</b>的。（<i>可以这样记：concave 里面有 “cave”（洞穴）</i>）</p>

	<table style="border: 0; margin: auto;">
		<tr style="text-align: center;">
			<td><b><img src="/images/geometry/pentagon-irregular.svg" alt="不规则五边形" height="100" width="110"></b></td>
			<td style="width: 40px;">&nbsp;</td>
			<td><b><img src="/images/geometry/pentagon-irregular-concave.svg" alt="凹五边形" height="100" width="110"></b></td>
		</tr>
		<tr style="text-align: center;">
			<td>凸</td>
			<td>&nbsp;</td>
			<td>凹</td>
		</tr>
	</table>
<div class="mc-orig-gap"></div>

<h3>简单或复杂</h3>

<p><b>简单</b>多边形只有一条不间断的边界，而且不会自己交叉。如果多边形的边相交，就叫<b>复杂</b>多边形，许多多边形的规律就不成立了。</p>

	<table style="border: 0; margin: auto;">
		<tr style="text-align: center;">
			<td><b><img src="/images/geometry/pentagon-irregular.svg" alt="不规则五边形" height="100" width="110"></b></td>
			<td style="width: 40px;">&nbsp;</td>
			<td><b><img src="/images/geometry/pentagon-complex.svg" alt="复杂五边形" height="96" width="106"></b></td>
		</tr>
		<tr style="text-align: center;">
			<td>简单多边形<br>
（这也是五边形）</td>
			<td>&nbsp;</td>
			<td>复杂多边形<br>
（这也是五边形）</td>
		</tr>
	</table>
<div class="mc-orig-gap"></div>

<h2>更多例子</h2>

<div class="mc-orig-center">
<div class="mc-orig-box"><img src="/images/geometry/hexagon-irregular.svg" alt="不规则六边形" height="100" width="110"><br>
<b>不规则六边形</b></div>

<div class="mc-orig-box"><img src="/images/geometry/octagon-concave.svg" alt="凹八边形" height="100" width="110"><br>
<b>凹八边形</b></div>

<div class="mc-orig-box"><img src="/images/geometry/star-polygon.svg" alt="星形多边形" height="100" width="110"><br>
<b>复杂多边形</b><br>
（一个“星形多边形”，<br>
这里是一个<a href="https://www.mathsisfun.com/geometry/pentagram.html" target="_blank" rel="noopener">五角星</a>）</div>

</div>

<div class="mc-orig-fun">
<p class="mc-orig-float-lt"><a href="https://www.mathsisfun.com/geometry/polygons-interactive.html" target="_blank" rel="noopener"><img src="/images/geometry/polygons-interactive-thumb.gif" alt="交互式多边形" height="100" width="100"></a></p>

<h3>动手玩一玩！</h3>

<p>试试<a href="https://www.mathsisfun.com/geometry/polygons-interactive.html" target="_blank" rel="noopener">交互式多边形</a>……把它们变成正的、凹的或复杂的。</p>
</div>

<div class="mc-orig-gap"></div>

<h2>多边形的名称</h2>

<div class="mc-orig-simple-table">

	<table class="mc-orig-center">
		<tr>
			<td>&nbsp;</td>
			<td>&nbsp;</td>
			<td colspan="2" class="mc-orig-center">如果是<b>正多边形</b>……</td>
		</tr>
		<tr style="text-align: center;">
			<th scope="col">名称</th>
			<th scope="col">边数</th>
			<th scope="col">形状</th>
			<th scope="col">每个内角</th>
		</tr>
		<tr style="text-align: center;">
			<td><a href="https://www.mathsisfun.com/triangle.html" target="_blank" rel="noopener">三角形</a> <i>（或 Trigon）</i></td>
			<td><b>3</b></td>
			<td><img src="/images/geometry/triangle-regular.svg" alt="正三角形" height="100" width="110"></td>
			<td>60°</td>
		</tr>
		<tr style="text-align: center;">
			<td><a href="https://www.mathsisfun.com/quadrilaterals.html" target="_blank" rel="noopener">四边形</a> <i>（或 Tetragon）</i></td>
			<td><b>4</b></td>
			<td><img src="/images/geometry/quadrilateral-regular.svg" alt="正四边形" height="100" width="110"></td>
			<td>90°</td>
		</tr>
		<tr style="text-align: center;">
			<td><a href="https://www.mathsisfun.com/geometry/pentagon.html" target="_blank" rel="noopener">五边形</a></td>
			<td><b>5</b></td>
			<td><b><img src="/images/geometry/pentagon-regular.svg" alt="正五边形" height="100" width="110"></b></td>
			<td>108°</td>
		</tr>
		<tr style="text-align: center;">
			<td><a href="https://www.mathsisfun.com/geometry/hexagon.html" target="_blank" rel="noopener">六边形</a></td>
			<td><b>6</b></td>
			<td><b><img src="/images/geometry/hexagon-regular.svg" alt="正六边形" height="100" width="110"></b></td>
			<td>120°</td>
		</tr>
		<tr style="text-align: center;">
			<td>七边形 <i>（或 Septagon）</i></td>
			<td><b>7</b></td>
			<td><b><img src="/images/geometry/heptagon-regular.svg" alt="正七边形" height="100" width="110"></b></td>
			<td>128.571°</td>
		</tr>
		<tr style="text-align: center;">
			<td><a href="https://www.mathsisfun.com/geometry/octagon.html" target="_blank" rel="noopener">八边形</a></td>
			<td><b>8</b></td>
			<td><b><img src="/images/geometry/octagon-regular.svg" alt="正八边形" height="100" width="110"></b></td>
			<td>135°</td>
		</tr>
		<tr style="text-align: center;">
			<td>九边形 <i>（或 Enneagon）</i></td>
			<td><b>9</b></td>
			<td><img src="/images/geometry/nonagon-regular.svg" alt="正九边形" height="100" width="110"></td>
			<td>140°</td>
		</tr>
		<tr style="text-align: center;">
			<td>十边形</td>
			<td><b>10</b></td>
			<td><img src="/images/geometry/decagon-regular.svg" alt="正十边形" height="100" width="110"></td>
			<td>144°</td>
		</tr>
		<tr style="text-align: center;">
			<td>十一边形 <i>（或 Undecagon）</i></td>
			<td><b>11</b></td>
			<td><img src="/images/geometry/hendecagon-regular.svg" alt="正十一边形" height="100" width="110"></td>
			<td>147.273°</td>
		</tr>
		<tr style="text-align: center;">
			<td>十二边形</td>
			<td><b>12</b></td>
			<td><img src="/images/geometry/dodecagon-regular.svg" alt="正十二边形" height="100" width="110"></td>
			<td>150°</td>
		</tr>
		<tr style="text-align: center;">
			<td>十三边形（Triskaidecagon）</td>
			<td><b>13</b></td>
			<td>&nbsp;</td>
			<td>152.308°</td>
		</tr>
		<tr style="text-align: center;">
			<td>十四边形（Tetrakaidecagon）</td>
			<td><b>14</b></td>
			<td>&nbsp;</td>
			<td>154.286°</td>
		</tr>
		<tr style="text-align: center;">
			<td>十五边形（Pentadecagon）</td>
			<td><b>15</b></td>
			<td>&nbsp;</td>
			<td>156°</td>
		</tr>
		<tr style="text-align: center;">
			<td>十六边形（Hexakaidecagon）</td>
			<td><b>16</b></td>
			<td>&nbsp;</td>
			<td>157.5°</td>
		</tr>
		<tr style="text-align: center;">
			<td>十七边形（Heptadecagon）</td>
			<td><b>17</b></td>
			<td>&nbsp;</td>
			<td>158.824°</td>
		</tr>
		<tr style="text-align: center;">
			<td>十八边形（Octakaidecagon）</td>
			<td><b>18</b></td>
			<td>&nbsp;</td>
			<td>160°</td>
		</tr>
		<tr style="text-align: center;">
			<td>十九边形（Enneadecagon）</td>
			<td><b>19</b></td>
			<td>&nbsp;</td>
			<td>161.053°</td>
		</tr>
		<tr style="text-align: center;">
			<td>二十边形（Icosagon）</td>
			<td><b>20</b></td>
			<td>&nbsp;</td>
			<td>162°</td>
		</tr>
		<tr style="text-align: center;">
			<td>三十边形（Triacontagon）</td>
			<td><b>30</b></td>
			<td>&nbsp;</td>
			<td>168°</td>
		</tr>
		<tr style="text-align: center;">
			<td>四十边形（Tetracontagon）</td>
			<td><b>40</b></td>
			<td>&nbsp;</td>
			<td>171°</td>
		</tr>
		<tr style="text-align: center;">
			<td>五十边形（Pentacontagon）</td>
			<td><b>50</b></td>
			<td>&nbsp;</td>
			<td>172.8°</td>
		</tr>
		<tr style="text-align: center;">
			<td>六十边形（Hexacontagon）</td>
			<td><b>60</b></td>
			<td>&nbsp;</td>
			<td>174°</td>
		</tr>
		<tr style="text-align: center;">
			<td>七十边形（Heptacontagon）</td>
			<td><b>70</b></td>
			<td>&nbsp;</td>
			<td>174.857°</td>
		</tr>
		<tr style="text-align: center;">
			<td>八十边形（Octacontagon）</td>
			<td><b>80</b></td>
			<td>&nbsp;</td>
			<td>175.5°</td>
		</tr>
		<tr style="text-align: center;">
			<td>九十边形（Enneacontagon）</td>
			<td><b>90</b></td>
			<td>&nbsp;</td>
			<td>176°</td>
		</tr>
		<tr style="text-align: center;">
			<td>百边形（Hectogon）</td>
			<td><b>100</b></td>
			<td>&nbsp;</td>
			<td>176.4°</td>
		</tr>
		<tr style="text-align: center;">
			<td>千边形（Chiliagon）</td>
			<td><b>1,000</b></td>
			<td>&nbsp;</td>
			<td>179.64°</td>
		</tr>
		<tr style="text-align: center;">
			<td>万边形（Myriagon）</td>
			<td><b>10,000</b></td>
			<td>&nbsp;</td>
			<td>179.964°</td>
		</tr>
		<tr style="text-align: center;">
			<td>百万边形（Megagon）</td>
			<td><b>1,000,000</b></td>
			<td>&nbsp;</td>
			<td>~180°</td>
		</tr>
		<tr style="text-align: center;">
			<td>古戈尔边形（Googolgon）</td>
			<td><b>10<sup>100</sup></b></td>
			<td>&nbsp;</td>
			<td>~180°</td>
		</tr>
		<tr style="text-align: center;">
			<td>n 边形</td>
			<td><b>n</b></td>
			<td><img src="/images/geometry/n-gon-regular.svg" alt="正 n 边形" height="100" width="110"></td>
			<td>(<b>n</b>−2) × 180<b>°</b> / <b>n</b></td>
		</tr>
	</table>
</div><br>

<p>你可以用这个方法自己拼出名称：</p>

	<table class="mc-orig-center" style="border-spacing: 5px;">
		<tr>
			<td>

	<table style="border: 0;">
		<tr>
			<td>
<div class="mc-orig-center"><b>边数</b></div></td>
			<td style="text-align: right;">&nbsp;</td>
			<td style="text-align: right;">开头用……</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>20</b></div></td>
			<td style="text-align: right;">&nbsp;</td>
			<td style="text-align: right;">Icosi……</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>30</b></div></td>
			<td style="text-align: right;">&nbsp;</td>
			<td style="text-align: right;">Triaconta……</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>40</b></div></td>
			<td style="text-align: right;">&nbsp;</td>
			<td style="text-align: right;">Tetraconta……</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>50</b></div></td>
			<td style="text-align: right;">&nbsp;</td>
			<td style="text-align: right;">Pentaconta……</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>60</b></div></td>
			<td style="text-align: right;">&nbsp;</td>
			<td style="text-align: right;">Hexaconta……</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>70</b></div></td>
			<td style="text-align: right;">&nbsp;</td>
			<td style="text-align: right;">Heptaconta……</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>80</b></div></td>
			<td style="text-align: right;">&nbsp;</td>
			<td style="text-align: right;">Octaconta……</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>90</b></div></td>
			<td style="text-align: right;">&nbsp;</td>
			<td style="text-align: right;">Enneaconta……</td>
		</tr>
		<tr>
			<td style="text-align: center;"><b>100</b></td>
			<td style="text-align: right;">&nbsp;</td>
			<td style="text-align: right;">Hecto……</td>
		</tr>
		<tr>
			<td style="text-align: center;"><b>等等……</b></td>
			<td style="text-align: right;">&nbsp;</td>
			<td style="text-align: right;">&nbsp;</td>
		</tr>
	</table></td>
			<td style="width: 50px;">
<div class="mc-orig-center"><img src="/images/style/right-arrow.gif" alt="右箭头" height="46" width="46"></div></td>
			<td>

	<table style="border: 0;">
		<tr>
			<td>
<div class="mc-orig-center"><b>边数</b></div></td>
			<td>&nbsp;</td>
			<td>……结尾用</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>+1</b></div></td>
			<td>&nbsp;</td>
			<td>……henagon</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>+2</b></div></td>
			<td>&nbsp;</td>
			<td>……digon</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>+3</b></div></td>
			<td>&nbsp;</td>
			<td>……trigon</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>+4</b></div></td>
			<td>&nbsp;</td>
			<td>……tetragon</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>+5</b></div></td>
			<td>&nbsp;</td>
			<td>……pentagon</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>+6</b></div></td>
			<td>&nbsp;</td>
			<td>……hexagon</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>+7</b></div></td>
			<td>&nbsp;</td>
			<td>……heptagon</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>+8</b></div></td>
			<td>&nbsp;</td>
			<td>……octagon</td>
		</tr>
		<tr>
			<td>
<div class="mc-orig-center"><b>+9</b></div></td>
			<td>&nbsp;</td>
			<td>……enneagon</td>
		</tr>
	</table></td>
		</tr>
		<tr>
			<td colspan="3">
<p>例子：62 条边的多边形叫 Hexacontadigon</p></td>
		</tr>
	</table>
<div class="mc-orig-words">
<p>不过，对于 13 条边或更多的多边形，直接写 “<b>13-gon</b>”、“<b>14-gon</b>”……“<b>100-gon</b>” 等等也可以（而且更简单）。</p>
</div>

<h2>帮助记忆</h2>

<h3>四边形（4 条边）</h3>

<p class="mc-orig-center"><img src="/images/geometry/quad-bike.jpg" alt="四轮摩托车" height="160" width="212"><br>
<b>Quad</b> Bike（四轮摩托车）有 4 个轮子</p>

<h3>五边形（5 条边）</h3>

<p class="mc-orig-center"><img src="/images/geometry/pentagon-building2.jpg" alt="五角大楼" height="327" width="536"><br>
华盛顿的“<b>五角大楼</b>（Pentagon）”有 5 条边</p>

<h3>六边形（6 条边）</h3>

<p class="mc-orig-center"><img src="/images/geometry/honeycomb2.jpg" alt="蜂巢" height="219" width="300"><br>
<b>H</b>oneycomb（蜂巢）里是 <b>H</b>exagon（六边形）</p>

<h3>七边形（7 条边）</h3>

<p class="mc-orig-center">可以这样想：<b>Sept</b>agon 就是 “<b>Seven-</b>agon”（七边形）</p>

<h3>八边形（8 条边）</h3>

<p class="mc-orig-center"><img src="/images/geometry/octopus.jpg" alt="章鱼" height="195" width="180"><br>
<b>Octo</b>pus（章鱼）有 8 条触手</p>

<h3>九边形（9 条边）</h3>

<p class="mc-orig-center">可以这样想：<b>Non</b>agon 就是 “<b>Nine-</b>agon”（九边形）</p>

<h3>十边形（10 条边）</h3>

<p class="mc-orig-center">可以这样想：<b>Dec</b>agon 有 10 条边，<br>
就像我们的<b>十</b>进制（<b>Dec</b>imal）系统有 10 个数字</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=629&amp;site=1&amp;qs=629_630_633_634_2125_2126_3255_3256_2127_3257" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=630&amp;site=1&amp;qs=629_630_633_634_2125_2126_3255_3256_2127_3257" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=633&amp;site=1&amp;qs=629_630_633_634_2125_2126_3255_3256_2127_3257" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=634&amp;site=1&amp;qs=629_630_633_634_2125_2126_3255_3256_2127_3257" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2125&amp;site=1&amp;qs=629_630_633_634_2125_2126_3255_3256_2127_3257" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2126&amp;site=1&amp;qs=629_630_633_634_2125_2126_3255_3256_2127_3257" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3255&amp;site=1&amp;qs=629_630_633_634_2125_2126_3255_3256_2127_3257" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3256&amp;site=1&amp;qs=629_630_633_634_2125_2126_3255_3256_2127_3257" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2127&amp;site=1&amp;qs=629_630_633_634_2125_2126_3255_3256_2127_3257" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3257&amp;site=1&amp;qs=629_630_633_634_2125_2126_3255_3256_2127_3257" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/polygons-interactive.html" target="_blank" rel="noopener">交互式多边形</a></li>
<li><a href="https://www.mathsisfun.com/geometry/interior-angles-polygons.html" target="_blank" rel="noopener">多边形的内角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/exterior-angles-polygons.html" target="_blank" rel="noopener">多边形的外角</a></li>
<li><a href="https://www.mathsisfun.com/shape.html" target="_blank" rel="noopener">2D 图形（更简单的页面）</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
