---
id: pythagoras
title: 勾股定理
faithful: true
seo_title: "勾股定理是什么？a²+b²=c² 图解、例题与证明图文讲解"
section: geometry
chapter: triangles-advanced
category: 几何
level: 初中
summary: "在直角三角形中，斜边的平方等于另外两条边的平方之和：a² + b² = c²。"
interaction: pythagoras-squares
interaction_note: 拖动图上的点，两条直角边跟着变；下面实时显示两边平方的和与斜边平方，看看它们是不是总相等。
examples:
  - question: "两条直角边是 3 和 4，斜边多长？"
    answer: "5"
    note: "3² + 4² = 9 + 16 = 25，25 开方得 5。"
  - question: "两条直角边是 6 和 8，斜边多长？"
    answer: "10"
    note: "36 + 64 = 100，100 开方得 10。"
  - question: "直角边 5 和 12，斜边多长？"
    answer: "13"
    note: "25 + 144 = 169，169 开方得 13。"
  - question: "三条边是 10、24、26，是直角三角形吗？"
    answer: "是"
    note: "10² + 24² = 676，26² = 676，两边相等，所以是直角。"
exercises:
  - kind: concept
    question: "勾股定理 a² + b² = c² 里，c 指的是哪条边？"
    options:
      - 斜边，也就是最长的边
      - 任意一条直角边
      - 最短的那条边
    answer: 0
    hint: 直角所对的那条边最长，叫斜边。
    note: "c 是斜边，即三角形最长的边；a 和 b 是另外两条边。"
  - kind: calc
    question: "两条直角边是 6 和 8，斜边多长？"
    options:
      - "10"
      - "12"
      - "14"
      - "48"
    answer: 0
    hint: "先算 6² + 8²，再开平方。"
    note: "36 + 64 = 100，√100 = 10。"
  - kind: transfer
    question: "一个三角形三边是 5、12、13，它是直角三角形吗？"
    options:
      - 是，5² + 12² 正好等于 13²
      - 不是，三条边不相等
      - 条件不够，无法判断
    answer: 0
    hint: 把最长边单独放一边，另外两条边平方和跟它比。
    note: "25 + 144 = 169 = 13²，反过来用定理就能判定直角。"
checks:
  - label: 3-4 的两条直角边平方和
    value: "3**2 + 4**2"
    expect: "25"
  - label: 3-4 的斜边
    value: "sqrt(3**2 + 4**2)"
    expect: "5"
  - label: 5-12 的斜边
    value: "sqrt(5**2 + 12**2)"
    expect: "13"
  - label: 9-12 的斜边
    value: "sqrt(9**2 + 12**2)"
    expect: "15"
  - label: 10-24 的平方和
    value: "10**2 + 24**2"
    expect: "676"
  - label: 10-24-26 是否直角
    value: "10**2 + 24**2 - 26**2"
    expect: "0"
  - label: 8-15-16 是否直角
    value: "8**2 + 15**2 - 16**2"
    expect: "33"
  - label: 单位正方形对角线
    value: "sqrt(1**2 + 1**2)"
    expect: "1.4142135623730951"
  - label: 根号 3、5、8 判定直角
    value: "(sqrt(3))**2 + (sqrt(5))**2 - (sqrt(8))**2"
    expect: "0"
updated: "2026-12-17"
---

<p class="mc-orig-float-lt"><img src="/images/pythagoras.jpg" alt="毕达哥拉斯" height="200" width="140"><br>
<i>毕达哥拉斯</i></p>
<div class="mc-orig-gap"></div>
<p>2000 多年前，人们发现了一个关于三角形的奇妙事实：</p>
<p class="mc-orig-large mc-orig-center"><i>当一个三角形有一个直角（90°）……</i></p>
<p class="mc-orig-large mc-orig-center"><i>……并且在三条边上各画一个正方形……</i></p>

<div class="mc-mif-widget" data-mif-widget="pythagoras-demo"></div>
<p class="mc-orig-large"><i>……那么最大的正方形的<b>面积</b>正好等于另外两个正方形的面积之和！（按 Go）</i></p><br>

<div style="clear:both;"></div>
<p class="mc-orig-float-lt"><img src="/images/pythagoras-abc.svg" alt="勾股定理" height="242" width="221"></p>
<p>这就是「勾股定理」，可以写成一个简短的等式：</p>
<p class="mc-orig-center mc-orig-larger">a<sup>2</sup> + b<sup>2</sup> <em>=</em> c<sup>2</sup></p>
<p class="mc-orig-center"><img src="/images/pythagoras-squares.svg" alt="勾股定理 a 平方加 b 平方等于 c 平方" height="109" width="375"></p>
<p>注意：</p>
<ul>
<li><b>c</b> 是<span class="mc-orig-large"> <b>三角形最长的边</b></span></li>
<li><b>a</b> 和 <b>b</b> 是另外两条边</li>
</ul>

<h2>定义</h2>

<p>三角形最长的边叫做「斜边」，所以正式的定义是：</p>
<div class="mc-orig-def">
<p class="mc-orig-center mc-orig-large">在直角三角形中：<br>
斜边的平方等于<br>
另外两条边的平方之和。</p>
</div>

<h2>真的吗……？</h2>

<p>我们用例子来看看它是不是真的成立。</p>

<div class="mc-orig-example">
<h3>例子：一个<a href="https://www.mathsisfun.com/geometry/triangle-3-4-5.html" target="_blank" rel="noopener">「3、4、5」三角形</a>里有一个直角。</h3>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/triangle-3-4-5-pyth.svg" alt="3、4、5 三角形" height="229" width="209"></td>
<td><br>

<p>我们来检查面积是不是一样：</p>
<p class="mc-orig-center mc-orig-larger">3<sup>2</sup> + 4<sup>2</sup> <em>=</em> 5<sup>2</sup></p>
<p>算一算就是：</p>
<p class="mc-orig-center mc-orig-larger">9 + 16 <em>=</em> 25</p>
<p><i>成立了……像魔法一样！</i></p></td>
</tr>
</table>
</div>

<p class="mc-orig-center"><img src="/images/triangle-3-4-5-leg.jpg" alt="3、4、5 三角形积木" height="216" width="200"></p>

<h2>这为什么有用？</h2>

<p class="mc-orig-large">当我们知道直角三角形的<b>两条边长</b>时，就能求出<b>第三条边长</b>。</p>

<h2>我该怎么用它？</h2>

<p>把它写成一个等式：</p>
<div style="clear:both;">

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/triangle-abc.svg" alt="abc 三角形" height="109" width="189"></td>
<td>&nbsp;</td>
<td><span class="mc-orig-large">a<sup>2</sup> + b<sup>2</sup> <em>=</em> c<sup>2</sup></span></td>
</tr>
</table>
</div>

<p><br>
然后我们用<a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数</a>求出任何未知的值，就像下面这些例子：</p>

<div class="mc-orig-example">
<h3>例子：解这个三角形</h3>

<p class="mc-orig-center"><img src="/images/triangle-5-12-c.svg" alt="直角三角形 5、12、c" height="87" width="176"></p>
<div class="mc-orig-two"> <span class="mc-orig-lt">先写公式：</span><span class="mc-orig-rt">a<sup>2</sup> + b<sup>2</sup> <em>=</em> c<sup>2</sup></span><span class="mc-orig-lt">代入已知：</span><span class="mc-orig-rt">5<sup>2</sup> + 12<sup>2</sup> <em>=</em> c<sup>2</sup></span><span class="mc-orig-lt">计算平方：</span><span class="mc-orig-rt">25 + 144 <em>=</em> c<sup>2</sup></span><span class="mc-orig-lt">25+144=169：</span><span class="mc-orig-rt">169 <em>=</em> c<sup>2</sup></span><span class="mc-orig-lt">交换两边：</span><span class="mc-orig-rt">c<sup>2</sup> <em>=</em> 169</span><span class="mc-orig-lt">两边开平方：</span><span class="mc-orig-rt">c <em>=</em> √169 </span><span class="mc-orig-lt">计算：</span><span class="mc-orig-rt"><span class="mc-orig-large"><b>c <em>=</em> 13</b> </span></span></div>
</div>

<p>读一读<a href="https://www.mathsisfun.com/square-root.html" target="_blank" rel="noopener">平方与平方根</a>，了解为什么 <span class="mc-orig-larger">√</span>169 <em>=</em> 13</p>

<div class="mc-orig-example">
<h3>例子：解这个三角形。</h3>

<p class="mc-orig-center"><img src="/images/triangle-9-b-15.svg" alt="直角三角形 9、b、15" height="114" width="142"></p>
<div class="mc-orig-two"> <span class="mc-orig-lt">先写公式：</span><span class="mc-orig-rt">a<sup>2</sup> + b<sup>2</sup> <em>=</em> c<sup>2</sup></span><span class="mc-orig-lt">代入已知：</span><span class="mc-orig-rt">9<sup>2</sup> + b<sup>2</sup> <em>=</em> 15<sup>2</sup></span><span class="mc-orig-lt">计算平方：</span><span class="mc-orig-rt">81 + b<sup>2</sup> <em>=</em> 225 </span><span class="mc-orig-lt">两边减去 81： </span><span class="mc-orig-rt">81 − 81 + b<sup>2</sup> <em>=</em> 225 − 81</span><span class="mc-orig-lt">计算： </span><span class="mc-orig-rt">b<sup>2</sup> <em>=</em> 144</span><span class="mc-orig-lt">两边开平方：</span><span class="mc-orig-rt">b <em>=</em> √144 </span><span class="mc-orig-lt">计算：</span><span class="mc-orig-rt"><b>b <em>=</em> 12</b> </span></div>

</div>

<div class="mc-orig-example">
<h3>例子：边长为 1 的正方形，对角线的距离是多少？</h3>

<p class="mc-orig-center"><img src="/images/unit-square-diagonal.gif" alt="单位正方形的对角线" height="141" width="128"></p>
<div class="mc-orig-two"> <span class="mc-orig-lt">先写公式：</span><span class="mc-orig-rt">a<sup>2</sup> + b<sup>2</sup> <em>=</em> c<sup>2</sup></span><span class="mc-orig-lt">代入已知：</span><span class="mc-orig-rt">1<sup>2</sup> + 1<sup>2</sup> <em>=</em> c<sup>2</sup></span><span class="mc-orig-lt">计算平方：</span><span class="mc-orig-rt">1 + 1 <em>=</em> c<sup>2</sup></span><span class="mc-orig-lt">1+1=2： </span><span class="mc-orig-rt">2 <em>=</em> c<sup>2</sup></span><span class="mc-orig-lt">交换两边： </span><span class="mc-orig-rt">c<sup>2</sup> <em>=</em> 2</span><span class="mc-orig-lt">两边开平方：</span><span class="mc-orig-rt"><b>c <em>=</em> √2</b></span><span class="mc-orig-lt">大约是：</span><span class="mc-orig-rt"><b>c <em>=</em> 1.4142...</b></span></div>

</div><br>

<div class="mc-orig-center mc-orig-large">
<div class="mc-orig-box-plain"><img src="/images/triangle-build-diag1.svg" alt="3、4、5 的倍数" height="141" width="307"><br>
这有实际用途！<br>
读一读<a href="https://www.mathsisfun.com/geometry/builders-math.html" target="_blank" rel="noopener">建筑数学</a>。
</div>
</div>

<h2>它是直角吗？</h2>

<p>反过来也成立：当一个三角形的三条边满足 <span class="mc-orig-large" style="white-space:nowrap">a<sup>2</sup> + b<sup>2</sup> <em>=</em> c<sup>2</sup></span> 时，这个三角形就是直角三角形。</p>

<div class="mc-orig-example">
<h3>例子：这个三角形有直角吗？</h3>

<p class="mc-orig-center"><img src="/images/triangle-10-24-26.svg" alt="10、24、26 三角形" height="157" width="160"></p>
<p><span class="mc-orig-large">a<sup>2</sup> + b<sup>2</sup> <em>=</em> c<sup>2</sup> 吗？</span></p>
<div class="mc-orig-two">
<div class="mc-orig-lt">a<sup>2</sup> + b<sup>2</sup></div>
<div class="mc-orig-rt"><em>=</em> 10<sup>2</sup> + 24<sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt"><em>=</em> 100 + 576</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt"><em>=</em><b> 676</b></div>
</div>

<div class="mc-orig-two">
<div class="mc-orig-lt">c<sup>2</sup></div>
<div class="mc-orig-rt"><em>=</em> 26<sup>2</sup></div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt"><em>=</em> <b>676</b></div>
</div>

<p>这说明 <span class="mc-orig-large">a<sup>2</sup> + b<sup>2</sup></span> <b>确实</b>等于 <span class="mc-orig-large">c<sup>2</sup></span>，所以……</p>
<p class="mc-orig-center mc-orig-larger">是的，它确实有一个直角！</p>
</div>

<div class="mc-orig-example">
<h3>例子：8、15、16 三角形有直角吗？</h3>

<p class="mc-orig-large"><b>8</b><sup>2</sup> + <b>15</b><sup>2</sup> <em>=</em> <b>16</b><sup>2</sup> 吗？</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">8<sup>2</sup> + 15<sup>2</sup></div>
<div class="mc-orig-rt"><em>=</em> 64 + 225</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt"><em>=</em> <b>289</b></div>
<div class="mc-orig-lt">16<sup>2</sup></div>
<div class="mc-orig-rt"><em>=</em> <b>256</b></div>
</div>

<p class="mc-orig-center">它们不相等</p>
<p class="mc-orig-center mc-orig-larger">所以，不，它没有直角</p>
</div>

<div class="mc-orig-example">
<h3>例子：这个三角形有直角吗？</h3>

<p class="mc-orig-center"><img src="/images/triangle-r3-r5-r8.svg" alt="带根号的三角形" height="151" width="103"></p>
<div class="mc-orig-so"><span class="mc-orig-large">a<sup>2</sup> + b<sup>2</sup> <em>=</em> c<sup>2</sup> 吗？</span></div>
<div class="mc-orig-so">(<b>√</b>3)<sup>2</sup> + (<b>√</b>5)<sup>2</sup> <em>=</em> (<b>√</b>8)<sup>2</sup> 吗？</div>
<div class="mc-orig-so"><span class="mc-orig-large">3 + 5 <em>=</em> 8 吗？</span></div>
<p class="mc-orig-center mc-orig-larger">是的，成立！</p>
<p>所以这<b>确实</b>是一个直角三角形</p>
</div>

<h2>你也可以自己证明这个定理！</h2>

<p>准备纸、笔和剪刀，然后照着下面的动画来做：</p>

<p style="text-align: center;"><iframe src="https://www.youtube.com/embed/_87RbSoELW8?rel=0" title="勾股定理的证明" width="400" height="225" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></p>
<ul>
<li>在纸上画一个直角三角形，四周多留些空间</li>
<li>沿着斜边（最长的那条边）画一个正方形</li>
<li>在斜边的另一侧画一个同样大小的正方形</li>
<li>照着动画里那样画线，就像这样：</li>
<li><img src="/images/pythagoras-cutout.png" alt="剪下正方形" height="101" width="102"></li>
<li>把图形剪下来</li>
<li>把它们摆一摆，证明大正方形的面积等于另外两条边上的两个正方形的面积之和</li>
</ul>

<h2>另一个简单得惊人的证明</h2>

<p>这是最古老的证明之一，说明长边上的正方形与另外两个正方形面积相同。</p>

<p style="text-align: center;"><iframe src="https://www.youtube.com/embed/Zb0thZ6_5G8?rel=0" title="勾股定理的证明" width="400" height="225" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></p>
<p>看动画时，注意三角形开始滑动的地方。</p>
<p>你也许要多看几遍动画才能明白发生了什么。</p>
<p>紫色三角形是关键的那一个。</p>

<table style="border: 0; margin:auto;">
<tr>
<td><img src="/images/pythagoras-proof-2a.svg" alt="变换前" height="153" width="153"></td>
<td>&nbsp;变成&nbsp;</td>
<td><img src="/images/pythagoras-proof-2b.svg" alt="变换后" height="153" width="153"></td>
</tr>
</table>
<div class="mc-orig-gap"></div>
<p>我们还有一个<a href="https://www.mathsisfun.com/geometry/pythagorean-theorem-proof.html" target="_blank" rel="noopener">用面积相加的证明</a>。</p>
<div class="mc-orig-info">历史注记：虽然我们叫它勾股定理，但早在毕达哥拉斯出生之前，印度、希腊、中国和巴比伦的数学家就已经知道它了。</div>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=511&amp;site=1&amp;qs=511_512_617_618_1145_1146_1147_2359_2360_2361" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=512&amp;site=1&amp;qs=511_512_617_618_1145_1146_1147_2359_2360_2361" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=617&amp;site=1&amp;qs=511_512_617_618_1145_1146_1147_2359_2360_2361" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=618&amp;site=1&amp;qs=511_512_617_618_1145_1146_1147_2359_2360_2361" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1145&amp;site=1&amp;qs=511_512_617_618_1145_1146_1147_2359_2360_2361" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1146&amp;site=1&amp;qs=511_512_617_618_1145_1146_1147_2359_2360_2361" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1147&amp;site=1&amp;qs=511_512_617_618_1145_1146_1147_2359_2360_2361" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2359&amp;site=1&amp;qs=511_512_617_618_1145_1146_1147_2359_2360_2361" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2360&amp;site=1&amp;qs=511_512_617_618_1145_1146_1147_2359_2360_2361" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=2361&amp;site=1&amp;qs=511_512_617_618_1145_1146_1147_2359_2360_2361" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>
<div class="mc-orig-activity"> <a href="https://www.mathsisfun.com/activity/pythagoras-theorem-shoes.html" target="_blank" rel="noopener">活动：勾股定理</a><br>
<a href="https://www.mathsisfun.com/activity/walk-in-desert.html" target="_blank" rel="noopener">活动：沙漠徒步</a> </div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/right_angle_triangle.html" target="_blank" rel="noopener">直角三角形</a></li>
<li><a href="https://www.mathsisfun.com/activity/fishing-rod.html" target="_blank" rel="noopener">钓鱼竿</a></li>
<li><a href="https://www.mathsisfun.com/geometry/pythagoras-3d.html" target="_blank" rel="noopener">三维勾股定理</a></li>
<li><a href="https://www.mathsisfun.com/geometry/pythagoras-general.html" target="_blank" rel="noopener">勾股定理的推广</a></li>
<li><a href="https://www.mathsisfun.com/geometry/pythagoras-areas.html" target="_blank" rel="noopener">勾股定理的面积</a></li>
<li><a href="https://www.mathsisfun.com/triangle.html" target="_blank" rel="noopener">三角形</a></li>
<li><a href="https://www.mathsisfun.com/pythagorean_triples.html" target="_blank" rel="noopener">勾股数</a></li>
<li><a href="https://www.mathsisfun.com/geometry/pythagorean-theorem-proof.html" target="_blank" rel="noopener">勾股定理的代数证明</a></li>
</ul>
</div>
