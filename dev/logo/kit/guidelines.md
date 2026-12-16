# 数学乐 — Logo 使用规范（v1.0 · 2026-12-16）

> 完整套件都在 `dev/logo/kit/`。所有 SVG 里的文字都已转为路径（没有活字、没有位图、没有滤镜）。

## 1. 标识本体

- **想法**：一个无穷符号 ∞，也是一条顺滑的丝带——数学的 ∞，也是乐趣的 ∞。
- **版本**：横版（默认）· 竖版 · 符号（∞）· 标准字（数学乐）· 小尺寸专用版
- **文件**：

| 用途 | 文件 |
|---|---|
| 完整色彩母版 | `svg/horizontal.svg`（723×238）· `svg/stacked.svg`（328×339）· `svg/symbol.svg`（256×256）· `svg/wordmark.svg` |
| 单色 / 反白 | `variants/{horizontal,stacked,symbol}/*-black.svg` · `*-white.svg` · `*-mono-1f4e86.svg` |
| 头像 / 方形 | `variants/symbol/symbol-square.svg` |
| 站点图标 | `web-icons/`（`favicon.ico`、`favicon-16/32/48.png`、`favicon.svg`、`apple-touch-icon.png`、`icon-192/512.png`、`maskable-512.png`、`site.webmanifest`、`head-snippet.html`） |
| 位图（透明底） | `variants/*/*-512.png`（符号）· `*-1200.png`（横版）· `*-900.png`（竖版） |
| 展示与汇报 | `presentation.html` · `slides/slide-01…05.png` |
| 生成脚本 | `../build_kit.py`（几何与转曲，可重跑） |

小尺寸专用版 `svg/symbol-small.svg` 把丝带加粗并摆正（不倾斜），只给 favicon / app icon / web icons 用，不要拿它当主符号。

## 2. 留白

四周至少留 **1 条丝带的粗细**（≈ 符号视觉高度的 1/6）的空白；竖版与横版按整个外框算。留白随标识等比缩放，不用固定毫米数。

## 3. 最小尺寸

| 版本 | 屏幕 | 印刷 |
|---|---|---|
| 横版 | ≥ 120 px 宽 | ≥ 32 mm 宽 |
| 竖版 | ≥ 96 px 宽 | ≥ 25 mm 宽 |
| 符号 | ≥ 24 px（24 px 以下用 favicon 专用版） | ≥ 7 mm |

## 4. 色彩

| 名称 | HEX | RGB | CMYK（近似） | Pantone |
|---|---|---|---|---|
| 书卷蓝（主色） | `#1F4E86` | 31 78 134 | 77 42 0 48 | 以实物色卡比对为准 |
| 墨黑（单色） | `#000000` | 0 0 0 | 0 0 0 100 | — |
| 白（反白） | `#FFFFFF` | 255 255 255 | 0 0 0 0 | — |
| 纸白（建议底色） | `#FBF9F3` | 251 249 243 | 0 1 3 2 | — |

**可用组合**：书卷蓝（或墨黑）放在白 / 纸白上 · 白色放在书卷蓝或墨黑上 · 单色黑放在白上。
放在照片或复杂背景上时，用白版或黑版压在平静的区域，或加一块纯色底。

## 5. 字体

- 标准字「数学乐」：**思源黑体 Noto Sans SC Bold（wght 700，SIL Open Font License 1.1）**——粗黑体，与站点首页 / 标题的苹方粗黑（PingFang SC Semibold）观感一致（2026-12-16 按用户要求从霞鹜文楷改为本字体）。已从 Google Fonts 子集抽取「数学乐」三字**转曲**成路径，字形数据存在 `dev/logo/fonts/noto-sans-sc-700.json`（繁体版 `noto-sans-sc-700-hant.json`），成品文件已脱离字体；不随包分发字体文件。
- 审计说明：横版 / 竖版 / 标准字在 `svg_audit.py` 里的 `complex`（节点多）提示来自汉字轮廓本身，属预期；符号与小尺寸版仍 99/100。
- 站内正文继续用现有字体栈（系统字体 / 开源字体），不要用图片代替文字标题：站点顶栏 / 页脚的品牌标识只放 ∞ 符号 SVG，站名「数学乐」用真实文字（页面标题同一字体栈），清晰且随简繁自动切换，不用图片字（2026-12-16 用户反馈图片字小字发糊后改定）。独立 logo 文件（含 `horizontal/stacked*.svg`、`og.png`）仍用转曲标准字。
- 需要重排标准字时，改 `dev/logo/fonts/noto-sans-sc-700.json`（或换一份 OFL 授权的字形 JSON）后重跑 `build_kit.py`，不要用近似字体直接打字充数。

## 6. 不要做

不拉伸、不压扁 · 不改调色板以外的颜色 · 不旋转标识（丝带自身的 7° 倾斜是设计，不要再转） · 不加阴影、描边、渐变、发光 · 不重排或改变锁定比例 · 不把标准字换成别的字体重新打字 · 不在杂乱背景上直接放 · 不用小尺寸版放大做主标识。

## 7. 文件位置与联系

- 母版目录：`dev/logo/kit/`（每次改几何改 `build_kit.py`，再重跑导出命令，不要手改导出件）。
- 使用问题与改动记录：看 `dev/logo/kit/board.json`、`dev/session_log.md`。
