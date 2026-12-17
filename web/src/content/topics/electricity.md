---
id: electricity
title: 电
faithful: true
seo_title: "电：电荷、静电、原子与电流是怎么来的"
section: physics
chapter: waves-electricity
category: 物理
level: 初中
summary: "电的核心是电的作用力：异极相吸、同极相斥；原子失去电子会带正电（静电），而电流是电荷的持续流动——移动磁铁经过导线就能产生电流。"
interaction: stats-chart
interaction_note: "本页正文里可直接按「Move」让磁铁经过导线，看电子怎样流动。"
examples:
  - question: "把气球在你的头发上摩擦，会发生什么？"
    answer: "气球带负电、头发带正电，头发被吸向气球"
    note: "气球从头发上带走大量电子而带负电，头发因失去电子而带正电；异极相吸。"
  - question: "一个原本中性的原子失去了一个电子，它现在带什么电？"
    answer: "带正电"
    note: "原来质子数 = 电子数；少了一个 −1 的电子，剩下更多 +1，于是整体带正电。"
  - question: "闪电把空气加热到大约多少摄氏度？"
    answer: "约 30,000 °C"
    note: "空气被加热到约 30,000 °C，变成等离子体，产生的冲击波就是雷声。"
exercises:
  - kind: concept
    question: "带正电的头发遇到带负电的气球，会发生什么？"
    options:
      - "被拉向气球"
      - "被推开"
      - "毫无变化"
      - "头发也变成带负电"
    answer: 0
    hint: "记住那句话：异极相吸，同极相斥。"
    note: "+ 与 − 互相吸引，所以头发被拉向气球、竖起来。"
  - kind: calc
    question: "一个中性原子有 6 个质子和 6 个电子。它失去 1 个电子后，净电荷是多少？"
    options:
      - "+1"
      - "−1"
      - "0"
      - "+6"
    answer: 0
    hint: "质子是 +1，电子是 −1。"
    note: "6 个质子（+6）加上 5 个电子（−5）= +1，所以整体带正电。"
  - kind: transfer
    question: "一小段导线里有多少个原子？"
    options:
      - "超过 10²² 个"
      - "大约 100 个"
      - "大约 10 个"
      - "只有 1 个"
    answer: 0
    hint: "原文特意写了 10 后面跟一长串零。"
    note: "一小段导线就有超过 10²²（10,000,000,000,000,000,000,000）个原子。"
checks:
  - label: "中性原子：6 个质子 + 6 个电子 = 0"
    value: "6-6"
    expect: 0
  - label: "失去 1 个电子后的净电荷：6 − 5"
    value: "6-5"
    expect: 1
  - label: "一小段导线的原子数：10²²"
    value: "10**22"
    expect: 10000000000000000000000
  - label: "闪电加热空气的温度（摄氏度）"
    value: "30000"
    expect: 30000
updated: "2026-12-17"
---

<p class="mc-orig-center">电无处不在，对我们的现代世界至关重要。</p>
<p class="mc-orig-center"><img src="/images/physics/electricity.jpg" alt="夜空下闪耀着电弧的高压输电铁塔" height="192" width="400"></p>
<p class="mc-orig-center">它为我们的房屋供电、照亮我们的世界，还让我们的电脑运转。</p>
<p>但它是什么呢？</p>

<h2>电的作用力</h2>
<p>电的核心是<b>电的作用力</b>。</p>
<p>它属于电磁学，是宇宙<a href="https://www.mathsisfun.com/physics/force-types.html" target="_blank" rel="noopener">四种基本力</a>之一。</p>

<p>所有电学背后的想法是：</p>
<div class="mc-orig-def">
<p class="mc-orig-float-rt"><img src="/images/physics/charge-repel-attract.svg" alt="异号的正负电荷互相吸引，同号电荷互相排斥" height="262" width="86"></p>
<p>基本粒子可以带 <span class="mc-orig-large">+1</span> 或 <span class="mc-orig-large">−1</span> 的电<b>荷</b>：</p>
<ul>
<li><span class="mc-orig-large">+</span> 与 <span class="mc-orig-large">−</span> 会彼此<b>拉近</b></li>
<li><span class="mc-orig-large">+</span> 把 <span class="mc-orig-large">+</span> 推开</li>
<li><span class="mc-orig-large">−</span> 把 <span class="mc-orig-large">−</span> 推开</li>
</ul>
</div>

<p>我们这样总结：</p>
<p class="mc-orig-center"><b>异极相吸，同极相斥</b></p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-float-lt"><img src="/images/physics/electron-charge.svg" alt="负电荷向外辐射电场" height="163" width="163"></p>
<div class="mc-orig-gap"></div>
<p>电荷能在<b>很远的地方</b>被感受到（这叫做电场）。</p>
<p>事实上没有极限，但离得越远就越弱。</p>
<div style="clear:both"></div>
<p>现在我们来进一步认识这些基本粒子</p>

<h2>原子</h2>

<p>原子看起来是这样的：</p>
<p class="mc-orig-center"><img src="/images/physics/atom-hydrogen-quantum.jpg" alt="量子显微镜拍到的氢原子电子概率密度图像" height="260" width="300"><br>
氢原子的量子显微镜图像<br>
<i style="font: 14px Arial;">https://dx.doi.org/10.1103/PhysRevLett.110.213001</i></p>
<p>为了更好地理解，来看一个简单的<b>示意图</b>（不过原子并不是这么整齐）：</p>
<p class="mc-orig-center"><img src="/images/physics/atom.svg" alt="原子示意图：中央的质子与中子，外围环绕的电子" height="225" width="203"></p>
<p>中间是<b style="color:red">质子</b>和<b>中子</b>，围绕它们起舞的是<b style="color:blue">电子</b>：</p>
<ul>
<li style="color:red">质子带 <b>+1 的电荷</b></li>
<li>中子不带电</li>
<li style="color:blue">电子带 <b>−1 的电荷</b></li>
</ul>

<div class="mc-orig-fun">
<img src="/images/physics/benjamin-franklin.jpg" alt="本杰明·富兰克林肖像" class="mc-orig-float-rt" height="152" width="200"><p>
用 <b>+ 表示质子</b>只是历史遗留，来自本杰明·富兰克林研究玻璃罐里的电的时候。</p>
<p>
我们其实可以把所有地方的 + 和 − 对调，一样行得通！
</p>
</div>
<div class="mc-orig-gap"></div>
<p>原子天然有相同数量的<b style="color:red">质子</b>和<b style="color:blue">电子</b>，处于平衡。</p>
<p>但<b style="color:blue">电子</b>可以被撞掉！</p>
<p class="mc-orig-center"><img src="/images/physics/atom-pos-charge.svg" alt="原子失去一个电子后整体带上正电" height="232" width="277"><br>
我们的原子失去一个电子，现在带<b>正电</b><br>
（试着把剩下的 + 和 − 加起来）</p>
<p>所以我们现在有一个带正电的原子和一个带负电的电子。</p>
<p>我们可以自己让这件事发生：</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/physics/static-balloon.svg" alt="带正电的发丝竖起来，朝向带负电的气球" height="245" width="198"></p>

<h3>例：把气球在你的头发上摩擦</h3>

<ul class="mc-orig-disc">
<li>摩擦气球会使其带上大量电子，于是它带负电</li>
<li>头发失去电子，于是带正电</li>
</ul>
<p>现在气球带很多负电荷。而你的头发带很多正电荷。</p>
<p><b>异极相吸</b>，所以 + 被拉向 −，你的头发就竖起来了！</p>
</div>

<p class="mc-orig-float-lt"><img src="/images/physics/static-arrow.jpg" alt="狗毛竖起来，粘在带静电的绿色气球上" height="234" width="260"></p>
<div class="mc-orig-gap"></div>
<p>我在狗 Arrow 身上试了这个。</p>
<p>电荷这种看不见的力，真的把他的毛发和气球拉在了一起。</p>
<p>而且他好像也对此挺开心的！</p>
<div style="clear:both"></div>
<p>你可能也见过或感受过这种情况，比如毛衣吸在 T 恤上等等。</p>
<div class="mc-orig-words">
<p>我们把这叫做<b>「静电」</b>，因为大多数时候它只是静静地待着（static 的意思是不动的）。</p>
</div>

<h2>静电放电</h2>

<p class="mc-orig-float-rt"><img src="/images/physics/finger-spark.jpg" alt="电火花从人的手指跳向金属表面" height="122" width="240"></p>
<p>但要小心！</p>
<p>如果你积累了<b>很大的电荷差</b>，它可能会突然通过一个<b>火花</b>让自己重新恢复平衡。</p>
<p>这种突然的释放叫做<b>静电放电</b>，或者简称<b>放电</b>。</p>
<p>一个很惊险的例子是<i><b>闪电</b></i>。</p>
<p class="mc-orig-center"><img src="/images/physics/lightning-to-ground.jpg" alt="闪电从乌云中劈向地面" height="157" width="480"></p>
<p>在雷雨云中，水滴和冰晶被强风（上升气流、下沉气流等等）推来推去，电荷就被分开了。负电荷往往聚集在云的底部：</p>
<p class="mc-orig-center"><img src="/images/physics/storm-charge.svg" alt="雷雨云上部带正电、下部带负电，并在地面感应出电荷" height="326" width="596"></p>

<p>每个小电荷都有自己的小电场，它们全部叠加起来形成<b>巨大的电场</b>，可以把电荷集中到地面上。</p>
<p class="mc-orig-center"><i>你有没有注意到，雷雨天时空气感觉不一样？</i></p>
<p>最终电荷差变得足够大，<b><i>*轰隆*</i></b> 一道闪电！</p>
<p>闪电发生在云与地面之间，也会发生在云<b>内部</b>和云与云<b>之间</b>：</p>
<p class="mc-orig-center"><img src="/images/physics/lightning-between-clouds.jpg" alt="云与云之间闪耀的闪电照亮了天空" height="160" width="480"></p>
<p>闪电很亮，是因为空气被加热到大约 30,000&deg;C（变成等离子体），由此产生的冲击波就引起了雷声。</p>
<p>如果你在几米之内，雷声会<i><b>「啪」</b></i>的一声（我听过两次），因为它突破了音障。再远一点，就是经典的隆隆声。</p>

<h2>电流</h2>

<p>静电放电（比如闪电）很剧烈，也不太好用。</p>
<p>我们想要的是<b>持续的流动</b>的电，叫做<b>电流</b>。</p>
<p class="mc-orig-center">它之所以叫 <b>电流</b>，是因为它<b>类似于</b>水的流动：<img src="/images/physics/water-current.jpg" alt="河中奔流而下的水流" height="102" width="480"></p>
<p class="mc-orig-large">但怎么做到呢？</p>
<p class="mc-orig-large">用<b>磁铁</b>！</p>
<div class="mc-orig-def">
<p>电和磁是有联系的，合起来叫做<a href="https://www.mathsisfun.com/physics/electromagnetic-spectrum.html" target="_blank" rel="noopener">电磁学</a>：</p>
<p class="mc-orig-center"><img src="/images/physics/electro-magnetic-field-prop.svg" alt="振荡且互相垂直的电场与磁场向量" height="170" width="414"><br>
变化的<b>磁</b>场产生<b>电</b>场。<br>
（反过来，变化的<b>电</b>场也会产生<b>磁</b>场）</p>
</div>

<div class="mc-orig-gap"></div>
<p>只要把一块磁铁从导线旁<b>移过去</b>，就会让电子沿着导线移动（按「<b>Move</b>」）：</p>

<div class="mc-mif-widget" data-mif-widget="magnet-wire"></div>
<div class="mc-orig-def">
<p>当<b>导线</b>暴露在变化的磁场中时，作用在其自由电子上的力会让它们运动起来。</p>
<p>但<b>空气</b>通常几乎没有自由电子，除非被高电压电离。</p>
<p>所以电流是在导线中产生的，而不是在空气中。</p>
</div>

<p>给好奇者的说明：</p>
<ul>
<li>实际上原子的数量要<i>多得多</i>：一小段导线就有超过 10<sup>22</sup>（10,000,000,000,000,000,000,000）个原子</li>
<li>电的<b>能量</b>以接近光速的速度传播，</li>
<li>但每个<b>电子</b>都走不了多远，因为它会被另一个原子俘获……那个原子可能再送出一个电子……如此继续</li>
<li>所以每个电子大部分时间都待在某个原子里，可能要走好几个小时才能移动一米</li>
<li>是的，如图所示，电子本来也会随机地跳来跳去</li>
</ul>
<div class="mc-orig-gap"></div>
<p class="mc-orig-large">所以把磁铁从导线旁移过就会产生电流。<b>我们有了电的流动！</b></p>
<p>但当磁铁停止运动时，电流也停了。</p>
<p>那我们怎么让电流持续流动呢？让导线在磁铁之间<b>旋转</b>是个好办法：</p>
<p class="mc-orig-center"><img src="/images/physics/rotor-stator.svg" alt="导线环在磁场中旋转以产生电流" height="181" width="371"></p>
<p>要让更多电流流过，可以用很多圈导线（叫做<i>绕组</i>），并把一切做得很大，就像这样：</p>
<p class="mc-orig-center"><img src="/images/physics/generator-stator.jpg" alt="大型工业发电机的定子，绕着粗重的铜线圈" height="235" width="360"><br>
<b>大型发电机的一部分</b><br>
<span style="font: 11px arial">来自维基百科用户 <i>Astronomyinertia</i></span></p>
<p>这就是我们获得大量电流来为家庭和工业供电的方式。</p>

<h2>结论</h2>

<ul>
<li>电是一种基本的力</li>
<li>静电只是在等着被释放</li>
<li>电流会流动</li>
</ul>
<div class="mc-orig-gap"></div>
<p>现在，我建议你回到开头再读一遍，这样会更有道理。</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=25315&amp;site=1&amp;qs=25315_25316_25317_25318_25319_25320_25321_25322" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=25316&amp;site=1&amp;qs=25315_25316_25317_25318_25319_25320_25321_25322" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=25317&amp;site=1&amp;qs=25315_25316_25317_25318_25319_25320_25321_25322" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=25318&amp;site=1&amp;qs=25315_25316_25317_25318_25319_25320_25321_25322" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=25319&amp;site=1&amp;qs=25315_25316_25317_25318_25319_25320_25321_25322" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=25320&amp;site=1&amp;qs=25315_25316_25317_25318_25319_25320_25321_25322" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=25321&amp;site=1&amp;qs=25315_25316_25317_25318_25319_25320_25321_25322" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=25322&amp;site=1&amp;qs=25315_25316_25317_25318_25319_25320_25321_25322" target="_blank" rel="noopener">问题8&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/physics/electric-circuits.html" target="_blank" rel="noopener">电路</a></li>
<li><a href="https://www.mathsisfun.com/physics/electricity-water-analogy.html" target="_blank" rel="noopener">电的水类比</a></li>
<li><a href="https://www.mathsisfun.com/physics/electric-power.html" target="_blank" rel="noopener">电功率</a></li>
<li><a href="https://www.mathsisfun.com/physics/electromagnetic-spectrum.html" target="_blank" rel="noopener">电磁学</a></li>
<li><a href="/topics/physics/">物理索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/physics/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：「电路」「电的水类比」「电功率」「电磁学」本站尚未收录，先打开数学乐原文。</p>
</div>
