---
id: continuity
title: 连续
faithful: true
seo_title: "连续函数什么意思？图形不断线、定义域与极限判定图文讲解"
section: calculus
chapter: limits
category: 微积分
level: 高中
summary: "函数的图像是一条不间断的曲线，画的时候笔不用离开纸面，它就是连续函数；有洞、有跳跃或有竖直渐近线就不连续。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "f(x) = 1/(x−1) 在 x=1 处是什么情况？"
    answer: "无定义，所以在那里的不连续"
    note: "1/(1−1) = 1/0 = 无定义，所以 x=1 处有一个「间断」。"
  - question: "f(x) = (x²−1)/(x−1) 对全体实数来说连续吗？"
    answer: "不连续"
    note: "x=1 时得 (1²−1)/(1−1) = 0/0，函数在 x=1 处无定义。"
  - question: "绝对值函数 f(x) = |x| 在 x=0 处连续吗？"
    answer: "连续（但不可导）"
    note: "f(0)=0 有定义，两侧趋近 x=0 时极限也是 0，所以连续。"
exercises:
  - kind: concept
    question: "下面哪一种情况说明函数在这一点不连续？"
    options:
      - "图像上有洞、有跳跃或有竖直渐近线"
      - "图像是一条不断开的曲线"
      - "函数在这一点有定义"
      - "从两侧趋近时极限都等于函数值"
    answer: 0
    hint: "「不连续」就是图像画到那里要抬笔。"
    note: "有洞、有跳跃或有竖直渐近线，画的时候必须抬笔，所以不连续。"
  - kind: calc
    question: "f(x) = 1/(x−1)，当 x=1 时分母是多少？"
    options:
      - "0"
      - "1"
      - "2"
      - "−1"
    answer: 0
    hint: "把 x=1 代入 x−1。"
    note: "1−1=0，所以 1/(1−1)=1/0 无定义，x=1 处不连续。"
  - kind: transfer
    question: "绝对值函数 f(x)=|x| 在 x=0 处为什么是连续的？"
    options:
      - "f(0)=0 有定义，两侧趋近 x=0 时极限也都是 0"
      - "因为它在 x=0 处不可导"
      - "因为它在 x=0 处有跳跃"
      - "因为它没有定义域"
    answer: 0
    hint: "连续要求两点：有定义，且极限等于函数值。"
    note: "f(0)=0（没有洞），从任一侧趋近 x=0 时极限也是 0（没有跳跃），所以连续。"
checks:
  - label: "x=2 时 (x²−1)/(x−1)"
    value: "((2)**2-1)/(2-1)"
    expect: 3
  - label: "x=3 时 (x²−1)/(x−1)"
    value: "((3)**2-1)/(3-1)"
    expect: 4
  - label: "x=0.5 时 (x²−1)/(x−1)"
    value: "((1/2)**2-1)/(1/2-1)"
    expect: "3/2"
  - label: "绝对值 f(0)=|0|"
    value: "abs(0)"
    expect: 0
  - label: "x=4 时 1/(x−1)"
    value: "1/(4-1)"
    expect: "1/3"
updated: "2026-12-17"
---

<p>当一个函数的图像是一条单独的、不断开的曲线……它就是<b>连续</b>的。</p>
<div class="mc-orig-center80"><img src="/images/style/pencil-paper.svg" alt="铅笔" class="mc-orig-float-lt" height="99" width="119">
<p class="mc-orig-center"><span class="mc-orig-large">……也就是你能一笔画出来、笔不用离开纸面</span>。</p>
</div>

<p>那不是正式的定义，但能帮你理解这个想法。</p>
<p>下面这是一个连续函数：</p>
<p class="mc-orig-center"><img src="/images/calculus/continuous-polynomial.svg" alt="连续的多项式" height="231" width="260"></p>

<h2>例子</h2>

<p>那么什么是<b>不连续</b>（也叫 <b>discontinuous</b>）呢？</p>
<p>要留意洞、跳跃或竖直渐近线（函数往无穷大/无穷小冲上去的地方）。</p>
<div class="mc-orig-gap"></div>
<div class="mc-orig-center">

<div class="mc-orig-box"> <img src="/images/calculus/continuous-hole-no.svg" alt="不连续：洞" height="102" width="135"><br>
<span class="mc-orig-larger"><b>不</b>连续</span><br>
（洞）</div>

<div class="mc-orig-box"> <img src="/images/calculus/continuous-jump-no.svg" alt="不连续：跳跃" height="102" width="135"><br>
<span class="mc-orig-larger"><b>不</b>连续</span><br>
（跳跃）</div>

<div class="mc-orig-box"> <img src="/images/calculus/continuous-asymp-no.svg" alt="不连续：竖直渐近线" height="102" width="135"><br>
<span class="mc-orig-larger"><b>不</b>连续</span><br>
（竖直渐近线）</div>

</div>

<div class="mc-orig-gap"></div>
<p>试试下面这些不同的函数，找找感觉：</p>

<div class="mc-mif-widget" data-mif-widget="continuity-examples"></div>

<p class="mc-orig-center">（用滑块缩放，拖动图像来移动位置，点击图像回到中心。）</p>

<h2>定义域</h2>

<p class="mc-orig-float-rt"><img src="/images/sets/range-domain-graph.svg" alt="定义域与值域" height="171" width="301"></p>
<p>函数都有一个<a href="https://www.mathsisfun.com/sets/domain-range-codomain.html" target="_blank" rel="noopener">定义域</a>。</p>
<p>最简单的形式下，定义域就是所有<b>输入</b>函数的那些值。</p>
<div style="clear:both"></div>

<p class="mc-orig-center mc-orig-large">我们可以选一个定义域，让函数变得连续</p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-example">
	<h3>例：1/(x−1)</h3>

	<p>当 x=1 时，我们有：</p>
	<div class="mc-orig-so"> 1/(1−1) <em>=</em> 1/0 <em>=</em> 无定义<br>
</div>

<p>所以在 x=1 处有一个「间断」</p>
<p class="mc-orig-center"><img src="/images/calculus/continuous-asymp-include.svg" alt="连续与渐近线" height="146" width="191"><span class="mc-orig-larger"><br>
f(x) <em>=</em> 1/(x−1)</span></p>
<p><span class="mc-orig-larger">所以 f(x) <em>=</em> 1/(x−1) 在<b>全体实数</b>上是不连续的</span></p>
<div class="mc-orig-gap"></div>

<p>让我们把定义域改成 <b>x&gt;1</b></p>
<p class="mc-orig-center"><img src="/images/calculus/continuous-asymp-exclude.svg" alt="连续与渐近线：排除 x=1" height="146" width="191"><br>
g(x) <em>=</em> 1/(x−1)，其中 <b>x&gt;1</b></p>
<p><span class="mc-orig-larger">所以 g(x) 是连续的</span></p>
<div class="mc-orig-gap"></div>

<p>换句话说，g(x) <b>不</b>包含 x=1 这个值，所以它是<b>连续</b>的。</p>
</div>

<p>当一个函数<b>在自己的定义域内连续</b>时，它就是连续函数。</p>

<h2>更正式地说！</h2>

<p>我们可以用<a href="https://www.mathsisfun.com/calculus/limits.html" target="_blank" rel="noopener">极限</a>来定义<b>连续</b>（先读那一页会有帮助）：</p>
<div class="mc-orig-def">
<p class="mc-orig-large">一个函数 <b>f</b> 是连续的，当它对定义域里的<b>每一个</b>值 <b>c</b> 都满足：</p>
<p class="mc-orig-center mc-orig-large">f(c) 有定义，</p>
<p class="mc-orig-center">并且</p>
<p class="mc-orig-center mc-orig-large"><span class="mc-orig-lim"><em>lim</em><strong>x→c</strong></span><i>f(x) <em>=</em> f(c)</i></p>
<p class="mc-orig-center"><i>「当 x 趋近 c 时，f(x) 的极限等于 f(c)」</i></p>
</div>

<p><span class="mc-orig-center">这个极限说的是：</span></p>
<p class="mc-orig-center mc-orig-larger">「当 x 越来越接近 c 时，<br>
f(x) 就越来越接近 f(c)」</p>
<p>而且我们<b>必须从两个方向</b>都检查：</p>

	<table style="border: 0; margin:auto;">
		<tr>
			<td style="text-align:right;">当 x 趋近 c（从左方）时<br>
f(x) 趋近 f(c)</td>
			<td>&nbsp;</td>
			<td><span class="mc-orig-center"><img src="/images/calculus/continuous-limit-graph.gif" alt="连续极限图" height="202" width="285"></span></td>
		</tr>
		<tr style="text-align:center;">
			<td style="text-align:right;">&nbsp;</td>
			<td>&nbsp;</td>
			<td>&nbsp;</td>
		</tr>
		<tr style="text-align:center;">
			<td style="text-align:right;">并且<br>
当 x 趋近 c（从右方）时<br>
f(x) 趋近 f(c)</td>
			<td>&nbsp;</td>
			<td><span class="mc-orig-center"><img src="/images/calculus/continuous-limit-graph2.gif" alt="连续极限图" height="203" width="283"></span></td>
		</tr>
	</table>
<p>如果从左、右两边得到不同的值（一个「跳跃」），那么极限就不存在！</p>
<p>记住：这必须对定义域里的<b>每一个</b>值 <b>c</b> 都成立。</p>

<h2>怎么用：</h2>

<p>确保对于所有的 <b>x</b> 值：</p>
<ul>
	<li><b>f(x)</b> 有定义</li>
	<li>并且 <b>x</b> 处的极限等于 <b>f(x)</b></li>
</ul>
<p>下面是几个例子：</p>

<div class="mc-orig-example">
	<h3>例：f(x) <em>=</em> (x<sup>2</sup>−1)/(x−1)，对全体实数</h3>

	<p class="mc-orig-float-rt"><img src="/images/calculus/graph-x2-1-x-1.svg" alt="(x^2-1)/(x-1) 的图，带一个洞" height="147" width="137"></p>
	<p>当 x=1 时，这个函数是<b>无定义的</b>：</p>
	<p class="mc-orig-center">(x<sup>2</sup>−1)/(x−1) <em>=</em> (1<sup>2</sup>−1)/(1−1) <em>=</em> <b>0/0</b></p>
	<p>所以它<b>不是</b>连续函数</p>
</div>

<p>让我们改一下定义域：</p>

<div class="mc-orig-example">
	<h3>例：g(x) <em>=</em> (x<sup>2</sup>−1)/(x−1)，在区间 x&lt;1 上</h3>

	<p><b>几乎</b>是同一个函数，不过这次它所在的区间<b>不</b>包含 x=1。</p>
	<p>所以现在它<b>是</b>连续函数（不包含那个「洞」）</p>
	</div>

<div class="mc-orig-example">
	<h3>例：这个<a href="https://www.mathsisfun.com/sets/functions-piecewise.html" target="_blank" rel="noopener">分段函数</a>怎么样：</h3>

	<p class="mc-orig-center"><img src="/images/calculus/continuous-jump-fn.svg" alt="当 x 小于或等于 1 时取 2，大于 1 时取 x 的图" height="61" width="190"></p>
	<p>它画出来是这样的：</p>
	<p class="mc-orig-center"><img class="img" src="/images/calculus/continuous-jump-graph.gif" alt="连续跳跃图" height="159" width="178"></p>
	<p>它在 x=1 处<b>有定义</b>，因为 <b>h(1)=2</b>（没有「洞」）</p>
	<p>但在 x=1 处<b>你说不出极限是什么</b>，因为有两个互相竞争的答案：</p>
	<ul>
		<li>从左边来是「2」，而且</li>
		<li>从右边来是「1」</li>
	</ul>
	<p>所以事实上极限在 x=1 处不存在（有一个「跳跃」）</p>
	<p>于是这个函数<b>不连续</b>。</p>
</div>

<p>但是：</p>

<div class="mc-orig-example">
	<h3>例：<a href="https://www.mathsisfun.com/sets/function-absolute-value.html" target="_blank" rel="noopener">绝对值</a>分段函数怎么样：</h3>

	<p class="mc-orig-float-rt"><img src="/images/sets/function-absolute.svg" alt="绝对值函数" height="241" width="241"></p>
	<p><br>
<img src="/images/sets/function-absolute-b.svg" alt="绝对值函数定义" height="51" width="210"></p>
	<p>在 x=0 处它有一个非常尖的转折！</p>
	<p>但它在 x=0 处仍然<b>有定义</b>，因为 <b>f(0)=0</b>（所以没有「洞」），</p>
	<p>而且当你（从任一侧）趋近 x=0 时，极限也是 <b>0</b>（所以没有「跳跃」），</p>
	<p>所以它其实是<b>连续</b>的。</p>
	<p>（但它在 x=0 处不<a href="https://www.mathsisfun.com/calculus/differentiable.html" target="_blank" rel="noopener">可导</a>）</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-related">
	<a href="https://www.mathsisfun.com/calculus/differentiable.html" target="_blank" rel="noopener">可导</a>
	<a href="/topics/calculus/">微积分索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/calculus/index.html" target="_blank" rel="noopener">原文↗</a>
</div>
