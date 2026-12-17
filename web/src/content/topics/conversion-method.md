---
id: conversion-method
title: 如何安全地在单位之间换算
faithful: true
seo_title: "单位换算的方法：用等于 1 的分数安全换算（约分法）"
section: measurement
chapter: unit-conversion
category: 测量
level: 小学
summary: "把换算写成一个等于 1 的分数，乘上去后约掉上下相同的单位，就能安全地把一个单位换成另一个单位。"
interaction: unit-convert
interaction_note: "在单位换算器里试着把不同单位互相换算。"
examples:
  - question: "把 3 km 换算成 m。"
    answer: "3000 m"
    note: "3 km × (1000 m / 1 km) = 3000 m，上下两个 km 约掉。"
  - question: "把 90 kilometers per hour 换算成 meters per second。"
    answer: "25 m/s"
    note: "90 × 1000 / 3600 = 25 m/s。"
  - question: "把 60 mph（每小时英里）换算成 m/s。"
    answer: "约 26.82 m/s"
    note: "1 英里 = 1609 米，60 × 1609 / 3600 ≈ 26.82 m/s。"
exercises:
  - kind: concept
    question: "为什么可以把换算写成一个等于 1 的分数乘上去？"
    options:
      - "因为乘 1 不改变原来的值"
      - "因为分数都等于 1"
      - "因为要把数字变大"
      - "因为单位可以随便消掉"
    answer: 0
    hint: "想想乘 1 会改变一个数的大小吗？"
    note: "等于 1 的分数乘上去不改变值，只改变单位的形式。"
  - kind: calc
    question: "3 km 换算成 m 是多少？"
    options:
      - "300 m"
      - "3000 m"
      - "30 m"
      - "30000 m"
    answer: 1
    hint: "1 km = 1000 m。"
    note: "3 × 1000 = 3000 m。"
  - kind: transfer
    question: "90 千米每小时换算成米每秒是多少？"
    options:
      - "9 m/s"
      - "25 m/s"
      - "90 m/s"
      - "324 m/s"
    answer: 1
    hint: "1 千米 = 1000 米，1 小时 = 3600 秒。"
    note: "90 × 1000 ÷ 3600 = 25 m/s。"
checks:
  - label: "90 千米每小时换算为米每秒"
    value: "90*1000/3600"
    expect: 25
  - label: "3 千米换算为米"
    value: "3*1000"
    expect: 3000
  - label: "60 英里每小时换算为米每秒"
    value: "60*1609/3600"
    expect: "1609/60"
  - label: "1 千米每小时换算为米每秒"
    value: "1000/3600"
    expect: "5/18"
updated: "2026-12-17"
---

<p>我们从一个例子开始：</p>

<div class="mc-orig-example">

	<h3>每小时 90 千米换算成每秒多少米</h3>
	<div class="mc-orig-center"><img src="/images/measure/car-turn.jpg" alt="汽车" height="130" width="400"></div>

<p>1 千米有 1000 米，1 小时有 3600 秒，所以：</p>
<div class="mc-orig-center mc-orig-large">90 千米每小时 × <span class="mc-orig-intbl"><em>1000</em><strong>3600</strong></span><span style="display:inline-block;width:25px;"></span>= 25 米每秒</div>
</div>

<p>我们怎么知道要写成 <span class="mc-orig-intbl"><em>1000</em><strong>3600</strong></span> 而不是 <span class="mc-orig-intbl"><em>3600</em><strong>1000</strong></span>（反过来）呢？</p>
<p>窍门是把换算写成<a href="https://www.mathsisfun.com/fractions-menu.html" target="_blank" rel="noopener">分数</a>！</p>

<div class="mc-orig-example">
	<h3>例子：<b>把 3 km 换算成 m</b>（3 千米换算成米）</h3>

	<p>1 km 里有 1000 m，所以换算很简单，但我们还是按一套步骤来做。</p>
	<p>步骤是：</p>
	<ul>
		<li>把换算写成一个等于 1 的分数</li>
		<li>乘出来（答案里保留所有单位）</li>
		<li>把上下都有的单位约掉</li>
	</ul>
	<p>我们可以把换算写成一个<b>等于 1 的分数</b>：</p>
	<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"><em>1000 m</em><strong>1 km</strong></span> <span style="display:inline-block;width:25px;"></span> = 1</p>
	<p>乘 1 是安全的（不会影响答案）：</p>
	<p class="mc-orig-center mc-orig-larger">3 km × <span class="mc-orig-hilite">1</span> <span style="display:inline-block;width:25px;"></span> = 3 km</p>
	<p>所以我们可以这样做：</p>
	<p class="mc-orig-center mc-orig-larger">3 km × <span class="mc-orig-intbl mc-orig-hilite"> <em>1000 m</em> <strong>1 km</strong></span> <span style="display:inline-block;width:25px;"></span> = <span class="mc-orig-intbl"><em>3000 km &middot; m</em> <strong> 1 km</strong></span></p>
	<p>答案看起来有点怪！但我们还没做完……我们可以把上下都有的单位“约掉”：</p>
	<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"> <em>3000 <span style="text-decoration:line-through">km</span> &middot; m</em> <strong>1 <span style="text-decoration:line-through">km</span></strong></span><span style="display:inline-block;width:25px;"></span>=3000 m</p>
	<p>所以，3 km 等于 3000 m。这个我们本来就知道，但我们要遵循一套<b>步骤</b>，这样遇到难题时才知道该怎么做！</p>
	<p>只要做对了，我们就能约掉上下都有的单位，得到一个干净的答案。</p>
	<div>
	<p>注意：如果做<b>错</b>了（把换算写反了），会得到：</p>
	<p class="mc-orig-center mc-orig-larger" style="border: 3px solid red; border-radius: 10px;">3 km × <span class="mc-orig-intbl"> <em>1 km</em> <strong>1000 m</strong></span><span style="display:inline-block;width:25px;"></span>=<span class="mc-orig-intbl"> <em>3 km &middot; km</em> <strong>1000 m</strong></span></p>
	<p>这样就没法约掉任何单位！</p>
</div>

</div>

<div class="mc-orig-example">
	<h3>例子：<b>km/h</b> 换算成 <b>m/s</b>（每小时千米换算成每秒米）</h3>

	<p>我们分两个阶段来做：</p> <ol>
	<li>从 km/h（每小时千米）到 m/h（每小时米），然后</li>
	<li>从 m/h（每小时米）到 m/s（每秒米）</li> </ol>

	<h4 class="mc-orig-h4">1. 从 km/h（每小时千米）到 m/h（每小时米）</h4>

	<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"> <em>1 km</em> <strong> h</strong></span>  ×  <span class="mc-orig-intbl mc-orig-hilite"><em>1000 m</em><strong>1 km</strong></span> <span style="display:inline-block;width:25px;"></span> = <span class="mc-orig-intbl"> <em>1000 km &middot; m</em> <strong>1 h &middot; km</strong></span></p>
	<p>现在把上下都有的单位“约掉”：</p>
	<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"> <em>1000 <span style="text-decoration:line-through">km</span> &middot; m</em> <strong>1 h &middot; <span style="text-decoration:line-through">km</span></strong> </span> <span style="display:inline-block;width:25px;"></span> = <span class="mc-orig-intbl"> <em>1000 m</em> <strong> 1 h</strong> </span></p>
	<p>现在它是每小时米了。</p>

	<h4 class="mc-orig-h4">2. 从 m/h（每小时米）到 m/s（每秒米）</h4>

	<p>要从 m/h（每小时米）到 m/s（每秒米），我们把“1 小时有 3600 秒”这个换算“倒过来”写，因为我们希望“h”在上面（这样后面就能约掉）：</p>
	<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"> <em>1000 m</em> <strong> 1 h</strong> </span>  ×  <span class="mc-orig-intbl mc-orig-hilite"> <em>1 h</em> <strong>3600 s</strong> </span> <span style="display:inline-block;width:25px;"></span> = <span class="mc-orig-intbl"> <em>1000 m &middot; h</em> <strong>3600 h &middot; s</strong> </span></p>
	<p>然后把上下都有的单位“约掉”：</p>
	<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"> <em>1000 m &middot; <span style="text-decoration:line-through">h</span></em> <strong>3600 <span style="text-decoration:line-through">h</span> &middot; s </strong> </span> <span style="display:inline-block;width:25px;"></span> = <span class="mc-orig-intbl"> <em>1000 m</em> <strong> 3600 s</strong> </span></p>
	<p>所以我们的答案是：</p>
	<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"> <em>1000 m</em> <strong>3600 s</strong> </span> <span style="display:inline-block;width:25px;"></span> = <b>0.2777... m/s</b></p>
	<div class="mc-orig-gap"></div>
<div>
<p>如果做<b>错</b>（把 3600 秒每小时反过来写），会得到：</p>
<p class="mc-orig-center mc-orig-larger" style="border: 3px solid red; border-radius: 10px;"><span class="mc-orig-intbl"> <em>1000 m</em> <strong>1 h</strong></span> × <span class="mc-orig-intbl"> <em>3600 s</em> <strong>1 h</strong></span><span style="display:inline-block;width:25px;"></span>=<span class="mc-orig-intbl"> <em>1000 × 3600 m &middot; s</em> <strong>1 h &middot; h</strong></span></p>
<p>这样就什么也约不掉！</p>
<p>于是我们知道做错了，可以改正。</p>
</div>

<h4 class="mc-orig-h4">一步到位</h4>

<p>有了经验，我们可以像这样一行做完：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"> <em>1 km</em> <strong>1 h</strong></span> × <span class="mc-orig-intbl mc-orig-hilite"> <em>1000 m</em> <strong>1 km</strong> </span> × <span class="mc-orig-intbl mc-orig-hilite"> <em>1 h</em> <strong>3600 s</strong></span></p>

<p class="mc-orig-center mc-orig-larger">=  <span class="mc-orig-intbl"><em>1000 <span style="text-decoration:line-through">km</span> &middot; m &middot; <span style="text-decoration:line-through">h</span></em> <strong>3600 <span style="text-decoration:line-through">h</span> &middot; <span style="text-decoration:line-through">km</span> &middot; s</strong> </span></p>

<p class="mc-orig-center mc-orig-larger">=  <span class="mc-orig-intbl"> <em>1000 m</em> <strong>3600 s</strong></span></p>
<p>或者干脆“边写边划掉”，像这样：</p>
<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"> <em>1 <span style="text-decoration:line-through">km</span></em> <strong>1 <span style="text-decoration:line-through">h</span></strong> </span> × <span class="mc-orig-intbl mc-orig-hilite"> <em>1000 m</em> <strong>1 <span style="text-decoration:line-through">km</span></strong> </span> × <span class="mc-orig-intbl mc-orig-hilite"> <em>1 <span style="text-decoration:line-through">h</span></em> <strong>3600 s</strong> </span> <span style="display:inline-block;width:25px;"></span> = <span class="mc-orig-intbl"> <em>1000 m</em> <strong>3600 s</strong> </span></p>
</div>

<div class="mc-orig-example">
	<h3>例子：60 mph（每小时英里）等于多少 m/s（每秒米）？</h3>

	<p>1 英里有 1609 米，1 小时有 3600 秒</p>
	<p class="mc-orig-center mc-orig-larger"><span class="mc-orig-intbl"> <em>60 mile</em> <strong>h</strong></span> × <span class="mc-orig-intbl mc-orig-hilite"> <em>1609 m</em> <strong>mile</strong></span> × <span class="mc-orig-intbl mc-orig-hilite"> <em>1 h</em> <strong>3600 s</strong></span></p>
	<p class="mc-orig-center mc-orig-larger">= <span class="mc-orig-intbl"> <em>60 × 1609 <span style="text-decoration:line-through">mile</span> &middot; m &middot; <span style="text-decoration:line-through">h</span></em> <strong>3600 <span style="text-decoration:line-through">h</span> &middot; <span style="text-decoration:line-through">mile</span> &middot; s</strong></span></p>
	<p class="mc-orig-center mc-orig-larger">= 26.82 m/s</p>
</div>

<h2>总结</h2>

<p>要点是：</p>
<ul>
	<li>把换算写成一个分数（它等于 1）</li>
	<li>乘出来（答案里保留所有单位）</li>
	<li>把上下都有的单位约掉</li>
</ul>
<div class="mc-orig-gap"></div>
<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=1915&amp;site=1&amp;qs=1915_1916_1039_1040_1913_1914_3720_3721_3722_3723" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1916&amp;site=1&amp;qs=1915_1916_1039_1040_1913_1914_3720_3721_3722_3723" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1039&amp;site=1&amp;qs=1915_1916_1039_1040_1913_1914_3720_3721_3722_3723" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1040&amp;site=1&amp;qs=1915_1916_1039_1040_1913_1914_3720_3721_3722_3723" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1913&amp;site=1&amp;qs=1915_1916_1039_1040_1913_1914_3720_3721_3722_3723" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1914&amp;site=1&amp;qs=1915_1916_1039_1040_1913_1914_3720_3721_3722_3723" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3720&amp;site=1&amp;qs=1915_1916_1039_1040_1913_1914_3720_3721_3722_3723" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3721&amp;site=1&amp;qs=1915_1916_1039_1040_1913_1914_3720_3721_3722_3723" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3722&amp;site=1&amp;qs=1915_1916_1039_1040_1913_1914_3720_3721_3722_3723" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=3723&amp;site=1&amp;qs=1915_1916_1039_1040_1913_1914_3720_3721_3722_3723" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/unit-conversion-tool.html" target="_blank" rel="noopener">单位换算工具</a></li>
<li><a href="https://www.mathsisfun.com/measure/index.html" target="_blank" rel="noopener">测量索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
