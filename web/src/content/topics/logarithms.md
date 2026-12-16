---
id: logarithms
title: 对数
faithful: true
seo_title: "对数是什么？log₂(8)=3 的读法、常用对数与自然对数图文讲解"
section: algebra
chapter: advanced-algebra
category: 代数
level: 高中
summary: "对数回答：一个数要乘几次才能变成另一个数？2 乘 3 次得到 8，所以 log₂(8) = 3。"
interaction: algebra-expr
interaction_note: "拖动代数式里的滑块，先感受指数与对数的关系。"
examples:
  - question: "几个 2 相乘能得到 8？"
    answer: "3 个"
    note: "2 × 2 × 2 = 8，所以 log₂(8) = 3。"
  - question: "log₅(625) 等于多少？"
    answer: "4"
    note: "5 × 5 × 5 × 5 = 625，所以 log₅(625) = 4。"
  - question: "log₂(64) 等于多少？"
    answer: "6"
    note: "2 × 2 × 2 × 2 × 2 × 2 = 64，所以 log₂(64) = 6。"
  - question: "log₁₀(1000) 等于多少？"
    answer: "3"
    note: "log(1000) = log₁₀(1000) = 3。"
  - question: "log₈(0.125) 等于多少？"
    answer: "−1"
    note: "1 ÷ 8 = 0.125，所以 log₈(0.125) = −1。"
exercises:
  - kind: concept
    question: "在 log₂(8) = 3 里，2 叫什么？"
    options:
      - 底数
      - 指数
      - 对数
    answer: 0
    hint: 我们用来相乘的那个数叫底数。
    note: "底数是 2，对数是 3，也就是要乘的次数。"
  - kind: calc
    question: "log₁₀(100) 等于多少？"
    options:
      - "2"
      - "10"
      - "100"
      - "1"
    answer: 0
    hint: "问：几个 10 相乘能得到 100？"
    note: "10² = 100，所以 log₁₀(100) = 2。"
  - kind: transfer
    question: "log₈(0.125) 等于多少？"
    options:
      - "−1"
      - "1"
      - "−3"
      - "0.125"
    answer: 0
    hint: 负对数表示要除以这个数多少次。
    note: "1 ÷ 8 = 0.125，所以 log₈(0.125) = −1。"
checks:
  - label: 以 2 为底 8 的对数
    value: "log(8)/log(2)"
    expect: "3"
  - label: 以 5 为底 625 的对数
    value: "log(625)/log(5)"
    expect: "4"
  - label: 以 2 为底 64 的对数
    value: "log(64)/log(2)"
    expect: "6"
  - label: 以 10 为底 100 的对数
    value: "log(100)/log(10)"
    expect: "2"
  - label: 以 3 为底 81 的对数
    value: "log(81)/log(3)"
    expect: "4"
  - label: 以 8 为底 0.125 的对数
    value: "log(1/8)/log(8)"
    expect: "-1"
  - label: 以 5 为底 0.008 的对数
    value: "log(1/125)/log(5)"
    expect: "-3"
  - label: 以 10 为底 0.001 的对数
    value: "log(1/1000)/log(10)"
    expect: "-3"
  - label: 10 的 2 次方
    value: "10**2"
    expect: "100"
  - label: 3 的 4 次方
    value: "3**4"
    expect: "81"
updated: "2026-12-16"
---

<div class="mc-orig-video">
<iframe src="https://www.youtube.com/embed/DKgKMv-Kp7E" title="对数的引入" loading="lazy" allowfullscreen></iframe>
</div>

<p>用最简单的说法，对数回答的是这个问题：</p>
<div class="mc-orig-def">
<p class="mc-orig-center"><b><i>一个数</i>要乘几次，才能得到<i>另一个数？</i></b></p>
</div>

<div class="mc-orig-example">
<p class="mc-orig-large">例子：几个 <span class="mc-orig-larger">2</span> 相乘能得到 <span class="mc-orig-larger">8</span>？</p>
<p class="mc-orig-center">答案：<b>2 × 2 × 2 = 8</b>，所以我们要把 <span class="mc-orig-large">3</span> 个 <b>2</b> 相乘才能得到 <b>8</b></p>
<p class="mc-orig-large">所以对数就是 <b>3</b></p>
</div>

<h3>怎么写</h3>

<p>我们这样写：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">log<sub>2</sub>(8) = 3</span></p>
<p>所以这两件事是一样的：</p>

<table style="border: 0; margin: auto;">
<tr>
<td><img src="/images/algebra/logarithm-concept.svg" alt="对数概念：2×2×2=8 与 log₂(8)=3 相同" height="86" width="424"></td>
</tr>
</table>

<div class="mc-orig-center80">
<p>我们相乘的这个数叫做<b>底数</b>，所以可以说：</p>
<ul>
<li>「以 2 为底 8 的对数是 3」</li>
<li>或者「log 以 2 为底 8 等于 3」</li>
<li>或者「8 的以 2 为底的对数是 3」</li>
</ul>
</div>

<h3>注意，我们涉及三个数：</h3>

<ul>
<li><b>底数</b>：我们用来相乘的数（上面例子里的「2」）</li>
<li>它在乘法里要用几次（3 次，这就是<b>对数</b>）</li>
<li>我们想要得到的数（「8」）</li>
</ul>

<h2>更多例子</h2>

<div class="mc-orig-example">
<h3>例子：<span class="mc-orig-large">log<sub>5</sub>(625)</span> 是多少……？</h3>

<p>我们问的是「几个 5 相乘才能得到 625？」</p>
<p><b>5 × 5 × 5 × 5 = 625</b>，所以我们需要 <span class="mc-orig-large">4</span> 个 5</p>
<p>答案：<span class="mc-orig-large">log<sub>5</sub>(625) = 4</span></p>
</div>

<div class="mc-orig-example">
<h3>例子：<span class="mc-orig-large">log<sub>2</sub>(64)</span> 是多少……？</h3>

<p>我们问的是「几个 2 相乘才能得到 64？」</p>
<p><b>2 × 2 × 2 × 2 × 2 × 2 = 64</b>，所以我们需要 <span class="mc-orig-large">6</span> 个 2</p>
<p>答案：<span class="mc-orig-large">log<sub>2</sub>(64) = 6</span></p>
</div>

<h2>指数</h2>

<p>指数和对数是相关的，我们来发现它们是怎么联系起来的……</p>
<p><b>指数</b>说的是在乘法里<b>要用这个数几次</b>。</p>
<div class="mc-orig-float-lt"><img src="/images/algebra/exponent-2-3.svg" alt="2 的立方" height="132" width="143"></div>
<p class="mc-orig-larger">在这个例子里：<b>2<sup>3</sup> = 2 × 2 × 2 = 8</b></p>
<p class="mc-orig-center mc-orig-large"><i>（2 在乘法里用了 3 次，得到 8）</i></p>
<div style="clear: both;"></div>
<p>所以，<b>指数</b>给你的答案是：</p>
<p class="mc-orig-center"><img src="/images/algebra/exponent-question.svg" alt="2 的多少次方等于 8" height="51" width="128"></p>
<p>而<b>对数</b>给你的答案是：</p>
<p class="mc-orig-center"><img src="/images/algebra/logarithm-question.svg" alt="2 的多少次方等于 8" height="51" width="128"></p>
<p>是这样对应的：</p>
<p class="mc-orig-center"><img src="/images/algebra/exponent-to-logarithm.svg" alt="2³=8 变成 log₂(8)=3" height="145" width="153"></p>
<p class="mc-orig-center"><b>对数告诉我们指数是多少！</b></p>
<p>在那个例子里，<b>底数</b>是 2，<b>指数</b>是 3：</p>
<p class="mc-orig-center"><img src="/images/algebra/logarithm-exponent.svg" alt="2³=8 变成 log₂(8)=3" height="99" width="322"></p>
<p>所以对数回答的问题是：</p>
<div class="mc-orig-def">
<p class="mc-orig-center mc-orig-larger"><b>我们需要什么指数</b><i><br>
（才能让一个数变成另一个数）</i><b>？</b></p>
</div>

<p><b>一般</b>的情况是：</p>
<p class="mc-orig-center"><img src="/images/algebra/exponent-to-logarithm-gen.svg" alt="a^x=y 变成 log_a(y)=x" height="119" width="126"></p>

<div class="mc-orig-example">
<p>例子：<span class="mc-orig-large">log<sub>10</sub>(100)</span> 是多少……？</p>
<p class="mc-orig-center"><span class="mc-orig-large">10<sup>2</sup> = 100</span></p>
<p>所以需要指数 <span class="mc-orig-large">2</span> 才能把 10 变成 100：</p>
<p class="mc-orig-center"><span class="mc-orig-large">log<sub>10</sub>(100) = 2</span></p>
</div>

<div class="mc-orig-example">
<p>例子：<span class="mc-orig-large">log<sub>3</sub>(81)</span> 是多少……？</p>
<p class="mc-orig-center"><span class="mc-orig-large">3<sup>4</sup> = 81</span></p>
<p>所以需要指数 <span class="mc-orig-large">4</span> 才能把 3 变成 81：</p>
<p class="mc-orig-center"><span class="mc-orig-large">log<sub>3</sub>(81) = 4</span></p>
</div>

<div class="mc-orig-gap"></div>

<h2>常用对数：以 10 为底</h2>

<p>有时候，对数写出来<b>不带</b>底数，像这样：</p>
<p class="mc-orig-center mc-orig-large">log(100)</p>
<p>这<i><b>通常</b></i>意思是底数其实是 <span class="mc-orig-large">10</span>。</p>
<p class="mc-orig-float-lt"><img src="/images/money/calculator-log.gif" alt="log" height="91" width="114"></p>
<p>它叫做「常用对数」。工程师很喜欢用它。</p>
<p>在计算器上，它就是「log」键。</p>
<p>它表示我们要把 10 在乘法里用几次，才能得到想要的数。</p>

<div class="mc-orig-example">
<p class="mc-orig-larger">例子：<b>log(1000) = <span class="mc-orig-large">log<sub>10</sub>(1000) = 3</span></b></p>
</div>

<div class="mc-orig-gap"></div>

<h2>自然对数：以「e」为底</h2>

<p>另一个常用的底数是 <a href="https://www.mathsisfun.com/numbers/e-eulers-number.html" target="_blank" rel="noopener">e（欧拉数）</a>，它大约是 2.71828……</p>
<p class="mc-orig-float-lt"><img src="/images/money/calculator-ln.gif" alt="计算器上的 ln 键" height="87" width="107"></p>
<p>它叫做「自然对数」。数学家很喜欢用它。</p>
<p>在计算器上，它就是「ln」键。</p>
<p>它表示我们要把 <b>e</b> 在乘法里用几次，才能得到想要的数。</p>

<div class="mc-orig-example">
<p class="mc-orig-larger">例子：<b>ln(7.389) = <span class="mc-orig-large">log<sub>e</sub>(</span>7.389<span class="mc-orig-large">) ≈ 2</span></b></p>
<p>因为 <b>2.71828<sup>2</sup> ≈ 7.389</b></p>
</div><br>

<h2>但有时候会搞混……！</h2>

<p>数学家可能会用「log」（而不是「ln」）来表示自然对数。这会造成混淆：</p>
<div class="mc-orig-simple-table">

<table style="border: 0; margin: auto;">
<tr style="text-align: center;">
<th scope="col">例子</th>
<th scope="col">工程师<br>
认为</th>
<th scope="col">数学家<br>
认为</th>
<th scope="col">&nbsp;</th>
</tr>
<tr style="color: #ff6666;" class="mc-orig-center">
<td>log(50)</td>
<td>log<sub>10</sub>(50)</td>
<td>log<sub>e</sub>(50)</td>
<td>会搞混</td>
</tr>
<tr style="text-align: center;">
<td>ln(50)</td>
<td>log<sub>e</sub>(50)</td>
<td>log<sub>e</sub>(50)</td>
<td>不会搞混</td>
</tr>
<tr style="text-align: center;">
<td>log<sub>10</sub>(50)</td>
<td>log<sub>10</sub>(50)</td>
<td>log<sub>10</sub>(50)</td>
<td>不会搞混</td>
</tr>
</table>

</div>

<p>所以，读到「log」时要小心，弄清楚他们说的是哪个底数！</p>
<div class="mc-orig-gap"></div>

<h2>对数可以有小数</h2>

<p>我们所有的例子里，对数值都是整数（比如 2 或 3），但对数也可以是像 2.5、6.081 这样的小数。</p>

<div class="mc-orig-example">
<p class="mc-orig-larger">例子：<b><span class="mc-orig-large">log<sub>10</sub>(26)</span> 是多少……？</b></p>
<div class="mc-orig-float-lt"><img src="/images/money/calculator-log.gif" alt="log" height="91" width="114"></div>
<p>拿出计算器，输入 <b>26</b>，按 <b>log</b></p>
<p>答案是：<b>1.41497……</b></p>
<div style="clear: both;"></div>
<p class="mc-orig-center">这个对数说的是 10<sup>1.41497……</sup> = 26<br>
（10 的 <b>1.41497……</b> 次方等于 26）</p>
<div class="mc-orig-float-rt"><img src="/images/algebra/log-10-26.svg" alt="以 10 为底 26 的对数" height="239" width="234"></div>
<p>它在图上看起来是这样：</p>
<p>看，这条线多漂亮、多平滑。</p>
</div>

<p>去读 <a href="https://www.mathsisfun.com/algebra/logarithms-decimals.html" target="_blank" rel="noopener">对数可以有小数</a>，发现更多内容。</p>

<h2>负对数</h2>

<div class="mc-orig-float-lt" style="margin: 10px;"><span class="mc-orig-huge">−</span></div>
<p>负的？但对数讲的是乘法。<br>
乘法的反面是什么？<br>
<b>除法！</b></p>
<div class="mc-orig-def">
<p class="mc-orig-center">负对数表示要<b>除以这个数</b>多少次。</p>
</div>

<div class="mc-orig-example">
<p>例子：<span class="mc-orig-large">log<sub>8</sub>(0.125)</span> 是多少……？</p>
<p>嗯，<span class="mc-orig-large">1 ÷ 8 = 0.125</span>，</p>
<p>所以 <span class="mc-orig-large">log<sub>8</sub>(0.125) = −1</span></p>
</div>
<p>我们可能需要除很多次：</p>

<div class="mc-orig-example">
<p>例子：<span class="mc-orig-large">log<sub>5</sub>(0.008)</span> 是多少……？</p>
<p><span class="mc-orig-large"><b>1 ÷ 5 ÷ 5 ÷ 5</b> = <b>5<sup>-3</sup></b></span>，</p>
<p>所以 <span class="mc-orig-large">log<sub>5</sub>(0.008) = −3</span></p>
</div>

<h2>一切都说通了</h2>

<p>乘法和除法其实是同一个简单规律的一部分。</p>
<p>我们拿一些以 10 为底的对数来举例：</p>
<div class="mc-orig-simple-table">

<table style="border: 0; margin: auto;">
<tr style="text-align: center;">
<td>&nbsp;</td>
<th scope="col">数</th>
<th scope="col">有几个 10</th>
<th scope="col" colspan="2" style="text-align: right;"> 以 10 为底的对数</th>
</tr>
<tr>
<td rowspan="9" class="mc-orig-center"><img src="/images/algebra/larger-smaller-10.svg" alt="10 倍大 / 10 倍小" height="199" width="69"></td>
<td style="text-align: center;">……以此类推……</td>
<td style="text-align: center;">&nbsp;</td>
<td style="text-align: right;">&nbsp;</td>
<td style="text-align: center;">&nbsp;</td>
</tr>
<tr>
<td class="mc-orig-large">1000</td>
<td>1 × 10 × 10 × 10</td>
<td style="text-align: right;">log<sub>10</sub>(1000)</td>
<td class="mc-orig-large mc-orig-center">=&nbsp;3</td>
</tr>
<tr>
<td class="mc-orig-large">100</td>
<td>1 × 10 × 10</td>
<td style="text-align: right;">log<sub>10</sub>(100)</td>
<td class="mc-orig-large mc-orig-center">=&nbsp;2</td>
</tr>
<tr>
<td class="mc-orig-large">10</td>
<td>1 × 10</td>
<td style="text-align: right;">log<sub>10</sub>(10)</td>
<td class="mc-orig-large mc-orig-center">=&nbsp;1</td>
</tr>
<tr>
<td class="mc-orig-large">1</td>
<td>1</td>
<td style="text-align: right;">log<sub>10</sub>(1)</td>
<td class="mc-orig-large mc-orig-center">=&nbsp;0</td>
</tr>
<tr>
<td class="mc-orig-large">0.1</td>
<td>1 ÷ 10</td>
<td style="text-align: right;">log<sub>10</sub>(0.1)</td>
<td class="mc-orig-large mc-orig-center">=&nbsp;−1</td>
</tr>
<tr>
<td class="mc-orig-large">0.01</td>
<td>1 ÷ 10 ÷ 10</td>
<td style="text-align: right;">log<sub>10</sub>(0.01)</td>
<td class="mc-orig-large mc-orig-center">=&nbsp;−2</td>
</tr>
<tr>
<td class="mc-orig-large">0.001</td>
<td>1 ÷ 10 ÷ 10 ÷ 10</td>
<td style="text-align: right;">log<sub>10</sub>(0.001)</td>
<td class="mc-orig-large mc-orig-center">=&nbsp;−3</td>
</tr>
<tr>
<td style="text-align: center;">……以此类推……</td>
<td style="text-align: center;">&nbsp;</td>
<td style="text-align: right;">&nbsp;</td>
<td style="text-align: center;">&nbsp;</td>
</tr>
</table>

</div>

<p>看看这张表，你会发现正对数、零对数和负对数其实都是同一个（相当简单的）规律的一部分。</p>
<div class="mc-orig-gap"></div>

<h2>这个词</h2>

<div class="mc-orig-words">
<p>「对数」（logarithm）这个词是苏格兰数学家约翰·纳皮尔（John Napier，1550–1617）造的，来自中古拉丁语「logarithmus」，意思是「比率之数」！</p>
</div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=340&amp;site=1&amp;qs=340_341_2384_2385_2386_2387_3180_3181_2388_2389" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=341&amp;site=1&amp;qs=340_341_2384_2385_2386_2387_3180_3181_2388_2389" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2384&amp;site=1&amp;qs=340_341_2384_2385_2386_2387_3180_3181_2388_2389" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2385&amp;site=1&amp;qs=340_341_2384_2385_2386_2387_3180_3181_2388_2389" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2386&amp;site=1&amp;qs=340_341_2384_2385_2386_2387_3180_3181_2388_2389" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2387&amp;site=1&amp;qs=340_341_2384_2385_2386_2387_3180_3181_2388_2389" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3180&amp;site=1&amp;qs=340_341_2384_2385_2386_2387_3180_3181_2388_2389" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3181&amp;site=1&amp;qs=340_341_2384_2385_2386_2387_3180_3181_2388_2389" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2388&amp;site=1&amp;qs=340_341_2384_2385_2386_2387_3180_3181_2388_2389" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2389&amp;site=1&amp;qs=340_341_2384_2385_2386_2387_3180_3181_2388_2389" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/exponents-roots-logarithms.html" target="_blank" rel="noopener">指数、根与对数</a></li>
<li><a href="https://www.mathsisfun.com/algebra/exponents-logarithms.html" target="_blank" rel="noopener">指数与对数的运算</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 3 项先打开数学乐原文。</p>
</div>
