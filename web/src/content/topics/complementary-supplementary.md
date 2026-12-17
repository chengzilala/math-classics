---
id: complementary-supplementary
title: 余角与补角
faithful: true
seo_title: "余角和补角是什么？互余、互补与记忆方法图文讲解"
section: geometry
chapter: angles
category: 几何
level: 初中
summary: "两个角加起来等于 90° 时互为余角，加起来等于 180° 时互为补角；知道一个角，用 90° 或 180° 减去它就能求出另一个。"
interaction: triangle-classify
interaction_note: "拖动角的顶点，看两个角的和怎样变化。"
examples:
  - question: "35° 角的余角是多少度？"
    answer: "55°"
    note: "90° − 35° = 55°，因为 35° + 55° = 90°。"
  - question: "110° 角的补角是多少度？"
    answer: "70°"
    note: "180° − 110° = 70°，因为 110° + 70° = 180°。"
  - question: "一个直角三角形的一个锐角是 22°，另一个锐角是多少度？"
    answer: "68°"
    note: "直角三角形两个锐角互为余角：90° − 22° = 68°。"
  - question: "40° 和 50° 这两个角是什么关系？"
    answer: "互为余角"
    note: "40° + 50° = 90°，加起来是 90° 的两个角互为余角。"
exercises:
  - kind: concept
    question: "两个角互为补角，它们加起来是多少度？"
    options:
      - 180°
      - 90°
      - 360°
      - 100°
    answer: 0
    hint: "“补”对应平角。"
    note: "互为补角的两个角加起来是 180°；互为余角的两个角加起来是 90°。"
  - kind: calc
    question: "一个角的余角是多少？已知这个角是 27°。"
    options:
      - 63°
      - 153°
      - 27°
      - 73°
    answer: 0
    hint: "用 90° 减去这个角。"
    note: "90° − 27° = 63°；因为 27° + 63° = 90°。"
  - kind: transfer
    question: "在一个直角三角形里，两个不是直角的角是什么关系？"
    options:
      - 互为余角
      - 互为补角
      - 相等
      - 加起来是 180°
    answer: 0
    hint: "三角形内角和是 180°，其中一个角已经是 90°。"
    note: "180° − 90° = 90°，所以另外两个角的和是 90°，它们互为余角。"
checks:
  - label: 35 度角的余角
    value: "90 - 35"
    expect: "55"
  - label: 27 度角的余角
    value: "90 - 27"
    expect: "63"
  - label: 110 度角的补角
    value: "180 - 110"
    expect: "70"
  - label: 直角三角形的另一个锐角
    value: "90 - 22"
    expect: "68"
  - label: 22 度角与 68 度角的和
    value: "22 + 68"
    expect: "90"
  - label: 互补两角的和
    value: "120 + 60"
    expect: "180"
updated: "2026-12-17"
---

<p class="mc-orig-center mc-orig-larger">两个角加起来是 <b><br>
90 度</b>时，它们就是“互为余角”（直角 <span style="vertical-align: middle;"><img src="/images/geometry/symbol-right-angle.svg" alt="表示 90 度直角的方形角标" height="32" width="32"></span>）</p>
<p class="mc-orig-float-rt"><img src="/images/geometry/complementary-angles.svg" alt="相邻的 40 度角和 50 度角拼成一个直角" height="131" width="137"></p>
<div class="mc-orig-gap"></div>
<p>这两个角（40° 和 50°）是<b>余角</b>，因为它们加起来是 90°：</p>
<p>注意它们拼在一起正好形成一个<a href="https://www.mathsisfun.com/rightangle.html" target="_blank" rel="noopener">直角</a> <img src="/images/geometry/symbol-right-angle.svg" alt="表示 90 度直角的方形角标" height="32" width="32"></p>
<div style="clear: both;"></div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-gap"></div> <span class="mc-orig-float-lt"><img src="/images/geometry/complementary-angles2.svg" alt="两个分开的角，分别是 27 度和 63 度" height="148" width="230"></span>
<p>不过这两个角不必挨在一起。</p>
<p>这两个角也互为余角，因为 27° + 63° = 90°</p>
<div style="clear: both;"></div>

<h2>动手玩一玩……</h2>

<p>（拖动这些点）</p>

<div class="mc-mif-widget" data-mif-widget="geom-comp-supp"></div>
<div class="mc-orig-gap"></div>

<h3>怎样求一个角的余角</h3>

<p>如果知道一个角，用 90° 减去它，就能求出它的余角。</p>

<div class="mc-orig-example">
	<h3>例子：35° 的余角是多少？</h3>

	<p>从 90° 里减去 35°：</p>
	<p class="mc-orig-center">90° − 35° = <b>55°</b></p>
	<p>所以它的余角是 <b>55°</b>（因为 35° + 55° = 90°）。</p>
</div>

<div class="mc-orig-info">
<p class="mc-orig-float-rt"><img src="/images/geometry/triangle-right-angles.svg" alt="直角三角形，两个锐角分别是 22 度和 68 度" height="93" width="237"></p>

<h3>直角三角形</h3>

<p>在直角三角形里，两个不是直角的角互为余角。</p>
<p>为什么？因为<a href="https://www.mathsisfun.com/proof180deg.html" target="_blank" rel="noopener">三角形内角和是 180°</a>，而其中一个角已经是 90°，剩下两个角加起来就必须是 90°。</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-words">
<p>当两个角加起来是 90° 时，我们说它们互相“<b>余</b>”（Complement）。</p>
<p><b>Complementary</b>（余角的）来自拉丁语 <i>completum</i>，意思是“完成的”……<br>
因为直角被认为是一个“完整的”角。</p>
<p><i>拼写：</i>小心，它<b><i>不是</i></b> <i>“Complimentary Angle”</i>（多了一个 “i”）……<br>
那样就变成“免费赠送的角”了！</p>
</div>

<h2>余角与补角的区别</h2>

<p>一个相关的概念是<a href="https://www.mathsisfun.com/geometry/supplementary-angles.html" target="_blank" rel="noopener">补角</a>（Supplementary Angles），即加起来是 180° 的两个角。</p>
<div class="mc-orig-center80">
<p>怎么记住哪个是哪个？按<b>字母顺序</b>：</p>
<ul>
	<li><b>C</b>omplementary（余角）加起来是 90°</li>
	<li><b>S</b>upplementary（补角）加起来是 180°</li>
</ul>
<p>你也可以这样想：</p>
<ul>
	<li><b>C</b>omplementary 的 “<b>C</b>” 代表 “<b>C</b>orner”（墙角）<img src="/images/geometry/symbol-right-angle.svg" alt="表示 90 度直角的方形角标" height="32" width="32">（直角），</li>
	<li><b>S</b>upplementary 的 “<b>S</b>” 代表 “<b>S</b>traight”（直的，180° 是一条直线）</li>
</ul>
<p>或者你也可以想：</p>
<ul>
	<li>当你很 <b>right</b>（对／直角）时，你会得到一句 <b>compliment</b>（夸奖，发音像 compl<b>e</b>ment）</li>
	<li>“supplement”（补充剂，像维生素补充剂）是额外加的东西，所以更大</li>
</ul>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=5231&amp;site=1&amp;qs=5231_5233_819_2109_820_2110_5240_9063_3305_3306" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5233&amp;site=1&amp;qs=5231_5233_819_2109_820_2110_5240_9063_3305_3306" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=819&amp;site=1&amp;qs=5231_5233_819_2109_820_2110_5240_9063_3305_3306" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2109&amp;site=1&amp;qs=5231_5233_819_2109_820_2110_5240_9063_3305_3306" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=820&amp;site=1&amp;qs=5231_5233_819_2109_820_2110_5240_9063_3305_3306" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2110&amp;site=1&amp;qs=5231_5233_819_2109_820_2110_5240_9063_3305_3306" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5240&amp;site=1&amp;qs=5231_5233_819_2109_820_2110_5240_9063_3305_3306" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=9063&amp;site=1&amp;qs=5231_5233_819_2109_820_2110_5240_9063_3305_3306" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3305&amp;site=1&amp;qs=5231_5233_819_2109_820_2110_5240_9063_3305_3306" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3306&amp;site=1&amp;qs=5231_5233_819_2109_820_2110_5240_9063_3305_3306" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/supplementary-angles.html" target="_blank" rel="noopener">补角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/symbols.html" target="_blank" rel="noopener">几何符号</a></li>
<li><a href="https://www.mathsisfun.com/geometry/degrees.html" target="_blank" rel="noopener">度（角）</a></li>
<li><a href="https://www.mathsisfun.com/angle180.html" target="_blank" rel="noopener">直线上的角</a></li>
<li><a href="https://www.mathsisfun.com/angle360.html" target="_blank" rel="noopener">一个点周围的角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/parallel-lines.html" target="_blank" rel="noopener">平行线与角的对</a></li>
<li><a href="https://www.mathsisfun.com/geometry/interior-angles.html" target="_blank" rel="noopener">内角</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
