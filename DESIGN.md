# DESIGN.md — 数学乐（math-classics）设计规则

> 状态：**v0.7（2026-12-17）· Polypad 清爽风格 + 深靛深色，双风格只换颜色**
> 关系：**默认 = 浅色（纯白底 + 蓝主色）**，**`html[data-style="a"]` = 深色（深靛底）**；两套共用同一套轻量骨架（1px 细边、无硬阴影、系统黑体、大留白），深色只换颜色类 token 值，顶栏单个图标按钮随时切换。
> 来源：`web/src/styles/tokens.css`（唯一真源）+ `global.css` / `topics.css` / `lab.css` / 组件样式。
> 用法：改 UI 前先读本文件；与代码冲突时**以代码为准**，并当场回灌本文件。

---

## 0. 气质（最高优先级）

- 视觉基准（2026-12-17 用户改定）：全面学习 **`polypad.amplify.com/cn/`** 的文字样式、色彩与字号——清爽、克制、大留白、纯白底、蓝色主色、细边卡片，正文清晰易读。取代 2026-12-15 的简笔卡通风口径。 `[事实-用户要求]`
- 文案保持轻松直白，不用宏大严肃的宣传腔。 `[事实]`

## 1. Surfaces（表面与层次）

- 分层 = **1px 细描边（`--line`）+ 10px 圆角 + 无硬阴影**（`--shadow-pop: none`），底色在 `--bg / --bg-2 / --panel / --panel-2` 间切换。 `[事实]`
- 圆角：`--r 9px`、`--r-sm 6px`、`--r-lg 12px`、`--r-control 8px`、`--card-radius 10px`、`--r-pill 999px`。 `[事实]`
- 顶栏固定：64px 高，`--topbar-bg: #fff`（深色 `#171b26`），底边 `1px solid var(--line)`；不用毛玻璃（`--blur: 0px`）；滚动后底线换 `--line-strong`。 `[事实]`

## 2. Color（色彩）

**默认 = 浅色（纯白 + 主蓝）**；**切到 A = 深色（深靛底）**。`html[data-style="a"]` 里**只有颜色 token**。

| Token | 浅色（默认） | 深色（`html[data-style="a"]`） | 用途 |
|---|---|---|---|
| `--bg` | `#ffffff` | `#171b26` | 页面底 |
| `--bg-2` | `#f7f7f8` | `#1d2231` | 次级底 / 页脚 |
| `--panel` | `#ffffff` | `#1f2533` | 卡片 / 面板 |
| `--panel-2` | `#f7f7f8` | `#252c3d` | 悬停底 / 嵌套块 |
| `--fg` | `#3a3645` | `#e9e7f0` | 主文字（墨色） |
| `--fg-2` | `#3a3645` | `#c9c6d6` | 次级正文 |
| `--muted` | `#77738a` | `#9390a8` | 元信息 / 次要文字 |
| `--line` / `--line-strong` | `#e6e4ec` / `#c9c6d4` | `#2e3547` / `#4a536b` | 分隔线 / 输入框边 |
| `--outline` | `#dcd9e6` | `#3a4358` | 细描边基色 |
| `--accent` | `#0f82f2` | `#4ea1ff` | 强调色（Polypad 蓝） |
| `--accent-2` | `#0a6fdc` | `#77b8ff` | 链接 / 实心按钮悬停 |
| `--accent-soft` | `#e9f3fe` | `#1d3152` | 强调色弱底 |
| `--on-accent` | `#ffffff` | `#ffffff` | 强调实底上的文字 |
| `--mark` | `#ffe7c2` | `#37507a` | 标题 `em` 荧光笔下划底 |
| 点缀 | `--sun #fd8c00` · `--coral #cd0e66` · `--leaf #22ab24` · `--grape #7a5af8` · `--sky #0f82f2` | 深色略提亮（`--coral #ff6aa8` 等） | 徽章 / 高亮 / 状态 |
| `--info` / `--ok` / `--wrong` | `#0f82f2` / `#22ab24` / `#cd0e66` | `#4ea1ff` / `#22ab24` / `#ff6aa8` | 几何图线 / 答对 / 答错 |

- 风格切换顺序：`<head>` 内联脚本在首屏前读 `?style=a|c`（兼容旧 `?theme=light|dark`）→ `localStorage('mc-design-style')` → 默认 `c`，写入 `html[data-style]` 并同步 `meta[name="theme-color"]`（C `#ffffff` / A `#171b26`），防闪烁。 `[事实]`
- 顶栏右侧 `.mc-style` 单图标按钮（36px、1px 细边、6px 圆角、无阴影；C 显示月亮、A 显示太阳，`aria-pressed` 标当前是否 A），点一下切换并写 `localStorage('mc-design-style')`；按钮上**不写 A/C 文字**。 `[事实]`
- 顶栏「栏目」：非首页为 课程 / 关于；首页把原站快捷导航并入同一排（`Base.astro` `homeSubjectItems`），正文不另起快捷导航行；≤1100px 收紧间距，≤760px 导航横向滚动不折行。 `[事实]`
- 首页搜索框 `.mc-topbar-search`：固定顶栏右侧，仅首页显示；≤1100px 收起（课程目录内仍有搜索框）。 `[事实]`
- 内容页原页 1:1 复刻元素（`.mc-orig-example` / `.mc-orig-table` / `.mc-orig-questions` / `.mc-orig-related` 等）保留数学乐原页配色与版式，不走上面这套外壳色。 `[事实-用户要求]`

## 3. Typography（排版）

- 字体栈：`"Avenir Next", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif`（标题 / 正文 / 标签同一套）。**不引外部字体与 CDN**。 `[事实]`
- 字重与字距 token：`--head-weight: 500`、`--head-track: 0`、`--eyebrow-weight: 700`、`--eyebrow-track: .12em`。 `[事实]`
- 字号阶梯（实测）：
  - 首页英雄标题 `--hero-size: clamp(36px, 3.6vw, 46px)`，首屏实际用 `clamp(38px, 3.8vw, 48px)` / 字重 500 / 行高 1.16 / 居中；`i` 句点用主蓝色 `[事实]`
  - 首屏导语 `--lead-size: 20px` / 行高 1.55；声明 `22px` / 500 / 1.5；补充说明 `18px` / 1.7 / muted `[事实]`
  - 区块标题 h2 `--h2-size: clamp(26px, 2.4vw, 34px)` / 500；`em` 用 `--mark` 下划荧光笔底 `[事实]`
  - 首页栏目卡标题 `--card-title-size: clamp(19px, 1.7vw, 22px)`；卡片说明 `16px` / 1.65 `[事实]`
  - 主题页 h1 `clamp(32px, 3vw, 40px)` / 500 / 1.2 居中；正文 18px / 1.78；h2 26px / 500（玫红 `--coral`） `[事实]`
  - 课程目录页 / 命题页 / 关于 / 实验台 h1 `clamp(32px, 3.4vw, 46px)` / 500 / 1.2 `[事实]`
  - 品牌标识：`BrandLogo.astro` 三种变体——顶栏横版（∞ SVG + 真实文字站名，字号 20px / 字重 700，≤640px 17px）、页脚竖版、首页符号（44px 蓝底圆角 10px，符号反白 26px）；独立 logo 静态 SVG 在 `web/public/assets/logo/`（思源黑体转曲，母版 `dev/logo/`）`[事实]`
  - 眉题 `.mc-eyebrow` 为纯文字蓝（14px / 700 / 字距 .12em，无边框无底色） `[事实]`
  - 正文 `18px`（手机 `17px`）/ 行高 1.65 `[事实]`
- 阅读栏宽 `--text: 44rem`（≈704px）；主题页容器 1040px。 `[事实]`

## 4. Spacing & Layout（间距与布局）

- 外框：全站统一版心 **`1040px` 居中**（`margin-inline: auto`）；左右留白 `--gutter: clamp(20px, 4vw, 48px)`；`--wrap: 1160px` 仅作 token 保留。 `[事实]`
- 区块上下留白 `--section-pad: 50px`；区块之间 `1px solid var(--line)` 细线。 `[事实]`
- 首页首屏：**居中单栏**、限宽 `1040px`（`.mc-hero__inner`，`text-align: center`）；品牌行 → 眉题 → 标题 → 声明 → 补充说明 → 胶囊主按钮 + ghost 次按钮 + 分享行 → 继续阅读卡片（560px 居中）→ 四格统计数字（1040 内四格居中，`≤560px` 改两列）；各区块头 `.mc-home-head` 居中。 `[事实]`
- 各页页头统一居中（`.mc-topic__head` / `.mc-section-page__head` / `.mc-proposition__head` / `.mc-lab__head` / `.mc-line-hero` / 关于头区）：封面图置顶 → 眉题 → h1 → 说明 → 原文链接；命题页在 1040 版心内两列（正文 + 右侧目录）。 `[事实]`
- 铁律：改版后旧卡通风残留（`2px` 描边、hover 位移、硬阴影、`--mc-serif` 标题、`--sun` 黄底）一律清掉，只保留 1px 细边 + 蓝软阴影 + 系统黑体。 `[事实]`
- 卡片：`--card-gap: 18px`、`--card-pad: 22px 22px 20px`、白底 + 1px 细边 + 圆角 10px + 无阴影；hover 上浮 2px + 蓝色软阴影 `0 6px 18px rgba(15,130,242,.1)`。 `[事实]`
- 本机进度条：1px 细边、10px 圆角、无阴影。 `[事实]`
- 断点主档：`1100 / 1024 / 900 / 640`；另有组件局部 `960 / 760 / 560`。 `[事实]`

## 5. Motion（动效）

- 时长 token：`--dur-fast 150ms` / `--dur 250ms` / `--dur-slow 450ms`；缓动统一 `--ease: cubic-bezier(.2, .7, .2, 1)`。 `[事实]`
- 卡片 hover：`translateY(-2px)` + 蓝色软阴影；按钮 hover 只换边色 / 字色 / 底色，不做位移与硬阴影。 `[事实]`
- 降级：`prefers-reduced-motion` 关过渡与位移。 `[事实]`

## 6. Interaction（交互）

- 焦点环：`:focus-visible` `outline: 2px solid var(--accent)` + `outline-offset: 3px`。 `[事实-验收线]`
- 按钮：最小高 44px、胶囊圆角 999px、16px / 500；实心按钮由 `--btn-solid-*` 控制（蓝底白字，hover 深蓝）；次按钮白底 1px 边 hover 变蓝。 `[事实]`
- 浅底标签（复刻声明等）用 `--accent-soft` 底 + 主蓝字；圆角 4–6px。 `[事实]`
- 题目选项 `data-state="right|wrong"`；开关类状态用 `aria-pressed`；触屏最小 44px。 `[事实]`
- 页脚：浅灰底 `#f7f7f8`（深色 `#121621`），顶线 1px solid `var(--line)`，主区两栏，法务条两端对齐。 `[事实]`

## 7. Copy（文案）

- 站名「数学乐」，拉丁小字 `MATH FOR FUN`；首页首屏大字「数学乐。/ 中文版。/ 完全免费。」，下接声明「本站是数学乐（MathsIsFun）的中文学习站，完全免费。」 `[事实]`
- 页面固定声明本站是数学乐（MathsIsFun）中文学习站、免费；未写的主题标「待上线」。 `[事实]`

---

## 已定决议

- 2026-12-14：**A/C 双风格可切换** → 默认 C、单图标按钮、只换颜色不换布局。
- 2026-12-15：**风格改为简笔风趣卡通（不要完全卡通）**：参考数学乐官网的轻松感，融合简笔画 + 轻动漫卡通；浅色 = 奶油纸粗描边硬阴影；深色 = 同骨架「黑板夜灯」。
- 2026-12-15：**九大类各配一张简笔画封面图标**（参考 Dan Koe 站极简线条：略歪手绘细线 + 实心圆点）：统一由 `SectionArt.astro` 按大类 slug 输出 SVG，颜色只走 `--mc-ink / --mc-accent / --mc-sun / --mc-accent-soft`；首页·课程目录卡片头部左侧 60px（窄屏 48px），分类页头部右侧 132px（窄屏 84px）。
- 2026-12-15：**改版大于等于原页**（用户新增硬性规则）→ 改版任何页面前先列原页 + 本站旧版模块清单，原模块一个不能少（可换样式、可扩展），不允许减少或隐藏；先补齐首页，再按顺序逐页处理。
- 2026-12-15：**首页模块完整清单**（首屏大字 + 复刻声明 + 继续阅读 + 全部进度 + 四格统计 + 原站 14 个分类入口 + 2026 数字等式 + 访客留言轮播 + 九大类课程目录 + 一页五步 + `StageLoop` 作图 + 原站六个小栏目 + 关于）。
- 2026-12-16：按用户要求删除首页 `#number-fun` 整节（2026 四个等式 + 访客留言轮播），14 个分类入口之后直接进课程目录。
- 2026-12-16：**品牌标识全面接入**——C 无穷丝带 ∞ + 霞鹜文楷 Bold 标准字（母版 `dev/logo/`）取代旧「乐」方章：顶栏横版 / 页脚竖版 / 首页符号徽章，简繁两套字形 + 深色反白；favicon 全套 + `site.webmanifest`（`theme_color #1F4E86`）+ `og.png` 1200×630 重做。
- 2026-12-16：**logo 标准字改用思源黑体 Noto Sans SC Bold**（用户认为首页黑体更合适）——替换霞鹜文楷，`dev/logo/fonts/noto-sans-sc-700{,-hant}.json` 转曲，重跑 `build_kit.py` 更新母版、站点 SVG 与 `og.png`。
- 2026-12-17：**全站视觉改为 Polypad 风格并上线（v0.53.0）**——以 `polypad.amplify.com/cn/` 为准：纯白底、墨色 `#3a3645`、主蓝 `#0f82f2`、1px 细边无硬阴影、10px 圆角、系统黑体、大留白、首屏左对齐；深色模式改深靛底 `#171b26`；真源落回 `tokens.css` / `global.css` / `topics.css` / `index.astro` / `[line]/index.astro`；`dev/polypad-site-demo/polypad-override.css` 留作取值蓝本。
- 2026-12-17：**全站居中与布局统一（v0.54.0）**——修上一版「首页首屏左对齐、多页排版错乱」：全站统一 1040px 版心居中；首页首屏 / 按钮 / 继续阅读 / 统计 / 区块头居中；分类页封面图置顶全居中；主题页 1040；命题页 1040 两列；关于 / 实验台 / 进度页居中；清掉 `lab.css` / `progress.astro` / `about.astro` / 6 个交互组件残留的 2px 描边、位移 hover、硬阴影、`--mc-serif` 标题与 `--sun` 黄底；继续阅读进度条底色改 `var(--mc-line)` 适配深色。

## 内容页版式（2026-12-15 暂定）

- 版心：`.mc-topic` / `.mc-topic__head` / `.mc-topic__prose--faithful` 统一 `max-width: 52rem`（≈832px，一行约 49 个中文字）。
- 复刻页 `faithful: true`：只渲染 标题（居中）→ 原文对照行（「1:1 复刻 · 原文对照」+ 原站链接）→ 原页正文；不渲染模板自创的 例子 / 自己试试看 / 分步讲解 / 做练习 块。
- 原页版式元素（`topics.css` 里的 `.mc-orig-*`）：
  - `.mc-orig-example`：蓝色圆角例子框（`hsl(214,100%,95%)`）+ 淡黄 h3 条 + 蓝色硬阴影 + 左缩进 45px
  - `.mc-orig-table`：粉紫「我的标准」表（`#ff99ff` / `#ffccff`）
  - `.mc-orig-list`：蓝色 17px 圆点列表
  - `.mc-orig-line`：`#def` 圆角可点击数轴（悬停橙色读数、点击金色标记、clear 清空）
  - `.mc-orig-questions`：「到你了（英语）」10 题框
  - `.mc-orig-related`：「这里是更多：」— 站内优先 + 原文↗ + 特别说明条
  - `.mc-orig-defpage__*`：原页词典定义页版式（`definitions/scale-drawing.html`）——`__top`（沙色圆角头：「……的定义」小字 + 大词 + 「更多……」右浮）、`__mid`（右浮图 + 定义正文）、`__bot`（居中交互）、`__see`（「另见：」胶囊链），≤690px 去掉 `__mid` 内边距
  - 4 个新交互（`mif-widgets.ts`，照原页脚本移植）：`exponent-calc` 乘方计算器（底数与指数两个输入，实时算 aⁿ，含负指数 / 0 指数）、`sqrt-slider` 平方与平方根双滑块、`sci-notation` 数字→科学记数法、`sci-notation-num` 科学记数法→数字
  - 代数章交互（专属模块，`initMifWidgets()` 末尾按 kind 分发）：`mif-widgets-equations.ts`（`balance-scale` 天平与等式、`equation-graph` 方程组图解）、`mif-widgets-functions.ts`（`line-grapher` 一次函数画图、`line-slope` 斜率）、`mif-widgets-inequalities.ts`（`ineq-ratio-line` 不等式数轴）、`mif-widgets-polynomials.ts`（`expand-abc` / `expand-3x6` / `expand-3am5` / `expand-2x-xa` / `expand-a-2bc` 逐步展开动画、`binom-prod-a/b/c` 乘法公式动画，支持上一步 / 下一步 / 重来）、`mif-widgets-exponents-roots.ts`（`exponent-graph` 分数指数滑块画 y=x^(m/n)）、`mif-widgets-advanced-algebra.ts`（`vector-widget` 拖动向量看分量与模、`vector-xy` 分量着色箭头）
- 图示一律自绘 SVG / canvas（不热链原站图片），颜色、刻度、字号照原页还原；页面外壳（顶栏、面包屑、页脚）保留本站样式。
- 一级列表页复刻（2026-12-16，`/topics/numbers/` = 数学乐 `numbers/index.html`）：`NumbersIndex.astro` 照原页排 21 个小节；`.mc-mif-index` 内用 `.mc-mif__list`（蓝色胶囊条目）、`.mc-mif__box-row`（顶部三个目录框）、`.mc-mif__float-rt` / `__float-lt`（浮动配图与 1010 / F87A / 132 / XVI / ≈ 大字）、`.mc-mif__related`（底部署名框）；原页 14 张图片存 `web/public/images/`（按 `numbers/` `style/` `fractions/` `geometry/` `algebra/` 分目录，不热链）。页面保留面包屑、居中标题、原文链接、页脚「本页图示来自数学乐原页」与「本站课程导航」（旧 7 章入口不丢）。
- 状态：暂定，后续按用户新要求迭代。

## 使用约定

- 新增颜色 / 圆角 / 阴影只在 `tokens.css` 写值；其余文件引用 token，不硬编码。
- 改完样式后 `cd web && npm run build`，并在本机真实 Chrome 新窗口看效果。
