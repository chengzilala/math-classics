---
id: light
title: 光
faithful: true
seo_title: "光：可见光谱、波长与频率、光速、强度与偏振"
section: physics
chapter: waves-electricity
category: 物理
level: 初中
summary: "光是电磁波谱中人眼能看见的一小部分；波长与频率相关（速度 = 光速 c ≈ 300,000,000 m/s），频率越高能量越高；光沿直线传播，亮度随距离平方反比减弱。"
interaction: stats-chart
interaction_note: "本页正文里可左右移动鼠标查看电磁波谱，点箭头可切换方向。"
examples:
  - question: "红光的波长大约是多少？"
    answer: "约 700 nm"
    note: "nm 是纳米，十亿分之一米；红光波长约 700 nm（700 个十亿分之一米）。"
  - question: "蓝光波长约 480 nm，它的频率是多少？"
    answer: "6.25 × 10¹⁴ Hz（625 THz）"
    note: "频率 = 3 × 10⁸ m/s ÷ 480 × 10⁻⁹ m = 6.25 × 10¹⁴ /s = 625 TeraHertz。"
  - question: "强度 150 W/m² 的太阳光照在 100 m² 的屋顶上，总功率是多少？"
    answer: "15,000 W"
    note: "功率 = 150 W/m² × 100 m² = 15,000 W，也就是约 15 千瓦。"
exercises:
  - kind: concept
    question: "红光与蓝光相比，哪一个频率更高、波长更短、能量更多？"
    options:
      - "蓝光"
      - "红光"
      - "两者一样"
      - "无法比较"
    answer: 0
    hint: "频率更高（波长更短）的光能量更高。"
    note: "蓝光频率更高、波长更短、能量更多；红光频率更低、波长更长、能量更少。"
  - kind: calc
    question: "强度 150 W/m² 的太阳光照在 100 m² 的屋顶上，功率是多少？"
    options:
      - "15,000 W"
      - "150 W"
      - "1,500 W"
      - "150,000 W"
    answer: 0
    hint: "功率 = 强度 × 面积。"
    note: "150 W/m² × 100 m² = 15,000 W。"
  - kind: transfer
    question: "波长为 75,000 km、速度为 300,000 km/s 的波，频率是多少？"
    options:
      - "4 Hz"
      - "2 Hz"
      - "0.25 Hz"
      - "75,000 Hz"
    answer: 0
    hint: "频率 = 速度 ÷ 波长。"
    note: "300,000 km/s ÷ 75,000 km = 4 /s = 4 Hz。"
checks:
  - label: "波长 75,000 km、速度 300,000 km/s 的频率：300000 ÷ 75000"
    value: "300000/75000"
    expect: 4
  - label: "蓝光（480 nm）的频率：3 × 10⁸ ÷ (480 × 10⁻⁹)"
    value: "3*10**8/(480*10**(-9))"
    expect: 6.25e14
  - label: "150 W/m² × 100 m² 的功率"
    value: "150*100"
    expect: 15000
  - label: "3 × 10⁸ m/s 换算成 km/s：3 × 10⁸ ÷ 1000"
    value: "3*10**8/1000"
    expect: 300000
updated: "2026-12-17"
---

<p>我们用光来看东西！</p>
<p>可见光是<a href="https://www.mathsisfun.com/physics/electromagnetic-spectrum.html" target="_blank" rel="noopener">电磁波谱</a>中我们的眼睛能看到的那一部分：</p>

<div class="mc-mif-widget" data-mif-widget="em-spectrum"></div>
<p>它只是整个波谱中很小的一部分，对吧？</p>

<h2>可见光谱</h2>

<p class="mc-orig-words"><b>可见光</b>：大多数人的眼睛能看见的那些波长。</p>
<p class="mc-orig-center">主要的颜色按顺序是 ROYGBV：<br>
<span class="mc-orig-larger"><b>R</b>ed <b>O</b>range <b>Y</b>ellow <b>G</b>reen <b>B</b>lue <b>V</b>iolet</span><br>
<br>
<img src="/images/physics/light-spectrum.svg" alt="从红到紫的光谱，标有以纳米为单位的波长" height="154" width="498"></p>
<p class="mc-orig-center">正如我们在这道美丽的彩虹上看到的：<br>
<img src="/images/physics/rainbow.jpg" alt="绿色大地上空一道鲜艳的彩虹" height="209" width="360"></p>

<h2>波长</h2>

<p class="mc-orig-center"><img src="/images/physics/wavelength.svg" alt="波形示意图，箭头标出两个波峰之间的距离即波长" height="153" width="404"></p>
<p>光有大约 380 nm 到 750 nm 的<a href="https://www.mathsisfun.com/definitions/wavelength.html" target="_blank" rel="noopener">波长</a>，取决于颜色。</p>
<div class="mc-orig-def">
<p><b>nm</b> 意思是<b>纳米</b>，十亿分之一米。</p>
<p>例：<b><span style="color:red;">红光</span></b>的波长约为 700 nm（700 个十亿分之一米）。真小！</p>
<p>相比之下，一根人类头发的厚度约为 80,000 nm（<b>8 万</b>纳米），而光的波长还要小 100 倍！</p>
</div>
<p>定义各有不同，但这里有一个粗略的参考：</p>
<div class="mc-orig-simple-table">

<table style="border: 0; margin:auto;">
<tr>
<th scope="col">颜色</th>
<th scope="col" class="mc-orig-center">波长范围（nm）</th>
</tr>
<tr>
<td>红</td>
<td style="text-align:center;">620–750</td>
</tr>
<tr>
<td>橙</td>
<td style="text-align:center;">590–620</td>
</tr>
<tr>
<td>黄</td>
<td style="text-align:center;">570–590</td>
</tr>
<tr>
<td>绿</td>
<td style="text-align:center;">495–570</td>
</tr>
<tr>
<td>蓝</td>
<td style="text-align:center;">450–495</td>
</tr>
<tr>
<td>紫</td>
<td style="text-align:center;">380–450</td>
</tr>
</table>

</div>

<h2>频率</h2>

<p>红光的<b>频率</b>大约是 400 THz（紫光大约是 800 THz）</p>
<div class="mc-orig-def">
<p><b>THz</b> 意思是<b>太赫兹</b>，每秒一万亿个周期</p>
<p>所以红光大约每秒振动 400 百万个<i>百万</i>次。真快！</p>
</div>
<p>频率更高（波长更短）的能量更多：</p>
<ul>
<li>红光频率更低、波长更长、能量更少</li>
<li>蓝光频率更高、波长更短、能量更多</li>
</ul>
<p class="mc-orig-center"><img src="/images/physics/light-red-blue.svg" alt="长长的红色波与短短的蓝色波对比，显示能量差异" height="245" width="338"></p>

<h2>能量</h2>

<p>频率越高，能量越高。</p>
<p>低能量（低频率）的光子只是让原子振动得更厉害，从而增加它们的热量。</p>
<p>在更高能量下，它们能让电子获得足够的能量跳到更高的壳层，然后当它落回较低的壳层时，就会放出一个光子。</p>
<p>在非常高的能量下，电子获得足够的能量离开原子（「被发射出去」），原子现在「被电离」了。这对我们的身体可能是有害的。</p>

<div class="mc-orig-example">
<div class="mc-orig-float-rt"><img src="/images/physics/sunscreen.jpg" alt="一瓶塑料瓶装防晒霜" height="200" width="82"></div>

<h3>例：保护我们自己</h3>

<p>紫外线（UV）我们看不见，但它的能量足以造成晒伤，甚至可能致癌。</p>
<p>这就是为什么能吸收或反射紫外线的防晒霜对保护我们的皮肤很重要。</p>
</div>

<h2>光速</h2>

<p>光在真空中的传播速度几乎达到 <b>300,000,000 米每秒</b>（准确地说：299,792,458 米每秒）。</p>
<p>也就是每秒 <b>3 亿米</b>，或者说：</p>
<ul>
<li>3 × 10<sup>8</sup> m/s</li>
<li>300,000 km/s</li>
<li>186,000 英里每秒</li>
</ul>
<p>以这个速度，光可以传播：</p>
<div class="mc-orig-simple-table">

<table style="border: 0; margin:auto;">
<tr>
<th scope="col">距离</th>
<th scope="col">&nbsp;</th>
<th scope="col">时间</th>
</tr>
<tr>
<td style="text-align:center;">1 米</td>
<td style="text-align:center;">用时</td>
<td style="text-align:center;">3.3 ns（3.3 个十亿分之一秒）</td>
</tr>
<tr>
<td style="text-align:center;">绕地球赤道一圈</td>
<td style="text-align:center;">用时</td>
<td style="text-align:center;">134 ms（134 个千分之一秒）</td>
</tr>
<tr>
<td style="text-align:center;">从地球到月球</td>
<td style="text-align:center;">用时</td>
<td style="text-align:center;">1.3 s</td>
</tr>
<tr>
<td style="text-align:center;">从太阳表面到地球</td>
<td style="text-align:center;">用时</td>
<td style="text-align:center;">约 8 分钟</td>
</tr>
</table>

</div>

<p>它这么快，但从太阳表面到地球仍然要大约 8 分钟。</p>
<p>这个速度的符号是 <span class="mc-orig-times">c</span>：</p>
<p class="mc-orig-center mc-orig-large"><b>c</b> ≈ 300,000,000 m/s</p>

<h2>光可以传播得更慢</h2>

<p>我们其实不该把它叫做<b>光</b>速，首先因为它适用于整个电磁波谱、引力波等等。也许我们可以叫它「最高速度」！</p>
<p>但也是因为光<b>只有在真空中才以这个速度传播</b>！它可以传播得更慢……</p>
<div class="mc-orig-simple-table">

<table style="border: 0; margin:auto;">
<tr>
<th scope="col">介质</th>
<th scope="col" class="mc-orig-center"><b>速度</b><br>
百万 m/s</th>
</tr>
<tr>
<td>真空</td>
<td style="text-align:center;">299.8</td>
</tr>
<tr>
<td>空气</td>
<td style="text-align:center;">299.7</td>
</tr>
<tr>
<td>冰</td>
<td style="text-align:center;">228</td>
</tr>
<tr>
<td>水</td>
<td style="text-align:center;">225</td>
</tr>
<tr>
<td>乙醇</td>
<td style="text-align:center;">220</td>
</tr>
<tr>
<td>玻璃</td>
<td style="text-align:center;">205</td>
</tr>
<tr>
<td>橄榄油</td>
<td style="text-align:center;">204</td>
</tr>
<tr>
<td>金刚石</td>
<td style="text-align:center;">123</td>
</tr>
</table>

</div>

<h2>波长与频率是相关的</h2>

<p>波长与频率的关系是：</p>
<p class="mc-orig-large mc-orig-center"><span style="color:blue">频率</span> = <span class="mc-orig-f"><u>速度</u><em> <span style="color:orange">波长</span></em></span></p>
<p class="mc-orig-large mc-orig-center"><span style="color:orange">波长</span> = <span class="mc-orig-f"> <u>速度</u><em><span style="color:blue">频率</span></em></span></p>
<p>假设光在真空中，速度就是光速：<b>3 × 10<sup>8</sup> m/s</b></p>
<p>我们来试一个简单的例子（这里<i>不是</i>光的波长）：</p>

<div class="mc-orig-example">
<h3>想象一个非常长的波长：75,000 km</h3>

<p class="mc-orig-center"><img src="/images/physics/wavelength-vs-frequency.svg" alt="波长与频率" height="151" width="404"></p>
<p class="mc-orig-large mc-orig-center"><span style="color:blue">频率</span> = <span class="mc-orig-f"><u>300,000 km/s</u><em><span style="color:orange">75,000 km</span></em></span></p>
<p class="mc-orig-large mc-orig-center">= <span style="color:blue">4 /s</span></p>
<p class="mc-orig-large mc-orig-center">= <span style="color:blue">4 Hz</span></p>
<p>在 300,000 km 里能装下 <b>4</b> 个这样的波长，所以它 1 秒振动 4 次。</p>
<p>所以频率是 4 Hz（每秒 4 次）</p>
<p>或者反过来，如果我们知道它每秒振动 4 次，就能算出波长：</p>
<p class="mc-orig-large mc-orig-center"><span style="color:orange">波长</span> = <span class="mc-orig-f"><u>300,000 km/s</u><em><span style="color:blue">4 /s</span></em></span></p>
<p class="mc-orig-large mc-orig-center">= <span style="color:orange">75,000 km</span></p>
</div>

<div class="mc-orig-example">
<h3>例：蓝光的波长约为 480 nm（480 × 10<sup>-9</sup> m）</h3>

<p>所以频率是：</p>
<p class="mc-orig-large mc-orig-center"><span style="color:blue">频率</span> = <span class="mc-orig-f"><u>3 × 10<sup>8</sup> m/s</u><em><span style="color:orange">480 × 10<sup>-9</sup> m</span></em></span></p>
<p class="mc-orig-large mc-orig-center">= <span style="color:blue">6.25 × 10<sup>14</sup> /s</span></p>
<p class="mc-orig-large mc-orig-center">= <span style="color:blue">6.25 × 10<sup>14</sup> Hz</span></p>
<p>也就是 625 太赫兹</p>
</div>

<h2>光沿直线传播</h2>

<p>光在撞到东西之前<b>沿直线传播</b>，或者它的路径会被不同密度或引力改变。</p>
<p class="mc-orig-center"><img src="/images/physics/light-beams-forest.jpg" alt="阳光一束束地沿直线照过昏暗的森林" height="244" width="600"><br>
阳光一束束地照过道路。<br>
阴影也表明光是沿直线传播的。</p>
<p class="mc-orig-center"><img src="/images/physics/light-beam.jpg" alt="一束光从暗室里的小开口照进来" height="191" width="594"><br>
这束光稍微散开了一点，并被大气散射。</p>
<p class="mc-orig-center"><img src="/images/physics/laser-beams.jpg" alt="红、绿、蓝三色激光束沿笔直的路径前进" height="262" width="600"><br>
激光束画出直线。</p>
<div class="mc-orig-gap"></div>

<p class="mc-orig-float-rt"><img src="/images/physics/refraction-plastic-block.jpg" alt="激光束进出透明长方体时发生弯折" height="227" width="240"></p>

<h2>波</h2>

<p>光表现得像波，所以它可以：</p>
<ul>
<li><a href="https://www.mathsisfun.com/physics/reflection.html" target="_blank" rel="noopener">反射</a>（弹回来），</li>
<li>散射（向各个方向弹开），</li>
<li><a href="https://www.mathsisfun.com/physics/refraction.html" target="_blank" rel="noopener">折射</a>（改变速度和方向）</li>
<li><a href="https://www.mathsisfun.com/physics/diffraction.html" target="_blank" rel="noopener">衍射</a>（经过开口后散开）</li>
<li>透射（直接穿过）</li>
<li>或者被吸收</li>
</ul>

<h2>光子</h2>

<p>光<b>也</b>表现得像一份份能量包，叫做<b>光子</b>。</p>
<ul>
<li>我们可以测量一个光子的位置和动量</li>
<li>光子没有质量，但每个光子都有由它的频率（每秒振动的次数）决定的能量</li>
<li>每个光子都有一个波长</li>
</ul>
<div class="mc-orig-gap"></div>

<p>所以它既像<b>粒子</b>，又像<b>波</b>。这叫做「波粒二象性」。</p>
<p class="mc-orig-float-lt"><img src="/images/physics/einstein.jpg" alt="阿尔伯特·爱因斯坦的黑白肖像" height="217" width="200"></p>
<div class="mc-orig-gap"></div>

<p>爱因斯坦写道：</p>
<p><i>「看来我们有时必须用这一种理论，有时又必须用另一种，而有时候两种都可以用。」</i></p>
<div style="clear:both"></div>

<h2>强度</h2>

<div class="mc-orig-gap"></div>

<p>强度是<b>单位面积上的功率</b>，通常用瓦每平方米表示：</p>
<p class="mc-orig-center mc-orig-larger">强度 = W/m<sup>2</sup></p>

<div class="mc-orig-example">
<h3>例：太阳照在一座 100 平方米的小房子上</h3>

<p>每平方米大约接收到来自太阳的 150 到 300 <b>瓦</b>的能量。</p>
<p>我们选较小的数：</p>
<p class="mc-orig-center mc-orig-large">强度 = 150 W/m<sup>2</sup></p>
<p>整个屋顶上是多少功率？</p>
<p class="mc-orig-center mc-orig-large">功率 = 150 W/m<sup>2</sup> × 100 m<sup>2</sup></p>
<p class="mc-orig-center mc-orig-large">功率 = 15,000 W</p>
<p>所以一座小房子屋顶上大约能得到 <b>15 千瓦</b>，这比一般家庭用电量<b>多好几倍</b>。</p>
<p>但这只在太阳照耀的时候成立，而且典型太阳能电池板只能捕捉其中大约 20%</p>
<p>不过，这仍然是来自太阳的大量能量。</p>
</div>

<h2>平方反比</h2>

<p class="mc-orig-float-lt"><img src="/images/algebra/proportion-inverse-square.svg" alt="点光源发出的光越远，散布在越大的正方形面积上" height="178" width="316"></p>
<div class="mc-orig-gap"></div>

<p class="mc-orig-large"><span><b>平方反比</b></span>：当一个值随着另一个值的平方而<b>减小</b>。</p>
<div style="clear:both"></div>

<div class="mc-orig-example">
<h3>例：光与距离</h3>

<p>离光源越远，光就越不亮。</p>
<p class="mc-orig-center"><img src="/images/physics/inverse-square-law.svg" alt="网格显示光强随距离增加从 1 减为 1/4、1/9" height="265" width="480"></p>
<p>亮度随着距离的<b>平方</b>而减弱。因为光向所有方向散开：</p>
<ul>
<li>距离两倍远时，能量散布在 4 倍面积上</li>
<li>距离三倍远时，能量散布在 9 倍面积上</li>
<li>以此类推</li>
</ul>
</div>

<h2>偏振</h2>

<p>光通常可以在与它路径成直角的任何方向上自由振动。</p>
<p>但<b>偏振</b>光只在一个平面内振动：</p>
<p class="mc-orig-center"><img src="/images/physics/polarized.svg" alt="光波向各方向振动与经过滤光片后只在单一平面振动的示意图" height="162" width="365"><br>
光从水面或玻璃等表面<br>
弹回来时会部分偏振。</p>
<p><b>偏光镜片</b>可以挡住该平面的光，减少反射光，让你更容易看清水里：</p>
<p class="mc-orig-center"><img src="/images/physics/polarized-water.jpg" alt="水面反光与透过偏光滤镜看清水的对比" height="148" width="400"><br>
<b>没有</b>和<b>有</b>偏光镜片的对比</p>

<h2>光纤</h2>

<p>光和<a href="https://www.mathsisfun.com/physics/infrared.html" target="_blank" rel="noopener">红外线</a>可以沿着光纤电缆传送，把编码在波长里的信息带过去。</p>
<p class="mc-orig-center"><img src="/images/physics/fiber-optic.jpg" alt="发光的多彩光纤电缆端头" height="242" width="360"><br>
光纤电缆</p>
<p>光之所以留在里面，是因为<a href="https://www.mathsisfun.com/physics/refraction.html" target="_blank" rel="noopener">折射</a>的一个特殊性质：当外侧的折射率更低、角度又不太陡时，光束在里面发生<b>全内反射</b>：</p>
<p class="mc-orig-center"><img src="/images/physics/fiber-optic-bounce.svg" alt="光线在光纤纤芯内呈之字形反射的路径" height="118" width="453"><br>
光在电缆内壁上来回反射</p>
<p>光纤电缆<b>比电线好得多</b>：</p>
<ul>
<li>电线会受到更多「噪声」（来自电线、电视、无线电、闪电等扭曲或干扰原信号的信号）</li>
<li>光子没有质量，所以能在 0 和 1 之间快速切换。电子有质量，相比之下就慢了</li>
<li>玻璃对光的阻力比铜对电信号的阻力小得多，所以不用加「助推」也能传得远得多</li>
</ul>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=17760&amp;site=1&amp;qs=17760_17763_17764_17766_17767_17761_17762_17765_17768_17769" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17763&amp;site=1&amp;qs=17760_17763_17764_17766_17767_17761_17762_17765_17768_17769" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17764&amp;site=1&amp;qs=17760_17763_17764_17766_17767_17761_17762_17765_17768_17769" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17766&amp;site=1&amp;qs=17760_17763_17764_17766_17767_17761_17762_17765_17768_17769" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17767&amp;site=1&amp;qs=17760_17763_17764_17766_17767_17761_17762_17765_17768_17769" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17761&amp;site=1&amp;qs=17760_17763_17764_17766_17767_17761_17762_17765_17768_17769" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17762&amp;site=1&amp;qs=17760_17763_17764_17766_17767_17761_17762_17765_17768_17769" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17765&amp;site=1&amp;qs=17760_17763_17764_17766_17767_17761_17762_17765_17768_17769" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17768&amp;site=1&amp;qs=17760_17763_17764_17766_17767_17761_17762_17765_17768_17769" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17769&amp;site=1&amp;qs=17760_17763_17764_17766_17767_17761_17762_17765_17768_17769" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/physics/electromagnetic-spectrum.html" target="_blank" rel="noopener">电磁波谱</a></li>
<li><a href="https://www.mathsisfun.com/physics/lumen-lux-candela.html" target="_blank" rel="noopener">流明、勒克斯与坎德拉</a></li>
<li><a href="/topics/physics/">物理索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/physics/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：「电磁波谱」「流明、勒克斯与坎德拉」本站尚未收录，先打开数学乐原文。</p>
</div>
