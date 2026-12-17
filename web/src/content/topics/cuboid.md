---
id: cuboid
title: 长方体、矩形棱柱和正方体
faithful: true
seo_title: "长方体（矩形棱柱）和正方体：特征、表面积与体积公式图文讲解"
section: geometry
chapter: solids
category: 几何
level: 小学
summary: "长方体是有六个平面、所有角都是直角、所有面都是长方形的盒子形状；正方体是长、宽、高都相等的特殊长方体。"
interaction: rect-area
interaction_note: "拖动长方形的顶点改变长和宽，下面实时显示面积变化。"
examples:
  - question: "一个长方体长 10、宽 4、高 5，它的表面积是多少？"
    answer: "220"
    note: "A = 2wl + 2lh + 2hw = 2×4×10 + 2×10×5 + 2×5×4 = 80 + 100 + 40 = 220。"
  - question: "同一个长方体（长 10、宽 4、高 5）的体积是多少？"
    answer: "200"
    note: "V = lwh = 10 × 4 × 5 = 200。"
  - question: "鱼缸宽 140 厘米、前后深 50 厘米、水深 60 厘米，里面有多少升水？"
    answer: "420 升"
    note: "140 × 50 × 60 = 420,000 厘米³；1 升 = 1,000 厘米³，所以是 420 升。"
  - question: "一个棱长为 3 厘米的正方体，体积是多少立方厘米？"
    answer: "27"
    note: "正方体是长、宽、高都相等的长方体，V = 3 × 3 × 3 = 27 立方厘米。"
exercises:
  - kind: concept
    question: "下面哪一句正确描述了长方体？"
    options:
      - 有六个平面，所有角都是直角，所有面都是长方形
      - 有一个曲面，没有角
      - 底面是圆，侧面是曲面
      - 所有棱的长度都相等
    answer: 0
    hint: "长方体的每个面都是平的，每个角都是直角。"
    note: "长方体有六个平面、所有角都是直角、所有面都是长方形；所有棱都相等的是正方体。"
  - kind: calc
    question: "一个长方体长 8、宽 3、高 2，它的表面积是多少？"
    options:
      - "92"
      - "48"
      - "52"
      - "46"
    answer: 0
    hint: "用公式 A = 2wl + 2lh + 2hw。"
    note: "2×3×8 + 2×8×2 + 2×3×2 = 48 + 32 + 12 = 92。"
  - kind: transfer
    question: "一个长方体鱼缸宽 100 厘米、前后深 40 厘米、水深 50 厘米，能装多少升水？"
    options:
      - "200 升"
      - "200,000 升"
      - "20 升"
      - "2,000 升"
    answer: 0
    hint: "先算立方厘米，再除以 1,000。"
    note: "100 × 40 × 50 = 200,000 厘米³，除以 1,000 得到 200 升。"
checks:
  - label: 长 10 宽 4 高 5 的长方体表面积
    value: "2*4*10 + 2*10*5 + 2*5*4"
    expect: "220"
  - label: 长 10 宽 4 高 5 的长方体体积
    value: "10*4*5"
    expect: "200"
  - label: 鱼缸水的体积（立方厘米）
    value: "140*50*60"
    expect: "420000"
  - label: 鱼缸水的容积（升）
    value: "140*50*60/1000"
    expect: "420"
  - label: 棱长 3 的正方体体积
    value: "3**3"
    expect: "27"
  - label: 长 8 宽 3 高 2 的长方体表面积
    value: "2*3*8 + 2*8*2 + 2*3*2"
    expect: "92"
  - label: 鱼缸 100×40×50 的容积（升）
    value: "100*40*50/1000"
    expect: "200"
updated: "2026-12-17"
---

<p class="mc-orig-center"><i>转到<a href="#Area">表面积</a>或<a href="#Volume">体积</a>。</i></p>
<p class="mc-orig-float-rt"><img src="/images/geometry/cuboid-lwh.svg" alt="长方体" height="154" width="218"></p>
<p class="mc-orig-larger">一个<b>长方体</b>是盒子形状的物体。</p>
<p>它有六个平面，而且所有角都是<a href="https://www.mathsisfun.com/rightangle.html" target="_blank" rel="noopener">直角</a>。</p>
<p>并且它所有的面都是长方形。</p>
<p>它也是一个<a href="https://www.mathsisfun.com/geometry/prisms.html" target="_blank" rel="noopener">棱柱</a>，因为沿着长度方向它有相同的横截面。实际上它是一个<b>矩形棱柱</b>。</p>

<h2>长方体的例子</h2>

<p>长方体在我们的世界里非常常见，从盒子到建筑物，到处都能看到它们。我们甚至可以把它们放进别的长方体里面！</p>
<div class="mc-orig-center">
<div class="mc-orig-box"> <img src="/images/geometry/cuboid-building.jpg" alt="长方体建筑" height="150" width="96"><br>
一栋建筑</div>
<div class="mc-orig-box"> <img src="/images/geometry/cuboid-apple-box.jpg" alt="长方体苹果盒" height="150" width="114"><br>
带槽口当把手的<br>
盒子</div>
<div class="mc-orig-box"> <img src="/images/geometry/cuboid-cornell-box.jpg" alt="长方体盒子" height="150" width="150"><br>
长方体房间里的<br>
长方体</div>
<div class="mc-orig-box"> <img src="/images/geometry/cuboid-train-boxes.jpg" alt="长方体模型火车盒" height="150" width="177"><br>
模型火车的盒子</div>
<div class="mc-orig-box"><img src="/images/geometry/cuboid-mpossible.svg" alt="不可能的长方体" height="151" width="148"><br>
这下可太离谱了！</div>
</div>

<h2>方形棱柱</h2>

<div class="mc-orig-float-lt"><img src="/images/geometry/cuboid-blue.svg" alt="长方体" height="133" width="188"></div>
<p>当至少有两个长度相等时，它也可以叫作<b>方形棱柱</b>。</p>
<p>（注意：如果愿意，我们仍然可以叫它矩形棱柱！）</p>
<div style="clear:both"></div>

<h2>正方体</h2>

<p class="mc-orig-float-rt"><a href="https://www.mathsisfun.com/geometry/hexahedron.html" target="_blank" rel="noopener"><img src="/images/geometry/cube-blue.svg" alt="正方体" height="157" width="191"></a></p>
<p>当所有长度都相等（并且所有角都是直角）时，它就是<b><a href="https://www.mathsisfun.com/geometry/hexahedron.html" target="_blank" rel="noopener">正方体</a></b><a href="https://www.mathsisfun.com/geometry/hexahedron.html" target="_blank" rel="noopener">（或六面体）</a>，而且每个面都是正方形。</p>
<p>正方体仍然是一个棱柱。</p>
<p>而且正方体是<a href="https://www.mathsisfun.com/platonic_solids.html" target="_blank" rel="noopener">柏拉图立体</a>之一。</p>
<div class="mc-orig-gap"></div>所以：
<ul class="mc-orig-disc">
	<li>正方体只是方形棱柱的一种特殊情况，并且</li>
	<li>方形棱柱只是矩形棱柱的一种特殊情况，并且</li>
	<li>它们全都是长方体！</li>
</ul><br>

<div class="mc-orig-words">
<p>“cuboid”（长方体）这个名字来自“cube”（立方体）和<i><b>-oid</b></i>（意思是相似，或像……），所以它的意思是“它<i>像</i>一个立方体”。</p>
<p>当说到地球是一个椭球体（不完全是一个球体，但很接近）时，也用到了 <b><i>-oid</i></b>。</p>
</div>

<h2 id="Area">表面积</h2>

<p>表面积可以用下面的公式求出：</p>
<p class="mc-orig-center mc-orig-large">面积 = 2 × 宽 × 长 + 2 × 长 × 高 + 2 × 宽 × 高</p>
<p class="mc-orig-float-lt"><img src="/images/geometry/cuboid-area.svg" alt="长方体表面积 2wl、2lh 和 2hw" height="243" width="172"></p>
<div class="mc-orig-gap"></div>

<p class="mc-orig-center">它可以简写为：</p>
<p class="mc-orig-center"><span class="mc-orig-largest">A = 2wl + 2lh + 2hw</span></p>
<div style="clear:both"></div>

<div class="mc-orig-example">
	<h3>例子：求这个长方体的表面积</h3>

	<p class="mc-orig-center"><img src="/images/geometry/cuboid-example.svg" alt="长方体 10×4×5" height="141" width="206"></p>
	<div class="mc-orig-two">
	<div class="mc-orig-lt">A</div>
<div class="mc-orig-rt">= 2wl + 2lh + 2hw</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 2×4×10 + 2×10×5 + 2×5×4</div>
<div class="mc-orig-lt"></div>
<div class="mc-orig-rt">= 80 + 100 + 40</div>
<div class="mc-orig-lt"></div>

<div class="mc-orig-rt">= 220</div>
</div>

</div>

<h2 id="Volume">体积</h2>

<p><a href="https://www.mathsisfun.com/cuboid.html" target="_blank" rel="noopener">长方体的体积</a>可以用下面的公式求出：</p>
<p class="mc-orig-center"><span class="mc-orig-larger">体积 = 长 × 宽 × </span> <span class="mc-orig-larger">高</span></p>
<p>它<span class="mc-orig-center">可以</span>简写为：</p>
<p class="mc-orig-center mc-orig-larger">V = l × w × h</p>
<p>或者更简单：</p>
<p class="mc-orig-center mc-orig-larger">V = lwh</p>

<div class="mc-orig-example">
	<h3>例子：求这个长方体的体积</h3>

	<div class="mc-orig-center"><img src="/images/geometry/cuboid-example.svg" alt="长方体 10×5×4" height="141" width="206"></div>
<div class="mc-orig-two">
<div class="mc-orig-lt">V</div>
<div class="mc-orig-rt">= lwh</div>
<div class="mc-orig-lt"></div>

<div class="mc-orig-rt">= 10 × 4 × 5</div>
<div class="mc-orig-lt"></div>

<div class="mc-orig-rt">= 200</div>
</div>

</div>

<div class="mc-orig-example">
	<h3>例子：山姆想给鱼缸加水</h3>

	<div class="mc-orig-center"><img src="/images/geometry/fish-tank.jpg" alt="长方体 10×5×4" height="238" width="400"></div>
<p>它宽 140 厘米，前后深 50 厘米。水深 60 厘米：</p>
<div class="mc-orig-two">
<div class="mc-orig-lt">V</div>
<div class="mc-orig-rt">= lwh</div>
<div class="mc-orig-lt"></div>

<div class="mc-orig-rt">= 140 厘米 × 50 厘米 × 60 厘米</div>
<div class="mc-orig-lt"></div>

<div class="mc-orig-rt">= 420,000 厘米<sup>3</sup></div>
</div>

<p>一<a href="https://www.mathsisfun.com/measure/metric-volume.html" target="_blank" rel="noopener">升</a>是 1,000 厘米<sup>3</sup>，所以那是 <b>420 升</b>水</p>
</div>

<div class="mc-orig-gap"></div>

<div class="mc-orig-questions">
<span class="mc-orig-questions__badge">到你了：<small>（英语）</small></span>
<a href="https://www.mathopolis.com/questions/q.php?id=859&amp;site=1&amp;qs=859_860_1816_1817_1818_1819_1820_1821_1822_1823" target="_blank" rel="noopener">问题1&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=860&amp;site=1&amp;qs=859_860_1816_1817_1818_1819_1820_1821_1822_1823" target="_blank" rel="noopener">问题2&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1816&amp;site=1&amp;qs=859_860_1816_1817_1818_1819_1820_1821_1822_1823" target="_blank" rel="noopener">问题3&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1817&amp;site=1&amp;qs=859_860_1816_1817_1818_1819_1820_1821_1822_1823" target="_blank" rel="noopener">问题4&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1818&amp;site=1&amp;qs=859_860_1816_1817_1818_1819_1820_1821_1822_1823" target="_blank" rel="noopener">问题5&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1819&amp;site=1&amp;qs=859_860_1816_1817_1818_1819_1820_1821_1822_1823" target="_blank" rel="noopener">问题6&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1820&amp;site=1&amp;qs=859_860_1816_1817_1818_1819_1820_1821_1822_1823" target="_blank" rel="noopener">问题7&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1821&amp;site=1&amp;qs=859_860_1816_1817_1818_1819_1820_1821_1822_1823" target="_blank" rel="noopener">问题8&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1822&amp;site=1&amp;qs=859_860_1816_1817_1818_1819_1820_1821_1822_1823" target="_blank" rel="noopener">问题9&nbsp;</a>
<a href="https://www.mathopolis.com/questions/q.php?id=1823&amp;site=1&amp;qs=859_860_1816_1817_1818_1819_1820_1821_1822_1823" target="_blank" rel="noopener">问题10&nbsp;</a>
</div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/geometry/hexahedron.html" target="_blank" rel="noopener">正方体（六面体）</a></li>
<li><a href="https://www.mathsisfun.com/geometry/prisms.html" target="_blank" rel="noopener">棱柱</a></li>
<li><a href="https://www.mathsisfun.com/geometry/index.html" target="_blank" rel="noopener">几何索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：以上链接均打开数学乐原页。</p>
</div>
