---
id: waves
title: 波入门
faithful: true
seo_title: "波入门：纵波与横波、波长、振幅、频率与波速公式"
section: physics
chapter: waves-electricity
category: 物理
level: 初中
summary: "波是在空间或物质中传递的扰动，传递能量而不传递物质；分为纵波与横波；波长、频率与波速满足 波速 = 波长 × 频率。"
interaction: stats-chart
interaction_note: "本页正文里可直接玩纵波/横波动画、波长—频率—振幅滑块和叠加波形图。"
examples:
  - question: "50 赫兹是什么意思？"
    answer: "每秒 50 次"
    note: "频率按每秒计算时叫「赫兹」（Hz），50 赫兹 = 每秒 50 次。"
  - question: "每个波长 2 米、每秒有 3 个波经过你身边，波在一秒内覆盖多少距离？"
    answer: "6 米每秒"
    note: "2 米 × 3 个波 = 6 米每秒。"
  - question: "波长 20 m、频率 3 Hz 时，波速是多少？"
    answer: "60 m/s"
    note: "波速 = 波长 × 频率 = 20 m × 3 Hz = 20 m × 3/s = 60 m/s。"
exercises:
  - kind: concept
    question: "横波中，扰动的方向与波传播的方向是什么关系？"
    options:
      - "成直角"
      - "相同"
      - "相反"
      - "没有关系"
    answer: 0
    hint: "想一想水波：波沿着水面走，水本身上下动。"
    note: "横波的扰动方向与波的方向成直角（right angles）。"
  - kind: calc
    question: "波长 20 m、频率 3 Hz 的波，波速是多少？"
    options:
      - "60 m/s"
      - "23 m/s"
      - "6.7 m/s"
      - "17 m/s"
    answer: 0
    hint: "波速 = 波长 × 频率。"
    note: "20 m × 3 Hz = 60 m/s。"
  - kind: transfer
    question: "波长 2 m、频率 4 Hz 的波，波速是多少？"
    options:
      - "8 m/s"
      - "6 m/s"
      - "2 m/s"
      - "0.5 m/s"
    answer: 0
    hint: "波速 = 波长 × 频率。"
    note: "2 m × 4 Hz = 8 m/s。"
checks:
  - label: "波长 20 m、频率 3 Hz 的波速：20 × 3"
    value: "20*3"
    expect: 60
  - label: "波长 2 m、频率 3 Hz 的波速：2 × 3"
    value: "2*3"
    expect: 6
  - label: "波长 2 m、频率 4 Hz 的波速：2 × 4"
    value: "2*4"
    expect: 8
updated: "2026-12-17"
---

<p class="mc-orig-center"><img src="/images/physics/water-ripple.jpg" alt="从中心点向外扩散的同心水波纹" height="218" width="480"></p>
<p class="mc-orig-center mc-orig-large">波是在空间或物质中传播的一种扰动。</p>

<div class="mc-orig-example">
<h3>例子包括水波、声音和光</h3>

</div>

<p>这种「扰动」或「变化」可以是压力、电场强度或许多其他东西的变化，但总伴随着<b>能量的传递</b>。</p>
<p>而且波会围绕某个中心值来回变化，这是由「恢复力」造成的，比如<a href="https://www.mathsisfun.com/physics/spring.html" target="_blank" rel="noopener">弹簧</a>、磁力、周围的压力等等。</p>

<h2>纵波与横波</h2>

<p>首先，来玩一玩这个动画：</p>

<div class="mc-mif-widget" data-mif-widget="waves-anim"></div>
<p>注意<b>波在移动</b>，但粒子只是前后来回（纵波）或上下（横波）弹动，一般并不会跑到别的地方去。</p>
<div class="mc-orig-def">
<h3>纵波：扰动方向与波的方向<b>相同</b>。</h3>

<div class="mc-orig-example">
<h3>例：弹簧</h3>

<p>波从左向右移动，扰动也左右移动。</p>
<p class="mc-orig-center"><img src="/images/physics/wave-spring.svg" alt="一条弹簧压缩与拉伸的线圈，表示纵波" height="46" width="375"><br>
这个弹簧里的是纵波</p>
</div>

<div class="mc-orig-example">
<h3>例：声音</h3>

<p class="mc-orig-center"><img src="/images/physics/bark.jpg" alt="一只狗在叫，周围有一圈圈弧线表示向外传出的声波" height="184" width="151"><br>
声波是纵波。</p>
<p>空气在压缩与「稀疏」之间交替：</p>
<p class="mc-orig-center"><img src="/images/physics/compression-rarefaction.svg" alt="声波示意图：高密度的压缩区与低密度的稀疏区" height="108" width="272"></p>
<p>空气分子只是稍微来回弹动，并不会跑到哪里去。</p>
</div>

</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-def">
<h3>横波：扰动方向与波的传播方向<b>成直角</b>。</h3>

<div class="mc-orig-example">
<h3>例：水波<b>沿着</b>水面传播，但水本身是<b>上下</b>运动。</h3>

<p class="mc-orig-center"><img src="/images/physics/waves-lake.jpg" alt="湖面上轻轻起伏的水波" height="120" width="436"></p>
<p>水波<b>主要</b>是横波：波经过时，水粒子做小<b>圆或椭圆</b>运动。</p>
<p><i>你知道吗？湖面和海面的波浪大多是由水面上的<b>风</b>引起的。</i></p>
</div>

</div>

<div class="mc-orig-sep"></div>

<div class="mc-orig-headsup">
<p>虽然我们分别研究纯横波和纯纵波，但现实中的波可能是两者的混合。</p>
<p>例如，海浪中的水粒子沿圆形轨迹运动，把上下（横波）与来回（纵波）的运动结合在了一起。</p>

</div>

<h2>传递能量，不传递物质</h2>

<p>波<b>传递能量</b>，而不是物质。物质会上下（横波）或来回（纵波）运动，但在波经过之后最终会回到<b>差不多同一个地方</b>。</p>

<h2>形状</h2>

<p class="mc-orig-center"><img src="/images/physics/wave-simple.svg" alt="一条简单平滑的正弦波" height="107" width="195"><br>
我们常常把波画成简单的「正弦波」</p>
<p class="mc-orig-center"><img src="/images/physics/wave-complex.svg" alt="由不同频率合成的锯齿状复杂波形" height="138" width="221"><br>
但它们可以有趣得多！</p>
<p>事实上，波可以<b>互相叠加</b>，这种效应叫做<b>叠加原理</b>：</p>
<p class="mc-orig-center"><img src="/images/physics/wave-superposition.svg" alt="两个独立的正弦波合成为一个更复杂的波形" height="307" width="333"><br>
这里两个不同的正弦波相加，组成了一个新的波。</p>
<div class="mc-orig-large mc-orig-center">来玩玩这里的图表吧：</div>

<div class="mc-mif-widget" data-mif-widget="waves-grapher"></div>

<h2>机械波与电磁波</h2>

<h3>机械波只<b>通过物质</b>传播。</h3>

<p>它们不能在真空中传播。</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/physics/wave-longitudinal.gif" alt="粒子网格来回振动以传递纵波的动画" height="61" width="200"></p>

<h3>例：<a href="https://www.mathsisfun.com/physics/waves-sound.html" target="_blank" rel="noopener">声波</a></h3>

<p>空气分子互相碰撞，碰撞之后一个弹回去，下一个向前弹，如此继续。</p>
<p>因此它们其实并没有跑到哪里去，但能量向前传递了。</p>
</div>

<h3>电磁波<b>可以</b>穿过真空。</h3>

<p><a href="https://www.mathsisfun.com/physics/waves-radio-microwave.html" target="_blank" rel="noopener">无线电波和微波</a>、<a href="https://www.mathsisfun.com/physics/light.html" target="_blank" rel="noopener">光</a>和<a href="https://www.mathsisfun.com/physics/x-rays-gamma.html" target="_blank" rel="noopener">X 射线</a>都是电磁波。</p>

<h2>波长与振幅</h2>

<p><b>波长</b>是从一个波峰到下一个波峰（或从任意一点到下一个对应点）的长度：</p>
<p class="mc-orig-center"><img src="/images/algebra/wavelength-amplitude.svg" alt="标出波长、振幅、波峰、波谷与中心线的正弦波示意图" height="153" width="511"></p>
<p><b>振幅</b>是中心线到波峰（或波谷）的高度。或者，我们也可以量出最高点到最低点的高度，再除以 2。</p>
<p>还有其他一些有用的名称：</p>
<ul>
<li><b>波峰</b>：波的最高处</li>
<li><b>波谷</b>：波的最低处</li>
<li><b>中心线</b>：中间的水平线</li>
</ul>

<h2>频率</h2>

<p class="mc-orig-float-rt"><img src="/images/physics/frequency-hi-lo.svg" alt="低频波（周期少）与高频波（周期多）的对比" height="214" width="216"></p>
<p>频率是指某件事在单位时间内发生的次数，通常是<b>每秒</b>。</p>
<p>当频率按每秒计算时，叫做「赫兹」（Hz）。</p>

<div class="mc-orig-example">
<h3>例：50 赫兹意思是每秒 50 次</h3>

</div>

<div style="clear:both"></div>
<p>在这个动画里玩玩振幅、波长和频率：</p>
<div style="clear:both"></div>

<div class="mc-mif-widget" data-mif-widget="wave-sine"></div>
<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<h3>例：波速</h3>

<ul>
<li>每个波<b>长 2 米</b>（波长 = 2 m）</li>
<li><b>每秒有 3 个波</b>经过你身边（频率 = 3 Hz）</li>
</ul>
<p>波在一秒内走过多少距离？</p>
<p class="mc-orig-center">2 米 × 3 个波 = <b>6 米每秒</b></p>

</div>

<p>波速、波长与频率的关系是这样的：</p>
<p class="mc-orig-large mc-orig-center">波速 = 波长 × 频率</p>
<p class="mc-orig-large mc-orig-center">频率 = <span class="mc-orig-f"><u>波速</u><em>波长</em></span></p>
<p class="mc-orig-large mc-orig-center">波长 = <span class="mc-orig-f"> <u>波速</u><em>频率</em></span></p>

<div class="mc-orig-example">
<h3>例：当波长是 20 m、频率是 3 Hz 时，波速是多少？</h3>

<div class="mc-orig-two">
<div class="mc-orig-lt">波速</div>
<div class="mc-orig-rt">= 波长 × 频率</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 20 m × 3 Hz</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 20 m × 3/s（Hz 就是「每秒」）</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 60 m/s</div>
</div>

</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=17659&amp;site=1&amp;qs=17659_17663_17665_7779_7783_7785_7789_7791_7796_17666" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17663&amp;site=1&amp;qs=17659_17663_17665_7779_7783_7785_7789_7791_7796_17666" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17665&amp;site=1&amp;qs=17659_17663_17665_7779_7783_7785_7789_7791_7796_17666" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7779&amp;site=1&amp;qs=17659_17663_17665_7779_7783_7785_7789_7791_7796_17666" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7783&amp;site=1&amp;qs=17659_17663_17665_7779_7783_7785_7789_7791_7796_17666" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7785&amp;site=1&amp;qs=17659_17663_17665_7779_7783_7785_7789_7791_7796_17666" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7789&amp;site=1&amp;qs=17659_17663_17665_7779_7783_7785_7789_7791_7796_17666" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7791&amp;site=1&amp;qs=17659_17663_17665_7779_7783_7785_7789_7791_7796_17666" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7796&amp;site=1&amp;qs=17659_17663_17665_7779_7783_7785_7789_7791_7796_17666" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17666&amp;site=1&amp;qs=17659_17663_17665_7779_7783_7785_7789_7791_7796_17666" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/amplitude-period-frequency-phase-shift.html" target="_blank" rel="noopener">振幅、周期、相位移动与频率</a></li>
<li><a href="https://www.mathsisfun.com/physics/waves-seismic.html" target="_blank" rel="noopener">地震波</a></li>
<li><a href="https://www.mathsisfun.com/physics/waves-sound.html" target="_blank" rel="noopener">声波</a></li>
<li><a href="https://www.mathsisfun.com/physics/waves-radio-microwave.html" target="_blank" rel="noopener">无线电波</a></li>
<li><a href="/topics/physics/">物理索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/physics/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：「振幅、周期、相位移动与频率」「地震波」「声波」「无线电波」本站尚未收录，先打开数学乐原文。</p>
</div>
