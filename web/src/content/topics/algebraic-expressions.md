---
id: algebraic-expressions
title: 用字母表示数
seo_title: "用字母表示数是什么意思？代数入门图文讲解 + 在线练习"
section: algebra
chapter: algebra-basics
category: 代数
level: 初中
summary: 用字母代替未知或会变化的数，把数量关系写成简洁的式子，比如 3x 表示 3 个 x 相加。
interaction: algebra-expr
interaction_note: 拖动滑块改变 x 的值，看式子 3x 的值怎样跟着变化。
examples:
  - question: 买 3 支单价 x 元的笔，一共多少钱？
    answer: "3x 元"
    note: 3 个 x 相加：x + x + x = 3x。
  - question: 一支笔 x 元，比一本练习本贵 2 元，练习本多少元？
    answer: "x - 2 元"
    note: 笔比本子贵 2 元，说明本子比笔便宜 2 元，所以用 x 减 2。
  - question: 长方形长 a 米、宽 b 米，它的周长怎么表示？
    answer: "2(a + b) 米"
    note: 周长 = 2 × (长 + 宽)，展开写就是 2a + 2b。
  - question: 如果 x = 5，3x 等于多少？
    answer: "15"
    note: 把字母换成数：3 × 5 = 15。
exercises:
  - kind: concept
    question: 「3x」表示什么意思？
    options:
      - "x + 3"
      - "3 个 x 相加"
      - "3 个 x 相乘"
      - "x 的 3 次方"
    answer: 1
    hint: 数字写在字母前面，表示有几个这样的字母相加。
    note: 3x = x + x + x；3 个 x 相乘和 x 的 3 次方都写作 x³。
  - kind: calc
    question: 当 x = 4 时，5x - 3 等于多少？
    options:
      - "17"
      - "20"
      - "7"
      - "12"
    answer: 0
    hint: 先把 x 换成 4，再按先乘后减的顺序算。
    note: 5 × 4 = 20，20 - 3 = 17。
  - kind: transfer
    question: 小明今年 n 岁，爸爸比他大 28 岁。5 年后爸爸多少岁？
    options:
      - "n + 33 岁"
      - "n + 28 岁"
      - "n + 5 岁"
      - "28n + 5 岁"
    answer: 0
    hint: 先写出爸爸现在的年龄，再加上 5。
    note: 爸爸现在 n + 28 岁，5 年后是 n + 28 + 5 = n + 33 岁。
checks:
  - label: 3x 在 x=4 时的值
    value: "3*4"
    expect: "12"
  - label: 5x-3 在 x=4 时的值
    value: "5*4 - 3"
    expect: "17"
  - label: 2(a+b) 在 a=5、b=3 时的值
    value: "2*(5 + 3)"
    expect: "16"
  - label: n+33 在 n=7 时的值
    value: "7 + 33"
    expect: "40"
updated: "2026-12-14"
---

## 为什么要用字母

生活里有很多「还不知道」或者「会变」的数：一支笔的价格、小明的年龄、长方形的宽。

每次都写「一支笔的价格 × 3」太啰嗦，于是我们用字母代替它，写成 **3x**。字母只是一个占位符，它代表的数可以暂时不知道，也可以随时换成别的数。

## 3x 怎么读、怎么写

- **3x** 读作「3 乘 x」，意思是 3 个 x 相加：x + x + x。
- **2(a + b)** 读作「2 乘 a 加 b 的和」，括号先算。
- **a²** 表示 a × a，读作「a 的平方」。
- **x - 2** 表示从 x 里减去 2，不能写成 2 - x，顺序很重要。

数字和字母之间、字母和字母之间的乘号通常省略不写：

| 写法 | 意思 |
|---|---|
| 3 × x | 3x |
| a × b | ab |
| 1 × x | x（1 省略不写） |

## 字母前面的数字

**3x** 里的 3 叫系数，表示有几个 x。3 支笔的总价就是 3x 元，4 米长的绳子每米 x 元就是 4x 元。

要注意：3x 不是「3 和 x 拼在一起」的数字，它的值会随着 x 变化——x = 1 时是 3，x = 4 时是 12。

## 用式子描述生活

试着把一句话写成字母式子：

1. 先问「哪个量会变或不知道」——给它起个字母；
2. 再看「数量之间是什么关系」——用加、减、乘、除连起来；
3. 最后检查：有没有把顺序写反。

比如「爸爸比小明大 28 岁」，小明 n 岁，爸爸就是 n + 28 岁；「每支笔 x 元，买 3 支」就是 3x 元。
