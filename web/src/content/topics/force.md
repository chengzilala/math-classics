---
id: force
title: 力
faithful: true
seo_title: "力：平衡力与不平衡力、F = ma、惯性、牛顿与三大运动定律"
section: physics
chapter: mechanics
category: 物理
level: 初中
summary: "力是推或拉；不平衡的力让物体加速；F = ma 把力、质量与加速度连在一起；质量抗拒加速的性质叫惯性；力的单位是牛顿。"
interaction: stats-chart
interaction_note: "在「运动」页里拖动距离—时间图与速度台阶，观察加速度如何变化。"
examples:
  - question: "悬索桥塔顶端的力为什么是平衡的？"
    answer: "缆索向下拉与塔向上的推力互相抵消"
    note: "左右两边向下的拉力相等，与塔向上的推力平衡；首尾相接后闭合，净效果为零。"
  - question: "一辆 2000 kg 的汽车在 5 秒内从 0 加速到 15 m/s，力是多少？"
    answer: "6 kN"
    note: "加速度 = 15 m/s ÷ 5 s = 3 m/s²；F = ma = 2000 kg × 3 m/s² = 6000 N = 6 kN。"
  - question: "2000 kg 的汽车在 5 秒内从 0 到 15 m/s，加速度是多少？"
    answer: "3 m/s²"
    note: "15 m/s ÷ 5 s = 3 m/s²。"
exercises:
  - kind: concept
    question: "物体受到的力是平衡的时，会怎样？"
    options:
      - "没有加速度"
      - "一定向下加速"
      - "速度一定一直增加"
      - "质量会变小"
    answer: 0
    hint: "原页图注写着：No acceleration。"
    note: "平衡的力互相抵消，物体的运动状态不改变。"
  - kind: calc
    question: "一辆 2000 kg 的汽车以 3 m/s² 加速，合力是多少？"
    options:
      - "6000 N"
      - "2000 N"
      - "6000 kg"
      - "3 N"
    answer: 0
    hint: "F = ma。"
    note: "F = 2000 kg × 3 m/s² = 6000 N = 6 kN。"
  - kind: transfer
    question: "为什么石球比足球更难踢得动？"
    options:
      - "质量越大，加速度越小（惯性越大）"
      - "质量越大，加速度越大"
      - "石球受到的力更小"
      - "石球没有惯性"
    answer: 0
    hint: "原页：The more mass, the less acceleration。"
    note: "质量抗拒加速的性质叫惯性，质量越大的物体越难加速。"
checks:
  - label: "2000 kg 汽车 5 秒内从 0 到 15 m/s 的加速度：15 / 5"
    value: "15/5"
    expect: 3
  - label: "2000 kg 汽车以 3 m/s² 加速的力：2000 × 3"
    value: "2000*3"
    expect: 6000
  - label: "6000 N 换算成千牛顿：6000 / 1000"
    value: "6000/1000"
    expect: 6
updated: "2026-12-17"
---

<p class="mc-orig-float-lt"><img src="/images/physics/jet.jpg" alt="喷气飞机" height="168" width="360"></p>
<div class="mc-orig-gap"></div>
<p>力是推或拉。</p>
<div class="mc-orig-gap"></div>
<p>不平衡的力会使物体<a href="https://www.mathsisfun.com/measure/metric-acceleration.html" target="_blank" rel="noopener">加速</a>。</p>
<div style="clear:both"></div>

<h2>平衡</h2>

<p>物体受到的力通常是<b>平衡</b>的：一个方向上的力等于相反方向上的力：</p>
<p class="mc-orig-center"><img src="/images/physics/forces-balanced.svg" alt="平衡的力" height="126" width="201"><br>
<b>平衡</b>力的例子<br>
<i>没有加速度。</i></p>
<div style="clear:both"></div>

<div class="mc-orig-example">
<h3>例：在这座桥塔的顶端，力是平衡的。</h3>

<p class="mc-orig-center"><img src="/images/physics/suspension-bridge.jpg" alt="悬索桥" height="142" width="240"></p>
<p>缆索向<b>下</b>等量地向左、向右拉，而塔<b>向上</b>的推力与之平衡。（塔会推吗？会的！想象一下站在那里的是你而不是塔。）</p>
<p>我们可以这样把力<a href="https://www.mathsisfun.com/algebra/mathematical-models.html" target="_blank" rel="noopener">建模</a>：</p>
<p class="mc-orig-center"><img src="/images/physics/suspension-bridge-forces1.svg" alt="悬索桥的受力" height="203" width="215"></p>
<p>把它们<b>首尾相接</b>，就能看到它们<b>自我闭合</b>，意思是净效果为零：</p>
<p class="mc-orig-center"><img src="/images/physics/suspension-bridge-forces2.svg" alt="悬索桥的受力" height="172" width="68"><br>
这些力是平衡的。</p>
</div>

<h2>不平衡</h2>

<p>但当力<b>不平衡</b>时，物体就会<a href="https://www.mathsisfun.com/measure/metric-acceleration.html" target="_blank" rel="noopener">加速</a>。</p>
<p class="mc-orig-center"><img src="/images/physics/forces-unbalanced.svg" alt="不平衡的力" height="126" width="166"><br>
<b>不平衡</b>力的例子。<i><br>
有加速度。</i></p>
<p class="mc-orig-float-lt"><img src="/images/physics/ball-kick.jpg" alt="踢球" height="201" width="360"></p>
<div class="mc-orig-gap"></div>
<p>踢球是一个不平衡的力，它让球很快地加速。</p>
<p>一旦球和你的脚失去接触，那个力（以及它带来的加速度）就停止了。</p>
<div class="mc-orig-gap"></div>
<div style="clear:both"></div>
<p>球本来会以固定的速度沿直线继续前进，只不过还有<b>其他力</b>作用在球上：</p>
<ul>
<li>重力现在是一个不平衡的力，让球向下加速</li>
<li>空气阻力也是一个不平衡的力，它逐渐减小球的速度</li>
</ul>
<p class="mc-orig-center"><img src="/images/physics/ball-forces.svg" alt="球的受力：踢力、重力、空气阻力" height="143" width="480"></p>
<div style="clear:both"></div>
<div class="mc-orig-words">
<p><b>加速度</b>：速度的<i>增加或减少</i></p>
<p>速度的减少也可以叫做<i>减速度</i>。</p>
</div>
<p>力和加速度是有联系的。</p>
<p class="mc-orig-so">力越大，加速度越大。</p>
<p>但质量更大的物体更难被加速</p>
<p class="mc-orig-so">质量越大，加速度越小。</p>
<p>想象一下试着踢一个石球：</p>
<p class="mc-orig-center"><img src="/images/physics/ball-kick-mass.jpg" alt="踢石球" height="186" width="320"></p>
<p>著名的公式是：</p>
<div class="mc-orig-def">
<p class="mc-orig-center mc-orig-larger"><b>F</b> <em>=</em> m<b>a</b></p>
<div class="mc-orig-center"><span class="mc-orig-large"><b>F</b> 是力，m 是质量，<b>a</b> 是加速度</span><br>
<i>见<a href="https://www.mathsisfun.com/physics/newtons-laws-motion.html" target="_blank" rel="noopener">牛顿第二运动定律</a></i><br>

</div>

</div>

<p>把两边都除以 <b>m</b> 会更清楚：</p>
<p class="mc-orig-center"><img src="/images/physics/fm-a.svg" alt="f/m = a" height="127" width="304"></p>
<div class="mc-orig-words">
<div class="mc-orig-gap"></div>
<p>质量抗拒加速的这个想法叫做<b class="mc-orig-larger">惯性</b>。</p>
</div>

<p>惯性意味着物体想要<b>继续</b>做它正在做的事。</p>
<p>如果它（相对于我们）是静止的，它就继续静止。如果它正以 20 m/s 向东运动，它就继续以 20 m/s 向东运动，依此类推。</p>
<p class="mc-orig-center"><img src="/images/physics/hdr-container-ship.jpg" alt="集装箱船" height="100" width="723"></p>
<p>这艘油轮有<b>很大的惯性</b>。它：</p>
<ul>
<li>很难加速</li>
<li>行驶中很难减速（可能要好几千米才能停下来）</li>
<li>很难改变方向</li>
</ul>
<p class="mc-orig-center"><span class="mc-orig-float-rt"><img src="/images/physics/walrus.jpg" alt="海象" height="123" width="250"></span></p>
<p class="mc-orig-center">看来质量并不喜欢被推来推去！</p>
<div style="clear:both"></div>

<h2>牛顿</h2>

<p>为了纪念艾萨克·牛顿爵士，力的单位是<b>牛顿</b>（缩写为 N）。</p>
<p>一牛顿是让 <b>1 kg</b> 的质量<b>每秒</b>改变 <b>1 m/s</b> 速度所需的力。</p>
<div class="mc-orig-two"> <span class="mc-orig-lt">换句话说：</span><span class="mc-orig-rt"><i>1 kg 每秒改变 1 m/s 的速度</i></span><span class="mc-orig-lt">或者：</span><span class="mc-orig-rt"><i>1 kg 每秒改变 1 m/s</i></span><span class="mc-orig-lt">或者：</span><span class="mc-orig-rt"><i>1 kg&nbsp; m/s&nbsp; /s</i></span></div>

<p>两个「/s」（每秒）合起来就变成「/s<sup>2</sup>」（每二次方秒），所以：</p>
<p class="mc-orig-so">1 <b>牛顿</b>就是 1 <b>kg m/s<sup>2</sup></b>（千克·米每二次方秒）</p>

<div class="mc-orig-example">
<h3>例：一辆 2000 kg 的汽车在 5 秒内从 0 加速到 15 m/s。力是多少？</h3>

<p>加速度是 5 秒内变化 15 m/s，也就是 <span class="mc-orig-intbl"> <em>15 m/s</em> <strong>5 s </strong> </span> <em>=</em> <span class="mc-orig-intbl"> <em>3 m/s</em> <strong>s </strong> </span> <em>=</em> 3 m/s<sup>2</sup></p>
<p>现在我们来算力：</p>
<div class="mc-orig-two"> <span class="mc-orig-lt"><b>F</b> <em>=</em></span><span class="mc-orig-rt"> m<b>a</b></span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> 2000 kg &times; <b>3 m/s<sup>2</sup></b></span><span class="mc-orig-lt"> <em>=</em></span><span class="mc-orig-rt"> <b>6000 kg m/s<sup>2</sup></b></span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> <b>6000 N</b></span><span class="mc-orig-lt"> <em>=</em></span><span class="mc-orig-rt"> <b>6 kN</b></span></div>
<p>力是 <b>6 kN</b>（6 千牛顿）。</p>
</div>

<h2>力是相互作用</h2>

<p class="mc-orig-float-lt"><img src="/images/physics/stone-force.jpg" alt="手指按石头" height="255" width="150"></p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-history">艾萨克·牛顿爵士（译自拉丁文）：<i>对每一个作用，总有一个大小相等、方向相反的反作用；或者说，两个物体彼此之间的相互作用总是大小相等、方向相反。</i></div>
<p>换句话说：</p>
<p class="mc-orig-center mc-orig-larger">每一个作用都有一个大小相等、方向相反的反作用</p>
<p>他还举了这个例子：</p>
<p class="mc-orig-center">「如果你用手指按一块石头，石头也会按你的手指。」</p>
<div style="clear:both"></div>

<h2>向量</h2>

<p>力既有大小<b>也有</b>方向。所以它是一个<a href="https://www.mathsisfun.com/algebra/vectors.html" target="_blank" rel="noopener">向量</a>：</p>
<p class="mc-orig-center"><img src="/images/algebra/vector-mag-dir.svg" alt="向量的大小与方向" height="137" width="267"></p>
<p>加速度也有大小和方向。所以它也是一个向量。</p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-float-lt"><a href="https://www.mathsisfun.com/physics/force-calculations.html" target="_blank" rel="noopener"><img src="/images/physics/force-ex2c.svg" alt="力的横梁与斜撑" height="82" width="149"></a></p>

<h3>计算</h3>

<p>请阅读专门讲<a href="https://www.mathsisfun.com/physics/force-calculations.html" target="_blank" rel="noopener">力的计算</a>的那一页</p>
<div style="clear:both"></div>

<h2>相对</h2>

<p>注：当我们说某个东西「静止」或「以 4 m/s 运动」时，我们省略了「相对于我」或「相对于地面」等等。</p>
<p class="mc-orig-float-lt"><img src="/images/measure/earth-rotate.gif" alt="地球自转" height="128" width="128"></p>
<p>想想这个：你真的站着不动吗？你在地球上，地球每天自转 40,075 千米（约 1675 km/h 或 465 m/s），还以约 100,000 km/h 的速度绕着太阳转，而太阳本身也在银河系中运动。</p>
<p><b>这一切都是相对的！</b></p>
<div style="clear:both"></div>

<h2>总结</h2>

<ul class="mc-orig-large">
<li>力是推或拉</li>
<li>物体受到的力可以是平衡的，也可以是不平衡的</li>
<li>不平衡的力使物体加速
<ul>
<li>力越大，加速度越大</li>
<li>质量越大，加速度越小（惯性）</li>
</ul>
</li>
<li>每一个作用都有一个大小相等、方向相反的反作用</li>
</ul>
<div class="mc-orig-gap"></div>
<div class="mc-orig-def">

<h3>牛顿三大定律</h3>

<p>早在 1687 年，艾萨克·牛顿爵士就写下了<a href="https://www.mathsisfun.com/physics/newtons-laws-motion.html" target="_blank" rel="noopener">关于运动的三大定律</a>，总结起来是：</p>
<ul>
<li>第一定律：惯性（要改变物体的速度需要力）</li>
<li>第二定律：<b>F</b> <em>=</em> m<b>a</b></li>
<li>第三定律：每一个作用都有一个大小相等、方向相反的反作用</li>
</ul>
</div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=11923&amp;site=1&amp;qs=11923_11924_11925_11926_11927_11928_11929_11930_11931_11932" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=11924&amp;site=1&amp;qs=11923_11924_11925_11926_11927_11928_11929_11930_11931_11932" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=11925&amp;site=1&amp;qs=11923_11924_11925_11926_11927_11928_11929_11930_11931_11932" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=11926&amp;site=1&amp;qs=11923_11924_11925_11926_11927_11928_11929_11930_11931_11932" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=11927&amp;site=1&amp;qs=11923_11924_11925_11926_11927_11928_11929_11930_11931_11932" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=11928&amp;site=1&amp;qs=11923_11924_11925_11926_11927_11928_11929_11930_11931_11932" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=11929&amp;site=1&amp;qs=11923_11924_11925_11926_11927_11928_11929_11930_11931_11932" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=11930&amp;site=1&amp;qs=11923_11924_11925_11926_11927_11928_11929_11930_11931_11932" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=11931&amp;site=1&amp;qs=11923_11924_11925_11926_11927_11928_11929_11930_11931_11932" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=11932&amp;site=1&amp;qs=11923_11924_11925_11926_11927_11928_11929_11930_11931_11932" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/measure/metric-acceleration.html" target="_blank" rel="noopener">加速度</a></li>
<li><a href="https://www.mathsisfun.com/physics/force-calculations.html" target="_blank" rel="noopener">力的计算</a></li>
<li><a href="https://www.mathsisfun.com/physics/newtons-laws-motion.html" target="_blank" rel="noopener">牛顿运动定律</a></li>
<li><a href="/topics/physics/">物理索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/physics/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：「加速度」「力的计算」「牛顿运动定律」本站尚未收录，先打开数学乐原文。</p>
</div>
