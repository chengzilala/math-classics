---
id: permutations-combinations
title: 组合与排列
faithful: true
seo_title: "排列与组合的区别：n^r、n!/(n−r)! 与 n!/(r!(n−r)!) 图文讲解"
section: data
chapter: probability
category: 数据
level: 高中
summary: "顺序无所谓是组合，顺序有关是排列；两种情况又各分「允许重复」和「不允许重复」共四种公式。"
interaction: stats-chart
interaction_note: "拖动柱状图滑块，观察图表的变化。"
examples:
  - question: "一个三位密码锁，每位有 10 个数字（0–9）可选，允许重复，共有多少种排列？"
    answer: "1000 种"
    note: "10 × 10 × 10 = 10³ = 1000。"
  - question: "16 个台球里选 3 个、顺序有关且不重复，有多少种排列？"
    answer: "3360 种"
    note: "16 × 15 × 14 = 3360。"
  - question: "从 5 种冰淇淋口味里选 3 球（可重复、顺序无关），有多少种组合？"
    answer: "35 种"
    note: "(3+5−1)!/(3!(5−1)!) = 7!/(3!4!) = 35。"
exercises:
  - kind: concept
    question: "顺序有关时，叫做什么？"
    options:
      - "排列（Permutation）"
      - "组合（Combination）"
      - "概率（Probability）"
      - "频率（Frequency）"
    answer: 0
    hint: "想想「P 是 Position」。"
    note: "顺序有关是排列，顺序无关是组合。"
  - kind: calc
    question: "10 个人里发第一名和第二名，有多少种方式？"
    options:
      - "90"
      - "45"
      - "10"
      - "100"
    answer: 0
    hint: "10 × 9。"
    note: "10 × 9 = 90。"
  - kind: transfer
    question: "16 个台球里选 3 个、顺序无关且不重复，有多少种组合？"
    options:
      - "560"
      - "3360"
      - "120"
      - "35"
    answer: 0
    hint: "用 n!/(r!(n−r)!)。"
    note: "16!/(3!×13!) = 3360 ÷ 6 = 560。"
checks:
  - label: "密码锁排列数"
    value: "10**3"
    expect: 1000
  - label: "16 选 3 排列数"
    value: "16*15*14"
    expect: 3360
  - label: "10 人发前两名"
    value: "10*9"
    expect: 90
  - label: "16 选 3 组合数"
    value: "5040/(6*24)"
    expect: 35
updated: "2026-12-17"
---

<h2>有什么区别？</h2>

<p>在英语里，我们用「combination」这个词很随意，不会去想事物的<b>顺序</b>重不重要。换句话说：</p>
<div class="mc-orig-words">
<p><b><i>「我的水果沙拉是苹果、葡萄和香蕉的组合」</i></b>我们不在乎水果的排列顺序，也可以是「香蕉、葡萄和苹果」或「葡萄、苹果和香蕉」，都是同一份水果沙拉。</p>
</div>

<div class="mc-orig-words">
<p><b><i>「保险箱的密码是 472」</i></b>。现在我们<b>确实</b>在乎顺序。「724」打不开，「247」也打不开。必须正好是 <b>4-7-2</b>。</p>
</div>

<p>所以，在数学里我们用更<i>精确</i>的说法：</p>
<ul class="mc-orig-larger">
	<li>顺序无所谓时，它是<b>组合</b></li>
	<li>顺序<b>有</b>所谓时，它是<b>排列</b></li>
</ul>

	<table style="border: 0; margin:auto;">
		<tr>
			<td>
<p class="mc-orig-float-lt"><img src="/images/combinatorics/permutation-lock.jpg" alt="三位拨盘挂锁显示数字 4-7-2" height="121" width="150"></p>
<div class="mc-orig-gap"></div>
<p>所以，我们其实该叫它「排列锁」！</p></td>
		</tr>
	</table>
<p>换句话说：</p>
<p class="mc-orig-center mc-orig-larger">排列就是一个<b>有序的</b>组合。</p>

<div class="mc-orig-simple-table">

	<table class="mc-orig-center">
		<tr>
			<td ><img src="/images/style/thought-sm.svg" alt="思考气泡图标" height="59" width="53"></td>
			<td >为了帮你记住，想一想「<b>P</b>ermutation……<b>P</b>osition（位置）」</td>
		</tr>
	</table>
</div>

<h2>排列</h2>

<p>排列基本上有两种类型：</p> <ol>
<li><b>允许重复</b>：就像上面的密码锁。它可以是「333」</li>
<li><b>不允许重复</b>：比如赛跑的前三名。你不能既是第一<i>又是</i>第二</li> </ol>
<div class="mc-orig-gap"></div>

<h3>1. 允许重复的排列</h3>

<p>这些是最容易算的。</p>
<p>当一样东西有 <i><b>n</b></i> 种不同类型……我们每次都有 <i><b>n</b></i> 个选择！</p>
<p>例如：从中选 <i><b>3</b></i> 个，排列数是：</p>
<p class="mc-orig-center"><b>n × n × n<i><br></i> </b>  <i>（n 乘 3 次）</i></p>
<p>更一般地：从有 <i><b>n</b></i> 种不同类型的某样东西里选 <i><b>r</b></i> 个，排列数是：</p>
<p class="mc-orig-center"><b>n × n × ...<i>（r 次）</i></b></p>
<p>（换句话说，第一次选择有 <b>n</b> 种可能，然后第二次选择有 <b>n</b> 种可能，依此类推，每次相乘。）</p>
<p>用 <b>r</b> 次<a href="https://www.mathsisfun.com/exponent.html" target="_blank" rel="noopener">指数</a>写下来更简单：</p>
<p class="mc-orig-center"><b>n × n × ...（r 次）= <span class="mc-orig-larger">n<sup>r</sup></span></b></p>

<div class="mc-orig-example">
	<p>例：上面的密码锁，有 10 个数字可选（0,1,2,3,4,5,6,7,8,9），我们选其中 3 个：</p>
	<p class="mc-orig-center"><b>10 × 10 × ...（3 次）= 10<sup>3</sup> = 1,000 种排列</b></p>
</div>

<p>所以，公式就是：</p>
<div class="mc-orig-simple-table">

	<table style="border: 0; margin:auto;">
		<tr>
			<td class="mc-orig-larger mc-orig-center"><b>n<sup>r</sup></b></td>
		</tr>
		<tr>
			<td class="mc-orig-center">其中 <i><b>n</b></i> 是可选择的事物数，<br>
我们选其中 <i><b>r</b></i> 个，<br>
允许重复，<br>
且顺序有关。</td>
		</tr>
	</table>
</div>

<div class="mc-orig-gap"></div>

<h3>2. 不允许重复的排列</h3>

<p>这种情况下，我们每次都要<b>减少</b>可选的数目。</p>

<div class="mc-orig-example">
	<p class="mc-orig-float-rt"><img src="/images/combinatorics/pool-balls.jpg" alt="编号 1 到 15 的台球" height="80" width="300"></p>

	<h3>例：16 个台球可以排成多少种顺序？</h3>

	<p>选过比如「14」号之后，就不能再选它了。</p>
	<p>所以，第一次选择有 16 种可能，下一次选择有 15 种可能，然后 14、13、12、11……依此类推。总共有这些排列：</p>
	<p class="mc-orig-center"><b>16 × 15 × 14 × 13 × ... = 20,922,789,888,000</b></p>
	<div class="mc-orig-gap"></div>
<p>但也许我们不想全选，<b>只选 3 个</b>，那就是：</p>
	<p class="mc-orig-center"><b>16 × 15 × 14 = 3,360</b></p>
</div>

<p>换句话说，从 16 个球里排 3 个台球，有 3,360 种不同的方式。</p>
<div class="mc-orig-def">
<p><b>不允许重复时，我们的选择每次都会减少。</b></p>
</div>

<p>可是这在数学上怎么写呢？答案：我们用<a href="https://www.mathsisfun.com/numbers/factorial.html" target="_blank" rel="noopener">阶乘函数</a>！</p>
<div class="mc-orig-beach">

	<table>
		<tr>
			<td ><span style="font:160px Georgia;">!</span></td>
			<td >
<p><b>阶乘函数</b>（符号：<span class="mc-orig-largest">!</span>）的意思就是把一串递减的自然数相乘。例如：</p>
<ul>
	<li>4! = 4 × 3 × 2 × 1 = 24</li>
	<li>7! = 7 × 6 × 5 × 4 × 3 × 2 × 1 = 5,040</li>
	<li>1! = 1</li>
</ul></td>
		</tr>
		<tr>
			<td colspan="2">注：大家普遍约定 <b>0! = 1</b>。一个数都不乘却得到 1 也许看着奇怪，但它能简化很多公式。</td>
		</tr>
	</table>
</div>

<p>所以，当我们要选<b>所有</b>台球时，排列数是：</p>
<p class="mc-orig-center"><b>16! = 20,922,789,888,000</b></p>
<p>但只选 3 个时，我们不需要乘到 14 之后。怎么做？有个巧妙的方法：除以 <b>13!</b></p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"><em style="text-align:right;"><b>16 × 15 × 14 × 13 × 12 × ...</b></em><strong style="text-align:right;"><b>13 × 12 × ...</b></strong></span><b> = 16 × 15 × 14</b></p>
<p>这就巧了：<b>13 × 12 × ……等等</b>被「约掉」了，只剩下 <b>16 × 15 × 14</b>。</p>
<p>公式写作：</p>
<div class="mc-orig-simple-table">

	<table style="border: 0; margin:auto;">
		<tr>
			<td class="mc-orig-center">
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>n!</u><em>(n − r)!</em></span></p></td>
		</tr>
		<tr>
			<td class="mc-orig-center">其中 <i><b>n</b></i> 是可选择的事物数，<br>
我们选其中 <i><b>r</b></i> 个，<br>
不重复，<br>
且顺序有关。</td>
		</tr>
	</table>
</div>

<div class="mc-orig-example">
	<h3>例：我们的「16 个台球里排 3 个」例子就是：</h3><br>

	<div class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>16!</u><em>(16−3)!</em></span> = <span class="mc-orig-f"><u>16!</u><em>13!</em></span> = <span class="mc-orig-f"><u>20,922,789,888,000</u><em>6,227,020,800</em></span> = 3,360</div>
	<p class="mc-orig-center">（这和 <b>16 × 15 × 14 = 3,360</b> 是一样的）</p>
</div>

<div class="mc-orig-example">
	<h3>例：10 个人里发第一名和第二名，有多少种方式？</h3><br>

	<div class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>10!</u><em>(10−2)!</em></span> = <span class="mc-orig-f"><u>10!</u><em>8!</em></span> = <span class="mc-orig-f"><u>3,628,800</u><em>40,320</em></span> = 90</div>
	<p class="mc-orig-center">（这和 <b>10 × 9 = 90</b> 是一样的）</p>
</div>

<h3>记号</h3>

<p>人们不用写整个公式，而是用像这样的不同记号：</p>
<div class="mc-orig-center mc-orig-large">P(n,r) = <sup>n</sup>P<sub>r</sub> = <sub>n</sub>P<sub>r</sub> = <span class="mc-orig-f"><u>n!</u><em>(n−r)!</em></span></div>

<div class="mc-orig-example">
	<h3>例子：</h3>

	<ul>
		<li>P(10,2) = 90</li>
		<li><sup>10</sup>P<sub>2</sub> = 90</li>
		<li><sub>10</sub>P<sub>2</sub> = 90</li>
	</ul>
</div>

<h2>组合</h2>

<p>组合也有两种类型（记住现在顺序<b>不</b>重要）：</p> <ol>
<li><b>允许重复</b>：比如你口袋里的硬币（5,5,5,10,10）</li>
<li><b>不允许重复</b>：比如彩票号码（2,14,15,27,30,33）</li> </ol>
<div class="mc-orig-gap"></div>

<h3>1. 允许重复的组合</h3>

<p>其实，这是最难解释的，所以我们稍后再回来看它。</p>

<h3>2. 不允许重复的组合</h3>

<p><a href="https://www.mathsisfun.com/data/lottery.html" target="_blank" rel="noopener">彩票</a>就是这样运作的。号码一个一个被抽出来，只要我们拿到那些幸运号码（不管什么顺序）就中奖！</p>
<p>解释它最容易的办法是：</p>
<ul>
	<li>先假设顺序有关（即排列），</li>
	<li>然后再调整它，让顺序<b>不</b>重要</li>
</ul>
<p>回到我们的台球例子，假设我们只想知道选了哪 3 个台球，不在乎顺序。</p>
<p>我们已经知道从 16 个里选 3 个有 3,360 种排列。</p>
<p>但现在其中很多对我们来说是一样的，因为我们不在乎顺序！</p>

<div class="mc-orig-example">
	<p>例如，假设选中的是 1、2、3 号球。这些是可能的排列：</p>
	<div class="mc-orig-beach">

	<table class="mc-orig-center">
		<tr style="text-align:center;">
			<td >顺序有关</td>
			<td >顺序无关</td>
		</tr>
		<tr style="text-align:center;">
			<td > 1 2 3<br>
1 3 2<br>
2 1 3<br>
2 3 1<br>
3 1 2<br>
3 2 1</td>
			<td >1 2 3</td>
		</tr>
	</table>
</div>

<p>所以，排列的可能性是它的 6 倍。</p>
</div>

<p>事实上，有一个简单的方法算出「1 2 3」有多少种排法，我们已经讨论过了。答案是：</p>
<p class="mc-orig-center"><b>3!</b> <b>= 3 × 2 × 1 = 6</b></p>
<p>（另一个例子：4 样东西可以有 <b>4!</b> <b>= 4 × 3 × 2 × 1 = 24</b> 种不同排法，你自己试试！）</p>
<p>所以我们调整排列公式，把它<b>除以</b>这些物体能排列的方式数（因为我们不再关心它们的顺序）：</p>
<div class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>n!</u><em>(n−r)!</em></span> × <span class="mc-orig-f"><u>1</u><em>r!</em></span> = <span class="mc-orig-f"><u>n!</u><em>r!(n−r)!</em></span></div>
<p>这个公式太重要了，常常就直接写在一对大括号里，像这样：</p>
<div class="mc-orig-simple-table">

	<table style="border: 0; margin:auto;">
		<tr>
			<td class="mc-orig-center">
<div class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>n!</u><em>r!(n−r)!</em></span> = <span class="mc-orig-binom"><span>(</span><span class="mc-orig-binom__s"><em>n</em><strong>r</strong></span><span>)</span></span></div></td>
		</tr>
		<tr>
			<td class="mc-orig-center">其中 <i><b>n</b></i> 是可选择的事物数，<br>
我们选其中 <i><b>r</b></i> 个，<br>
不重复，<br>
顺序无关。</td>
		</tr>
	</table>
</div>

<div class="mc-orig-words">
<p>它常常被叫做「n 选 r」（比如「16 选 3」）</p>
<p>也被称为<a href="https://www.mathsisfun.com/data/binomial-distribution.html" target="_blank" rel="noopener">二项式系数</a>。</p>
</div>

<h3>记号</h3>

<p>所有这些记号都表示「n 选 r」：</p>
<div class="mc-orig-center mc-orig-large">C(n,r) = <sup>n</sup>C<sub>r</sub> = <sub>n</sub>C<sub>r</sub> = <span class="mc-orig-binom"><span>(</span><span class="mc-orig-binom__s"><em>n</em><strong>r</strong></span><span>)</span></span> = <span class="mc-orig-f"><u>n!</u><em>r!(n−r)!</em></span></div>
<div class="mc-orig-gap"></div>
<p class="mc-orig-center mc-orig-large">只要记住公式：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>n!</u><em>r!(n − r)!</em></span></p>

<div class="mc-orig-example">
	<h3>例：台球（不考虑顺序）</h3>

	<p>那么，我们的台球例子（现在不考虑顺序）是：</p>
	<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>16!</u><em>3!(16−3)!</em></span></p>
	<p class="mc-orig-center mc-orig-large">= <span class="mc-orig-f"><u>16!</u><em>3! × 13!</em></span></p>
	<p class="mc-orig-center mc-orig-large">= <span class="mc-orig-f"><u>20,922,789,888,000</u><em>6 × 6,227,020,800</em></span></p>
	<p class="mc-orig-center mc-orig-large">= 560</p>
	<p>注意公式 <span class="mc-orig-f"><u>16!</u><em>3! × 13!</em></span> 给出的答案和 <span class="mc-orig-f"><u>16!</u><em>13! × 3!</em></span> 一样</p>
	<p>所以从 16 个里选 3 个球，或者从 16 个里选 13 个球，组合数是一样的：</p>
	<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>16!</u><em>3!(16−3)!</em></span> = <span class="mc-orig-f"><u>16!</u><em>13!(16−13)!</em></span> = <span class="mc-orig-f"><u>16!</u><em>3! × 13!</em></span> = 560</p>
	<p><br></p>
	<p>事实上这个公式很<b>对称</b>：</p>
	<div class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>n!</u><em>r!(n−r)!</em></span> = <span class="mc-orig-binom"><span>(</span><span class="mc-orig-binom__s"><em>n</em><strong>r</strong></span><span>)</span></span> = <span class="mc-orig-binom"><span>(</span><span class="mc-orig-binom__s"><em>n</em><strong>n−r</strong></span><span>)</span></span></div>
	<p><br></p>
	<p>另外，知道 16!/13! 可以约成 16×15×14，我们这样算可以省很多计算：</p>
	<p class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>16×15×14</u><em>3×2×1</em></span></p>
	<p class="mc-orig-center mc-orig-large">= <span class="mc-orig-f"><u>3360</u><em>6</em></span></p>
	<p class="mc-orig-center mc-orig-large">= 560</p>
</div>

<h3>帕斯卡三角形</h3>

<p>我们也可以用<a href="https://www.mathsisfun.com/pascals-triangle.html" target="_blank" rel="noopener">帕斯卡三角形</a>来找这些值。往下到第「n」行（最上面一行是 0），再往右「r」个位置，那里的值就是答案。下面是第 16 行的一段：</p>
<div class="mc-orig-mono">
<div class="mc-orig-center"> 1 14 91 364 ...<br>
1 15 105 455 1365 ...<br>
1 16 120 <b>560</b> 1820 4368 ...</div>
</div>

<div class="mc-orig-gap"></div>

<h3>1. 允许重复的组合</h3>

<p>好了，现在我们可以处理这个了……</p>
<p class="mc-orig-float-lt"><img src="/images/combinatorics/ice-cream2.jpg" alt="一碗里装着五种不同口味的冰淇淋球" height="211" width="250"></p>
<p>假设有五种口味的冰淇淋：<b>香蕉、巧克力、柠檬、草莓和香草</b>。</p>
<p>我们可以要三球。会有多少种不同的搭配？</p>
<p>我们用字母代表口味：{b, c, l, s, v}。例如可以选</p>
<ul>
	<li>{c, c, c}（3 球巧克力）</li>
	<li>{b, l, v}（香蕉、柠檬、香草各一球）</li>
	<li>{b, v, v}（一球香蕉，两球香草）</li>
</ul>
<p class="mc-orig-center">（说清楚一点：有 <b>n=5</b> 种东西可选，我们选 <b>r=3</b> 个，<br>
顺序无关，而且<b>可以</b>重复！）</p>
<p>现在，我没法直接告诉你这个怎么算，但我可以给你展示一个<b>特别的技巧</b>，让你能算出来。</p>
<div class="mc-orig-center80">
<div class="mc-orig-float-rt"><img src="/images/combinatorics/bclsv.gif" alt="五个分别标着 B、C、L、S、V 的箱子，代表冰淇淋口味" height="49" width="190"></div>
<p>把冰淇淋想象成装在一个个盒子里。</p>
<p>我们可以说「越过第一个盒子，然后拿 3 球，再越过 3 个盒子到尽头」……这样我们就有了 3 球巧克力！</p>
</div>

<p>所以这就像我们在给机器人下命令去拿冰淇淋，但这不改变什么，我们仍然拿到想要的东西。</p>
<p>我们可以把它写成 <img src="/images/combinatorics/acccaaa.gif" alt="一个箭头、三个圆和三个箭头，表示三球巧克力" height="17" width="127">（箭头表示<b>移动</b>，圆表示<b>一球</b>）。</p>
<p>其实上面三个例子可以这样写：</p>

	<table>
		<tr>
			<td >{c, c, c}（3 球巧克力）：</td>
			<td ><img src="/images/combinatorics/acccaaa.gif" alt="一个箭头、三个圆和三个箭头，表示三球巧克力" height="17" width="127"></td>
		</tr>
		<tr>
			<td >{b, l, v}（香蕉、柠檬和香草各一球）：</td>
			<td ><img src="/images/combinatorics/caacaac.gif" alt="香蕉、柠檬和香草各一球的箭头与圆记号" height="17" width="128"></td>
		</tr>
		<tr>
			<td >{b, v, v}（一球香蕉、两球香草）：</td>
			<td ><img src="/images/combinatorics/caaaacc.gif" alt="一球香蕉、两球香草的圆、四箭头、两圆记号" height="17" width="129"></td>
		</tr>
	</table>
<p>所以与其纠结不同口味，我们有一个<i><b>更简单</b></i>的问题：「箭头和圆有多少种不同的排法？」</p>
<p>注意总是有 3 个圆（3 球冰淇淋）和 4 个箭头（我们需要移动 4 次，从第 1 个容器走到第 5 个容器）。</p>
<p>所以（一般地说）有 <i><b>r + (n−1)</b></i> 个位置，我们要选其中 <i><b>r</b></i> 个放圆。</p>
<p>这就像在说「我们有 <i><b>r + (n−1)</b></i> 个台球，要选其中 <i><b>r</b></i> 个」。换句话说，它现在就像台球问题，只是数字稍微变了。可以这样写：</p>
<div class="mc-orig-simple-table">

	<table style="border: 0; margin:auto;">
		<tr>
			<td class="mc-orig-center">
<div class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>(r + n − 1)!</u><em>r!(n − 1)!</em></span> = <span class="mc-orig-binom"><span>(</span><span class="mc-orig-binom__s"><em>r + n − 1</em><strong>r</strong></span><span>)</span></span></div></td>
		</tr>
		<tr>
			<td class="mc-orig-center">其中 <i><b>n</b></i> 是可选择的事物数，<br>
我们选其中 <i><b>r</b></i> 个<br>
允许重复，<br>
顺序无关。</td>
		</tr>
	</table>
</div>

<p>有趣的是，我们也可以看箭头而不是圆，说「我们有 <i><b>r + (n−1)</b></i> 个位置，要选其中 <i><b>(n−1)</b></i> 个放箭头」，答案是一样的：</p>
<div class="mc-orig-center mc-orig-larger"><span class="mc-orig-f"><u>(r + n − 1)!</u><em>r!(n − 1)!</em></span> = <span class="mc-orig-binom"><span>(</span><span class="mc-orig-binom__s"><em>r + n − 1</em><strong>r</strong></span><span>)</span></span> = <span class="mc-orig-binom"><span>(</span><span class="mc-orig-binom__s"><em>r + n − 1</em><strong>n − 1</strong></span><span>)</span></span></div>
<p>那么，我们的例子答案是多少？</p><br>

<div class="mc-orig-center mc-orig-large"><span class="mc-orig-f"><u>(3+5−1)!</u><em>3!(5−1)!</em></span> = <span class="mc-orig-f"><u>7!</u><em>3!4!</em></span> = <span class="mc-orig-f"><u>5040</u><em>6×24</em></span> = 35</div>
<p>从五种口味里选 3 球有 35 种方式。</p>

<h2>总结</h2>

<p>呼，要吸收的东西真多，也许你可以再读一遍确认一下！</p>
<p>不过知道这些公式<i>怎么</i>运作只是战斗的一半。弄清楚怎么解读真实世界里的情况可能相当难。</p>
<p>但至少你现在知道了「顺序有关/无关」和「允许/不允许重复」这 4 种变体：</p>
<div class="mc-orig-simple-table">

	<table class="mc-orig-center">
		<tr>
			<td><br>
</td>
			<th scope="col" class="mc-orig-center">允许重复</th>
			<th scope="col" class="mc-orig-center">不允许重复</th>
		</tr>
		<tr>
			<th scope="col" class="mc-orig-rt">排列（顺序有关）：</th>
			<td class="mc-orig-center">n<sup>r</sup></td>
			<td class="mc-orig-center"><span class="mc-orig-f"><u>n!</u><em>(n − r)!</em></span></td>
		</tr>
		<tr>
			<th scope="col" class="mc-orig-rt">组合（顺序无关）：</th>
			<td class="mc-orig-center"><span class="mc-orig-f"><u>(r + n − 1)!</u><em>r!(n − 1)!</em></span></td>
			<td class="mc-orig-center"><span class="mc-orig-f"><u>n!</u><em>r!(n − r)!</em></span></td>
		</tr>
	</table>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-tip">
<p>我们还有一个<a href="https://www.mathsisfun.com/data/combinations-permutations-calculator.html" target="_blank" rel="noopener">组合与排列计算器</a>可以帮你。</p>
</div>

<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=708&amp;site=1&amp;qs=708_1482_709_1483_747_1484_748_749_1485_750" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1482&amp;site=1&amp;qs=708_1482_709_1483_747_1484_748_749_1485_750" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=709&amp;site=1&amp;qs=708_1482_709_1483_747_1484_748_749_1485_750" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1483&amp;site=1&amp;qs=708_1482_709_1483_747_1484_748_749_1485_750" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=747&amp;site=1&amp;qs=708_1482_709_1483_747_1484_748_749_1485_750" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1484&amp;site=1&amp;qs=708_1482_709_1483_747_1484_748_749_1485_750" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=748&amp;site=1&amp;qs=708_1482_709_1483_747_1484_748_749_1485_750" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=749&amp;site=1&amp;qs=708_1482_709_1483_747_1484_748_749_1485_750" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1485&amp;site=1&amp;qs=708_1482_709_1483_747_1484_748_749_1485_750" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=750&amp;site=1&amp;qs=708_1482_709_1483_747_1484_748_749_1485_750" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>
<div class="mc-orig-activity"><a href="https://www.mathsisfun.com/activity/subsets.html" target="_blank" rel="noopener">活动：子集</a></div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/data/combinations-permutations-calculator.html" target="_blank" rel="noopener">组合与排列计算器</a></li>
<li><a href="https://www.mathsisfun.com/pascals-triangle.html" target="_blank" rel="noopener">帕斯卡三角形</a></li>
<li><a href="https://www.mathsisfun.com/data/lottery.html" target="_blank" rel="noopener">彩票</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
