---
id: energy
title: 势能与动能
faithful: true
seo_title: "势能与动能：公式 PE = mgh、KE = ½mv² 与例题"
section: physics
chapter: mechanics
category: 物理
level: 初中
summary: "能量是做功的能力，单位是焦耳；势能（PE = mgh）是储存的能量，动能（KE = ½mv²）是运动的能量；速度加倍，动能变成四倍。"
interaction: stats-chart
interaction_note: "在「运动」页可以拖动距离—时间图与速度台阶，观察能量背后的速度变化。"
examples:
  - question: "这把 2 kg 的锤子举高 0.4 m，它的势能是多少？"
    answer: "7.84 J"
    note: "PE = mgh = 2 × 9.8 × 0.4 = 7.84 J。"
  - question: "1500 kg 的汽车以 14 m/s 行驶，动能是多少？"
    answer: "147 kJ"
    note: "KE = ½ × 1500 × 14² = 147,000 J = 147 kJ。"
  - question: "0.1 kg 的苹果从 1 m 高处落下，落地速度是多少？"
    answer: "4.427... m/s"
    note: "PE = 0.98 J 全转成 KE；v = √(2 × 0.98 / 0.1) = √19.6 ≈ 4.427 m/s。"
exercises:
  - kind: concept
    question: "把汽车的速度加倍，动能会变成原来的几倍？"
    options:
      - "4 倍"
      - "2 倍"
      - "不变"
      - "一半"
    answer: 0
    hint: "KE = ½ m v²，速度是平方的。"
    note: "速度加倍，KE 中的 v² 变成 4 倍，所以动能增加四倍。"
  - kind: calc
    question: "把 2 kg 的锤子举高 0.4 m，势能是多少？（g = 9.8 m/s²）"
    options:
      - "7.84 J"
      - "0.784 J"
      - "19.6 J"
      - "7.84 kg"
    answer: 0
    hint: "PE = mgh。"
    note: "PE = 2 × 9.8 × 0.4 = 7.84 J。"
  - kind: transfer
    question: "同一辆 1500 kg 的汽车改以 28 m/s 行驶，动能是多少？"
    options:
      - "588 kJ"
      - "294 kJ"
      - "147 kJ"
      - "1,176 kJ"
    answer: 0
    hint: "速度是 14 m/s 的两倍，动能变成 4 倍。"
    note: "½ × 1500 × 28² = 588,000 J = 588 kJ，正好是 147 kJ 的 4 倍。"
checks:
  - label: "2 kg 锤子举高 0.4 m 的势能：2 × 9.8 × 0.4"
    value: "2*9.8*0.4"
    expect: 7.84
  - label: "1500 kg 汽车以 14 m/s 行驶的动能：½ × 1500 × 14²"
    value: "0.5*1500*14**2"
    expect: 147000
  - label: "同一辆车以 28 m/s 行驶的动能：½ × 1500 × 28²"
    value: "0.5*1500*28**2"
    expect: 588000
  - label: "1 kg 陨石以 11 km/s 撞月的动能：½ × 1 × 11000²"
    value: "0.5*1*11000**2"
    expect: 60500000
  - label: "0.1 kg 苹果落 1 m 的落地速度：√(2 × 9.8 × 1)"
    value: "sqrt(2*9.8*1)"
    expect: 4.427188724235731
updated: "2026-12-17"
---

<h2>能量</h2>

<p><a href="https://www.mathsisfun.com/physics/energy-work.html" target="_blank" rel="noopener">能量</a>是做功的<b>能力</b>。</p>
<p>能量的单位是 <b>J</b>（焦耳），也就是 <b>kg m<sup>2</sup>/s<sup>2</sup></b>（千克·米平方每二次方秒）</p>
<p>能量有很多种形式！这里我们看势能（PE）和动能（KE）。</p>

<h2>势能与动能</h2>

<p class="mc-orig-float-lt"><img src="/images/physics/hammer.jpg" alt="锤子" height="163" width="150"></p>
<div class="mc-orig-gap"></div>

<p>一把锤子：</p>
<ul>
<li>举起来时具有<b>势能</b>（位置或状态带来的能量）</li>
<li>落下时具有<b>动能</b>（运动带来的能量）</li>
</ul>
<div style="clear:both"></div>

<h3>势能（PE）是由位置或状态决定的<b>储存的能量</b></h3>

<p class="mc-orig-float-rt"><img src="/images/physics/bow-arrow.jpg" alt="弓和箭" height="121" width="250"><br></p>
<ul>
<li>举高的锤子由于重力具有势能</li>
<li>燃料和炸药具有化学势能</li>
<li>卷紧的弹簧或拉开的弓也因它们的状态而具有势能</li>
</ul>
<div style="clear:both"></div>

<h3>动能（KE）是<b>运动</b>的能量</h3>

<p class="mc-orig-center"><img src="/images/physics/car-moving.jpg" alt="行驶的汽车" height="89" width="250"><br>
行驶的汽车有很大的<b>动能</b></p>

<h3>从势能到动能</h3>

<p class="mc-orig-center"><img src="/images/physics/skydivers.jpg" alt="跳伞者" height="156" width="360"><br>
这些跳伞者因为身处高处而具有<b>势能</b>。<br>
跳下之后，随着他们越落越快，这份势能会被<br>
转化成<b>动能</b>（以及热量）。</p>

<h2>摆</h2>

<p>想要一个势能与动能的好例子，可以玩一玩<a href="https://www.mathsisfun.com/physics/pendulum.html" target="_blank" rel="noopener">摆</a>。</p>

<h2>重力势能</h2>

<p>当势能是由于物体的高度而产生时：</p>
<p class="mc-orig-center mc-orig-large">重力势能 <em>=</em> m g h</p>
<p>其中：</p>
<ul>
<li>m 是物体的质量（kg）</li>
<li>g 是地球表面附近的「重力场强度」，为 <b>9.8 m/s<sup>2</sup></b></li>
<li>h 是高度（m）</li>
</ul>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/physics/hammer.jpg" alt="锤子" height="163" width="150"></p>

<h3>例：这把 2 kg 的锤子举高 0.4 m。它的势能是多少？</h3>

<div class="mc-orig-two">
<div class="mc-orig-lt">PE</div>
<div class="mc-orig-rt">= m g h</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 2 kg × 9.8 m/s<sup>2</sup> × 0.4 m</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 7.84 kg m<sup>2</sup>/s<sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= <b>7.84 J</b></div>
</div>

</div>

<h2>动能</h2>

<p>公式是：</p>
<p class="mc-orig-center mc-orig-large">KE <em>=</em> ½ m v<sup>2</sup></p>
<p>其中</p>
<ul>
<li>m 是物体的质量（kg）</li>
<li>v 是物体的速率（m/s）</li>
</ul>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/physics/car-moving.jpg" alt="行驶的汽车" height="89" width="250"></p>

<h3>例：一辆 1500 kg 的汽车以市郊速度 <b>14 m/s</b>（约 50 km/h 或 30 mph）行驶，它的动能是多少？</h3>

<p class="mc-orig-so">KE <em>=</em> ½ m v<sup>2</sup></p>
<p class="mc-orig-so">KE <em>=</em> ½ × 1500 kg × (14 m/s)<sup>2</sup></p>
<p class="mc-orig-so">KE <em>=</em> 147,000 kg m<sup>2</sup>/s<sup>2</sup></p>
<p class="mc-orig-so">KE <em>=</em> <b>147 kJ</b></p>
</div>

<p>我们把速度加倍！</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/physics/car-moving.jpg" alt="行驶的汽车" height="89" width="250"></p>

<h3>例：同一辆车现在以高速公路速度 <b>28 m/s</b>（约 100 km/h 或 60 mph）行驶？</h3>

<p class="mc-orig-so">KE <em>=</em> ½ m v<sup>2</sup></p>
<p class="mc-orig-so">KE <em>=</em> ½ × 1500 kg × (28 m/s)<sup>2</sup></p>
<p class="mc-orig-so">KE <em>=</em> 588,000 kg m<sup>2</sup>/s<sup>2</sup></p>
<p class="mc-orig-so">KE <em>=</em> <b>588 kJ</b></p>
<p>哇！能量增加了这么多！高速公路速度要危险得多。</p>
</div>

<p>速度<b>加倍</b>，动能就增加<b>四</b>倍。这一点非常重要</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/physics/moon.jpg" alt="月球" height="191" width="200"></p>

<h3>一颗 1 kg 的陨石以 11 km/s 撞上月球。那是多少动能？</h3>

<p class="mc-orig-so">KE <em>=</em> ½ m v<sup>2</sup></p>
<p class="mc-orig-so">KE <em>=</em> ½ × 1 kg × (11,000 m/s)<sup>2</sup></p>
<p class="mc-orig-so">KE <em>=</em> 60,500,000 J</p>
<p class="mc-orig-so">KE <em>=</em> 60.5 MJ</p>
<p>那是以高速公路速度行驶的汽车能量的 100 倍。</p>
</div>

<h2>从势能到动能</h2>

<p>下落时，物体的<b>重力势能</b>会转化成<b>动能</b>，也会因为空气阻力转化成<b>热量</b>。</p>
<p>我们来丢点东西吧！</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/physics/apple-1m.svg" alt="1 米高的苹果" height="441" width="107"></p>

<h3>例：我们把这颗 0.1 kg 的苹果从 1 m 高处丢下。它落地时的速度是多少？</h3>

<p>在离地 1 m 处，它的势能是</p>
<p class="mc-orig-so">PE <em>=</em> m g h</p>
<p class="mc-orig-so">PE <em>=</em> 0.1 kg × 9.8 m/s<sup>2</sup> × 1 m</p>
<p class="mc-orig-so">PE <em>=</em> 0.98 kg m<sup>2</sup>/s<sup>2</sup></p>
<p>忽略空气阻力（对这么小的下落来说它很小），这份势能会转化成动能：</p>
<p class="mc-orig-so">KE <em>=</em> ½ m v<sup>2</sup></p>
<p>交换两边并整理：</p>
<p class="mc-orig-so">½ m v<sup>2</sup> <em>=</em> KE</p>
<p class="mc-orig-so">v<sup>2</sup> <em>=</em> 2 × KE / m</p>
<p class="mc-orig-so">v <em>=</em> √( 2 × KE / m )</p>
<p>现在把 PE 代入 KE，我们得到：</p>
<p class="mc-orig-so">v <em>=</em> √( 2 × 0.98 kg m<sup>2</sup>/s<sup>2</sup> / 0.1 kg )</p>
<p class="mc-orig-so">v <em>=</em> √( 19.6 m<sup>2</sup>/s<sup>2</sup> )</p>
<p class="mc-orig-so">v <em>=</em> 4.427... m/s</p>
</div>

<div class="mc-orig-fun">
<p>注：对于速度，我们可以像这样把公式合并起来：</p>

<table style="border: 0; margin:auto;">
<tr>
<td style="text-align: right;">由动能求速度：</td>
<td style="width:20px;">&nbsp;</td>
<td>v <em>=</em> √( 2 × KE / m )</td>
</tr>
<tr>
<td style="text-align: right;">代入势能的公式：</td>
<td>&nbsp;</td>
<td>v <em>=</em> √( 2 × mgh / m )</td>
</tr>
<tr>
<td style="text-align: right;">约掉 m/m：</td>
<td>&nbsp;</td>
<td>v <em>=</em> √( 2gh )</td>
</tr>
</table>
<p><b>质量并不重要！</b>全靠高度和重力。对于前面的例子：</p>
<p class="mc-orig-so">v <em>=</em> √( 2gh )</p>
<p class="mc-orig-so">v <em>=</em> √( 2 × 9.8 m/s<sup>2</sup> × 1 m )</p>
<p class="mc-orig-so">v <em>=</em> 4.427... m/s</p>
</div>

<h2>总结</h2>

<ul class="mc-orig-larger">
<li>能量是做功的能力</li>
<li>势能（PE）是由位置或状态决定的<b>储存的能量</b>
<p class="mc-orig-center mc-orig-large">重力势能 <em>=</em> m g h</p>
</li>
<li>动能（KE）是<b>运动</b>的能量
<p class="mc-orig-center mc-orig-large">KE <em>=</em> ½ m v<sup>2</sup></p>
</li>
</ul>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=11975&amp;site=1&amp;qs=11975_17599_11977_11983_17606_11979_11982_17601_17605_17608" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17599&amp;site=1&amp;qs=11975_17599_11977_11983_17606_11979_11982_17601_17605_17608" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=11977&amp;site=1&amp;qs=11975_17599_11977_11983_17606_11979_11982_17601_17605_17608" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=11983&amp;site=1&amp;qs=11975_17599_11977_11983_17606_11979_11982_17601_17605_17608" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17606&amp;site=1&amp;qs=11975_17599_11977_11983_17606_11979_11982_17601_17605_17608" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=11979&amp;site=1&amp;qs=11975_17599_11977_11983_17606_11979_11982_17601_17605_17608" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=11982&amp;site=1&amp;qs=11975_17599_11977_11983_17606_11979_11982_17601_17605_17608" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17601&amp;site=1&amp;qs=11975_17599_11977_11983_17606_11979_11982_17601_17605_17608" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17605&amp;site=1&amp;qs=11975_17599_11977_11983_17606_11979_11982_17601_17605_17608" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=17608&amp;site=1&amp;qs=11975_17599_11977_11983_17606_11979_11982_17601_17605_17608" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/physics/energy-work.html" target="_blank" rel="noopener">能量</a></li>
<li><a href="/topics/physics/">物理索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/physics/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：「能量」本站尚未收录，先打开数学乐原文。</p>
</div>
