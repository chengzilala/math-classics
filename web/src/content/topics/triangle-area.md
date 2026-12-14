---
id: triangle-area
title: 三角形面积
seo_title: "三角形面积怎么算？底乘高除以 2 图文讲解 + 在线练习"
section: geometry
chapter: perimeter-area
category: 几何
level: 小学
summary: 面积 = 底 × 高 ÷ 2；两个完全一样的三角形正好拼成一个平行四边形，所以是一半。
interaction: triangle-area-lab
interaction_note: 拖一拖底和高，切换「两块拼成平行四边形」，下面实时显示「底 × 高 ÷ 2」的计算过程。
examples:
  - question: 底 6、高 4 的三角形，面积是多少？
    answer: "12"
    note: 6 × 4 = 24，再除以 2 得 12（平方单位）。
  - question: 底 10、高 7 的三角形，面积是多少？
    answer: "35"
    note: 10 × 7 = 70，再除以 2 得 35。
  - question: 底 5、高 12 的三角形，面积是多少？
    answer: "30"
    note: 5 × 12 = 60，60 ÷ 2 = 30。
  - question: 两条直角边 3 和 4 的直角三角形，面积是多少？
    answer: "6"
    note: 两条直角边互为底和高：3 × 4 ÷ 2 = 6。
  - question: 两条直角边 6 和 8 的直角三角形，面积是多少？
    answer: "24"
    note: 6 × 8 ÷ 2 = 24。
  - question: 底 9、高 6 的三角形，面积是多少？
    answer: "27"
    note: 9 × 6 = 54，54 ÷ 2 = 27；54 是拼成的平行四边形面积。
  - question: 一个钝角三角形底 7、高 4，面积是多少？
    answer: "14"
    note: 高虽然落在底边延长线上，算法不变：7 × 4 ÷ 2 = 14。
  - question: 面积 24、底 8，高是多少？
    answer: "6"
    note: 反过来算：高 = 面积 × 2 ÷ 底 = 48 ÷ 8 = 6。
  - question: 面积 36、底 9，高是多少？
    answer: "8"
    note: 36 × 2 = 72，72 ÷ 9 = 8。
  - question: 面积 30、高 6，底是多少？
    answer: "10"
    note: 底 = 面积 × 2 ÷ 高 = 60 ÷ 6 = 10。
exercises:
  - kind: concept
    question: 三角形面积为什么要除以 2？
    options:
      - 两个完全一样的三角形能拼成一个平行四边形
      - 因为三角形的边比长方形少
      - 因为三角形有三个角
      - 因为面积单位要减半
    answer: 0
    hint: 拿两个一样的三角形，转一下拼起来看看。
    note: 拼出的平行四边形面积是「底 × 高」，一个三角形只占它的一半。
  - kind: concept
    question: 「三角形的高」指的是哪一条？
    options:
      - 从底所对的顶点，到底边（或底边延长线）的垂直距离
      - 三角形最长的那条边
      - 连接两个顶点的任意一条线段
      - 底边的一半
    answer: 0
    hint: 关键词是「垂直」。
    note: 高必须垂直于底，不一定是三角形里的某条边；钝角三角形的高还在底边延长线上。
  - kind: concept
    question: 底都是 8、高都是 5 的两个三角形，面积关系怎样？
    options:
      - 一定相等
      - 一定不相等
      - 形状瘦长的那个面积大
      - 只能比较周长才能判断
    answer: 0
    hint: 面积公式里只有底和高。
    note: 形状可以不一样（歪的、正的），只要底和高相同，8 × 5 ÷ 2 = 20 就相同。
  - kind: calc
    question: 底 9、高 6 的三角形，面积是多少？
    options:
      - "27"
      - "54"
      - "15"
      - "13.5"
    answer: 0
    hint: 先 9 × 6 = 54，再除以 2。
    note: 54 是拼成的平行四边形面积；三角形是它的一半。
  - kind: calc
    question: 底 5、高 12 的三角形，面积是多少？
    options:
      - "30"
      - "60"
      - "17"
      - "42"
    answer: 0
    hint: 5 × 12 = 60，再除以 2。
    note: 60 ÷ 2 = 30。
  - kind: calc
    question: 两条直角边分别是 6 和 8 的直角三角形，面积是多少？
    options:
      - "24"
      - "48"
      - "14"
      - "28"
    answer: 0
    hint: 两条直角边互相垂直，可以直接当底和高。
    note: 6 × 8 ÷ 2 = 24。
  - kind: calc
    question: 一个钝角三角形底 7、高 4，面积是多少？
    options:
      - "14"
      - "28"
      - "11"
      - "22"
    answer: 0
    hint: 高落在底边延长线上，公式照样用。
    note: 7 × 4 ÷ 2 = 14，高在图形外面不影响面积。
  - kind: transfer
    question: 一个三角形面积 20、高 5，底是多少？
    options:
      - "8"
      - "4"
      - "100"
      - "10"
    answer: 0
    hint: 底 = 面积 × 2 ÷ 高。
    note: 20 × 2 = 40，40 ÷ 5 = 8。别忘了先乘 2 再除。
  - kind: transfer
    question: 一个三角形面积 36、底 9，高是多少？
    options:
      - "8"
      - "4"
      - "18"
      - "72"
    answer: 0
    hint: 高 = 面积 × 2 ÷ 底。
    note: 36 × 2 = 72，72 ÷ 9 = 8。
  - kind: transfer
    question: 一块三角形菜地，底 12 米、高 5 米，面积是多少？
    options:
      - 30 平方米
      - 60 平方米
      - 17 平方米
      - 120 平方米
    answer: 0
    hint: 12 × 5 ÷ 2。
    note: 12 × 5 = 60，60 ÷ 2 = 30（平方米）。
  - kind: transfer
    question: 一个长方形面积 40，和它同底同高的三角形面积是多少？
    options:
      - "20"
      - "40"
      - "80"
      - "10"
    answer: 0
    hint: 三角形是同底同高长方形的一半。
    note: 40 ÷ 2 = 20。
  - kind: transfer
    question: 三角形的底是 4、面积是 6，高是多少？
    options:
      - "3"
      - "1.5"
      - "12"
      - "24"
    answer: 0
    hint: 高 = 面积 × 2 ÷ 底。
    note: 6 × 2 = 12，12 ÷ 4 = 3。
checks:
  - label: 底 6 高 4 的面积
    value: "6*4/2"
    expect: "12"
  - label: 底 10 高 7 的面积
    value: "10*7/2"
    expect: "35"
  - label: 底 5 高 12 的面积
    value: "5*12/2"
    expect: "30"
  - label: 直角边 3 和 4 的面积
    value: "3*4/2"
    expect: "6"
  - label: 直角边 6 和 8 的面积
    value: "6*8/2"
    expect: "24"
  - label: 底 9 高 6 的面积
    value: "9*6/2"
    expect: "27"
  - label: 底 7 高 4 的面积
    value: "7*4/2"
    expect: "14"
  - label: 面积 24 底 8 求高
    value: "24*2/8"
    expect: "6"
  - label: 面积 36 底 9 求高
    value: "36*2/9"
    expect: "8"
  - label: 面积 30 高 6 求底
    value: "30*2/6"
    expect: "10"
  - label: 底 12 米 高 5 米的面积
    value: "12*5/2"
    expect: "30"
  - label: 长方形 40 的一半
    value: "40/2"
    expect: "20"
  - label: 底 4 面积 6 求高
    value: "6*2/4"
    expect: "3"
updated: "2026-12-14"
order: 32
---

## 它在说什么

三角形的面积 = **底 × 高 ÷ 2**。

- **底**：随便选一条边当底；
- **高**：从底所对的那个顶点，**垂直**画到底（或底的延长线）的距离。

<figure class="mc-figure">
  <svg viewBox="0 0 220 190" role="img" aria-label="一个三角形，底是 8，对应的高是 5，高与底垂直">
    <polygon points="30,150 190,150 100,50" class="mc-fig-shape"></polygon>
    <line x1="100" y1="50" x2="100" y2="150" class="mc-fig-dash"></line>
    <path d="M 100 140 h 10 v 10" class="mc-fig-outline"></path>
    <text x="110" y="172" text-anchor="middle" class="mc-fig-label">底 b = 8</text>
    <text x="108" y="100" class="mc-fig-label">高 h = 5</text>
  </svg>
  <figcaption>高是从顶点到底（或底边延长线）的垂直距离，用直角小方框标出。</figcaption>
</figure>

把数字代进去：8 × 5 = 40，40 ÷ 2 = 20。所以面积是 20 平方单位。

## 为什么除以 2

拿**两个完全一样**的三角形，把其中一个转半圈，沿着一条边拼上去，正好得到一个平行四边形。

<figure class="mc-figure">
  <svg viewBox="0 0 270 190" role="img" aria-label="两个一样的三角形拼成一个平行四边形，底 8 高 5">
    <polygon points="30,150 190,150 230,50 70,50" class="mc-fig-base"></polygon>
    <polygon points="30,150 190,150 230,50" class="mc-fig-shape"></polygon>
    <line x1="230" y1="50" x2="230" y2="150" class="mc-fig-dash"></line>
    <path d="M 230 140 h -10 v 10" class="mc-fig-outline"></path>
    <polygon points="30,150 190,150 230,50 70,50" class="mc-fig-outline"></polygon>
    <text x="110" y="172" text-anchor="middle" class="mc-fig-label">底 = 8</text>
    <text x="160" y="132" text-anchor="middle" class="mc-fig-label">三角形①</text>
    <text x="100" y="82" text-anchor="middle" class="mc-fig-label">三角形②</text>
    <text x="218" y="100" text-anchor="end" class="mc-fig-label">高 = 5</text>
  </svg>
  <figcaption>两个全等三角形拼成一个平行四边形：底和高都没变，面积是「底 × 高」。</figcaption>
</figure>

平行四边形的面积是**底 × 高**（它和长方形一样，底乘高）。这个平行四边形由两个一样的三角形组成，所以一个三角形只占它的一半，也就是**底 × 高 ÷ 2**。

## 高在哪里

高一定要**垂直于底**，它不一定是三角形里的哪条边：

- **直角三角形**：两条直角边互相垂直，可以直接当底和高用。两条直角边是 3 和 4，面积就是 3 × 4 ÷ 2 = 6。
- **普通三角形**：从顶点向底边作垂线，垂足落在底边上。
- **钝角三角形**：垂足可能落在**底边的延长线**上，也就是高在图形外面，公式照样用。

<figure class="mc-figure">
  <svg viewBox="0 0 240 190" role="img" aria-label="钝角三角形，高落在底边左侧的延长线上">
    <line x1="40" y1="150" x2="80" y2="150" class="mc-fig-tick"></line>
    <polygon points="80,150 220,150 40,60" class="mc-fig-shape"></polygon>
    <line x1="40" y1="60" x2="40" y2="150" class="mc-fig-dash"></line>
    <path d="M 40 140 h 10 v 10" class="mc-fig-outline"></path>
    <text x="150" y="172" text-anchor="middle" class="mc-fig-label">底 = 7</text>
    <text x="48" y="105" class="mc-fig-label">高 = 4</text>
  </svg>
  <figcaption>钝角三角形的高在底边延长线上：高落在图形外面，也要算进去。</figcaption>
</figure>

**底和高要配对**：选哪条边当底，就从它对面的顶点量高。换一条边当底，对应的高也会变，但面积算出来一样。

## 反过来求底或高

已知面积，把公式倒过来用：

- 求高：**高 = 面积 × 2 ÷ 底**。面积 24、底 8 → 24 × 2 = 48，48 ÷ 8 = 6。
- 求底：**底 = 面积 × 2 ÷ 高**。面积 30、高 6 → 30 × 2 = 60，60 ÷ 6 = 10。

可以这样理解：先把面积**乘 2**，还原成那个拼出来的平行四边形，再除以已知的那条边。

## 和长方形对比

同样底 10、高 5：

<figure class="mc-figure">
  <svg viewBox="0 0 260 190" role="img" aria-label="同底同高的长方形和三角形，长方形面积 50，三角形面积 25">
    <rect x="30" y="50" width="200" height="100" class="mc-fig-base"></rect>
    <polygon points="30,150 230,150 130,50" class="mc-fig-shape"></polygon>
    <rect x="30" y="50" width="200" height="100" class="mc-fig-outline"></rect>
    <line x1="130" y1="50" x2="130" y2="150" class="mc-fig-dash"></line>
    <text x="130" y="172" text-anchor="middle" class="mc-fig-label">底 = 10</text>
    <text x="238" y="105" class="mc-fig-label">高 = 5</text>
  </svg>
  <figcaption>长方形 = 10 × 5 = 50；三角形 = 10 × 5 ÷ 2 = 25，正好一半。</figcaption>
</figure>

| 图形 | 公式 | 底 10、高 5 时 |
|---|---|---|
| 长方形 | 底 × 高 | 50 |
| 三角形 | 底 × 高 ÷ 2 | 25 |

只要底和高一样，三角形的面积永远是同底同高长方形的一半。更多看[长方形面积](/topics/geometry/rectangle-area/)和[平行四边形面积](/topics/geometry/parallelogram-area/)。

## 常见错误

- **把斜边当高**：高必须垂直于底，用直角小方框确认。
- **底和高没配对**：底选了这条边，高就要从对面顶点量。
- **忘记除以 2**：算出来的是拼成的平行四边形面积，记得取一半。
- **倒过来算忘乘 2**：由面积求底或高时，先乘 2 再除。
