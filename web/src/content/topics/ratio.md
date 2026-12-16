---
id: ratio
title: 比
faithful: true
seo_title: "比是什么？3:1 的读法、化简与缩放图文讲解"
section: numbers
chapter: ratio
category: 数
level: 小学高年级
summary: "比用来比较两个量：3 个蓝方块对 1 个黄方块，就写成 3 : 1。"
interaction: counting-line
interaction_note: 拖动数轴上的点，看两个数怎样保持同一个比。
examples:
  - question: "4 : 5 把两个数都乘以 2，比变成什么？"
    answer: "8 : 10"
    note: "4 × 2 : 5 × 2 = 8 : 10，比还是 4 : 5。"
  - question: 煎饼食谱用 3 杯面粉配 2 杯牛奶，做 4 倍量要用多少？
    answer: "12 杯面粉、8 杯牛奶"
    note: "3 × 4 : 2 × 4 = 12 : 8。"
  - question: 5 只小狗里 2 只男孩、3 只女孩，男孩与女孩的比是多少？
    answer: "2 : 3"
    note: "部分比部分；男孩与全部小狗的比则是 2 : 5。"
  - question: 一匹马高 1500 毫米、长 2000 毫米，按 1/10 画出来，高与长的比是多少？
    answer: "150 : 200"
    note: "1500 × 1/10 : 2000 × 1/10 = 150 : 200。"
exercises:
  - kind: concept
    question: "「3 : 1」表示什么意思？"
    options:
      - 3 个第一种东西对 1 个第二种东西
      - 第一种东西比第二种多 3 个
      - 第二种东西是第一种的 3 倍
    answer: 0
    hint: 比是在比较两种东西的数量关系。
    note: "3 : 1 就是每 3 个第一种东西，对应 1 个第二种东西。"
  - kind: calc
    question: "4 : 5 的两个数都乘以 2，新的比是多少？"
    options:
      - "8 : 10"
      - "6 : 7"
      - "4 : 10"
      - "2 : 2.5"
    answer: 0
    hint: 两个数要同时乘同一个值。
    note: "4 × 2 : 5 × 2 = 8 : 10，比没有变。"
  - kind: transfer
    question: 盒子里 2 个球是红球、3 个球是蓝球，红球与全部球的比是多少？
    options:
      - "2 : 5"
      - "2 : 3"
      - "3 : 5"
      - "3 : 2"
    answer: 0
    hint: 「部分比整体」用这一部分的数量，比上总数。
    note: "一共有 5 个球，所以红球比全部球是 2 : 5。"
checks:
  - label: 煎饼 4 倍量的面粉
    value: "3*4"
    expect: "12"
  - label: 煎饼 4 倍量的牛奶
    value: "2*4"
    expect: "8"
  - label: 男孩与女孩的比
    value: "2/(2+3)"
    expect: "0.4"
  - label: 女孩与全部小狗的比
    value: "3/5"
    expect: "0.6"
  - label: 马按 1/10 缩小的高
    value: "1500/10"
    expect: "150"
  - label: 马按 1/10 缩小的长
    value: "2000/10"
    expect: "200"
  - label: 艾莉与妈妈脚长身高比之差
    value: "21/133 - 24/152"
    expect: "0"
  - label: 国旗 20 英寸高对应的宽
    value: "20*3/2"
    expect: "30"
updated: "2026-12-16"
---

<p class="mc-orig-center mc-orig-larger">比用来<b>比较</b><b>数值</b>。</p>

<p>比告诉我们，一种东西有多少，是跟另一种东西相比。</p>
<p class="mc-orig-center"><img src="/images/numbers/ratio-3-1.svg" alt="三个蓝方块和一个黄方块" height="154" width="316"><br>
<span class="mc-orig-larger">3 个蓝方块对 1 个黄方块</span></p>
<p>比可以用不同的方式写出来：</p>

<table class="mc-orig-simple-table" style="border: 0; margin: auto;">
<tr>
<td style="text-align:right;"><span class="mc-orig-large">用「:」把两个数分开：</span></td>
<td style="width:20px;">&nbsp;</td>
<td style="text-align:center;"><span class="mc-orig-larger">3 : 1</span></td>
</tr>
<tr>
<td style="text-align:right;">&nbsp;</td>
<td>&nbsp;</td>
<td style="text-align:center;">&nbsp;</td>
</tr>
<tr>
<td style="text-align:right;"><span class="mc-orig-large">或者用「比」这个字：</span></td>
<td>&nbsp;</td>
<td style="text-align:center;"><span class="mc-orig-larger">3 比 1</span></td>
</tr>
<tr>
<td style="text-align:right;">&nbsp;</td>
<td>&nbsp;</td>
<td style="text-align:center;">&nbsp;</td>
</tr>
</table>

<p>它们的意思是一样的：每 3 个第一种东西，对应 1 个第二种东西。</p>
<p>比可以放大：</p>
<p class="mc-orig-center mc-orig-larger"><img src="/images/numbers/ratio-3-1b.svg" alt="六个蓝方块和两个黄方块，两两成组" height="234" width="316"><br>
这里的比同样是 <span class="mc-orig-larger">3 个蓝方块对 1 个黄方块，<br>
尽管方块更多了。</span></p>

<h3>自己试试看</h3>

<p>用下面的滑块做出不同的比，看看它们长什么样。</p>

<div class="mc-mif-widget" data-mif-widget="ratio-slider"></div>

<p>你能做出 5:2 的比吗？那 1:4 呢？</p>

<h2>运用比</h2>

<p>处理比的关键，是始终把两个数同时乘或除以同一个值。这样两个量之间的关系就保持不变。</p>

<div class="mc-orig-example">
<h3>例子：</h3>

<table class="mc-orig-simple-table" style="border: 0; margin: auto;">
<tr>
<td><p><b>4 : 5</b> 和 <b>4</b>×2<b> : 5</b>×2<b> = 8 : 10</b> 是一样的</p></td>
<td style="width:30px;">&nbsp;</td>
<td><img src="/images/numbers/ratio-times-2.svg" alt="4:5 乘以 2 就是 8:10" height="91" width="80"></td>
</tr>
</table>
</div>

<h3>食谱</h3>

<div class="mc-orig-example">
<p class="mc-orig-float-rt"><img src="/images/numbers/pancakes.jpg" alt="一叠浇了糖浆、放了黄油的煎饼" height="149" width="250"></p>

<h3>例子：一份煎饼食谱要用 3 杯面粉和 2 杯牛奶。</h3>

<p class="mc-orig-center">所以面粉和牛奶的比是 <b>3 : 2</b></p>
<p>要给很多人做煎饼，我们需要 4 倍的量，所以把两个数都乘以 4：</p>
<p class="mc-orig-center"><b>3</b>×4<b> : 2</b>×4<b> = 12 : 8</b></p>
<p><b>也就是说，要用 12 杯面粉和 8 杯牛奶</b>。</p>
<p>比还是一样的，所以煎饼应该一样好吃。</p>
</div>

<p>拖动这两个点，它们会保持同一个<b>比</b>：</p>

<div class="mc-mif-widget" data-mif-widget="ratio-line"></div>

<h2>「部分比部分」与「部分比整体」的比</h2>

<p>到目前为止的例子都是「部分比部分」（一部分跟另一部分比）。</p>
<p>但比也可以表示某一部分跟<b>整体</b>相比。</p>

<div class="mc-orig-example">
<h3>例子：有 5 只小狗，2 只是男孩，3 只是女孩</h3>

<p class="mc-orig-center"><img src="/images/art/sage-five-pups.svg" alt="五只小狗：两只戴蓝色项圈，三只戴粉色项圈" height="171" width="235"></p>
<p class="mc-orig-larger">部分比部分：</p>
<p class="mc-orig-center">男孩与女孩的比是 <span class="mc-orig-larger">2:3</span></p>
<p class="mc-orig-center">女孩与男孩的比是 <span class="mc-orig-larger">3:2</span></p>
<p class="mc-orig-larger">部分比整体：</p>
<p class="mc-orig-center">男孩与<b>全部</b>小狗的比是 <span class="mc-orig-larger">2:5</span>，也就是 <span class="mc-orig-f"><u>2</u><em>5</em></span></p>
<p class="mc-orig-center">女孩与<b>全部</b>小狗的比是 <span class="mc-orig-larger">3:5</span>，也就是 <span class="mc-orig-f"><u>3</u><em>5</em></span></p>
<div class="mc-orig-gap"></div>
</div>

<h2>自己试试看</h2>

<div class="mc-mif-widget" data-mif-widget="ratio-quiz"></div>

<h2>缩放</h2>

<p>我们可以用比把图纸放大或缩小（乘以或除以同一个数）。</p>

<div class="mc-orig-beach">
<table style="border: 0; margin: auto;">
<tr>
<td style="text-align:right;">
<p>印度国旗的高与宽的比是 <b>2:3</b></p>
<p>所以高度每有 <b>2</b>（英寸、米，什么单位都行），<br>
宽度就该有 <b>3</b>。</p></td>
<td><img src="/images/numbers/indian-flag.jpg" alt="印度国旗" height="77" width="116"></td>
</tr>
<tr>
<td colspan="2" style="text-align:right;">
<p class="mc-orig-center">如果我们把国旗做成 20 英寸高，宽就该是 30 英寸。</p>
<p class="mc-orig-center">如果我们把国旗做成 40 厘米高，宽就该是 60 厘米（仍然是 2:3 的比）</p></td>
</tr>
</table>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
<h3>例子：把马画成正常大小的 1/10，就要把所有尺寸都乘以 1/10</h3>

<p class="mc-orig-center"><img src="/images/numbers/scale-horse.svg" alt="一匹大马（1500 × 2000）和一匹按比例缩小的小马（150 × 200）" height="199" width="391"></p>
<p>这匹马在现实中高 1500 毫米、长 2000 毫米，所以它的<b>高与长</b>的比是</p>
<p class="mc-orig-center mc-orig-large">1500 : 2000</p>
<p><b>按正常大小的 1/10 画出来时，这个比是多少？</b></p>
<div class="mc-orig-two">
<div class="mc-orig-lt">1500 : 2000</div>
<div class="mc-orig-rt">= 1500<b> × 1/10</b> : 2000<b> × 1/10</b></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= <b>150 : 200</b></div>
</div>
</div>

<p>用这种方法，我们可以做任何想要的缩小或放大。</p>

<h2>脚太大？</h2>

<p class="mc-orig-float-lt"><img src="/images/numbers/allie-foot.jpg" alt="脚" height="124" width="220"></p>
<p>艾莉量了量自己的脚，发现它有 21 厘米长。然后她又量了妈妈的脚，是 24 厘米长。</p>
<p class="mc-orig-center"><i>「我的脚一定是太大了，都快赶上妈妈的脚长了！」</i></p>
<p>但后来她想到去量身高，发现自己高 133 厘米，妈妈高 152 厘米。</p>
<p>写成表格就是：</p>

<table class="mc-orig-simple-table" style="border: 0; margin: auto;">
<tr style="text-align:center;">
<td style="text-align:right; width:120px;">&nbsp;</td>
<td style="width:70px;">艾莉</td>
<td style="width:70px;">妈妈</td>
</tr>
<tr>
<td style="text-align:right;">脚长：</td>
<td style="text-align:right; width:70px;">21 厘米</td>
<td style="text-align:right; width:70px;">24 厘米</td>
</tr>
<tr>
<td style="text-align:right;">身高：</td>
<td style="text-align:right; width:70px;">133 厘米</td>
<td style="text-align:right; width:70px;">152 厘米</td>
</tr>
</table>

<p>「脚长与身高」的比写成分数形式是：</p>

<table class="mc-orig-simple-table" style="border: 0; margin: auto;">
<tr>
<td><span class="mc-orig-larger">艾莉：</span></td>
<td class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>21</u><em>133</em></span></td>
<td style="text-align:center; width:30px;">&nbsp;</td>
<td class="mc-orig-larger mc-orig-center">妈妈：</td>
<td class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>24</u><em>152</em></span></td>
</tr>
</table>

<p>我们可以像这样<a href="https://www.mathsisfun.com/simplifying-fractions.html" target="_blank" rel="noopener">化简</a>这两个分数：</p>

<table class="mc-orig-simple-table" style="border: 0; margin: auto;">
<tr>
<td><span class="mc-orig-larger">艾莉：</span></td>
<td class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>21/7</u><em>133/7</em></span></td>
<td style="text-align:center; width:30px;">&nbsp;</td>
<td class="mc-orig-larger mc-orig-center">妈妈：</td>
<td class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>24/8</u><em>152/8</em></span></td>
</tr>
</table>

<p>就得到这个（请检查一下算得对不对）：</p>

<table class="mc-orig-simple-table" style="border: 0; margin: auto;">
<tr>
<td><span class="mc-orig-larger">艾莉：</span></td>
<td class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>3</u><em>19</em></span></td>
<td style="text-align:center; width:30px;">&nbsp;</td>
<td class="mc-orig-larger mc-orig-center">妈妈：</td>
<td class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>3</u><em>19</em></span></td>
</tr>
</table>

<p><i>「哦！」</i>她说，<i>「这两个比是一样的。」</i></p>
<p><i>「所以我的脚只是跟我的身高相配，并不算太大。」</i></p>
<div class="mc-orig-gap"></div>

<h3>比与比率</h3>

<div class="mc-orig-tip"><b>比</b>比较的是同类的单位（比如 3 个红色对 2 个蓝色）。
<a href="https://www.mathsisfun.com/numbers/rates.html" target="_blank" rel="noopener">比率</a>比较的是不同的单位（比如千米每小时）。</div>

<h2>练习</h2>

<p>你可以通过<a href="https://www.mathsisfun.com/ratio2.html" target="_blank" rel="noopener">做一些巧克力脆饼</a>来练习比的技巧</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1709&amp;site=1&amp;qs=1709_1710_1711_1712_1713_1714_1715_1716_3603_3604" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1710&amp;site=1&amp;qs=1709_1710_1711_1712_1713_1714_1715_1716_3603_3604" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1711&amp;site=1&amp;qs=1709_1710_1711_1712_1713_1714_1715_1716_3603_3604" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1712&amp;site=1&amp;qs=1709_1710_1711_1712_1713_1714_1715_1716_3603_3604" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1713&amp;site=1&amp;qs=1709_1710_1711_1712_1713_1714_1715_1716_3603_3604" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1714&amp;site=1&amp;qs=1709_1710_1711_1712_1713_1714_1715_1716_3603_3604" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1715&amp;site=1&amp;qs=1709_1710_1711_1712_1713_1714_1715_1716_3603_3604" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1716&amp;site=1&amp;qs=1709_1710_1711_1712_1713_1714_1715_1716_3603_3604" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3603&amp;site=1&amp;qs=1709_1710_1711_1712_1713_1714_1715_1716_3603_3604" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3604&amp;site=1&amp;qs=1709_1710_1711_1712_1713_1714_1715_1716_3603_3604" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/proportions.html" target="_blank" rel="noopener">比例</a></li>
<li><a href="https://www.mathsisfun.com/percentage.html" target="_blank" rel="noopener">百分比</a></li>
<li><a href="https://www.mathsisfun.com/fractions.html" target="_blank" rel="noopener">分数</a></li>
<li><a href="https://www.mathsisfun.com/numbers/rates.html" target="_blank" rel="noopener">比率</a></li>
<li><a href="https://www.mathsisfun.com/numbers/golden-ratio.html" target="_blank" rel="noopener">黄金比例</a></li>
<li><a href="https://www.mathsisfun.com/ratio2.html" target="_blank" rel="noopener">比——做一些巧克力脆饼</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 6 项先打开数学乐原文；其中「比例」「百分比」「分数」本站已有对应主题页，可从课程目录进入。</p>
</div>
