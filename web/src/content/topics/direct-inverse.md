---
id: direct-inverse
title: 正比与反比
faithful: true
seo_title: "正比与反比：∝ 符号、比例常数与反平方图文讲解"
section: numbers
chapter: ratio
category: 数
level: 初中
summary: "正比：一个量增加时，另一个量以同样的速率增加；反比：一个值减少的速率与另一个值增加的速率相同。"
interaction: linear-function
interaction_note: 拖动滑块，看正比这条直线怎样随比例常数变化。
examples:
  - question: 你每小时挣 20 美元，工作 3 小时能得到多少？
    answer: "60 美元"
    note: "收入与工作时数成正比：20 × 3 = 60。"
  - question: y 与 x 成正比，x = 3 时 y = 15，比例常数是多少？
    answer: "5"
    note: "15 = k × 3，两边除以 3 得 k = 5，所以 y = 5x。"
  - question: 4 个人 3 小时能刷完栅栏，6 个人需要几小时？
    answer: "2 小时"
    note: "反比：n × t = 12，t = 12 / 6 = 2。"
  - question: 石头下落距离与时间平方成正比，2 秒落 19.6 米，3 秒落多少？
    answer: "44.1 米"
    note: "19.6 = k × 4 得 k = 4.9，d = 4.9 × 9 = 44.1。"
exercises:
  - kind: concept
    question: 「正比」是什么意思？
    options:
      - 一个量增加时，另一个量以同样的速率增加
      - 一个量增加时，另一个量减少
      - 两个量永远相等
    answer: 0
    hint: 正比是「同增同减、同速率」。
    note: "正比：一个量增加时，另一个量以同样的速率增加。"
  - kind: calc
    question: y = 5x，当 x = 9 时 y 是多少？
    options:
      - "45"
      - "14"
      - "9"
      - "0.4"
    answer: 0
    hint: 把 x = 9 代入 y = 5x。
    note: "y = 5 × 9 = 45。"
  - kind: transfer
    question: 4 个人 3 小时刷完栅栏；12 个人需要几小时？
    options:
      - "1 小时"
      - "9 小时"
      - "3 小时"
      - "2 小时"
    answer: 0
    hint: 人数与时间成反比，人数 × 小时数保持不变。
    note: "n × t = 12，t = 12 / 12 = 1 小时。"
checks:
  - label: 时薪 20 美元工作 3 小时的收入
    value: "20*3"
    expect: "60"
  - label: 比例常数
    value: "15/3"
    expect: "5"
  - label: y = 5x 当 x = 9 时的 y
    value: "5*9"
    expect: "45"
  - label: y = 2 时 x = 2/5
    value: "2/5"
    expect: "0.4"
  - label: 刷栅栏的比例常数
    value: "3*4"
    expect: "12"
  - label: 6 个人刷栅栏的小时数
    value: "12/6"
    expect: "2"
  - label: 半小时刷完需要的人数
    value: "12/(1/2)"
    expect: "24"
  - label: 石头下落的比例常数
    value: "19.6/4"
    expect: "4.9"
  - label: 3 秒下落的距离
    value: "4.9*9"
    expect: "44.1"
  - label: 2 米处亮度是 1 米处的几分之几
    value: "1/4"
    expect: "0.25"
updated: "2026-12-16"
---

<p class="mc-orig-float-lt"><img src="/images/algebra/proportional-dogs.jpg" alt="一只小狗和一只大狗并排坐着，表示比例尺" height="104" width="203"></p>
<p class="mc-orig-large"><br>
正比：一个量增加时，另一个量以同样的速率增加。</p>
<div style="clear:both"></div>

<table class="mc-orig-simple-table" style="border: 0; margin: auto;">
<tr>
<td class="mc-orig-huge"><span class="mc-orig-times">∝</span></td>
<td style="width:20px;">&nbsp;</td>
<td><span class="mc-orig-center">「正比」</span>的符号是 <span class="mc-orig-large">∝</span><br>
（不要把它和<a href="https://www.mathsisfun.com/numbers/infinity.html" target="_blank" rel="noopener">无穷大</a>的符号 <span class="mc-orig-large">∞</span> 弄混）</td>
</tr>
</table>
<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<h3>例子：你每小时挣 20 美元</h3>

<p>你挣多少与工作多少小时<b>成正比</b></p>
<p>工作更多小时，得到更多报酬；这就是正比。</p>
<p>可以写成：</p>
<p class="mc-orig-center mc-orig-larger">收入 <span class="mc-orig-times">∝</span> 工作时数</p>
<ul>
<li>如果你工作 2 小时，得到 40 美元</li>
<li>如果你工作 3 小时，得到 60 美元</li>
<li>以此类推……</li>
</ul>
</div>

<h2>比例常数</h2>

<p>「比例常数」是把两个量联系起来的那个值</p>

<div class="mc-orig-example">
<h3>例子：你每小时挣 20 美元（续）</h3>

<p>比例常数是 <b>20</b>，因为：</p>
<p class="mc-orig-center mc-orig-larger">收入 = <span class="mc-orig-hilite">20</span> × 工作时数</p>
</div>

<p>这可以写成：</p>
<p class="mc-orig-center mc-orig-larger">y = kx</p>
<p class="mc-orig-center">其中 <b>k</b> 是比例常数</p>

<div class="mc-orig-example">
<h3>例子：y 与 x 成正比，当 x=3 时 y=15。<br>
比例常数是多少？</h3>

<p>它们成正比，所以：</p>
<div class="mc-orig-so"> y = kx</div>
<p>代入已知的（y=15 和 x=3）：</p>
<div class="mc-orig-so"> 15 = k × 3</div>
<p>解出来（两边同时除以 3）：</p>
<div class="mc-orig-so"> 15/3 = k × 3/3</div>
<div class="mc-orig-so"> 5 = k × 1</div>
<div class="mc-orig-so"> k = 5</div>
<p>比例常数是 5：</p>
<p class="mc-orig-center mc-orig-larger">y = 5x</p>
</div>

<p>知道了<span class="mc-orig-center">比例常数</span>，我们就能回答别的问题</p>

<div class="mc-orig-example">
<h3>例子：（续）</h3>

<p>当 x = 9 时，y 是多少？</p>
<div class="mc-orig-so">y = 5 × 9 = 45<br>
</div>
<p>当 y = 2 时，x 是多少？</p>
<div class="mc-orig-so">2 = 5x<br>
</div>
<div class="mc-orig-so">x = 2/5 = 0.4<br>
</div>
</div>

<h2><span class="mc-orig-center">反比</span></h2>

<table class="mc-orig-simple-table" style="border: 0; margin: auto;">
<tr>
<td>&nbsp;</td>
<td class="mc-orig-large"><b>反比</b>：当一个值<b>减少</b>的速率与另一个值<b>增加</b>的速率相同时。</td>
</tr>
</table>

<div class="mc-orig-example">
<h3>例子：速度与行程时间</h3>

<p>速度与行程时间成<span class="mc-orig-center">反比</span>，因为我们走得越快，时间就越短。</p>
<ul>
<li>速度上升，行程时间下降</li>
<li>速度下降，行程时间上升</li>
</ul>
</div>
<div class="mc-orig-two"> <span class="mc-orig-lt">这个：</span><span class="mc-orig-rt">y 与 x 成反比</span> <span class="mc-orig-lt">等同于：</span><span class="mc-orig-rt">y 与 <span class="mc-orig-hilite">1/x</span> <span class="mc-orig-hilite">成正比</span></span> <span class="mc-orig-lt">可以写成：</span><span class="mc-orig-rt">y = <span class="mc-orig-f"><u>k</u><em>x</em></span></span>
</div>
<div class="mc-orig-gap"></div>

<div class="mc-orig-example"><img src="/images/algebra/fence.jpg" alt="正在被刷成蓝色的木栅栏" class="mc-orig-float-rt" height="112" width="150">
<h3>例子：4 个人能在 3 小时内刷完一道栅栏。<br>
<br>
6 个人刷需要多长时间？<br>
<br>
（假设每个人工作速度相同）</h3>

<p>这是一个反比例：</p>
<ul>
<li>人数增加，刷完的时间减少</li>
<li>人数减少，刷完的时间增加</li>
</ul>
<p>我们可以用：</p>
<p class="mc-orig-center mc-orig-larger">t = k/n</p>
<p>其中：</p>
<ul>
<li>t = 小时数</li>
<li>k = 比例常数</li>
<li>n = 人数</li>
</ul>
<p>「4 个人能在 3 小时内刷完栅栏」意思是当 n = 4 时 t = 3</p>
<div class="mc-orig-so"> 3 = k/4</div>
<div class="mc-orig-so"> 3 × 4 = k × 4 / 4</div>
<div class="mc-orig-so"> 12 = k</div>
<div class="mc-orig-so"> k = 12</div>
<p>所以现在我们知道：</p>
<div class="mc-orig-so"><span class="mc-orig-center mc-orig-larger">t = 12/n</span></div>
<p>而当 n = 6 时：</p>
<div class="mc-orig-so"><span class="mc-orig-center mc-orig-larger">t = 12/6 = 2 小时</span></div>
<p>所以 6 个人要花 2 小时刷完栅栏。</p>
<div class="mc-orig-gap"></div>

<h3>半小时内完成这项工作需要多少人？</h3>

<div class="mc-orig-so"><span class="mc-orig-f"><u>1</u><em>2</em></span> = 12/n</div>
<div class="mc-orig-so">n = 12 / <span class="mc-orig-f"><u>1</u><em>2</em></span> = 24
</div>
<p>所以需要 24 个人才能在半小时内完成。<br>
（假设他们不会互相挡路！）</p>
</div>

<div class="mc-orig-gap"></div>

<h2><span class="mc-orig-center">与……</span>成正比</h2>

<p>也可以与平方、立方、指数或其他函数成正比！</p>

<div class="mc-orig-example">
<h3>例子：与 x<sup>2</sup> 成正比</h3> <img src="/images/algebra/stone.jpg" alt="下落的圆形石头" class="mc-orig-float-lt" height="75" width="70">

<p>一块石头从高塔顶部落下。</p>
<p>它下落的距离与下落时间的<b>平方成正比</b>。</p>
<p>石头在 2 秒后下落了 19.6 米，3 秒后会下落多远？</p>
<div class="mc-orig-gap"></div>
<p>我们可以用：</p>
<p class="mc-orig-center mc-orig-larger">d = kt<sup>2</sup></p>
<p>其中：</p>
<ul>
<li>d 是下落的距离，</li>
<li>t 是下落的时间</li>
</ul>
<div class="mc-orig-gap"></div>
<p>当 d = 19.6 时 t = 2</p>
<div class="mc-orig-so"> 19.6 = k × 2<sup>2</sup></div>
<div class="mc-orig-so"> 19.6 = 4k</div>
<div class="mc-orig-so"> k = 4.9</div>
<p>所以现在我们知道：</p>
<p class="mc-orig-center mc-orig-larger">d = 4.9t<sup>2</sup></p>
<p>而当 t = 3 时：</p>
<div class="mc-orig-so"> d = 4.9 × 3<sup>2</sup></div>
<div class="mc-orig-so"> d = 44.1</div>
<p>所以 3 秒后它下落了 44.1 米。</p>
</div>

<h2>反平方</h2>

<p class="mc-orig-float-lt"><img src="/images/algebra/proportion-inverse-square.svg" alt="反平方曲线图，显示 y 随 x 增大而迅速减小" height="178" width="316"></p>
<p class="mc-orig-large"><b>反平方</b>：当一个值随着另一个值的<b>平方</b>而<b>减少</b>时。</p>
<div style="clear:both"></div>

<div class="mc-orig-example">
<h3>例子：光与距离</h3>

<p>我们离光源越远，光就越暗。</p>
<p class="mc-orig-center" style="margin:-25px 0 -25px -40px;"><img src="/images/physics/inverse-square-law.svg" alt="反平方定律" height="265" width="480"></p>
<p>事实上，亮度按距离的<b>平方</b>减少。因为光向所有方向散开。</p>
<p>所以 1 米处亮度为「1」，在 2 米处就只有「0.25」（距离变成两倍，亮度只剩四分之一），以此类推。</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=8943&amp;site=1&amp;qs=8943_8945_8947_8948_8951_8952_7005_8064_8065_8067_8072" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8945&amp;site=1&amp;qs=8943_8945_8947_8948_8951_8952_7005_8064_8065_8067_8072" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8947&amp;site=1&amp;qs=8943_8945_8947_8948_8951_8952_7005_8064_8065_8067_8072" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8948&amp;site=1&amp;qs=8943_8945_8947_8948_8951_8952_7005_8064_8065_8067_8072" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8951&amp;site=1&amp;qs=8943_8945_8947_8948_8951_8952_7005_8064_8065_8067_8072" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8952&amp;site=1&amp;qs=8943_8945_8947_8948_8951_8952_7005_8064_8065_8067_8072" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=7005&amp;site=1&amp;qs=8943_8945_8947_8948_8951_8952_7005_8064_8065_8067_8072" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8064&amp;site=1&amp;qs=8943_8945_8947_8948_8951_8952_7005_8064_8065_8067_8072" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8065&amp;site=1&amp;qs=8943_8945_8947_8948_8951_8952_7005_8064_8065_8067_8072" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8067&amp;site=1&amp;qs=8943_8945_8947_8948_8951_8952_7005_8064_8065_8067_8072" target="_blank" rel="noopener">问题10&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=8072&amp;site=1&amp;qs=8943_8945_8947_8948_8951_8952_7005_8064_8065_8067_8072" target="_blank" rel="noopener">问题11&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/proportions.html" target="_blank" rel="noopener">比例</a></li>
<li><a href="https://www.mathsisfun.com/numbers/ratio.html" target="_blank" rel="noopener">比</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 3 项先打开数学乐原文；其中「比例」「比」本站已有对应主题页，可从课程目录进入。</p>
</div>
