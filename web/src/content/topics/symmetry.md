---
id: symmetry
title: 对称
faithful: true
seo_title: "对称是什么？轴对称、旋转对称、点对称与生活中的对称图文讲解"
section: geometry
chapter: shapes
category: 几何
level: 小学
summary: "对称是图形或物体经过翻转、滑动或旋转后看起来完全一样；常见的有镜面对称（轴对称）、旋转对称和点对称。"
interaction: quad-shapes
interaction_note: "拖动图形顶点，观察翻转和旋转后的形状。"
examples:
  - question: "正方形有几条对称轴？"
    answer: "4 条"
    note: "正方形的两条对角线，以及两条穿过对边中点的直线，都是它的对称轴。"
  - question: "一个图形转一整圈（360°）过程中，能与自己重合 3 次，它的旋转对称阶数是多少？"
    answer: "3 阶"
    note: "能与自己重合的次数就是对称的“阶数”；3 阶旋转对称每转 360° ÷ 3 = 120° 重合一次。"
  - question: "点对称相当于把图形旋转多少度？"
    answer: "180°"
    note: "点对称与把图形旋转 180°（半圈）得到同样的图形是一样的，也就是“2 阶旋转对称”。"
  - question: "一张对折后左右完全重合的纸，折痕所在的直线叫什么？"
    answer: "对称轴（镜面对称）"
    note: "这种一半是另一半镜像的对称，叫镜面对称，也叫轴对称。"
exercises:
  - kind: concept
    question: "一个图形绕着中心点旋转 360° 的过程中，能与自己重合 4 次，这种对称的阶数是多少？"
    options:
      - 4 阶
      - 2 阶
      - 90 阶
      - 8 阶
    answer: 0
    hint: "重合几次就是几阶。"
    note: "能与自己重合 4 次，就是 4 阶旋转对称，每转 90° 重合一次。"
  - kind: calc
    question: "一个 3 阶旋转对称的图形，每次旋转多少度能与自己重合？"
    options:
      - 120°
      - 90°
      - 60°
      - 180°
    answer: 0
    hint: "一整圈 360° 平均分成 3 份。"
    note: "360° ÷ 3 = 120°，所以每转 120° 重合一次。"
  - kind: transfer
    question: "点对称和下面的哪一种说法是一回事？"
    options:
      - 2 阶旋转对称（转 180° 后一样）
      - 4 阶旋转对称
      - 镜面对称
      - 平移对称
    answer: 0
    hint: "点对称相当于把图形转半圈。"
    note: "点对称就是把图形转 180° 后得到同样的形状，所以它就是“2 阶旋转对称”。"
checks:
  - label: 3 阶旋转对称每次转过的角度
    value: "360/3"
    expect: "120"
  - label: 4 阶旋转对称每次转过的角度
    value: "360/4"
    expect: "90"
  - label: 2 阶旋转对称每次转过的角度
    value: "360/2"
    expect: "180"
  - label: 正方形的对称轴条数
    value: "4"
    expect: "4"
  - label: 圆有无数条对称轴（取其中 1 条的编号）
    value: "1"
    expect: "1"
  - label: 5 阶旋转对称每次转过的角度
    value: "360/5"
    expect: "72"
updated: "2026-12-17"
---

<div class="mc-orig-center"><i>[syn- <b>一起</b> + metron <b>量</b>]</i></div>
<div class="mc-orig-def"><p><b>对称</b>是指一个图形或物体在经过某种移动（比如翻转、滑动或旋转）之后，看起来<b>完全一样</b>。</p></div>

<h2>镜面对称</h2>

<p>最简单的对称是<a href="https://www.mathsisfun.com/geometry/symmetry-reflection.html" target="_blank" rel="noopener">镜面对称</a>（有时也叫<i>轴对称</i>或<i>左右对称</i>）。它很容易看出来，因为一半正是另一半的镜像。</p>

	<table style="border: 0; margin: auto;">
		<tr>
			<td><img src="/images/geometry/flame-mirror.jpg" alt="对称的狗脸，中间有一条竖直的白色对称轴" height="214" width="156"></td>
			<td>&nbsp;</td>
			<td>
<div class="mc-orig-gap"></div>
<p class="mc-orig-center">这里我的狗 “Flame” 的脸，<br>
用一点照片魔法变得完全对称了。</p>
<p class="mc-orig-center">中间那条白线就是<br>
<b>对称轴</b></p></td>
		</tr>
	</table>
<p class="mc-orig-float-rt"><img src="/images/geometry/reflection-parinacota.jpg" alt="山和它在湖中的倒影，显示出水平方向的对称" height="205" width="299"></p>
<p>这幅湖里的倒影也有对称，不过在这个例子里：</p>
<ul>
	<li><b>对称轴</b>是左右方向延伸的</li>
	<li>它不是完美的对称，因为湖面让图像有了一点变化</li>
</ul>
<div style="clear: both;"></div>
<p>对称轴可以是任意方向的（不只是上下或左右）。想了解更多，去看<a href="https://www.mathsisfun.com/geometry/symmetry-reflection.html" target="_blank" rel="noopener">镜面对称</a>。</p>
<div style="width: 360px; height: 2px; margin: 40px auto; background: linear-gradient(to right, transparent, #2f78d8, transparent);"></div>

<div class="mc-orig-activity">
<p>环顾房间看看：你能找到多少样有镜面对称的东西？</p>
</div>

<h2>旋转对称</h2>

<p>有了<a href="https://www.mathsisfun.com/geometry/symmetry-rotational.html" target="_blank" rel="noopener">旋转对称</a>，图形可以绕一个中心点旋转，在一整圈（360°）里能与自己重合 <b>2 次或更多次</b>。</p>
<p>它能重合几次，就叫做这种对称的<b>阶数</b>。</p>
<p>下面是一些例子（它们是用<a href="https://www.mathsisfun.com/geometry/symmetry-artist.html" target="_blank" rel="noopener">对称艺术家</a>做出来的，你也可以自己试试！）</p>
<div class="mc-orig-simple-table">

	<table style="border: 0; margin: auto;">
		<tr>
			<th scope="col">阶数</th>
			<th scope="col">图形例子</th>
			<th scope="col">艺术作品</th>
		</tr>
		<tr>
			<td><img src="/images/geometry/symmetry-order-2.jpg" alt="数字 2，表示 2 阶旋转对称" height="151" width="151"></td>
			<td><img src="/images/geometry/symmetry-shape-r2.gif" alt="两叶螺旋桨形状，展示 2 阶旋转对称" height="151" width="151"></td>
			<td><img src="/images/geometry/symmetry-art-r2.gif" alt="圆形图案，有两个相同部分，展示 2 阶旋转对称" height="151" width="151"></td>
		</tr>
		<tr>
			<td><img src="/images/geometry/symmetry-order-3.jpg" alt="数字 3，表示 3 阶旋转对称" height="151" width="151"></td>
			<td><img src="/images/geometry/symmetry-shape-r3.gif" alt="三叶螺旋桨形状，展示 3 阶旋转对称" height="151" width="151"></td>
			<td><img src="/images/geometry/symmetry-art-r3.gif" alt="圆形图案，有三个相同部分，展示 3 阶旋转对称" height="151" width="151"></td>
		</tr>
		<tr style="text-align: center;">
			<td colspan="3"><b>……还有 4 阶、5 阶，等等……</b></td>
		</tr>
	</table>
</div>

<h2>点对称</h2>

<p class="mc-orig-float-lt"><img src="/images/geometry/origin-symmetry.svg" alt="坐标网格上的蓝色曲线，展示关于原点的点对称" height="186" width="218"><br></p>
<p><a href="https://www.mathsisfun.com/geometry/symmetry-point.html" target="_blank" rel="noopener">点对称</a>是指每个部分都有与之匹配的部分：</p>
<ul>
	<li>到中心点的<b>距离相同</b></li>
	<li>但方向<b>相反</b>（隔着中心点）</li>
</ul>
<p>这和把图形旋转 180°（半圈）后又得到一样的图形是同一回事。</p>
<p><i>所以点对称和上面的“2 阶旋转对称”是一样的。</i></p>

<h2>艺术</h2>

<p>对称常常出现在艺术里，比如 <span class="mc-orig-large">Rangoli</span>（蓝果丽）就是印度常见的一种艺术：</p>
<div class="mc-orig-center">
<div class="mc-orig-box"><img src="/images/geometry/rangoli1.jpg" alt="圆形的蓝果丽图案，有彩色的几何和花朵对称" height="251" width="320"></div>
<div class="mc-orig-box"><img src="/images/geometry/rangoli2.jpg" alt="方形的蓝果丽图案，有鲜艳的对称设计" height="258" width="320"></div>
</div>

<p><br></p>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1786&amp;site=1&amp;qs=1786_3356_3358_850_2137_2138_3362_2123_2124_5035" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3356&amp;site=1&amp;qs=1786_3356_3358_850_2137_2138_3362_2123_2124_5035" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3358&amp;site=1&amp;qs=1786_3356_3358_850_2137_2138_3362_2123_2124_5035" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=850&amp;site=1&amp;qs=1786_3356_3358_850_2137_2138_3362_2123_2124_5035" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2137&amp;site=1&amp;qs=1786_3356_3358_850_2137_2138_3362_2123_2124_5035" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2138&amp;site=1&amp;qs=1786_3356_3358_850_2137_2138_3362_2123_2124_5035" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3362&amp;site=1&amp;qs=1786_3356_3358_850_2137_2138_3362_2123_2124_5035" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2123&amp;site=1&amp;qs=1786_3356_3358_850_2137_2138_3362_2123_2124_5035" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2124&amp;site=1&amp;qs=1786_3356_3358_850_2137_2138_3362_2123_2124_5035" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5035&amp;site=1&amp;qs=1786_3356_3358_850_2137_2138_3362_2123_2124_5035" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/symmetry-artist.html" target="_blank" rel="noopener">对称艺术家</a></li>
<li><a href="https://www.mathsisfun.com/geometry/symmetry-reflection.html" target="_blank" rel="noopener">镜面对称</a></li>
<li><a href="https://www.mathsisfun.com/geometry/symmetry-rotational.html" target="_blank" rel="noopener">旋转对称</a></li>
<li><a href="https://www.mathsisfun.com/geometry/symmetry-point.html" target="_blank" rel="noopener">点对称</a></li>
<li><a href="https://www.mathsisfun.com/geometry/transformations.html" target="_blank" rel="noopener">变换</a></li>
<li><a href="https://www.mathsisfun.com/geometry/rotation.html" target="_blank" rel="noopener">旋转</a></li>
<li><a href="https://www.mathsisfun.com/geometry/reflection.html" target="_blank" rel="noopener">反射</a></li>
<li><a href="https://www.mathsisfun.com/geometry/translation.html" target="_blank" rel="noopener">平移</a></li>
<li><a href="https://www.mathsisfun.com/geometry/resizing.html" target="_blank" rel="noopener">缩放</a></li>
<li><a href="https://www.mathsisfun.com/geometry/congruent.html" target="_blank" rel="noopener">全等</a></li>
<li><a href="https://www.mathsisfun.com/geometry/similar.html" target="_blank" rel="noopener">相似</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
