---
id: balance-equations
title: 天平与等式
faithful: true
seo_title: "天平与等式：两边同加同减，等式保持平衡图文讲解"
section: algebra
chapter: equations
category: 代数
level: 小学高年级
summary: "当我们从两边加上或减去同样的东西时，等式保持平衡。"
interaction: linear-equation
interaction_note: "用 +x、−x、+1、−1 按钮，试着把天平两边的等式解成 x =（某个数）。"
examples:
  - question: "x + 3 = 7，两边都减去 3 后得到什么？"
    answer: "x = 4"
    note: "两边同减 3：x + 3 − 3 = 7 − 3，得到 x = 4。"
  - question: "x − 2 = 5，两边都加上 2 后得到什么？"
    answer: "x = 7"
    note: "两边同加 2：x − 2 + 2 = 5 + 2，得到 x = 7。"
  - question: "2x + 1 = 9，两边先都减去 1 得到什么？"
    answer: "2x = 8"
    note: "两边同减 1：2x + 1 − 1 = 9 − 1，得到 2x = 8。"
  - question: "x + 5 = 12，怎样让 x 单独留在一边？"
    answer: "两边都减去 5"
    note: "两边都减去 5，左边只剩 x，右边是 12 − 5 = 7。"
exercises:
  - kind: concept
    question: "从等式两边同时减去同一个数，等式会怎样？"
    options:
      - "仍然相等（保持平衡）"
      - "左边变大"
      - "右边变小"
      - "不再相等"
    answer: 0
    hint: "想一想天平两边拿走同样重的东西。"
    note: "从两边加上或减去同样的东西，等式保持平衡。"
  - kind: calc
    question: "解 x + 4 = 9，x 等于多少？"
    options:
      - "5"
      - "13"
      - "4"
      - "9"
    answer: 0
    hint: "两边都减去 4。"
    note: "x + 4 − 4 = 9 − 4，所以 x = 5。"
  - kind: transfer
    question: "天平左边有「x + 2」，右边有 7。要让左边只剩下 x，两边该怎么做？"
    options:
      - "两边都减去 2"
      - "左边减去 2，右边不变"
      - "两边都加上 2"
      - "两边都乘以 2"
    answer: 0
    hint: "对一边做的事，另一边也要做同样的。"
    note: "两边都减去 2：左边剩 x，右边是 7 − 2 = 5，所以 x = 5。"
checks:
  - label: "解 x + 4 = 9"
    solve: "x + 4 = 9"
    for: x
    expect: "5"
  - label: "解 x + 3 = 7"
    solve: "x + 3 = 7"
    for: x
    expect: "4"
  - label: "解 x − 2 = 5"
    solve: "x - 2 = 5"
    for: x
    expect: "7"
  - label: "解 2x + 1 = 9"
    solve: "2*x + 1 = 9"
    for: x
    expect: "4"
  - label: "解 x + 5 = 12"
    solve: "x + 5 = 12"
    for: x
    expect: "7"
  - label: "两边同减 3 后的右边：7 − 3"
    value: "7 - 3"
    expect: "4"
  - label: "两边同加 2 后的右边：5 + 2"
    value: "5 + 2"
    expect: "7"
updated: "2026-12-16"
---

<p class="mc-orig-center"><i>代数很好玩——你会去解谜题！</i></p>

<p>当我们从两边加上或减去同样的东西时，等式<b>保持平衡</b>。</p>
<p>看下面的等式，试着用 <span class="mc-orig-larger">+x、−x、+1、−1</span> 按钮得到「x =（某个数）」。</p>
<div class="mc-orig-gap"></div>

<div class="mc-mif-widget" data-mif-widget="balance-scale"></div>
<div class="mc-orig-gap"></div>

<h2>可以试试</h2>

<p>每个「方程」都会有一个像「x=2」（或者也许是「x=3」，等等）这样的解。试着看看这个答案能被藏成多少种不同的样子。</p>
<ul class="mc-orig-list-large">
	<li>首先，试着通过加和减来<b>解</b>这个方程，直到得到像 <b class="mc-orig-large">x =（数）</b> 这样的答案</li>
	<li>然后再加一加、减一减，直到得到 <span class="mc-orig-large">x − <b class="mc-orig-large">（数）</b> = 0</span></li>
	<li>然后只要加减不同的数量，看看所有可能的情况</li>
</ul>
<p><i>现在按「新方程」，再试几个……！</i></p>
<div class="mc-orig-gap"></div>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/introduction-multiply.html" target="_blank" rel="noopener">代数入门——乘法</a></li>
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数目录</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 2 项先打开数学乐原文。</p>
</div>
