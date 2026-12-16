---
id: vectors
title: 向量
faithful: true
seo_title: "什么是向量？大小与方向、向量加减、模长与分量图文讲解"
section: algebra
chapter: advanced-algebra
category: 代数
level: 高中
summary: "向量既有大小（模）又有方向；把向量拆成 x 分量与 y 分量后，就能像普通数字一样做加减。"
interaction: algebra-expr
interaction_note: "进阶代数页保留交互入口；本页按数学乐原文，用可拖动的向量图来观察大小与方向。"
examples:
  - question: "把向量 a = (8, 13) 和 b = (26, 7) 相加，结果是多少？"
    answer: "(34, 20)"
    note: "x 分量相加 8 + 26 = 34，y 分量相加 13 + 7 = 20。"
  - question: "向量 b = (6, 8) 的模是多少？"
    answer: "10"
    note: "|b| = √(6² + 8²) = √(36 + 64) = √100 = 10。"
  - question: "从 v = (12, 2) 中减去 k = (4, 5)，结果是多少？"
    answer: "(8, −3)"
    note: "(12, 2) + (−4, −5) = (12 − 4, 2 − 5) = (8, −3)。"
  - question: "用标量 3 乘向量 (5, 2)，结果是多少？"
    answer: "(15, 6)"
    note: "3 × (5, 2) = (3×5, 3×2) = (15, 6)。"
  - question: "向量 w = (1, −2, 3) 的模是多少？"
    answer: "√14"
    note: "|w| = √(1² + (−2)² + 3²) = √(1 + 4 + 9) = √14。"
exercises:
  - kind: concept
    question: "下面哪一句正确描述了「向量」？"
    options:
      - "向量既有大小，又有方向"
      - "向量只有大小，没有方向"
      - "向量只是一个普通的数"
      - "向量只能表示长度"
    answer: 0
    hint: "想想箭头：箭头有多长，指向哪里。"
    note: "向量有大小（模）和方向；只有大小的数叫标量。"
  - kind: calc
    question: "向量 b = (6, 8) 的模 |b| 是多少？"
    options:
      - "10"
      - "14"
      - "48"
      - "√14"
    answer: 0
    hint: "用勾股定理：√(x² + y²)。"
    note: "|b| = √(6² + 8²) = √(36 + 64) = √100 = 10。"
  - kind: transfer
    question: "从 v = (12, 2) 中减去 k = (4, 5)，结果是？"
    options:
      - "(8, −3)"
      - "(16, 7)"
      - "(8, 3)"
      - "(12, −3)"
    answer: 0
    hint: "先把它要减去的向量反号，再逐个分量相加。"
    note: "(12, 2) + (−4, −5) = (12 − 4, 2 − 5) = (8, −3)。"
checks:
  - label: "a + b 的 x 分量"
    value: "8 + 26"
    expect: "34"
  - label: "a + b 的 y 分量"
    value: "13 + 7"
    expect: "20"
  - label: "(6, 8) 的模"
    value: "sqrt(6**2 + 8**2)"
    expect: "10"
  - label: "(8, 13) 的模的平方"
    value: "8**2 + 13**2"
    expect: "233"
  - label: "v − k 的 x 分量"
    value: "12 - 4"
    expect: "8"
  - label: "v − k 的 y 分量"
    value: "2 - 5"
    expect: "-3"
  - label: "3 × (5, 2) 的 y 分量"
    value: "3*2"
    expect: "6"
  - label: "(1, −2, 3) 的模的平方"
    value: "1**2 + (-2)**2 + 3**2"
    expect: "14"
  - label: "(3, 7, 4) + (2, 9, 11) 的 z 分量"
    value: "4 + 11"
    expect: "15"
  - label: "(3, 3, 3, 3) − (1, 2, 3, 4) 的第四分量"
    value: "3 - 4"
    expect: "-1"
  - label: "山姆的 x 分量"
    value: "200 * 0.5"
    expect: "100"
updated: "2026-12-16"
---

<p class="mc-orig-center">这就是一个向量：</p>
<p class="mc-orig-center"><img src="/images/algebra/vector.svg" alt="用蓝色箭头表示的向量" height="73" width="138"></p>
<p>向量有<b>大小</b>（长度）和<b>方向</b>：</p>
<p class="mc-orig-center"><img src="/images/algebra/vector-mag-dir.svg" alt="向量箭头：长度标作大小，角度标作方向" height="137" width="267"></p>
<p class="mc-orig-center">线段的长度表示它的大小，箭头指向它的方向。</p>
<p>在这里试试看：</p>

<div class="mc-mif-widget" data-mif-widget="vector-widget"></div>

<p>我们可以把两个向量首尾相接来相加：</p>
<p class="mc-orig-center"><img src="/images/algebra/vector-add.svg" alt="向量 a 与 b 首尾相接，显示相加结果 a 加 b" height="89" width="244"></p>
<p>而且无论按什么顺序相加，结果都一样：</p>
<p class="mc-orig-center"><img src="/images/algebra/vector-add2.svg" alt="向量 b 与 a 首尾相接，显示 b 加 a" height="91" width="244"></p>

<div class="mc-orig-example">
<h3>例：一架飞机正朝北飞行，但有一股风从西北吹来。</h3>

<p class="mc-orig-center"><img src="/images/algebra/vector-airplane.svg" alt="朝北飞行的飞机，以及从西北方向推来的风向量" height="255" width="330"></p>
<p>这两个向量（螺旋桨产生的速度，以及风的速度）合在一起，得到的结果是：地面速度稍稍慢了一点，方向稍稍偏向北的东边。</p>
<p>如果你从地面看这架飞机，它看起来会像是在微微侧向滑行。</p>
<p class="mc-orig-center"><img src="/images/algebra/vector-airplane2.svg" alt="被风向东边偏转的飞机飞行路线" height="206" width="192"></p>
<p>你见过这种情况吗？也许你见过鸟儿顶着强风挣扎着飞，看起来像是在横着飞。向量能帮助我们解释这一点。</p>
</div>

<p><a href="https://www.mathsisfun.com/measure/metric-speed.html" target="_blank" rel="noopener">速度</a>、<a href="https://www.mathsisfun.com/measure/metric-acceleration.html" target="_blank" rel="noopener">加速度</a>、<a href="https://www.mathsisfun.com/physics/force.html" target="_blank" rel="noopener">力</a>以及许多其他东西都是向量。</p>

<h2>减法</h2>

<p>我们也可以用一个向量减去另一个向量：</p>
<ul>
<li>首先，把要减去的那个向量的方向反过来，</li>
<li>然后像平常一样把它们相加：</li>
</ul>
<p class="mc-orig-center"><img src="/images/algebra/vector-subtract.svg" alt="向量减法 a−b = a + (−b)" height="109" width="266"><br>
<b>a</b> − <b>b</b></p>

<h2>记法</h2>

<p>向量通常用<b>粗体</b>书写，比如 <b>a</b> 或 <b>b</b>。</p>

<table style="border: 0; margin:auto;">
<tr>
<td>向量也可以写成它起点和终点的字母，<br>
上面加一个箭头，像这样：</td>
<td>&nbsp;</td>
<td><img src="/images/algebra/vector-notation.svg" alt="向量记法 a=AB，标出终点与起点" height="72" width="170"></td>
</tr>
</table>

<h2>计算</h2>

<p>那么……我们该怎么做这些计算呢？</p>
<p>最常见的方法是先把向量拆成 x 和 y 两部分，像这样：</p>
<p class="mc-orig-center"><img src="/images/algebra/vector-xy-components.gif" alt="向量 a 分解为水平分量 ax 和竖直分量 ay" height="92" width="122"></p>
<p class="mc-orig-center">向量 <b>a</b> 被拆成了<br>
两个向量 <b>a<sub>x</sub></b> 和 <b>a<sub>y</sub></b></p>
<p class="mc-orig-center">（我们<a href="#magdir">后面会讲到</a>怎么做。）</p>

<h2>向量相加</h2>

<p>然后我们就可以把向量的 <b>x 部分相加</b>、<b>y 部分相加</b>来做加法：</p>
<p class="mc-orig-center"><img src="/images/algebra/vector-add3.svg" alt="向量 (8, 13) 与 (26, 7) 按分量相加得到 (34, 20)" height="125" width="491"></p>
<p class="mc-orig-center">向量 (8, 13) 和向量 (26, 7) 加起来得到向量 (34, 20)</p>

<div class="mc-orig-example">
<h3>例：把向量 <b>a</b> = (8, 13) 和 <b>b</b> = (26, 7) 相加</h3>

<p><b>c</b> = <b>a</b> + <b>b</b></p>
<p><b>c</b> = (8, 13) + (26, 7) = (8+26, 13+7) = (34, 20)</p>
</div>

<p>当我们这样拆分一个向量时，每一部分都叫作一个<b>分量</b>：</p>

<div class="mc-mif-widget" data-mif-widget="vector-xy"></div>

<h2>向量相减</h2>

<p>要相减，先把要减去的那个向量的方向反过来，然后相加。</p>

<div class="mc-orig-example">
<h3>例：从 <b>v</b> = (12, 2) 中减去 <b>k</b> = (4, 5)</h3>

<p><b>a</b> = <b>v</b> + (−<b>k</b>)</p>
<p><b>a</b> = (12, 2) + −(4, 5) = (12, 2) + (−4, −5) = (12−4, 2−5) = (8, −3)</p>
</div>

<h2>向量的模（大小）</h2>

<p>向量的大小用向量两边各一条竖线来表示：</p>
<p class="mc-orig-large mc-orig-center">|<b>a</b>|</p>
<p>或者也可以用两条竖线来写（免得和绝对值搞混）：</p>
<p class="mc-orig-large mc-orig-center">||<b>a</b>||</p>
<p>我们用<a href="https://www.mathsisfun.com/pythagoras.html" target="_blank" rel="noopener">勾股定理</a>来计算它：</p>
<p class="mc-orig-large mc-orig-center">|<b>a</b>| = √( x<sup>2</sup> + y<sup>2</sup> )</p>

<div class="mc-orig-example">
<h3>例：向量 <b>b</b> = (6, 8) 的模是多少？</h3>

<p>|<b>b</b>| = √( 6<sup>2</sup> + 8<sup>2</sup> ) = √(36+64) = √100 = 10</p>
</div>

<p>大小为 1 的向量叫作<a href="https://www.mathsisfun.com/algebra/vector-unit.html" target="_blank" rel="noopener">单位向量</a>。</p>

<h2>向量与标量</h2>

<p><b>标量</b>只有<b>大小</b>。</p>
<div class="mc-orig-def">
<p>标量：只是一个数（比如 7 或 −0.32）……绝对不是向量。</p>
</div>

<p><b>向量</b>有<b>大小和方向</b>，而且常常用<b>粗体</b>书写，这样我们就知道它不是标量：</p>
<ul>
<li>所以 <b>c</b> 是一个向量，它有大小和方向</li>
<li>但 c 只是一个数值，就像 3 或 12.4</li>
</ul>

<div class="mc-orig-example">
<h3>例：k<b>b</b> 其实表示标量 k 乘向量 <b>b</b>。</h3>

<p>如果 k = 2、<b>b = (3, 4)</b>，那么</p>
<p class="mc-orig-center">k<b>b</b> = 2 × (3, 4) = (2×3, 2×4) = (6, 8)</p>
</div>

<h2>用标量乘向量</h2>

<p>用一个标量乘向量叫作「缩放」向量，因为我们改变了向量的大小。</p>

<div class="mc-orig-example">
<h3>例：用标量 3 乘向量 <b>(5,2)</b></h3>

<div class="mc-orig-float-rt"><img src="/images/algebra/vector-scaling.svg" alt="向量 (5, 2) 乘以 3 得到向量 (15, 6)" height="159" width="203"></div>
<p><b>a</b> = 3<b>(5,2)</b> = <b>(3×5,3×2)</b> = <b>(15,6)</b></p>
<p>它的方向不变，但长度是原来的 3 倍</p>
<div style="clear:both"></div>
</div>

<p>（现在你知道为什么数字叫作「标量」了吧，因为它们能把向量「缩放」变大或变小。）</p>

<h2>向量乘向量（点积与叉积）</h2>

<div class="mc-orig-float-rt"><img src="/images/algebra/dot-product-1.gif" alt="两个向量，夹角为 θ" height="139" width="164"></div>
<p>我们怎样把<b>两个向量相乘</b>呢？方法不止一种！</p>
<ul>
<li>标量或<a href="https://www.mathsisfun.com/algebra/vectors-dot-product.html" target="_blank" rel="noopener">点积</a>（结果是一个标量）</li>
<li>向量或<a href="https://www.mathsisfun.com/algebra/vectors-cross-product.html" target="_blank" rel="noopener">叉积</a>（结果是一个向量）</li>
</ul>
<p>（读读那几页了解更多细节。）</p>
<div style="clear:both"></div>

<h2>超过 2 维</h2>

<p>向量在 3 维或更多维里也完全好用：</p>
<p class="mc-orig-center"><img src="/images/algebra/vector-3da.svg" alt="在三维 x、y、z 轴上画出的向量 (1, 4, 5)" height="270" width="320"><br>
<b>向量 (1, 4, 5)</b></p>

<div class="mc-orig-example">
<h3>例：把向量 <b>a</b> = (3, 7, 4) 和 <b>b</b> = (2, 9, 11) 相加</h3>

<p><b>c</b> = <b>a</b> + <b>b</b></p>
<p><b>c</b> = (3, 7, 4) + (2, 9, 11) = (3+2, 7+9, 4+11) = (5, 16, 15)</p>
</div>

<div class="mc-orig-example">
<h3>例：向量 <b>w</b> = (1, −2, 3) 的模是多少？</h3>

<p class="mc-orig-center">|<b>w</b>| = √( 1<sup>2</sup> + (−2)<sup>2</sup> + 3<sup>2</sup> ) = √(1+4+9) = √14</p>
</div>

<p>下面是一个 4 维的例子（不过很难画出来！）：</p>

<div class="mc-orig-example">
<h3>例：从 (3, 3, 3, 3) 中减去 (1, 2, 3, 4)</h3>

<p class="mc-orig-center">(3, 3, 3, 3) + −(1, 2, 3, 4)<br>
= (3, 3, 3, 3) + (−1,−2,−3,−4)<br>
= (3−1, 3−2, 3−3, 3−4)<br>
= (2, 1, 0, −1)</p>
</div>

<div class="mc-orig-gap"></div>

<h2 id="magdir">大小与方向</h2>

<p>我们可能知道一个向量的大小和方向，却想算出它的 x 和 y 长度（反过来也一样）：</p>

<table style="border: 0; margin:auto;">
<tr>
<td style="text-align:center;"><img src="/images/algebra/vector-polar.svg" alt="用长度 r 和角度 θ 定义的极坐标向量" height="171" width="172"></td>
<td style="text-align:center;">&lt;=&gt;</td>
<td style="text-align:center;"><img src="/images/algebra/vector-cartesian.svg" alt="用水平的 x 长度和竖直的 y 长度定义的直角坐标向量" height="171" width="172"></td>
</tr>
<tr>
<td style="text-align:center;">向量 <b>a</b> 的极坐标形式</td>
<td style="text-align:center;">&nbsp;</td>
<td style="text-align:center;">向量 <b>a</b> 的直角坐标形式</td>
</tr>
</table>

<p>你可以在<a href="https://www.mathsisfun.com/polar-cartesian-coordinates.html" target="_blank" rel="noopener">极坐标与直角坐标</a>读到怎么换算，这里先给一个快速总结：</p>

<div class="mc-orig-box-row">
<div class="mc-orig-box">
<div class="mc-orig-center mc-orig-large">从极坐标 (r,<i>θ</i>)<br>
到直角坐标 (x, y)</div>

<ul>
<li><b>x = r</b> × <b>cos( <i>θ</i> )</b></li>
<li><b>y = r</b> × <b>sin( <i>θ</i> )</b></li>
</ul>
</div>

<div class="mc-orig-box">
<div class="mc-orig-center mc-orig-large">从直角坐标 (x, y)<br>
到极坐标 (r,θ)</div>

<ul>
<li><b>r = √ ( x<sup>2</sup> + y<sup>2</sup> )</b></li>
<li><b><i>θ</i> = tan<sup>-1</sup> ( y / x )</b></li>
</ul>
</div>
</div>

<div style="margin:14px 0;padding:10px 18px;border-left:4px solid hsl(45, 100%, 77%);background:hsl(50, 100%, 96%);border-radius:8px;">注：当 <b>x</b> 为负时，tan<sup>-1</sup> 要遵守特殊规则，见<a href="https://www.mathsisfun.com/polar-cartesian-coordinates.html" target="_blank" rel="noopener">极坐标与直角坐标</a></div>

<div class="mc-orig-gap"></div>
<p class="mc-orig-float-lt"><img src="/images/algebra/vector-ex1c.svg" alt="山姆和亚历克斯两个人从不同角度拉一个箱子" height="243" width="182"></p>

<h2>一个例子</h2>

<p>山姆（Sam）和亚历克斯（Alex）在拉一个箱子。</p>
<ul>
<li>山姆用 200 牛顿的力，沿 60° 方向拉</li>
<li>亚历克斯用 120 牛顿的力，沿 45° 方向拉，如图所示</li>
</ul>
<p>合起来的<a href="https://www.mathsisfun.com/physics/force.html" target="_blank" rel="noopener">力</a>是多少，方向又是什么？</p>
<div class="mc-orig-gap"></div>
<p>我们把这两个向量首尾相接加起来：</p>
<p class="mc-orig-center"><img src="/images/algebra/vector-ex1a.svg" alt="200 N、60° 的力向量与 120 N、−45° 的力向量首尾相接" height="167" width="208"></p>
<p>首先从极坐标换算成直角坐标（保留 2 位小数）：</p>
<p>山姆的向量：</p>
<ul>
<li><b>x = r × cos( <i>θ</i> ) = 200 × cos(60°) = 200 × 0.5 = 100</b></li>
<li><b>y = r × sin( <i>θ</i> ) = 200 × sin(60°) = 200 × 0.8660 = 173.21</b></li>
</ul>
<p>亚历克斯的向量：</p>
<ul>
<li><b>x = r × cos( <i>θ</i> ) = 120 × cos(−45°) = 120 × 0.7071 = 84.85</b></li>
<li><b>y = r × sin( <i>θ</i> ) = 120 × sin(−45°) = 120 × -0.7071 = −84.85</b></li>
</ul>
<p class="mc-orig-center">（注意，水平线下方 45° 就是 −45°）</p>
<p>现在我们有：</p>
<p class="mc-orig-center"><img src="/images/algebra/vector-ex1b.svg" alt="力向量被拆成 x 和 y 分量向量" height="167" width="219"></p>
<p>把它们加起来：</p>
<p class="mc-orig-center mc-orig-larger">(100,173.21) + (84.85, −84.85) = (184.85, 88.36)</p>
<p>这个答案是对的，但既然题目用的是极坐标，我们还是换算回极坐标：</p>
<ul>
<li><b>r = √ ( x<sup>2</sup> + y<sup>2</sup> ) = √ ( 184.85<sup>2</sup> + 88.36<sup>2</sup> )</b> = <b>204.88</b></li>
<li><b><i>θ</i> = tan<sup>-1</sup> ( y / x ) = tan<sup>-1</sup> ( 88.36 / 184.85 ) = 25.5°</b></li>
</ul>
<p class="mc-orig-center"><span class="mc-orig-large">我们得到了这个（取整后的）结果：</span><br>
<img src="/images/algebra/vector-ex1d.svg" alt="大小为 204.88 N、角度为 25.5° 的合力向量" height="163" width="159"></p>
<p class="mc-orig-center"><span class="mc-orig-large">对山姆和亚历克斯来说，情况看起来是这样的：</span><br>
<img src="/images/algebra/vector-ex1e.svg" alt="箱子沿 25.5° 方向、204.88 N 的合力被拉动" height="243" width="297"></p>
<p>要是他们肩并肩一起拉，效果可能会更好！</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=3022&amp;site=1&amp;qs=3022_3023_3024_3025_3026_3027_3028_3901_3902_3029" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3023&amp;site=1&amp;qs=3022_3023_3024_3025_3026_3027_3028_3901_3902_3029" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3024&amp;site=1&amp;qs=3022_3023_3024_3025_3026_3027_3028_3901_3902_3029" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3025&amp;site=1&amp;qs=3022_3023_3024_3025_3026_3027_3028_3901_3902_3029" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3026&amp;site=1&amp;qs=3022_3023_3024_3025_3026_3027_3028_3901_3902_3029" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3027&amp;site=1&amp;qs=3022_3023_3024_3025_3026_3027_3028_3901_3902_3029" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3028&amp;site=1&amp;qs=3022_3023_3024_3025_3026_3027_3028_3901_3902_3029" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3901&amp;site=1&amp;qs=3022_3023_3024_3025_3026_3027_3028_3901_3902_3029" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3902&amp;site=1&amp;qs=3022_3023_3024_3025_3026_3027_3028_3901_3902_3029" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3029&amp;site=1&amp;qs=3022_3023_3024_3025_3026_3027_3028_3901_3902_3029" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/vectors-dot-product.html" target="_blank" rel="noopener">点积</a></li>
<li><a href="https://www.mathsisfun.com/algebra/vectors-cross-product.html" target="_blank" rel="noopener">叉积</a></li>
<li><a href="https://www.mathsisfun.com/algebra/vector-unit.html" target="_blank" rel="noopener">单位向量</a></li>
<li><a href="https://www.mathsisfun.com/algebra/vector-calculator.html" target="_blank" rel="noopener">向量计算器</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 5 项先打开数学乐原文。</p>
</div>
