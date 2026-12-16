# DESIGN.md — 数学乐（math-classics）设计规则

> 状态：**v0.6（2026-12-15）· 简笔风趣卡通风 + 深色「黑板夜灯」，双风格只换颜色**
> 关系：**默认 = 浅色（奶油纸简笔卡通风）**，**`html[data-style="a"]` = 深色（黑板夜灯）**；两套共用同一套卡通骨架（粗描边、大圆角、硬阴影、圆润字体），深色只换颜色类 token 值，顶栏单个圆形图标按钮随时切换。
> 来源：`web/src/styles/tokens.css`（唯一真源）+ `global.css` / `topics.css` / `lab.css` / 组件样式。
> 用法：改 UI 前先读本文件；与代码冲突时**以代码为准**，并当场回灌本文件。

---

## 0. 气质（最高优先级）

- 教数学的网站要有**乐趣和风趣**：参考数学乐官网的轻松直白，融合「简笔画 + 轻动漫卡通」——**有卡通味但不完全卡通**：线条手绘感（粗描边、微微倾斜的徽章、错位硬阴影），配色活泼但克制，正文仍以清晰好读为先。 `[事实-用户要求]`
- 文案用聊天语气（「把数学当玩具……玩着玩着就会了」），不用宏大严肃的宣传腔。 `[事实]`

## 1. Surfaces（表面与层次）

- 分层 = **2px 粗描边（`--outline`）+ 大圆角 + 错位硬阴影**（`--shadow-pop: 4px 4px 0` / `--shadow-pop-strong: 6px 7px 0`），底色在 `--bg / --bg-2 / --panel / --panel-2` 间切换。 `[事实]`
- 圆角：`--r 16px`、`--r-sm 10px`、`--r-lg 22px`、`--r-control 12px`、`--card-radius 18px`、`--r-pill 999px`。 `[事实]`
- 顶栏固定：`--topbar-bg`（浅色 `rgba(255,253,245,.9)`；深色 `rgba(30,36,48,.9)`）+ `backdrop-filter: blur(var(--blur))`（14px）；滚动后换 `--topbar-scrolled` 加底线。 `[事实]`
- 首页英雄舞台 `.mc-hero__stage`：圆点纸底（`--stage-bg-image: radial-gradient(var(--line) 1.6px, transparent)` / `--stage-bg-size: 20px 20px`）、2px 粗边 + 强硬阴影、高 `clamp(320px, 44vh, 440px)`。 `[事实]`

## 2. Color（色彩）

**默认 = 浅色（奶油纸简笔卡通风）**；**切到 A = 深色（黑板夜灯）**。`html[data-style="a"]` 里**只有颜色 token**。

| Token | 浅色（默认） | 深色（`html[data-style="a"]`） | 用途 |
|---|---|---|---|
| `--bg` | `#fffdf5` | `#1e2430` | 页面底（奶油纸 / 黑板夜） |
| `--bg-2` | `#fff4d9` | `#262d3c` | 次级底 |
| `--panel` | `#ffffff` | `#2b3343` | 卡片 / 面板 |
| `--panel-2` | `#fffbe9` | `#333c4f` | 悬停底 / 嵌套块 |
| `--fg` | `#2a241c` | `#f6f1e4` | 主文字 |
| `--fg-2` | `#51483c` | `#d3d9e6` | 次级正文 |
| `--muted` | `#8a7d68` | `#9aa5ba` | 元信息 / 次要文字 |
| `--line` / `--line-strong` | `#efe2c6` / `#b9a98a` | `#3a4356` / `#66738c` | 分隔线 / 虚点 |
| `--outline` | `#332e26` | `#0d111a` | 粗描边与硬阴影基色 |
| `--accent` | `#2f7ad6` | `#ffd166` | 强调色（蓝 / 粉笔黄） |
| `--accent-2` | `#1d5ea8` | `#ffe39b` | 链接悬停 |
| `--accent-soft` | `#e7f1ff` | `#3a3524` | 强调色弱底 |
| `--on-accent` | `#ffffff` | `#23201b` | 强调实底上的文字 |
| 卡通点缀 | `--sun #ffc531` · `--coral #ff7a59` · `--leaf #3cb371` · `--grape #8b6fe8` · `--sky #7cc4ff` | 深色略提亮 | 徽章 / 高亮 / 统计数字 |
| `--info` / `--ok` / `--wrong` | `#2f7ad6` / `#2f9e5b` / `#d9483b` | `#7cc4ff` / `#6fd08c` / `#ff8a6b` | 几何图线 / 答对 / 答错 |

- 风格切换顺序：`<head>` 内联脚本在首屏前读 `?style=a|c`（兼容旧 `?theme=light|dark`）→ `localStorage('mc-design-style')` → 默认 `c`，写入 `html[data-style]` 并同步 `meta[name="theme-color"]`（C `#fffdf5` / A `#1e2430`），防闪烁。 `[事实]`
- 顶栏右侧 `.mc-style` 单图标按钮（36px 圆形、2px 粗边 + 2px 硬阴影；C 显示月亮、A 显示太阳，`aria-pressed` 标当前是否 A），点一下切换并写 `localStorage('mc-design-style')`；按钮上**不写 A/C 文字**。 `[事实]`
- 顶栏「栏目」：非首页为 课程 / 读法 / 关于；首页把原站快捷导航 8 项（首页 / 代数 / 数据 / 几何 / 物理 / 字典 / 游戏 / 谜题，后三项链原站、新标签打开）并入同一排（`Base.astro` `homeSubjectItems`），正文不再另起快捷导航行；原快捷导航里的独立「登录」按钮取消（右上角账户按钮仍按账户中心状态显示头像 / 登录）。首页只高亮「首页」，「课程」不再同时高亮。≤1100px 收紧间距，≤760px 导航横向滚动。 `[事实]`
- 首页搜索框 `.mc-topbar-search`：放在固定顶栏右侧（栏目之后、繁 / 主题按钮之前），仅首页显示；提交后把关键词写进课程目录 `#topic-search` 并滚到 `#modules`。≤1100px 收起（课程目录内仍有搜索框）。 `[事实]`
- 半透明强调底一律用 `color-mix(in srgb, var(--token) N%, transparent)`。 `[事实]`
- JSXGraph 组件脚本里的旧色值由 `global.css` 末尾 `.mc-board svg [stroke/fill=...]` 属性选择器重映射到主题 token。 `[事实]`

## 3. Typography（排版）

- 字体栈：圆润无衬线 `ui-rounded / Hiragino Maru Gothic ProN / Chalkboard SE / Comic Sans MS / PingFang SC / Microsoft YaHei`；标题前置 `Yuanti SC / HanziPen SC / Hannotate SC`。**不引外部字体与 CDN**。 `[事实]`
- 字重与字距 token：`--head-weight: 800`、`--head-track: .01em`、`--eyebrow-weight: 700`、`--eyebrow-track: .06em`、`--eyebrow-color: var(--accent)`。 `[事实]`
- 字号阶梯（实测）：
  - 首页英雄标题 `--hero-size: clamp(50px, 7vw, 104px)` / 字重 800 / 行高 1.05 `[事实]`
  - 区块标题 h2 `--h2-size: clamp(28px, 3.2vw, 42px)`；`em` 用荧光笔黄底高亮（`linear-gradient` 下半段 `--sun`） `[事实]`
  - 首页栏目卡标题 `--card-title-size: clamp(22px, 2vw, 28px)` `[事实]`
  - 品牌标识：`BrandLogo.astro` 三种变体——顶栏横版（`horizontal`，∞ SVG + 真实文字站名，字号 23px / ≤640px 19px）、页脚竖版（`stacked`，字号 `clamp(26px, 3.2vw, 38px)` / ≤640px 26px）、首页符号（`symbol`，30px 黄底徽章）；站内文字用页面标题同一字体栈 + 品牌书卷蓝 `#1f4e86`（深色 `--fg`、符号 `filter: brightness(0) invert(1)` 反白），清晰且随简繁自动转换；独立 logo 静态 SVG 在 `web/public/assets/logo/`（`symbol.svg`、`horizontal|stacked-{hans,hant}.svg`，思源黑体 Noto Sans SC Bold 转曲，母版见 `dev/logo/`，用于 og / 素材）`[事实]`
  - 眉题 `.mc-eyebrow` 为药丸徽章（2px 粗边、圆角 999px、2px 硬阴影、前置黄点） `[事实]`
  - 正文 `16px`（手机 `15px`）/ 行高 1.8 `[事实]`
- 阅读栏宽 `--text: 44rem`（≈704px）。 `[事实]`

## 4. Spacing & Layout（间距与布局）

- 外框：`--wrap: 1160px`；左右留白 `--gutter: clamp(20px, 4vw, 48px)`。 `[事实]`
- 区块上下留白 `--section-pad: clamp(56px, 8vh, 96px)`；区块分隔线上边为 `2px dashed var(--line)`。 `[事实]`
- 首页首屏「大字模式」：单栏居中、限宽 `840px`（`.mc-hero__inner`），标题 `clamp(44px, 8.2vw, 92px)` 三行大字 + 彩色句点；其下依次为复刻声明 / 补充说明 / 胶囊 CTA + 原文链接 / 继续阅读卡片（限宽 520px）/ 全部进度展开面板 / 四格统计数字（限宽 760px，`≤560px` 改两列）。 `[事实]`
- 卡片：`--card-gap: 26px`、`--card-pad: 26px 22px 20px`、白底 + 2px 粗边 + 圆角 18px + 硬阴影；编号为黄底粗边药丸徽章（`.mc-card__no` / `.mc-modcard__no`）。 `[事实]`
- 本机进度条：圆角胶囊 + 2px 粗边 + 硬阴影；进度线 8px 粗边胶囊。 `[事实]`
- 断点主档：`1100 / 1024 / 900 / 640`；另有组件局部 `960 / 760 / 560`。 `[事实]`

## 5. Motion（动效）

- 时长 token：`--dur-fast 150ms` / `--dur 250ms` / `--dur-slow 450ms`；缓动统一 `--ease: cubic-bezier(.2, .7, .2, 1)`。 `[事实]`
- 卡片 / 按钮 hover：`translate(-1px~-2px, -1px~-3px)` + 阴影加深，有「纸片被拎起来」的卡通手感；active 反向位移 + 阴影收小。 `[事实]`
- 降级：`prefers-reduced-motion` 关过渡与位移。 `[事实]`

## 6. Interaction（交互）

- 焦点环：`:focus-visible` `outline: 2px solid var(--accent)` + `outline-offset: 3px`。 `[事实-验收线]`
- 按钮：最小高 46px、2px 粗边、3px 硬阴影；实心按钮由 `--btn-solid-*` 控制。 `[事实]`
- 彩色药丸标签（完成 / 例 / 原文 / 复刻声明）统一黄底或浅底 + 2px 粗边 + 999px 圆角。 `[事实]`
- 题目选项 `data-state="right|wrong"`；开关类状态用 `aria-pressed`；触屏最小 44px。 `[事实]`
- 页脚：顶线 `2px dashed var(--line)`，主区两栏，法务条两端对齐。 `[事实]`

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
- 图示一律自绘 SVG / canvas（不热链原站图片），颜色、刻度、字号照原页还原；页面外壳（顶栏、面包屑、页脚）保留本站样式。
- 一级列表页复刻（2026-12-16，`/topics/numbers/` = 数学乐 `numbers/index.html`）：`NumbersIndex.astro` 照原页排 21 个小节；`.mc-mif-index` 内用 `.mc-mif__list`（蓝色胶囊条目）、`.mc-mif__box-row`（顶部三个目录框）、`.mc-mif__float-rt` / `__float-lt`（浮动配图与 1010 / F87A / 132 / XVI / ≈ 大字）、`.mc-mif__related`（底部署名框）；原页 14 张图片存 `web/public/images/`（按 `numbers/` `style/` `fractions/` `geometry/` `algebra/` 分目录，不热链）。页面保留面包屑、居中标题、原文链接、页脚「本页图示来自数学乐原页」与「本站课程导航」（旧 7 章入口不丢）。
- 状态：暂定，后续按用户新要求迭代。

## 使用约定

- 新增颜色 / 圆角 / 阴影只在 `tokens.css` 写值；其余文件引用 token，不硬编码。
- 改完样式后 `cd web && npm run build`，并在本机真实 Chrome 新窗口看效果。
