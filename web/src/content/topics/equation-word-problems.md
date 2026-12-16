---
id: equation-word-problems
title: 方程应用题
faithful: true
seo_title: "方程应用题是什么？读题、列式与解应用题图文讲解"
section: algebra
chapter: equations
category: 代数
level: 初中
summary: "方程应用题就是把文字里的数量关系写成方程，再解出来回答问题。"
interaction: equation-word
interaction_note: "拖动滑块试不同的笔单价 x，看 3 支笔加 2 元书签的总价何时等于 11 元。"
examples:
  - question: "一个人拿着一些气球，风把其中 5 个吹走了，他还剩 6 个。他一开始拿了几个气球？"
    answer: "11 个"
    note: "设一开始有 x 个，吹走 5 个后剩 6 个：x − 5 = 6，所以 x = 11。"
  - question: "一个数加上 4 等于 9，这个数是多少？"
    answer: "5"
    note: "设这个数为 x：x + 4 = 9，x = 5。"
  - question: "一个数减去 3 等于 8，这个数是多少？"
    answer: "11"
    note: "设这个数为 x：x − 3 = 8，x = 11。"
  - question: "3 支同样的笔和 1 个 2 元的书签一共 11 元，每支笔多少元？"
    answer: "3 元"
    note: "设每支笔 x 元：3x + 2 = 11，3x = 9，x = 3。"
exercises:
  - kind: concept
    question: "解应用题时，把要求的未知量设成字母后，下一步通常做什么？"
    options:
      - "按题意列出方程"
      - "直接猜答案"
      - "把题目抄一遍"
      - "随便选一个运算"
    answer: 0
    hint: "设好未知数后，要把文字里的关系「翻译」成等式。"
    note: "设未知数之后，按题目里的数量关系列出方程，再解方程。"
  - kind: calc
    question: "气球被风吹走 5 个后还剩 6 个，一开始有几个？"
    options:
      - "11 个"
      - "1 个"
      - "6 个"
      - "5 个"
    answer: 0
    hint: "设一开始有 x 个：x − 5 = 6。"
    note: "x − 5 = 6，所以 x = 6 + 5 = 11。"
  - kind: transfer
    question: "一个数加上 4 等于 9，列方程求这个数，下面哪个方程正确？"
    options:
      - "x + 4 = 9"
      - "x − 4 = 9"
      - "4x = 9"
      - "x + 9 = 4"
    answer: 0
    hint: "「加上 4 等于 9」就是 x + 4 = 9。"
    note: "设这个数为 x，「加上 4 等于 9」写成 x + 4 = 9，解得 x = 5。"
checks:
  - label: "气球总数：6 + 5"
    value: "6 + 5"
    expect: "11"
  - label: "解 x − 5 = 6"
    solve: "x - 5 = 6"
    for: x
    expect: "11"
  - label: "解 x + 4 = 9"
    solve: "x + 4 = 9"
    for: x
    expect: "5"
  - label: "解 x − 3 = 8"
    solve: "x - 3 = 8"
    for: x
    expect: "11"
  - label: "解 3x + 2 = 11"
    solve: "3*x + 2 = 11"
    for: x
    expect: "3"
  - label: "验算：3 支 3 元的笔加 2 元书签"
    value: "3 * 3 + 2"
    expect: "11"
updated: "2026-12-16"
---

<p>你能回答这样的问题吗：</p>

<div class="mc-orig-center mc-orig-large">「一个人拿着一些气球，但风把其中 5 个吹走了。他还剩 6 个气球。他一开始拿了多少个？」</div>

<p>到这里练一练：</p>

<div style="display: flex; flex-direction: column; gap: 14px; margin: 20px 0;">
<div style="display: flex; align-items: center; gap: 14px;"><img src="/images/style/plus.svg" alt="加法" height="44" width="44"><a href="https://www.mathsisfun.com/algebra/word-questions-addition.html" target="_blank" rel="noopener">应用题——加法</a></div>
<div style="display: flex; align-items: center; gap: 14px;"><img src="/images/style/minus.svg" alt="减法" height="44" width="44"><a href="https://www.mathsisfun.com/algebra/word-questions-subtraction.html" target="_blank" rel="noopener">应用题——减法</a></div>
<div style="display: flex; align-items: center; gap: 14px;"><img src="/images/style/word.svg" alt="综合" height="46" width="44"><a href="https://www.mathsisfun.com/algebra/word-questions-1.html" target="_blank" rel="noopener">应用题——综合</a></div>
</div>

<p>&nbsp;</p>
<p>想看更多数学题，可以到 Mathopolis 的<a href="https://www.mathopolis.com/questions/index.php" target="_blank" rel="noopener">数学题库</a>去看看。</p>
<p><br></p>

<div class="mc-orig-related">
<span class="mc-orig-related__badge">这里是更多：</span>
<ul class="mc-orig-related__list">
<li><a href="https://www.mathsisfun.com/algebra/index.html" target="_blank" rel="noopener">代数索引</a></li>
<li><a href="https://www.mathsisfun.com/numbers/index.html" target="_blank" rel="noopener">数索引</a></li>
</ul>
<p class="mc-orig-related__note">特别说明：本站按数学乐目录逐步补全。以上 2 项先打开数学乐原文。</p>
</div>
