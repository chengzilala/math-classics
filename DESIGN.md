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
- 顶栏「栏目」：所有页面统一为 首页 / 代数 / 数据 / 几何 / 物理 / 字典 / 游戏 / 谜题 / 课程 / 关于（`Base.astro` `subjectItems`）；子页面「首页」链回 `/`，所在大类与「课程」按路径高亮；≤1100px 收紧间距，≤760px 导航横向滚动不折行。 `[事实]`
- 2026-12-17 起全站无搜索框（v0.59.5 按用户要求移除：课程目录搜索框、图例说明与首页顶栏搜索框全部去掉）。 `[事实]`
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
  - 课程目录页 / 命题页 / 关于 h1 `clamp(32px, 3.4vw, 46px)` / 500 / 1.2 `[事实]`
  - 品牌标识（**2026-12-17 固定，规范见 `dev/logo/kit/guidelines.md` v2.0 + `dev/logo/brand-baseline.json`**）：几何 ∞ 内联 SVG（`currentColor`，主蓝 `#0f82f2`）；`BrandLogo.astro` 三种变体——顶栏横版（∞ 宽 1.4em + 真实文字「数学乐」20px / 700 / 字距 .01em + 「MATH FOR FUN」12px / 400 / 字距 .08em，≤640px 17px）、页脚竖版（∞ 2em 在上、文字居中在下）、首页徽章（64px 主蓝圆角 14px + 阴影 `0 6px 16px rgba(15,130,242,.25)` + 白色 ∞ 34px）；深色下文字浅色、∞ 保持主蓝；图标统一蓝圆角方块 + 白 ∞ `[事实]`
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
- 2026-12-17：**首页首屏采用「方案 E」彩色数学背景（v0.56.0，用户选定）**——借鉴 Mathigon 的鲜明背景，但只铺首页首屏：柔彩晕染打底（蓝 / 紫 / 橙 / 绿）+ 左右两侧内联 SVG 拼贴（几何色块、π ∞ √ ÷ × %、柱状图 / 折线图 / 圆环图 / 散点 / 数轴）+ 白色径向遮罩与底部淡出；正文、课程目录与所有内容页保持纯白。不采用整块深色分形（与浅色站和 1:1 复刻页冲突）；≤1200px 与深色模式隐藏 SVG 拼贴。对比 demo 见 `dev/mathigon-bg-demo.html`。
- 2026-12-17：**首屏背景全屏铺满（v0.56.1）**——用户反馈背景左右有白缝、没撑满窗口：`.mc-hero` 负外边距抵消 `.mc-main` gutter，并设 `min-height: calc(100vh - 64px)`（`100dvh` 回退）+ `justify-content: space-between`，背景铺满整屏宽高，统计行落底。
- 2026-12-17：**首屏大标题恢复三行（v0.56.2）**——用户反馈三行变一行：`.mc-hero__title span` 改回 `display: block`，删除 `span + span::before { content: " " }`，恢复「数学乐。/ 中文版。/ 完全免费。」逐行排列。
- 2026-12-17：**「数制与数系」余下 3 篇 1:1 复刻（v0.59.0）**——`roman-numerals`（`roman-converter` 转换工具）、`binary-numbers`（`number-odometer` 里程表 + 16 行 `mc-binary-pattern` 图案表）、`number-bases`（`number-odometer` + `clock-write` 钟表书写），3 篇 `faithful: true`，数大类 38/38 完成。
- 2026-12-17：**「数制与数系」批次 3 篇 1:1 复刻（v0.58.0）**——`fibonacci` / `golden-ratio` / `complex-numbers` 三篇 `faithful: true`；新增专门交互模块 `mif-widgets-numeration.ts`（`roman-converter` / `number-odometer` / `clock-write` / `fibonacci-blocks` / `golden-ratio`，照原页 `*.js` 移植）并接入 `initMifWidgets()`；`fibonacci-blocks` 为 490×420 比值表（a、b、b/a 共 11 行，6 位小数），`golden-ratio` 为 444×582 面板（总长输入 + 滑块 + 两个分数控制盒 + φ 一键对齐 + 横向/纵向切换 + 双 canvas，比值相同即转金色提示）；`complex-numbers` 无原页交互，按原页用 `.mc-orig-*` 全套版式（定义框 `.mc-orig-def`、词气泡 `.mc-orig-words`、例子盒 `.mc-orig-example`、`.mc-orig-simple-table`、`.mc-orig-f` 分数、`.mc-orig-two` 逐步算式、`.mc-orig-disc` 列表、`.mc-orig-overline` 共轭上划线、`.mc-orig-headsup` 警告框、Mandelbrot 三图表格）。
- 2026-12-17：**品牌标识改回 Polypad demo 风格并固定（v0.59.9）**——用户指定 `dev/polypad-style-demo.html` 的 logo 更符合审美：几何 ∞（放弃丝带）+ 粗体真实文字「数学乐」+ 小字「MATH FOR FUN」；内联 SVG `currentColor`（深色不再 filter 反白）；首页徽章 64px / 圆角 14 / 蓝软阴影 / 白 ∞ 34px；favicon 全套重画为蓝圆角底 + 白 ∞，manifest `theme_color #0f82f2`；规范固化在 `dev/logo/kit/guidelines.md` v2.0 与 `dev/logo/brand-baseline.json`，改动须用户确认。
- 2026-12-17：**全站字号统一放大一档（v0.57.0）**——用户反馈「很多地方字体都小」：`tokens.css` 字号 token 上调（`--text` 46rem、`--hero-size` clamp(38,3.8vw,50)、`--h2-size` clamp(28,2.6vw,36)、`--lead-size` 22、`--facts-size` 32、`--card-title-size` clamp(21,1.8vw,24)、`--no-size` 14、`--footer-big-size` clamp(32,3.6vw,46)）；全站小字底线抬到 **≥12px**（正文 `body` 19px / 行高 1.7，移动端 18.5px），15 个 CSS / Astro 文件批量映射：9–12px → 12–14px、13–14.5px → 15–16px、17–18px → 19–20px；复刻页内嵌原站交互控件内部字号保持原样；首页分类入口的「英文名 + 原文↗」改 flex 元信息，`原文↗` 用 `white-space: nowrap` + 蓝色，避免从词中断行。
- 2026-12-17：**首页 14 个分类入口小框统一尺寸（v0.59.1）**——用户截图反馈小框大小比例不一致：`.mc-tiles` 加 `grid-auto-rows: 1fr`，`li { display: flex }` + `.mc-tile { flex: 1 }` 拉齐行高；图标 40px、`padding: 14px 12px`、meta `gap: 0 4px` 收紧到单行，实测 14 个框全部 196.8×78px。
- 2026-12-17：**首屏句末标点视觉居中（v0.59.10）**——全角「。」右侧空白让标题 / 声明 / 说明的墨迹中心偏左 6–14px（DOM 盒中心仍 720）；`.mc-hero__title i { margin-right: -0.58em }`，`statement / lead` 句末包 `.mc-hero__dot` 并分别 `-0.6em / -0.62em`，像素实测墨迹中心 719–720。
- 2026-12-17：**首页原站更多栏目收尾（v0.63.1）**——`.mc-extra__card:last-child` 文字右对齐，末行贴齐版心右缘 1240；删掉「数学（Mathematics）在美国通常叫 Math，在英国叫 Maths。」说明行，保留原站版权行。
- 2026-12-17：**首页右栏文字与页脚对齐版心右边线（v0.61.2）**——`.mc-about__body { text-align: right }` 让关于右栏正文逐行贴齐上方分隔线右端；`Base.astro` 给 `full` 页页脚加 `mc-footer--full`，`.mc-footer__inner` 内容宽收到 `1040px + 2×gutter`（200–1240，与首页各分区一致），页脚右栏 `.mc-footer__info` 同步右对齐。
- 2026-12-17：**窄屏顶栏栏目改两行居中（v0.59.11）**——≤760px 顶栏改为 `"brand end" / "nav nav"` 两行网格，`.mc-nav` 整行 `justify-content: center; flex-wrap: wrap`（取消横向滚动与 `flex-start`）；`Base.astro` 以 `topbar.offsetHeight` 实时同步 `--nav-h`，`index.astro` / `topics.css` / `lab.css` / `global.css` 的窄屏顶部留白统一改为 `var(--nav-h)` 计算，避免顶栏变高遮住首屏。
- 2026-12-17：**首页合并重复入口区（v0.59.8，方案 A）**——删 `#tiles`「原站的 14 个入口，一个不少」与 `.mc-tiles` / `.mc-tile*` 样式（9 个内链与九大类重复）；原站独有 5 个外链入口（索引 / 谜题 / 游戏 / 字典 / 练习纸）改为 `#more` 顶部一行 `.mc-more-links` 小字链接。
- 2026-12-17：**顶栏栏目全站一致（v0.59.7）**——`Base.astro` 原 `homeSubjectItems`（仅首页）改为全站 `subjectItems`，10 项栏目每页一致；子页面「首页」→ `/`，`/topics/<大类>/` 高亮对应大类，`课程` 在 `isModule && !subjectActive` 时高亮。
- 2026-12-17：**首页去掉原站更多栏目标题（v0.59.6）**——删除 `.mc-more-head`（「原站更多栏目 / MORE FROM MATH IS FUN」）及其样式，六列 `siteExtras` 卡片保留，`section` 用 `aria-label` 保留语义。
- 2026-12-17：**课程目录去掉搜索框与图例说明，首页顶栏搜索一并移除（v0.59.5）**——`TopicsHub.astro` 删 `.mc-topics__search` 搜索块、`.mc-topics__legend` 图例说明、`searchIndex`、`topic-index` JSON 与搜索 JS；`topics.css` 删搜索下拉样式；`Base.astro` 删首页 `.mc-topbar-search` 表单、`index.astro` 删提交脚本、`global.css` 删顶栏搜索样式与 ≤1300px 隐藏规则；章节进度数字与「待上线」胶囊保留。
- 2026-12-17：**顶部导航栏居中（v0.59.4）**——用户截图指出导航栏「默认在左边」：`.mc-topbar` 由 flex `space-between` 改三栏网格 `minmax(0,1fr) auto minmax(0,1fr)`，`<nav class="mc-nav">` 移至中列并 `justify-self: center`（左右两栏等宽，导航栏中心 = 顶栏正中）；右侧 `.mc-topbar__end` 间距收到 `clamp(12px,1.4vw,20px)`，顶栏搜索输入宽 `clamp(90px,9vw,140px)`，搜索框在 ≤1300px 收起；≤960px 隐藏英文副标；≤760px 改 `auto minmax(0,1fr) auto`，中栏留给导航横向滚动。
- 2026-12-17：**首页首屏整体上下左右居中（v0.59.2）**——用户要求「完全要居中」（澄清为整体上下左右居中）：`.mc-hero` 由 `justify-content: space-between` 改 `center`，`padding: 40px var(--mc-gutter) 36px`，首屏内容 + 四格统计作为一整块在视口内垂直居中；水平仍 1040 版心居中（左右各 200px，中心 720）。
- 2026-12-18：**九大类索引页统一「卡片骨架 + 原站插图导语」（v0.72.1）**——用户对比 `/topics/algebra/` 卡片版与 `/topics/numbers/` 原站复刻版后确认按推荐进行：九大类索引页全部用现有卡片版式为骨架，头部居中竖排保留（不用原站旧版排版），手绘 `SectionArt` 换为原站索引页首图（约束 `max-width: min(100%, 240px) / height: 112px / object-fit: contain`，≤560px 缩到 88px），并在 tagline 下加原站导语（数据源 `web/src/data/section-intros.ts`；`money` 原站无导语则不渲染）；`numbers` 页面标题保留「数的世界」，卡片下方追加 `.mc-section-page__orig` 块照旧完整保留 `NumbersIndex.astro` 原站目录与原图（改版大于等于原页）；课文复刻页 `faithful: true` 不动。`SectionArt.astro` 仅保留给首页课程目录卡片使用。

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
