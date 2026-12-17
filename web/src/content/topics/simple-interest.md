---
id: simple-interest
title: 单利
faithful: true
seo_title: "利息入门：单利、复利与利息的计算"
section: money
chapter: money-basics
category: 钱
level: 初中
summary: "利息是为了使用钱而支付的钱；单利每年支付同样多的利息，公式是 I = Prt。"
interaction: stats-chart
interaction_note: "拖动 P、r 滑块，比较单利与复利曲线。"
examples:
  - question: "借 $1,000，年利率 10%，借 1 年的利息是多少？"
    answer: "$100"
    note: "$1,000 × 10% = $100。"
  - question: "借 $1,000，单利 10%，5 年要还多少？"
    answer: "$1,500"
    note: "利息 $1,000 × 10% × 5 = $500，加上本金 $1,000。"
  - question: "Jan 借 $3,000，4 年，年利率 5%，利息是多少？"
    answer: "$600"
    note: "I = Prt = $3,000 × 0.05 × 4 = $600。"
exercises:
  - kind: concept
    question: "「利息」指的是什么？"
    options:
      - "为了使用钱而支付的钱"
      - "银行免费送的钱"
      - "借出去的本金"
      - "存款的总额"
    answer: 0
    hint: "原页开头直接给出了定义。"
    note: "利息是为了使用钱而支付的钱，可以用百分数或金额表示。"
  - kind: calc
    question: "借 $1,000，年利率 10%，借 1 年要付多少利息？"
    options:
      - "$100"
      - "$10"
      - "$1,000"
      - "$110"
    answer: 0
    hint: "$1,000 × 10% = ？"
    note: "$1,000 × 10% = $100。"
  - kind: transfer
    question: "借 $1,000，单利 6%，7 年的利息是多少？"
    options:
      - "$420"
      - "$60"
      - "$1,420"
      - "$700"
    answer: 0
    hint: "利息 = $1,000 × 6% × 7。"
    note: "$1,000 × 6% × 7 = $420；加上本金共需还 $1,420。"
checks:
  - label: "借 $1,000、年利率 10%、1 年的利息"
    value: "1000*0.10*1"
    expect: 100
  - label: "借 $1,000、单利 10%、5 年的利息"
    value: "1000*0.10*5"
    expect: 500
  - label: "Jan 的利息：$3,000 × 5% × 4 年"
    value: "3000*0.05*4"
    expect: 600
  - label: "5 年复利后要还的总额：$1,000 × 1.10^5"
    value: "1000*1.10**5"
    expect: 1610.51
updated: "2026-12-17"
---

<p class="mc-orig-center"><i>利息：为了使用钱而支付的钱。<br>
它可以用百分数表示，也可以用一笔钱的多少来表示。</i></p>
<div class="mc-orig-tip">
<h3>借钱不是免费的</h3>
<p>人们总能给钱找到用处，所以<b>借钱是要花钱的</b>。</p>
</div>

<h2>借钱要花多少钱？</h2>

<p>这取决于你向谁借、什么时候借、借多久，以及借多少。</p>
<p>不过他们通常是这么收费的：</p>
<table style="border: 0; margin:auto;">
<tr>
<td class="mc-orig-larger"><img src="/images/numbers/percent-sign.svg" alt="百分号" height="49" width="53"></td>
<td>
<div class="mc-orig-center mc-orig-large">按所借金额的<a href="https://www.mathsisfun.com/percentage.html" target="_blank" rel="noopener">百分比</a>（每年）</div></td>
<td class="mc-orig-larger"><img src="/images/numbers/percent-sign.svg" alt="百分号" height="49" width="53"></td>
</tr>
<tr>
<td colspan="3">
<div class="mc-orig-center mc-orig-large">这叫做<b>利息<br>
</b></div></td>
</tr>
</table>

<p><br></p>

<div class="mc-orig-example">
<h3>例：向银行借 $1,000</h3>

<p class="mc-orig-float-lt"><img src="/images/money/bank.jpg" alt="带柱子的古典银行建筑" height="77" width="100"></p>
<p>Alex 想借 $1,000。当地银行说「<i><b>10% 利息</b></i>」。那么借这 $1,000 一年要花：</p>
<p class="mc-orig-center mc-orig-large"><b>$1,000 × 10% = $100</b></p>
</div>

<div class="mc-orig-words">
<p>在这个例子里：</p>
<ul>
<li><b>利息</b>是 $100</li>
<li><b>利率</b>是 10%（不过人们常常只说<b>10% 利息</b>，不说<b>利率</b>）</li>
</ul>
</div>

<div class="mc-orig-sep"></div>

<div class="mc-orig-headsup">
<h3><b>百分数化成小数</b></h3>

<p>在公式里使用百分数时，我们先把百分数化成小数：</p>
<div class="mc-orig-box-row">
<div class="mc-orig-box">1% = 0.01</div>&nbsp;
<div class="mc-orig-box">5% = 0.05</div>&nbsp;
<div class="mc-orig-box">10% = 0.10</div>&nbsp;
<div class="mc-orig-box">15% = 0.15</div>
</div>

<p>因为「percent」的意思是「每 100」，所以 10% 其实就是 <span class="mc-orig-f"><u>10</u><em>100</em></span> = 0.10。</p>
<p class="mc-orig-center"><i>（如果用「10」而不是 0.10，答案会大 100 倍！）</i></p>
</div>

<h3>还钱</h3>

<p>Alex 一年后还得<b>还掉</b>原来的 $1,000，所以事情是这样的：</p>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/money/interest1.svg" alt="今天 Alex 拿到 $1000，明年 Alex 还 $1000 加 $100 利息" style="max-width:100%" height="130" width="348"></td>
<td rowspan="2"><img src="/images/money/coin-stack-add.jpg" alt="硬币堆起来" height="140" width="106"></td>
</tr>
<tr>
<td><b>Alex 借了 $1,000，但要还 $1,100</b></td>
</tr>
</table>

<h3 class="mc-orig-center">这就是利息的意思……为使用这笔钱而付钱。</h3><br>

<div class="mc-orig-info">
<p>注：这个例子是按整年借的简单贷款，但银行往往要求每月还款，而且还会收额外费用！</p>
</div>

<h2>词语</h2>

<p>借钱时有一些专门的词，如下图所示：</p>
<p class="mc-orig-center"><img src="/images/money/loan-words.svg" alt="流程图：银行是贷款人，把本金交给借款人 Alex，Alex 偿还利息" style="max-width:100%" height="156" width="463"></p>
<p class="mc-orig-center">Alex 是<b>借款人</b>，银行是<b>贷款人</b></p>
<p class="mc-orig-center">这笔贷款的本金是 $1,000</p>
<p class="mc-orig-center">利息是 $100</p>
<div class="mc-orig-words">「Interest」这个词重要的部分是 <i>Inter-</i>，意思是 <i>之间</i>（在 <i>interior</i> 和 <i>interval</i> 这类词里也能看到 <i>inter-</i>），因为利息发生在借款开始和结束之间。</div>

<h2>超过一年……</h2>

<p>如果 Alex 想借 2 年呢？</p>

<h3>单利</h3>

<p>如果银行收的是「单利」，那么 Alex 只需为多出来的一年再付 10%。</p>
<p class="mc-orig-center"><img src="/images/money/interest2s.svg" alt="今天 Alex 拿到 $1000，2 年后 Alex 还 $1000 加 $200 利息" style="max-width:100%" height="129" width="522"><br>
Alex 支付的利息 = ($1,000 × 10%) × 2 年 = $200</p>
<p>单利就是这样算的……每年支付同样多的利息。</p>

<div class="mc-orig-example">
<h3>例：Alex 借 $1,000，借 5 年，单利 10%：</h3>

<p>&#149; 利息 = $1,000 × 10% × 5 年 = $500<br>
&#149; 再加上 $1,000 的本金，Alex 5 年后需要还 $1,500</p>
</div>

<div class="mc-orig-example">
<h3>例：Alex 借 $1,000，借 7 年，单利 6%：</h3>

<p>&#149; 利息 = $1,000 × 6% × 7 年 = $420<br>
&#149; 再加上 $1,000 的本金，Alex 7 年后需要还 $1,420</p>
</div>

<p>单利有一个公式：</p>
<div class="mc-orig-def">
<p class="mc-orig-center mc-orig-larger">I = Prt</p>
<div class="mc-orig-where">其中：</div>
<ul>
<li>I = 利息</li>
<li>P = 借的金额（称为「本金」）</li>
<li>r = 利率（用小数表示）</li>
<li>t = 时间</li>
</ul>
</div>

<p>像这样：</p>

<div class="mc-orig-example">
<h3>例：Jan 借了 $3,000，借 4 年，利率 5%，利息是多少？</h3>

<table style="border: 0; margin:auto;">
<tr>
<td>I =</td>
<td>Prt</td>
</tr>
<tr>
<td>I =</td>
<td>$3,000 × 5% × 4 年</td>
</tr>
<tr>
<td>I =</td>
<td>$3000 × 0.05 × 4</td>
</tr>
<tr>
<td>I =</td>
<td><span class="mc-orig-larger">$600</span></td>
</tr>
</table>

</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-info">
<p>单利是学习基础的好方法，但在现实世界里，银行几乎<b>总是</b>用<b>复利</b>：</p>
</div>

<h3>复利</h3>

<p>银行会说：「如果你一年后先全部还给我，然后我再借给你，那么第二年我借给你的就是<b>$1,100</b>！所以我要多收一点利息」：</p>
<p class="mc-orig-center"><img src="/images/money/interest2c.svg" alt="今天 Alex 拿到 $1000，明年 $1100，第 2 年 Alex 还 $1000 加（$100+$110）利息" style="max-width:100%" height="240" width="439"></p>
<p class="mc-orig-center">而 Alex 第二年付的利息是 <b>$110</b>，不只是 $100。</p>
<p class="mc-orig-center"><b>因为 Alex 付的是 $1,100 的 10%，而不只是 $1,000 的 10%</b></p>
<p class="mc-orig-indent50px">这看起来可能不公平……但想象一下，是<b>你</b>把钱借给 Alex。一年后你会想：<i>「Alex 现在欠我 $1,100，还在用我的钱，我应该多收一点利息！」</i></p>
<p>所以这就是计算利息的通常做法。它叫做<b>复利</b>。</p>
<p>用<b>复利</b>时，我们先算出第一个周期的利息，把它加到总额上，<b>然后</b>再算下一个周期的利息，依此类推……像这样：</p>
<p class="mc-orig-center"><img src="/images/money/interest-compound-flow.svg" alt="复利：$1000，10%=$100，$1100，10%=$110，$1210，10%=$121，依此类推" style="max-width:100%" height="65" width="473"></p>
<p>这就像是「利息的利息」：一年后 Alex 欠了 $100 利息，银行把这看作另一笔贷款，也要对它收利息。</p>
<p>过了几年它就会变得很大。这是一笔 5 年期贷款的情况：</p>
<table style="border: 0; margin:auto;">
<tr>
<th scope="col"><div class="mc-orig-center">年份</div></th>
<th scope="col"><div class="mc-orig-center">年初借款</div></th>
<th scope="col"><div class="mc-orig-center">利息</div></th>
<th scope="col"><div class="mc-orig-center">年末借款</div></th>
</tr>
<tr>
<td><div class="mc-orig-center">0（现在）</div></td>
<td><div class="mc-orig-center">$1,000.00</div></td>
<td><div class="mc-orig-center">($1,000.00 × 10% = ) <b>$100.00</b></div></td>
<td><div class="mc-orig-center">$1,100.00</div></td>
</tr>
<tr>
<td><div class="mc-orig-center">1</div></td>
<td><div class="mc-orig-center">$1,100.00</div></td>
<td><div class="mc-orig-center">($1,100.00 × 10% = ) <b>$110.00</b></div></td>
<td><div class="mc-orig-center">$1,210.00</div></td>
</tr>
<tr>
<td><div class="mc-orig-center">2</div></td>
<td><div class="mc-orig-center">$1,210.00</div></td>
<td><div class="mc-orig-center">($1,210.00 × 10% = ) <b>$121.00</b></div></td>
<td><div class="mc-orig-center">$1,331.00</div></td>
</tr>
<tr>
<td><div class="mc-orig-center">3</div></td>
<td><div class="mc-orig-center">$1,331.00</div></td>
<td><div class="mc-orig-center">($1,331.00 × 10% = ) <b>$133.10</b></div></td>
<td><div class="mc-orig-center">$1,464.10</div></td>
</tr>
<tr>
<td><div class="mc-orig-center">4</div></td>
<td><div class="mc-orig-center">$1,464.10</div></td>
<td><div class="mc-orig-center">($1,464.10 × 10% = ) <b>$146.41</b></div></td>
<td><div class="mc-orig-center">$1,610.51</div></td>
</tr>
<tr>
<td><div class="mc-orig-center">5</div></td>
<td><div class="mc-orig-center">$1,610.51</div></td>
<td><div class="mc-orig-center"></div></td>
<td><div class="mc-orig-center"></div></td>
</tr>
</table>

<p class="mc-orig-center">所以，5 年后 Alex 要还 <b>$1,610.51</b></p>
<p class="mc-orig-center"><b>而最后一年的利息是 $146.41……涨得真快！</b></p>

<h3>「第 0 年」是什么？</h3>

<p><b>第 0 年</b>是从贷款「出生」开始、到第 1 个生日前一天为止的那一年。</p>
<p class="mc-orig-center80">就像婴儿刚出生时年龄是<b>零</b>，要到第一个生日才满 1 岁。</p>
<div></div>
<p>所以<b>第 1 年</b>的开头就是「第 1 个生日」。而<b>第 5 年的开头</b>正好是贷款满 5 年的时候。</p>
<p>有一个公式可以直接算出最后答案：</p>
<div class="mc-orig-def">
<p class="mc-orig-center"><span class="mc-orig-larger">FV = PV × (1+r)<sup>n</sup></span></p>
<p class="mc-orig-center">其中 <b>FV</b> = 终值<br>
<b>PV</b> = 现值<br>
<b>r</b> = 年利率<br>
<b>n</b> = 期数</p>
</div>

<p>不过这些在<a href="https://www.mathsisfun.com/money/compound-interest.html" target="_blank" rel="noopener">复利</a>里解释得最好。</p>
<div class="mc-orig-center80">
<p><b><span class="mc-orig-larger">总结：</span></b></p>
<p><span class="mc-orig-large">要计算复利，先算出第一个周期的利息，把它加上去，然后再算下一个周期的利息，依此类推。</span></p>
<p>（还有更快的方法，见<a href="https://www.mathsisfun.com/money/compound-interest.html" target="_blank" rel="noopener">复利</a>）</p>
</div>

<h2>单利 vs 复利</h2>

<p>银行几乎从不收单利，总是某种形式的复利加费用。</p>
<div class="mc-orig-large">看看两者长期的差别：</div>

<div class="mc-mif-widget" data-mif-widget="interest-grapher"></div>

<h2>为什么要借？</h2>

<p>嗯……你可能是想买喜欢的东西。不过还钱的时候，最终会让你花得更多。</p>
<p>但企业可能用这笔钱赚<b>更多</b>的钱。</p>

<div class="mc-orig-example"><img src="/images/money/chicks.jpg" alt="小鸡" class="mc-orig-float-lt" height="100" width="100">
<h3>例：养鸡生意</h3>

<p>你借 $1,000 开始养鸡生意（买小鸡、鸡饲料等等）。</p>
<p>一年后，你把养大的鸡全部卖掉，得到 $1,200。</p>
<p>你还给银行 $1,100（原来的 $1,000 加 10% 利息），剩下 <b>$100 的利润</b>。</p>
<p class="mc-orig-center"><b><i>而且你是用别人的钱做到的！</i></b></p>
<p>但要小心！如果你卖鸡只卖了 $800 呢？……银行仍然要 $1,100，你最后就亏了 <b>$300</b>。</p>
</div>

<h2>投资</h2>

<p>复利也可以<b>为你工作</b>！</p>
<p><b>投资</b>就是把钱放在<b>能增长</b>的地方，比如银行或企业。</p>
<p>如果你以不错的利率投资，钱可以增长得很好。</p>
<p>这是 15% 的利息对 $1,000 能做的事：</p>
<table style="border: 0; margin:auto;">
<tr>
<th scope="col"><div class="mc-orig-center">年份</div></th>
<th scope="col"><div class="mc-orig-center">年初借款</div></th>
<th scope="col"><div class="mc-orig-center">利息</div></th>
<th scope="col"><div class="mc-orig-center">年末借款</div></th>
</tr>
<tr>
<td><div class="mc-orig-center">0（现在）</div></td>
<td><div class="mc-orig-center">$1,000.00</div></td>
<td><div class="mc-orig-center">($1,000.00 × 15% = ) <b>$150.00</b></div></td>
<td><div class="mc-orig-center">$1,150.00</div></td>
</tr>
<tr>
<td><div class="mc-orig-center">1</div></td>
<td><div class="mc-orig-center">$1,150.00</div></td>
<td><div class="mc-orig-center">($1,150.00 × 15% = ) <b>$172.50</b></div></td>
<td><div class="mc-orig-center">$1,322.50</div></td>
</tr>
<tr>
<td><div class="mc-orig-center">2</div></td>
<td><div class="mc-orig-center">$1,322.50</div></td>
<td><div class="mc-orig-center">($1,322.50 × 15% = ) <b>$198.38</b></div></td>
<td><div class="mc-orig-center">$1,520.88</div></td>
</tr>
<tr>
<td><div class="mc-orig-center">3</div></td>
<td><div class="mc-orig-center">$1,520.88</div></td>
<td><div class="mc-orig-center">($1,520.88 × 15% = ) <b>$228.13</b></div></td>
<td><div class="mc-orig-center">$1,749.01</div></td>
</tr>
<tr>
<td><div class="mc-orig-center">4</div></td>
<td><div class="mc-orig-center">$1,749.01</div></td>
<td><div class="mc-orig-center">($1,749.01 × 15% = ) <b>$262.35</b></div></td>
<td><div class="mc-orig-center">$2,011.36</div></td>
</tr>
<tr>
<td><div class="mc-orig-center">5</div></td>
<td><div class="mc-orig-center">$2,011.36</div></td>
<td><div class="mc-orig-center"></div></td>
<td><div class="mc-orig-center"></div></td>
</tr>
</table>

<p class="mc-orig-center"><b>5 年就涨了一倍多！</b></p>
<p>15% 的投资不太可能很安全（见<a href="https://www.mathsisfun.com/money/investing-introduction.html" target="_blank" rel="noopener">投资入门</a>）……但它确实让我们看到了复利的力量。</p>
<p>这项投资的图象长这样：</p>
<p class="mc-orig-center"><img src="/images/money/interest2c-graph.gif" alt="折线图：$1,000 以 15% 利率在 5 年内的指数增长" height="252" width="382"></p>
<p>也许你没有 $1,000？看看每年存 $200、连续 10 年、利率 10% 能得到什么：</p>
<p class="mc-orig-center"><img src="/images/money/interest2c-graph2.gif" alt="柱状图：每年存 $200，10 年后总储蓄增长到 $3,506.23" height="253" width="381"></p>
<p class="mc-orig-center"><b>10 年后 $3,506.23</b>！<br>
这是 10 年每年 $200 的结果（假设每年年初存入）。</p>

<h2>不一定是每年</h2>

<p>利息不总是按年收。它可以半年收一次（每 6 个月）、每月收，甚至每天收！</p>
<p>但同样的规则也适用：</p>
<ul>
<li>单利：算出一个周期的利息，再乘以周期数</li>
<li>复利：算出第一个周期的利息，加上去，然后再算下一个周期的利息，依此类推</li>
</ul>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1702&amp;site=1&amp;qs=1702_1703_1704_1705_3749_3750_3751_1706_1707_1708" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1703&amp;site=1&amp;qs=1702_1703_1704_1705_3749_3750_3751_1706_1707_1708" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1704&amp;site=1&amp;qs=1702_1703_1704_1705_3749_3750_3751_1706_1707_1708" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1705&amp;site=1&amp;qs=1702_1703_1704_1705_3749_3750_3751_1706_1707_1708" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3749&amp;site=1&amp;qs=1702_1703_1704_1705_3749_3750_3751_1706_1707_1708" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3750&amp;site=1&amp;qs=1702_1703_1704_1705_3749_3750_3751_1706_1707_1708" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3751&amp;site=1&amp;qs=1702_1703_1704_1705_3749_3750_3751_1706_1707_1708" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1706&amp;site=1&amp;qs=1702_1703_1704_1705_3749_3750_3751_1706_1707_1708" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1707&amp;site=1&amp;qs=1702_1703_1704_1705_3749_3750_3751_1706_1707_1708" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1708&amp;site=1&amp;qs=1702_1703_1704_1705_3749_3750_3751_1706_1707_1708" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="/topics/money/compound-interest/">复利</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/money/compound-interest.html" target="_blank" rel="noopener">原文↗</a></li>
<li><a href="https://www.mathsisfun.com/money/investment-graph.html" target="_blank" rel="noopener">投资图象</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：「投资图象」本站尚未收录，先打开数学乐原文。</p>
</div>
