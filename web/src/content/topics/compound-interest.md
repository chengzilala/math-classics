---
id: compound-interest
title: 复利
faithful: true
seo_title: "复利：公式、现值与期数计算（FV = PV × (1+r)^n）"
section: money
chapter: money-basics
category: 钱
level: 初中
summary: "复利先算第一个周期的利息、加到总额上，再算下一个周期的利息；基本公式是 FV = PV × (1+r)^n。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "$1,000 按 10% 复利，5 年后是多少？"
    answer: "$1,610.51"
    note: "$1,000 × 1.10⁵ = $1,610.51。"
  - question: "$1,000 按 10% 复利，15 年后是多少？"
    answer: "$4,177.25"
    note: "把 n 改成 15：$1,000 × 1.10¹⁵ = $4,177.25。"
  - question: "想在 5 年后得到 $2,000，年利率 10%，现在要存多少？"
    answer: "$1,241.84"
    note: "PV = FV / (1+r)^n = $2,000 / 1.10⁵ ≈ $1,241.84。"
exercises:
  - kind: concept
    question: "复利和单利的主要区别是什么？"
    options:
      - "复利把每期利息加到总额上，下一期对更大的金额算利息"
      - "复利每年只按原本金算利息"
      - "复利不收利息"
      - "复利只借一年"
    answer: 0
    hint: "复利是「利息的利息」。"
    note: "复利先把利息加到总额上，再对新的总额算下一期利息。"
  - kind: calc
    question: "$1,000 按 10% 复利，5 年后是多少？"
    options:
      - "$1,610.51"
      - "$1,500.00"
      - "$1,100.00"
      - "$2,000.00"
    answer: 0
    hint: "用 FV = PV × (1+r)^n。"
    note: "$1,000 × 1.10⁵ = $1,610.51。"
  - kind: transfer
    question: "想在 5 年后得到 $2,000，年利率 10%，现在要投资多少？"
    options:
      - "$1,241.84"
      - "$1,000.00"
      - "$2,000.00"
      - "$1,610.51"
    answer: 0
    hint: "把公式倒过来：PV = FV / (1+r)^n。"
    note: "$2,000 ÷ 1.10⁵ ≈ $1,241.84。"
checks:
  - label: "$1,000 按 10% 复利 5 年后：$1,000 × 1.10^5"
    value: "1000*1.10**5"
    expect: 1610.51
  - label: "$1,000 按 10% 复利 15 年后：$1,000 × 1.10^15"
    value: "1000*(11/10)**15"
    expect: "4177248169415651/1000000000000"
  - label: "$1,000 按 6% 复利 5 年后：$1,000 × 1.06^5"
    value: "1000*(53/50)**5"
    expect: "1338.2255776"
  - label: "5 年后 $2,000 的现值：$2,000 ÷ 1.10^5"
    value: "2000/(11/10)**5"
    expect: "200000000/161051"
updated: "2026-12-17"
---

<p class="mc-orig-center"><i>你可能想先读<a href="https://www.mathsisfun.com/money/interest.html" target="_blank" rel="noopener">利息入门</a></i></p>
<p>用复利时，我们先算出第一个周期的利息，把它加到总额上，<b>然后</b>再算下一个周期的利息，依此类推……像这样：</p>
<div class="mc-orig-center"><img src="/images/money/interest-compound-flow.svg" alt="复利：$1000，10%=$100，$1100，10%=$110，$1210，10%=$121，依此类推" style="max-width:100%" height="65" width="473"></div>
<p>它会像这样越长越快：</p>
<p class="mc-orig-center"><img src="/images/money/compound-graph-10.svg" alt="复利图象：10% 利率 7 年" height="225" width="407"></p>
<p>这是 5 年、利率 10% 的计算过程：</p>
<div class="mc-orig-beach">
<table class="mc-orig-center">
<tr>
<th style="width: 18%" scope="col"><div class="mc-orig-center">年份</div></th>
<th style="width: 18%" scope="col"><div class="mc-orig-center">年初借款</div></th>
<th style="width: 41%" scope="col"><div class="mc-orig-center">利息</div></th>
<th style="width: 23%" scope="col"><div class="mc-orig-center">年末借款</div></th>
</tr>
<tr>
<td style="width: 18%"><div class="mc-orig-center">0（现在）</div></td>
<td style="width: 18%"><div class="mc-orig-center">$1,000.00</div></td>
<td style="width: 41%"><div class="mc-orig-center">($1,000.00 × 10% <em>=</em> ) <b>$100.00</b></div></td>
<td style="width: 23%"><div class="mc-orig-center">$1,100.00</div></td>
</tr>
<tr>
<td style="width: 18%"><div class="mc-orig-center">1</div></td>
<td style="width: 18%"><div class="mc-orig-center">$1,100.00</div></td>
<td style="width: 41%"><div class="mc-orig-center">($1,100.00 × 10% <em>=</em> ) <b>$110.00</b></div></td>
<td style="width: 23%"><div class="mc-orig-center">$1,210.00</div></td>
</tr>
<tr>
<td style="width: 18%"><div class="mc-orig-center">2</div></td>
<td style="width: 18%"><div class="mc-orig-center">$1,210.00</div></td>
<td style="width: 41%"><div class="mc-orig-center">($1,210.00 × 10% <em>=</em> ) <b>$121.00</b></div></td>
<td style="width: 23%"><div class="mc-orig-center">$1,331.00</div></td>
</tr>
<tr>
<td style="width: 18%"><div class="mc-orig-center">3</div></td>
<td style="width: 18%"><div class="mc-orig-center">$1,331.00</div></td>
<td style="width: 41%"><div class="mc-orig-center">($1,331.00 × 10% <em>=</em> ) <b>$133.10</b></div></td>
<td style="width: 23%"><div class="mc-orig-center">$1,464.10</div></td>
</tr>
<tr>
<td style="width: 18%"><div class="mc-orig-center">4</div></td>
<td style="width: 18%"><div class="mc-orig-center">$1,464.10</div></td>
<td style="width: 41%"><div class="mc-orig-center">($1,464.10 × 10% <em>=</em> ) <b>$146.41</b></div></td>
<td style="width: 23%"><div class="mc-orig-center">$1,610.51</div></td>
</tr>
<tr>
<td style="width: 18%"><div class="mc-orig-center">5</div></td>
<td style="width: 18%"><div class="mc-orig-center">$1,610.51</div></td>
<td style="width: 41%"><div class="mc-orig-center"></div></td>
<td style="width: 23%"><div class="mc-orig-center"></div></td>
</tr>
</table>
</div>

<p>这些计算是一步一步做的：</p>
<ol>
<li>算出利息（= 「年初借款」× 利率）</li>
<li>把利息加到「年初借款」上，就得到这一年的「年末借款」</li>
<li>这一年的「年末借款」就是<b>下一年</b>的「年初借款」</li>
</ol>
<p>工作很简单，但计算量很大。</p>
<p class="mc-orig-large">不过还有更快的方法，用一些巧妙的数学。</p>

<h2>列一个公式</h2>

<p>让我们先只看第一年，给上面的过程列个公式：</p>
<p class="mc-orig-center">$1,000.00 + ($1,000.00 × 10%) <em>=</em> <b>$1,100.00</b></p>
<p>我们可以把它重新整理成这样：</p>
<p class="mc-orig-center"><img src="/images/money/interest-compound1.svg" alt="复利一步步推导" height="151" width="342"></p><br>

<p class="mc-orig-center mc-orig-large">所以，加上 10% 的利息，就等于乘以 1.10</p>
<p class="mc-orig-center mc-orig-large"><img src="/images/money/pct-to-mult.svg" alt="百分数化为乘数" height="76" width="68"></p>
<div class="mc-orig-two">
<div class="mc-orig-lt">所以这个：</div>
<div class="mc-orig-rt">$1,000 + ($1,000 x 10%) <em>=</em> $1,000 + $100 <em>=</em> <b>$1,100</b></div>
<div class="mc-orig-lt">和这个是一样的：</div>
<div class="mc-orig-rt">$1,000 × 1.10 <em>=</em> <b>$1,100</b></div>
</div>

<div class="mc-orig-def">
<p>注：利率除以 100 就化成了小数：</p>
<p class="mc-orig-center"><b>10% <em>=</em> 10/100 <em>=</em> 0.10</b></p>
<p>想了解更多可以读<a href="https://www.mathsisfun.com/percentage.html" target="_blank" rel="noopener">百分数</a>，实际做的时候只要把小数点移 2 位，像这样：</p>
<p class="mc-orig-center">10% → 1.0 → <b>0.10</b></p>
<p>或者这样：</p>
<p class="mc-orig-center">6% → 0.6 → <b>0.06</b></p>
</div>

<p>结果就是，我们可以一步算完一年：</p>
<div class="mc-orig-center mc-orig-larger">把「年初借款」乘以 (1 + 利率)，就得到「年末借款」</div>

<p>现在，神奇的地方来了……</p>
<p class="mc-orig-center mc-orig-larger">……同一个公式对任何一年都适用！</p>
<ul class="mc-orig-disc">
<li>下一年可以这样算：<b>$1,100 × 1.10 <em>=</em> $1,210</b></li>
<li>然后继续算再下一年：<b>$1,210 × 1.10 <em>=</em> $1,331</b></li>
<li>依此类推……</li>
</ul>
<p>所以它就是这样工作的：</p>
<p class="mc-orig-center"><img src="/images/money/interest-compound-flow2.svg" alt="复利：$1000 ×1.1 $1100 ×1.1 $1210 ×1.1 …" style="max-width:100%" height="32" width="473"><br></p>
<p class="mc-orig-large">事实上，只要<b>连乘 5 次</b>，就能从开头直接跳到第 5 年：</p>
<p class="mc-orig-center mc-orig-large">$1,000 × 1.10 × 1.10 × 1.10 × 1.10 × 1.10 <em>=</em> <b>$1,610.51</b></p>
<p>而一连串乘法可以用<a href="https://www.mathsisfun.com/exponent.html" target="_blank" rel="noopener">指数（乘方）</a>来表示，像这样：</p>
<div class="mc-orig-center mc-orig-larger">$1,000 × 1.10<sup class="mc-orig-fgb4">5</sup> <em>=</em> $1,610.51</div>
<p class="mc-orig-center">这一下子就算出了上面表格里的<b>所有计算</b>。哇。</p>

<h2>公式</h2>

<p>我们一直用真实的例子，不过让我们<b>用字母代替数字</b>，把它变得更一般：</p>
<p class="mc-orig-center"><img src="/images/money/fv-formula.svg" alt="PV × (1+r)^n = FV" height="120" width="355"></p>
<p>（这和上面一样，只是 PV <em>=</em> $1,000，r <em>=</em> 0.10，n <em>=</em> 5，FV <em>=</em> $1,610.51）</p>
<p>把「FV」写在前面就是这样：</p>
<div class="mc-orig-def">
<p class="mc-orig-center"><span class="mc-orig-larger">FV <em>=</em> PV × (1+r)<sup>n</sup></span></p>
<p class="mc-orig-center">其中 <b>FV</b> <em>=</em> 终值<br>
<b>PV</b> <em>=</em> 现值<br>
<b>r</b> <em>=</em> 年利率<br>
<b>n</b> <em>=</em> 期数</p>
<div class="mc-orig-float-lt"><img src="/images/style/lightbulb.png" alt="灯泡" height="75" width="75"></div>
<p><i>这是复利的基本公式。<br>
记住它，因为它非常有用。</i></p>
</div>

<h3>例子</h3>

<p>来几个例子……<br>
如果贷款借了 <b>15 年</b>呢？把「n」的值这样改一下：</p>
<div class="mc-orig-center mc-orig-larger">$1,000 × 1.10<sup class="mc-orig-fgb4">15</sup> <em>=</em> $4,177.25</div>
<p>……如果贷款只借 5 年，但利率只有 6% 呢？像这样：</p>
<div class="mc-orig-center mc-orig-larger">$1,000 × 1.06<sup class="mc-orig-fgb4">5</sup> <em>=</em> $1,338.23</div>

<table style="border: 0; margin:auto;">
<tr>
<td style="text-align:right;">看到我们是怎么把 6% 放到它该在的位置上了吗：</td>
<td><img src="/images/money/percent-add.svg" alt="6% 变成 1.06" height="86" width="51"></td>
</tr>
</table>
<p>……如果贷款借 20 年、利率 8% 呢？轮到你算了！</p>

<div class="mc-orig-center mc-orig-larger">$1,000 × …… = …… ？</div>

<h2>「倒过来」算现值</h2>

<p>假设你的目标是 5 年后有 $2,000。你能拿到 10% 的利率，那么<b>一开始应该存多少</b>？</p>
<p class="mc-orig-center">换句话说，你知道终值，<b>想求出现值</b>。</p>
<p>我们知道，把现值（PV）<b>乘以</b> <span class="mc-orig-larger">(1+r)<sup>n</sup></span> 就得到终值（FV），所以我们可以<b>除以</b>它倒着算，像这样：</p>
<p class="mc-orig-center"><img src="/images/money/pv-vs-fv.svg" alt="现值与终值" height="109" width="229"></p>
<p>所以公式是：</p>
<p class="mc-orig-center mc-orig-larger">PV <em>=</em> <span class="mc-orig-intbl"><em>FV</em><strong>(1+r)<sup>n</sup> </strong></span></p>
<p>现在可以算出答案了：</p>
<div class="mc-orig-two">
<span class="mc-orig-lt">PV <em>=</em></span><span class="mc-orig-rt"> <span class="mc-orig-intbl"><em>$2,000</em><strong>(1+0.10)<sup>5</sup> </strong></span> </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> <span class="mc-orig-intbl"><em>$2,000</em><strong>1.61051</strong></span> </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> $1,241.84</span></div>
<p>换句话说，现在投资 $1,241.84，按 10% 投资 5 年，就会增长到 $2,000。</p>

<div class="mc-orig-example">
<h3><b>另一个例子：</b>现在要投资多少，才能在 10 年后以 8% 的利率得到 $10,000？</h3>

<div class="mc-orig-two">
<span class="mc-orig-lt">PV <em>=</em></span><span class="mc-orig-rt"> <span class="mc-orig-intbl"><em>$10,000</em><strong>(1+0.08)<sup>10</sup> </strong></span> </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> <span class="mc-orig-intbl"><em>$10,000</em><strong>2.1589</strong></span> </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> $4,631.93</span></div>
<p>所以，按 8% 投资 10 年，<b>$4,631.93</b> 会增长到 $10,000</p>
</div>

<h2>复利周期</h2>

<p>复利不总是按年算，也可以按月、按天等等。<b>但如果不是按年，就应该说明！</b></p>

<div class="mc-orig-example">
<h3>例：你借了 $1,000、借 12 个月，写着「<b>每月 1%</b>」，要还多少？</h3>

<p>直接用终值公式，把「n」当作月数：</p>
<div class="mc-orig-two">
<span class="mc-orig-lt">FV <em>=</em></span><span class="mc-orig-rt"> PV × (1+r)<sup>n</sup> </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> $1,000 × (1.01)<sup>12</sup> </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> $1,000 × 1.12683 </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> <b>$1,126.83</b>（要还）</span></div>

</div>

<p>还有一种情况：年利率不变，但<i>一年之内复利<b>多次</b></i>，这叫做<a href="https://www.mathsisfun.com/money/compound-interest-periodic.html" target="_blank" rel="noopener">周期复利</a>。</p>

<div class="mc-orig-example">
<h3>例：6% 的利息，按「<b>每月复利</b>」算，不是每月 6%，而是每月 0.5%（6% 除以 12 个月），是这样算的：</h3>

<div class="mc-orig-two">
<span class="mc-orig-lt">FV <em>=</em></span><span class="mc-orig-rt"> PV × (1+r/n)<sup>n</sup> </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> $1,000 × (1 + 6%/12)<sup>12</sup> </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> $1,000 × (1 + 0.5%)<sup>12</sup> </span> <span class="mc-orig-lt">=</span><span class="mc-orig-rt"> $1,000 × (1.005)<sup>12</sup> </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> $1,000 × 1.06168... </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> <b>$1,061.68</b>（要还）</span></div>

</div>

<p>这相当于一整年 <b>6.168%</b> 的利率<i>（$1,000 涨到了 $1,061.68）</i>。</p>
<p>所以要注意搞清楚它到底是什么意思！</p>

<h2>APR（年百分率）</h2>

<p class="mc-orig-float-rt"><img src="/images/money/home-load-ad.gif" alt="住房贷款广告" height="89" width="122"><br>
<i>这个广告看起来是 6.25%，<br>
但<b>实际是 6.335%</b></i></p>
<p>因为贷款广告很容易让人糊涂（有时是故意的！），所以常常用「<b>APR</b>」。</p>
<p><b>APR</b> 的意思是「<i><b>Annual Percentage Rate</b></i>（年百分率）」：它表示你一整年实际要付多少（包括复利、费用等等）。</p>
<p>下面是一些例子：</p>

<div class="mc-orig-example">
<p>例 1：「<b>每月 1%</b>」实际上相当于 <b>12.683% 的 APR</b>（如果没有费用）<b>。</b></p>
</div>

<div class="mc-orig-example">
<p>例 2：「<b>6% 利息、每月复利</b>」相当于 <b>6.168%</b> 的 <b>APR</b>（如果没有费用）<b>。</b></p>
</div>
<p>如果你在货比三家，就问 APR。</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-fun">
<h3>休息一下！</h3>

<p>到目前为止，我们看了用 <span class="mc-orig-larger">(1+r)<sup>n</sup></span> 从现值（PV）算到终值（FV），再倒回去算，还有贷款里可能出现的一些棘手情况。</p>
<p>在往下看两个话题之前，现在正好休息一下：</p>
<ul>
<li>如果知道 PV、FV 和期数，怎么算<b>利率</b></li>
<li>如果知道 PV、FV 和利率，怎么算<b>期数</b></li>
</ul>
</div>

<h2>算利率</h2>

<p>如果知道现值、终值和有多少期，我们就能算利率。</p>

<div class="mc-orig-example">
<h3>例：你有 $1,000，想让它 5 年后长到 $2,000，需要多少<b>利率</b>？</h3>

<p>公式是：</p>
<p class="mc-orig-center mc-orig-larger">r <em>=</em> ( FV / PV )<sup>1/n</sup> &minus; 1</p>
<div class="mc-orig-gap"></div>
<p class="mc-orig-float-lt"><img src="/images/money/calculator-exponent.gif" alt="计算器的乘方键" height="85" width="106"></p>
<p><i>注：小小的「1/n」是一个<a href="https://www.mathsisfun.com/algebra/exponent-fractional.html" target="_blank" rel="noopener">分数指数</a>，先算出 1/n，再把它当作计算器上的指数。</i></p>
<p><i>比如 2<sup>0.2</sup> 的输入方式是 <b>2, 「x^y」, 0, ., 2, <em>=</em></b></i></p>
<p>现在把数值「代入」，就能得到结果：</p>
<div class="mc-orig-two">
<span class="mc-orig-lt">r <em>=</em></span><span class="mc-orig-rt"> ( $2,000 / $1,000 )<sup>1/5</sup> &minus; 1 </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> (2)<sup>0.2</sup> &minus; 1 </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> 1.1487 &minus; 1 </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> 0.1487</span></div>

</div>

<p>0.1487 写成百分数是 <b>14.87%</b>，</p>
<p>所以你需要 <b>14.87%</b> 的利率，才能在 5 年内把 $1,000 变成 $2,000。</p>

<div class="mc-orig-example">
<h3><b>另一个例子：</b>要多高的利率，才能在 20 年内把 $1,000 变成 $5,000？</h3>

<div class="mc-orig-two">
<span class="mc-orig-lt">r <em>=</em></span><span class="mc-orig-rt"> ( $5,000 / $1,000 )<sup>1/20</sup> &minus; 1 </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> (5)<sup>0.05</sup> &minus; 1 </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> 1.0838 &minus; 1 </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> 0.0838</span></div>
<p>0.0838 写成百分数是 <b>8.38%</b>。</p>
<p>所以 <b>8.38%</b> 能在 20 年内把 $1,000 变成 $5,000。</p>
</div>

<h2>算要多少期</h2>

<p>如果知道终值、现值和利率，我们就能算要多少期。</p>

<div class="mc-orig-example">
<h3>例：你想知道按 10% 的利率，把 $1,000 变成 $2,000 需要多少期。</h3>

<p>这是公式（注意：它用的是自然对数函数 <i><b>ln</b></i>）：</p>
<p class="mc-orig-center mc-orig-large">n <em>=</em> <i>ln</i>(FV / PV) / <i>ln</i>(1 + r)</p>
<div class="mc-orig-float-lt"><img src="/images/money/calculator-ln.gif" alt="计算器的 ln 键" height="87" width="107"></div>
<p><i>「<i><b>ln</b></i>」函数应该在好一点的计算器上都有。</i></p>
<p><i>你也可以用 <i><b>log</b></i>，只是不要把两者混着用。</i></p>
<p>总之，我们来把数值「代入」：</p>
<div class="mc-orig-two">
<span class="mc-orig-lt">n <em>=</em></span><span class="mc-orig-rt"> ln( $2,000/$1,000 ) / ln( 1 + 0.10 ) </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> ln(2)/ln(1.10) </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> 0.69315/0.09531 </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> 7.27</span></div>
<p>真神奇！按 10% 的利率，把 $1,000 变成 $2,000 需要 <b>7.27 年</b>。</p>
</div>

<div class="mc-orig-example">
<h3>例：按 5% 的利率，把 $1,000 变成 $10,000 需要多少年？</h3>

<div class="mc-orig-two">
<span class="mc-orig-lt">n <em>=</em></span><span class="mc-orig-rt"> ln( $10,000/$1,000 ) / ln( 1 + 0.05 ) </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> ln(10)/ln(1.05) </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> 2.3026/0.04879 </span><span class="mc-orig-lt">=</span><span class="mc-orig-rt"> 47.19</span></div>
<p>47 年！但我们说的是 10 倍的增长，而且利率只有 5%。</p>
</div>

<div class="mc-orig-gap"></div>

<table style="border: 0; margin:auto;">
<tr>
<td><a href="https://www.mathsisfun.com/money/compound-interest-calculator.html" target="_blank" rel="noopener"><img src="/images/money/comp-interest-calc-thumb.gif" alt="复利计算器" height="142" width="150"></a></td>
<td>&nbsp;</td>
<td>

<h2>计算器</h2>

<p>我还做了一个使用这些公式的<a href="https://www.mathsisfun.com/money/compound-interest-calculator.html" target="_blank" rel="noopener">复利计算器</a>。</p></td>
</tr>
</table>

<h2>小结</h2>

<p>复利的基本公式是：</p>
<p class="mc-orig-center mc-orig-larger">FV <em>=</em> PV (1+r)<sup>n</sup></p>
<p>它求出的是<b>终值</b>，其中：</p>
<ul>
<li>FV <em>=</em> 终值，</li>
<li>PV <em>=</em> 现值，</li>
<li>r <em>=</em> 利率（用小数表示），以及</li>
<li>n <em>=</em> 期数</li>
</ul>
<p>通过重新整理这个公式<i>（见<a href="https://www.mathsisfun.com/money/compound-interest-derivation.html" target="_blank" rel="noopener">复利公式的推导</a>）</i>，只要知道其中三个，就能求出任意一个：</p>
<div class="mc-orig-dotpoint">
<p>知道终值、利率和期数时，求<b>现值</b>：</p>
<div class="mc-orig-center mc-orig-larger">PV <em>=</em> <span class="mc-orig-intbl"><em>FV</em><strong>(1+r)<sup>n</sup> </strong></span></div>
</div>

<div class="mc-orig-dotpoint">
<p>知道现值、终值和期数时，求<b>利率</b>：</p>
<div class="mc-orig-center mc-orig-larger">r <em>=</em> (FV/PV)<sup>(1/n)</sup> &minus; 1</div>
</div>

<div class="mc-orig-dotpoint">
<p>知道现值、终值和利率时，求<b>期数</b>（注意：<i><b>ln</b></i> 是<a href="https://www.mathsisfun.com/algebra/logarithms.html" target="_blank" rel="noopener">对数</a>函数）：</p>
<div class="mc-orig-center mc-orig-larger">n <em>=</em> <span class="mc-orig-intbl"><em><i>ln</i>(FV / PV)</em><strong><i>ln</i>(1 + r)</strong></span></div>
</div>

<h2>年金</h2>

<p>我们已经讲了随着时间的推移，一笔钱会变成什么样……但如果是一<b>系列</b>的金额，比如<b>定期还贷</b>或<b>每年投资</b>呢？这在<a href="https://www.mathsisfun.com/money/annuities.html" target="_blank" rel="noopener">年金</a>这个话题里讲。</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=2294&amp;site=1&amp;qs=2294_2295_2296_2297_2298_2299_2300_2301_2302_2303" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2295&amp;site=1&amp;qs=2294_2295_2296_2297_2298_2299_2300_2301_2302_2303" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2296&amp;site=1&amp;qs=2294_2295_2296_2297_2298_2299_2300_2301_2302_2303" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2297&amp;site=1&amp;qs=2294_2295_2296_2297_2298_2299_2300_2301_2302_2303" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2298&amp;site=1&amp;qs=2294_2295_2296_2297_2298_2299_2300_2301_2302_2303" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2299&amp;site=1&amp;qs=2294_2295_2296_2297_2298_2299_2300_2301_2302_2303" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2300&amp;site=1&amp;qs=2294_2295_2296_2297_2298_2299_2300_2301_2302_2303" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2301&amp;site=1&amp;qs=2294_2295_2296_2297_2298_2299_2300_2301_2302_2303" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2302&amp;site=1&amp;qs=2294_2295_2296_2297_2298_2299_2300_2301_2302_2303" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2303&amp;site=1&amp;qs=2294_2295_2296_2297_2298_2299_2300_2301_2302_2303" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="/topics/money/">钱索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/money/index.html" target="_blank" rel="noopener">原文↗</a></li>
<li><a href="/topics/money/simple-interest/">利息入门</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/money/interest.html" target="_blank" rel="noopener">原文↗</a></li>
<li><a href="https://www.mathsisfun.com/money/investment-graph.html" target="_blank" rel="noopener">投资图象</a></li>
<li><a href="https://www.mathsisfun.com/money/compound-interest-calculator.html" target="_blank" rel="noopener">复利计算器</a></li>
<li><a href="https://www.mathsisfun.com/money/compound-interest-derivation.html" target="_blank" rel="noopener">复利公式推导</a></li>
<li><a href="https://www.mathsisfun.com/money/compound-interest-periodic.html" target="_blank" rel="noopener">复利：周期复利</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：「投资图象」「复利计算器」「复利公式推导」「周期复利」本站尚未收录，先打开数学乐原文。</p>
</div>
