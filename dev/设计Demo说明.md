# 设计 Demo 说明（留档索引）

> 记录 `math-classics` 做过的视觉 / 配色 / 素材 Demo，方便以后回头翻看「当时看了什么、选了什么、为什么」。
> 所有 demo 都保存在 `dev/` 下，**不需要启动构建、不依赖外网**（站点级覆盖层 demo 需要本地构建产物，见下方脚本）。
> 新增 demo 时：文件放 `dev/`（站点级放 `dev/<名称>-site-demo/`），并在本文件补一行说明。

---

## 一览表

| # | 文件 | 日期 | 内容 | 打开方式 | 结论 |
|---|---|---|---|---|---|
| 1 | [design-variants.html](design-variants.html) | 2026-12-14 | 重新设计的 A / B / C 三套方案（可切白天/深色） | 直接双击，或 Chrome 打开 | **C「简笔风趣卡通风」** 被采纳为 v0.40 站风（已在 v0.53.0 退役） |
| 2 | [ui-color-demos.html](ui-color-demos.html) | 2026-12-16 | 古典阅读风四套配色（宣纸朱批 / 墨绿 / 靛青 / 赭石），背景带数学符号暗纹 | 直接双击 | 用户反馈「色彩要融入学习方式」，作为中间探索留档 |
| 3 | [ui-color-demos-mif.html](ui-color-demos-mif.html) | 2026-12-16 | 参考 MathsIsFun 原站配色体系的三套「舒适版」 | 直接双击 | 中间探索留档，未上线 |
| 4 | [design-inspiration/index.html](design-inspiration/index.html) | 2026-12-16 | 数学优质网站设计与色彩素材库（15 站截图 + 点评，Polypad、Seeing Theory 置顶） | 直接双击（截图在 `design-inspiration/shots/`） | 用户从中指定 **Polypad** 为最终风格基准 |
| 5 | [polypad-style-demo.html](polypad-style-demo.html) | 2026-12-17 | 按 Polypad 实测值做的**单页**风格 demo（首页首屏 + 内容页 + 卡片/按钮/色板） | 直接双击 | 用户认可后推进到站点级 demo；取值蓝图 |
| 6 | [polypad-site-demo/](polypad-site-demo/) | 2026-12-17 | **站点级覆盖层 demo**：把 `polypad-override.css`（514 行）注入真实站点构建产物，整站套新样式看效果 | `bash dev/polypad-site-demo/preview.sh` 后开 `http://127.0.0.1:4525/` | 用户验收通过 →「可以那就 上线」→ 落回真源 **v0.53.0 已上线** |
| 7 | [mathigon-bg-demo.html](mathigon-bg-demo.html) | 2026-12-17 | Mathigon 风格首屏背景五方案对比：**E 结合版（推荐，默认）** = C 晕染 + B 几何符号 + 数据元素 / A 深色分形 / B 明亮几何拼贴 / C 克制彩色晕染 / D 当前纯白基准；顶部切换，下方附课程目录与内容页预览 | 直接双击（`?v=e/a/b/c/d` 可直链） | 用户选 E → **已落进首页首屏（v0.56.0）** |

---

## 逐个说明

### 1. design-variants.html — 重新设计方案 A/B/C（2026-12-14）
- **背景**：站点早期设计被用户认为「不够风趣、没有数学该有的乐趣」。
- **内容**：同一页给出 A / B / C 三套版式与配色，右下角可切换，含浅色 / 深色。
- **结果**：用户选 C「简笔风趣卡通风」（粗描边 + 错位硬阴影 + 圆润字体 + 黄色徽章），后来接入为全站 v0.40 风格。
- **现状**：该风格已于 v0.53.0 被 Polypad 风格取代，此文件作为历史版本留档。

### 2. ui-color-demos.html — 古典阅读风四套配色（2026-12-16）
- **背景**：用户觉得卡通配色长时间看视觉疲劳，希望加入数学符号暗纹、古典、适合长时间静心阅读的色彩。
- **内容**：同一版式下四套配色（宣纸朱批 / 墨绿 / 靛青 / 赭石），背景用 `data:image/svg+xml` 数学符号暗纹（自包含，无外链）。
- **结果**：中间探索，未直接上线；用户随后提出「找一些优质数学网站做素材」。

### 3. ui-color-demos-mif.html — 参考原站配色的舒适版（2026-12-16）
- **背景**：延续上一轮，尝试在 MathsIsFun 原站配色体系（浅蓝纸面 + 白内容区 + 蓝链接 + 沙黄例子框）上做三套降低对比刺激的版本。
- **结果**：中间探索留档，未上线。

### 4. design-inspiration/index.html — 设计与色彩参考素材库（2026-12-16）
- **内容**：15 个数学 / 教育站的截图与点评（`shots/` 下 15 张 jpg）：Polypad、Seeing Theory、Mathigon、Desmos、GeoGebra、Brilliant、Khan Academy、NRICH、PhET、MathsIsFun、AoPS、Plus Magazine、TED-Ed、Youcubed、Duolingo。
- **结果**：用户把 Polypad、Seeing Theory 提到最前面，并最终指定 **Polypad 中文站** 的文字样式、色彩、字号「非常合适」，作为全站改版基准。
- **打开**：双击 `index.html` 即可（同目录 `shots/` 需一起保留）。

### 5. polypad-style-demo.html — 单页 Polypad 风格 Demo（2026-12-17）
- **内容**：自包含单页（纯内联样式，无外部依赖）。按 `https://polypad.amplify.com/cn/` 实测值排版：
  - 纯白底 `#fff`、墨色 `#3a3645`、主蓝 `#0f82f2`、浅灰底 `#f7f7f8`、分隔线 `#e6e4ec`
  - 正文 18px / 1.65；首屏导语 20px；H1 42–46px / 字重 500；H2 26–34px
  - 1px 细边卡片 10px 圆角、无硬阴影、胶囊按钮、大留白
- **页面**：色板、按钮、首页首屏、内容页（分数示例）示例。
- **结果**：用户说「可以，结合实际的网站做一个完整的 demo 再确定下」→ 进入第 6 项。

### 6. polypad-site-demo/ — 站点级覆盖层 Demo（2026-12-17）
- **做法**：不改源码，把 `web/dist` 复制到临时目录（`/tmp/mc-polypad-demo`），在每个 html 的 `</head>` 前注入 `/polypad-override.css`，再起 `python3 -m http.server`。这样能在真实页面（首页、课程目录、主题页、命题页、关于、实验台、学习进度、深色、手机）上看到新样式。
- **文件**：
  - `polypad-override.css`：514 行，9 段——`:root` token、顶栏、按钮、首页首屏、区块标题、卡片、页脚、主题页与课程目录、深色主题（`html[data-style="a"]`）、通用页头。取值蓝本，全部与最终真源一致。
  - `preview.sh`：一键复现脚本（复制 `web/dist` → 注入 CSS → 起服务，默认 `http://127.0.0.1:4525/`；可传端口参数；无 `dist` 时会先自动构建）。
- **怎么再看一遍**：
  ```bash
  bash dev/polypad-site-demo/preview.sh
  # 打开 http://127.0.0.1:4525/
  # 深色：http://127.0.0.1:4525/?style=a
  ```
- **结果**：用户确认改动范围后说「可以那就 上线」→ 取值逐条落回真源（`web/src/styles/tokens.css`、`global.css`、`topics.css`、`pages/index.astro`、`pages/[line]/index.astro`），版本 **v0.53.0**，提交 `f599814` 并 rsync 部署到 `https://math.chesterlee.cn`。
- **注意**：上线版与覆盖层 demo 的唯一有意差异——原页 1:1 复刻的示例框 / 表格（`.mc-orig-*`）保留数学乐原站配色版式，不套 Polypad 外壳色，以满足「1:1 完全一样」规则。

### 7. mathigon-bg-demo.html — Mathigon 风格首屏背景四方案（2026-12-17）
- **背景**：用户喜欢 `https://mathigon.org/` 色彩鲜明的背景（深红金色分形），想知道适不适合本站并看效果。
- **内容**：自包含单页（纯内联样式 + 少量 JS），模拟真实首页首屏与下一屏，顶部一键切换四个方案：
  - **A · 深色分形首屏**：Canvas 现算 Julia 集（深酒红 → 金 → 浅蓝），叠深色遮罩 + 白字 + 深色顶栏，最接近 Mathigon。
  - **B · 明亮几何拼贴**：内联 SVG（大色块 + 七巧板方块 + π ÷ ∞ √ × % 符号 + 细点阵），左侧压白，浅色站直接适配。
  - **C · 克制彩色晕染**：蓝 / 紫 / 橙 / 绿四团径向渐变 + 顶部细点阵，纯 CSS、零加载成本。
  - **D · 当前纯白基准**：线上现状，用于直接对比。
- **共同约束**：背景只铺首屏；下方课程目录卡片与内容页预览（含原页风格例子框 / 粉紫表）保持纯白，说明背景不进阅读区。
- **E · 结合版（最终建议，默认打开）**：在 B 的 SVG 几何拼贴与符号之上，叠 C 的柔彩晕染打底，再补一组数据元素（柱状图卡片 / 折线图卡片 / 圆环图 / 散点 / 数轴），统一压浅放在首屏右侧，底部淡出到纯白接内容区。
- **结果**：待用户看效果拍板。

---

## 设计演进时间线（一句话版）

1. 2026-12-14：A/B/C 三方案 → 选 C 简笔卡通风（v0.40）
2. 2026-12-16：卡通疲劳 → 古典阅读风四配色 + 原站舒适版三配色（未上线）→ 建素材库 15 站
3. 2026-12-17：用户指定 Polypad → 单页 demo → 站点级覆盖层 demo → 验收上线 **v0.53.0「Polypad 清爽风格」**
4. 2026-12-17：用户提出 Mathigon 式彩色背景 → 四方案对比 demo（背景只铺首屏）→ 追加 E 结合版（晕染 + 几何 + 数据元素）作为最终建议

---

## 维护约定

- Demo 一律放 `dev/`，单页 demo 必须**自包含**（外链只允许指向已归档的本地文件）；站点级 demo 放 `dev/<名称>-site-demo/`，至少含覆盖层 CSS + 可复现脚本。
- 每次新增 / 废弃 demo，同步更新本文件的一览表、逐个说明、时间线。
- 已上线的风格真源在 `web/src/styles/tokens.css`，当前设计语言见根目录 `DESIGN.md`（v0.7）。
