# math-classics — 中文版「数学乐」式免费数学课程站

把已经被市场验证的**数学乐（MathsIsFun）课程体系**用中文 1:1 还原：按「大类 → 章 → 主题」组织，
每页固定「**一句话定义 → 例子 → 自己试试看（交互）→ 分步讲解 → 做练习**」。

- **1:1 = 完全一样（2026-12-15 口径定稿）**：课程页按数学乐原页逐句照录（标题 / 小节 / 正文 / 例子 / 表格 / 图示 / 交互 / 链接），原页有的不缺、原页没有的不加。
- 免费、零门槛；纯静态站，零后端、零 Cookie 追踪；登录是可选入口（统一账户中心），不登录也能正常使用。
- 旧的公版古算内容（九章算术 9 题 + 孙子算经 5 题）保留为「文化拓展」次级栏目。

> **方向变更（2026-12-14，RPD v2.0）**：旧方向「公版古算 14 题」没有成熟课程体系、没经过市场验证，已改为 1:1 还原数学乐课程体系做免费中文版；需求见 [plan/RPD_需求文档.md](plan/RPD_需求文档.md)。
> 当前状态（2026-12-15，v0.27.4）：**已部署上线** `https://math.chesterlee.cn`——站名暂定「数学乐」，课程目录按数学乐重排为 **9 大类 / 38 章 / 157 主题**（带学段），首页为「大字模式首屏（复刻声明 + 继续阅读 + 统计数字）+ 课程目录」；主题页支持两种模式：普通模板（一句话定义 → 例子 → 自己试试看 → 分步讲解 → 做练习）与 **复刻页 `faithful: true`**（只渲染标题 + 原文对照 + 原页正文，不套自创块）；**已上线 34 篇 / 待上线 126 篇**（列表统一虚线胶囊「待上线」标记），共 **26 个组合面板组件 / 32 个 interaction key**；整站构建 187 页通过。首页第一栏公开复刻声明、处处原文链接、声明页 `/about/`、合规立场文档 `plan/设计思想_定位与合规立场.md`、品牌「乐」方章。**「1:1 = 完全一样」新口径已写死进 `project_rules.md`，`integers` 页按 `whole-numbers.html` 逐句复刻交验收中**（两处蓝色例子框、两张自绘 SVG 数轴、粉紫「我的标准」表、可点击留下金色标记的数轴、原页全部链接）。
> v0.29.6（2026-12-15）：**修登录后首页不显示登录状态**——① 账户中心地址改为运行时按 hostname 选择（localhost/127.0.0.1 走本机 8942/18830，其余走线上），修 `astro preview` 生产构建误连线上账户中心导致本地回跳被拒签、登录后卡在账户页；② `Base.astro` 顶栏账户入口监听 `pageshow` / `visibilitychange` / `focus` / `storage(ps_token)` 重新同步登录态（从账户中心返回、切标签页、别的标签页写 Token 后按钮能自动变头像）；③ `web/public/ps-auth.js` 同步账户中心 11-29 新版 SDK（新增掉线自愈静默登录）。
> v0.31.0（2026-12-15）：**首页改为大字模式首屏 + 继续阅读 + 统计数字**——首屏居中大字三行「数学乐。/ 中文复刻。/ 完全免费。」，下面一句复刻声明与两行补充；CTA 两个胶囊按钮 + 原文链接；新增「继续阅读」卡片（最近读过的主题 + 已读百分比 + 底部进度条，无记录回落到第一篇并显示「从这里开始」）；「查看全部阅读进度 →」可展开面板（本机已完成总进度 + 已读列表 + 清空）；首屏底部四格统计数字（9 大类 / 38 章 / 157 主题 / 34 篇已上线，按代码运行时计算）。数据层：`progress.ts` 增 `mc:reading:v1` 阅读百分比存储，主题页按滚动位置记录（只增不减，`pagehide` 兜底），首页 `pageshow`/`visibilitychange` 刷新；删除旧两栏英雄区与 `StageLoop` 引用。
> v0.63.0（2026-12-17）：**「微积分 · 极限」2 篇按原页 1:1 复刻完成，极限 2/2**——`limits-intro`（极限入门，`calculus/limits.html`，交互 `limit-runner` 极限跑步人动画 + 双表格趋近演示）、`continuity`（连续，`calculus/continuity.html`，交互 `continuity-examples` 连续函数绘图器：5 个示例函数切换 / 缩放滑块 / Reset / 拖拽平移 / 点击重居中，支持鼠标与触屏）；2 篇均 `faithful: true` 逐句照原页（标题 / 小节 / 例子框 / 表格 / 图示 / 10 题块 / 这里更多）；新增交互模块 `mif-widgets-calculus.ts`（`limit-runner` 照原页 `limit-runner.js v0.761`、`continuity-examples` 照原页 `continuity-examples.js v1.05` 移植）并接入 `initMifWidgets()`；`topics.css` 新增 `.mc-orig-lim` 极限记号样式；整站构建 186 页通过，审核闸与来源台账通过；全站累计 **131 / 157（83.4%）**，剩余 26 篇。
> v0.62.0（2026-12-17）：**「数据与概率」整章 13 篇按原页 1:1 复刻完成，数据 13/13**——统计量 5 篇（`data-types` 数据类型、`mean` 平均数、`median` 中位数、`mode` 众数、`range` 极差）、统计图 4 篇（`bar-chart` 条形图、`line-graph` 折线图、`pie-chart` 饼图、`scatter-plot` 散点图）、概率 4 篇（`probability-intro` 概率入门、`frequency` 相对频率、`permutations-combinations` 组合与排列、`independent-events` 概率：独立事件）；13 篇均 `faithful: true` 逐句照原页（标题 / 小节 / 正文 / 例子 / 表格 / 图示 / 10 题块 / 这里更多），原页交互照原脚本移植到新模块 `mif-widgets-data.ts`（`mean-practice` 平均数练习、`median-drag` 可拖动数字排中位数、`mode-input` 众数输入、`relative-frequency` 相对频率表格，接入 `initMifWidgets()`）；`topics.css` 新增 `.mc-orig-binom` 二项式大括号记号；整站构建 186 页通过，审核闸与来源台账通过；数据 13/13，全站累计 **129 / 157（82.2%）**，剩余 28 篇。
> v0.61.2（2026-12-17）：**首页右栏文字与页脚按版心右边线对齐**——用户截图指出「关于本站」右栏正文右侧留空、没贴到上方分隔线右端：`.mc-about__body { text-align: right }`，每行末端贴齐版心右缘 1240；同时全页核对发现页脚内容比正文版心宽 24px（1160 框 − 96 间距 = 1064 vs 1040）：`Base.astro` 给 `full` 页加 `mc-footer--full`，页脚内容收进 `calc(1040px + var(--mc-gutter) * 2)` 并与上方分区左右对齐（实测 200–1240 一致），页脚右栏文字同步右对齐。
> v0.61.0（2026-12-17）：**「测量」整章 12 篇按原页 1:1 复刻完成，测量 12/12**——返工 2 篇（`length` 公制长度、`conversion-method` 如何安全地在单位之间换算），新建 10 篇（`mass` 质量、`time` 时间、`temperature` 温度、`area-units` 面积单位、`volume-units` 体积与容积单位、`metric-units` 公制度量系统、`us-units` 和玛姬一起测量、`speed` 速率与速度、`unit-price` 单价、`accuracy-error` 准确度与精确度）；12 篇均 `faithful: true` 逐句照原页（文字 / 例子 / 表格 / 图示 / 链接）；新增交互模块 `mif-widgets-measurement.ts`（`clock-digital` 七段数码钟、`time-am-pm` 昼夜 24 小时滑块、`thermometer-convert` 双温标温度计、`clock-drag` 可拖三针表盘，共 4 kind；`clock-write` 复用既有实现）并接入 `initMifWidgets()`；`topics.css` 新增 `.mc-orig-h4`；整站构建 186 页通过，审核闸与来源台账通过；测量 12/12，全站累计 **116 / 157（73.9%）**。
> v0.60.0（2026-12-17）：**「几何」整章 40 篇全部按原页 1:1 复刻完成，几何 40/40**——补齐余下 19 篇：立体图形 7 篇（`cuboid`、`prism`、`volume`、`cylinder`、`cone`、`sphere`、`surface-area` 词典定义页）、坐标与变换 7 篇（`coordinate-plane`、`distance-formula`、`midpoint`、`translation`、`rotation`、`reflection`、`dilation`）、圆进阶 2 篇（`circle-theorems`、`arc-sector`）、圆锥曲线 3 篇（`ellipse`、`parabola`、`hyperbola`）；19 篇均 `faithful: true` 逐句照原页（文字 / 例子 / 表格 / 图示 / 链接）；新增原页交互模块 `mif-widgets-geometry-solids.ts`（11 个：棱柱生长、斜棱柱/斜圆柱/斜圆锥/斜球、体积演示、可旋转圆柱/圆锥/球含 5 种配色与镂空、三角形扫出圆锥、吹气球 6 帧）、`mif-widgets-geometry-coords.ts`（8 个：两点距离、中点、平移、旋转示例/拖动/旋转、反射、缩放）、`mif-widgets-geometry-conics.ts`（15 个圆/椭圆/抛物线/双曲线交互），并接入 `initMifWidgets()`；`sources.ts` 补 `surface-area` 映射；整站构建 186 页通过，审核闸通过；几何 40/40，全站累计 **104 / 157（66.2%）**。
> v0.59.9（2026-12-17）：**logo 与品牌文字换成 Polypad 风格 demo 样式**——① 符号换成几何 ∞（同 `dev/polypad-style-demo.html`），`BrandLogo.astro` 改内联 SVG + `currentColor`：主蓝 `#0f82f2`、深色模式下文字浅色而 ∞ 保持蓝；② 品牌文字照 demo 比例：符号框 1.4em、间距 9px、「数学乐」20px/700/字距 .01em、「MATH FOR FUN」12px/400/字距 .08em（顶栏与页脚同步）；③ 首页徽章改为 64px 圆角 14px 蓝色软阴影方块 + 34px 白色 ∞；④ favicon 全套（ico / svg / 16·32·48 / apple-touch-icon / icon-192·512 / maskable-512）按「蓝圆角底 + 白 ∞」重画，`dev/logo/kit/web-icons/` 同步，manifest 与 `theme-color` 改 `#0f82f2` / `#ffffff`；另把首页 `#tiles` 合并进「九大类」后的首页布局一并上线。
> v0.59.10（2026-12-17）：**首屏文字按「看得见的字」视觉居中**——用户截图指出 logo 行与「非官方 · 中文数学学习档案」相对主标题偏右：DOM 实测三行盒子中心都是 720，根因是标题 / 声明 / 说明行尾的全角「。」右侧有大半格空白，墨迹中心被拉左 6–14px；给句末「。」（`.mc-hero__title i` 与 `.mc-hero__dot`）加负 `margin-right`（-0.58em / -0.6em / -0.62em），三行标题与两行说明的可见墨迹中心回到 720。
> v0.59.11（2026-12-17）：**窄屏顶栏栏目不再靠左，改两行居中**——桌面端导航原本已居中，靠左只出现在 ≤760px 窗口（当时为横向滚动设了 `justify-content: flex-start; overflow-x: auto`，760 时中心 366 而非 380，390 时只露出「首页 代数」）；`global.css` ≤760px 改为两行网格（第一行品牌 + 右侧按钮，第二行导航整行居中，放不下就居中换行），取消横向滚动；`Base.astro` 把 `topbar.offsetHeight` 实时写入 `--nav-h`，各页顶部留白改用 `calc(var(--nav-h) + …)`（去掉 `index.astro` 60px、`topics.css` 84px、`lab.css` 92px、`global.css` 96px 等窄屏硬编码），390px 实测顶栏 141px、首屏徽章不再被盖住，导航中心 = 视口一半。
> v0.59.8（2026-12-17）：**首页合并重复入口区（方案 A）**——原「原站的 14 个入口，一个不少」与下方「九大类」课程目录有 9 个入口重复（数据 / 几何 / 数 / 钱 / 代数 / 微积分 / 物理 / 测量 / 活动）：删掉整个 `#tiles` 区块及 `.mc-tiles` / `.mc-tile*` 样式；原站独有的 5 个外链入口（索引 / 谜题 / 游戏 / 字典 / 练习纸）收进底部「原站更多栏目」顶部一行紧凑小字链接 `.mc-more-links`，全部入口仍可达。
> v0.59.7（2026-12-17）：**顶栏栏目全站一致**——原来「首页 / 代数 / 数据 / 几何 / 物理 / 字典 / 游戏 / 谜题」只在首页出现、子页面只剩「课程 / 关于」；现在 `Base.astro` 的 `subjectItems` 在所有页面都渲染同一组 10 项栏目，「首页」在子页面链回 `/`，所在大类（`/topics/algebra/` 等）自动高亮；「课程」在该大类页面高亮时不重复高亮。
> v0.59.6（2026-12-17）：**首页去掉「原站更多栏目 / MORE FROM MATH IS FUN」小标题行**——按用户截图要求删掉该标题及其箭头/英文副标，`index.astro` 删 `.mc-more-head` 块与相关样式，六列小栏目的内容与链接保持不变；`section` 改用 `aria-label="原站更多栏目"` 保留无障碍名称。
> v0.59.5（2026-12-17）：**课程目录去掉搜索框与「待上线」图例说明，首页顶栏搜索框一并移除**——用户反馈课程目录的搜索框「就这九个主题没意义」、图例说明「去掉」：① `TopicsHub.astro` 删除 `.mc-topics__search` 搜索块与 `.mc-topics__legend` 图例文字（章节进度数字 `已上线/总数`、小节进度与「待上线」胶囊保留），连带删 `searchIndex`、`<script id="topic-index">`、搜索下拉 JS、无用 `topicSource` 引用与 scoped 样式；② `topics.css` 删 `.mc-topics__search*` / `.mc-topics__results*` / `.mc-topics__empty`；③ 首页顶栏 `.mc-topbar-search` 表单（原把关键词转交课程目录搜索框）与 `index.astro` 提交脚本、`global.css` 顶栏搜索样式及 ≤1300px 隐藏规则一并移除，`progress.astro` 自有的 `topic-index` 进度页索引不动。
> v0.59.4（2026-12-17）：**顶部导航栏改为在顶栏正中居中**——用户反馈导航「默认在左边」：顶栏改三栏网格（品牌贴左 / 导航栏 `justify-self: center` 居中于整条顶栏正中 / 搜索与按钮贴右），`<nav>` 从 `.mc-topbar__end` 移到顶栏中列；右侧间距收紧（`clamp(12px,1.4vw,20px)`）、搜索框输入宽 `clamp(90px,9vw,140px)`，搜索框收起断点 1100 → 1300；≤960 隐藏英文副标、≤760 中栏改自适应给导航横向滚动。
> v0.59.3（2026-12-17）：**移除旧公版古算时期的「实验台」**——删除 `web/src/pages/lab/`（`/lab/` 与 `/lab/proposition/` 两页），首页关于栏与课程目录底部去掉 `/lab/` 入口；`components/lab/` 里 6 个交互原语仍被主题页复用，保留不动。
> v0.59.2（2026-12-17）：**首页首屏整块上下左右居中**——`.mc-hero` 由 `justify-content: space-between`（内容贴顶、统计贴底）改为 `justify-content: center`，`padding: 40px var(--mc-gutter) 36px`，首屏内容（品牌 → 标题 → 按钮 → 继续阅读 → 统计数字）作为一整块在首屏垂直居中；水平居中沿用 `.mc-hero__inner { max-width: 1040px; margin-inline: auto; text-align: center }`。
> v0.59.1（2026-12-17）：**首页 14 个入口小框统一尺寸**——`.mc-tiles` 加 `grid-auto-rows: 1fr`、每格 `li` 撑满、`.mc-tile` `min-height: 78px` + `padding: 14px 12px` + 图标 40px，14 个框实测同为 196.8×78px；`.mc-tile__meta` 字号 13px、`letter-spacing: 0.02em`、`gap: 0 4px`，让最长的「Worksheets 原文↗」也能一行放下（不再换行导致第三行偏高）。构建 188 页通过；版本 `0.59.0 → 0.59.1`（未部署）。
> v0.59.0（2026-12-17）：**「数制与数系」余下 3 篇按原页 1:1 复刻，数大类 38 / 38 全部完成**——`roman-numerals`（罗马数字，`roman-numerals.html`，交互 `roman-converter` 罗马数字 ⇄ 阿拉伯数字）、`binary-numbers`（二进制，`binary-number-system.html`，交互 `number-odometer` 2–16 进制位值里程表 + 16 行二进制图案表）、`number-bases`（进制转换，`numbers/bases.html`，交互 `number-odometer` + `clock-write` 六十进制钟表手写动画）；3 篇均 `faithful: true` 逐句照原页（3 张本地图 + 复用 yin-yang / 箭头等 4 张，Mathopolis 10 题块、这里是更多）；与 v0.58.0 的 `fibonacci` / `golden-ratio` / `complex-numbers` 合成「数制与数系」6 篇齐；整站构建 188 页通过，审核闸 92 个内容文件 · 574 条断言全部通过，来源台账 14 条通过。
> v0.58.0（2026-12-17）：**「数制与数系」批次 3 篇按原页 1:1 复刻**——`fibonacci`（斐波那契数列，`numbers/fibonacci-sequence.html`，交互 `fibonacci-blocks`：输入两个起始数，按原页列出 a / b / b÷a 比值表 11 行，照 `fibo.js v0.5` 移植）、`golden-ratio`（黄金比例，`numbers/golden-ratio.html`，交互 `golden-ratio`：总长输入 + 滑块 + 两个分数控制盒 + 「=」φ 一键对齐 + 横向/纵向切换 + 黄金矩形与箭头尺双 canvas，照 `golden-ratio.js v0.91` 移植）、`complex-numbers`（复数，`numbers/complex-numbers.html`，原页无交互：定义框 / 实数与虚数例子盒 / 虚数单位 i 与 headsup 警告 / 复平面图示 / 性质 Re·Im·共轭·模·辐角 / 加法 / 乘法 FOIL 与速算规则 / 推导 / 共轭除法与乘以共轭 / 记号 / 曼德博集合 / 10 题 / 这里更多 4 条）；3 篇均 `faithful: true` 逐句照原页（正文无自写 h1，标题由模板渲染，内链改数学乐原文绝对地址）；新增专门交互模块 `mif-widgets-numeration.ts`（`roman-converter` / `number-odometer` / `clock-write` / `fibonacci-blocks` / `golden-ratio`，照原页脚本移植）并接入 `initMifWidgets()`；整站构建 188 页通过，审核闸 92 个内容文件 · 574 条断言全部通过，来源台账 14 条通过。
> v0.57.0（2026-12-17）：**全站字号统一放大一档**——① `tokens.css` 字号 token 上调：`--text` 44→46rem、`--hero-size` clamp(38,3.8vw,50)、`--h2-size` clamp(28,2.6vw,36)、`--lead-size` 22、`--facts-size` 32、`--card-title-size` clamp(21,1.8vw,24)、`--no-size` 14、`--footer-big-size` clamp(32,3.6vw,46)；② 全站 15 个 CSS / Astro 文件批量放大小字：9–12px → 12–14px、13–14.5px → 15–16px、17–18px → 19–20px、正文 `body` 19px / 行高 1.7（移动端 18.5px），H2 / 卡片标题 / 按钮 / 表格 / 导航 / 页脚同步上调；③ 首页 14 个分类入口的「英文名 + 原文↗」改为可换行 flex 元信息（`原文↗` 不再在词中断行、不能整行放下时整块掉到第二行并标蓝）；复刻页内嵌原站交互控件内部（10–11px 版权与微按钮）保持原样。构建 188 页通过，本机真 Chrome 1440×900 逐页截图核对首页（首屏 / 14 入口 / 课程目录 / 原站更多栏目 / 页脚）、课程目录页、主题页、分类页、关于、学习进度、实验台。
> v0.56.2（2026-12-17）：**首页首屏大标题恢复三行**——把 `.mc-hero__title span` 从 `display: inline`（加空格的伪元素）改回 `display: block` 并删掉 `span + span::before` 空格，让「数学乐。/ 中文版。/ 完全免费。」重新分成三行；构建 188 页通过并已 rsync 上线。
> v0.56.1（2026-12-17）：**首页首屏背景改全屏铺满**——`.mc-hero` 用 `margin-inline: calc(var(--mc-gutter) * -1)` 抵消 `.mc-main` 左右留白（消除线上左右各约 48px 白缝），并加 `min-height: calc(100vh - 64px)`（含 `100dvh` 回退）+ `justify-content: space-between`，背景撑满整屏宽与整屏高、统计行贴底；构建 188 页通过，本机 1440×900 截图确认无留缝。
> v0.56.0（2026-12-17）：**首页首屏新增「方案 E」彩色数学背景**（用户从 A 深色分形 / B 明亮几何 / C 克制晕染 / D 纯白 中选定结合版）——`index.astro` 的 `.mc-hero` 内加入三层装饰：① 柔彩晕染（蓝 / 紫 / 橙 / 绿四团径向渐变）；② 内联 SVG 拼贴（左右两侧几何色块、∞ √ ÷ π × % 符号、柱状图 / 折线图 / 圆环图 / 散点 / 数轴，纯装饰 `aria-hidden`）；③ 白色径向遮罩 + 底部向 `--mc-bg` 淡出。只铺首屏，课程目录 / 内容页 / 所有正文保持纯白；≤1200px 与深色模式隐藏 SVG 拼贴（深色只留晕染 + 深色遮罩）；零图片、零 Canvas、零 JS。构建 188 页通过，本机真 Chrome 1440×900 浅色 / 深色截图核对通过；已 rsync 上线（`math.chesterlee.cn` 200，`health.sh` 全绿）。
> v0.55.0（2026-12-17）：**「代数」整章 26 篇全部按原页 1:1 复刻完成**（本批 20 篇 + v0.52.0 已上线 6 篇）——① 代数入门 4 篇：`algebraic-expressions`（用字母表示数）、`substitution`（代入求值）、`like-terms`（合并同类项）、`order-of-operations`（运算次序）；② 方程 5 篇：`balance-equations`（天平与等式，交互 `balance-scale`）、`linear-equations`（一元一次方程）、`equation-word-problems`（方程应用题）、`systems-of-equations`（二元一次方程组，交互 `equation-graph`）、`quadratic-equations`（一元二次方程）；③ 不等式 2 篇：`inequalities`（一元一次不等式，交互 `ineq-ratio-line`）、`inequality-systems`（不等式组）；④ 整式与因式分解 4 篇：`expanding`（整式乘法与展开，8 个逐步展开动画）、`special-products`（乘法公式，`binom-prod-a/b/c`）、`factoring`（因式分解）、`polynomials`（多项式）；⑤ 指数与根式 4 篇：`exponent-laws`（指数定律，复用 `exponent-calc`）、`negative-exponents`（负指数）、`fractional-exponents`（分数指数，交互 `exponent-graph`）、`radicals`（根式与化简）；⑥ 进阶代数 3 篇：`logarithms`（对数）、`sequences-series`（数列与级数）、`vectors`（向量，交互 `vector-widget` / `vector-xy`）。26 篇均 `faithful: true` 逐句照原页（标题 / 小节顺序 / 例子 / 表格 / 图 / 链接 / 10 题块 / 这里是更多）；新增专属交互模块 `mif-widgets-algebra-basics.ts`、`mif-widgets-equations.ts`、`mif-widgets-functions.ts`（`line-grapher`、`line-slope`）、`mif-widgets-inequalities.ts`、`mif-widgets-polynomials.ts`（8 个展开 / 乘法公式动画）、`mif-widgets-exponents-roots.ts`（`exponent-graph`）、`mif-widgets-advanced-algebra.ts`（`vector-widget`、`vector-xy`）；整站构建 188 页通过，审核闸 86 个内容文件 · 525 条断言全部通过，来源台账 14 条通过。
> v0.54.0（2026-12-17）：**全站居中与布局统一（修首屏与多页排版错乱）**——① 全站统一 **1040px 版心居中**：首页首屏 / 按钮与分享行 / 继续阅读卡 / 四格统计 / 各区块头与内容全部居中单栏，`/fun/` 目录页头居中，分类页头部改「封面图置顶 96px → 眉题 → h1 → 说明 → 原文链接」全居中，主题页容器 980→1040px，命题页 1040px 内两列（正文 + 右侧目录），关于正文 46rem 居中，实验台 1040 居中，进度页 1040 居中；② 清掉上一版残留的旧卡通风：`lab.css` / `progress.astro` / `about.astro` 与 6 个交互组件（`DashuLadder` / `DuliangConvert` / `JituCage` / `ChousuanRods` / `LinearFunctionPanel` / `StatsChartPanel`）的 `2px` 描边统一改 `1px solid var(--line)`，hover 位移 + 硬阴影改 `translateY(-2px)` + 蓝色软阴影，`--mc-serif` 标题改系统黑体；统计 / 编号 / 标签的 `--sun` 黄底改浅灰 `--panel-2`；③ 继续阅读进度条底色 `#eef0f4 → var(--mc-line)` 适配深色。构建 188 页通过，首页（浅/深/手机）、`/fun/`、分类页、主题页、命题页、关于、实验台、进度页真 Chrome 逐页截图核对通过。
> v0.53.0（2026-12-17）：**全站视觉改版为 Polypad 风格并上线**——① `tokens.css` 重写：纯白底 `#fff`、墨色 `#3a3645`、主蓝 `#0f82f2`、浅灰底 `#f7f7f8`、分隔线 `#e6e4ec`、1px 细边卡片 10px 圆角、无硬阴影/无旋转；字体统一 Avenir Next / PingFang SC 系统黑体；深色模式（`html[data-style="a"]`）改深靛底 `#171b26`；② 正文 18px / 行高 1.65，首屏标题 `clamp(38px, 3.8vw, 48px)` / 字重 500 左对齐、蓝底 ∞ 徽章、胶囊按钮与 ghost 次按钮，首页统计通栏左对齐、区块留白放大；③ 顶栏 64px 白底细线，导航 14.5px 不折行，搜索框 / 风格按钮改细边方角；④ 主题页与课程目录（`/fun/`、章节页）收敛字号（h1 40–44px / 500、正文 18px / 1.78）、标题居中、`.mc-topic__block` 改 1px 细边卡片、进度条浅灰底、示例/题目框保留原页 1:1 复刻样式；⑤ 命题页 / 关于 / 实验台页头统一 `clamp(32px, 3.4vw, 46px)` / 500；页脚浅灰底 `#f7f7f8`（深色 `#121621`）。构建 188 页通过，首页（浅/深/手机）、`/fun/`、主题页、命题页、关于、实验台、学习进度逐张真 Chrome 截图核对通过。
> v0.52.0（2026-12-17）：**「函数与方程」批次 6 篇按原页 1:1 复刻**——`functions`（函数是什么，`sets/function.html`）、`linear-functions`（一次函数，`equation_of_line.html`）、`slope`（斜率，`geometry/slope.html`）、`quadratic-functions`（二次函数，`algebra/quadratic-equation-graphing.html`）、`systems-of-equations`（二元一次方程组，`algebra/systems-linear-equations.html`）、`quadratic-equations`（一元二次方程，`algebra/quadratic-equation.html`），6 篇均 `faithful: true` 逐句照原页；`mif-widgets-functions.ts` 新增交互 `line-grapher`（照原页 `function-graph.js` 移植）与 `line-slope`（照原页 `geom-line-equn.js` 移植）；审核闸 76 个内容文件 · 413 条断言全部通过。
> v0.51.0（2026-12-17）：**学习进度跨设备同步**——① 新增独立同步服务 `server/progress-api.py`（Python 标准库 `http.server + sqlite3`，VPS 上 `/srv/chesterlee/math-server/progress-api.py`，systemd `math-progress.service`，数据库 `/srv/chesterlee/math-data/math.db`，`127.0.0.1:8791`；Caddy `math.chesterlee.cn` 加 `handle /api/*` 反代）：`GET /api/health`、`GET /api/reading`、`POST /api/reading/sync`（合并：进度取最大、manualAt 决定学完/取消、会话按 id 去重且时长按墙钟封顶、每用户最多 500 篇 / 每篇 200 条会话、限流 180 次/10 分钟）、`DELETE /api/reading`；鉴权用统一账户中心 `ps_token` 换 uid（60 秒缓存），不存账户资料；② 新增 `web/src/scripts/progress-sync.ts`：默认本机优先，未登录 / 关闭自动同步不发请求；登录后登录态变化 / 页面可见时拉取合并，写进度后 12 秒防抖推送、页面隐藏 / 关闭用 `keepalive` 兜底；`progress.ts` 增待同步标记 `mc:sync:dirty` 与 `mc:reading-changed` 事件；③ `/progress/` 加同步区（未登录「登录并同步」、已登录显示账户与状态 +「立即同步」+「自动同步到账户」开关），清除记录时同时清云端；首页 / 关于 / 练习完成提示等文案同步改为「默认存本机，登录后可跨设备同步」。
> v0.50.0（2026-12-16）：**「乘方与开方」批次 4 篇按原页 1:1 复刻**——新建 `exponents`（指数与乘方，`exponent.html`）、`square-root`（平方根，`square-root.html`）、`cube-root`（立方根，`numbers/cube-root.html`）、`scientific-notation`（科学记数法，`numbers/scientific-notation.html`），4 篇均 `faithful: true` 逐句照原页（指数：8² 读法 / 5³ 与 2⁴ 例子 / 乘方计算器 / 另一种写法 ^ / 负指数 / 把正的倒过来 / 指数 1 或 0 / 5 的幂表 / 分组规则 / 10 题 / 这里更多 5 条；平方根：怎样平方 / 0²–5² / 负数 / 平方根定义与树根 / 滑块 / 负数与两个根 / 根号符号与主平方根 / 完全平方数 0–15 表 / 计算与手算算法 / 平方根日 / 10 题 / 这里更多 6 条；立方根：怎样立方 / 0³–5³ / 立方根定义与树根 / 立方根符号 / 负数立方 / 完全立方数 0–15 表 / 30 的立方根 / 10 题 / 这里更多 4 条；科学记数法：a × 10ⁿ 与 700 / 49 亿 / 地月例子 / 自己试试看 / E 记数法 / 左右移法 / 为什么用它 / 芯片与太阳 / 棋盘 / 工程记数法 / 12 题 / 这里更多 5 条）；`mif-widgets.ts` 新增 4 个交互（`exponent-calc` 乘方计算器、`sqrt-slider` 平方与平方根双滑块、`sci-notation` 数字→科学记数法、`sci-notation-num` 科学记数法→数字，均照原页 `exponent-calc.js v0.83` / `square-root.js v0.92` / `sci-notation.js v0.87` / `sci-notation-num.js v0.88` 移植）；取回 32 张原站素材；整站构建 188 页通过，审核闸 65 个内容文件 · 317 条断言全部通过。
> v0.49.1（2026-12-16）：**目录层「我的学习进度」**——新增 `scripts/section-progress.ts`（只读本机 `mc:reading:v2`，不新开存储）：① 9 个大类页顶部加「我的学习进度」汇总条（已学完 a/b · 在读 · 累计时长 + 总进度条 + 各章进度网格，含 `numbers` 复刻页，未开始自动隐藏；`topics/[section].astro`）；② 章节列表页每章标题下显示「我的进度：已学完 a/b · 在读 c · 累计约 N 分钟」+ 小进度条，每篇右侧加状态胶囊「已学完 / 已读 N%」（`data-mine-chapter` + `data-topic-slug`）；③ 课程目录（首页 + `/fun/`，`TopicsHub.astro`）大类卡片加「我的进度：已学完 a/b」一行、章节标签加进度徽标「已学完 / 我 a/b」。样式追加到 `topics.css`（`.mc-section-mine / .mc-chapter__mine / .mc-mine-pill / .mc-section-card__mine*`）。构建 188 页通过。
> v0.49.0（2026-12-16）：**「比与比例」批次 4 篇按原页 1:1 复刻**——新建 `ratio`（比，`numbers/ratio.html`）、`proportion`（比例，`algebra/proportions.html`）、`scale`（比例尺，`definitions/scale-drawing.html` 词典定义页）、`direct-inverse`（正比与反比，`algebra/directly-inversely-proportional.html`），4 篇均 `faithful: true` 逐句照原页（比的定义与两种写法 / 放大图 / 部分比部分与部分比整体 / 缩放 / 脚太大 / 比与比率 / 10 题；比例的定义 / 绳子 / 纸张尺寸 / 狗头 / 百分比三求 / 树高相似三角形 / 混凝土 1:2:6 / 10 题；比例尺定义 + 蝴蝶缩放；正比 ∝ / 比例常数 / 反比与反比例 / 反平方 / 11 题）；`mif-widgets.ts` 新增 4 个交互（`ratio-slider` 比的滑块、`ratio-line` 等比例数轴、`ratio-quiz` 水果配对比、`scale-drawing` 拖动蝴蝶看比例尺，均照原页 `ratio-slider.js` / `number-zoom.js` / `ratio.js` / `scale.js` 移植）；`topics.css` 新增 `.mc-orig-defpage__*`（词典定义页版式：defTop / defMid / defBot / defSeeWord）；取回 10 张原站素材（`numbers/ratio-3-1*.svg`、`ratio-times-2.svg`、`pancakes.jpg`、`indian-flag.jpg`、`scale-horse.svg`、`allie-foot.jpg`、`geometry/paper-size-resize.svg`、`butterfly.gif`、`physics/inverse-square-law.svg`）；整站构建 188 页通过，审核闸 61 个内容文件 · 279 条断言全部通过。
> v0.48.5（2026-12-16）：**删除首页「读法」整块与顶栏「读法」入口**——首页 `#reading`（一页五步 + `StageLoop` 动画）、相关 CSS、`StageLoop.astro` 组件一并清理；`Base.astro` 顶栏去掉「读法」（首页科目 + 课程 / 关于）。顺手修 `ratio.md` frontmatter 未加引号导致 YAML 解析失败（含 ` : ` 的值加双引号），构建 188 页通过。
> v0.48.4（2026-12-16）：**原站底部六小栏改成紧凑小字页脚**——用户指出原站这些只是页脚小链接，不应做成大卡片：删除大标题「首页底部的六个小栏目」与卡片边框/阴影/大间距，改为小字标题「原站更多栏目」+ 6 列紧凑文本列（标题 13.5px、说明 12px、链接 12px），段落留白收紧、工具/链接/说明/版权行字号同步缩小；≤900px 三列、≤560px 两列。
> v0.48.3（2026-12-16）：**首页去掉「阅读进度」面板（本机已完成进度条 + 已读列表 + 收起/展开按钮）**——按用户要求移除首页 hero 下的旧进度面板及其脚本/样式；「继续阅读」胶囊保留，完整学习进度统一看 `/progress/`。构建 188 页通过。
> v0.48.0（2026-12-16）：**新增 Dan Koe 式学习进度体系 + `/progress/` 学习进度页 + 顶栏账户菜单**——① `scripts/progress.ts` 升级到 `mc:reading:v2`（每篇记已读进度 / 累计时长 / 每次学习时间点 / 学完状态，旧 `mc:reading:v1` 自动迁移，旧读函数保持兼容）；② 新增 `scripts/reading-tracker.ts` 接替主题页旧内联脚本：滚动进度只增不减、页面可见且有操作才计时（15 秒一跳 / 120 秒无操作暂停 / 单次最长 60 分钟 / 少于 30 秒不记时间点）、进度 ≥95% 且停留 ≥ 估算时长 30% 自动判学完；主题页标题下加「已读 N% · 累计约 X 分钟 / 标记学完 / 学习进度 →」进度条；③ 新建 `/progress/` 页：4 格统计（累计学习 / 已学完 / 在学 / 学过篇数）、全部 / 在学 / 已学完筛选（带计数）、卡片列表（进度条、已读 %、时长、最近日期、原文链接、可折叠学习时间点按天列出）、导出 JSON、清除全部学习记录（确认弹层）；明确数据只存本机，账户中心不存业务数据、暂不跨设备同步；④ 顶栏头像点开下拉菜单「我的学习进度 / 账户中心 ↗ / 退出登录」；首页进度面板加「查看完整学习进度 →」入口；整站构建 188 页通过。
> v0.48.2（2026-12-16）：**首屏按钮与分享行合并到同一行**——`.mc-share` 移进 `.mc-hero__actions`（跟在两个 CTA 右边，gap 28px，整组居中），窄屏仍可换行。
> v0.48.1（2026-12-16）：**首屏大字视觉居中**——`.mc-hero__title i`（彩色句号）改为 `display:inline-block; width:0; overflow:visible` 悬挂在字尾右侧，不再把三行大字挤偏，让「数学乐 / 中文版 / 完全免费」按汉字本身与上面的「非官方 · 中文数学学习档案」等文案同轴居中。
> v0.47.1（2026-12-16）：**首页首屏去掉「原文来自 mathsisfun.com ↗」、分享行右移**——删除 `index.astro` 的 `.mc-hero__origin` 链接与样式（声明里的 MathsIsFun 链接仍在）；`.mc-share` 由居中改为 `justify-content: flex-end` 靠右。
> v0.47.0（2026-12-16）：**「百分比」批次余下 1 篇 `percent-change` 按原页 1:1 复刻**——`/topics/numbers/percent-change/` 由旧五段模板重写为 `faithful: true`，逐句照 `numbers/percentage-change.html`（用新值减旧值再除以旧值、两个对比图标、方法 1 / 方法 2、三个计算例子、为什么要和旧值比、公式与两个顾客例子、先涨再跌回不到原值、正确反推公式表、涨跌互换计算器、到你了 10 题、这里是更多 5 条），标题按原页 `Percentage Change` 改为「百分比变化」；`mif-widgets.ts` 新增 `pct-chg`（涨↔跌百分比互换计算器，照原页 `percent-chg.js` v0.83 的 5 位有效数字与 `...` 规则）；`topics.css` 新增 `.mc-orig-beach`（沙色表头公式表）与 `.mc-orig-indent50px`；取回 3 张原站素材；整站构建 187 页通过。

> v0.46.0（2026-12-16）：**「百分比」批次样张 `percent` 按原页 1:1 复刻**——`/topics/numbers/percent/` 由旧五段模板重写为 `faithful: true`，逐句照 `percentage.html`（百分比的定义、方格例子、自己试试看、100% / 50% / 5% 三例、用百分比、小数分数写法、四个计算例子、计算小技巧、这个词、Percent 与 Percentage、到你了 10 题、这里是更多 7 条）；`mif-widgets.ts` 新增 `ani-pct`（10×10 百分比方格：鼠标 / 触屏拖动涂黄，照原页 `ani-pct.js`）与 `percent-slider`（「当 100% = [80] 则」输入框 + 0–200 百分比滑块 + 蓝条与结果，照原页 `percentage.js`）；取回 7 张原站素材；整站构建 187 页通过。

> v0.45.0（2026-12-16）：**「小数」批次余下 2 篇按原页 1:1 复刻**——新建 `rounding`（`rounding-numbers.html`：五段四舍五入、两段「笔和纸」动画、有效数字计算器、到你了 10 题、这里是更多 9 条）与 `repeating-decimals`（`numbers/decimal-expansion.html`：小数展开、1/8、1/3、1/7 循环节上横线、无理数 π、这里是更多 3 条）；`mif-widgets.ts` 扩展 `pen-paper`（新增 `tens` / `hundredths` 两段脚本，`bubble` / `clear` / `wait` 指令与 `lvl` 分层）并新增 `sig-calc`（有效数字计算器）；取回 5 张原站素材；整站构建 187 页通过。

> v0.44.0（2026-12-16）：**「小数」批次样张 `decimals` 按原页 1:1 复刻**——`/topics/numbers/decimals/` 由旧五段模板重写为 `faithful: true`，逐句照 `decimals.html`（位值、钱、越来越小、大的和小的、放大看小数、小数的定义、看待小数的三种方式、到你了 10 题、这里是更多 10 条）；`mif-widgets.ts` 新增 `decimal-chg`（小数 ×10 / ÷10 读法变化器，照原页 `decimal-chg.js`）与 `number-zoom`（Canvas 可缩放数轴：点/拖/滚轮/键盘/选项开关，照原页 `number-zoom.js`）；取回 12 张原站素材；整站构建 187 页通过。
> v0.43.1（2026-12-16）：**品牌文字再收一档**——顶栏站名 16 → 14px（≤640px 13px）；页脚竖版字 `clamp(18px,1.9vw,22px)`（≤640px 16px）。
> v0.43.0（2026-12-16）：**「分数」批次余下 6 篇按原页 1:1 复刻**——`equivalent-fractions`（等值分数，`equivalent_fractions.html`）、`simplifying-fractions`（约分与最简分数，`simplifying-fractions.html`）、`adding-fractions`（分数加减，`fractions_addition.html`）、`multiplying-fractions`（分数乘除，`fractions_multiplication.html`）、`mixed-numbers`（带分数，`mixed-fractions.html`）、`fraction-decimal`（分数与小数互化，`converting-fractions-decimals.html`）全部改为 `faithful: true` 并逐句照原页重写（披萨表 / 箭头通分表 / 口诀 / 笔和纸动画 / 化简器 / 长除法 / 循环小数上横线 / 提示框 / 到你了 10 题 / 这里是更多）；`mif-widgets.ts` 新增 `fraction-simplify`（照原页 `fraction-simplify.js` 的化简器）与 `pen-paper`（照原页 `player.js` 解析 `fractions-add-a.txt` / `fractions-mult-a.txt` 的笔和纸手写动画播放器）；`topics.css` 按原站样式新增 17 个 `.mc-orig-*` 类；取回披萨 / 箭头 / 小狗 / 计算器等原站素材；整站构建 187 页通过。
> v0.42.3（2026-12-16）：**品牌文字再收小**——顶栏站名 18 → 16px（≤640px 14px）；页脚竖版字 `clamp(20px,2.2vw,26px)`（≤640px 18px）；比例仍照 logo 母版。
> v0.42.2（2026-12-16）：**品牌文字按 logo 实际比例收小**——顶栏站名 23 → 18px（≤640px 16px）、∞ 符号框 1.67em（可见 ∞ ≈ 字高）、间距 .36em；页脚竖版字 `clamp(24px,2.8vw,32px)`（≤640px 22px）、符号框 2em；照横版母版 729×238 / 竖版 328×337 的实际比例重设。
> v0.42.1（2026-12-16）：**logo 标准字换为思源黑体 Noto Sans SC Bold + 站内标识改用真实文字**——用户反馈首页「数学乐」的黑体更合适、图片字小字发糊，于是 ① 独立 logo 标准字从霞鹜文楷换为思源黑体 Noto Sans SC Bold（OFL 1.1，转曲，`fonts/noto-sans-sc-700{,-hant}.json`），重跑 `build_kit.py` 更新母版、`web/public/assets/logo/*.svg` 与 `og.png`；② 站点 `BrandLogo.astro` 的横版 / 竖版改为「∞ 符号 SVG + 真实文字站名」（页面标题同一字体栈、23px / 页脚 clamp(26px,3.2vw,38px)，书卷蓝，清晰不糊，简繁由 OpenCC 自动转字）；`guidelines.md` §5、DESIGN 同步；构建 187 页通过。
> v0.42.0（2026-12-16）：**「分数」批次样张 `fractions` 按原页 1:1 复刻**——`/topics/numbers/fractions/` 由旧五段模板重写为 `faithful: true`，逐句照 `fractions.html`：标题斜体副标题 + 三个披萨盒（1/2·1/4·3/8）+ 上下数字解释 + 自己试一试交互（`fraction-picker`）+ 等值分数表与披萨图 + 分子/分母 + 披萨分数例子框 + 分数相加两组表 + 点线提醒框（不要把分母加在一起）+ 异分母相加两组表 + 两种通分方法链接 + 分数还能做些什么 + 到你了 10 题 + 这里是更多 8 条；`mif-widgets.ts` 新增 `fraction-picker`（披萨 / 圆 / 正方形三种形状、点击切片翻转、份数 1–100、输入与 ▲▼、中文读法、最简形式、分数画布，照原页 `ani-frac-pick.js` 行为）；`topics.css` 按原站 `.headsup` 还原点线提醒框 + `thought-bang.svg`、新增 `.mc-orig-gap`；取回 12 张披萨 SVG；整站构建 187 页通过。
> v0.41.0（2026-12-16）：**「数的认识」章余下 3 篇按原页 1:1 复刻**——① 新建 `/topics/numbers/odd-even/`（`numbers/even-odd.html` 逐句复刻：配对图 + 偶数 / 奇数 + 「零是偶数吗？」提示框 + 加减表 / 乘法表橙色蓝色着色 + 为什么奇+奇=偶 + 奇趣事实 + 到你了 11 题）；② 返工 `/topics/numbers/factors-multiples/`（`numbers/factors-multiples.html`：因数 / 倍数两列表 + 6、12、3、5 例子框 + π 例子 + 有多少？ + 这里是更多 4 条）；③ 新建 `/topics/numbers/rational-numbers/`（`rational-numbers.html`：定义 + 1.5=3/2 例子框 + 自造有理数滑块 + 7 行示例表 + √2 与 π + 小数发光框 + 正式定义 + 6 行 p/q 表 + 使用有理数算术链接 + 有趣的事实 + 到你了 10 题）；④ `mif-widgets.ts` 新增 `rational-slider`（两个 −40..40 滑块，实时显示分数值 / `not rational!`，照 `rational.js` 的 `fmt` 规则）；`topics.css` 新增 `.mc-orig-simple-table th / mc-orig-tip / mc-orig-glow / mc-orig-f / mc-orig-times / mc-orig-orange / mc-orig-blue`；取回 9 张原页素材 + 灯泡图标；整站构建 187 页通过。
> v0.40.0（2026-12-16）：**品牌标识「数学乐 ∞ 无穷丝带」全站接入**——① 新增 `BrandLogo.astro`（`horizontal` 顶栏 / `stacked` 页脚 / `symbol` 首页徽章三种变体），静态 SVG 放 `web/public/assets/logo/`（`symbol.svg` + `horizontal|stacked-{hans,hant}.svg`，简体 / 繁体各一份，按 `html[data-script]` 切换，深色 `html[data-style="a"]` 用 CSS filter 反白）；② `Base.astro` 顶栏旧「乐」方章 + 文字、页脚旧大字均换成新标识（横版 34px / 窄屏 28px，页脚竖版 `clamp(84px,9vw,108px)` / 窄屏 84px，首页符号 30px 黄底徽章）；③ 新 favicon 全套（`favicon.ico / favicon.svg / 16 / 32 / 48`、`apple-touch-icon.png`、`icon-192.png`、`icon-512.png`、`maskable-512.png`）+ `site.webmanifest` + `<head>` icon link；`og.png` 重做为新品牌 1200×630；④ `dev/logo/build_kit.py` 增繁体中文字形（`fonts/lxgw-wenkai-700-hant.json`）并直接输出站点静态 SVG；构建 187 页通过。
> v0.39.0（2026-12-16）：**复刻总计划启动：阶段 0 完成 + 阶段 1 样张「质数与合数」按原页 1:1 复刻**——① 阶段 0：`sources.ts` 补 41 条原文映射（原缺映射 44 → 3 条原站无独立页），合并 6 组重复主题（删除 `decimal-operations` / `percent-problems` / `inverse-proportion` / `circle-circumference` / `quadrants` / `inscribed-angle`，`astro.config.mjs` 加旧地址跳转），课程目录由 163 → **157 主题**（9 大类 / 38 章），新增 `plan/复刻检查表模板.md`，`plan/复刻总计划.md` 数字同步（整站构建 193 → 187 页）；② 阶段 1 样张 `/topics/numbers/prime-composite/` 按 `prime-composite-number.html` 逐句复刻：质数列表 + 视频（YouTube + 哔哩哔哩备用）+ 定义框（质数 / 1 不是质数也不是合数 / 合数 / 算术基本定理）+ 六个例子框（5 / 6 / 7 / 12 / 因数）+ 1 到 14 因数表 + 活动框 + 密码学趣味框 + 词源框 + 到你了 10 题 + 这里是更多 7 条；`topics.css` 新增 `.mc-orig-def / mc-orig-activity / mc-orig-fun / mc-orig-words / mc-orig-hilite / mc-orig-simple-table / mc-orig-bigul / mc-orig-box-plain` 样式，取回 10 张原页素材（7 张 numbers 图 + activity-div / word 图标）。
> v0.38.2（2026-12-16）：**「这里是更多」相关链接框照原页 `.related` 样式还原**——`topics.css`：浅蓝渐变底、上下 `hsl(214 100% 84%)` 3px 线、左侧淡蓝 `这里是更多：` 大字、右侧圆圈列表；`.mc-orig-related__list` 列表结构（8 篇内容的 related 块改用 `<ul><li>`），`原文↗` 改为同行小字跟在主题链接后，不再单独占一行。
> v0.38.1（2026-12-16）：**视频页增加哔哩哔哩观看链接**——顺应用户要求（多一个可观看平台）：`place-value`、`numbers-numerals-digits`、`skip-counting` 三页 YouTube 视频下方各加一行「也可以在哔哩哔哩观看」外链（BV1uS4y1U7tL 位值记数法 / BV1AP4y187Nj “数”和“数字”一样吗 / BV18A411W7sc 按群计数），新窗口打开；`topics.css` 加 `.mc-orig-video-alt` 样式。
> v0.38.0（2026-12-16）：**「计数」系列余下 6 篇按数学乐原页 1:1 复刻**——① 可涂色的数字表 `/topics/numbers/number-chart/`（10×10 可点涂色数字表：宽度 4~16 / 范围 1-100·0-99·100-1·99-0·1-100 Up / 自动涂倍数 0~10 / 28 色 / 清空·打印 + Patterns to Try 11 条 + 游戏目录相关框）；② 跳过计数 `/topics/numbers/skip-counting/`（视频 + 按 2 数弹珠赛跑 + 拖弹珠两个交互 + 填缺数练习链接 14 个 + 4 张 skip gif + 倒着数 / 大数表格 + 重复加法例框）；③ 数字积木自由玩 `/topics/numbers/number-block-freeplay/`（Canvas 积木：添加 1~10 / 删除 / 合并（自动按 10 切）/ 拆分 / 重置 / 推挤 / 吸附 + 使用说明·用途）；④ 位值 `/topics/numbers/place-value/`（视频 + 0~9 弹珠表 + 12/35/10/143/369/104/11,327 位值表 + 3 张 place-value SVG + 到你了 10 题）；⑤ 数、数字和数码 `/topics/numbers/numbers-numerals-digits/`（视频 + 4 张图 + 3 个数码例框 + 到你了 10 题）；⑥ 数的组成 `/topics/numbers/numbers-compose-decompose/`（3百·4十·9一 ⇔ 349 大盒子 + 合成 / 分解 / 标准式展开式 / 注意零 / 小数组成分解例框）。配套：`curriculum.ts` 登记 6 个主题、`sources.ts` 补 6 条原文映射、新增 `src/scripts/mif-widgets.ts`（4 个交互，鼠标 + 触屏）、`topics.css` 加 headsup / 大盒子 / 无边框位值表 / 视频 / 交互容器样式；整站构建 193 页。
> v0.37.3（2026-12-16）：**课程目录九大类卡片改为紧凑目录**——`TopicsHub.astro` 章节行改成小标签（章节名 + `已上线/总数`，`title` 提示），`topics.css` 卡片内边距 24→16px、图标 60→44px、标题 22→18px、进度条 7→5px、网格最小列宽 26→24rem（宽屏 3 列），9 张卡片的面积大幅压缩；图例补「章节标签后的数字是已上线/总数」。
> v0.37.2（2026-12-16）：**首页去掉「2026 的四个等式 + 访客留言」整块**——按用户要求直接删除 `#number-fun` 整节（含轮播脚本、`.mc-facts*` / `.mc-visitors*` 样式、`src/data/visitor-quotes.ts`），首页从 14 入口直接进入课程目录；属「改版大于等于原页」规则里用户当次明示删除的例外。
> v0.34.1（2026-12-16）：**首页搜索框挪进顶栏右侧**——原站首页搜索框从首屏品牌与大标题之间移到固定顶栏（仅首页显示、在栏目与繁/主题按钮之间），提交后仍交给课程目录搜索并滚到结果；≤1100px 收起（课程目录内仍有搜索框）。
> v0.37.1（2026-12-16）：**「数」大类页去掉「本站课程导航」**——按用户要求删除复刻页下方旧的自拟章节导航（`[section].astro`），只保留原页正文 + 面包屑 + 原文链接 + 页脚。
> v0.37.0（2026-12-16）：**「计数」主题页 `/topics/numbers/natural-numbers/` 按数学乐 `numbers/counting.html` 1:1 复刻（系列第 1 篇）**——标题「计数」、数到 10 十个数字盒、数到 100 / 1,000 及以上、怎样数数 3 步、数苹果例子框、学数数很好玩 5 句、底部相关框；取回 2 张原图（`sage-poles.svg`、`apple3.svg`）。`natural-numbers.md` 设 `faithful: true`、正文全按原页重写；`topics.css` 加 `.mc-mif__num-box`。作为「计数」系列样张，待验收后继续做余下 6 篇。
> v0.35.0（2026-12-16）：**「数」大类页 `/topics/numbers/` 按数学乐 `numbers/index.html` 一级列表页 1:1 复刻**——正文照原页 21 个小节（h1 居中「数的世界」+ 开头一句 + 三个目录入口框 + 计数 / 加减乘除 / 更多运算 / 小数 / 百分比 / 分数 / 估算 / 排序 / 比与比例 / 代数 / 数的类型 / 特殊的数 / 无理数 / 其他数制（二进制·十六进制·其他进位制·其他文化）/ 数论 / 数学奇趣与技巧 / 工具与其他形式 + 底部「代数 / 首页」相关框），全部 98 条原页链接照录并指向原站；14 张原页图片（小狗 Arrow / Sage、加减乘除图标、小数数轴、百分号、披萨、斜坡、x 积木、√2 瓷砖、活动图标、古数字符号）取回 `web/public/images/`；新增 `NumbersIndex.astro` 与 `.mc-mif__*` 样式（蓝色胶囊列表、双列浮动图、彩色大字符 1010 / F87A / 132 / XVI / ≈）；原页的「数」大类分类页改为 faithful 分支（面包屑 + 居中标题 + 原文链接 + 复刻正文 + 保留「本站课程导航」7 章旧入口 + 页脚图示来源说明）。其他大类页暂未改。
> v0.36.0（2026-12-16）：**首页 14 个分类入口配图全部换成简笔画 SVG**——9 个已建大类复用 `SectionArt` 已有图标，新增索引 / 谜题 / 游戏 / 字典 / 练习纸 5 个同风格图标；删除原站 13 张 `icon-*.gif`；入口卡片网格最小宽度 150px → 190px，修窄卡片文字溢出。
> v0.33.1（2026-12-16）：**首页快捷导航并入顶栏栏目、取消「登录」按钮**——「首页 / 代数 / 数据 / 几何 / 物理 / 字典 / 游戏 / 谜题」并入 `Base.astro` 顶栏导航（只在首页出现，原站 3 个外链新标签打开），页面正文不再单起一行；删除快捷导航里的登录按钮（顶栏已有账户入口）；顶栏导航窄屏可横向滚动。
> v0.33.0（2026-12-16）：**首页按「大于等于原页」补齐原站首页 5 处缺口**——① 原站首页快捷导航（首页 / 代数 / 数据 / 几何 / 物理 / 字典 / 游戏 / 谜题 + 登录）；② 首屏顶部搜索框（放大镜 + 输入框，提交后跳到课程目录搜索并直接出结果）；③ 社交分享行（Facebook / X / WhatsApp / Email / Link Here，Link Here 复制链接）；④ 14 个分类入口补原站配图（照录 mathsisfun `icon-*.gif`，存 `web/public/images/home/`）；⑤ 底部六小栏文案按原页逐句照录、去掉自加说明句，补原站版权行 `Copyright © 2025 Rod Pierce`。原站第二排文字按钮经核对是窄屏备用行（`#wlo`），本站入口卡片已按响应式处理。
> v0.32.2（2026-12-15）：**首屏声明里的 MathsIsFun 可点击跳转**——链到 mathsisfun.com（新标签打开），继承正文色 + 强调色下划线。
> v0.32.1（2026-12-15）：**首页声明去掉 Shuxuele.com**——首屏声明改为「本站是数学乐（MathsIsFun）的中文学习站，完全免费。」。
> v0.32.0（2026-12-15）：**新增「改版大于等于原页」规则 + 首页补齐原站首页全部模块**——`.trae/rules/project_rules.md` 新增硬性规则：改版任何页面，原有页面（含本站旧版）的模块、区块、入口一个不能少，可扩展不可减少；按此规则先补齐首页：新增原站 14 个分类入口（索引 / 数据 / 几何 / 数 / 谜题 / 钱 / 代数 / 微积分 / 物理 / 游戏 / 字典 / 练习纸 / 测量 / 活动，本站已建大类链站内、其余链原站）、2026 四个数字等式、访客留言轮播（照录原站 50 条引语，`visitor-quotes.ts`）、教师页 / 可涂色数字表 / 小游戏 / 站点信息 / 乘法表 / 动手与交流六个小栏目、数学工具 :: 数学链接与 Math/Maths 说明；恢复旧版 `StageLoop` 作图动画（与「一页五步」并排）；本机进度面板改为默认展开可见；修首页残留的 `ORIGIN.zhHome` 引用（改用 mathsisfun 原站链接）。
> v0.31.2（2026-12-15）：**面包屑字号调大**——`.mc-topic__crumbs` 字号 12px → 16px、字距 0.16em → 0.04em、间距 8px → 10px 并允许换行。
> v0.31.1（2026-12-15）：**去掉「1:1 复刻」措辞**——大类页 / 主题页 / 首页 / 关于页 / 页脚 / 站点描述的「1:1 复刻 · 原文对照」标签与「1:1 复刻站」文案全部移除，只留一条指向数学乐原站的链接（如「数学乐原文 · 数 ↗」）；删掉不再使用的 `.mc-topic__source-tag` 样式。
> v0.30.0（2026-12-15）：**新增繁体字模式**——顶栏风格按钮旁加「繁/简」圆形按钮，点一下整页切换繁体/简体（`localStorage('mc-script')` 记忆，`?script=t|s` 可直链，首屏前定态 + 转繁完成前隐藏正文防闪烁）；显示层用 `opencc-js`（cn→tw）把文字节点与 `title/placeholder/aria-label/alt` 转繁，源码与课程数据仍为简体；交互面板与 JSXGraph 动态插入的文字用 MutationObserver 同步转繁；切换后刷新整页重渲染（不做反向转换，避免多音字歧义）；繁体按钮本身 `data-no-convert` 不参与转换。
> v0.29.5（2026-12-15）：**主题页版心定稿 52rem**——`topics.css` `.mc-topic` / `.mc-topic__head` / `.mc-topic__prose--faithful` 由 `64rem` 收至 `52rem`（一行约 49 字）；`project_rules.md` 同步。
> v0.29.4（2026-12-15）：**主题页版心宽度放宽**——`topics.css` `.mc-topic` / `.mc-topic__head` / `.mc-topic__prose--faithful` 由 `46rem` 增到 `64rem`，减少左右大片空白。
> v0.29.3（2026-12-15）：**「这里是更多：」改为站内优先 + 特别说明**——「数索引」「代数索引」直连本站 `/topics/numbers/`、`/topics/algebra/` 并旁附「原文↗」；「实数直线」「正数和负数的加法和减法」本站未收录、链数学乐原文；框下新增 `.mc-orig-related__note` 说明条。
> v0.29.2（2026-12-15）：**整数页补回原页「到你了（英语）」10 题练习框和「这里是更多：」相关链接框**——`integers.md` 加入 `.mc-orig-questions`（问题1–10 指向原页对应的 Mathopolis 题号链接）与 `.mc-orig-related`（四条圆圈列表）；`topics.css` 新增这两块的原页样式（淡黄底 + 黄色标题块 + 淡蓝上下粗线），例子框补回原页左缩进 45px。
> v0.29.1（2026-12-15）：**整数页「我的标准」四行集合改回原页圆点序号列表**——`integers.md` 改 `<ul><li>`、补回 `Integers （整数）` 加粗；`topics.css` 新增 `.mc-orig-list`（蓝色 17px 大字 + 圆点）。
> v0.29.0（2026-12-15）：**九大类各配一张「简笔画」封面图标**——新增 `SectionArt.astro`，参考 Dan Koe 站的极简线条风格（略歪的手绘细线 + 纯色实心圆点，颜色全走主题 token）：数（数轴 + 圆点）、代数（x + ● = ?）、几何（三角形 + 双圆）、测量（斜尺 + 圆点）、数据与概率（柱状图）、数学活动（七巧板方块）、微积分（曲线 + 曲下面积 + 切线点）、钱（¥ 硬币 + 实心币）、物理（单摆）；首页/课程目录大类卡片头部左侧 60px 图标 + 分类页头部右侧 132px 同图封面，浅/深色自动适配。
> v0.28.1（2026-12-15）：**整数页第二张数轴按原图配色重画**——负半轴红 / 正半轴蓝、刻度左淡红右淡蓝、两端箭头黑、0 刻度与数字黑色加粗，负数红、正数蓝。
> v0.28.0（2026-12-15）：**全站视觉改为「数学乐式简笔风趣卡通风」**——参考数学乐官网轻松直白的气质，融合简笔画 + 轻动漫卡通（有卡通味但不完全卡通）：`tokens.css` 重写为奶油纸底 `#fffdf5` + 圆润字体栈 + 大圆角（`--r 16px / --r-lg 22px`）+ 粗描边 `--outline #332e26` + 错位硬阴影 `--shadow-pop` + 卡通点缀色（`--sun / --coral / --leaf / --grape / --sky`）；深色 `data-style="a"` 改为同骨架「黑板夜灯」（`#1e2430` + 粉笔黄 `#ffd166`）；`global.css / index.astro / topics.css / lab.css / about / [line] / 6 个交互组件 / StageLoop` 全量卡通化（顶栏、风格按钮、药丸眉标、黄底粗边徽章、卡片 hover 位移、荧光笔高亮标题），首页导语改为轻松玩法语气；`DESIGN.md` 升至 v0.6；构建 187 页通过。
> v0.27.4（2026-12-15）：**「1:1 = 完全一样」写死进规则 + `integers` 整页逐句复刻**——`project_rules.md` 口径改定为「原页有的一个字不少、原页没有的一句不加」；`content.config.ts` 增 `faithful` 字段；`[slug].astro` 增 faithful 模式（隐藏 kicker / 例子 / 自己试试看 / 分步讲解标题 / 做练习，页脚改「本页按原站页面 1:1 复刻」，内嵌原页可点击数轴脚本）；`topics.css` 新增 `.mc-topic__prose--faithful`、`.mc-orig-example`（蓝框硬阴影 + 淡黄 h3 条）、`.mc-orig-table`（#FF99FF / #FFCCFF）、`.mc-orig-line`（#def 圆角 canvas + clear）；`integers.md` 重写为 `faithful: true` 七段逐句照录原页（含原页标题、例子原话、表格数值、集合写法与链接）。
> v0.27.3（2026-12-14）：**「整数」整页按数学乐 `whole-numbers.html` 从 0 到 1 1:1 复刻**——标题改回「整数」（原文映射同步改为 `whole-numbers.html`），正文照原页七段（英语 “Whole Numbers”、数数、自然数、整数、有些人有不同的定义、我的标准表、其他类型的数），交互读数改为按原页分类说明正整数 / 负整数 / 非负整数 / 数数。
> v0.27.2（2026-12-14）：**内容页定稿为单栏居中（版心 46rem）**；`自然数与计数` 整页按数学乐 `counting.html` 从 0 到 1 1:1 复刻（标题改回「计数」，正文只保留原页四段：数到 10 表、数到 100、数到 1,000 以上、学习计数很好玩！，删掉自扩写的理论小节）；项目规则新增「先复刻，不扩写」。
> v0.27.1（2026-12-14）：**首页大类卡片里的章节行可点击**——原来只显示章名与「x/y 已上线」但点不进去，现整行链接到 `/topics/{大类}/#ch-{章}/` 对应章节，悬停变强调色。
> v0.27.0（2026-12-14）：**1:1 对齐样张重写（`fractions` + `triangle-area`）**——`fractions` 改用 `fraction-playground` 面板，例子 11 条 / 练习 12 题 / `checks` 20 条，正文补齐加减、乘除、分数—小数—百分数互化、比大小、生活中的分数，配 2 张自绘 SVG（8 等分披萨、三条等值色条）；`triangle-area` 改用 `triangle-area-lab` 面板，例子 10 条 / 练习 12 题 / `checks` 13 条，正文补齐逆向求底高、与长方形对比、常见错误，配 4 张自绘 SVG（底与高、两块拼平行四边形、高在延长线、同底同高长方形对比）；`topics.css` 插图类修正（`.mc-fig-line` 改用 `--mc-bg` 双主题可见、新增 `.mc-fig-tick`、`.mc-fig-shape`）。
> v0.26.4（2026-12-14）：**深浅双模式布局完全统一，只换颜色**——`html[data-style="a"]` 精简到只剩颜色 token，撤掉原 A 段的字体（宋体）、圆角、版心、英雄区、卡片、按钮、步骤、页脚居中单栏等覆盖，明暗两套布局/字体/字号/页脚一模一样。
> v0.26.3（2026-12-14）：**去掉首页背景流星**——移除 `.mc-stars` 画布、`stars.js` 与 `--star-rgb` / `--star-warm-rgb` token；数学站不需要流星氛围，后续改用数学元素融入内容。
> v0.26.2（2026-12-14）：**修首页首栏复刻声明被固定顶栏遮住**——`.mc-home` 加顶部留白 68px（≤640px 60px）给顶栏让位，声明后的英雄区顶部留白收一档（`clamp(64px,9vh,96px)`）。
> v0.26.1（2026-12-14）：**没写完的主题统一标「待上线」**——大类页 / 主题页本章目录 / 全站搜索的未上线主题加虚线胶囊「待上线」，目录总览加图例、各章显示「x/y 已上线」，统计文案统一「已上线 / 待上线」。
> v0.26.0（2026-12-14）：**功能参考 DanKoe 站 + 公开复刻声明**——首页第一栏与页脚声明「中文 1:1 复刻站 · 完全免费 · 非官方 · 非商业」，全站处处「原文↗」（源头 `web/src/data/sources.ts`），新增声明页 `/about/` 与 `plan/设计思想_定位与合规立场.md`；品牌换自绘「乐」方章 + favicon；首页星野 canvas（`web/src/scripts/stars.js`，星色随 A/C 主题切换）；A/C 视觉不动。
> v0.24.0（2026-12-14）：**阶段 D 上线**——全站部署到 `math.chesterlee.cn`（34 篇主题、9 大类目录）；34 篇主题新增 `seo_title` 字段并全量按搜索问法改写标题（模板优先读 `seo_title`，缺省仍用「X是什么意思？一页讲清」）；开启 Caddy 访问日志用于无 Cookie 统计，统计脚本 `web/scripts/log-stats.mjs`（线上 `/srv/chesterlee/math-tools/log-stats.mjs`）。
> v0.20.0（2026-12-14）：**风格切换改为单图标按钮、默认白天**——顶栏不写 A/C 文字，只放一个圆形图标按钮（C 显示月亮、A 显示太阳），点一下在两套风格间切换，选择存 `localStorage('mc-design-style')`；默认 C 素笺极简（白天）；`?style=a|c` 可直链指定。
> v0.19.0（2026-12-14）：**A / C 风格做成可切换**——`html[data-style="a"]` 驱动 A 墨蓝金线、默认 `c` 为 C 素笺极简；顶栏改为风格切换控件（`localStorage('mc-design-style')`，`?style=a|c` 可直接指定，旧 `?theme=light|dark` 兼容），`<head>` 内联脚本防闪烁并同步 `meta theme-color`。
> v0.18.0（2026-12-14）：**全站视觉重设计（A + C 双风格）**——浅色默认 = 方案 C「素笺极简」（`#fafaf7` + 朱红 `#c8452b`，无衬线粗标题、砖格展台、直角顶边线卡片、等宽标签）；深色 = 方案 A「墨蓝金线」（`#070b16` + 米金 `#d9b25f`，宋体标题、4px 圆角、卡片金色角标、渐变顶栏）；设计规则 `DESIGN.md` v0.3 + token 唯一真源 `web/src/styles/tokens.css`；顶栏日/月按钮（`localStorage('mc-design-theme')` + `?theme=light|dark`，防闪烁）；JSXGraph 旧色值用 CSS 属性选择器重映射；构建 25 个内容文件 · 100 条断言 · 130 页通过。
> v0.16.1（2026-10-30）：**「分数」章 7 页全部写完**（7/7）——新增分数加减、分数乘除、带分数三页，配 3 个组合面板（双分数条通分相加 / 格子图看乘法 / 带分数↔假分数换算）；审核闸 25 个内容文件 · 100 条断言全过。
> v0.16.0（2026-10-30）：**孙子算经线补齐卷上四题**——度量衡、大数、算筹记数、周三径一，按卷次排在鸡兔同笼之前；四个纯 DOM 交互（单位换算 / 大数阶梯 / 算筹摆数 / 周三径一对比）+ 台账 4 条；顺带修掉动态生成节点在 Astro scoped 样式下不生效的问题（`<style is:global>`）。
> v0.14.7（2026-10-28）：**合并主题入口**——顶栏去掉「主题」，`/fun/` 变成趣味数学总览（搜索 + 6 大类 + 章节 + 进度，抽出为 `TopicsHub.astro`），`/topics/` 用 `astro.config` 的 `redirects` 跳到 `/fun/`，主题页面包屑改指 `/fun/`；`/topics/<大类>/…` 路径不变。
> v0.14.6（2026-10-28）：首页**减字**——英雄区一句话「古算书原题，白话拆解，动手作图。」；删掉内容线区与读法区的说明段落；读法四步由卡片改为一行编号标签；关于压成两条。
> v0.14.5（2026-10-28）：压掉英雄区**顶部空档**——`.mc-home` 顶部内边距 `clamp(96,14vh,150)` → `clamp(92,10vh,120)`，`.mc-hero` 去掉 `min-height` 撑满屏（原来内容被垂直居中顶到页面中部），改为随内容高。
> v0.14.4（2026-10-28）：收窄英雄区**中缝**——英雄内容限宽 1560 居中、两栏改 0.94 : 1.06、栏间距 72 → ≤56，标题上限 120 → 150px 填满左栏；分隔线用 `::after` 单独画，仍保持通栏。
> v0.15.1（2026-10-28）：主题页**对齐数学乐页面组织**——顺序改为「定义 → 例（常显，带「例」标签与答案）→ 自己试试看（交互）→ 分节讲解 → 做两题」，去掉折叠例子，交互小标题改用数学乐式「自己试试看」。
> v0.15.0（2026-10-28）：主题线**第一批 5 页写完**——等值分数、约分与最简分数、分数与小数互化、长方形面积、三角形面积；新增 3 个组合面板（双分数条对比、矩形/三角形面积读数），主题线已完成 8 页、审核闸 70 条断言。
> v0.14.3（2026-10-28）：首页英雄区作图**放大**（viewBox 收边 440×456，舞台高 clamp(380px,54vh,640px)）与**放慢**（一轮 7.6s → 13.2s，停留 2.8s，缓动改 ease-in-out，不再「唰」地跳）。
> v0.14.2（2026-10-28）：首页改成**通栏**——`<Base full>` 放开 `mc-main` 的 1120px 限宽，页脚在首页也通栏；英雄区高度改为 `clamp(560px, 100svh-180px, 860px)` 撑满首屏；正文段落单独限宽（关于 44rem），避免超宽屏一行过长。
> v0.14.1（2026-10-28）：修首页英雄区勾股作图**空白**——原来图形进度靠已删除的滚动广播驱动，改为自动演示（7.6 秒画完、停一拍再重播，可左右拖动回看）；`/fun/` 改为按课程体系列 6 个大类并标注「已写完」，首页趣味数学卡显示 104 个主题。
> v0.13.1（2026-10-28）：首页「读法」四步改用独立类名 `mc-howsteps`，修掉与 `global.css` 的 `.mc-steps` 冲突导致的正文竖排。
> v0.10.0（2026-10-27）：新增 **sympy 审核闸**（`npm run check:math`，构建前强制复算）与 **`/lab` 交互原语实验台**（6 个基础组件 + 3 个组合演示）；规划见 [plan/规划_审核闸与组件库MVP.md](plan/规划_审核闸与组件库MVP.md)。
> v0.14.0（2026-10-28）：`/topics` 从 3 个页面扩成**完整体系**——6 大类 / 23 章 / 104 个主题路由全部可访问，新增体系总览、站内搜索、章节目录页、同章导航与「编写中」状态页；构建 127 页。
> v0.13.0（2026-10-27）：新增**主题线 `/topics`**——按「大类 → 章节 → 主题」建全的数学体系（6 大类 / 23 章 / 104 个主题路由），配 `/topics/` 总览与站内搜索；首批 3 页（勾股定理 / 分数 / 百分比）已写完，其余显示「编写中」并接好同章导航。
> 未完成：外部审校（14 页 `proofreader` 仍为「待定」）、20 人试读（见 RPD 阶段 2–3）。
> **部署口径**：腾讯云轻量 `43.136.92.125` + Caddy，站点目录 `/srv/chesterlee/math`，域名 `math.chesterlee.cn`；域名 / 备案 / 页脚 / 体检一律以 [部署上线备案/README.md](../../04-资产中心/部署上线备案/README.md) 为唯一真源。

## 目录结构

```
math-classics/
├── README.md                  ← 你在这里
├── math-classics.code-workspace ← 独立工作区文件（推荐用它打开）
├── .trae/                     ← 规则与技能（不入库）
├── plan/
│   ├── RPD_需求文档.md
│   ├── 规划_审核闸与组件库MVP.md   ← v0.10.0 的验收依据
│   └── 内容来源与核验台账.csv  ← 每个命题的来源与核验登记，构建前强制校验
├── usage/Running.md           ← 零基础运行说明
├── dev/session_log.md         ← 进展记录
├── web/                       ← Astro 站点
│   ├── src/
│   │   ├── content/propositions/  ← 一个命题一份 Markdown（frontmatter 含 checks）
│   │   ├── content/topics/        ← 主题页（数学乐式：概念 + 交互 + 例子 + 练习）
│   │   ├── components/            ← 交互、练习组件
│   │   ├── components/topics/     ← 主题页的组合层（原语 + 读数胶水）
│   │   ├── pages/topics/          ← /topics 列表与 /topics/<id> 详情
│   │   ├── components/lab/        ← 6 个交互原语（CoordPlane / SliderControl / DragPoint / NumberLine / FractionBar / Protractor）
│   │   ├── pages/[line]/          ← 内容线栏目页（/jiuzhang/、/sunzi/）
│   │   ├── layouts/ pages/ styles/
│   │   ├── content.config.ts      ← 内容模型（缺 source 直接构建失败）
│   │   └── site.ts                ← 站名、勘误入口等站点级配置
│   ├── scripts/check-ledger.mjs   ← 来源台账校验（build 前自动跑）
│   ├── scripts/math_gate.py       ← sympy 审核闸（复算 checks 断言）
│   ├── scripts/run-math-gate.mjs  ← 选 venv 解释器并调用（build 前自动跑）
│   ├── public/
│   └── dist/                      ← 构建产物（不入库）
├── test/  screenshots/  inbox/
└── .gitignore
```

## 怎么打开

用 Trae 打开 **`math-classics.code-workspace`**（不是直接打开 `Coding` 根目录）。
只有把本项目当作工作区根，`.trae/` 里的规则和技能才会生效（Trae 不继承父目录规则）。

## 怎么跑

```bash
cd /Users/Admin/Knowledge/Coding/01-自有产品/math-classics/web
npm install        # 第一次
python3 -m venv .venv && .venv/bin/pip install sympy pyyaml   # 第一次（审核闸用）
npm run dev        # 开发模式，改文件自动刷新
# 浏览器打开 http://localhost:4321
```

看构建后的成品：

```bash
npm run check:math  # 只跑 sympy 审核闸（复算所有 checks）
npm run build       # 台账校验 → 审核闸 → 生成 web/dist/
npm run preview     # 预览构建结果
```

## MVP 做什么（v2.0）

**一个站、9 大类课程体系（对齐数学乐）**，先小学核心 → 初中核心 → 拓展：

- **目录骨架**：数、代数、几何、测量、数据与概率、活动、微积分、钱、物理（9 大类，全部路由可访问，未写显示「编写中」）。
- **首批约 30 篇核心内容（实写 34 篇）**：数与运算（原有分数 7 篇 + 百分比 + 新增 7 篇）+ 几何面积 6 篇 + 代数入门 5 篇 + 测量 2 篇 + 数据概率 3 篇。
- **首页 = 课程入口**：大类卡片 + 学段 + 搜索 + 继续学习 + 本机进度。
- **旧内容**：九章算术 / 孙子算经 14 题保留为「文化拓展」次级栏目。

## 下一步（阶段 D 收尾）

1. 验收两篇 1:1 对齐样张（`fractions` / `triangle-area`），通过后按同一标准批量补齐其余 126 篇主题。
2. 找 20 位真人试用（学生 / 家长），记录看不懂的页面并改一轮。
- 查看访问量（无 Cookie）：`ssh -i ~/.ssh/chesterlee_web ubuntu@43.136.92.125 'sudo node /srv/chesterlee/math-tools/log-stats.mjs'`。
- 阶段 A 已完成：目录骨架 9 大类 / 160 主题、首页课程入口、旧古算路由保留但不展示。
- 阶段 B 已完成：主题页 5 段（含「分步讲解」标题）、4 个新组合面板、审核闸覆盖主题页。
- 阶段 C 已完成：新增 23 篇主题页（共 34 篇）+ 13 个组合面板（共 26 个组件 / 32 个 key），审核闸 48 文件 · 192 断言、构建 186 页全过。
- 阶段 D 进行中：v0.24.0 已部署（SEO 标题全量改写 + Caddy 访问日志无 Cookie 统计）；剩 20 人试用。
- 账户接入：顶部「登录」已接统一账户中心（可选，`web/public/ps-auth.js`），保留不动。

## 相关文档

- 方向依据：[可行性分析_公版数学经典交互站.md](../../05-点子池/可行性分析_公版数学经典交互站.md)
- 需求文档：[plan/RPD_需求文档.md](plan/RPD_需求文档.md)
- 审核闸与组件库 MVP：[plan/规划_审核闸与组件库MVP.md](plan/规划_审核闸与组件库MVP.md)
- 运行说明：[usage/Running.md](usage/Running.md)
- 进展记录：[dev/session_log.md](dev/session_log.md)
- 内容来源与核验台账：[plan/内容来源与核验台账.csv](plan/内容来源与核验台账.csv)

## 红线（摘自项目规则）

- 对齐数学乐课程体系骨架与交互形态；**不搬运** mathsisfun.com 的文字、图片、代码与音频；内容原创重写。
- 数学事实双源核验 + 审核闸 `checks` 复算；页面底部有参考来源与勘误入口；缺 `checks` 不能构建。
- 旧公版古算栏目仍按 `plan/内容来源与核验台账.csv` 登记底本。
- 未经确认不 `git commit`、不部署、不注册账户。
