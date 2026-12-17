---
id: motion
title: 距离、速度与加速度
faithful: true
seo_title: "距离、速度与加速度：三个概念、汇总表、公式三角形与加速公式"
section: physics
chapter: mechanics
category: 物理
level: 初中
summary: "理解运动有三个主要概念：距离（s）、速度（v = 距离 ÷ 时间）与加速度（a = 速度变化量 ÷ 时间）；还会用公式三角形求距离，以及从加速度求新速度、从静止起步求距离。"
interaction: stats-chart
interaction_note: "拖动上方距离—时间图的折线与下方速度台阶，看斜率与面积怎样互相对应。"
examples:
  - question: "火车以 50 m/s 的稳定速度（v）行驶 20 秒（t），走了多远？"
    answer: "1,000 米"
    note: "s = v × t = 50 m/s × 20 s = 1,000 米。"
  - question: "以 10 m/s 骑车，再以 2 m/s² 加速 3 秒，新速度是多少？"
    answer: "16 m/s"
    note: "速度变化量 = 2 × 3 = 6 m/s，新速度 10 + 6 = 16 m/s。"
  - question: "汽车从 0 起步，以 4 m/s² 加速 5 秒，走了多远？"
    answer: "50 米"
    note: "距离 = ½ × 4 × 5² = 0.5 × 4 × 25 = 50 米。"
exercises:
  - kind: concept
    question: "原页说，加速度衡量的是运动的哪个方面？"
    options:
      - "速度变化得多快（加速或减速）"
      - "我们在哪里"
      - "我们走得多快"
      - "物体有多重"
    answer: 0
    hint: "三个主要概念：在哪里、多快、加速或减速了多少。"
    note: "距离/位移回答「在哪里」，速率/速度回答「多快」，加速度回答「加速或减速了多少」。"
  - kind: calc
    question: "一列火车以稳定速度 50 m/s 行驶 20 秒，走了多远？"
    options:
      - "1,000 米"
      - "70 米"
      - "2.5 米"
      - "100 米"
    answer: 0
    hint: "用公式三角形：盖住 s，剩下 v 和 t 并排，相乘。"
    note: "s = v × t = 50 m/s × 20 s = 1,000 米。"
  - kind: transfer
    question: "从静止（0 m/s）以 4 m/s² 加速 5 秒，走了多远？"
    options:
      - "50 米"
      - "20 米"
      - "100 米"
      - "10 米"
    answer: 0
    hint: "距离 = ½ × 加速度 × 时间²。"
    note: "0.5 × 4 × 5² = 0.5 × 4 × 25 = 50 米。"
checks:
  - label: "速度从 10 m/s 到 14 m/s 用 2 秒：4 / 2 得加速度"
    value: "4/2"
    expect: 2
  - label: "火车走的路程：50 m/s × 20 s"
    value: "50*20"
    expect: 1000
  - label: "从静止以 4 m/s² 加速 5 秒的距离：½ × 4 × 5²"
    value: "(1/2)*4*25"
    expect: 50
updated: "2026-12-17"
---

<p>为了理解物体是怎样运动的，有三个主要概念：</p>
<ul>
<li><b>我们在哪里</b>（距离或位移<a href="#footnote">*</a>）</li>
<li>我们走得<b>多快</b>（速率或速度<a href="#footnote">*</a>）</li>
<li>我们<b>加速或减速</b>了多少（加速度）</li>
</ul>
<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<h3>例：一场自行车比赛！</h3>

<p>你正在一场自行车比赛里平稳地骑行，保持<b>每秒 10 米</b>的稳定速度。</p>
<p class="mc-orig-center"><img src="/images/calculus/speed.svg" alt="自行车在 1 秒内行进 10 米的距离。" height="76" width="182"></p>

<h4 class="mc-orig-h4">1. 距离（s）</h4>

<p><b>距离</b>是你在自己的路线上走了多远。我们通常用字母 <b>s</b> 表示距离（它来自拉丁语单词「spatium」），注意不要把它和直径搞混。</p>
<p>如果你以那个速度骑 10 秒，你的距离就是 100 米。</p>
<div class="mc-orig-gap"></div>

<h4 class="mc-orig-h4">2. 速度（v）</h4>

<p><b>速度</b>是距离随时间变化得多快：</p>
<p class="mc-orig-center mc-orig-larger">速度 = <span class="mc-orig-f"><u>距离</u><em>时间</em></span></p>
<p>在这场自行车比赛里，你在 1 秒内行进 10 米，所以你的速度是 <b>10 m/s</b>（米每秒）。</p>
<div class="mc-orig-note">注：在物理学<a href="#footnote">*</a>中，速度还包括行进的<b>方向</b>，但这里我们保持简单。</div>
<div class="mc-orig-gap"></div>

<h4 class="mc-orig-h4">3. 加速度（a）</h4>

<p>现在你开始骑得更快了！你在接下来的 2 秒里把速度提高到 <b>14 m/s</b>。</p>
<p class="mc-orig-center"><img src="/images/calculus/acceleration.svg" alt="自行车骑手在 2 秒内从每秒 10 米加速到每秒 14 米。" height="78" width="600"></p>
<p>在你加速的时候，你的<b>速度在变化</b>。我们通过看速度变化了多少、花了多长时间来计算加速度：</p>
<p class="mc-orig-center mc-orig-larger">加速度 = <span class="mc-orig-f"><u>速度变化量</u><em>所用时间</em></span></p>
<p>你的速度在 <b>2 秒</b>内<b>增加了 4 m/s</b>（从 10 到 14），所以：</p>
<p class="mc-orig-center">加速度 = 4 / 2 = <b>2 m/s<sup>2</sup></b></p>
<p>这表示你的速度<b>每秒</b>变化 <b>2 米每秒</b>。这就是为什么我们写成 <b>s<sup>2</sup></b>——我们把「秒」用了两次！</p>
<div class="mc-orig-gap"></div>
<p><i>（在现实世界里，你的速度和加速度每时每刻都在变化，但做这些题时，我们通常假设你是稳定不变的！）</i></p>
</div>

<h3>汇总表</h3>

<div class="mc-orig-beach">

<table style="border: 0; margin:auto; border-collapse: separate;">
<tr>
<th scope="col">概念</th>
<th scope="col">符号</th>
<th scope="col">简单公式</th>
<th scope="col">示例单位</th>
</tr>
<tr>
<td style="text-align:right;"><b>时间</b></td>
<td style="text-align:center;">t</td>
<td style="text-align:center;"></td>
<td style="text-align:center;">s（秒）</td>
</tr>
<tr>
<td style="text-align:right;"><b>距离</b></td>
<td style="text-align:center;">s</td>
<td style="text-align:center;"></td>
<td style="text-align:center;">m（米）</td>
</tr>
<tr>
<td style="text-align:right;"><b>速度</b></td>
<td style="text-align:center;">v</td>
<td style="text-align:center;">距离 / 时间</td>
<td style="text-align:center;">m/s</td>
</tr>
<tr>
<td style="text-align:right;"><b>加速度</b></td>
<td style="text-align:center;">a</td>
<td style="text-align:center;">速度变化量 / 时间</td>
<td style="text-align:center;">m/s<sup>2</sup></td>
</tr>
</table>
</div>

<h2>时间、速度与距离</h2>

<p>我们可以从其中两个算出第三个。</p>
<div class="mc-orig-center"><img src="/images/physics/dist-vel-time-triangle.svg" alt="公式三角形：顶部是 s，底部是 v 和 t。" height="202" width="564"></div>
<p>看到这个三角形怎样告诉你该用哪个公式了吗？</p>

<div class="mc-orig-example">
<h3>例：一列火车以 50 m/s 的稳定速度（v）行驶 20 秒（t）。它走了多远？</h3>

<p>我们想算出距离</p>
<p>看着三角形，我们把 <b>s</b> 盖住。这样 <b>v</b> 和 <b>t</b> 就并排在一起，意思是相乘：</p>
<p class="mc-orig-center mc-orig-large">s = v × t</p>
<p class="mc-orig-center mc-orig-large">s = 50 m/s × 20 s<br>
= 1,000 米</p>
</div>

<div class="mc-orig-headsup">只有当速度是<b>稳定的</b>（不变的）时，这个三角形才管用。如果我们加速或减速，就不能简单地把最后的速度乘以时间。</div>
<div class="mc-orig-gap"></div>
<p>试着改变下面的图表：</p>

<div class="mc-mif-widget" data-mif-widget="deriv-integ"></div>

<h2>加速度</h2>

<h3>从加速度到速度</h3>

<p>知道了加速度，我们就能算出新的速度！要算出<b>速度变化量</b>，只要相乘：</p>
<p class="mc-orig-center mc-orig-larger"><b>速度变化量 = 加速度 × 时间</b></p>

<div class="mc-orig-example">
<h3><b>例：</b>你已经以 <b>10 m/s</b> 的速度骑车。你以 <b>2 m/s<sup>2</sup></b> 的加速度加速了 <b>3 秒</b>。</h3>

<ul>
<li>速度变化量是 2 × 3 = <b>6 m/s</b></li>
<li>你的新速度是 10 + 6 = <b>16 m/s</b></li>
</ul>
</div>

<h3>那距离呢？</h3>

<p>当我们加速时，因为越来越快，所以每一秒走过的距离都更多！当我们从静止（0 m/s）开始，就可以算出走过的距离：</p>
<p class="mc-orig-center mc-orig-larger"><b>距离 = ½ × 加速度 × 时间<sup>2</sup></b></p>
<div class="mc-orig-tip">
<div class="mc-orig-float-rt"><img src="/images/physics/dist-acc-graph.svg" height="133" width="254"></div>
<p>为什么有个 <b>½</b>？</p>
<p>因为我们从 0 开始，稳定地加速到最终速度，所以一路上的<i>平均</i>速度正好是最大速度的一半！</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">距离</div>
<div class="mc-orig-rt">= (½ × 加速度 × 时间) × 时间</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= ½ × 加速度 × 时间<sup>2</sup></div>
</div>

</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<h3><b>例：</b>一辆汽车从 0 开始，以 <b>4 m/s<sup>2</sup></b> 的加速度加速了 <b>5 秒</b>。</h3>

<div class="mc-orig-two">
<div class="mc-orig-lt">距离</div>
<div class="mc-orig-rt">= ½ × 加速度 × 时间<sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 0.5 × 4 m/s<sup>2</sup> × (5 s)<sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 0.5 × 4 m/s<sup>2</sup> × 25 s<sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= <b>50 米</b></div>
</div>

</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-fun">

<h3>不过，等等，还有更多！</h3>

<p>当<b>加速度</b>变化时会发生什么？那叫做 <b>Jerk</b>（或 Jolt，猛冲）！</p>
<p>当公交车司机猛踩刹车，或者电梯突然启动时，我们会感到「Jerk」。那就是加速度变化时被向前或向后甩出去的那种感觉。</p>
<p>工程师们非常努力地确保电梯和火车的「Jerk」很低，这样我们才不会觉得难受！</p>
<p>而且，物理学家也有幽默感。接下来几级的运动其实叫做：</p>
<ul>
<li><b>Snap</b></li>
<li><b>Crackle</b></li>
<li><b>Pop</b></li>
</ul>
<p>所以它们是：</p>
<p class="mc-orig-center mc-orig-larger">距离 &rarr; 速度 &rarr; 加速度 &rarr; Jerk &rarr; Snap &rarr; Crackle &rarr; Pop</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-center80" id="footnote">
<div class="mc-orig-float-rt"><img src="/images/measure/displace-distance.svg" alt="比较 A、B 两点之间：一条弯曲的路线表示距离，一条直箭头表示位移。" height="249" width="360"></div>

<h3>脚注</h3>

<p>* 在物理学中：</p>
<ul>
<li><b>距离</b>有方向时叫做<b>位移</b></li>
<li><b>速率</b>有方向时叫做<b>速度</b></li>
</ul>
<div style="clear: both;"></div>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="/topics/measurement/speed/">速率与速度</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/measure/speed-velocity.html" target="_blank" rel="noopener">原文↗</a></li>
<li><a href="https://www.mathsisfun.com/measure/metric-acceleration.html" target="_blank" rel="noopener">加速度</a></li>
<li><a href="/topics/measurement/">测量索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/measure/index.html" target="_blank" rel="noopener">原文↗</a></li>
<li><a href="/topics/physics/">物理索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/physics/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：「加速度」本站尚未收录，先打开数学乐原文。</p>
</div>
