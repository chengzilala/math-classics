# 数学乐 — 品牌标识规范（v2.0 · 2026-12-17 · 当前生效 · 已固定）

> **状态**：本文件是站内**当前品牌标识的唯一规范**，2026-12-17 用户确认「非常符合审美」后固定。
> 未经用户明确同意，**不得再改**符号形状、配色、品牌文字样式、徽章样式与图标样式。
> 审美蓝本：`dev/polypad-style-demo.html` 的 `.brand` 与 `.hero-badge`。
> 机器可读的一页速查：`dev/logo/brand-baseline.json`（与本文件同值，代码以它和 `BrandLogo.astro` 为准）。
>
> 历史：v1.x（`∞ 丝带` + 思源黑体转曲标准字，主色 `#1F4E86`）已退役，文件仍留在 `dev/logo/kit/svg/`、`variants/`、`slides/` 作存档，**不要再用**。

---

## 1. 标识本体（符号）

- **形状**：实心、等粗的**几何 ∞**（左右环对称、圆润、线条饱满），不是丝带、不加渐变。
- **唯一路径（viewBox `0 0 256 256`）**：

```
M128 90c-18-28-44-40-70-40C28 50 10 82 10 128s18 78 48 78c26 0 52-12 70-40 18 28 44 40 70 40 30 0 48-32 48-78s-18-78-48-78c-26 0-52 12-70 40zm-64 0c20 0 44 14 56 38-12 24-36 38-56 38-16 0-24-16-24-38s8-38 24-38zm128 0c16 0 24 16 24 38s-8 38-24 38c-20 0-44-14-56-38 12-24 36-38 56-38z
```

- 可见范围：x `10–246`（宽 236）、y `50–206`（高 156），横宽比 ≈ `1.51 : 1`；`fill-rule="evenodd"`。
- 渲染方式：**内联 SVG + `fill="currentColor"`**，颜色只由 CSS `color` 控制（见第 4 节）；不要再用 `<img>` + `filter` 反白。

## 2. 品牌文字（标准字）

- **中文**：`数学乐`——**真实文字**（不转曲、不用图片字），站点系统黑体栈：
  `"Avenir Next", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif`
  字重 `700`、字距 `0.01em`、颜色墨色 `--mc-ink`（`#3a3645`）。
- **英文副标**：`MATH FOR FUN`——常规体（`400`）、`12px`、字距 `0.08em`、颜色 `--mc-muted`，全大写、中间有空格。
- **不要**：换字体、换颜色（蓝底除外）、加粗英文、把英文改小写、在中文与英文之间加分隔符。

## 3. 组合、比例与落位（照 Polypad demo）

| 场景 | 结构 | 关键数值 |
|---|---|---|
| 顶栏横版（`.mc-brand`） | ∞ 符号 + 数学乐 + MATH FOR FUN 同一行，垂直居中 | 字号 `--brand-size: 20px`（≤640px 17px）；符号框宽 `1.4em`（20px 字号下 28px）；符号与词间距 `0.45em`（≈9px）；英文距中文 `9px + 4px`；`gap: 9px` |
| 页脚竖版（`variant="stacked"`） | ∞ 在上、数学乐在下、MATH FOR FUN 再下一行居中 | 符号宽 `2em`；符号与词间距 `0.28em`；英文 `12px / 400 / 0.08em` |
| 首页品牌徽章（`.mc-hero__logo`） | 主蓝圆角方块 + 白色 ∞ | 外框 `64×64px`、圆角 `14px`、底色 `--mc-accent`、阴影 `0 6px 16px rgba(15,130,242,.25)`、内部 ∞ `34×34px`、`#fff` |
| 深色主题（`html[data-style="a"]`） | 文字换浅色、∞ 保持主蓝 | `.mc-logo { color: var(--fg) }`，符号仍 `var(--mc-accent)`，**不再整块反白** |

## 4. 色彩（只用 token 值）

| 角色 | HEX | Token |
|---|---|---|
| 品牌主蓝（∞、徽章底、主按钮） | `#0f82f2` | `--mc-accent` |
| 墨色（品牌中文、标题、正文） | `#3a3645` | `--mc-ink` |
| 纯白（页面底、徽章内 ∞、反白版） | `#ffffff` | `--mc-panel` / `#fff` |
| 次要灰（MATH FOR FUN） | 见 token | `--mc-muted` |
| 深色底 | `#171b26` | `html[data-style="a"]` 的 `--bg` |

组合限制：主蓝 ∞ 放白 / 深色底；白 ∞ 只放主蓝（或深色）底；不引入第二品牌色、不做渐变 / 描边 / 发光。

## 5. 站点图标（favicon / app icon）

统一为**主蓝圆角方块 + 白色 ∞**：

- 圆角：边长 `22%`；符号居中。
- ∞ 占宽比例：`16px → 68%`、`32px → 66%`、`48px → 64%`、`180/192/512 → 53%`；`maskable-512` 为满底无圆角、∞ `50%`（落在安全区内）。
- 交付件（真源 `web/public/`，副本 `dev/logo/kit/web-icons/`）：
  `favicon.ico`（16/32/48 多尺寸）、`favicon.svg`、`favicon-16.png`、`favicon-32.png`、`favicon-48.png`、`apple-touch-icon.png`（180）、`icon-192.png`、`icon-512.png`、`maskable-512.png`
- `site.webmanifest`：`theme_color #0f82f2`、`background_color #ffffff`；`Base.astro` 的 `theme-color` 为 `#ffffff`。

## 6. 真源文件清单（改之前先看这里）

| 内容 | 文件 |
|---|---|
| 品牌组件（唯一渲染源，含 ∞ 路径） | `web/src/components/BrandLogo.astro` |
| 品牌样式（`.mc-logo*` / `.mc-brand*` / `.mc-footer__latin`） | `web/src/styles/global.css` |
| 首页徽章样式（`.mc-hero__logo`） | `web/src/pages/index.astro` |
| 静态符号 | `web/public/assets/logo/symbol.svg` |
| 站点图标 | `web/public/favicon.*`、`web/public/*-192.png`、`web/public/*-512.png`、`web/public/apple-touch-icon.png`、`web/public/maskable-512.png`、`web/public/site.webmanifest` |
| 图标副本 / 存档 | `dev/logo/kit/web-icons/` |
| 本规范 | `dev/logo/kit/guidelines.md` |
| 速查 JSON | `dev/logo/brand-baseline.json` |
| 审美蓝本 | `dev/polypad-style-demo.html` |

> 注：`web/public/assets/logo/horizontal-*.svg`、`stacked-*.svg` 是 v1 旧丝带版的静态导出，站内已不引用，仅作历史存档；需要独立 logo 文件时按第 1–3 节重出，不要拿旧文件顶替。

## 7. 不要做（固定后的红线）

- 不换 ∞ 形状、不改主蓝 `#0f82f2`、不把品牌文字换成图片字或别的字体。
- 不把页头品牌改回左对齐的旧样式，不改顶栏/页脚组合比例（1.4em / 0.45em / 20px·700·.01em / 12px·400·.08em）。
- 深色模式下不要用 `filter: invert()` 把符号洗白。
- 不新增阴影 / 描边 / 渐变 / 旋转；徽章阴影只保留 `0 6px 16px rgba(15,130,242,.25)`。
- 改品牌属于**用户确认项**：任何品牌调整先在对话里征得用户明确同意，再同步更新本文件、`brand-baseline.json` 与 `DESIGN.md`。
