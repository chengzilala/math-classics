---
id: mixed-numbers
title: 带分数
seo_title: "带分数怎么化成假分数？互换方法图文讲解 + 在线练习"
section: numbers
chapter: fractions
category: 数
level: 小学
summary: 带分数是「整数 + 真分数」的合写，像 2 又 3/4；它也能写成一个假分数 11/4。
interaction: mixed-number
interaction_note: 调整整数部分、再调分数部分，看带分数和假分数怎么互相换算。
examples:
  - question: 2 又 3/4 写成假分数是多少？
    answer: 11/4
    note: 整数 2 × 分母 4 = 8，再加分子 3 得 11，分母不变。
  - question: 11/4 写成带分数是多少？
    answer: 2 又 3/4
    note: 11 ÷ 4 = 2 余 3，商是整数部分，余数是分子。
  - question: 3 又 1/3 写成假分数是多少？
    answer: 10/3
    note: 3 × 3 + 1 = 10，分母还是 3。
  - question: 1 又 1/2 + 1/2 等于多少？
    answer: 2
    note: 1 又 1/2 = 3/2，3/2 + 1/2 = 4/2 = 2。
exercises:
  - kind: concept
    question: 2 又 3/4 化成假分数，分子是多少？
    options:
      - "11"
      - "5"
      - "8"
      - "12"
    answer: 0
    hint: 整数乘分母，再加原来的分子。
    note: 2 × 4 + 3 = 11，所以是 11/4。
  - kind: calc
    question: 11/4 写成带分数是多少？
    options:
      - 2 又 3/4
      - 3 又 1/4
      - 2 又 1/4
      - 1 又 3/4
    answer: 0
    hint: 用分子除以分母，看商和余数。
    note: 11 ÷ 4 = 2 余 3，所以是 2 又 3/4。
  - kind: transfer
    question: 1 又 1/2 + 1/2 等于多少？
    options:
      - "2"
      - 1 又 1/4
      - 2 又 1/2
      - "1"
    answer: 0
    hint: 两个 1/2 正好凑成 1。
    note: 1 又 1/2 = 3/2，3/2 + 1/2 = 2。
checks:
  - label: 带分数化假分数
    value: "2 + 3/4"
    expect: "11/4"
  - label: 三又三分之一
    value: "3 + 1/3"
    expect: "10/3"
  - label: 一个半加半个
    value: "1 + 1/2 + 1/2"
    expect: "2"
  - label: 假分数减去整数部分
    value: "11/4 - 2"
    expect: "3/4"
updated: "2026-10-30"
order: 6
---

## 它在说什么

带分数把两件事写在一起：

- 前面的整数说「有几个整块」；
- 后面的真分数说「还多出的那一点」。

2 又 3/4 就是两个整块，再加一个整块的四分之三。

## 带分数 → 假分数

分子 = 整数 × 分母 + 原来的分子，分母不变：

| 带分数 | 算分子 | 假分数 |
|---|---|---|
| 2 又 3/4 | 2 × 4 + 3 = 11 | 11/4 |
| 3 又 1/3 | 3 × 3 + 1 = 10 | 10/3 |

## 假分数 → 带分数

用分子除以分母，商是整数部分，余数是分子：

11 ÷ 4 = 2 余 3 → 2 又 3/4

## 什么时候用哪个

带分数好在**一眼看出多大**（2 又 3/4 大概就是两个半多），假分数好在**算起来顺手**（加减乘除都不必分开处理整数）。

所以：读题、报数用带分数；动笔算，先化成假分数。
