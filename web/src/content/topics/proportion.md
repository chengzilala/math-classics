---
id: proportion
title: 比例
faithful: true
seo_title: "比例是什么？两个比相等、交叉相乘与百分比的图文讲解"
section: numbers
chapter: ratio
category: 数
level: 小学高年级
summary: 比例说的是两个比（或分数）大小相等：1/3 等于 2/6，所以它们成比例。
interaction: percent-bar
interaction_note: 拖动滑块，看看部分与整体怎样写成比例。
examples:
  - question: 20 米绳子重 1 千克，40 米重多少？
    answer: 2 千克
    note: 长度与重量成比例：40 是 20 的 2 倍，重量也是 2 倍。
  - question: 狗身长 42、头长与身长比为 10/20，头长画多少？
    answer: 21
    note: ?/42 = 10/20，交叉相乘再除以第三个数：(42 × 10) / 20 = 21。
  - question: 160 的 25% 是多少？
    answer: 40
    note: 部分/160 = 25/100，部分 = (160 × 25) / 100 = 40。
  - question: 手机售价 150 美元，是原价的 80%，原价多少？
    answer: 187.50 美元
    note: 150/整体 = 80/100，整体 = (150 × 100) / 80 = 187.50。
exercises:
  - kind: concept
    question: 两个比「成比例」是什么意思？
    options:
      - 两个比的大小相等
      - 两个比相加
      - 两个比都很大
    answer: 0
    hint: 成比例说的就是两个比（或分数）相等。
    note: 比如 1/3 和 2/6 大小相等，它们就成比例。
  - kind: calc
    question: 如果 ?/42 = 10/20，那么 ? 是多少？
    options:
      - 21
      - 20
      - 10
      - 84
    answer: 0
    hint: 把已知的两个对角相乘，再除以第三个数：(42 × 10) / 20。
    note: (42 × 10) / 20 = 420 / 20 = 21。
  - kind: transfer
    question: 12 美元是 80 美元的百分之几？
    options:
      - 15%
      - 12%
      - 80%
      - 6.7%
    answer: 0
    hint: 12/80 = 百分比/100，交叉相乘后除以 80。
    note: (12 × 100) / 80 = 15，所以是 15%。
checks:
  - label: 绳子 40 米重
    value: "(40/20)*1"
    expect: "2"
  - label: 绳子 200 米重
    value: "(200/20)*1"
    expect: "10"
  - label: 画狗头
    value: "(42*10)/20"
    expect: "21"
  - label: 160 的 25%
    value: "(160*25)/100"
    expect: "40"
  - label: 12 是 80 的百分之几
    value: "(12*100)/80"
    expect: "15"
  - label: 手机原价
    value: "(150*100)/80"
    expect: "187.5"
  - label: 混凝土里 12 桶石子配的水泥
    value: "12*1/6"
    expect: "2"
  - label: 混凝土里 12 桶石子配的沙子
    value: "12*2/6"
    expect: "4"
updated: "2026-12-16"
---

<p>比例说的是两个<a href="https://www.mathsisfun.com/numbers/ratio.html" target="_blank" rel="noopener">比</a>（或分数）<b>大小相等</b>。</p>

<div class="mc-orig-example">
<h3>例子：</h3>

<p class="mc-orig-center"><img src="/images/algebra/proportion.svg" alt="两个圆：一个把 3 份里的 1 份涂色，另一个把 6 份里的 2 份涂色，表示它们相等。" height="88" width="360"></p>

<p>我们看到 <b>3 份里的 1 份</b> 等于 <b>6 份里的 2 份</b></p>
<p>两个比是一样的，所以它们成比例。</p>
</div>

<div class="mc-orig-example">
<h3>例子：绳子</h3>

<p>一根绳子的<b>长度</b>和<b>重量</b>成比例。</p>
<p>当 <b>20 米</b>长的绳子重 <b>1 千克</b>时：</p>
<ul>
<li><b>40 米</b>这样的绳子重 <b>2 千克</b></li>
<li><b>200 米</b>这样的绳子重 <b>10 千克</b></li>
<li>以此类推</li>
</ul>
<p class="mc-orig-center"><img src="/images/algebra/proportional-rope.svg" alt="两根绳子的比较：20 米重 1 千克，40 米重 2 千克。" height="134" width="320"></p>
<p>所以：</p>
<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>20</u><em>1</em></span> = <span class="mc-orig-f"><u>40</u><em>2</em></span></p>
</div>

<h3>尺寸</h3>

<p class="mc-orig-float-rt"><img src="/images/algebra/proportion-1a.gif" alt="两幅大小不同的狗的图，头与身体的比分别是 10 比 20 和 15 比 30。" height="184" width="261"></p>

<p>当形状「成比例」时，它们的相对大小是一样的。</p>
<p>这里我们看到，两幅图里头长与身长的比是一样的。</p>
<p>所以它们是<b>成比例的</b>。</p>
<p>把头画得太长或太短都会很难看！</p>

<div class="mc-orig-example">
<h3>例子：<a href="https://www.mathsisfun.com/geometry/paper-sizes.html" target="_blank" rel="noopener">国际纸张尺寸</a>（比如 A3、A4、A5 等）都有相同的比例：</h3>

<p class="mc-orig-center"><img src="/images/geometry/paper-size-resize.svg" alt="纸张尺寸按比例缩放" height="223" width="487"></p>
<p>所以任何图画或文档都能缩放到适合任何一张纸。非常巧妙。</p>
</div>

<h2>运用比例</h2>

<p>现在，我们怎么用它呢？</p>

<div class="mc-orig-example">
<h3>例子：你想画出狗的头……它该画多长？</h3>

<p class="mc-orig-center"><img src="/images/algebra/proportion-2.gif" alt="一幅狗的图：身长 42，头长未知，用问号标出。" height="146" width="242"></p>
<p>让我们借用上面的 10/20 这个比来写出比例：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>?</u><em>42</em></span> = <span class="mc-orig-f"><u>10</u><em>20</em></span></p>
<p>现在我们用一种特别的方法来解它：</p>
<p class="mc-orig-center"><img src="/images/algebra/proportion-3.svg" alt="示意图：两个分数的分子与分母之间画着交叉相乘的箭头。" height="68" width="189"></p>
<p class="mc-orig-center mc-orig-larger">把已知的两个对角相乘，<br>
再除以第三个数</p>
<p>就得到：</p>
<p class="mc-orig-center mc-orig-large">? = (42 × 10) / 20<br>
= 420 / 20<br>
= <b>21</b></p>
<p>所以你应该把狗头画成 <b>21</b> 长。</p>
</div>

<div class="mc-orig-gap"></div>

<h2>用比例解百分比</h2>

<p>百分比其实就是一个比！说「25%」其实是在说「每 100 里有 25」：</p>
<p class="mc-orig-center mc-orig-large">25% = <span class="mc-orig-f"><u>25</u><em>100</em></span></p>
<p>我们可以用比例来解决涉及百分比的问题。</p>
<p>窍门是把已知的东西放进这个形式里：</p>
<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>部分</u><em>整体</em></span> = <span class="mc-orig-f"><u>百分比</u><em>100</em></span></p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<h3>例子：160 的 25% 是多少？</h3>

<p>百分比是 25，整体是 160，我们要找的是「部分」：</p>
<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>部分</u><em>160</em></span> = <span class="mc-orig-f"><u>25</u><em>100</em></span></p>
<p>把已知的两个对角相乘，再除以第三个数：</p>
<p class="mc-orig-center"><img src="/images/algebra/proportion-6.svg" alt="部分/160 = 25/100" height="68" width="219"></p>
<p class="mc-orig-center mc-orig-large">部分 = (160 × 25) / 100<br>
= 4000 / 100<br>
= <b>40</b></p>
<p><b>答案：160 的 25% 是 40。</b></p>
<div class="mc-orig-gap"></div>

<p>注意：也可以先做除法来解，像这样：</p>
<p class="mc-orig-center mc-orig-large">部分 = 160 × (25 / 100)<br>
= 160 × 0.25<br>
= <b>40</b></p>
<p>两种方法都可以。</p>
</div>

<p>我们也可以求百分比：</p>

<div class="mc-orig-example">
<h3>例子：12 美元是 80 美元的百分之几？</h3>

<p>填进已知的东西：</p>
<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>$12</u><em>$80</em></span> = <span class="mc-orig-f"><u>百分比</u><em>100</em></span></p>
<p>把已知的两个对角相乘，再除以第三个数。这一次已知的两个对角是左上和右下：</p>
<p class="mc-orig-center"><img src="/images/algebra/proportion-7.svg" alt="$12/$80 = 百分比/100" height="66" width="245"></p>
<p class="mc-orig-center mc-orig-large">百分比 = ($12 × 100) / $80<br>
= 1200 / 80<br>
= <b>15%</b></p>
<p>答案：12 美元是 80 美元的 <b>15%</b></p>
</div>

<p>或者求整体：</p>

<div class="mc-orig-example">
<h3>例子：一部手机的售价是 150 美元，这只是原价的 80%。原价是多少？</h3>

<p>填进已知的东西：</p>
<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>$150</u><em>整体</em></span> = <span class="mc-orig-f"><u>80</u><em>100</em></span></p>
<p>把已知的两个对角相乘，再除以第三个数：</p>
<p class="mc-orig-center"><img src="/images/algebra/proportion-8.svg" alt="$150/整体 = 80/100" height="63" width="236"></p>
<p class="mc-orig-center mc-orig-large">整体 = ($150 × 100) / 80<br>
= 15000 / 80<br>
= <b>187.50</b></p>
<p>答案：手机的原价是 <b>187.50 美元</b></p>
</div>

<h2>用比例解三角形</h2>

<p>我们可以用比例来解相似三角形。</p>

<div class="mc-orig-example">
<h3>例子：树有多高？</h3>

<p>Sam 试过梯子、卷尺、绳子以及各种各样别的东西，但还是算不出那棵树有多高。</p>
<p class="mc-orig-float-rt"><img src="/images/algebra/proportion-4.jpg" alt="比例 树" height="198" width="273"></p>
<p>但后来 Sam 想到一个聪明的办法……相似三角形！</p>
<p>Sam 量了一根棍子和它的影子（以米为单位），也量了树的影子，这是他得到的结果：</p>
<div style="clear:both"></div>

<p class="mc-orig-float-rt"><img src="/images/algebra/proportion-5.gif" alt="表示一棵树和一根棍子及各自高度与影长的直角三角形。" height="143" width="222"></p>
<p>现在 Sam 画出两个三角形的草图，并写下两个三角形的「高比长」：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>高：</u><em>影长：</em></span> <span class="mc-orig-f"><u>h</u><em>2.9 米</em></span> = <span class="mc-orig-f"><u>2.4 米</u><em>1.3 米</em></span></p>
<p>把已知的两个对角相乘，再除以第三个数：</p>
<p class="mc-orig-center mc-orig-large">h = (2.9 × 2.4) / 1.3<br>
= 6.96 / 1.3<br>
= <b>5.4 米</b>（精确到 0.1）</p>
<p><b>答案：树高 5.4 米。</b></p>
<p>他连梯子都不需要！</p>
</div>

<p>「高」也可以放在下面，只要两个比里它都在下面就行，像这样：</p>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/algebra/proportion-5.gif" alt="表示一棵树和一根棍子及各自高度与影长的直角三角形。" height="143" width="222"></p>
<p>我们试试「影长比高」这个比：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>影长：</u><em>高：</em></span> <span class="mc-orig-f"><u>2.9 米</u><em>h</em></span> = <span class="mc-orig-f"><u>1.3 米</u><em>2.4 米</em></span></p>
<p>把已知的两个对角相乘，再除以第三个数：</p>
<p class="mc-orig-center mc-orig-large">h = (2.9 × 2.4) / 1.3<br>
= 6.96 / 1.3<br>
= <b>5.4 米</b>（精确到 0.1）</p>
<p><b>这和前面的计算一样。</b></p>
</div>

<h2>一个「具体」的例子</h2>

<p>比可以<b>不止两个数</b>！</p>
<p>例如，混凝土是由水泥、沙子、石子和水混合而成的。</p>
<p class="mc-orig-float-lt"><img src="/images/numbers/concrete-pouring.jpg" alt="混凝土浇筑" height="150" width="200"></p>
<p>水泥、沙子和石子的典型配比写成比，例如 <span class="mc-orig-large">1:2:6</span>。</p>
<p>我们可以把所有数值乘以同一个数，而比仍然不变。</p>
<p class="mc-orig-center mc-orig-large">10:20:60 与 1:2:6 是一样的</p>
<p>所以当我们用 10 桶水泥时，就应该用 20 桶沙子和 60 桶石子。</p>

<div class="mc-orig-example">
<h3>例子：你刚把 12 桶石子倒进搅拌机，要配成 <span class="mc-orig-large">1:2:6</span> 的混合料，该加多少水泥和多少沙子？</h3>

<p>我们把它列成表格会更清楚：</p>

<table class="mc-orig-table-plain">
<tr>
<th scope="col">&nbsp;</th>
<th scope="col">水泥</th>
<th scope="col">沙子</th>
<th scope="col">石子</th>
</tr>
<tr>
<th scope="col">需要的比：</th>
<td class="mc-orig-large">1</td>
<td class="mc-orig-large">2</td>
<td class="mc-orig-large">6</td>
</tr>
<tr>
<th scope="col">你有的：</th>
<td class="mc-orig-large bga1">&nbsp;</td>
<td class="mc-orig-large bga1">&nbsp;</td>
<td class="mc-orig-large">12</td>
</tr>
</table>

<p>你有 12 桶石子，但比里写的是 6。</p>
<p>没关系，你的石子正好是比里那个数的两倍……所以为了保持这个比，<b>每一样</b>都需要两倍。</p>
<p>解法如下：</p>

<table class="mc-orig-table-plain">
<tr>
<th scope="col">&nbsp;</th>
<th scope="col">水泥</th>
<th scope="col">沙子</th>
<th scope="col">石子</th>
</tr>
<tr>
<th scope="col">需要的比：</th>
<td class="mc-orig-large">1</td>
<td class="mc-orig-large">2</td>
<td class="mc-orig-large">6</td>
</tr>
<tr>
<th scope="col">你有的：</th>
<td class="mc-orig-large bga1">2</td>
<td class="mc-orig-large bga1">4</td>
<td class="mc-orig-large">12</td>
</tr>
</table>

<p>而 2:4:12 这个比与 1:2:6 是一样的（因为它们表示的<i><b>相对</b></i>大小相同）</p>
<p>所以答案是：加 2 桶水泥和 4 桶沙子。<i>（你还需要水和大量的搅拌……）</i></p>
</div>

<div class="mc-orig-center80">
<p>为什么它们是一样的比？因为 <b>1:2:6</b> 这个比说的是：</p>
<ul>
<li><i>沙子是水泥的两倍（<span class="mc-orig-hilite">1</span>:<span class="mc-orig-hilite">2</span>:6）</i></li>
<li><i>石子是水泥的 6 倍（<span class="mc-orig-hilite">1</span>:2:<span class="mc-orig-hilite">6</span>）</i></li>
</ul>
<p>在我们的混合料里：</p>
<ul>
<li><i>沙子是水泥的两倍（<span class="mc-orig-hilite">2</span>:<span class="mc-orig-hilite">4</span>:12）</i></li>
<li><i>石子是水泥的 6 倍（<span class="mc-orig-hilite">2</span>:4:<span class="mc-orig-hilite">12</span>）</i></li>
</ul>
<p>所以应该刚刚好！</p>
</div>

<p>这就是比的好处。你可以把数量放大或缩小，只要<b>相对</b>大小一样，比就一样。</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=5674&amp;site=1&amp;qs=5674_5676_5678_5680_5682_5684_5686_5688_5690_5692" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5676&amp;site=1&amp;qs=5674_5676_5678_5680_5682_5684_5686_5688_5690_5692" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5678&amp;site=1&amp;qs=5674_5676_5678_5680_5682_5684_5686_5688_5690_5692" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5680&amp;site=1&amp;qs=5674_5676_5678_5680_5682_5684_5686_5688_5690_5692" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5682&amp;site=1&amp;qs=5674_5676_5678_5680_5682_5684_5686_5688_5690_5692" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5684&amp;site=1&amp;qs=5674_5676_5678_5680_5682_5684_5686_5688_5690_5692" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5686&amp;site=1&amp;qs=5674_5676_5678_5680_5682_5684_5686_5688_5690_5692" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5688&amp;site=1&amp;qs=5674_5676_5678_5680_5682_5684_5686_5688_5690_5692" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5690&amp;site=1&amp;qs=5674_5676_5678_5680_5682_5684_5686_5688_5690_5692" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=5692&amp;site=1&amp;qs=5674_5676_5678_5680_5682_5684_5686_5688_5690_5692" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/numbers/ratio.html" target="_blank" rel="noopener">比</a></li>
<li><a href="https://www.mathsisfun.com/algebra/directly-inversely-proportional.html" target="_blank" rel="noopener">正比与反比</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 3 项先打开数学乐原文；其中「比」「正比与反比」本站已有对应主题页，可从课程目录进入。</p>
</div>
