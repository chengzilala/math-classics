---
id: factors-multiples
title: 因数与倍数
faithful: true
seo_title: "因数与倍数"
section: numbers
chapter: counting
category: 数
level: 小学
summary: 因数和倍数是不同的两回事；因数是我们相乘得到这个数的数，倍数是把这个数乘以一个整数得到的结果。
interaction: factors-multiples
interaction_note: 拖动滑块选一个数，看它的全部因数，以及它的前几个倍数。
examples:
  - question: 例子：6 的正因数和它的一些倍数
    answer: "6 的因数是 1、2、3、6；6 的倍数是 0、6、12……"
    note: 1 × 6 = 6，2 × 3 = 6；0 × 6 = 0，1 × 6 = 6，2 × 6 = 12。
  - question: 例子：12 的因数
    answer: "3 和 4、2 和 6、1 和 12 都是 12 的因数"
    note: 还有负因数 −1、−2、−3、−4、−6 和 −12。
  - question: 例子：3 的倍数
    answer: "…、−9、−6、−3、0、3、6、9、…"
    note: 15 是 3 的倍数（3 × 5 = 15），16 不是 3 的倍数。
  - question: 例子：5 的倍数
    answer: "…、−15、−10、−5、0、5、10、15、…"
    note: 10 是 5 的倍数（5 × 2 = 10），11 不是 5 的倍数。
exercises:
  - kind: concept
    question: 下面哪个数是 12 的因数？
    options:
      - "5"
      - "6"
      - "8"
      - "9"
    answer: 1
    hint: 用 12 除以它，看能不能除尽没有余数。
    note: 12 ÷ 6 = 2，没有余数，所以 6 是 12 的因数。
  - kind: calc
    question: 8 的前 3 个倍数是多少？
    options:
      - "8、16、24"
      - "8、16、32"
      - "8、9、10"
      - "1、2、4"
    answer: 0
    hint: 用 8 分别乘 1、2、3。
    note: 8 × 1 = 8，8 × 2 = 16，8 × 3 = 24。
  - kind: transfer
    question: 12 和 18 的最大公因数是多少？
    options:
      - "2"
      - "3"
      - "6"
      - "36"
    answer: 2
    hint: 把两个数的因数都列出来，找共同里面最大的一个。
    note: 12 的因数 1、2、3、4、6、12；18 的因数 1、2、3、6、9、18；共同最大的因数是 6。
checks:
  - label: 18 的全部因数之和
    value: "1 + 2 + 3 + 6 + 9 + 18"
    expect: "39"
  - label: 6 的前 4 个倍数之和
    value: "6 + 12 + 18 + 24"
    expect: "60"
  - label: 6 整除 12
    value: "12 / 6"
    expect: "2"
  - label: 12 是 4 的倍数
    value: "12 / 4"
    expect: "3"
updated: "2026-12-16"
---

<p>因数和倍数是<b>不同</b>的两回事。</p>
<p>但它们都跟<b>乘法</b>有关：</p>
<ul>
<li>因数是我们相乘来得到这个数的那些数</li>
<li>倍数是把这个数乘以一个<a href="https://www.mathsisfun.com/whole-numbers.html" target="_blank" rel="noopener">整数</a>（不是分数）之后得到的结果</li>
</ul>

<div class="mc-orig-example">
<h3>例子：6 的正因数和它的一些倍数：</h3>

<p class="mc-orig-center"><img src="/images/numbers/factors-multiples.svg" alt="6 的因数（1, 2, 3, 6）与 6 的倍数（6, 12, 18...）对比" width="370" height="98"></p>
<p>因数：</p>
<ul>
<li>1 × 6 = 6，所以 <b>1</b> 和 <b>6</b> 是 6 的因数</li>
<li>2 × 3 = 6，所以 <b>2</b> 和 <b>3</b> 是 6 的因数</li>
</ul>
<p>倍数：</p>
<ul>
<li>0 × 6 = 0，所以 <b>0</b> 是 6 的倍数</li>
<li>1 × 6 = 6，所以 <b>6</b> 是 6 的倍数</li>
<li>2 × 6 = 12，所以 <b>12</b> 是 6 的倍数</li>
<li>以此类推</li>
</ul>
<p>（注意：也有负的因数和倍数）</p>
</div>

<p>详细说说：</p>

## 因数

<p>「因数」是我们可以<b>相乘</b>来得到另一个数的数：</p>
<p class="mc-orig-center"><img src="/images/numbers/factor-2x3.svg" alt="等式 2 乘 3 等于 6，其中 2 和 3 标为因数" width="181" height="70"><br>
<br>
<span class="mc-orig-larger">2 和 3 是 6 的因数</span></p>
<p>一个数可以有<b>很多</b>个因数。</p>

<div class="mc-orig-example">
<h3>例子：12</h3>

<ul>
<li>3 × 4 = 12，所以 <b>3</b> 和 <b>4</b> 是 12 的因数</li>
<li>还有 2 × 6 = 12，所以 <b>2</b> 和 <b>6</b> 也是 12 的因数，</li>
<li>以及 1 × 12 = 12，所以 <b>1</b> 和 <b>12</b> 也是 12 的因数</li>
</ul>
<p>而且因为<a href="https://www.mathsisfun.com/multiplying-negatives.html" target="_blank" rel="noopener">负负得正</a>，−1、−2、−3、−4、−6 和 −12 也是 12 的因数：</p>
<ul>
<li>(−1) × (−12) = 12</li>
<li>(−2) × (−6) = 12</li>
<li>(−3) × (−4) = 12</li>
</ul>
<p>所以 12 的全部因数是：</p>
<p class="mc-orig-center"><b>1、2、3、4、6 和 12</b><br>
还有 <b>−1、−2、−3、−4、−6 和 −12</b></p>
</div>

<p>了解<a href="https://www.mathsisfun.com/greatest-common-factor.html" target="_blank" rel="noopener">最大公因数</a>，以及如何找出<a href="https://www.mathsisfun.com/numbers/factors-all-tool.html" target="_blank" rel="noopener">一个数的全部因数</a>。</p>

## 倍数

<p>倍数是把一个数<b>乘以一个<a href="https://www.mathsisfun.com/whole-numbers.html" target="_blank" rel="noopener">整数</a></b>（不是分数）得到的结果。</p>

<div class="mc-orig-example">
<h3>例子：3 的倍数有</h3>

<p class="mc-orig-center mc-orig-larger">…、−9、−6、−3、0、3、6、9、…</p>
<p class="mc-orig-center"><img src="/images/numbers/multiples-3.svg" alt="数轴上标出 3 的倍数，从负 9 到正 9" width="502" height="73"></p>
<p>例子：15 <b>是</b> 3 的倍数，因为 3 × 5 = 15<br>
例子：16 <b>不是</b> 3 的倍数</p>
</div>

<div class="mc-orig-example">
<h3>例子：5 的倍数有</h3>

<p class="mc-orig-center mc-orig-larger">…、−15、−10、−5、0、5、10、15、…</p>
<p class="mc-orig-center"><img src="/images/numbers/multiples-5.svg" alt="数轴上等间隔标出 5 的倍数" width="511" height="73"></p>
<p>例子：10 <b>是</b> 5 的倍数，因为 5 × 2 = 10<br>
例子：11 <b>不是</b> 5 的倍数</p>
</div>

<h3>任何东西的倍数</h3>

<p>我们必须<b>乘以一个整数</b>，但被乘的那个数可以是任何东西。</p>

<div class="mc-orig-example">
<h3>例子：<a href="https://www.mathsisfun.com/numbers/pi.html" target="_blank" rel="noopener" title="圆周率"><span class="mc-orig-times">π</span></a> 的倍数</h3>

<p class="mc-orig-center mc-orig-larger">…、−2<span class="mc-orig-times">π</span>、−<span class="mc-orig-times">π</span>、0、<span class="mc-orig-times">π</span>、2<span class="mc-orig-times">π</span>、3<span class="mc-orig-times">π</span>、4<span class="mc-orig-times">π</span>、…</p>
</div>

## 有多少？

<p>任何数（比如 6）都有……</p>
<ul>
<li>……<b>有限</b>个因数。6 只有 8 个因数：1、2、3、6、−1、−2、−3、−6</li>
<li>……<b>无限</b>（数不完）个倍数（…、−12、−6、0、6、12、…）</li>
</ul>
<div style="height: 16px; clear: both;"></div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/numbers/factors-all-tool.html" target="_blank" rel="noopener">一个数的全部因数</a></li>
<li><a href="https://www.mathsisfun.com/numbers/factors-multiples-table.html" target="_blank" rel="noopener">因数与倍数表</a></li>
<li><a href="https://www.mathsisfun.com/least-common-multiple.html" target="_blank" rel="noopener">最小公倍数</a></li>
<li><a href="/topics/numbers/">数索引</a><a class="mc-orig-related__src" href="https://www.mathsisfun.com/numbers/index.html" target="_blank" rel="noopener">原文↗</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。「一个数的全部因数」「因数与倍数表」「最小公倍数」本站尚未收录，先打开数学乐原文；「数索引」进本站对应课程目录（旁附原文链接）。</p>
</div>
