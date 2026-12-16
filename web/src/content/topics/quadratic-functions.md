---
id: quadratic-functions
title: 二次函数
faithful: true
seo_title: "二次函数图象：标准式、顶点式与抛物线画法图文讲解"
section: algebra
chapter: functions
category: 代数
level: 初中
summary: "二次方程的图象是一条抛物线；写成 f(x) = a(x−h)² + k，就能一眼看出顶点和对称轴。"
interaction: linear-function
interaction_note: "本页照原页没有交互；可拖动下方的直线图对照函数图象的变化。"
examples:
  - question: "最简单的二次函数 f(x) = x²，当 x = 3 时 f(3) 是多少？"
    answer: "9"
    note: "f(3) = 3² = 9。"
  - question: "f(x) = 2x² − 12x + 16 的顶点纵坐标 k 是多少？"
    answer: "−2"
    note: "h = −(−12)/(2×2) = 3，k = f(3) = 2×9 − 36 + 16 = −2。"
  - question: "f(x) = 0.5(x−1)² + 1，当 x = 0 时 f(0) 是多少？"
    answer: "1.5"
    note: "f(0) = 0.5×(−1)² + 1 = 0.5 + 1 = 1.5。"
  - question: "f(x) = 2x² − 12x + 16，当 x = 2 时 f(2) 是多少？"
    answer: "0"
    note: "f(2) = 2×4 − 24 + 16 = 0。"
exercises:
  - kind: concept
    question: "f(x) = a(x−h)² + k 里的 h 表示什么？"
    options:
      - "曲线从 x=0 向左或向右平移了多远"
      - "曲线从 y=0 向上或向下平移了多远"
      - "抛物线开口的宽窄"
      - "抛物线的顶点纵坐标"
    answer: 0
    hint: "回想「所以……」那两条。"
    note: "h 是水平平移量，顶点横坐标就是 h。"
  - kind: calc
    question: "f(x) = 2x² − 12x + 16 中，h = −b/2a 等于多少？"
    options:
      - "3"
      - "−3"
      - "6"
      - "2"
    answer: 0
    hint: "a = 2，b = −12。"
    note: "h = −(−12)/(2×2) = 12/4 = 3。"
  - kind: transfer
    question: "a 为负数时，f(x) = ax² 的抛物线是什么样子？"
    options:
      - "上下翻转，开口向下"
      - "开口向上，被向内挤扁"
      - "变成一条水平直线"
      - "仍然开口向上，只是更宽"
    answer: 0
    hint: "看原页「a 的值会做什么」那三点。"
    note: "a 为负会把曲线上下翻转，开口向下。"
checks:
  - label: f(3) = x²
    value: "3**2"
    expect: "9"
  - label: 顶点横坐标 h = 12/(2*2)
    value: "12/(2*2)"
    expect: "3"
  - label: 顶点纵坐标 k = 2*3**2 - 12*3 + 16
    value: "2*3**2-12*3+16"
    expect: "-2"
  - label: f(2) = 2x² − 12x + 16
    value: "2*2**2-12*2+16"
    expect: "0"
  - label: f(0) = 0.5(0−1)² + 1
    value: "0.5*(-1)**2+1"
    expect: "1.5"
  - label: 对称验证 f(4) = 2x² − 12x + 16
    value: "2*4**2-12*4+16"
    expect: "0"
updated: "2026-12-16"
---

<p>一个<a href="https://www.mathsisfun.com/algebra/quadratic-equation.html" target="_blank" rel="noopener">二次方程</a>的标准形式：</p>
<p class="mc-orig-center"><img src="/images/algebra/quadratic-equation.svg" alt="二次方程的标准形式：ax² + bx + c = 0" height="33" width="301"></p>
<p class="mc-orig-center">（<b>a</b>、<b>b</b>、<b>c</b> 可以取任意值，只是 <b>a</b> 不能为 0。）</p>
<p>这里举个例子：</p>
<p class="mc-orig-center"><img src="/images/algebra/quadratic-equation-reason.svg" alt="二次方程 2x² + 5x − 3，标出系数 a、b、c" height="63" width="285"></p>

<h2>画图象</h2>

<p>你可以用<a href="https://www.mathsisfun.com/data/function-grapher.html" target="_blank" rel="noopener">函数图象绘制器</a>把<b>二次方程</b>画成图象，但要想<b>真正明白</b>其中的道理，还是自己动手画一画。往下读吧！</p>

<h2>最简单的二次函数</h2>

<p>最简单的二次方程是：</p>
<p class="mc-orig-largest mc-orig-center">f(x) = x<sup>2</sup></p>
<p>它的图象也很简单：</p>
<p class="mc-orig-center"><img src="/images/sets/function-square.svg" alt="函数 f(x) = x² 的 U 形抛物线图象" height="241" width="241"></p>
<p class="mc-orig-center"><span class="mc-orig-larger">这就是曲线 f(x) = x<sup>2</sup></span><br>
它是一条<a href="https://www.mathsisfun.com/geometry/parabola.html" target="_blank" rel="noopener">抛物线</a></p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/algebra/satellite-dish.jpg" alt="抛物面卫星天线把入射信号聚焦到中心点" height="173" width="250"></p>

<h3>例：卫星天线的形状</h3>

<p>很多卫星天线都做成抛物线的形状，这样有助于把信号聚焦到接收器上。</p>
<p>不过我们需要用到 f(x) = ax<sup>2</sup>。</p>
</div>

<p>来看看引入 <span class="mc-orig-large">"a"</span> 值之后会发生什么：</p>
<p class="mc-orig-center"><span class="mc-orig-largest">f(x) = ax<sup>2</sup></span></p>
<p class="mc-orig-center"><img src="/images/algebra/graph-ax2.svg" alt="几个抛物线的对比：a 的值怎样改变开口的宽窄和方向" height="256" width="262"></p>
<ul>
<li><b>a</b> 越大，曲线被向内挤扁</li>
<li><b>a</b> 越小，曲线向外张开</li>
<li><b>a</b> 为负值，曲线上下翻转</li>
</ul>
<div class="mc-orig-gap"></div>

<p class="mc-orig-float-lt"><a href="https://www.mathsisfun.com/algebra/quadratic-equation-graph.html" target="_blank" rel="noopener"><img src="/images/algebra/quadratic-graph.svg" alt="二次函数的图象" height="140" width="175"></a></p>

<h3>动手玩一玩</h3>

<p>现在正是玩一玩<a href="https://www.mathsisfun.com/algebra/quadratic-equation-graph.html" target="_blank" rel="noopener">二次方程探索器</a>的好时机，看看 <b>a</b>、<b>b</b>、<b>c</b> 取不同值时会发生什么。</p>

<div style="clear:both"></div>

<h2>「一般」二次函数</h2>

<p>画图象之前，我们先把方程<b>变形</b>，从这种形式：</p>
<p class="mc-orig-center"><span class="mc-orig-largest">f(x) = ax<sup>2</sup> + bx + c</span></p>
<p>变成这种形式：</p>
<p class="mc-orig-center"><span class="mc-orig-largest">f(x) = a(x-h)<sup>2</sup> + k</span></p>
<p>其中：</p>
<ul>
<li>h = −b/2a</li>
<li>k = <i><b>f(</b></i> h <i><b>)</b></i></li>
</ul>
<p>换句话说，先算出 <b>h</b>（= −b/2a），再把 <b>x=h</b> 代入整个方程求出 <b>k</b>。</p>

<h2>为什么能这样？</h2>

<p class="mc-orig-float-rt"><img src="/images/algebra/quadratic-vertex.svg" alt="抛物线，标出顶点和竖直的对称轴" height="221" width="207"></p>
<p>这种新形式妙就妙在：<span class="mc-orig-large">h</span> 和 <span class="mc-orig-large">k</span> 直接告诉我们曲线最低（或最高）的那个点，叫做<b>顶点</b>：</p>
<p>而且曲线关于经过 <b>x=h</b> 的<b>轴</b>是<a href="https://www.mathsisfun.com/geometry/symmetry-reflection.html" target="_blank" rel="noopener">对称</a>的（左右镜像），所以画起来很容易。</p>
<div class="mc-orig-gap"></div>

<h3>所以……</h3>

<ul>
<li><b>h</b> 告诉我们曲线从 x=0 向左（或向右）平移了多远</li>
<li><b>k</b> 告诉我们曲线从 y=0 向上（或向下）平移了多远</li>
</ul>
<div class="mc-orig-tip">在 <b>a(x−h)<sup>2</sup> + k</b> 这种形式里，水平平移量是 <b>+h</b>
<ul>
<li>对 <b>(x−3)<sup>2</sup></b>，<b>h</b> 是 +3（向右平移）</li>
<li>对 <b>(x+3)<sup>2</sup></b>，<b>h</b> 是 −3（向左平移）</li>
</ul>
</div>

<p>来看一个具体怎么做的例子：</p>

<div class="mc-orig-example">
<h3>例：画出 f(x) = 2x<sup>2</sup> − 12x + 16 的图象</h3>

<p>首先，记下：</p>
<ul>
<li><b>a = 2,</b></li>
<li><b>b = −12,</b> 还有</li>
<li><b>c = 16</b></li>
</ul>
<p>现在，我们知道了什么？</p>
<ul>
<li>a 为正，所以图象开口「向上」（「U」形）</li>
<li>a 等于 2，所以与 <b>x<sup>2</sup></b> 的图象相比稍稍「挤扁」了一些</li>
</ul>
<p>接下来算 h：</p>
<div class="mc-orig-so">h = −b/2a = −(−12)/(2x2) = <b>3</b></div>
<p>然后算 k（用 h=3）：</p>
<div class="mc-orig-so">k = <i><b>f(3)</b></i> = 2(3)<sup>2</sup> − 12·3 + 16 = 18−36+16 = <b>−2</b></div>
<p>现在就可以（真正理解了再）画出图象：</p>
<p class="mc-orig-center"><img src="/images/algebra/graph-2x2m12xp16.gif" alt="2x² − 12x + 16 的抛物线分步画法" height="163" width="515"></p>
<p class="mc-orig-center">我们还知道：<b>顶点</b>是 (3,−2)，<b>轴</b>是 x=3</p>
</div>

<h2>从图象到方程</h2>

<p>如果手上有一张图，想找出它的方程，该怎么办？</p>

<div class="mc-orig-example">
<h3>例：你刚画好一组有趣的数据，它看起来像二次函数：</h3>

<p class="mc-orig-center"><img src="/images/algebra/graph-quadratic-data.svg" alt="坐标平面上的点 (0, 1.5) 和 (1, 1)，提示一条二次曲线" height="162" width="227"></p>
<p>只知道这两个点，我们就能写出一个方程。</p>
<p>首先，我们知道（顶点处的）<b>h</b> 和 <b>k</b>：</p>
<p class="mc-orig-center mc-orig-larger">(h, k) = (1, 1)</p>
<p>把它代入这种形式的方程：</p>
<p class="mc-orig-center mc-orig-large">f(x) = a(x-h)<sup>2</sup> + k</p>
<p class="mc-orig-center mc-orig-large">f(x) = a(x−1)<sup>2</sup> + 1</p>
<p>然后算出「a」：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">我们知道点 <b>(0, 1.5)</b>，所以：</div><div class="mc-orig-rt">f(0) = 1.5</div>
<div class="mc-orig-lt">而 <b>a(x−1)<sup>2</sup> + 1</b> 在 x=0 时是：</div><div class="mc-orig-rt">f(0) = a(0−1)<sup>2</sup> + 1</div>
<div class="mc-orig-lt">它们都等于 <b>f(0)</b>，所以让它们相等：</div><div class="mc-orig-rt">a(0−1)<sup>2</sup> + 1 = 1.5</div>
<div class="mc-orig-lt">化简：</div><div class="mc-orig-rt">a + 1 = 1.5</div>
<div class="mc-orig-lt">&nbsp;</div><div class="mc-orig-rt">a = 0.5</div>
</div>
<p>于是得到二次函数：</p>
<p class="mc-orig-center mc-orig-larger">f(x) = 0.5(x−1)<sup>2</sup> + 1</p>
<div class="mc-orig-gap"></div>
<p>注意：这未必是这组数据<b>正确</b>的方程，但它是一个不错的模型，也是我们能找到的最好的一个。</p>
</div>

<p>几点提示：</p>
<ul>
<li>画出对称轴（沿中间竖直向下），确认图象是对称的</li>
<li>用 <em>a</em> 的正负再核对一次抛物线的方向（向上还是向下）</li>
<li>多画几个点，确保曲线画得对</li>
</ul>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=567&amp;site=1&amp;qs=567_7335_7336_7337_7338_1207_2443_2444_2445_2447" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7335&amp;site=1&amp;qs=567_7335_7336_7337_7338_1207_2443_2444_2445_2447" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7336&amp;site=1&amp;qs=567_7335_7336_7337_7338_1207_2443_2444_2445_2447" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7337&amp;site=1&amp;qs=567_7335_7336_7337_7338_1207_2443_2444_2445_2447" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7338&amp;site=1&amp;qs=567_7335_7336_7337_7338_1207_2443_2444_2445_2447" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1207&amp;site=1&amp;qs=567_7335_7336_7337_7338_1207_2443_2444_2445_2447" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2443&amp;site=1&amp;qs=567_7335_7336_7337_7338_1207_2443_2444_2445_2447" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2444&amp;site=1&amp;qs=567_7335_7336_7337_7338_1207_2443_2444_2445_2447" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2445&amp;site=1&amp;qs=567_7335_7336_7337_7338_1207_2443_2444_2445_2447" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2447&amp;site=1&amp;qs=567_7335_7336_7337_7338_1207_2443_2444_2445_2447" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/quadratic-equation.html" target="_blank" rel="noopener">二次方程</a></li>
<li><a href="https://www.mathsisfun.com/algebra/factoring-quadratics.html" target="_blank" rel="noopener">二次式因式分解</a></li>
<li><a href="https://www.mathsisfun.com/algebra/completing-square.html" target="_blank" rel="noopener">配方法</a></li>
<li><a href="https://www.mathsisfun.com/algebra/quadratic-equation-real-world.html" target="_blank" rel="noopener">二次方程的实际应用</a></li>
<li><a href="https://www.mathsisfun.com/algebra/quadratic-equation-derivation.html" target="_blank" rel="noopener">二次公式的推导</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 6 项先打开数学乐原文；其中「二次方程」本站已有对应主题页（二次方程），可从课程目录进入。</p>
</div>
