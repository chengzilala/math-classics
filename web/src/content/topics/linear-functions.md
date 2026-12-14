---
id: linear-functions
title: 一次函数
seo_title: "一次函数是什么意思？y=kx+b 图像图文讲解 + 在线练习"
section: algebra
chapter: functions
category: 代数
level: 初中
summary: 形如 y = kx + b（k 不为 0）的函数叫一次函数，k 决定直线的方向和倾斜程度，b 决定直线与 y 轴交点的位置。
interaction: linear-function
interaction_note: 拖动滑块调整 k 和 b，看直线怎样转动和平移。
examples:
  - question: 一次函数 y = 2x + 1，当 x = 3 时 y 等于多少？
    answer: "7"
    note: 把 x = 3 代入：y = 2 × 3 + 1 = 7。
  - question: 一次函数 y = -x + 4，当 x = 2 时 y 等于多少？
    answer: "2"
    note: 把 x = 2 代入：y = -2 + 4 = 2。
  - question: y = 3x - 2 的图象与 y 轴交于哪一点？
    answer: "(0, -2)"
    note: 与 y 轴相交时 x = 0，y = 3 × 0 - 2 = -2。
  - question: 一次函数 y = kx + 2 的图象经过点 (1, 5)，k 是多少？
    answer: "3"
    note: 把 (1, 5) 代入：5 = k × 1 + 2，所以 k = 3。
exercises:
  - kind: concept
    question: 一次函数 y = kx + b 中，b 决定什么？
    options:
      - "直线与 y 轴交点的位置"
      - "直线的倾斜方向"
      - "x 的取值范围"
      - "直线的长度"
    answer: 0
    hint: 令 x = 0，看看 y 等于什么。
    note: 当 x = 0 时 y = b，所以直线经过点 (0, b)，b 就是与 y 轴交点的纵坐标。
  - kind: calc
    question: 一次函数 y = 2x - 3，当 x = 4 时 y 等于多少？
    options:
      - "5"
      - "8"
      - "11"
      - "-5"
    answer: 0
    hint: 把 x = 4 代入 y = 2x - 3，先乘后减。
    note: y = 2 × 4 - 3 = 5。
  - kind: transfer
    question: 一辆车出发时已经行驶了 10 千米，之后以每小时 60 千米匀速前进。行驶 t 小时后总路程 s 与 t 的关系式是？
    options:
      - "s = 60t + 10"
      - "s = 10t + 60"
      - "s = 60t"
      - "s = 70t"
    answer: 0
    hint: 总路程 = 出发前已走的 + 后来每小时走的 × 时间。
    note: 已走 10 千米，每小时再增加 60 千米，所以 s = 60t + 10，是一次函数。
checks:
  - label: y=2x+1 在 x=3 的值
    value: "2*3 + 1"
    expect: "7"
  - label: y=-x+4 在 x=2 的值
    value: "(-2) + 4"
    expect: "2"
  - label: y=3x-2 与 y 轴交点纵坐标
    value: "3*0 - 2"
    expect: "-2"
  - label: y=kx+2 过点 (1,5) 求 k
    solve: "5 = k*1 + 2"
    for: k
    expect: "3"
updated: "2026-12-14"
---

## 一次函数长什么样

形如 **y = kx + b**（k 不为 0）的函数，叫一次函数。x 是输入，y 是输出；给一个 x，按式子算出唯一的 y。

例如 y = 2x + 1：

| x | -2 | -1 | 0 | 1 | 2 |
|---|---|---|---|---|---|
| y = 2x + 1 | -3 | -1 | 1 | 3 | 5 |

每行是一组输入输出。把所有 (x, y) 点画在坐标平面上，连起来是一条直线。

## k 和 b 各管什么

- **k 管倾斜和方向**：k > 0 时直线从左往右上升，k < 0 时下降；|k| 越大，直线越陡。
- **b 管上下位置**：x = 0 时 y = b，所以直线一定经过点 (0, b)，这就是它与 y 轴的交点。

比如 y = 2x + 1 中 k = 2、b = 1：x 每增加 1，y 就增加 2；直线与 y 轴交于 (0, 1)。

## 从式子到点

已知函数，求某个 x 对应的 y，只要把数代进去：

- y = 2x + 1，x = 3：y = 2 × 3 + 1 = 7，点在 (3, 7)；
- y = -x + 4，x = 2：y = -2 + 4 = 2，点在 (2, 2)。

反过来，已知直线经过的点，也能求出 k 或 b：把点的坐标代入式子，就得到一个方程。

## 生活中的一次函数

出租车费、匀速行驶的路程、按小时计费的停车费，很多都是「固定的底 + 每份增加的量」。

比如车已行驶 10 千米，之后每小时 60 千米，总路程 s = 60t + 10：60 是 k，10 是 b，每多 1 小时路程就多 60 千米。
