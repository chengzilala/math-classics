---
id: fractions
title: 分数
seo_title: "分数是什么意思？分子分母、读法、约分通分图文讲解 + 在线练习"
section: numbers
chapter: fractions
category: 数
level: 小学
summary: 分数表示把一个整体平均分成若干份后取其中的几份：分母说平均分成几份，分子说取了几份。
interaction: fraction-playground
interaction_note: 拖一拖分子和分母，看披萨、色条以及最简分数、小数、百分数怎么跟着变。
examples:
  - question: 一个披萨平均切成 8 块，你吃了 3 块，吃了多少？
    answer: 3/8（八分之三）
    note: 分母 8 表示切成 8 份，分子 3 表示取了其中 3 份。
  - question: 5/8 怎么读？
    answer: 八分之五
    note: 读分数先读分母、再读分子；写的时候分子在上、分母在下。
  - question: 7/4 是假分数，化成带分数是多少？
    answer: 1 又 3/4
    note: 7 ÷ 4 = 1 余 3，商 1 是整数部分，余数 3 做分子，分母不变。
  - question: 6/8 约分成最简分数？
    answer: 3/4
    note: 分子分母同时除以 2；再想除就没有了，所以 3/4 是最简分数。
  - question: 1/2 + 1/4 等于多少？
    answer: 3/4
    note: 先通分：1/2 = 2/4，再算 2/4 + 1/4 = 3/4。
  - question: 2/3 + 1/6 等于多少？
    answer: 5/6
    note: 通分：2/3 = 4/6，4/6 + 1/6 = 5/6。
  - question: 3/4 - 1/6 等于多少？
    answer: 7/12
    note: 通分成 9/12 与 2/12，相减得 7/12。
  - question: 2/3 和 3/5 哪个大？
    answer: 2/3
    note: 通分成 10/15 与 9/15，10 大于 9；也可以化成小数 0.667 与 0.6 来比。
  - question: 3/8 化成小数和百分数是多少？
    answer: 0.375，也就是 37.5%
    note: 分数就是除法：3 ÷ 8 = 0.375；小数乘 100 再加百分号就是 37.5%。
  - question: 2/5 × 5/6 等于多少？
    answer: 1/3
    note: 分子乘分子、分母乘分母：10/30，再约分成 1/3。
  - question: 1/2 ÷ 1/4 等于多少？
    answer: 2
    note: 除以一个分数等于乘它的倒数：1/2 × 4/1 = 2。
exercises:
  - kind: concept
    question: 分数 5/8 里的 8 表示什么？
    options:
      - 把 1 平均分成 8 份
      - 取了 8 份
      - 一共有 8 个这样的分数
      - 分子是 8
    answer: 0
    hint: 下面的数说「分成几份」，上面的数说「取几份」。
    note: 下面叫分母，上面叫分子——分母定每份多大，分子定取了多少。
  - kind: concept
    question: 下面哪个分数是假分数？
    options:
      - 7/4
      - 3/4
      - 1/2
      - 5/9
    answer: 0
    hint: 分子大于或等于分母的分数叫假分数。
    note: 7/4 的分子 7 大于分母 4，所以它是假分数；其余三个都小于 1。
  - kind: concept
    question: 分数的分母能不能是 0？
    options:
      - 不能，因为不能把整体平均分成 0 份
      - 能，结果总是 0
      - 能，结果总是 1
      - 只有分子是 0 时才能
    answer: 0
    hint: 分母的意思是「平均分成几份」。
    note: 分成 0 份这件事做不到，所以分母必须是不为 0 的整数。
  - kind: calc
    question: 12/18 约分成最简分数是多少？
    options:
      - 2/3
      - 3/4
      - 6/9
      - 1/2
    answer: 0
    hint: 分子分母先同时除以 6。
    note: 12 ÷ 6 = 2，18 ÷ 6 = 3，得 2/3；6/9 还能再除以 3，不算最简。
  - kind: calc
    question: 1/3 + 1/6 等于多少？
    options:
      - 1/2
      - 2/9
      - 1/9
      - 1/3
    answer: 0
    hint: 先通分成同分母，1/3 = 2/6。
    note: 2/6 + 1/6 = 3/6，约分后是 1/2。分母不能直接相加。
  - kind: calc
    question: 3/4 - 1/6 等于多少？
    options:
      - 7/12
      - 1/2
      - 5/12
      - 2/3
    answer: 0
    hint: 4 和 6 的最小公倍数是 12。
    note: 3/4 = 9/12，1/6 = 2/12，相减得 7/12。
  - kind: calc
    question: 3/8 化成小数是多少？
    options:
      - 0.375
      - 0.38
      - 2.666…
      - 0.8
    answer: 0
    hint: 分数就是除法：用分子除以分母。
    note: 3 ÷ 8 = 0.375；反过来 0.375 × 8 = 3。
  - kind: calc
    question: 2/5 × 5/6 等于多少？
    options:
      - 1/3
      - 2/11
      - 10/11
      - 5/6
    answer: 0
    hint: 分子乘分子、分母乘分母，再约分。
    note: 2×5 = 10，5×6 = 30，10/30 约分得 1/3。
  - kind: transfer
    question: 一根绳子长 3/4 米，剪去 1/4 米，还剩多少米？
    options:
      - 1/2 米
      - 1/4 米
      - 2/3 米
      - 1 米
    answer: 0
    hint: 同分母分数相减，分母不变、分子相减。
    note: 3/4 - 1/4 = 2/4，约分得 1/2 米。
  - kind: transfer
    question: 一本书读了 2/5，还剩几分之几没读？
    options:
      - 3/5
      - 2/5
      - 1/5
      - 1/2
    answer: 0
    hint: 把整本书看作 1，也就是 5/5。
    note: 1 - 2/5 = 5/5 - 2/5 = 3/5。
  - kind: transfer
    question: 1/2 ÷ 1/4 等于多少？
    options:
      - "2"
      - 1/8
      - 1/2
      - "4"
    answer: 0
    hint: 除以 1/4 等于乘 4。
    note: 1/2 ÷ 1/4 = 1/2 × 4 = 2；也可以想成「半块里能装下几个四分之一块」。
  - kind: transfer
    question: 2/3 和 3/5 哪个大？
    options:
      - 2/3
      - 3/5
      - 一样大
      - 无法比较
    answer: 0
    hint: 通分成分母 15 再比分子。
    note: 10/15 与 9/15，所以 2/3 大。也可以化成小数：0.667 与 0.6。
checks:
  - label: 3/8 化成小数
    value: "3/8"
    expect: "0.375"
  - label: 6/8 约分
    value: "6/8"
    expect: "3/4"
  - label: 12/18 约分
    value: "12/18"
    expect: "2/3"
  - label: 7/4 化为带分数前的值
    value: "7/4"
    expect: "7/4"
  - label: 1/2 + 1/4
    value: "1/2 + 1/4"
    expect: "3/4"
  - label: 2/3 + 1/6
    value: "2/3 + 1/6"
    expect: "5/6"
  - label: 3/4 - 1/6
    value: "3/4 - 1/6"
    expect: "7/12"
  - label: 2/3 与 3/5 之差
    value: "2/3 - 3/5"
    expect: "1/15"
  - label: 2/5 × 5/6
    value: "2/5 * 5/6"
    expect: "1/3"
  - label: 1/2 ÷ 1/4
    value: "1/2 / (1/4)"
    expect: "2"
  - label: 3/4 - 1/4
    value: "3/4 - 1/4"
    expect: "1/2"
  - label: 1 - 2/5
    value: "1 - 2/5"
    expect: "3/5"
  - label: 3/8 + 2/8
    value: "3/8 + 2/8"
    expect: "5/8"
  - label: 5/6 - 2/6
    value: "5/6 - 2/6"
    expect: "1/2"
  - label: 1/2 + 1/3
    value: "1/2 + 1/3"
    expect: "5/6"
  - label: 2/3 × 3/4
    value: "2/3 * 3/4"
    expect: "1/2"
  - label: 3/4 ÷ 2/5
    value: "3/4 / (2/5)"
    expect: "15/8"
  - label: 1/4 化成小数
    value: "1/4"
    expect: "0.25"
  - label: 0.75 化成最简分数
    value: "75/100"
    expect: "3/4"
  - label: 1/5 与 1/8 之差
    value: "1/5 - 1/8"
    expect: "3/40"
updated: "2026-12-14"
order: 2
---

## 分数是什么：把 1 平均分

把一个东西看成一个整体（数学里常写「1」），**平均分成若干份，再取其中的几份**，得到的就是分数。

<figure class="mc-figure">
  <svg viewBox="0 0 120 120" role="img" aria-label="一个披萨平均切成 8 块，其中 3 块涂色，表示八分之三">
    <path d="M60 60 L60 12 A48 48 0 0 1 93.9 26.1 Z" class="mc-fig-on"></path>
    <path d="M60 60 L93.9 26.1 A48 48 0 0 1 108 60 Z" class="mc-fig-on"></path>
    <path d="M60 60 L108 60 A48 48 0 0 1 93.9 93.9 Z" class="mc-fig-on"></path>
    <path d="M60 60 L93.9 93.9 A48 48 0 0 1 60 108 Z" class="mc-fig-base"></path>
    <path d="M60 60 L60 108 A48 48 0 0 1 26.1 93.9 Z" class="mc-fig-base"></path>
    <path d="M60 60 L26.1 93.9 A48 48 0 0 1 12 60 Z" class="mc-fig-base"></path>
    <path d="M60 60 L12 60 A48 48 0 0 1 26.1 26.1 Z" class="mc-fig-base"></path>
    <path d="M60 60 L26.1 26.1 A48 48 0 0 1 60 12 Z" class="mc-fig-base"></path>
    <line x1="60" y1="60" x2="60" y2="12" class="mc-fig-line"></line>
    <line x1="60" y1="60" x2="93.9" y2="26.1" class="mc-fig-line"></line>
    <line x1="60" y1="60" x2="108" y2="60" class="mc-fig-line"></line>
    <line x1="60" y1="60" x2="93.9" y2="93.9" class="mc-fig-line"></line>
    <line x1="60" y1="60" x2="60" y2="108" class="mc-fig-line"></line>
    <line x1="60" y1="60" x2="26.1" y2="93.9" class="mc-fig-line"></line>
    <line x1="60" y1="60" x2="12" y2="60" class="mc-fig-line"></line>
    <line x1="60" y1="60" x2="26.1" y2="26.1" class="mc-fig-line"></line>
    <circle cx="60" cy="60" r="48" class="mc-fig-outline"></circle>
  </svg>
  <figcaption>平均切成 8 份，取其中 3 份，就是 <strong>3/8</strong>。</figcaption>
</figure>

这页讲的是「普通分数」（分数的正式名字叫**有理数**，后面会专门讲）。关键在「**平均分**」：每份必须一样大，不然「3/8」就说不清到底是多少了。

## 分子、分母与读法

写成分数线上下两行的样子：

- **分母**在下面，说「平均分成几份」，比如 8；
- **分子**在上面，说「取了其中几份」，比如 3。

读法是**先读分母，再读分子**：1/2 读「二分之一」，3/4 读「四分之三」，5/8 读「八分之五」。

分母不能是 0——「平均分成 0 份」这件事做不到。

## 真分数、假分数、带分数

| 名字 | 长相 | 举例 | 大小 |
|---|---|---|---|
| 真分数 | 分子 < 分母 | 1/2、3/4、5/8 | 小于 1 |
| 假分数 | 分子 ≥ 分母 | 7/4、5/5、9/2 | 大于或等于 1 |
| 带分数 | 整数 + 真分数 | 1 又 3/4、2 又 1/2 | 大于 1 |

假分数化带分数：分子除以分母，商当整数，余数当新分子，分母不变。7/4：7 ÷ 4 = 1 余 3，所以是 1 又 3/4。

带分数化假分数：整数乘分母再加分子。1 又 3/4 = (1×4 + 3)/4 = 7/4。

## 等值分数：同一个数的不同写法

<figure class="mc-figure">
  <svg viewBox="0 0 330 130" role="img" aria-label="三条一样长的色条：二分之一、四分之二、八分之四涂色长度相同">
    <rect x="20" y="10" width="240" height="26" class="mc-fig-base"></rect>
    <rect x="20" y="10" width="120" height="26" class="mc-fig-on"></rect>
    <line x1="140" y1="10" x2="140" y2="36" class="mc-fig-tick"></line>
    <rect x="20" y="10" width="240" height="26" class="mc-fig-outline"></rect>
    <text x="274" y="28" class="mc-fig-strong">1/2</text>
    <rect x="20" y="52" width="240" height="26" class="mc-fig-base"></rect>
    <rect x="20" y="52" width="120" height="26" class="mc-fig-on"></rect>
    <line x1="80" y1="52" x2="80" y2="78" class="mc-fig-tick"></line>
    <line x1="140" y1="52" x2="140" y2="78" class="mc-fig-tick"></line>
    <line x1="200" y1="52" x2="200" y2="78" class="mc-fig-tick"></line>
    <rect x="20" y="52" width="240" height="26" class="mc-fig-outline"></rect>
    <text x="274" y="70" class="mc-fig-strong">2/4</text>
    <rect x="20" y="94" width="240" height="26" class="mc-fig-base"></rect>
    <rect x="20" y="94" width="120" height="26" class="mc-fig-on"></rect>
    <line x1="50" y1="94" x2="50" y2="120" class="mc-fig-tick"></line>
    <line x1="80" y1="94" x2="80" y2="120" class="mc-fig-tick"></line>
    <line x1="110" y1="94" x2="110" y2="120" class="mc-fig-tick"></line>
    <line x1="140" y1="94" x2="140" y2="120" class="mc-fig-tick"></line>
    <line x1="170" y1="94" x2="170" y2="120" class="mc-fig-tick"></line>
    <line x1="200" y1="94" x2="200" y2="120" class="mc-fig-tick"></line>
    <line x1="230" y1="94" x2="230" y2="120" class="mc-fig-tick"></line>
    <rect x="20" y="94" width="240" height="26" class="mc-fig-outline"></rect>
    <text x="274" y="112" class="mc-fig-strong">4/8</text>
  </svg>
  <figcaption>同一根色条：1/2、2/4、4/8 涂到的长度一模一样，所以它们是等值分数。</figcaption>
</figure>

分子和分母**同时乘**或**同时除以**同一个不为 0 的数，分数的大小不变：

- 变小叫**约分**：6/8 → 同时除以 2 → 3/4；
- 变大叫**通分**：1/2 和 1/3 → 分母都变成 6 → 3/6 和 2/6。

约分要一直化到分子分母没有公因数，叫**最简分数**。更多练习看[等值分数](/topics/numbers/equivalent-fractions/)，约分专门练看[约分与最简分数](/topics/numbers/simplifying-fractions/)。

## 同分母与异分母加减

**分母相同**：分母不动，分子直接加减。因为每份一样大，只是份数变了。

- 3/8 + 2/8 = 5/8
- 5/6 − 2/6 = 3/6，约分后是 1/2

**分母不同**：先通分，把两份变成同样大小再加。1/2 + 1/3：2 和 3 的最小公倍数是 6，所以 1/2 = 3/6、1/3 = 2/6，加起来 5/6。

最容易踩的坑：**分母不能直接相加**。1/2 + 1/3 不是 2/5（2/5 比 1/2 还小，怎么可能等于两个正数相加）。更多练习看[分数加减](/topics/numbers/adding-fractions/)。

## 分数乘除

**乘法**：分子乘分子、分母乘分母，能约分就先约分再乘。

- 2/3 × 3/4 = 6/12 = 1/2
- 2/5 × 5/6 = 10/30 = 1/3

**除法**：除以一个分数，等于乘它的**倒数**（分子分母颠倒）。

- 3/4 ÷ 2/5 = 3/4 × 5/2 = 15/8
- 1/2 ÷ 1/4 = 1/2 × 4 = 2（半块里能装下 2 个四分之一块）

更多练习看[分数乘除](/topics/numbers/multiplying-fractions/)。

## 分数、小数、百分数互化

分数本来就是除法：**分子 ÷ 分母**。

- 3/8 → 3 ÷ 8 = 0.375 → 37.5%
- 1/4 → 1 ÷ 4 = 0.25 → 25%

常用对照：1/2 = 0.5 = 50%，3/4 = 0.75 = 75%，1/5 = 0.2 = 20%，1/10 = 0.1 = 10%，1/3 ≈ 0.333… ≈ 33.3%。

反过来，小数化分数看小数位数：0.75 是 75/100，约分得 3/4。更多看[分数与小数互化](/topics/numbers/fraction-decimal/)。

## 比较分数大小

1. 分母相同：分子大的大，3/8 > 1/8；
2. 分子相同：分母大的反而小，因为分得越细每份越小，1/8 < 1/5；
3. 都不一样：通分后比分子，或者化成小数比。2/3 和 3/5：10/15 > 9/15，所以 2/3 大。

## 生活里的分数

半小时是一小时的 1/2，一刻钟是 1/4；食谱里的「半勺」是 1/2 勺；一本书读了 2/5，还剩 3/5。分数的用处就是**把不足 1 的量说清楚**。
