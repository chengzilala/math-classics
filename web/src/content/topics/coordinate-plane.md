---
id: coordinate-plane
title: 平面直角坐标系
faithful: true
seo_title: "平面直角坐标系：x 轴、y 轴、原点、象限与坐标写法图文讲解"
section: geometry
chapter: coordinates
category: 几何
level: 初中
summary: "用直角坐标（笛卡尔坐标）通过横向和纵向的距离确定一个点的位置，平面被 x 轴和 y 轴分成四个象限。"
interaction: quad-shapes
interaction_note: "拖动四边形的顶点，观察各顶点在坐标网格上的位置变化。"
examples:
  - question: "点 (12,5) 表示什么？"
    answer: "横向 12 个单位，向上 5 个单位"
    note: "坐标先写横向距离，再写纵向距离，所以 (12,5) 是横向 12、向上 5。"
  - question: "点 (0,5) 在哪里？"
    answer: "在 y 轴上，从原点向上 5 个单位"
    note: "横向走 0 个单位、向上走 5 个单位，也就是只在原点上方 5 个单位处。"
  - question: "点 (-2,-1) 在哪个象限？"
    answer: "第三象限"
    note: "x = -2 是负的，y = -1 也是负的，x 和 y 都为负的点在第三象限。"
  - question: "三维直角坐标中的点 (2,4,5) 需要几个数来确定？"
    answer: "3 个数"
    note: "除了左右、上下，还需要前后，所以三维空间中的点用三个数 (2, 4, 5) 表示。"
exercises:
  - kind: concept
    question: "在坐标 (3,2) 中，哪个数表示横向走的距离？"
    options:
      - "3"
      - "2"
      - "3 + 2 = 5"
      - "2 − 3 = −1"
    answer: 0
    hint: "坐标先写横向距离，再写纵向距离。"
    note: "(3,2) 中第一个数 3 是横向距离，第二个数 2 是纵向距离。"
  - kind: calc
    question: "点 (2,-6) 表示怎样走？"
    options:
      - "向右 2 个单位，向下 6 个单位"
      - "向左 2 个单位，向上 6 个单位"
      - "向右 2 个单位，向上 6 个单位"
      - "向左 2 个单位，向下 6 个单位"
    answer: 0
    hint: "y 是负数时，朝相反方向（向下）走。"
    note: "x = 2 向右走 2 个单位；y = -6 表示向下走 6 个单位。"
  - kind: transfer
    question: "点 (3,2) 和点 (-2,-1) 分别在第几象限？"
    options:
      - "第一象限和第三象限"
      - "第二象限和第四象限"
      - "第一象限和第二象限"
      - "第三象限和第四象限"
    answer: 0
    hint: "两个坐标都是正在第一象限，两个坐标都是负在第三象限。"
    note: "(3,2) 两个坐标都是正的，在第一象限；(-2,-1) 两个坐标都是负的，在第三象限。"
checks:
  - label: 点 (12,5) 的坐标之和
    value: "12 + 5"
    expect: "17"
  - label: 点 (-2,-1) 的横坐标绝对值
    value: "abs(-2)"
    expect: "2"
  - label: 点 (-6,4) 相对原点的纵向距离
    value: "abs(4 - 0)"
    expect: "4"
  - label: 三维点 (2,4,5) 到原点距离的平方
    value: "2**2 + 4**2 + 5**2"
    expect: "45"
updated: "2026-12-17"
---

<p class="mc-orig-center">直角坐标可以用来确定我们在地图或图表上的位置。</p>

<h2>直角坐标</h2>

<p>使用直角坐标，我们通过一个点<b>横向走多远</b>和<b>纵向走多高</b>来在图上标出这个<a href="https://www.mathsisfun.com/geometry/point.html" target="_blank" rel="noopener">点</a>：</p>

<table style="border: 0; margin: auto;">
<tr>
<td class="mc-orig-center"><img src="/images/geometry/coordinates-cartesian.svg" alt="坐标网格上位于横向 12、纵向 5 的点，标为 (12,5)" height="232" width="348"></td>
</tr>
<tr>
<td class="mc-orig-larger mc-orig-center">点 <b>(12,5)</b> 是横向 12 个单位，向上 5 个单位。</td>
</tr>
</table>

<div class="mc-orig-gap"></div>
<div class="mc-orig-words">
<p class="mc-orig-float-rt"><img src="/images/geometry/coordinates-rectangular.svg" alt="坐标网格上点 (12,5) 与坐标轴围成一个矩形" height="232" width="348"></p>
<p>它们也叫<b>矩形坐标</b>，因为就像我们在构成一个矩形。</p>
<div style="clear:both"></div>
</div>

<h2>X 轴和 Y 轴</h2>

<table style="border: 0; margin: auto;">
<tr>
<td><img src="/images/geometry/x-axis.svg" alt="标着 X 轴的水平箭头" height="36" width="91"></td>
<td>水平（<b>左—右</b>）方向通常叫做 <b>X</b>。</td>
</tr>
<tr>
<td class="mc-orig-center"><img src="/images/geometry/y-axis.svg" alt="标着 Y 轴的竖直箭头" height="71" width="36"></td>
<td>竖直（<b>上—下</b>）方向通常叫做 <b>Y</b>。</td>
</tr>
</table>

<p>把它们放在一张图上……</p>
<div class="mc-orig-center">
<div class="mc-orig-box-plain"><img src="/images/geometry/x-y-axes.svg" alt="水平的 X 轴与竖直的 Y 轴在零点相交" height="203" width="291">……我们就可以开始了</div>
</div>

<h2>原点</h2>

<p>X 轴和 Y 轴相交的点叫做“原点”<b>(0,0)</b>，所有测量都从这一点开始。</p>
<ul>
<li><span style="color:#0000ff"><b>X 轴</b>水平穿过零点</span></li>
<li><span style="color:#ff0000"><b>Y 轴</b>竖直穿过零点</span></li>
</ul>
<p>有时用字母 “O” 来表示它。</p>

<div class="mc-orig-gap"></div>
<div class="mc-orig-words">
<p><b>轴（Axis）</b>：用来测量距离的参考线。</p>
<p>axis 的复数形式是 <b><i>axes</i></b>，读作 <i>ax-eez</i>。</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<h3>例子：</h3>

<p><img src="/images/geometry/coord-1-quadrant.svg" alt="坐标 (6,4)" height="132" width="181"></p>
<p>点 <b>(6,4)</b> 是</p>
<ul>
<li>横向 6 个单位（沿 <b>x</b> 方向），以及</li>
<li>向上 4 个单位（沿 <b>y</b> 方向）</li>
</ul>
<p>所以 <b>(6,4)</b> 的意思是：</p>
<p class="mc-orig-center mc-orig-larger">先横向走 6，再向上走 4，然后“点上这个点”。</p>
<div style="clear:both"></div>
</div>

<p>你还可以这样记住哪个轴是哪个：</p>
<p class="mc-orig-center mc-orig-large">x 是 A CROSS（横穿），所以 x 是横穿页面的。</p>

<table style="border: 0; margin: auto;">
<tr>
<td><a href="https://www.mathsisfun.com/data/cartesian-coordinates-interactive.html" target="_blank" rel="noopener"><img src="/images/data/interactive-cartesian-coordinates.gif" alt="交互式直角坐标" height="150" width="150"></a></td>
<td>&nbsp;</td>
<td>

<h2>动手玩一玩！</h2>

<p>现在正是玩一玩的好时机</p>
<p class="mc-orig-center"><a href="https://www.mathsisfun.com/data/cartesian-coordinates-interactive.html" target="_blank" rel="noopener">交互式直角坐标</a></p>
<p>亲自看看这一切是怎样工作的。</p></td>
</tr>
</table>

<h2>就像两条数线拼在一起</h2>

<p>这就像我们把两条<a href="https://www.mathsisfun.com/number-line.html" target="_blank" rel="noopener">数线</a>拼在一起，一条左右走，另一条上下走。</p> <img src="/images/data/two-number-lines-cartesian.svg" alt="两条在零点相交的互相垂直的数线，构成直角坐标网格" height="263" width="695">

<h2>方向</h2>

<table class="mc-orig-center">
<tr>
<td><img src="/images/style/right.svg" alt="向右的箭头" height="49" width="50"></td>
<td>
<p>当 <b>x</b> 增大时，点会向<b>右</b>移动得更远。<br>
当 x 减小时，点会向左移动得更远。</p></td>
</tr>
<tr>
<td><img src="/images/style/up.svg" alt="向上的箭头" height="49" width="50"></td>
<td>
<p>当 <b>y</b> 增大时，点会向<b>上</b>移动得更高。<br>
当 y 减小时，点会向下移动得更低。</p></td>
</tr>
</table>

<h2>坐标的写法</h2>

<p>坐标总是按一定的顺序写：</p>
<ul>
<li>先写水平距离，</li>
<li>再写竖直距离</li>
</ul>
<p>这叫做“<b>有序数对</b>”（按特定<b>顺序</b>排列的<b>一对</b>数字）</p>
<p>通常数字之间用逗号隔开，并且整个用括号括起来，像这样：</p>
<p class="mc-orig-huge mc-orig-center">(3,2)</p>

<div class="mc-orig-example">
<p><b>例子：(3,2) 表示向右 3 个单位、向上 2 个单位</b></p>
</div>

<div class="mc-orig-example">
<p><b>例子：(0,5) 表示向右 0 个单位、向上 5 个单位。</b></p>
<p>换句话说，就是只向上 5 个单位。</p>
</div>

<div class="mc-orig-example">
<p><b>例子：(2,&minus;6) 表示向右 2 个单位、向<i>下</i> 6 个单位。</b></p>
</div>
<div class="mc-orig-gap"></div>

<div class="mc-orig-headsup">
<div class="mc-orig-float-rt"><img src="/images/data/walk-elevator.svg" alt=""></div>
<p>x 在 y 前：先<b>横向</b>走，再向<b>上</b>或向<b>下</b>走！</p><p>想象一下，先走进电梯，再上到你所在的楼层。</p></div>

<h2>横坐标与纵坐标</h2>

<p>你可能听过“横坐标（Abscissa）”和“纵坐标（Ordinate）”这两个词……它们就是 <span class="mc-orig-large">x</span> 和 <span class="mc-orig-large">y</span> 的值：</p>
<ul>
<li>横坐标：一对坐标中水平的（“x”）值：点<b>横向</b>走了多远</li>
<li>纵坐标：一对坐标中竖直的（“y”）值：点<b>向上或向下</b>走了多远</li>
</ul>

<h2>“笛卡尔”……？</h2>

<div class="mc-orig-float-rt"><img src="/images/descartes.jpg" alt="勒内·笛卡尔" height="200" width="157"></div>

<div class="mc-orig-words">
<p>它们叫<i>笛卡尔坐标</i>，是因为这个想法是由数学家和哲学家<b>勒内·笛卡尔（Rene Descartes）</b>提出的，他也被称为<b><i>Cartesius</i></b>。</p>
<p>他有一句名言：<i>“我思故我在”</i>。</p>
</div>

<h2>X 和 Y 的负值怎么办？</h2>

<p>就像<a href="https://www.mathsisfun.com/number-line.html" target="_blank" rel="noopener">数线</a>一样，我们也可以有负值。</p>
<p class="mc-orig-center mc-orig-larger">负值：从零开始，<b>朝相反方向</b>走：</p>
<ul>
<li>负的 x 向<b>左</b></li>
<li>负的 y 向<b>下</b></li>
</ul>
<div class="mc-orig-simple-table">

<table class="mc-orig-center" style="border-spacing: 4px;">
<tr>
<td class="mc-orig-center"><img src="/images/geometry/coords-4-quadrants.svg" alt="带有负 x 轴和负 y 轴的坐标平面，标出点 (-6,4) 和 (-6,-4)" height="249" width="339"></td>
<td style="text-align:left;">
<p>所以，对于一个<span style="color: #ff0000;">负数</span>：</p>
<ul>
<li><span class="mc-orig-larger">x 要<span style="color: #ff0000;">往回</span>走</span></li>
<li><span class="mc-orig-larger">y 要<span style="color: #ff0000;">向下</span>走</span></li>
</ul>
<p><br>
例如 <b>(-6,4)</b> 表示：<br>
沿 x 轴往<b>回</b>走 6，然后向上走 4。</p>
<p><br>
而 <b>(-6,-4)</b> 表示：<br>
沿 x 轴往<b>回</b>走 6，然后向<b>下</b>走 4。</p></td>
</tr>
</table>
</div>

<h2>四个象限</h2>

<p>当我们把负值也算进来，x 轴和 y 轴就把平面分成 4 块：</p>
<p class="mc-orig-center"><b>象限 I、II、III</b> 和 <b>IV</b></p>
<p>它们是按<a href="https://www.mathsisfun.com/geometry/clockwise-counterclockwise.html" target="_blank" rel="noopener">逆时针</a>方向编号的：</p>
<div class="mc-orig-center"><img src="/images/geometry/cartesian-quadrants.svg" alt="坐标网格上按逆时针顺序标出象限 I、II、III、IV" height="191" width="257"></div>

<div class="mc-orig-indent50px">
<p>在<b>第一象限</b>中，x 和 y 都是正的，但是……</p>
<ul>
<li>在<b>第二象限</b>中，x 是<span style="color: #ff0000;">负的</span>（y 仍然是正的），</li>
<li>在<b>第三象限</b>中，x 和 y 都是<span style="color: #ff0000;">负的</span>，而且</li>
<li>在<b>第四象限</b>中，x 又是正的，而 y 是<span style="color: #ff0000;">负的</span></li>
</ul>
</div>

<p>就像这样：</p>
<div class="mc-orig-beach">
<table style="border: 0;">
<tr>
<td><img src="/images/data/cartesian-coordinates.gif" alt="直角坐标" height="286" width="284"></td>
<td>
<table style="border: 0; margin: auto;">
<tr style="text-align:center;">
<th scope="col">象限</th>
<th scope="col">X<br>（水平）</th>
<th scope="col">Y<br>（竖直）</th>
<th scope="col">例子</th>
</tr>
<tr style="text-align:center;">
<td class="mc-orig-larger"><b>I</b></td>
<td style="width:120px;">正</td>
<td style="width:120px;">正</td>
<td style="width:100px;">(3,2)</td>
</tr>
<tr style="text-align:center;">
<td class="mc-orig-larger"><b>II</b></td>
<td style="width:120px;"><i>负</i></td>
<td style="width:120px;">正</td>
<td style="width:100px;">&nbsp;</td>
</tr>
<tr style="text-align:center;">
<td class="mc-orig-larger"><b>III</b></td>
<td style="width:120px;"><i>负</i></td>
<td style="width:120px;"><i>负</i></td>
<td style="width:100px;">(-2,-1)</td>
</tr>
<tr style="text-align:center;">
<td class="mc-orig-larger"><b>IV</b></td>
<td style="width:120px;">正</td>
<td style="width:120px;"><i>负</i></td>
<td style="width:100px;">&nbsp;</td>
</tr>
</table></td>
</tr>
</table>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<p>例子：点 “A” (3,2) 是横向 3 个单位、向上 2 个单位。</p>
<p>x 和 y 都是正的，所以这个点在“第一象限”。</p>
</div>

<div class="mc-orig-example">
<p>例子：点 “C” (-2,-1) 是沿负方向横向 2 个单位，向下 1 个单位（即负方向）。</p>
<p>x 和 y 都是负的，所以这个点在“第三象限”。</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-words">注意：<b>象限</b>（Quadrant）这个词来自 <i>quad</i>，意思是<b>四</b>。例如，一胎出生的四个婴儿叫做<i>四胞胎</i>（quadruplets），四条腿的动物叫做<i>四足动物</i>（quadruped），而<i>四边形</i>（quadrilateral）就是有四条边的多边形。</div>

<h2>维度：1、2、3 以及更多……</h2>

<p>想想这个：</p>
<div class="mc-orig-simple-table">

<table>
<tr>
<th scope="col" class="mc-orig-huge mc-orig-center">1</th>
<td>
<p><a href="https://www.mathsisfun.com/number-line.html" target="_blank" rel="noopener">数线</a>只能：</p>
<ul>
<li>左右走</li>
</ul>
<p>所以任何位置只需要<b>一个数</b></p></td>
</tr>
<tr>
<th scope="col" class="mc-orig-huge mc-orig-center">2</th>
<td>
<p>直角坐标可以：</p>
<ul>
<li>左右走，以及</li>
<li>上下走</li>
</ul>
<p>所以任何位置需要<b>两个数</b></p></td>
</tr>
<tr>
<th scope="col" class="mc-orig-huge mc-orig-center">3</th>
<td>
<p>我们怎样在现实世界中确定一个位置（比如你的鼻尖）？我们需要知道：</p>
<ul>
<li>左右，</li>
<li>上下，以及</li>
<li>前后，</li>
</ul>
<p>那就是<b>三个数</b>，也就是 3 维！</p></td>
</tr>
</table>
</div>

<h2>三维</h2>

<p>直角坐标也可以像下面这个例子一样，用来确定三维空间中的点：</p>

<table style="border: 0; margin: auto;">
<tr>
<td class="mc-orig-center"><img src="/images/geometry/cartesian-3d.svg" alt="带有 x、y、z 轴的三维坐标系，标出点 (2, 4, 5)" height="250" width="310"></td>
</tr>
<tr>
<td class="mc-orig-larger mc-orig-center">这里点 <b>(2, 4, 5)</b> 显示在<br>
三维直角坐标中。<br></td>
</tr>
</table>
<p>事实上，这个想法还可以继续推广到四维以及更多维（只是我还没想好怎么把它漂亮地画给你看！）</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=753&amp;site=1&amp;qs=753_754_755_756_1142_1143_1144_3208_3209_3210" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=754&amp;site=1&amp;qs=753_754_755_756_1142_1143_1144_3208_3209_3210" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=755&amp;site=1&amp;qs=753_754_755_756_1142_1143_1144_3208_3209_3210" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=756&amp;site=1&amp;qs=753_754_755_756_1142_1143_1144_3208_3209_3210" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1142&amp;site=1&amp;qs=753_754_755_756_1142_1143_1144_3208_3209_3210" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1143&amp;site=1&amp;qs=753_754_755_756_1142_1143_1144_3208_3209_3210" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1144&amp;site=1&amp;qs=753_754_755_756_1142_1143_1144_3208_3209_3210" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3208&amp;site=1&amp;qs=753_754_755_756_1142_1143_1144_3208_3209_3210" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3209&amp;site=1&amp;qs=753_754_755_756_1142_1143_1144_3208_3209_3210" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3210&amp;site=1&amp;qs=753_754_755_756_1142_1143_1144_3208_3209_3210" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/data/cartesian-coordinates-interactive.html" target="_blank" rel="noopener">交互式直角坐标</a></li>
<li><a href="https://www.mathsisfun.com/data/click-coordinate.html" target="_blank" rel="noopener">击中坐标游戏</a></li>
<li><a href="https://www.mathsisfun.com/polar-cartesian-coordinates.html" target="_blank" rel="noopener">极坐标与直角坐标</a></li>
<li><a href="https://www.mathsisfun.com/number-line.html" target="_blank" rel="noopener">数线</a></li>
<li><a href="https://www.mathsisfun.com/diplodocus.html" target="_blank" rel="noopener">画梁龙活动</a></li>
<li><a href="https://www.mathsisfun.com/coordinate_alien.html" target="_blank" rel="noopener">制作外星人面具活动</a></li>
<li><a href="https://www.mathsisfun.com/data/graphs-index.html" target="_blank" rel="noopener">图表索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
