# DESIGN.md — 算经小课 设计规则

> 状态：**v0.5（2026-12-14）· A + C 双主题可切换，布局完全一致、仅换颜色**
> 关系：**默认 = 浅色（素笺极简）**，**`html[data-style="a"]` = 深色（墨蓝金线）**；两套只换颜色类 token 值（`--bg/--fg/--line/--accent/--panel/--info/--ok/--wrong/--topbar-*` 等），**字体、字号、圆角、间距、版式、页脚结构全部沿用 `:root` 同一套**，顶栏单个圆形图标按钮随时切换。
> 来源：`web/src/styles/tokens.css`（唯一真源）+ `global.css` / `lab.css` / `topics.css` / 组件样式；方案蓝本见 `dev/design-variants.html`（A 段 / C 段）。
> 用法：改 UI 前先读本文件；与代码冲突时**以代码为准**，并当场回灌本文件。
> 增长规则：新增章节、token、组件规则时，先在文末「扩展登记」写一行（名字 + 为什么），再写正文。

---

## 1. Surfaces（表面与层次）

- 分层只用 **1px 描边 + 面板底色差**（`--bg` → `--bg-2` → `--panel` → `--panel-2`），不用阴影。 `[事实]`
- 圆角（明暗一致）：`--r / --r-sm / --r-lg / --r-control` 均 `2px`，卡片本体直角（`--card-radius: 0`）；`--r-pill: 999px` 只留主题按钮。 `[事实]`
- 顶栏固定：`--topbar-bg`（浅色 `rgba(250,250,247,.85)`；深色顶部到底部的渐变遮罩）+ `backdrop-filter: blur(var(--blur))`（14px）；滚动后换 `--topbar-scrolled` + 底线。 `[事实]`
- 首页英雄舞台 `.mc-hero__stage`：为砖格网格底（`--stage-bg-image` 两层 1px 线、`--stage-bg-size: 28px 28px`）、高 `clamp(320px, 44vh, 440px)`；明暗同一套。 `[事实]`

## 2. Color（色彩）

**默认 = 浅色（素笺极简）**；**切到 A = 深色（墨蓝金线）**。`html[data-style="a"]` 里**只有颜色 token**，其余一律沿用 `:root`（2026-12-14 用户要求：两种模式只差颜色，布局一模一样）。

| Token | 浅色（默认） | 深色（`html[data-style="a"]`） | 用途 |
|---|---|---|---|
| `--bg` | `#fafaf7` | `#070b16` | 页面底（素笺白 / 墨蓝） |
| `--bg-2` | `#f3f2ec` | `#0d1426` | 次级底 |
| `--panel` | `#ffffff` | `rgba(255,255,255,.035)` | 卡片 / 面板 |
| `--panel-2` | `#f5f4ef` | `rgba(255,255,255,.055)` | 悬停底 / 嵌套块 |
| `--fg` | `#141414` | `#ece6d6` | 主文字 |
| `--fg-2` | `#3c3c3c` | `#b9bfce` | 次级正文 |
| `--muted` | `#77756e` | `#8d95a9` | 元信息 / 次要文字 |
| `--line` / `--line-strong` | `#e6e3da` / `#c9c5ba` | `rgba(236,230,214,.1)` / `.22` | 描边与分隔线 |
| `--accent` | `#c8452b`（朱红） | `#d9b25f`（米金） | 强调色 |
| `--accent-2` | `#a93822` | `#f0cd85` | 链接悬停 |
| `--accent-soft` | `rgba(200,69,43,.08)` | `rgba(217,178,95,.16)` | 强调色弱底 |
| `--on-accent` | `#ffffff` | `#08101f` | 强调实底上的文字 |
| `--info` / `--ok` / `--wrong` | `#2f6f8f` / `#3f7d4f` / `#a33a26` | `#6aa8ff` / `#82c091` / `#e88a72` | 几何图线 / 答对 / 答错 |

- 风格切换顺序：`<head>` 内联脚本在首屏前读 `?style=a|c`（兼容旧 `?theme=light|dark`）→ `localStorage('mc-design-style')` → 默认 `c`，写入 `html[data-style]` 并同步 `meta[name="theme-color"]`（C `#fafaf7` / A `#070b16`），防闪烁。 `[事实]`
- 顶栏右侧有 `.mc-style` 单图标圆形按钮（34px；C 显示月亮、A 显示太阳，`aria-pressed` 标当前是否 A），点击切换并写 `localStorage('mc-design-style')`；按钮上**不写 A/C 文字**。 `[事实]`
- 半透明强调底一律用 `color-mix(in srgb, var(--token) N%, transparent)`，不写死 `rgba()`。 `[事实]`
- JSXGraph 组件脚本里的旧色值（`#d9b25f` / `#6aa8ff` / `#8d95a9` / `#ece6d6` / `#0d1426` / `#b9a06a` 等）由 `global.css` 的 `.mc-board svg [stroke/fill=...]` 属性选择器重映射到主题 token：浅色主图线朱红、深色主图线米金，辅助线走 `--info`。 `[事实]`
  Why：20+ 个组件的 JS 配置暂时不动，样式层统一收口，风险最小。

## 3. Typography（排版）

- 字体栈（明暗一致）：标题与正文同用系统无衬线 `-apple-system / PingFang SC / Microsoft YaHei`，标签/小字用等宽 `ui-monospace / SF Mono / Menlo`。**不引外部字体与 CDN**。 `[事实]`
- 字重与字距 token（明暗一致）：`--head-weight: 800`、`--head-track: -0.02em`、`--eyebrow-weight: 500`、`--eyebrow-track: .16em`、`--eyebrow-color: var(--muted)`、`--eyebrow-dash: "— "`。 `[事实]`
- 字号阶梯（实测）：
  - 首页英雄标题 `--hero-size: clamp(46px, 5.8vw, 90px)` / 字重 800 / 行高 1.02 / 字距 `-0.03em` `[事实]`
  - 命题页 h1：字重与字距走 `--head-weight` / `--hero-track`；全宽版更深一档 `clamp(56px, 7.4vw, 112px)` `[事实]`
  - 区块标题 h2 `--h2-size: clamp(26px, 3vw, 38px)`；命题小节 h2 `clamp(24px, 2.6vw, 34px)` `[事实]`
  - 首页栏目卡标题 `--card-title-size: clamp(22px, 2vw, 26px)` `[事实]`
  - 品牌字 `--brand-size: 18px` / `--brand-track: .04em` `[事实]`
  - 眉题 `.mc-eyebrow` `11px`，字距走 `--eyebrow-track` `[事实]`
  - 正文 `16px`（手机 `15px`）/ 行高 1.8 `[事实]`
- 不使用渐变文字；层次靠字体、字重、字距与主色字（`em` 用 `--accent`）。 `[事实]`
- 阅读栏宽 `--text: 44rem`（≈704px），约每行 35–45 个汉字。 `[事实]`

## 4. Spacing & Layout（间距与布局）

- 外框（明暗一致）：`--wrap: 1160px`；左右留白 `--gutter: clamp(20px, 4vw, 48px)`。 `[事实]`
- 区块上下留白 `--section-pad: clamp(56px, 8vh, 96px)`；区块分隔线在上边（`--section-border-top: 1px solid var(--line)`）。 `[事实]`
- 首页英雄两栏 `--hero-cols`：`1.08fr : .92fr`、底对齐（`--hero-align: end`）、限宽 1160。上下留白 `--hero-pt` / `--hero-pb`。 `[事实]`
- 首页三栏目 `.mc-modgrid`：3 列；卡片间距 `--card-gap: 36px`。 `[事实]`
- 卡片：透明底、0 圆角、顶边 `2px solid var(--fg)`、内边距 `20px 0 0`、无角标。 `[事实]`
- 卡片编号 `.mc-card__no` / `.mc-modcard__no`（`--no-*`）：等宽 `72px`、朱红、透明度 `.18`、`top -10px`。 `[事实]`
- 本机进度条：直角 `2px`、`padding: 12px 14px`；进度线 `3px`。 `[事实]`
- 命题页桌面布局 `1fr + clamp(10rem, 12vw, 16rem)` 右侧目录；手机单栏。 `[事实]`
- 断点主档：`1100`（隐藏右侧标尺）/ `1024`（出目录、全宽命题版式）/ `900`（首页单列）/ `640`（手机）；另有组件局部 `960 / 760 / 560`。 `[事实]`

## 5. Motion（动效）

- 时长 token：`--dur-fast 150ms` / `--dur 250ms` / `--dur-slow 450ms`；缓动统一 `--ease: cubic-bezier(.2, .7, .2, 1)`。 `[事实]`
- 进场 `.mc-reveal` 为 `0.9s cubic-bezier(.2,.7,.2,1)`；首页 `StageLoop` 自动演示一轮约 13.2s。 `[事实]`
- 悬停**不位移**：卡片只换边/底（边框变 `--accent`、底色换 `--panel-2`）。 `[事实]`
- 按下即反馈：`.mc-btn:active scale(.97)` / `.mc-choice:active scale(.985)` / `.mc-style:active scale(.94)`。 `[事实]`
- 降级：`prefers-reduced-motion` 关过渡与缩放；`prefers-reduced-transparency` 顶栏退实底去毛玻璃；`prefers-contrast: more` 描边加深一档。 `[事实]`
- 不加无意义入场动画；新增动画前先回答「不动会缺什么」。 `[事实-流程约束]`

## 6. Interaction（交互）

- 焦点环：`:focus-visible` `outline: 2px solid var(--accent)` + `outline-offset: 3px`。 `[事实-验收线]`
- 按钮（明暗一致）：实心按钮为反色（`--btn-solid-bg: var(--fg)`、字色 `--bg`），悬停反转透明底 + `fg` 描边/字。描边按钮圆角走 `--r-control`。 `[事实]`
- 步骤圆号 `.mc-steps__no` / `.mc-howsteps__no`（明暗一致）：直角方框（2px 圆角、等宽数字、`--accent` 描边）。 `[事实]`
- 页脚（明暗一致）：顶线全宽，内容 `.mc-footer__inner` 按 `--mc-wide` 居中；主区两栏「站名 + 拉丁小字｜标签语 + 说明 + 勘误」；法务条（版权 / ICP / 公安备案）独立上一道细线，链接默认 muted、悬停 `--accent`。左对齐、双栏、法务条两端对齐、站名 `--fg` 无衬线粗体（`--footer-*`）。 `[事实]`
- 题目选项用 `data-state="right|wrong"` 表达状态；主题等开关类状态用 `aria-pressed`。 `[事实]`
- 触屏：手机端顶栏与页脚链接最小 44px 可点高度。 `[事实]`
- 链接悬停走 `--accent-2`；导航当前项用 `--accent` 文字色，无下划线动画。 `[事实]`

## 7. Copy（文案）

- 站名「算经小课」，拉丁小字 `SUANJING KE`；标签语「用公版古算书，讲看得懂的数学」。 `[事实]`
- 首页主句「古算书原题，白话拆解，动手作图。」；按钮用动词（「选一条线开始」「先做一题 →」「进入栏目 →」「进实验台，自己拖一拖 →」）。 `[事实]`
- 固定声明：只用公有领域古算书、原文不改一字、不登录也能用、无广告、进度只存本机；页脚挂 ICP + 公安备案号。 `[事实]`
- 不承诺做不到的能力；未写完的主题明确标「编写中」。 `[事实]`

---

## 已定决议

| # | 问题 | 决定 | 用户原话 |
|---|---|---|---|
| 1 | 冷启动 token 落在哪 | 新建 `web/src/styles/tokens.css` 作唯一真源，`global.css` 的 `--mc-*` 退为别名 | 「开始 ，然后重新设计」 |
| 2 | 重设计方向（v0.18.0 修订） | **A + C 都要**：浅色默认 = C 素笺极简（`#fafaf7` + 朱红 `#c8452b`），深色 = A 墨蓝金线（`#070b16` + 米金 `#d9b25f`）；方案 B 作废 | 「A+C 都要 这个不对啊……我这有个 A 和 C 的风格，我想要那两个风格。」 |
| 3 | 风格切换（v0.20.0 修订） | 默认 C（白天）；`?style=a\|c`（兼容 `?theme=`）→ `localStorage('mc-design-style')` → C；顶栏单个圆形图标按钮手动切（不写 A/C 字），`<head>` 内联防闪烁 | 「做成可切换」「可以默认 白天；不要写AC 一个图标就行了」 |
| 4 | 悬停与按下 | 悬停只换边/底、绝不位移；可点控件按下缩放（按钮 .97、选项 .985、主题 .94） | 两套方案共同蓝本 |
| 5 | 旧组件图线配色 | JSXGraph 不逐个改 JS，用 `.mc-board svg` 属性选择器把旧色值重映射到 token；纯 SVG/DOM 组件的硬编码 rgba 换成 `color-mix` + token | — |
| 6 | 圆角与装饰的明暗分工 | ~~C（浅色）直角 + 顶边线 + 无角标；A（深色）4px 圆角 + 1px 描边 + 12px 金色角标~~ → **2026-12-14 改为明暗完全统一**：`html[data-style="a"]` 只换颜色 token，字体 / 字号 / 圆角 / 布局 / 页脚一律沿用 `:root` | 「样式有不完全一样的地方，这个要统一，只是颜色不一样，所有的布局应该保持一模一样」 |

## 扩展登记（可增长）

| 日期 | 新增内容 | 为什么 | 是否回灌母本 |
|---|---|---|---|
| 2026-12-14 | 保留 `--mc-*` 旧类别名，不一次性改 170+ 处引用 | 冷启动零视觉变更、可小步回滚 | 否（仅本项目） |
| 2026-12-14 | 新增 `.mc-style` 单图标切换按钮样式与 `tokens.css` 双风格段（`html[data-style="a"]`） | A / C 两套只换值不换名，可随时切换；按钮只放图标不写字 | 否（仅本项目） |
| 2026-12-14 | 新增版式/形状 token（`--hero-*` / `--stage-*` / `--card-*` / `--no-*` / `--btn-solid-*` / `--step-*` / `--footer-*` / `--head-*` / `--eyebrow-*`） | 让 A / C 两套风格靠同一批模板切换，模板结构不改 | 否（仅本项目） |
| 2026-12-14 | 页脚改版：新增 `--footer-main-cols` / `--footer-legal-justify` / `--footer-big-size` / `--footer-big-color`，结构改 `.mc-footer__inner` + 主区两栏 + 法务条 | 修首页页脚全宽铺开导致正文左对齐、右侧大片空白；收拢层级并降低法务链接的红色噪音 | 否（仅本项目） |
| 2026-12-14 | 品牌「乐」方章：顶栏 `.mc-brand svg` 换成自绘方章（48 格、rx 10、笔画 3.2、currentColor 随主题反相），favicon 用同名固定色版（墨蓝底 + 米金框 + 米白字） | 不照抄数学乐标识避免被误认官方；自己画记号 + 公开声明一致 | 否（仅本项目） |
| 2026-12-14 | 首页星野画布 `.mc-stars`（仅首页挂载）+ token `--star-rgb` / `--star-warm-rgb`（C 墨灰+朱红 / A 米白+米金）；首页 `html.mc-html--home body` 透明让画布露在内容后面 | 首页氛围动效，功能参考自 DanKoe双语站；配色跟主题走，`prefers-reduced-motion` 只画静帧 | 否（仅本项目） |
| 2026-12-14 | **撤销**上一条星野：移除 `.mc-stars` 画布与 `.mc-html--home` class、删除 `--star-rgb` / `--star-warm-rgb`、`web/src/scripts/stars.js` | 这是数学站，背景流星没有必要；后续改用数学元素融入页面内容（2026-12-14 用户要求） | 否（仅本项目） |
| 2026-12-14 | 新增声明页 `/about/`（关于本站 / 创作手记），页脚与首页关于段加入口；合规口径落 `plan/设计思想_定位与合规立场.md` | 公开「非官方 · 非商业 · 可随时下架」立场与 1:1 复刻 7 维度边界 | 否（仅本项目） |
| 2026-12-14 | 双主题统一：`html[data-style="a"]` 精简到只剩颜色 token（`--accent*` / `--bg*` / `--panel*` / `--fg*` / `--muted` / `--line*` / `--topbar-*` / `--info` / `--ok` / `--wrong` / `--on-accent`），删掉原 A 段的字体、骨架、排版、首页版式、卡片、按钮、步骤、页脚覆盖 | 用户要求浅色/深色只差颜色、布局完全一致（原页脚在深色下居中单栏，浅色左对齐双栏） | 否（仅本项目） |
| 2026-12-14 | 正文插图类 `.mc-figure` 系列（v0.27.0 修订）：新增 `.mc-fig-shape`（浅涂色 + 强调描边）与 `.mc-fig-tick`（刻度线，用 `--mc-line-strong`）；`.mc-fig-line` 描边从 `--mc-panel` 改 `--mc-bg` | 自绘 SVG 插图在深色下也能看清分隔线与刻度，且明暗同形只换色 | 否（仅本项目） |
| 2026-12-15 | 复刻页模式 `faithful: true`（v0.27.4）：主题模板隐藏自创块，只渲染标题 + 原文对照 + 原页正文；新增原页版式类 `.mc-topic__prose--faithful`、`.mc-orig-center`、`.mc-orig-larger`、`.mc-orig-example`、`.mc-orig-table`、`.mc-orig-line` + 数轴点击脚本 | 用户定稿「1:1 = 完全一样」：内容页照数学乐原页逐句还原，不套本站自创模板块 | 是（已回灌 `project_rules.md`） |

## 使用约定

- 改动 UI 前先读本文件；写不出「为什么」的规则不要写。
- 本文件与代码冲突时以代码为准，并立刻回灌本文件。
- 新增颜色 / 圆角 / 时长必须在 `tokens.css` 落值，组件里只引用 token。
- 本轮没有新规则也要说一句「本轮无新规则」。
