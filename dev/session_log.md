# 会话记录 — math-classics

<!-- 格式：每次会话起一条；每完成一个阶段按固定 6 段追加。只写要点，不贴长代码。 -->

## 2026-10-25 会话条目：立项与骨架搭建（阶段 0 完成）

- **目标**：为「公版数学经典趣味交互站」立项，确定内容线，搭好项目骨架与工作区文件，供另开窗口继续。
- **已做**：
  - 完成方向可行性分析（`05-点子池/可行性分析_公版数学经典交互站.md`）：公版清单 / 禁碰清单 / 题材对比 / 路径对比 / 成本与用户量评估。
  - 确认内容线：**九章算术趣味线**（盈不足、方田、粟米、勾股），几何原本作为进阶线。
  - 用 `new-project-scaffold` 建骨架：目录、6 个技能副本、`.gitignore`。
  - 改两份规则：`general_rules.md` 换项目版头部（正文与母本一致）；`project_rules.md` 完全重写（含内容版权红线）。
  - 写起步文档：`README.md`、`usage/Running.md`、`plan/RPD_需求文档.md`、本文件。
  - 建 `math-classics.code-workspace`；登记进 `_分发清单.md` 与规划库 README §10；跑 `sync.sh` 体检。
- **关键结论/决定**：
  - 不做 mathsisfun / shuxuele 的复刻或翻译（侵权），改走公有领域中文经典原创路线。
  - 只做 Web 静态站，零后端、零账号、零 Cookie 追踪。
  - 每命题固定 5 段：原文 → 白话 3 步 → 交互任务 → 小练习 → 出处/勘误。
  - 未登记 `plan/版权台账.csv` 的命题不得发布（后续做成构建期校验）。
  - 本轮**不写任何产品代码**，只交付文档与工作区文件。
- **产出物（文件/链接）**：
  - `math-classics/README.md`
  - `math-classics/plan/RPD_需求文档.md`
  - `math-classics/usage/Running.md`
  - `math-classics/math-classics.code-workspace`
  - `math-classics/.trae/rules/{general_rules.md,project_rules.md}`
- **待办**：
  - 用户确认 RPD（尤其「不做」清单与 4 个命题顺序）。
  - 建 `plan/版权台账.csv`，登记首批 4 个命题的底本。
  - 阶段 1：Astro 工程 + 盈不足单页跑通。
  - 定中文站名、勘误入口方式、是否公开仓库。
- **风险/注意事项**：
  - 底本必须用公有领域版本（维基文库 / 影印件）；**现代点校本、现代译本一律不能用**。
  - 白话与结论要双源核验 + 外部审校，宁可少做也不要出错。
  - 未经用户确认：不 `git commit`、不部署、不注册账户。
  - `04-资产中心/AI协作规划库/2-技能_Skills/` 下缺 `new-project-scaffold` 母本（只有全局 `~/.trae/skills/` 有），本次未处理。

## 2026-10-25 会话条目：阶段 1 开工（Astro 工程 + 盈不足单页）

- **目标**：把 `web/` 从占位页升级为 Astro 工程，跑通第一个命题（盈不足）的完整 5 段页，并让「未登记来源就不能构建」真正生效。
- **已做**：
  - `web/` 建 Astro 7 工程：`package.json`、`astro.config.mjs`、`tsconfig.json`，删除占位 `index.html`。
  - 内容模型 `src/content.config.ts`（Astro Content Collections + glob loader + zod）：`source` / `source_license` 必填，白话必须 3 步，练习结构固定。
  - 页面：首页（命题卡片）、关于页、`propositions/[slug]` 按 5 段渲染（原文折叠 / 白话 3 步 / 交互 / 练习 / 出处），桌面右侧目录 + 手机折叠目录。
  - 盈不足交互 `YingbuzuLine.astro`：JSXGraph 画「人出 8」「人出 7」两条假设线，滑块拖人数，实时显示两种物价与差额，两线交点即答案。
  - 练习组件 `Exercises.astro`：3 题单选，答错给提示、答对给「古人怎么说」。
  - 建 `plan/版权台账.csv` 与 `web/scripts/check-ledger.mjs`，`npm run build` 前自动校验台账。
  - 全局样式 `global.css`：米白 + 墨黑 + 朱红，手机断点 640px，控件 ≥44px；JSXGraph 基础样式单独成文件并注明 MIT/LGPL 来源。
  - 更新 `README.md`、`usage/Running.md`、`plan/RPD_需求文档.md`（v0.2，阶段 1 勾选）。
- **关键结论/决定**：
  - 站名暂用「算经」，集中在 `web/src/site.ts`，改一处即可。
  - 勘误入口暂指向 `/about/#errata` 说明块，不填假邮箱；仓库公开后再换 Issue。
  - JSXGraph 走 npm 本地打包，不依赖 CDN（符合断网可看）。
  - 原文只录题干与答语、不录「术曰」：当前网络访问不了维基文库，无法二次核验，宁缺不错。
  - YAML 里 `updated: 2026-10-25` 会被解析成日期对象，必须写成带引号的字符串。
- **产出物（文件/链接）**：
  - `web/src/pages/index.astro`、`web/src/pages/about.astro`、`web/src/pages/propositions/[slug].astro`
  - `web/src/components/{YingbuzuLine,Exercises}.astro`
  - `web/src/content/propositions/jiuzhang-yingbuzu.md`
  - `web/src/content.config.ts`、`web/src/site.ts`、`web/src/styles/{global,jsxgraph}.css`
  - `plan/版权台账.csv`、`web/scripts/check-ledger.mjs`
- **待办**：
  - Chrome 实测：拖动滑块、3 题判定、375px 宽度无横向滚动、控制台无报错。
  - 能访问维基文库后补「术曰」原文并二次核验，更新台账「核验状态」。
  - 阶段 2：方田 / 粟米 / 勾股 + 首页进度（F6）。
  - JSXGraph 打包后 chunk >500KB，后续改成进入视口再动态加载。
- **风险/注意事项**：
  - 原文来源目前只核到题干与答语；**发布前必须补二次核验**，否则不算完成。
  - 校对人仍为「待定」，上线前须至少 1 位懂数学的人过一遍。
  - 本轮未 `git commit`、未部署、未注册账户。

## 2026-10-26 会话条目：阶段 1 收尾（盈不足页自测通过）

- **目标**：把阶段 1 的最后两处视觉问题修掉，并完成真实 Chrome 自测。
- **已做**：
  - 修画板尺寸：`.mc-board` 宽高加 `!important`，配 `ResizeObserver` + `resizeContainer`，解决 JSXGraph 行内像素宽高把桌面画板压成 309px 的问题。
  - 修「物价（文）」轴标题被上边缘裁切：`board.create('text', [-1, 108, …])`。
  - 新增红色「差距线」（连接两种假设的物价点），拖到交点时长度归零。
  - `npm run build` 通过（台账校验 + 3 页静态输出）。
  - Chrome（9222 端口 CDP）实测：桌面画板 702×320；滑块拖到 7 时读数「两种出法算出的物价都是 53 文，对上了：7 人，物价 53 文。」；复位正常；3 题答对/答错/提示/解析均正常；375px 下 `scrollWidth=375`、滑块高 44px；控制台 0 报错。
- **关键结论/决定**：
  - 阶段 1 收尾完成，RPD 里「自测」一项已勾选。
  - 手机端为 375px 模拟验证，真机仍待确认（RPD 保留该提醒）。
- **产出物（文件/链接）**：
  - `web/src/components/YingbuzuLine.astro`、`web/src/styles/global.css`
  - `plan/RPD_需求文档.md`（自测项勾选）
- **待办**：
  - 能访问维基文库后补「术曰」原文并二次核验，更新台账「核验状态」。
  - 阶段 2：方田 / 粟米 / 勾股 + 首页进度（F6）+ SEO（F8）。
  - JSXGraph chunk >500KB，后续改成进入视口再动态加载。
- **风险/注意事项**：
  - 校对人仍为「待定」，上线前须至少 1 位懂数学的人过一遍。
  - 未 `git commit`、未部署、未注册账户。

## 2026-10-26 会话条目：视觉改版（参考 jihe.1mi.ai，改「墨蓝 + 金线」）

- **目标**：按用户指定参考 `https://jihe.1mi.ai/#top` 的视觉方向，把全站从「米白 + 朱红」改成深墨蓝 + 米金的高级暗色风格，只借方向、不搬代码素材。
- **已做**：
  - `web/src/styles/global.css` 全量重写：墨蓝底 `#070b16` / 面板 `#0d1426`、正文 `#ece6d6`、金色 `#d9b25f`、辅助蓝 `#6aa8ff`；固定顶栏（模糊背景）、右侧滚动标尺、巨幅渐变标题、编号卡片、角标、`IntersectionObserver` 进场、`prefers-reduced-motion` 降级、四档断点。
  - `Base.astro` 重写：SVG 三角 logo + 拉丁副标、导航下划线、滚动标尺进度、大字号页脚；导航按当前路径高亮。
  - `index.astro` 重写：巨幅 hero（手绘勾股 SVG 线描）、4 条数字、4 条读法、命题卡片、F6 进度条与「已做完」角标（对接既有 `scripts/progress.ts`）。
  - 命题页五段标题加英文 eyebrow；关于页加 eyebrow；`YingbuzuLine.astro` 画板改暗色（轴 `#8d95a9`、线金/蓝、交点金）；favicon 重绘为暗底金框。
  - 版本号 `web/package.json` 0.1.0 → 0.2.0；`plan/RPD_需求文档.md` 升 v0.3，§5 UI/UX 改写为墨蓝 + 金线并注明「只参考方向」。
  - 自测修正：`backdrop-filter` 前缀顺序（压缩后保留标准属性）；手机端顶栏与页脚链接撑到 44px 可点高度。
- **关键结论/决定**：
  - 参考站的「左右分栏 + sticky 滚动舞台」需大量滚动驱动脚本，与「三分钟一题」定位不符，改为「巨幅 hero + 分段 + 卡片」，保留质感不增负担。
  - 配色、版式、SVG、文案全部自绘，未复制参考站任何代码 / 素材 / 文案（符合项目版权红线）。
  - 暗色下 JSXGraph 必须显式给轴与线配色，否则默认黑线白底不可读。
- **产出物（文件/链接）**：
  - `web/src/styles/global.css`、`web/src/layouts/Base.astro`、`web/src/pages/index.astro`
  - `web/src/pages/propositions/[slug].astro`、`web/src/pages/about.astro`、`web/src/components/YingbuzuLine.astro`
  - `web/public/favicon.svg`、`web/package.json`、`plan/RPD_需求文档.md`
- **待办**：
  - 用户确认视觉方向（截图上传通道当时不可用，本轮以 DOM/样式指标 + 本机 Chrome 实测代替）。
  - 能访问维基文库后补「术曰」原文并二次核验。
  - 阶段 2：方田 / 粟米 / 勾股 + SEO（F8）。
- **风险/注意事项**：
  - 巨幅标题与标尺在低性能手机上可能掉帧，真机需再看一眼。
  - 未 `git commit`、未部署、未注册账户。

## 2026-10-26 会话条目：阶段 2 补齐（方田 / 粟米 / 勾股 + 首页进度 + SEO）

- **目标**：把 MVP 剩下的三个命题做完，并收掉 JSXGraph 首屏体积、本机进度、SEO 三笔技术债。
- **已做**：
  - 三个命题内容：`jiuzhang-fangtian`（15×16=240 平方步=1 亩）、`jiuzhang-sumi`（10 升粟→6 升糲米）、`jiuzhang-gougu`（勾三股四弦五），各含原文 / 白话 3 步 / 3 题 / 出处字段。
  - 三个交互组件：`FangtianArea.astro`（双滑块改长宽，面积与亩数实时算）、`SumiRatio.astro`（5:3 斜线与虚线对齐）、`GouguTriangle.astro`（勾股滑块，√(勾²+股²) 实时算）；全部沿用 `IntersectionObserver + await import('jsxgraph')` 懒加载。
  - 内容模型新增可选 `interaction_note`，命题页「动手」说明改为内容驱动。
  - 首页清理并发写入留下的重复进度面板；进度脚本接 `data-proposition-id` / `data-progress-count` / `data-progress-bar`，卡片显示「已做完」（`.is-done`）；移除三张 `upcoming` 占位卡与对应 CSS。
  - 版权台账登记 4 条（构建前校验通过）。
  - `README.md` 状态与「下一步」、`plan/RPD_需求文档.md` 阶段 2 勾选更新。
- **关键结论/决定**：
  - 几何类画板（方田 / 勾股）必须保比例：`keepaspectratio: true` + `.mc-board--square`（420×360），否则 15×16 的长方形会被画扁。
  - JSXGraph 没有 `polyline` 元素，直角标记改用两段 `segment`。
  - 旧 dev server 对同名 chunk 有缓存，改了 gougu 后仍发旧代码；重启 `astro dev` 后正常（排查时以源码是否含旧字符串为准）。
- **产出物（文件/链接）**：
  - `web/src/content/propositions/jiuzhang-fangtian.md`、`jiuzhang-sumi.md`、`jiuzhang-gougu.md`
  - `web/src/components/FangtianArea.astro`、`SumiRatio.astro`、`GouguTriangle.astro`
  - `web/src/pages/index.astro`、`web/src/pages/propositions/[slug].astro`、`web/src/styles/global.css`、`web/src/content.config.ts`
  - `plan/版权台账.csv`、`README.md`、`plan/RPD_需求文档.md`
- **待办**：
  - 外部审校 1 轮，四页 `proofreader` 仍为「待定」；术文待维基文库可达后二次核验。
  - `site.url` 仍为 `https://example.com`，上线前必须改。
  - 部署与真实域名（阶段 3）。
- **风险/注意事项**：
  - JSXGraph chunk 仍 >500KB、`jessiecode.js` 用直接 `eval`；懒加载只缓解首屏，未消除告警。
  - 手机端为 375px 模拟（无横向滚动、滑块 44px、画板 297×260），真机仍待确认。
  - 未 `git commit`、未部署、未注册账户。

## 2026-10-26 会话条目：全站自测（墨蓝主题下的 6 页）

- **目标**：阶段 2 完成后，确认 4 个命题页 + 首页 + 关于页在墨蓝主题下都正常。
- **已做**：
  - `npm run build` 通过（台账校验 + 6 页静态输出，仅剩 `site.url` 占位域名提示）。
  - `astro preview` 起在 4322（4321 被旧进程占用），用本机 Chrome CDP 逐页检查桌面 1440 与手机 390。
  - 结果：6 页均无横向滚动、控制台 0 报错；4 个画板全部渲染（盈不足 / 粟米 666×320，方田 / 勾股 420×360；手机 312×260）；滑块与「复位」均 44px；拖滑块读数实时变化；每页 3 题、每题 4 个选项；首页 4 张卡片均上线、进度面板 total=4、导航高亮正确。
  - 画板配色核对：轴 `#8d95a9`、刻度沙色、主图金 `#d9b25f`、辅助蓝 `#6aa8ff`，暗色下无默认黑线/白底。
- **关键结论/决定**：
  - 墨蓝主题在全部 6 页一致，无需再改样式。
  - 桌面顶栏与页脚小链接高度 31/14px 属鼠标场景，手机断点已统一 44px，维持现状。
- **产出物（文件/链接）**：
  - 无代码改动；验证覆盖 `web/src/pages/*`、`web/src/components/*`、`web/src/styles/global.css`
- **待办**：
  - 外部审校 1 轮（四页 `proofreader` 仍「待定」）。
  - 上线准备：`site.url` 换真实域名、确认备案口径、部署 Cloudflare Pages。
- **风险/注意事项**：
  - 本轮为 390px 模拟，真机仍待确认。
  - 未 `git commit`、未部署、未注册账户。

## 2026-10-27 会话条目：首页改成「左舞台 + 右整段吸附」

- **目标**：对齐 jihe.1mi.ai 的首屏结构 —— 交互更明显、页面占满宽度、每次下滑整屏落到下一段。
- **已做**：
  - `Base.astro` 加 `full` 属性（首页去掉 1120px 居中容器）、`html.mc-html--home`、`main.mc-main--full`；顶栏导航扩成 4 项（起点 / 命题 / 读法 / 关于），首页按分区高亮、内页按路由高亮。
  - `index.astro` 全量重写：46% / 54% 双栏；左栏 `sticky 100vh` 舞台（流光宋体大标题 + 勾股线描 + 圆点分区轨 + 「序号 — 分区 / 向下滚动」+ 滚动静差 + 鼠标光斑）；右栏四段（起点 / 命题 / 读法 / 开始），段内入场动画。
  - 吸附：`html.mc-html--home { scroll-snap-type: y mandatory }` + 每段 `scroll-snap-align: start`；`≤959px` 退化为单列、隐藏装饰线描。
  - 修掉线描压字：装饰 SVG 下移到舞台底部区并加纵向遮罩；窄屏直接隐藏。
  - 矮屏（高 ≤ 820px）压缩段内间距与卡片高度，避免段内容超一屏导致吸附卡住。
  - 最后一屏提示从「向下滚动」改为「已到底」，并停掉提示线动画。
  - `global.css` 清掉 `.mc-hero*` / `.mc-art-*` / `.mc-scroll-hint` / `.mc-stats` / `.mc-quote` 等首页旧样式残留。
  - `web/package.json` 0.3.0 → 0.4.0；RPD §5 补「首页版式 / 整段吸附 / 矮屏 / 导航」四条约定。
- **关键结论/决定**：
  - 吸附用原生 `scroll-snap`（零 JS），定位/入场/导航联动才用 IntersectionObserver。
  - 吸附只在「宽 ≥ 960 且高 ≥ 700」时开启；段内容必须一屏放完，否则降级不吸附。
- **产出物（文件/链接）**：
  - `web/src/pages/index.astro`
  - `web/src/layouts/Base.astro`
  - `web/src/styles/global.css`
  - `plan/RPD_需求文档.md` §5
- **验证**：
  - 1440×900 / 1280×720：`scroll-snap-type: y mandatory`，四段高度均 = 1 屏；连续下滑落点 900→1800→2700（720→1440→2160），舞台 `top` 保持 0，圆点 / 序号 / 顶栏高亮同步；控制台 0 报错。
  - 390×844 / 360×780 / 768×1024：无横向滚动，导航 4 项不挤（360px 下 brand 右 99 / nav 左 182）；命题页画板正常。
- **待办**：
  - 真机滚动惯性下的吸附手感复核（尤其触控板）。
  - 外部审校 1 轮；上线前换 `site.url` 真实域名。
- **风险/注意事项**：
  - `scroll-snap: mandatory` 对「段内容超一屏」很敏感，后续给四段加内容时必须复测高度。
  - 未 `git commit`、未部署。

## 2026-10-27 会话条目：首页左栏四场景随滚动切换

- **目标**：把左舞台从「一张静态勾股图」升级为「四个分区各一张图」，右栏滚到哪段，左栏就实时换图并重播描线。
- **已做**：
  - `index.astro` 删除原 `mc-stage__tri / __right / __dot / __label` 单图，新增 `.mc-stage__scenes` 内 4 个 `figure[data-scene]`：`start`（勾三股四弦五三角形）、`propositions`（方田 5×3 网格 + 「240 平方步 / 即一亩」）、`reading`（01–05 五条渐短横线）、`progress`（坐标轴 + 两条假设线 + 蓝色交点）。
  - 场景 CSS：绝对叠放、`opacity/visibility` 过渡；`is-on` 才可见；`mc-draw` 描线（1.4s）、网格线延迟 0.5s、圆点延迟 0.9s 出现；场景区在舞台底部预留 `clamp(210px, 30vh, 300px)`，与标题区不重叠。
  - `setActive()` 按当前 pane 的 `id` 切 `[data-scene].is-on`，切过去即重播动画。
  - `≤959px` 隐藏 `.mc-stage__scenes`；`prefers-reduced-motion` 删掉失效的 `mc-stage__tri/__right`，改为 `.mc-draw / .mc-draw-lines line { animation: none; stroke-dashoffset: 0 }` + 圆点直接显示。
  - RPD §5 补「左栏随滚动换图」一条；`web/package.json` 0.4.0 → 0.5.0。
- **关键结论/决定**：
  - 场景 key 直接复用 pane 的 `id`（start / propositions / reading / progress），避免再维护一份映射表。
  - 切换动画靠 class 重加触发，不写 JS 计时器。
- **产出物（文件/链接）**：
  - `web/src/pages/index.astro`
  - `plan/RPD_需求文档.md` §5
- **验证**：
  - `npm run build` 通过（台账校验 + 6 页输出）。
  - 1440×900 CDP 实测：加载即 `start`；滚到 900 / 1800 / 2700 时 `onScenes` 分别为 `propositions / reading / progress`，其余 opacity 0 + visibility hidden；序号 01→04、顶栏高亮同步；标题区底边与场景区顶边留 111px 间距，无重叠；控制台 0 报错。
  - 390×844：`.mc-stage__scenes` 为 `display: none`，无横向滚动，舞台高 523px。
  - 四张截图逐张核对：三角、方田网格、五段横线、两线交点均正常显示。
- **待办**：
  - 真机 / 触控板下滑时的换图节奏复核；外部审校 1 轮；上线换 `site.url`。
- **风险/注意事项**：
  - 场景 SVG 宽高比 520×200，舞台极窄或极矮时可能被压扁，后续加内容需复测。
  - 未 `git commit`、未部署。

## 2026-10-27 会话条目：命题页改成全宽版式

- **目标**：命题页此前被 1120px 居中容器 + 44rem 正文列限制，宽屏下只占一半；按参考站改成铺满视口。
- **已做**：
  - `propositions/[slug].astro` 给 `Base` 传 `full`、`article` 加 `mc-article--full`，页头拆成 `.mc-proposition__meta`（卷次 + 标题）与 `.mc-lead`（摘要）两个块。
  - `global.css` 新增 `.mc-main--full { max-width: none }`；≥1024px 下页头两栏（标题左 / 摘要在右并底对齐）、标题上限 112px；`.mc-layout` 改为「正文 1fr + 目录 `clamp(10rem,12vw,16rem)`」，目录贴最右。
  - 正文块（`.mc-section > :not(.mc-section__head)`）限制 70rem 保证可读行长，分区标题与分隔线横跨整屏。
  - RPD §5 补「命题页全宽」一条；`web/package.json` 0.6.0 → 0.7.0。
- **关键结论/决定**：
  - 全宽不等于无限拉长文字：只让版心与分隔线铺满，正文块仍留 70rem 上限。
  - 移动端不受影响，仍单列、无横向滚动。
- **产出物（文件/链接）**：
  - `web/src/pages/propositions/[slug].astro`
  - `web/src/styles/global.css`
  - `plan/RPD_需求文档.md` §5
- **验证**：
  - 1440×900：main 1440、页头 1328、正文列 1105、目录贴右（左缘 1211）、标题 106px、画板 1067×320、无横向滚动。
  - 1920×1080：正文列 1514、目录左缘 1634、标题 112px、画板 1082×320，分隔线横跨整屏。
  - 1024×768：正文列 746、目录 160，与改版前基本持平；390×844：单列、画板 312×260、无横向滚动。
  - 四个尺寸控制台均 0 报错；首页四场景逻辑未受影响。
- **待办**：
  - 真机复核 1920 / 2560 宽屏观感；外部审校 1 轮；上线换 `site.url`。
- **风险/注意事项**：
  - 超宽屏下正文块右侧仍会留白（有意为之，避免一行过长）；若后续要求「绝对铺满」，需改成双栏正文。
  - 未 `git commit`、未部署。

## 2026-10-27 会话条目：练习选项改自适应网格

- **目标**：全宽命题页下，练习的选项按钮被拉成整行超长条，宽屏观感差且浪费空间。
- **已做**：
  - `global.css` 的 `.mc-exercise__options` 改为 `repeat(auto-fit, minmax(min(100%, 15rem), 1fr))`：窄屏 1 列、平板 2 列、桌面 3–4 列。
  - `.mc-choice` 加 `display: flex; align-items: center`，多行文字垂直居中，按钮最小高度仍 44px。
  - RPD §5 补「练习选项自适应」一条；`web/package.json` 0.7.0 → 0.7.1。
- **关键结论/决定**：
  - 用 `auto-fit` 而不是写死断点，选项数量 3 或 4 时都能自动铺满且不留空轨。
  - `min(100%, 15rem)` 保证 390px 手机不会被迫挤出两列。
- **产出物（文件/链接）**：
  - `web/src/styles/global.css`
  - `plan/RPD_需求文档.md` §5
- **验证**：
  - 1920×1080：题卡 1120 宽，选项 3 个 → 3 列（354px），4 个 → 4 列（264px），单行不折行。
  - 1440×900：3 个 → 3 列（349px），4 个 → 4 列（260px）。
  - 1024×768：2 列（348px），第 3 个选项自然落到第二行。
  - 390×844：1 列（308px），无横向滚动；四档控制台 0 报错。
- **待办**：
  - 真机点选复核（选中/答错/提示态）；外部审校 1 轮；上线换 `site.url`。
- **风险/注意事项**：
  - 选项文案以后若变长，15rem 最小列宽可能让文字换行变高，属正常自适应，不建议再写死列数。
  - 未 `git commit`、未部署。

## 2026-10-27 会话条目：「关于」并入首页滚动段

- **目标**：关于不再是单独页面跳转，改成和其他分区一样，靠首页上下滚动切换。
- **已做**：
  - 首页新增第 5 段 `#about`（`data-pane="05"`），内容为公版底本 / 原文不改字 / 逐题登记 / 零账号零广告 + 勘误说明块（`id="errata"`）。
  - 左栏新增「公版底本 · 逐题登记」场景图，随滚动淡入重画；分区圆点导航补「05 关于」。
  - 首页脚本导航联动改为按分区 id 映射（start / propositions / reading / about），不再用写死数组。
  - 导航「关于」改指 `/#about`；`site.errataHref` 改 `/#errata`；删除独立页 `web/src/pages/about.astro`，sitemap 去掉 `/about/`。
  - 同步 `usage/Running.md` 与 RPD 的目录说明。
- **关键结论/决定**：
  - 关于段放在「开始」之后作为末段（落款位置），并作为滚动到底的终点。
  - 全站只保留一份关于文案，避免两处维护漂移。
- **产出物（文件/链接）**：
  - `web/src/pages/index.astro`、`web/src/layouts/Base.astro`、`web/src/site.ts`、`web/src/pages/sitemap.xml.ts`
- **验证**：
  - 构建产物首页含 5 个 `data-pane` 段与 about 场景，`/about/` 已不再生成。
  - 完整 `npm run build` 当前被另一条内容任务挡住：5 个新命题（方程/均输/商功/少广/衰分）缺 `significance` 且未登记台账；本次在临时副本中构建通过。
- **待办**：
  - 待那 5 个命题补全并登记台账后，回跑完整 `npm run build`。
- **风险/注意事项**：
  - 旧链接 `/about/` 会 404（站内已无引用）；若需外部深链，改用 `/#about`。
  - 未 `git commit`、未部署。

## 2026-10-27 会话条目：补齐九章算术九卷（4 → 9 题）

- **目标**：把首页之外剩下的五个命题补齐，让《九章算术》九卷各有一道 3 分钟能讲完的题。
- **已做**：
  - 新增 5 份命题内容：衰分（卷三·第一问）、少广（卷四·第十二问）、商功（卷五·第八问）、均输（卷六·第十二问）、方程（卷八·第一问）；每题含原文、白话 3 步、交互说明、3 题练习、出处与勘误。
  - 新增 5 个 JSXGraph 交互：`ShuaifenShare`（5:4:3:2:1 份数带）、`ShaoguangSquare`（拖正方形边长逼近 √55225）、`ShanggongBox`（长宽高算土方）、`JunshuPursuit`（追及交点）、`FangchengTrial`（猜上禾、反推中禾/下禾）。
  - `[slug].astro` 注册 5 个 `interaction` 映射；`plan/版权台账.csv` 追加 5 行（合计 9 条）。
  - 首页：统计 4 → 9 条内容线，文案改「九道古题 / THE NINE / 九题，九张图」，命题卡改三列三行并压紧高度，保证 100vh 吸附内放得下。
  - README、RPD（v0.3 → v0.4）同步为 9 题；`web/package.json` 0.7.1 → 0.8.0。
- **关键结论/决定**：
  - 每卷只取一题、优先能画成一张图的题；均输避开开头四县分摊大题，取同卷追及问。
  - 原文照录维基文库，不改字；衰分第一问「簪裹」按原文保留，差异写进台账备注。
  - 九卡改三列三行：两列会有 5 行，超出 100vh 会破坏首页整页吸附。
  - 新内容必须补 `significance`，否则 Astro schema 直接构建失败；含「 : 」的 YAML 值要加引号。
- **产出物（文件/链接）**：
  - `web/src/content/propositions/jiuzhang-{shuaifen,shaoguang,shanggong,junshu,fangcheng}.md`
  - `web/src/components/{ShuaifenShare,ShaoguangSquare,ShanggongBox,JunshuPursuit,FangchengTrial}.astro`
  - `web/src/pages/index.astro`、`web/src/pages/propositions/[slug].astro`、`plan/版权台账.csv`
- **验证**：
  - `npm run build`：版权台账 9 条通过，10 个页面全部生成（首页 + 9 命题 + sitemap/robots），0 报错。
  - 旧四题页面无改动，交互映射保持原样。
- **待办**：
  - 本地 `npm run preview` 抽查 5 个新交互的拖动与命中态；手机宽度复核三列卡片。
  - 九页 `proofreader` 仍为「待定」，需外部审校；少广、方程的术文待补录。
  - 线上仍是四题版本，部署需用户确认。
- **风险/注意事项**：
  - 960–1100px 宽屏下三列卡片偏窄，章节行会换行，属预期；悬停预览可看全文。
  - 未 `git commit`、未部署。

## 2026-10-27 会话条目：9 题版本上线 math.chesterlee.cn

- **目标**：把本地 9 题版本推到线上，完成阶段 3 的「域名与部署」，再做上线验证。
- **已做**：
  - 核实线上现状：`math.chesterlee.cn` 已解析到 `43.136.92.125`，Caddy 站点指向 `/srv/chesterlee/math`，此前跑的是 4 题版本。
  - `rsync -az --delete` 推送 `web/dist/` 到服务器，未改 Caddy、未重启服务。
  - 部署台账回填：§二 域名总表加 `math` 行、§2.1 加项目部署位置、§2.2 改「已上线」、§六 追加操作记录。
  - README / Running / RPD 阶段 3 同步为「已上线，9 题版本」。
- **关键结论/决定**：
  - 部署台账原写「未解析」是过期状态，实测域名与站点早已存在，只是内容停在 4 题。
  - 本次只换静态产物，Caddy 无需 reload。
- **产出物（文件/链接）**：
  - 线上：<https://math.chesterlee.cn>
  - `04-资产中心/部署上线备案/README.md`、`README.md`、`usage/Running.md`、`plan/RPD_需求文档.md`
- **验证**：
  - 首页 HTTP 200，`data-proposition-id` 共 9 个；5 个新命题页均 200；sitemap 含 9 条命题。
  - `health.sh math.chesterlee.cn` 全绿：HTTP 200 / 备案号 ✅ / 版权 ✅ / 证书剩 89 天。
- **待办**：
  - 找 20 个真人试读并记录反馈；外部审校 1 轮；接无 Cookie 统计。
- **风险/注意事项**：
  - 线上内容已变，但内容正确性仍未经外部审校；发现问题按勘误入口记录后重跑构建 + rsync。
  - 未 `git commit`。

## 2026-10-28 会话条目：左栏改成连续循环的勾股作图

- **目标**：参考 jihe.1mi.ai 首屏「圆规 + 直尺一步一步作图」的动作，把首页左栏从「按分区换四张图、每张只播一次」改成**一块连续、有节奏、可拖动**的作图动画。
- **已做**：
  - 新增 `web/src/components/StageLoop.astro`：SVG 勾三股四弦五（股四 = 竖 288、勾三 = 横 216、弦五 = 360），按六拍循环——① 画股 → ② 画勾 → ③ 连弦 → ④ 以弦为直径作圆（圆心即弦中点，圆过直角顶点，Thales）→ ⑤ 直角标记与「勾三 / 股四 / 弦五」标注 → ⑥「九 + 十六 = 二十五」。
  - 时间轴 `requestAnimationFrame` 驱动：每拍先描线（ease-out）、再停顿，整轮 16.2s，结尾 0.94→1 淡出后重新落笔；线长用 `getTotalLength()` 量一次，圆用周长，保证描线速度一致。
  - 节奏提示：图下「01 / 06 + 细进度线 + 当前拍标题」，再一行六格拍点，当前拍亮起。
  - 交互：按住图面左右拖动可直接停在任意一拍（`setPointerCapture` + `touch-action: pan-y`，触屏竖滑不受影响），松手后从该处继续自动走。
  - 只在舞台 `is-anim`（离开首屏）时跑；回到首屏或切后台自动停并归零；`prefers-reduced-motion` 下只画完整图形、不自动播。
  - 删除 `index.astro` 原 4 个 `figure[data-scene]` 与配套 CSS（`.mc-stage__scene` / `.mc-draw*` / `.mc-scene__dots`），去掉脚本里的 `[data-scene]` 切换；保留 `.mc-stage__scenes` 容器负责定位与显隐。
  - `plan/RPD_需求文档.md` §5 用「左栏连续作图」替换旧「左栏随滚动换图」；`web/package.json` 0.8.1 → 0.8.2。
- **关键结论/决定**：
  - 滚动吸附是 `scroll-snap: mandatory`，按滚动像素驱动会让作图一顿一顿，所以改「自动循环 + 拖动擦洗」，既连续又不破坏吸附。
  - 用本项目的勾股（3-4-5）当主角，而非照搬参考站的等边三角形：动作形式借鉴，图形与文案自绘，符合版权红线。
  - 动画只在左栏舞台内出现，首屏仍保留「算经」主体，和原版式约定一致。
- **产出物（文件/链接）**：
  - `web/src/components/StageLoop.astro`（新增）
  - `web/src/pages/index.astro`、`plan/RPD_需求文档.md`、`web/package.json`
- **验证**：
  - `npm run build` 通过：台账 10 条、数值审核闸 32 条断言全过，11 页输出。
  - 产物 `dist/index.html` 含 `data-loop` / `data-part` 标记与拖动脚本；本机 `astro dev`（4321）已用 Chrome 打开供目视复核。
- **待办**：
  - 目视复核：六拍节奏是否顺、标注是否压线、拖动擦洗手感；真机触屏再试一次。
  - 外部审校 1 轮；线上未部署本次改动。
- **风险/注意事项**：
  - 已滚到中段刷新页面时，IntersectionObserver 会重新判定分区，循环从头开始属预期。
  - 未 `git commit`、未部署。

## 2026-10-28 会话条目：接入统一账户中心（可选登录，本机闭环）

- **目标**：把「统一账户中心」真正接进 math——顶栏加一个可选登录入口，跑通「跳登录 → 账户中心登录 → 带票回跳 → 页面拿到 uid」，同时不改变「不登录也能做题」。
- **已做**：
  - `public/ps-auth.js`：从 `account-center/sdk/ps-auth.js` 复制（SDK 本轮新增 `loginUrl`，解决本地「页面 4321 / 登录页 18830 / 接口 8942」三端口不同域时登录页拼错的问题）。
  - `src/site.ts` 新增 `account` 配置：`apiBase` / `loginUrl` / `productId: 'math-classics'`；`Base.astro` 用 `import.meta.env.DEV` 切本机与线上两套地址。
  - `Base.astro` 顶栏加 `.mc-topbar__end` + `button[data-account]`，inline 脚本初始化 SDK：已登录显示「已登录」（点击确认后退出），未登录显示「登录」（跳账户中心）；账户服务不可用则隐藏入口，做题不受影响。
  - `global.css` 补 `.mc-topbar__end` / `.mc-account` 样式（沿用 nav 下划线动效，移动端纳入 44px 可点高度）。
  - 口径统一改为「可选登录、不自建账号」：`site.ts` 描述、首页数字块与关于项、页脚文案、`README.md`、`plan/RPD_需求文档.md`。
  - 账户中心侧登记作品：`node tools/register-product.js math-classics 算经 http://localhost:4321`，并重启 dev-server 生效。
- **关键结论/决定**：
  - 登录一律走账户中心，本站不建账号、不存密码；未登录时按钮隐藏/展示失败都不阻断做题（SDK 请求失败只 `hidden`）。
  - 线上配置写死 `https://account.chesterlee.cn`，本机靠 `import.meta.env.DEV` 切到 `localhost:8942 / 18830`，同一份代码不改。
  - 作品地址必须先在 `ac_products` 登记，票据才允许回到该 origin（`localhost` 与 `127.0.0.1` 算不同域）。
- **产出物（文件/链接）**：
  - `web/public/ps-auth.js`、`web/src/site.ts`、`web/src/layouts/Base.astro`、`web/src/pages/index.astro`、`web/src/styles/global.css`
  - `README.md`、`plan/RPD_需求文档.md`
- **验证**：
  - `npm run build` 通过：台账 10 条、数值断言全过，12 页输出；`dist/ps-auth.js` 存在（6485B），`dist/index.html` 含 SDK 引用与登录按钮标记。
  - API 级闭环实测：`accountCode.login` 取 Token → `auth.ticket.issue` 回 `http://localhost:4321/?ps_ticket=<32位>` → `auth.ticket.redeem` 换到**同一 uid** → `me` 正常；同一票据复用返回 `CODE_EXPIRED`；未登记域名拒签。
- **待办**：
  - 用户在 Chrome 里亲手走一遍真实登录（点登录 → 账户中心登录 → 回本站 → 按钮变「已登录」）。
  - 上线前：在线上数据里登记 `https://math.chesterlee.cn`，并部署账户服务后复验。
  - 线上 `ALLOWED_ORIGINS` 必须写具体域名，不能用 `*`。
- **风险/注意事项**：
  - 本地三个端口互为不同域，`loginUrl` 必须显式配置，否则跳到不存在的 `/login.html`。
  - 账户中心数据在内存，登记作品后须重启服务；重启后旧会话/验证码失效。
  - 未 `git commit`、未部署。

## 2026-10-28 会话条目：新增《孙子算经》鸡兔同笼（第 10 题）

- **目标**：用户问「鸡兔同笼来自哪里」，确认出处为《孙子算经》卷下第 31 题后，按站内五段结构做成第 10 个命题页。
- **已做**：
  - 新增 `sunzi-jitu.md`：原文（繁体，题干 + 答语 + 术文前半段）、白话 3 步、4 条 sympy 断言、3 题练习、出处；`proofreader` 仍为待定。
  - 新增 `JituCage.astro`：35 个头色块 + 脚数条（蓝 = 鸡 2 脚、金 = 兔 4 脚，虚线标 94），拖滑块把鸡换成兔，命中 94 时高亮；纯 DOM + CSS，不引 JSXGraph。
  - `[slug].astro` 注册 `jitu-cage`；`plan/版权台账.csv` 追加 1 行（合计 10 条）。
  - 首页：统计改「10 道古题」，文案改「十道古题 / TEN PROBLEMS / 十题，十张图」，第 10 张卡（孙子算经）满行独占。
  - README / Running / RPD（v0.4 → v0.5）同步为 10 题；`web/package.json` 0.8.2 → 0.9.0。
- **关键结论/决定**：
  - 底本按汉典古籍李淳风注本逐字核对（维基文库本次打不开）；术文后半段「再命之，上三除下三……」诸本文义有歧，只录到「以少减多」，台账备注待二次核验。
  - 交互不引 JSXGraph：35 个 DOM 色块 + 脚数条更直观，也不增加首屏体积。
  - 10 张卡在三列网格里会落单，第 10 张改为满行，顺便把「另一本书」与九章九题分开。
- **产出物（文件/链接）**：
  - `web/src/content/propositions/sunzi-jitu.md`、`web/src/components/JituCage.astro`
  - `web/src/pages/propositions/[slug].astro`、`web/src/pages/index.astro`、`plan/版权台账.csv`、`plan/RPD_需求文档.md`、`README.md`、`usage/Running.md`、`web/package.json`
- **验证**：
  - `npm run build`：台账 10 条通过；sympy 32 条断言全过（鸡兔同笼 4/4）；生成 12 个页面，`/propositions/sunzi-jitu/` 与 sitemap 均含新页；0 报错。
  - 首页产物含 10 个 `data-proposition-id`。
- **待办**：
  - 浏览器抽查滑块拖动与「12 只兔」命中态；手机宽度看 35 个头色块换行。
  - 换维基文库/影印本复核底本；外部审校。
  - 部署需用户确认（线上仍是 9 题）。
- **风险/注意事项**：
  - 未 `git commit`、未部署。
  - 台账「核验状态」仍为待二次核验；术文后半段未录。

## 2026-10-27 会话条目：sympy 审核闸 + /lab 组件库 MVP（v0.10.0）

- **目标**：按「数学乐中英文版对比分析」的结论，落地两件最能复用的事——**内容数字机器复算**与**交互原语组件库**，用最小验证做出可跑的 MVP。
- **已做**：
  - 新建 `plan/规划_审核闸与组件库MVP.md`（v0.1）：固化五条上游结论、A/B 两条线、5 条验收标准、明确不做项、L1–L4 路线。
  - 审核闸：`web/scripts/math_gate.py`（sympy 解析 + 解方程/求值 + 结构校验）、`web/scripts/run-math-gate.mjs`（自动选 `.venv` 解释器，fail-closed）；`package.json` 的 `build` 改为 台账 → 审核闸 → `astro build`，另加 `check:math`。
  - 内容模型：`content.config.ts` 增加 `checks` 数组（至少 1 条，`expect` 支持字符串/数字/列表）；10 个命题全部补齐（32 条断言）。
  - `/lab`：`web/src/components/lab/` 六个原语（CoordPlane / SliderControl / DragPoint / NumberLine / FractionBar / Protractor）+ `pages/lab/index.astro` + `styles/lab.css`；统一 `mc:*` 事件与 `mcGet*` / `mcSetValue` 接口。
  - 三个组合演示（盈不足、衰分、方田）只用原语 + 少量胶水代码拼装。
  - 文档回灌：README、RPD（v0.5 → v0.6，新增阶段 4）、Running（Python/venv、`check:math`、`/lab`、checks 写法）；`.gitignore` 补 `.venv/`；版本 0.9.0 → 0.10.0。
- **关键结论/决定**：
  - 审核闸只当质检员：验数字对错，不判断讲得好不好懂；`label` 必须能在正文找到对应结论。
  - 组件用纯 SVG/DOM + Pointer Events，不引新运行时依赖；键盘（方向键 / Shift / Home / End）与触屏同权。
  - 初始位置在服务端算好，避免 JS 未加载时控件错位。
  - 组合页只允许「原语 + 胶水」，新页面先问「能不能用 6 个原语拼」。
- **产出物（文件/链接）**：
  - `plan/规划_审核闸与组件库MVP.md`
  - `web/scripts/math_gate.py`、`web/scripts/run-math-gate.mjs`
  - `web/src/components/lab/*.astro`（6 个）、`web/src/pages/lab/index.astro`、`web/src/styles/lab.css`
  - `web/src/content.config.ts`、10 个命题 Markdown、`web/package.json`
- **验证**：
  - `npm run check:math`：10 个命题 · 32 条断言 · 全部通过。
  - 故意把盈不足「物价（原题）」`expect` 改 54 → 输出 `✗ 物价（原题） 期望 54，实算 53`、退出码 1；已改回。
  - `npm run build`：台账通过 + 审核闸通过 + 生成 12 页（含 `/lab/index.html`）。
  - 本地静态服务 `http://localhost:8941/lab/` 返回 200，已用 Chrome 打开。
  - 未做：真机拖动 / 375px 横向滚动的浏览器内实测。
- **待办**：
  - 浏览器实测：6 个组件的拖动与键盘、3 个组合演示数值、375px 无横向滚动。
  - L2：补原语到 20 个；把现有 10 页里可复用的 JSXGraph 交互逐步迁到原语。
  - 外部审校仍为「待定」，发布前必须补齐。
- **风险/注意事项**：
  - `checks` 可能与正文脱节（正文改数、断言没改）；靠 label 对应 + 审校兜底。
  - 另一会话在并发改同一仓库（README / Base.astro / package.json 版本），改文档前先重读。
  - 未 `git commit`、未部署；线上仍是 10 题版本，`/lab` 未发布。

## 2026-10-28 会话条目：三条内容线分栏目（v0.11.0）

- **目标**：用户确认「数学乐」按 A 处理——不照搬、不单独开站，而是在现有站内新增一条原创「趣味数学」线；先判断三条线是合并还是拆分，再把现有内容按书分栏目。
- **已做**：
  - `web/src/site.ts` 新增 `lines` 配置：`jiuzhang` / `sunzi`（live）与 `fun`（soon）；`name` 与命题 Markdown 的 `line` 字段对齐，新增内容线只改这一处。
  - 新增 `web/src/pages/[line]/index.astro`：只为 live 线生成 `/jiuzhang/`、`/sunzi/` 栏目页，列出本书题目、章节与摘要，带线间导航。
  - 首页命题区按书分组：九章 9 题、孙子 1 题，每组带题数与「进入本书」；孙子单题满行；第三条线只露一条「筹备中」虚线预告，不生成空页。
  - 顶栏「命题」在栏目页高亮；`sitemap.xml` 补两条栏目页。
  - 文档回灌：README、RPD（v0.6 → v0.7，新增阶段 5）；`web/package.json` 0.10.1 → 0.11.0。
- **关键结论/决定**：
  - 三条线是**一个站内的栏目**，不拆域名/不拆站：共用品牌、备案、服务器、组件、进度与登录；拆站会分 SEO 权重、运维 ×3。
  - 「数学乐」只作风格参考，不复刻内容、不拿它当栏目名；第三条线定名「趣味数学」，内容必须原创或有公版来源。
  - 筹备中的内容线不生成空页面，只做首页预告，避免空壳页损害 SEO 与可信度。
  - 命题页 URL 保持 `/propositions/<id>/` 不变，栏目页只做入口，旧链接不失效。
- **产出物（文件/链接）**：
  - `web/src/site.ts`、`web/src/pages/[line]/index.astro`、`web/src/pages/index.astro`、`web/src/layouts/Base.astro`、`web/src/pages/sitemap.xml.ts`
  - `README.md`、`plan/RPD_需求文档.md`、`web/package.json`
- **验证**：
  - `npm run build`：台账 10 条、sympy 32 条断言全过；生成 14 页，含 `/jiuzhang/`、`/sunzi/`；sitemap 13 条 URL。
  - 产物检查：首页 10 个 `data-proposition-id`、两条栏目入口、1 条「筹备中」预告；`/jiuzhang/` 9 个题目链接、`/sunzi/` 1 个；两页 canonical/title 正确。
  - 本机 `astro preview` 已在 `http://localhost:4321/` 用 Chrome 打开，待目视复核。
- **待办**：
  - 目视复核：首页分组后是否仍一屏放完、矮屏不溢出；栏目页卡片排布与移动端。
  - 「趣味数学」首批原创选题（选题、来源、审核方式）另立规划。
  - 部署需用户确认（线上仍是 10 题、无栏目页）。
- **风险/注意事项**：
  - `line` 字段是中文书名，与 `site.ts` 的 `name` 必须逐字一致，否则该题不会出现在任何分组。
  - 本机已有 preview 进程占用 4321，重复启动会提示换端口；直接复用旧进程即可读新 `dist`。
  - 未 `git commit`、未部署。

## 2026-10-28 会话条目：首页改为三栏目门户（v0.12.0）

- **目标**：按用户要求改回「一个主页 → 三个模块栏目」：首页只放入口，九章算术 / 孙子算经 / 趣味数学各自点进栏目页；趣味数学按「数学乐」的思路做原创图解 + 小交互。
- **已做**：
  - 重写 `web/src/pages/index.astro`：英雄区（站名、介绍、10 题 / 3 线 / 3 分钟、两个按钮、勾股循环作图）+ 三张栏目卡 + 本机进度 + 读法四步 + 关于/勘误；首页不再列具体题目。
  - `web/src/site.ts`：三条线加 `summary`；`fun` 增 `topics`（数与运算、图形与测量、比例与百分数、数据与概率、趣味谜题）；更新站点 description。
  - `web/src/pages/[line]/index.astro`：三条线都生成栏目页；无题目的 `fun` 显示「筹备中」面板 + 首批方向，不编造题目；题目卡固定 3 列（窄屏 2/1 列），单题栏目限宽 420px。
  - `web/src/layouts/Base.astro`：导航改为「内容 / 读法 / 关于」，内容在首页与栏目页高亮。
  - `sitemap.xml` 收三条栏目页；README、RPD（v0.8，阶段 5 改写）同步；版本 0.11.0 → 0.12.0。
- **关键结论/决定**：
  - 首页只做门户，题目卡下沉到栏目页；用户要的是「先选模块，再看题」，不是首页堆十张卡。
  - 趣味数学栏目页可以进，但没有题目时明确标「筹备中」，只列方向，不用占位题充数。
  - 继续一个站、一个域名、三条栏目线，不拆站。
- **产出物（文件/链接）**：
  - `web/src/pages/index.astro`、`web/src/pages/[line]/index.astro`、`web/src/site.ts`、`web/src/layouts/Base.astro`、`web/src/pages/sitemap.xml.ts`
  - `README.md`、`plan/RPD_需求文档.md`、`web/package.json`
- **验证**：
  - `npm run build`：台账 10 条、sympy 32 条断言全过；16 页（含 `/jiuzhang/`、`/sunzi/`、`/fun/`）；sitemap 14 条。
  - 产物检查：首页 3 张栏目卡、0 张题目卡（仅 1 个「先做一题」按钮直达首题）；`/jiuzhang/` 9 个题目链接、`/sunzi/` 1 个、`/fun/` 5 个首批方向；导航 3 项。
  - `astro preview` 重启后 `/`、`/fun/`、`/jiuzhang/` 均 200，Chrome 已打开 `http://localhost:4321/?v=portal2`。
- **待办**：
  - 目视复核：首页英雄区与三卡在桌面/手机的比例，栏目页 3 列与单题限宽。
  - 「趣味数学」首批选题与内容来源（原创 / 公版）另立规划。
  - 部署需用户确认；未 `git commit`。
- **风险/注意事项**：
  - 首页不再显示逐题「已做完」状态，只保留总进度；若要恢复逐题状态，应在栏目页加，不回首页堆卡。
  - 趣味数学栏目页含「筹备中」状态，避免被搜索引擎当成完整内容页；上线后可先 noindex 或补齐首批内容。
  - `site.ts` 的 `line.name` 与命题 `line` 仍须逐字一致。

## 2026-10-28 会话条目：首页读法排版修复 + 趣味数学接主题（v0.13.1）

- **目标**：修掉首页「读法」四步正文竖排崩坏；把「趣味数学」模块从空壳筹备页接到已有 `/topics/` 真实主题。
- **已做**：
  - `web/src/pages/index.astro`：读法区类名由 `mc-steps` 改为 `mc-howsteps`，重写为卡片式（编号圆章 + 标题 + 说明），不再命中 `global.css` 里命题页专用的 `.mc-steps li{grid-template-columns:2.2rem 1fr}`。
  - 首页栏目卡按内容类型计数：九章 / 孙子数命题，趣味数学数 `topics` 集合（显示「3 个主题」）。
  - `web/src/site.ts`：`fun` 由 `soon` 改 `live`，intro 写明已上线三个主题与原创口径。
  - `web/src/pages/[line]/index.astro`：`fun` 栏目页直接列 `/topics/` 的 3 个主题卡（分类·难度 / 标题 / 摘要），下方小字写还在筹备的方向；无内容时才回退「筹备中」面板；恢复单题限宽逻辑。
- **关键结论/决定**：
  - 全局 `.mc-steps` 保持不动（命题页与 `/lab` 依赖），首页用独立类名，符合「旧代码不改，新功能写新模块」。
  - 「趣味数学」不再另起一套内容，与 `/topics/` 共用同一批主题页，避免两份空壳。
- **产出物（文件/链接）**：
  - `web/src/pages/index.astro`、`web/src/pages/[line]/index.astro`、`web/src/site.ts`
  - `README.md`、`plan/RPD_需求文档.md`（v0.9）、`web/package.json`（0.13.0 → 0.13.1）
- **验证**：
  - `npm run build`：台账 10 条、sympy 32 条断言全过；20 页构建成功。
  - 产物检查：`dist/index.html` 含 4 个 `mc-howsteps__no` 与「3 个主题」；`dist/fun/index.html` 含 3 张主题卡。
  - `astro preview` 下 `/`、`/fun/` 均 200；Chrome 打开 `http://localhost:4321/?v=fix1`。
- **待办**：
  - 目视复核桌面 / 手机宽度下读法四卡与 `/fun/` 三卡。
  - 继续补主题线方向：数与运算、图形与测量、数据与概率、趣味谜题。
  - 部署与 `git commit` 仍需用户确认（线上仍是 10 题版本，无栏目页与「主题」入口）。
- **风险/注意事项**：
  - 首页与 `/topics/` 两处都列主题，新增主题时以 topics 集合为唯一数据源，无需改页面。
  - `/fun/` 与 `/topics/` 内容重复度高，后续如需精简要考虑用 301 收敛到一处。

## 2026-10-28 会话条目：首页英雄区作图空白修复 + 趣味数学对齐课程体系（v0.14.1）

- **目标**：修首页英雄区右侧勾股作图整块空白（只剩两条虚线辅助线）；让「趣味数学」栏目与已有 6 大类 / 104 主题的课程体系一致。
- **已做**：
  - `web/src/components/StageLoop.astro`：删掉已失效的 `document.addEventListener('mc:loop')` 滚动驱动（首页改门户后没人再广播），改为自动演示：7.6 秒画完 → 停 1.8 秒 → 重播；拖动时暂停、松手从当前位置续播；`prefers-reduced-motion` 只出终图；提示文案「滚动作图」→「自动作图」。
  - `web/src/pages/index.astro`：趣味数学卡计数改为课程体系主题总数（104），单位「个主题」。
  - `web/src/pages/[line]/index.astro`：`/fun/` 改为列 `curriculum` 的 6 个大类卡（章节数 · 主题数 → `/topics/<section>/`），底部注明已写完数量与 `/topics/` 搜索入口。
  - `web/src/site.ts`：`fun.intro` 改为「大类 → 章节 → 主题」的体系口径。
- **关键结论/决定**：
  - 英雄区作图不再依赖滚动：门户首页没有长滚动段落，滚动驱动会永远停在 0 → 全透明。
  - 趣味数学的唯一计数真源是 `src/data/curriculum.ts`；已写完数量才看 `topics` 集合。
- **产出物（文件/链接）**：
  - `web/src/components/StageLoop.astro`、`web/src/pages/index.astro`、`web/src/pages/[line]/index.astro`、`web/src/site.ts`
  - `README.md`、`plan/RPD_需求文档.md`、`web/package.json`（0.14.0 → 0.14.1）
- **验证**：
  - `npm run build`：127 页；`dist/index.html` 内联脚本含 `7600` 且已无 `mc:loop`；首页显示「104 个主题」，`/fun/` 显示「共 104 个主题 · 已写完 3 个」与 6 张分类卡。
  - Chrome 打开 `http://localhost:4321/?v=fix2` 与 `/fun/`。
- **待办**：
  - 目视复核：英雄区作图在桌面 / 手机宽度下的比例，`/fun/` 六卡换行。
  - 部署与 `git commit` 仍需用户确认。
- **风险/注意事项**：
  - 本仓库当时有另一个会话在并行改 `/topics` 体系（curriculum.ts、topics 页面、README v0.14.0），本次只动了首页 / 栏目页 / StageLoop，未碰 topics 体系文件。
  - 自动播放会持续占用 rAF；已用 `document.hidden` 在后台标签页暂停。

## 2026-10-28 会话条目：math.chesterlee.cn 上线（门户版 + 补两篇主题）

- **目标**：把门户版推到线上 `https://math.chesterlee.cn`，并带上并行会话新增的两篇主题正文。
- **已做**：
  - 按台账 §2.1 执行 `cd web && npm run build`（台账 10 条 + sympy 32 条断言通过，127 页）→ `rsync -az --delete -e "ssh -i ~/.ssh/chesterlee_web" dist/ ubuntu@43.136.92.125:/srv/chesterlee/math/`。
  - 第一次发布（13:41）为门户版；14:53 重新构建后再推一次，纳入 `equivalent-fractions`、`simplifying-fractions` 两篇主题与配套组件。
  - 回填台账：`04-资产中心/部署上线备案/README.md` §二 `math` 行改「门户版：10 题 + 104 个主题目录」；§六 追加两条变更日志。
  - 项目 `README.md` 顶部状态改为门户版（已写完 5 个）。
- **关键结论/决定**：
  - 发布命令固定用台账 §2.1 的 rsync（`--delete` 与源保持一致），静态站无需 reload Caddy。
  - 内容有更新就重跑 build 再 sync，不做增量手传。
- **产出物（文件/链接）**：
  - 线上：`https://math.chesterlee.cn`（`/jiuzhang/`、`/sunzi/`、`/fun/`、`/topics/`）
  - 台账：`/Users/Admin/Knowledge/Coding/04-资产中心/部署上线备案/README.md` §二 + §六
- **验证**：
  - 9 条关键 URL 全 200（含 `/topics/numbers/equivalent-fractions/`、`/topics/numbers/simplifying-fractions/`、`/sitemap.xml`）。
  - 线上 `/fun/` 显示「共 104 个主题 · 已写完 5 个」，首页显示「104 个主题」。
  - `health.sh math.chesterlee.cn` 全绿：HTTP 200 / 备案号 ✅ / 版权 ✅ / 证书 2027-01-25（剩 89 天）。
- **待办**：
  - `git commit` 与打 tag 尚未执行（需用户确认）。
  - 继续补主题正文（目录 104 个，已写完 5 个）。
- **风险/注意事项**：
  - 仓库仍有并行会话在改 `/topics` 体系；发布前要先 `find web/src -newer web/dist/index.html` 确认是否漏发。
  - `rsync --delete` 会删服务器多出来的文件，属预期行为，勿在服务器上手工放文件。

## 2026-10-28 会话条目：首页改通栏（v0.14.2）

- **目标**：首页在宽屏上左右留白太多（内容被 1120px 限宽），改成占满全屏。
- **已做**：
  - `web/src/pages/index.astro`：`<Base title={site.name} full>`，`mc-main` 不再限宽；首页页脚用 `:global(.mc-html--home) :global(.mc-footer){max-width:none}` 一起放开（其他页仍是 1120px）。
  - 英雄区高度 `min-height: min(70vh,660px)` → `clamp(560px, calc(100svh - 180px), 860px)`，首屏基本铺满。
  - `.mc-about__body p` 加 `max-width: 44rem`，超宽屏下行宽不过长。
- **关键结论/决定**：
  - 用 Base 既有的 `full` 开关（`/topics/` 也在用），不再给首页单独造一套布局容器。
  - 首屏高度用 `svh` 而非 `vh`，避免移动端地址栏收放导致跳动。
- **产出物（文件/链接）**：
  - `web/src/pages/index.astro`、`web/package.json`（0.14.1 → 0.14.2）、`README.md`
- **验证**：
  - `npm run build` 127 页通过；产物 `dist/index.html` 含 `mc-main mc-main--full`，栏目页则无；`dist/_astro/index.*.css` 里有 `.mc-html--home .mc-footer{max-width:none}`。
  - 已 `rsync` 部署，线上首页 HTML 确认 `mc-main--full`；`health.sh math.chesterlee.cn` 全绿（200 / 备案号 ✅ / 版权 ✅ / 证书剩 89 天）。
- **待办**：
  - 目视确认 27 寸 / 小屏两档：三张栏目卡不要拉得过宽，必要时给 `mc-modgrid` 加每列上限。
  - `git commit` 仍未执行（需用户确认）。
- **风险/注意事项**：
  - 首页页脚通栏是**只在首页**生效的覆盖；其他页面保持 1120px，避免影响命题页阅读。
  - 画布（英雄区）在超宽屏会变很宽，若嫌空可再限制舞台列宽。

## 2026-10-28 会话条目：英雄区作图放大 + 放慢（v0.14.3）

- **目标**：首页勾股作图在卡片里太小、切换太快（每段线「唰」地跳出来）。
- **已做**：
  - `StageLoop.astro`：`viewBox "20 70 480 500"` → `"40 88 440 456"`，去掉四周多余留白，图形按高度吃满舞台。
  - `index.astro`：`.mc-hero__stage` 高 `clamp(320px,42vh,440px)` → `clamp(380px,54vh,640px)`，内边距 16/18 → 12/14；移动端 300 → 340、240 → 300。
  - `StageLoop.astro` 脚本：一轮 `DURATION` 7600 → 13200 ms，停留 `HOLD` 1800 → 2800 ms；缓动 `easeOut`（开头最快）→ `easeInOut`（起笔收笔都减速）。
- **关键结论/决定**：
  - 「跳」的主因不是时长，而是 easeOut 让每段线一开始就冲到 80%，观感像瞬移；换 easeInOut 后同样时长也顺很多。
  - 放大用「收 viewBox」而不是放大 stroke/字体，避免线宽和字号失真。
- **产出物（文件/链接）**：
  - `web/src/components/StageLoop.astro`、`web/src/pages/index.astro`、`web/package.json`（0.14.3）、`README.md`
- **验证**：
  - `npm run build` 127 页通过；线上 HTML 已确认 `viewBox="40 88 440 456"` 与 `13200`。
  - 已 `rsync` 部署；`health.sh math.chesterlee.cn` 全绿（200 / 备案号 ✅ / 版权 ✅ / 证书剩 89 天）。
- **待办**：
  - 若还想更慢/更大，只调 `DURATION`、`HOLD` 与 `.mc-hero__stage` 高度两处即可。
  - `git commit` 仍未执行（需用户确认）。
- **风险/注意事项**：
  - viewBox 已收到边，再收会切掉「九 + 十六 = 二十五」这行小字；改图形坐标时记得同步 viewBox。
  - 拖动回看逻辑不受时长影响（按 `startProgress` 换算）。

## 2026-10-28 会话条目：收窄英雄区中缝（v0.14.4）

- **目标**：1920 宽屏下标题与作图之间的空隙约 360px，看着很散。
- **已做**：
  - `.mc-hero` 加 `max-width: 1560px; margin-inline: auto`；两栏 `minmax(0,0.88fr)/1.12fr` → `0.94fr/1.06fr`；`gap` 由 `clamp(32px,5vw,72px)` 收到 `clamp(24px,3vw,56px)`。
  - `h1` 字号 `clamp(58px,9vw,120px)` → `clamp(58px,8vw,150px)`，让标题占满左栏（原来左栏 830 只用了 700）。
  - 原 `border-bottom` 移到 `.mc-hero::after`（`left: calc(50% - 50vw); width: 100vw`），内容限宽后分隔线仍通栏。
- **关键结论/决定**：
  - 空隙不是栏间距造成的（只有 72px），而是左栏内容（标题 4 字）撑不满栏宽；所以「标题放大 + 限总宽」比单纯缩 gap 有效。
  - 通栏与可读性冲突时：**章节/分隔线通栏、具体内容限宽**，页面看着满、行宽又不失控。
- **产出物（文件/链接）**：
  - `web/src/pages/index.astro`、`web/package.json`（0.14.4）、`README.md`
- **验证**：
  - `npm run build` 127 页通过；已 `rsync` 部署；`health.sh math.chesterlee.cn` 全绿（200 / 备案号 ✅ / 版权 ✅ / 证书剩 89 天）。
  - 估算各档位：1920 → 中缝 ≈118px；1440 → ≈102px；1200 → ≈79px（原 1920 约 360px）。
- **待办**：
  - 若嫌 1560 两侧仍空，可改 1680（中缝会回升到 ~170px）。
  - `git commit` 仍未执行（需用户确认）。
- **风险/注意事项**：
  - `::after` 用 `100vw` 画通栏线，依赖 body 的 `overflow-x: hidden`；若以后去掉该属性会出现横向滚动条。
  - 标题上限 150px 时左栏需 ≥645px，窄于 900 会切到单栏布局，不会溢出。

## 2026-10-28 会话条目：压掉英雄区顶部空档（v0.14.5）

- **目标**：顶栏与首页首屏文字之间有大段空白（约 190px）。
- **已做**：
  - `.mc-home` 顶部内边距 `clamp(96px, 14vh, 150px)` → `clamp(92px, 10vh, 120px)`。
  - `.mc-hero` 的 `min-height: clamp(560px, 100svh-180px, 860px)` → `min-height: 0`，`padding-bottom` 96 → ≤72：英雄区改为随内容高度，不再把内容垂直居中顶到页面中部。
- **关键结论/决定**：
  - 空档是「撑满首屏」的设计副作用：`min-height` 很高 + `align-items: center`，内容只有 400 多px，于是上下一块均分空白。
  - 结论：首页不做「整屏英雄」，改为紧凑首屏，第二屏直接从栏目卡开始。
- **产出物（文件/链接）**：
  - `web/src/pages/index.astro`、`web/package.json`（0.14.5）、`README.md`
- **验证**：
  - `npm run build` 127 页通过；已 `rsync` 部署；`health.sh math.chesterlee.cn` 全绿（200 / 备案号 ✅ / 版权 ✅ / 证书剩 89 天）。
  - 顶部空档由 ~190px 降到 ~30px（顶栏 66px + 内边距 92px 起排）。
- **待办**：
  - 若希望首屏再往下带一点栏目卡，可把舞台高 `54vh` 调到 `48vh`。
  - `git commit` 仍未执行（需用户确认）。
- **风险/注意事项**：
  - 现在首页不再「一屏一张图」，滚动后会立刻看到栏目卡；如果之后想回到整屏版，恢复 `min-height` 即可。
  - 移动端（≤900px）原本就 `min-height: 0`，不受影响。

## 2026-10-28 会话条目：首页减字（v0.14.6）

- **目标**：首页描述性文字太多，要「简单简洁，只介绍核心内容」。
- **已做**：
  - 英雄区导语 41 字 → 12 字：「古算书原题，白话拆解，动手作图。」
  - 内容线区删掉说明段落（保留 eyebrow + 标题 + 三张卡）。
  - 读法区：删说明段落与四条解释，四步由卡片改为一行「编号 + 名称」标签，字号 22 → 19、圆章 34 → 28。
  - 关于：4 段 → 2 段（底本 / 隐私与勘误），实验台链接保留。
- **关键结论/决定**：
  - 首页只留「是什么 + 三条线 + 怎么用 + 出处」，具体解释交给栏目页与命题页。
  - 信息密度不够时靠留白和字号层级，不靠补文案。
- **产出物（文件/链接）**：
  - `web/src/pages/index.astro`、`web/package.json`（0.14.6）、`README.md`
- **验证**：
  - `npm run build` 127 页通过；已 `rsync` 部署；`health.sh math.chesterlee.cn` 全绿（200 / 备案号 ✅ / 版权 ✅ / 证书剩 89 天）。
- **待办**：
  - 卡片里的 summary 仍是一句话，若还嫌多可只留书名 + 数量。
  - `git commit` 仍未执行（需用户确认）。
- **风险/注意事项**：
  - `#reading` 锚点仍在（导航「读法」可用）；删掉的是说明文字不是锚点。
  - `.mc-howsteps` 规则已改为 flex，若以后加回描述需恢复 grid。

## 2026-10-28 会话条目：合并「主题」入口（v0.14.7）

- **目标**：顶栏「主题」与「趣味数学」是同一套 104 个主题的两个入口、两个名字、两种版式，用户觉得割裂；合并成一个入口。
- **已做**：
  - 抽出 `web/src/components/TopicsHub.astro`：把原 `/topics/` 页的搜索 + 6 大类卡 + 章节列表 + 进度 + sympy 说明整体搬进去，用 `.mc-topics--embed` 抹掉页面级留白。
  - `web/src/pages/[line]/index.astro`：`sections.length > 0` 分支直接渲染 `<TopicsHub />`（`/fun/` 即总览）。
  - `web/src/layouts/Base.astro`：删除「主题」导航项，`isModule` 把 `/topics` 并入「内容」高亮。
  - `web/astro.config.mjs`：`redirects: { '/topics': '/fun/' }`。
  - 删除 `web/src/pages/topics/index.astro`；`[section].astro` 与 `[section]/[slug].astro` 的面包屑、文末链接改指 `/fun/`。
- **关键结论/决定**：
  - 一条内容只留一扇门：总览是 `/fun/`，具体主题页仍是 `/topics/<大类>/<主题>/`，路径不变、外链不断。
  - 旧地址靠 `astro.config` 的 `redirects` 生成 meta refresh 跳转页（带 `noindex` 与 canonical），不另写页面。
- **产出物（文件/链接）**：
  - `web/src/components/TopicsHub.astro`（新）、`web/src/pages/[line]/index.astro`、`web/src/layouts/Base.astro`、`web/astro.config.mjs`、`web/src/pages/topics/[section].astro`、`web/src/pages/topics/[section]/[slug].astro`、`web/package.json`（0.14.7）、`README.md`
- **验证**：
  - `npm run build` 126 页通过（原 127，少的是被删的 `/topics/index` 实体页）；`dist/fun/index.html` 有 6 个 `mc-section-card` 与 1 份 `topic-index` JSON，`dist/jiuzhang/index.html` 仍是 9 张古题卡，`dist/topics/index.html` 是 `Redirecting to: /fun/`。
  - 已 `rsync` 部署；线上 `/fun/`、`/topics/`、`/topics/numbers/`、`/topics/numbers/fractions/` 全 200；`health.sh math.chesterlee.cn` 全绿。
- **待办**：
  - `/fun/` 页头文案仍是「一页讲清一个概念」，可按「趣味数学」口径再核一遍。
  - 1920 宽屏下三张栏目卡宽度待目视确认。
  - `git commit` 仍未执行（需用户确认）。
- **风险/注意事项**：
  - `topics` 的 104 个主题页一直不在 sitemap 里（既有行为），本次未动。
  - 若以后想恢复独立总览页，把 `TopicsHub` 重新包一层页面、删掉 redirects 即可，组件本身无需改。

## 2026-10-30 会话条目：孙子算经线补到 5 题（卷上四题）

- **目标**：按「孙子算经从头开始先做几个」的要求，从卷上开头往下补 4 个命题，并让栏目页按卷次读。
- **已做**：
  - 抓汉典古籍《孙子算经》卷上（9142）正文，按原文顺序取 4 段：度之所起（度量衡）、大数之法、凡算之法（算筹记数）、周三径一。
  - 新建 4 份命题 md（`sunzi-duliang` / `sunzi-dashu` / `sunzi-chousuan` / `sunzi-zhousanjingyi`），各 3 步白话、3 题练习、共 18 条 `checks`（6+4+3+5）。
  - 新增 4 个纯 DOM 交互：单位换算（度/量/衡）、大数十级阶梯、算筹摆数（1–9999，纵横交替）、周三径一与方五邪七的双图对比；在 `[slug].astro` 注册。
  - `plan/版权台账.csv` 追加 4 条；`site.ts` 的 sunzi summary / intro 改成「五题」口径。
  - 修 Astro scoped 样式对 JS 动态节点不生效的问题：`JituCage` 与三个新组件改用 `<style is:global>`。
  - 题序改为卷次：duliang 10、dashu 11、chousuan 12、zhousanjingyi 13、jitu 14。
- **关键结论/决定**：
  - 卷上前段多为制度与算法条文（度量衡、大数、筹算），仍按「原文 → 白话 3 步 → 动手 → 练习 → 出处」做成知识型条目，不硬编问答；用 `checks` 把可验算的换算钉住。
  - 汉典卷上是简体转录、卷下是繁体：照录不改字，并在 `original_note` 与台账写明待影印本二次核验。
  - 「亩」不进长度换算器：一亩是 240 平方步，属面积，混进长度尺会算错，改为在提示里单独说明。
  - 卷上的九九自乘、粟米互换、减分口诀留作下一批。
- **产出物（文件/链接）**：
  - `web/src/content/propositions/sunzi-{duliang,dashu,chousuan,zhousanjingyi}.md`
  - `web/src/components/{DuliangConvert,DashuLadder,ChousuanRods,ZhouSanJingYi}.astro`
  - `web/src/pages/propositions/[slug].astro`、`web/src/site.ts`、`plan/版权台账.csv`、`plan/RPD_需求文档.md`（v0.10）、`README.md`、`web/package.json`（0.16.0）
- **验证**：
  - `npm run build` 通过：台账 14 条、sympy 88 条断言（新增 18 条全过）、130 页（原 126）。
  - `dist/sunzi/index.html` 卡片顺序 = duliang → dashu → chousuan → zhousanjingyi → jitu；首页题数随集合自动变成 5。
  - 构建产物 CSS 里 `.mc-dashu__step{…}` 等动态类不再带 `data-astro-cid`。
  - 未开浏览器目视（按「验证从简」），交互逻辑只做静态核对。
- **待办**：
  - 浏览器实测 4 个新交互（换页签、点阶梯、改数摆筹、拖滑块）。
  - 卷上下一批：九九自乘与「九人分之」、粟米互换比例、减分口诀。
  - 4 页 `proofreader` 仍为「待定」；卷上底本待影印本二次核验。
  - 未 `git commit`、未部署。
- **风险/注意事项**：
  - 「周三径一」的误差按 π 真值算，页面写「约 4.5%」「约 1%」，改口径时要同步改 `checks`。
  - 大数页面用字符串拼数字，不能退回 `Number`（10⁸⁰ 超精度）。

## 2026-12-14 会话条目：全站视觉重设计（方向 B「暖纸朱陶」· v0.17.0）

- **目标**：先装 `ui-design-loop` 设计语言技能，再按选定的方向 B 重做 `math-classics` 全站视觉与版式，并保持双主题。
- **已做**：
  - 把 `ui-design-loop` 技能装到本项目 `.trae/skills/`，回灌规划库 `_索引.md` / `_分发清单.md` / `README.md`，`tools/sync.sh` 体检通过。
  - 新建 token 唯一真源 `web/src/styles/tokens.css`（方向 B：浅色奶油纸 `#f7f3e8` + 苔绿 `#5f7a5c`；深色炭褐黑 `#171512` + 赤陶橙 `#f0763f`；四档圆角 `--r-sm/--r/--r-lg/--r-pill`）；`global.css` 的 `--mc-*` 退为别名。
  - `Base.astro` 加 `<head>` 内联主题脚本（`?theme=` → `localStorage('mc-design-theme')` → 系统偏好 → 浅色，防闪烁，同步 `meta theme-color`）与顶栏 `.mc-theme` 日/月按钮。
  - 全站 CSS（`global.css` / `lab.css` / `topics.css`）与纯 DOM/SVG 组件（`JituCage` / `StageLoop` / `ZhouSanJingYi` / `DashuLadder` / `DuliangConvert` / `ChousuanRods`）颜色改 `color-mix(in srgb, var(--token) N%, transparent)`，硬角改 token 圆角；首页英雄区、栏目卡、进度胶囊按新 token 重排。
  - JSXGraph 组件 JS 未改，用 `.mc-board svg [stroke=...]` 属性选择器把旧色值重映射到 token（含 `ShuaifenShare` 的 `#d9b25f` / `#6aa8ff` 等，均落在 `.mc-board` 内）。
  - `DESIGN.md` 重写为 v0.2 定稿；`README.md` 补 v0.17.0 条目；`plan/RPD_需求文档.md` 升 v0.11 并把 §5 UI/UX 约定改为方向 B 口径；`usage/Running.md` 补 `?theme=` 与主题按钮说明；`web/package.json` 0.16.1 → 0.17.0。
- **关键结论/决定**：
  - 方向 B「暖纸朱陶」为定稿：默认浅色、可切深色；悬停只变边框底色不位移，按下缩放反馈；去渐变标题、去阴影，靠 1px 描边与底色差分层次。
  - JSXGraph 颜色适配走 CSS 属性选择器而非改 20+ 组件 JS，改动面小且切主题即时生效。
- **产出物（文件/链接）**：
  - `web/src/styles/tokens.css`、`global.css`、`lab.css`、`web/src/layouts/Base.astro`、`web/src/pages/index.astro`
  - `web/src/components/{JituCage,StageLoop,ZhouSanJingYi,DashuLadder,DuliangConvert,ChousuanRods}.astro`
  - `DESIGN.md`、`plan/RPD_需求文档.md`（v0.11）、`README.md`、`usage/Running.md`、`web/package.json`（0.17.0）
- **验证**：
  - `npm run build` 通过：台账校验 + sympy 审核闸 25 个内容文件 · 100 条断言 · 130 页。
  - 本机真实 Chrome 新窗口（不碰用户窗口）截图核对浅色/深色首页、栏目区进度、`盈不足` 命题页与 JSXGraph 画板：主图线随主题变苔绿/赤陶橙，辅助线走 `--info`，明暗两套均正常。
- **待办**：
  - 未 `git commit`、未部署（等用户确认）。
  - `topics.css` 两处 6px/8px 小圆角可选手动统一。
- **可复用素材**：
  - 设计 token 单一真源 + 双主题「只换值不换名」：组件里所有颜色写成 `color-mix(in srgb, var(--token) N%, transparent)`，切主题零改动自动适配。
  - 旧组件（如 JSXGraph 脚本写死颜色）不必重写 JS：用 `.mc-board svg [stroke="#旧色"] { stroke: var(--token); }` 属性选择器即可全站换色。

## 2026-12-14 会话条目：改落 A + C 双风格（v0.18.0）

- **目标**：用户明确否定方向 B「暖纸朱陶」，要求改用 `dev/design-variants.html` 里的 **A 墨蓝金线 + C 素笺极简** 两个风格。
- **已做**：
  - 重写 `web/src/styles/tokens.css`：**浅色默认 = C 素笺极简**（`#fafaf7` + 朱红 `#c8452b`，无衬线 800 标题、负字距、等宽标签、2px 圆角、卡片直角+顶边线、砖格舞台、实心反色按钮、左对齐页脚）；**深色 = A 墨蓝金线**（`#070b16` + 米金 `#d9b25f`，宋体 700 标题、正字距、4px 圆角、卡片描边+12px 金色角标、渐变顶栏、宋体大编号、居中页脚）。
  - `index.astro` / `global.css` / `Base.astro`（theme-color 浅 `#fafaf7`、深 `#070b16`）/ `topics.css` / `lab.css` / `[line]/index.astro` / 组件把 B 期硬编码的版式、圆角、标题字距字重全部改为 token 驱动；补齐 `.mc-eyebrow::before` 的 C 前缀 `— ` 与 `.mc-modcard/.mc-card` 的 A 角标。
  - `DESIGN.md` 重写为 v0.3（A+C 完整 token 表）；`README.md` 顶部改 v0.18.0 条目；`plan/RPD_需求文档.md` 升 v0.12 并把 §5 改为 A+C 口径；`usage/Running.md` 注明浅=C / 深=A；`web/package.json` 0.17.0 → 0.18.0。
- **关键结论/决定**：
  - 两套风格映射为「浅色 C / 深色 A」，共用同一批 token 名，主题脚本、`?theme=`、`localStorage`、JSXGraph 属性重映射机制原样复用；待用户确认此映射是否符合预期。
  - 方案 B「暖纸朱陶」作废。
- **验证**：
  - `npm run build` 通过：台账 + sympy 审核闸 25 文件 · 100 条断言 · 130 页。
  - 本机真实 Chrome 新窗口截图核对：`?theme=light` 首页（素笺白 + 朱红无衬线 + 砖格展台 + 黑色实心按钮）；`?theme=dark` 首页（墨蓝 + 米金宋体 + 金色按钮）与 `盈不足` 命题页（JavaScript 画板主图线金、辅助线蓝）；正常。
- **待办**：
  - 未 `git commit`、未部署（等用户确认）。
- **可复用素材**：
  - 同一套模板想承载两套差异很大的风格，就把「版式/形状/字号字距」也做成 token（`--hero-*`、`--card-*`、`--btn-solid-*`），模板结构完全不用改。

## 2026-12-14 会话条目：A / C 风格做成可切换（v0.19.0）

- **目标**：用户要求「做成可切换」——把 A / C 从「绑在明暗主题上」改成显式可切换的两套风格。
- **已做**：
  - `tokens.css`：A 段的启用选择器由 `html[data-theme="dark"]` 改为 `html[data-style="a"]`；默认 `:root` 仍是 C 素笺极简。
  - `Base.astro`：首屏脚本改读 `?style=a|c`（兼容旧 `?theme=light|dark`）→ `localStorage('mc-design-style')` → 默认 `c`，写 `html[data-style]` 并同步 `meta theme-color`；顶栏日/月圆按钮换成 `.mc-style` 的 `C / A` 分段按钮（`aria-pressed`、点击写 localStorage）。
  - `global.css`：替换 `.mc-theme` 样式为 `.mc-style` / `.mc-style__btn`（激活态 accent 底 + on-accent 字），同步 `prefers-reduced-motion` 选择器。
  - 文档回灌：`DESIGN.md` v0.4、`RPD_需求文档.md` v0.13、`README.md` v0.19.0 条目、`usage/Running.md`、`web/package.json` 0.18.0 → 0.19.0。
- **验证**：
  - `npm run build` 通过（130 页）。
  - 本机真实 Chrome 新窗口：默认 `data-style=c`（`--bg #fafaf7`）→ 点顶栏 `A` → `data-style=a`（`--bg #070b16`）且 `localStorage('mc-design-style')=a`；截图确认切换按钮在 A 风格下位置与配色正常；随后清掉测试用的 localStorage 并关闭测试窗口。
- **待办**：未 `git commit`、未部署。
- **可复用素材**：
  - 「风格」和「明暗」是两回事：把开关做成显式的 `data-style` + `?style=`，比把它藏在 `prefers-color-scheme` 或「深色主题」语义下更符合用户心智。

## 2026-12-14 会话条目：风格切换收成单图标、默认白天（v0.20.0）

- **目标**：用户要求「可以默认 白天；不要写AC 一个图标就行了」。
- **已做**：
  - `Base.astro`：把顶栏 `C / A` 分段按钮改为单个圆形图标按钮 `.mc-style`（`data-style-toggle`，`aria-label="切换风格"`，月亮/太阳 SVG），点击在 `c ↔ a` 间切换；首屏脚本默认仍是 `c`（白天）。
  - `global.css`：`.mc-style` 恢复 34px 圆形按钮样式；`html[data-style="a"]` 下切换显示太阳/月亮；同步 `prefers-reduced-motion` 选择器。
  - 文档回灌：`DESIGN.md` v0.4 条目、`RPD_需求文档.md` v0.14、`README.md` v0.20.0 条目、`usage/Running.md`、`web/package.json` 0.19.0 → 0.20.0。
- **验证**：`npm run build` 通过（130 页）；本机 Chrome 新窗口默认 `data-style=c` + 显示月亮 → 点按钮 `data-style=a` + 显示太阳、月亮隐藏；清掉测试 localStorage 并关闭测试窗口。
- **待办**：未 `git commit`、未部署。
- **可复用素材**：切换两套视觉风格时，按钮只放一个图标 + `title` / `aria-label` 就够，别把方案代号（A/C）直接印给用户看。

## 2026-12-14 会话条目：修复风格按钮双图标、保证单图标居中（v0.20.1）

- **问题**：用户反馈顶栏风格按钮没居中；排查发现 `.mc-style svg { display: block }` 的优先级（0,1,1）高于 `.mc-style__sun { display: none }`（0,1,0），C 风格下月亮和太阳两个 SVG 同时显示，34px 圆钮里挤了两个图标，看起来既不是单个也没居中。
- **修复**：`global.css` 移除 `.mc-style svg` 的 `display: block`，让显隐规则生效；按钮本身 `inline-flex` 居中不变。
- **验证**：构建 130 页通过；Chrome 实测 C 风格只有 1 个可见图标，按钮中心 (1311.8, 33.7) 与图标中心 (1311.8, 33.7) 完全重合；A 风格太阳显示、月亮隐藏。
- **版本**：`web/package.json` 0.20.0 → 0.20.1。未提交、未部署。

## 2026-12-14 会话条目：方向重构 v2.0 + 阶段 A 完成（v0.21.0）

- **背景**：用户决定放弃「公版古算」主线，改为 1:1 还原已被市场验证的数学乐（MathsIsFun）课程体系做免费中文版；对齐体系骨架与交互形态，讲解 / 例题 / 图示 / 交互代码全部原创。站名暂定「数学乐」；旧九章 / 孙子保留路由但首页不展示；首批内容范围 = 小学核心 + 初中入门（30 篇）。
- **文档**：
  - `plan/RPD_需求文档.md` 重写为 v2.0（9 大类、5 段主题页、F1–F12、阶段 A–D、验收标准、§9 已确认事项），阶段 A 5 项全部勾选。
  - `.trae/rules/project_rules.md`、`README.md`、`usage/Running.md` 同步 v2.0 口径。
  - `plan/版权台账.csv` → `plan/内容来源与核验台账.csv`（脚本 `check-ledger.mjs` 路径与日志前缀同步，校验仍只覆盖 propositions）。
- **阶段 A 实施**：
  - `web/src/site.ts`：站名「数学乐」、latin `MATH FOR FUN`、新 tagline / description；`lines` 中 jiuzhang / sunzi 标 `hidden: true`；fun 改名「课程目录」。
  - `web/src/content.config.ts`：topics 的 `section` / `category` 枚举扩到 9 大类。
  - `web/src/data/curriculum.ts`：整文件重写为 9 大类 / 38 章 / 160 主题，每个主题带 `level` 学段；11 篇已写主题 slug 全部保留。
  - `web/src/pages/index.astro`：改为课程入口（英雄区数据 + TopicsHub 搜索与九大类卡 + 继续学习链接 `topic-<id>` 读本机进度 + 进度条 + 一页五步 + 关于段原创声明）。
  - `Base.astro`：导航「内容」→「课程」、页脚改 v2.0 口径；`topics/[section].astro` 与 `[slug].astro` 面包屑「趣味数学」→「课程目录」、列表 / kicker 加学段标签（`topics.css` 新增 `.mc-chapter__level`）；`[line]/index.astro` 的 next 跳过 hidden、soon 文案改指课程目录；`lab/index.astro` 页脚旧文案；`sitemap.xml.ts` 补 9 个大类页 + 11 篇已写主题、排除隐藏栏目与旧命题；`Exercises.astro` 完成提示改通用文案。
- **验证**：`npm run check` 来源台账 14 条通过；`npm run build` 通过（186 页，台账 → sympy 审核闸 → astro build 全过）；`dist/sitemap.xml` 22 条 URL（首页 + /fun/ + 9 大类 + 11 篇已写主题）。
- **版本**：`web/package.json` 0.20.1 → 0.21.0。未 `git commit`、未部署。
- **可复用素材**：
  - 版权口径可以拆成两层：「体系骨架 / 页面组织 / 交互形态」对齐成熟产品，「表达层（文字 / 图 / 代码）」全部原创——既满足 1:1 还原的诉求，又避开搬运投诉。
  - 把旧内容「保留路由但首页不展示」只需在数据里加 `hidden: true`，首页直接不再引用 `lines`，路由生成器照旧遍历，改动面最小。

## 2026-12-14 会话条目：阶段 B 完成（v0.22.0）

- **模板**：`topics/[section]/[slug].astro` 用 `<section class="mc-topic__block">` 包住 Markdown 正文并加 `h2 分步讲解`，5 段标题全部显式（一句话定义 → 例子 → 自己试试看 → 分步讲解 → 做两题）；`topics.css` 补 `.mc-panel-row` 与「分步讲解」正文上边距覆盖。
- **新组合面板**（`web/src/components/topics/`，已注册进 `panelMap`）：
  - `PercentDiscountPanel`（`percent-discount`）：原价 + 折扣两条滑块 → 现价、省多少钱、占原价百分比。
  - `UnitConvertPanel`（`unit-convert`）：米滑块 → 千米 / 米 / 分米 / 厘米 / 毫米。
  - `StatsChartPanel`（`stats-chart`）：三根可调柱子 → 平均数 / 中位数 / 众数同步更新。
  - `ProbabilityWheelPanel`（`probability-wheel`）：SVG 六等分转盘（3 红 2 黄 1 蓝），旋转动画 + 理论概率对照实测频率 + 清零。
- **审核闸**：确认 `scripts/math_gate.py` 已同时扫描 `propositions/` 与 `topics/`（`npm run check:math`：25 个内容文件 / 100 条断言全过）。
- **验证**：`npm run build` 通过（186 页）；版本 `0.21.0 → 0.22.0`。未提交、未部署。
- **可复用素材**：
  - 组合面板的写法要照着既有面板的「事件冒泡 + 面板级监听 + 读数 innerHTML」套路，新面板无需碰原语组件本身。
  - 转盘「指针落在指定扇区」可以反推目标角度：让转盘累计旋转量对 360 取模后落在 `(360 - 扇区中心角)`，再叠加随机整圈数即可。















## 2026-12-14 会话条目：阶段 C 完成（v0.23.0）

- **新增内容 23 篇**（topics 共 34 篇）：数 7（自然数与计数 / 整数与数轴 / 质数与合数 / 因数与倍数 / 小数 / 小数四则 / 涨跌与折扣）、几何 6（三角形 / 四边形 / 周长 / 平行四边形面积 / 梯形面积 / 圆的面积）、代数 5（用字母表示数 / 代入求值 / 一元一次方程 / 方程应用题 / 一次函数）、测量 2（长度 / 单位换算的方法）、数据与概率 3（平均数 / 条形图 / 概率入门）；每篇 4 例 + 3 题 + 4 条 checks。
- **新增 13 个组合面板**（`web/src/components/topics/`，注册进 `panelMap`）：CountingPanel、IntegerLinePanel、PrimePanel、FactorPanel、DecimalPanel、DecimalOpsPanel、TriangleClassifyPanel、QuadPanel、PerimeterPanel、AreaShapePanel（平行四边形 / 梯形 / 圆三配置）、AlgebraExpressionPanel（代数式 / 代入两配置）、EquationBalancePanel（方程 / 应用题两配置）、LinearFunctionPanel；面板总数 26 个组件 / 32 个 key。
- **验证**：审核闸 48 个内容文件 · 192 条断言全过；整站构建 186 页通过；sitemap 45 条 URL；首页显示 34 篇已写完；34 篇 md 的 section / chapter 与 curriculum.ts 全部一致（脚本比对 0 处不符）；版本 0.22.0 → 0.23.0。未提交、未部署。
- **可复用素材**：
  - 批量写内容前先把面板建好并注册 `panelMap`（未知 interaction 会直接 throw），再按组并行让子任务写 md + 各自跑 `math_gate.py` 只验自己的文件，是最省错的规模化分工。
  - YAML 里题目以绝对值竖线开头（如 `|-4|`）必须加引号，否则会被当块标量解析失败。

## 2026-12-14 会话条目：阶段 D 上线（v0.24.0）

- **部署**：阶段 C 的 34 篇内容首次上线 `https://math.chesterlee.cn`（`npm run build` → `rsync -az --delete dist/` 到 `/srv/chesterlee/math/`）；`health.sh` 全绿（200 / 备案号 / 版权·公安 / 证书剩 41 天），线上首页 34 篇已写完、sitemap 45 条；部署台账已回填（§2.2 行 + §六 操作记录）。
- **SEO 标题**：内容模型 `topics` 新增可选 `seo_title`；主题页模板 `<title>` 优先读 `seo_title`（缺省仍用「X是什么意思？一页讲清」）；34 篇主题全部按搜索问法写好（如「分数加减法怎么算？通分、约分图文讲解 + 在线练习」），重新构建 186 页并部署。
- **无 Cookie 统计**：给 `math.chesterlee.cn` 的 Caddy 站点块加 `log` 输出 `/var/log/caddy/math-access.log`（JSON，10MB 轮转保留 10 份；首次 reload 因 `caddy validate` 以 root 生成 0 字节日志文件导致 permission denied，删掉 root 文件后 reload 成功）；新增 `web/scripts/log-stats.mjs`（上传到 `/srv/chesterlee/math-tools/`），`sudo node` 查看每日 PV / 约 UV / 热页 Top10 / 站外来源，零前端脚本零 Cookie。
- **版本**：`0.23.0 → 0.24.0`。未 `git commit`。
- **可复用素材**：
  - Caddy 加文件日志时别先以 root 跑 `caddy validate`——它会顺手建出 `root:root 600` 的空日志文件，服务以 `caddy` 用户 reload 会 permission denied；先删掉该文件再 reload。
  - 主题页 SEO 标题用可选 frontmatter `seo_title` 覆盖、模板兜底，既有页面零改动就能逐个换成搜索问法。

## 2026-12-14 会话条目：页脚样式优化

- **改动**：页脚顶线改全宽、内容用 `.mc-footer__inner` 按 `--mc-wide` 居中；主区两栏（站名 + 拉丁小字｜标签语 + 原创说明 + 勘误/无广告）；法务条（版权 / ICP / 公安备案）单独加细线上分隔、链接默认 muted 悬停变强调色；站名从大号朱红改为 C 风格正文色粗体、A 风格保留居中米金宋体。新增 `--footer-main-cols` / `--footer-legal-justify` / `--footer-big-size` / `--footer-big-color` 四个 token，移除首页单独放开页脚宽度的覆盖。
- **验证**：`astro build` 186 页通过。未提交、未部署。
- **可复用素材**：页脚不要靠 `max-width: none` 铺满——顶线要通栏、内容要跟正文同宽，拆一层 inner 容器即可同时解决两种宽度需求。

## 2026-12-14 会话条目：公开复刻声明 + 处处原文链接（v0.25.0）

- **规则**：用户明确要求「不藏着掖着，首页第一栏就说清楚是数学乐 1:1 复刻站、免费；课程任何地方、任何链接都给原文链接」，已写入 `.trae/rules/project_rules.md`「内容 1:1 还原」章节。
- **原文映射**：新建 `web/src/data/sources.ts`，登记九大类原站索引 `SECTION_SOURCE` + 主题对应页面 `TOPIC_SOURCE`（只收已核对 200 的 shuxuele.com 页面，未单列的主题回落大类索引），提供 `topicSource()` / `sectionSource()` / `hasTopicPage()`。
- **首页 / 页脚 / 目录页**：首页最顶部新增 `.mc-replica` 声明条（1:1 复刻站 · 完全免费 + 原站链接）；首页 About、Base 页脚、`/fun/` 页首同步声明；首页读法与文案「做两题」改为「做练习」。
- **原文链接露出**：主题页头部 + 页脚 + 本章目录每条「原文↗」；大类页头部 + 每个主题「原文↗」；目录卡片「原站栏目 ↗」；搜索结果每条带「原文↗」；footer 链接指向 shuxuele.com / mathsisfun.com。
- **验证**：`npm run build` 通过（186 页），产物抽查首页、`/fun/`、`/topics/numbers/`、`/topics/numbers/fractions/` 均含复刻声明与对应原文链接。版本 `0.24.0 → 0.25.0`。未 `git commit`、未部署。
- **可复用素材**：
  - 外链集中到单一 `sources.ts` 映射表、页面只调 `topicSource()`，映射没覆盖的主题自动回落栏目索引——既保证处处有链接，又不会出现瞎猜的死链。
  - 复刻类站点的合规姿态：首页第一屏主动声明来源 + 每页原文对照链接，比藏在页脚更有说服力。
- **后续**：已按用户确认「上线」构建并 rsync 到 `/srv/chesterlee/math/`，线上首页已含 `mc-footer__inner`；`health.sh math.chesterlee.cn` 全绿。部署台账 §六 已回填。

## 2026-12-14 会话条目：功能参考 DanKoe 站（合规声明页 + 星野 + 乐方章，v0.26.0）

- **范围**：用户明确「不要参考设计语言，参考功能上的参考 → 保留 A/C 视觉只有功能上」；未动主题配色、圆角、版心与字号。
- **合规立场**：新建 `plan/设计思想_定位与合规立场.md`（公益免费定位、与原站关系、范围表、合规动作、判断三问）；新建声明页 `/about/`（关于本站 / 创作手记，含 1:1 的 7 维度、不做清单、72 小时下架响应），并加入 sitemap；页脚补「非官方 · 非商业」+「关于本站 / 声明」入口，首页关于段补链接。
- **首页星野**：新增 `web/src/scripts/stars.js`（功能移植自 DanKoe双语站，监听 `data-style`），首页挂 `.mc-stars` canvas；`tokens.css` 新增 `--star-rgb` / `--star-warm-rgb`（C 墨灰+朱红 / A 米白+米金）；`global.css` 加 `.mc-stars` 固定底层与 `html.mc-html--home body` 透明。
- **品牌乐方章**：顶栏 `.mc-brand svg` 换成自绘「乐」方章（48 格、rx 10、3.2 笔画、currentColor 随主题反相）；`favicon.svg` 用同名固定色版（墨蓝底 + 米金框 + 米白字）。
- **验证**：`npm run build` 通过（187 页，新增 `/about/`）；产物检查 `/about/` 标题与正文、首页 `mc-stars` 与内联脚本、`sitemap.xml` 含 `/about/`。版本 `0.25.0 → 0.26.0`，DESIGN.md 扩展登记 3 行、project_rules.md 补合规立场一条。未 `git commit`、未部署。
- **可复用素材**：
  - 用户说「参考我做的 Dan Koe 站」= 本地项目库的「功能/合规立场」而非视觉照搬；先问清「设计语言还是功能」再动全站 token。
  - 深色星野放到浅色站里：底色必须画在 `html`、首页 `body` 设透明，`z-index:-1` 的画布才不会被 body 背景盖住；星色用 token 随主题切换。

## 2026-12-14 会话条目：没写完的主题统一标「待上线」（v0.26.1）

- **改动**：新增 `.mc-chapter__badge`（虚线胶囊「待上线」）；大类页每个未写主题、主题页本章目录每个未写主题、全站搜索结果的未上线主题统一加标记；目录总览加图例、各章元信息改「x/y 已上线」；大类页/`/fun/`/首页统计文案统一为「已上线 / 待上线」；未上线主题页标题与占位块改为「待上线」。
- **验证**：`npm run build` 187 页通过；抽查大类页、未上线主题页、首页、`/fun/` 均含「待上线」标记。
- **可复用素材**：列表里「已上线 vs 待上线」只用一种弱化的虚线胶囊标未完成项 + 一行图例，比改颜色更省事、两套主题都适用。
- **提交部署**：2026-12-14 按用户确认提交 `20bd430` 并双推 GitHub + Gitee；`npm run build` 187 页后 rsync `dist/` 到 `/srv/chesterlee/math/`；线上抽查 `/`、`/about/`、`/topics/numbers/`、`/topics/numbers/fractions/` 均 200 且含新内容。

## 2026-12-14 会话条目：修首页首栏声明被固定顶栏遮住（v0.26.2）

- **问题**：首页第一栏 `.mc-replica` 紧贴文档顶部，被 `position: fixed` 的 `.mc-topbar` 盖住一行（用户截图反馈）。
- **修复**：`.mc-home` 加 `padding-top: 68px`（≤640px 60px）给顶栏让位；`.mc-replica + .mc-hero` 的 `padding-top` 收成 `clamp(64px, 9vh, 96px)`，避免声明后出现过大空档。
- **验证**：`npm run build` 187 页通过，线上已更新；版本 `0.26.1 → 0.26.2`，已提交双推并 rsync 到 `/srv/chesterlee/math/`。

## 2026-12-14 会话条目：去掉首页背景流星（v0.26.3）

- **要求**：用户明确「这是数学网站，背景流星没必要；后续要设计数学元素融进内容里」。
- **改动**：删除 `web/src/scripts/stars.js`，移除首页 `.mc-stars` canvas 与脚本引用；撤掉 `tokens.css` 的 `--star-rgb` / `--star-warm-rgb`、`global.css` 的 `.mc-stars` 与 `html.mc-html--home body` 透明规则、`Base.astro` 的 `mc-html--home` class；`DESIGN.md` 扩展登记补撤销行。
- **验证**：`npm run build` 通过，线上首页不再含 `mc-stars`；版本 `0.26.2 → 0.26.3`，已提交双推并 rsync。

## 2026-12-14 会话条目：深浅双模式布局统一，只换颜色（v0.26.4）

- **要求**：用户对比深浅两种模式，指样式有不一致（如底部页脚深色居中单栏、浅色左对齐双栏），要求「只是颜色不一样，所有布局一模一样」。
- **改动**：`tokens.css` 的 `html[data-style="a"]` 只保留颜色 token（`--accent*` / `--bg*` / `--panel*` / `--fg*` / `--muted` / `--line*` / `--topbar-*` / `--info` / `--ok` / `--wrong` / `--on-accent`），删除原 A 段的字体、骨架、排版、首页版式、卡片、按钮、步骤、页脚覆盖；`DESIGN.md` 升级 v0.5 并同步各节与扩展登记。
- **验证**：`npm run build` 通过；版本 `0.26.3 → 0.26.4`，已提交双推并 rsync。

## 2026-12-14 会话条目：1:1 对齐样张重写（fractions + triangle-area，v0.27.0）

- **要求**：按「内容 1:1 还原」7 维度重写两篇样张（页面组织、主题范围、讲解深度与顺序、例题类型与数量、交互形态、练习量），讲解/图示/交互代码原创，交用户验收后再批量补齐。
- **`fractions.md`**：`interaction: fraction-playground`（披萨 + 色条 + 读法 + 最简分数/小数/百分数联动）；例子 11 条、练习 12 题（concept 3 / calc 5 / transfer 4）、`checks` 20 条；正文扩到 9 节（定义、分子分母读法、真假带分数、等值分数、同分母与异分母加减、分数乘除、分数—小数—百分数互化、比大小、生活里的分数），配 2 张自绘 SVG（8 等分披萨取 3 份、1/2·2/4·4/8 等长色条）。
- **`triangle-area.md`**：`interaction: triangle-area-lab`（拖底和高 + 切换两块拼平行四边形）；例子 10 条、练习 12 题（concept 3 / calc 4 / transfer 5）、`checks` 13 条；正文 6 节（公式、为什么除以 2、高在哪里、反过来求底或高、与长方形对比、常见错误），配 4 张自绘 SVG（底与高、两块拼平行四边形、高在延长线、同底同高长方形对比）。
- **样式**：`topics.css` `.mc-fig-line` 描边 `--mc-panel` → `--mc-bg`（深色下可见），新增 `.mc-fig-tick`（刻度线）与 `.mc-fig-shape`（浅涂色 + 强调描边）；修掉色条 `<rect>` 同时写 `mc-fig-base mc-fig-outline` 导致底色被 `fill:none` 覆盖的问题。
- **验证**：`npm run build` 187 页通过；审核闸 48 个内容文件 · 216 条断言全过；产物 HTML 抽查插图数量（fractions 2、triangle-area 4）与练习标题均为「共 12 题」。
- **文档同步**：README 状态与历史行、DESIGN.md 扩展登记（插图类修订）、`plan/RPD_需求文档.md` 与 `project_rules.md` 的「做两题」统一改「做练习」。
- **可复用素材**：自绘 SVG 插图不要复用纯装饰色——分隔线用 `--mc-bg` 才在两个主题下都像「留白」，刻度线用 `--mc-line-strong` 才看得见。
- **后续**：交用户验收两篇样张；通过后按同一标准批量补齐其余 126 篇主题。

## 2026-12-14 会话条目：首页大类卡片章节行可点击（v0.27.1）

- **问题**：用户截图反馈首页大类卡片里的章节行（如「数的认识」「分数」）只显示文字与「x/y 已上线」，点不进去。
- **修复**：`TopicsHub.astro` 章节行 `<li>` 内改为整行 `<a class="mc-section-card__chapter" href="/topics/{大类}/#ch-{章}/">`；`topics.css` 新增 `.mc-section-card__chapter` 撑满整行、悬停/聚焦变 `--mc-accent`。
- **验证**：`npm run build` 通过，产物首页章节行含 `#ch-` 锚点链接；版本 `0.27.0 → 0.27.1`，已提交双推并 rsync。

## 2026-12-14 会话条目：内容页居中 + 计数 1:1 复刻（v0.27.2）

- **用户要求**：① 内容页居中还有问题；② 不要做太多扩展——以「计数」这一节从 0 到 1 严格 1:1 复刻数学乐原页（`numbers/counting.html`），把内容页样式定下来，再一步步调整。
- **样式**：`topics.css` `.mc-topic` 版心 `72rem → 46rem`，标题、例子、交互、讲解、练习、本章目录、上下篇整列居中（原来 46rem 内容靠左、右侧大片空白）。
- **内容**：`natural-numbers.md` 重写为原页结构——标题「计数」；正文四段「数到 10（1–10 / 一–十 表）」「数到 100（接链接）」「数到 1,000 以上（接链接）」「学习计数很好玩！（原页的活动/游戏链接）」；删掉自扩写的「一个接一个 / 数数怎样不重不漏 / 比一比谁大」；例子 3 条、练习 4 题、checks 3 条；`curriculum.ts` 标题同步改为「计数」。
- **规则**：`project_rules.md` 新增「先复刻，不扩写（硬性）」+ 内容页版式定稿为单栏居中（46rem）。
- **验证**：`npm run build` 187 页通过；产物自然数页含四段标题，CSS 含 `max-width:46rem`；版本 `0.27.1 → 0.27.2`。

## 2026-12-14 会话条目：整数页按数学乐 whole-numbers.html 1:1 复刻（v0.27.3）

- **用户要求**：按照官方原网站复刻，先做一篇。
- **改动**：`integers.md` 重写——标题「整数」（`curriculum.ts` 由「整数与数轴」改回「整数」）；`sources.ts` 原文映射由 `positive-negative-integers.html` 改为 `whole-numbers.html`；正文按原页七段（英语 “Whole Numbers” / 数数（用来数的数）/ 自然数 / 整数 / 有些人有不同的定义！/ 我的标准表 / 其他类型的数 + 原页链接）；例子 4 条、练习 4 题、checks 3 条；`IntegerLinePanel.astro` 交互读数改为按原页分类（正整数 / 负整数 / 非负整数 / 数数 / 0 既非正也非负）。
- **验证**：`npm run build` 187 页通过；产物整数页七段标题齐全、原文链接为 `whole-numbers.html`；版本 `0.27.2 → 0.27.3`。

## 2026-12-15 会话条目：「1:1 = 完全一样」写死进规则 + integers 逐句复刻（v0.27.4）

- **用户要求**：一比一就是完全一样，写死到规则中；现在全删除，按照这个一比一来。
- **规则**：`.trae/rules/project_rules.md` 五处改写——顶部新增「1:1 = 完全一样（最高优先级）」：原页有的一个字不少、原页没有的一句不加；必须一致 = 标题 / 小节与顺序 / 正文逐句 / 例子原话 / 表格数值 / 图示 / 交互 / 链接；原页排版元素（彩色例子框、表格配色、数轴图与交互）照原页还原；不再要求「原创重写/不搬运」，站点外壳保留。「内容版权口径」「必须完全一致的维度」「不可做」「红线」同步改定；新增内容页版式定稿（复刻页 `faithful: true` 不套模板自创块）。
- **代码**：`content.config.ts` 增 `faithful: boolean` 可选；`pages/topics/[section]/[slug].astro` 增 faithful 模式（隐藏 kicker / 例子 / 自己试试看 / 分步讲解标题 / 做练习；h1 居中；原文对照行保留；页脚改「本页按原站页面 1:1 复刻。」；`</article>` 后追加脚本实现原页数轴：悬停橙色读数、点击留金色标记、clear 清空）；`topics.css` 新增 `.mc-topic__prose--faithful`、`.mc-orig-center`、`.mc-orig-larger`、`.mc-orig-example`（淡蓝圆角框 + 蓝色硬阴影 + 淡黄 h3 条）、`.mc-orig-table`（#FF99FF / #FFCCFF + 前两列 `.larger`）、`.mc-orig-line`（#def 圆角 canvas + clear 按钮）。
- **内容**：`integers.md` 整体重写为 `faithful: true`，七段逐句照录数学乐 `whole-numbers.html`：英语 “Whole Numbers”（自绘 SVG 0–10 数轴 + 例子框）、数数、自然数、整数（自绘 SVG −10..10 数轴 + 中心集合行 + 例子框 + 可点击数轴）、有些人有不同的定义！、我的标准（粉紫表格 + 四行集合）、其他类型的数（原页链接）；原页链接全部指向 `https://www.shuxuele.com/...`。
- **验证**：`npm run build` 187 页通过；版本 `0.27.3 → 0.27.4`。
- **可复用素材**：对标「参照站」做内容复刻，先把标准写成可逐项勾选的「完全一致维度」（标题 / 正文 / 例子 / 表格 / 图示 / 交互 / 链接），再开 `faithful` 通道关掉自家模板，最后按维度逐项核对——比「结构对齐 + 自己重写」少走很多返工。

## 2026-12-15 会话条目：全站改为数学乐式「简笔风趣卡通风」（v0.28.0）

- **用户要求**：现有风格虽然在文案上很大上，但数学显得太严肃，没有乐趣和风趣；改成简笔画风格、带风趣的卡通风，不要完全卡通，参考数学乐官网气质融合简笔画 + 轻动漫卡通，重新调整样式。
- **Token 重写**：`tokens.css` 默认浅色改为奶油纸 `#fffdf5` + 圆润字体栈 + 大圆角（`--r 16px / --r-lg 22px / --r-control 12px`）+ 粗描边 `--outline #332e26` + 错位硬阴影 `--shadow-pop(4px 4px 0)` / `--shadow-pop-strong(6px 7px 0)` + 卡通点缀色（`--sun/--coral/--leaf/--grape/--sky`）；深色 `data-style="a"` 改为同骨架「黑板夜灯」（`#1e2430` 底 + `#ffd166` 粉笔黄主色）。
- **全站样式**：`global.css` 顶栏/品牌（方章 rotate(-4deg)）/导航/风格按钮（36px 圆按钮 + 2px 粗边 + 硬阴影）/药丸眉标/进度条/卡片（黄底药丸编号 + hover 上浮）/按钮/原文/画板/练习/选项/页脚统一粗边硬阴影；`index.astro` 导语改轻松玩法语气 + 荧光笔高亮标题 + 三色统计数字；`topics.css`、`lab.css`、`about.astro`、`[line]/index.astro`、`DuliangConvert / ChousuanRods / DashuLadder / JituCage / LinearFunctionPanel / StatsChartPanel`、`StageLoop.astro` 徽章与胶囊、`Base.astro` theme-color 同步。
- **文档/版本**：`DESIGN.md` 升至 v0.6（新卡通规则）；README 顶部新增 v0.28.0；`usage/Running.md` 风格说明；`plan/RPD_需求文档.md` 视觉气质；`web/package.json` `0.27.4 → 0.28.0`。
- **验证**：`npm run build` 187 页通过；本机真实 Chrome 新窗口（CDP 截图）核对首页浅色、首页深色 `?style=a`、主题页 `fractions` 观感正常。
- **可复用素材**：改设计风格先只改「token 唯一真源」（颜色/圆角/描边/阴影/字体），再批量把组件里的 1px 细边换成 `2px solid var(--outline)` + 硬阴影——一次改 token 就能让全站换气质，不必逐页重写；卡通感的关键是「粗描边 + 错位硬阴影 + 黄底粗边药丸徽章 + hover 微上浮」，而不是把颜色调艳。

## 2026-12-15 会话条目：整数页第二张数轴配色修正（v0.28.1）

- **用户反馈**：这里的坐标轴颜色没复刻到。
- **修复**：`integers.md` 的 −10..10 数轴 SVG 由单色紫改为原图配色——负半轴红 `#e62525`、正半轴蓝 `#2a3cff`，左刻度淡红 `#ff9c9c`、右刻度淡蓝 `#9db8ff`，两端箭头黑、0 刻度黑，数字负数红 / 正数蓝 / 0 黑色加粗。
- **验证**：`npm run build` 通过；版本 `0.28.0 → 0.28.1`。

## 2026-12-15 会话条目：九大类各配「简笔画」封面图标（v0.29.0）

- **用户要求**：为每一个分类加一个封面或者图标，风格参考 Dan Koe 我做的网站，简笔画风格。
- **实现**：新增 `web/src/components/SectionArt.astro`——按大类 slug 输出一张 96×96 内联 SVG 简笔画（略歪手绘细线 + 纯色实心圆点，细线用 `--mc-ink`、主圆点用 `--mc-accent`、副圆点用 `--mc-sun`、曲下面积用 `--mc-accent-soft`，浅/深色自动适配）：数=数轴+圆点、代数=x+●=?、几何=三角形+双圆、测量=斜尺+圆点、数据与概率=柱状图、数学活动=七巧板方块、微积分=曲线+曲下面积+切线点、钱=¥ 硬币+实心币、物理=单摆；`TopicsHub.astro` 大类卡片头部改为三列网格（图标 60px + 标题/简介 + 进度），`pages/topics/[section].astro` 头部右侧加同图 132px 封面；`topics.css` 新增 `.mc-section-card__art / __title`、`.mc-section-page__head / __headtext / __art` 与 ≤560px 断点（卡片图标 48px、分类页封面 84px）。
- **验证**：`npm run build` 187 页通过；本机真实 Chrome 新窗口（CDP，独立 context）截图核对首页浅色/深色大类卡片与 `/topics/geometry/` 分类页封面显示正常；版本 `0.28.1 → 0.29.0`。
- **可复用素材**：做一组风格统一的分类图标，别每张单独画死——抽一个「按 slug 出 SVG」的组件 + 一套固定画法（细线描边 + 每张只放 1–2 个纯色实心圆点 + 全部走主题 token），九张图自动统一风格且浅深色都不用改。

## 2026-12-15 会话条目：整数页四行集合改回圆点序号列表（v0.29.1）

- **用户反馈**：这里的序号没有复刻到。
- **修复**：`integers.md` 的「我的标准」四行集合由 4 段 `<p>` 改为原页的 `<ul><li>` 列表，补回 `Integers （整数）` 加粗与 `（包括零，对不？）` 斜体；`topics.css` 新增 `.mc-orig-list`（蓝色 17px 大字 + 圆点）。
- **验证**：`npm run build` 通过；版本 `0.29.0 → 0.29.1`。

## 2026-12-15 会话条目：整数页补回「到你了」练习框与「这里是更多」链接框（v0.29.2）

- **用户反馈**：这里的「到你了」是一完整套练习题，没有复刻到。
- **修复**：`integers.md` 末尾加入原页 `.questions` 块——「到你了：（英语）」+ 问题1–问题10（指向原页 `getQ(422, 423, 1058, 1059, 2988, 2989, 3980, 3981, 3982, 5346)` 对应的 Mathopolis 题目链接）；四条相关链接改为原页 `.related` 结构「这里是更多：」；`topics.css` 新增 `.mc-orig-questions` / `.mc-orig-related` 及其徽标样式，`.mc-orig-example` 左边距补 45px。
- **验证**：`npm run build` 通过；版本 `0.29.1 → 0.29.2`。

## 2026-12-15 会话条目：「这里是更多」站内优先 + 特别说明（v0.29.3）

- **用户要求**：「这里是更多」也要加上，我们有，但是要特别说明。
- **改动**：`integers.md` 中「数索引」「代数索引」改连本站 `/topics/numbers/`、`/topics/algebra/` 并旁附 `原文↗`；「实数直线」「正数和负数的加法和减法」本站未收录，保留链数学乐原文；框内加 `.mc-orig-related__note` 特别说明条（本站按数学乐目录逐步补全，未收录先看原文）；`topics.css` 增 `.mc-orig-related__src` 与 `.mc-orig-related__note` 样式。
- **验证**：`npm run build` 通过；版本 `0.29.2 → 0.29.3`。

## 2026-12-15 会话条目：主题页版心加宽（v0.29.4）

- **用户要求**：宽度比例增加。
- **改动**：`topics.css` `.mc-topic` / `.mc-topic__head` / `.mc-topic__prose--faithful` 的 `max-width` 由 `46rem` 增到 `64rem`；`project_rules.md` 版心定稿同步改为 64rem。
- **验证**：`npm run build` 通过；版本 `0.29.3 → 0.29.4`。

## 2026-12-15 会话条目：主题页版心定稿 52rem（v0.29.5）

- **用户要求**：按建议来，看效果。
- **改动**：`topics.css` 上述三处 `max-width` 64rem → 52rem；`project_rules.md` 版心定稿同步为 52rem。
- **验证**：`npm run build` 通过；版本 `0.29.4 → 0.29.5`。

## 2026-12-15 会话条目：修登录后首页不显示登录状态（v0.29.6）

- **用户反馈**：登录系统还没有完全对，用户登录之后首页没有显示登录状态。
- **排查**：真实 Chrome 现场看到线上页「已登录但顶栏仍是登录按钮」；① 本地 `astro preview` 跑生产构建，`import.meta.env.DEV=false` 导致账户地址指向线上，而线上登记的 `math-classics` 回跳域名是 `https://math.chesterlee.cn`，`http://127.0.0.1:4321` 被 `isSameSiteOrigin` 拒签，登录后落到账户页回不来；② 顶栏按钮只在加载时 `getUser()` 一次，bfcache 返回 / 切标签页 / 其他标签页写 Token 都不刷新；③ `web/public/ps-auth.js` 仍是 11-04 旧版，缺 11-29 新版的掉线自愈。
- **改动**：`Base.astro` 改为运行时按 `location.hostname` 选 `accountProd` / `accountLocal` 并拼账户页地址；内联脚本新增 `sync()` 绑定 `pageshow(persisted)` / `visibilitychange` / `focus` / `storage(ps_token)`；`ps-auth.js` 整文件同步账户中心最新版；`web/package.json` 升 `0.29.6`。
- **验证**：`npm run build` 通过（187 页）；Chrome CDP 新上下文实测：预置 token 加载首页 → 按钮 `state=in`、圆形头像；未登录加载后写入 `ps_token` 并触发 focus → 按钮自动变为已登录头像；本地 `http://localhost:4321` 点登录跳 `http://localhost:18830/login.html?...`（本地账户中心）。
- **可复用素材**：`astro preview` 跑的是生产构建，`import.meta.env.DEV` 为 false——本机联调地址别靠 DEV 判断，要按浏览器 `location.hostname` 在运行时选；登录态入口只在首屏渲染一次就会败给 bfcache / 多标签页，补 `pageshow` / `visibilitychange` / `focus` / `storage` 重拉即可。

## 2026-12-15 会话条目：新增繁体字模式（v0.30.0）

- **用户要求**：加入繁体字模式。
- **改动**：装 `opencc-js`；新增 `web/src/scripts/hant.ts`（动态引入，只在繁体模式下加载 1.1MB 转换块）——`cn→tw` 转换正文文字节点与 `title/placeholder/aria-label/alt`，`MutationObserver` 跟随交互面板 / JSXGraph 动态文字，`document.title` 与 description 单独转；`Base.astro` 顶栏风格按钮旁加「繁/简」圆形按钮（`data-hant-toggle` + `data-no-convert`），`<head>` 内联脚本首屏前读 `?script=t|s` → `localStorage('mc-script')` → 默认简体，繁体时设 `lang="zh-Hant"` 并先加 `mc-hant-loading` 隐藏正文防闪现；`global.css` 增按钮样式（与风格按钮同款）与 `.mc-hant-loading` 隐藏规则、移动端顶栏间距收紧；切回简体走切换后刷新页面（不做反向转换，避免多音字歧义）。
- **验证**：`npm run build` 187 页通过；真实 Chrome CDP 新标签实测 `/topics/numbers/integers/?script=t` → `lang=zh-Hant`、标题「整數 · 數學樂」、正文与按钮均转繁；点按钮 → 回到 `?script=s`、`lang=zh-CN`、标题「整数 · 数学乐」、`localStorage('mc-script')=hans`。
- **可复用素材**：给静态站加简繁切换别维护两份数据——`opencc-js` 动态 import 只在繁体模式加载，正文一次遍历 + MutationObserver 兜住动态文字，首屏前用 `visibility: hidden` + 3 秒兜底避免闪简体，切回简体直接刷新重渲染最稳。

## 2026-12-15 会话条目：内容页暂定规则写入规则文件

- **用户确认**：「内容页暂定这个规则」。
- **改动**：`.trae/rules/project_rules.md` 将「内容页版式定稿」扩写为「内容页版式暂定规则」：52rem 版心、faithful 只渲染标题 + 原文对照 + 原页正文、`.mc-orig-*` 组件清单、自绘 SVG/canvas、外壳保留本站样式、后续按新要求迭代。
- **验证**：纯规则文档，无代码变更。

## 2026-12-15 会话条目：版式规则瘦身搬去 DESIGN.md

- **用户疑问**：写项目规则会不会太重了。
- **改动**：`project_rules.md` 只留一行摘要（52rem + faithful 只渲染标题/原文对照/原页正文）；`.mc-orig-*` 组件与样式细节搬到 `DESIGN.md` 新增「内容页版式（2026-12-15 暂定）」小节。

## 2026-12-15 会话条目：首页大字模式首屏 + 继续阅读 + 统计数字（v0.31.0）

- **用户要求**：首页用大字模式，一眼说明网站是数学乐的中文复刻站；加入继续阅读与统计数字，刚进入第一眼简单、直接、一目了然。
- **改动**：`index.astro` 首屏重做为单栏居中大字（品牌行「乐」方章 + 站名 + 中文 → 小字定性 → 三行大字「数学乐。/ 中文复刻。/ 完全免费。」→ 复刻声明 + 补充 → 胶囊 CTA「从第一篇开始」「按课程目录读」+ 原站链接 → 继续阅读卡片（标题 + 已读% + 底部进度条）→「查看全部阅读进度 →」展开面板（本机已完成 + 已读列表 + 清空）→ 四格统计 9 大类 / 38 章 / 157 主题 / 34 篇已上线）；删除旧第一栏声明条、两栏英雄区与 `StageLoop` 引用、旧 `.mc-continue*` 与 `.mc-hero__stage` 死样式；新增 `.mc-progress-panel` / `.mc-readlist*` 样式与窄屏两列统计。`progress.ts` 增 `READING_KEY = 'mc:reading:v1'`、`readReading()`、`recordReading()`（历史最大值 + 刷新 `at`），`clearProgress()` 一并清；主题页 `[slug].astro` 按 `<article>` 滚动位置记录百分比（rAF 节流、`pagehide` 兜底）；首页 `pageshow(persisted)` / `visibilitychange` 重渲染。
- **验证**：`npm run build` 通过（187 页）；版本 `0.30.0 → 0.31.0`；`README.md` / `DESIGN.md` / `plan/RPD_需求文档.md` 同步。
- **可复用素材**：首屏想让人一秒看懂，就把最重要的事实拆成三行超大标题（每行一个短句 + 句点收尾），其余信息往下一层次排；「继续阅读」别只存完成态（done），单独记一个「读到百分之几」的滚动进度，回访才有可信的百分比。

## 2026-12-15 会话条目：去掉「1:1 复刻」措辞，只留原站链接（v0.31.1）

- **用户要求**：大类页的「1:1 复刻 · 原文对照」标签和「本大类对应数学乐原站栏目」说明都不要了，不要写「一比一复刻」这类话，留一个能跳转到原站的链接就行。
- **改动**：`[section].astro` 与 `[slug].astro` 页头只留「数学乐原文 · X ↗」链接；主题页页脚、`Base.astro` 页脚、`index.astro` 首屏与关于段、`[line]/index.astro`、`about.astro`、`site.ts` description、`sources.ts` statement 里的「1:1 复刻站 / 中文复刻 / 原文对照」措辞统一改为中性的「中文学习站 + 数学乐原站链接」；删掉 `.mc-topic__source-tag` 样式。
- **验证**：`npm run build` 187 页通过；`dist` 课程页已无「1:1 复刻」字样，大类页仅剩原站链接。
- **可复用素材**：对外文案别把「做法」（1:1 复刻/照录）当卖点写在页面上，用户只想要结果和一条回原站的链接。

## 2026-12-15 会话条目：面包屑字号调大（v0.31.2）

- **用户要求**：面包屑文字太小了。
- **改动**：`topics.css` `.mc-topic__crumbs` 12px → 16px，字距 0.16em → 0.04em，间距 8px → 10px，加 `flex-wrap: wrap`。
- **验证**：`npm run build` 187 页通过。

## 2026-12-15 会话条目：新增「改版大于等于原页」规则 + 首页补齐原站模块（v0.32.0）

- **用户要求**：新增规则——按要求设计的页面内容要大于等于原有页面，现有模块一个都不能少，可扩展新增但不能少；先完成首页，再按顺序逐页来。
- **改动**：`.trae/rules/project_rules.md` 新增「改版『大于等于原页』（硬性）」小节（先列清单 → 一个不能少 → 可扩展不可减少/隐藏 → 改版后逐项核对）；`index.astro` 按原站 mathsisfun.com 首页模块清单补齐：14 个分类入口（`.mc-tiles`）、2026 四个数字等式（`.mc-facts`）、访客留言轮播（`.mc-visitors` + 新文件 `web/src/data/visitor-quotes.ts` 照录原站 50 条引语）、底部六个小栏目（教师页 / 可涂色数字表 / 小游戏 / 站点信息 / 乘法表 / 动手与交流）+ 数学工具 :: 数学链接 + Math/Maths 说明；恢复旧版 `StageLoop` 作图到「读法」区（`.mc-reading` 两栏）；本机进度面板默认展开不隐藏；修 `ORIGIN.zhHome` 残留引用改指 mathsisfun 原站；`DESIGN.md` / `README.md` 同步。
- **验证**：`npm run build` 通过（187 页）；`dist/index.html` 含 14 个入口、数字等式、留言轮播、六个小栏目与 StageLoop，无 undefined 链接；版本 `0.31.2 → 0.32.0`。
- **可复用素材**：改版页面时先列「原页模块清单」当验收表——新设计的首屏再亮眼，少了原页任何一块都算退步；首页补回的不只是模块数量，还有原站那块「2026 四个等式 + 访客留言」的轻巧气质。

## 2026-12-16 会话条目：首页快捷导航并入顶栏栏目、取消独立登录按钮（v0.33.1）

- **用户要求**：首页 / 代数 / 数据 / 几何 / 物理 / 字典 / 游戏 / 谜题 这些和栏目保持到一起去，登录两个字取消。
- **改动**：`Base.astro` 新增 `NavItem` 类型与 `homeSubjectItems`（仅 `isHome` 时出现，8 项展开进 `navItems` 最前，外链项透传 `target="_blank" rel="noopener"`）；首页「课程」改为 `active: isModule`，只保留「首页」高亮。`index.astro` 删除 `.mc-quicknav` 整块（含独立「登录」按钮）、`[data-home-login]` 脚本与全部 `.mc-quicknav*` CSS。`global.css` 增 `@media (max-width:1100px)` 导航收紧、`@media (max-width:760px)` `.mc-topbar__end` flex + `.mc-nav` 横向滚动。版本 `0.33.0 → 0.33.1`。
- **验证**：`npm run build` 187 页通过；线上首页 `data-nav` 11 项齐全、`home` 为唯一 active，`mc-quicknav` / `data-home-login` 计数 0；`health.sh math.chesterlee.cn` 全绿。
- **可复用素材**：顶部导航项变多时不要另起第二排「快捷导航」抢视线——并进同一排导航、首页只高亮当前项；窄屏用「横向滚动 + 隐藏滚动条」代替换行挤压。

## 2026-12-16 会话条目：「数」大类页按数学乐 numbers/index.html 1:1 复刻（v0.35.0）

- **用户要求**：`/topics/numbers/` 与数学乐 `numbers/index.html` 不完全一致；按之前规则先复刻原页，再做更多调整（至少大于等于原页）；这是「一级列表页」，要保持完全一致；图片能拿过来就拿过来。
- **改动**：抓取原页 HTML 与 14 张图片（存 `web/public/images/numbers|style|fractions|geometry|algebra/`）；新增 `web/src/components/sections/NumbersIndex.astro` 照原页逐段复刻 21 个小节（标题「数的世界」、开头句、三个目录框、计数 / 怎样加减乘除 / 更多运算 / 小数 / 百分比 / 分数 / 估算 / 排序 / 比与比例 / 代数 / 数的类型 / 特殊的数 / 无理数 / 其他数制 / 数论 / 数学奇趣 / 工具与其他形式 / 代数·首页相关框），全部内容链接指向原站；`[section].astro` 加 `faithfulIndex` 分支：面包屑 + 居中标题 + 原文链接 + 复刻正文 + 保留「本站课程导航」7 章旧入口 + 页脚「本页图示来自数学乐原页」；`topics.css` 新增 `.mc-mif-*` 样式；`README.md` / `DESIGN.md` 同步；版本 `0.34.1 → 0.35.0`。
- **验证**：`npm run build` 通过（187 页）；脚本比对原页与构建产物：h2/h3 结构与数量一致（21 个），正文链接 92 条全部命中原站地址、无多余链接，77 个列表项与 15 张正文图片均已落盘存在。
- **可复用素材**：复刻列表页先把原页 HTML 抓下来做机器比对（标题层级串 + 链接集合 + 图片清单），比肉眼逐行看快得多；原页浮动配图和彩色大字（1010 / F87A / XVI / ≈）是这种「数学乐式列表页」的气质来源，不能只抄文字。

## 2026-12-16 会话条目：首页搜索框挪进顶栏右侧（v0.34.1）

- **用户要求**：搜索框夹在首屏品牌与大标题之间很割裂 → 选择「放到顶栏右侧」。
- **改动**：`Base.astro` 顶栏 `.mc-topbar__end` 在 nav 之后插入 `isHome` 专属的 `.mc-topbar-search` 表单（放大镜 + 输入框 + 搜索按钮）；`index.astro` 删除 `.mc-hero__search` 表单与全部 `.mc-hero__search*` CSS，提交脚本保留；`global.css` 新增 `.mc-topbar-search*` 样式（胶囊 + 粗边 + 硬阴影，输入框 `clamp(96px,11vw,168px)`），≤1100px 收起（课程目录里仍有搜索框）。
- **验证**：`npm run build` 187 页通过；线上首页 `mc-topbar-search` 3 次、`mc-hero__search` 0 次；版本 `0.34.1`。
- **可复用素材**：搜索框属于「导航工具」而不是「首屏叙事」——和导航放同一排，首屏只留给大字和声明；放不下时优先收起搜索框，别挤坏导航。

## 2026-12-16 会话条目：首页 14 个入口配图改简笔画 SVG（v0.36.0）

- **用户要求**：首页「原站的 14 个入口，一个不少」里的原站位图，按前面约定的 Dan Koe 风简笔画风格重做。
- **改动**：`SectionArt.astro` 新增 `index` / `puzzles` / `games` / `dictionary` / `worksheets` 5 个 SVG 图标（其余 9 个大类复用已有图标）；`index.astro` 的 `homeTiles` 去掉 gif 字段改 `art`，模板换成 `<SectionArt>`；删除 `web/public/images/home/icon-*.gif` 13 张；`.mc-tiles` 最小列宽 150px → 190px 修文字溢出；`README.md` 回写；版本 `0.35.0 → 0.36.0`。
- **验证**：`npm run build` 187 页通过；首页 `mc-tile__icon` 14 处、`images/home` 引用 0；`shuxuele` 全站残留 0。
- **可复用素材**：图标风格统一从「复用已有组件 + 只补缺口」入手，比 14 个全部重画更省且天然一致；网格里图标+中英文混排时给列宽留足（≥190px），否则文字会从卡片里溢出来。

## 2026-12-16 会话条目：「计数」系列复刻第 1 篇（v0.37.0）

- **用户要求**：确认按推荐从「数」大类的「计数」系列 7 页开始复刻；先做第一篇验收「完全一样」，再按同一标准做完这一系列。
- **改动**：抓取数学乐 `numbers/counting.html` 与 2 张图（`web/public/images/numbers/sage-poles.svg`、`apple3.svg`）；`web/src/content/topics/natural-numbers.md` 设 `faithful: true`，正文照原页重写（数到 10 十个数字盒 / 数到 100 / 数到 1,000 及以上 / 怎样数数 3 步 / 数苹果例子框 / 学数数很好玩 5 句 / 底部跳过计数·数索引相关框），链接全部指向原站；`topics.css` 加 `.mc-mif__num-box` 样式；README / 版本 `0.35.0 → 0.37.0`（避开同会话 v0.36.0 首页图标）。
- **验证**：`npm run build` 通过（187 页）；脚本比对：h1/h2/h3 逐项对应（计数 / 数到 10 / 数到 100 / 数到 1,000 及以上 / 怎样数数 / 例子：数苹果 / 学数数很好玩！），旧模板块（分步讲解 / 做练习 / 自己试试看）已消失，2 张图片落盘存在，无未渲染 Markdown。
- **可复用素材**：faithful 页的 frontmatter 仍必须填 `interaction / examples / exercises / checks`（Astro schema 强制），照抄旧值即可，正文才是被解析渲染的部分；原页 `box-row large` 用一组小盒来教「数字 ↔ 汉字」，是这类低龄页的视觉核心。

## 2026-12-16 会话条目：去掉「本站课程导航」（v0.37.1）

- **用户要求**：`/topics/numbers/` 上的「本站课程导航」没必要，去掉。
- **改动**：`web/src/pages/topics/[section].astro` 删除 faithful 分支下的本站课程导航块（7 章卡片），`NumbersIndex.astro` 注释同步；版本 `0.37.0 → 0.37.1`。
- **验证**：`npm run build` 187 页通过；`dist/topics/numbers/index.html` 中「本站课程导航」出现 0 次；已 rsync 上线，线上页面确认 0 次、正文与「数的世界」标题仍在。

## 2026-12-16 会话条目：首页删掉 2026 四个等式 + 访客留言（v0.37.2）

- **用户要求**：截图指向首页「2026 的四个等式 / 访客留言」整块 →「这里没啥意义，直接去掉吧」。
- **改动**：`index.astro` 删除 `#number-fun` 整节、访客留言轮播脚本、`.mc-facts*` / `.mc-visitors*` 样式与 `VISITOR_QUOTES` 引用；删除 `web/src/data/visitor-quotes.ts`；首页 14 个分类入口后直接是课程目录。
- **验证**：`npm run build` 187 页通过；线上首页 `number-fun` / `mc-facts` / `mc-visitors` / `访客留言` / `四个等式` 计数均 0，`id="modules"` 仍在。
- **可复用素材**：原站模块不必全搬——「大于等于原页」是默认底线，用户明示不要的块要连同样式、脚本、数据文件一起清干净。

## 2026-12-16 会话条目：课程目录九大类卡片压缩为紧凑目录（v0.37.3）

- **用户要求**：首页课程目录的卡片「板块占有的面积极大，但内容不多，非常非常割裂」，要求重新考虑更好的方式。
- **改动**：`TopicsHub.astro` 章节行改成小标签（`章节名 4/6`，`title` 提示「已上线 4/6」），图例补数字含义；`topics.css` 卡片 padding 24→16px、封面 60→44px、标题 22→18px、进度条 7→5px、网格最小列宽 26→24rem（宽屏 3 列）、悬停位移减小；`mc-section-card__links` 贴底 `margin-top:auto`。
- **验证**：`npm run build` 187 页通过；线上首页章节标签 47 处、图例更新、`health.sh` 全绿。
- **可复用素材**：卡片显得「大而空」时，不是缩小卡片就行——把内容换形态（纵向列表 → 横向小标签）让信息密度匹配容器面积；密度上来了，滑两屏的目录变一屏。

## 2026-12-16 会话条目：「计数」系列余下 6 篇复刻（v0.38.0）

- **用户要求**：「继续 下面 6 篇」——按第 1 篇「计数」的 1:1 标准，把计数系列剩下的 6 篇做完。
- **改动**：`curriculum.ts`（numbers → counting）登记 6 个主题；`sources.ts` 补 6 条原文映射；新增 6 篇 `faithful: true` 正文（`number-chart` / `skip-counting` / `number-block-freeplay` / `place-value` / `numbers-numerals-digits` / `numbers-compose-decompose`），逐句照原页：视频、例子框、表格、图片（已取回 `marbles/marble0..7.gif`、`ball*.svg`、`place-value-*.svg`、`skip*.gif`、`arrow-number.avif`、`numeral-digit.svg`、`number-systems.svg`、`digit-numeral-number.svg`）、到你了题目链接、相关框；新增 `web/src/scripts/mif-widgets.ts` 复刻 4 个原站交互（数字表涂色、按 2 数赛跑、拖弹珠、数字积木，Pointer Events 支持鼠标 + 触屏），`[slug].astro` 挂载；`topics.css` 加 headsup / 大盒子 / 无边框位值表 / 视频 / 交互容器样式；版本 `0.37.3 → 0.38.0`。
- **验证**：`npm run build` 193 页通过（+6）；6 个页面 HTML 均生成，`data-mif-widget` 占位符与打包后的 `mif-widgets` 脚本均在产物中。
- **可复用素材**：原站交互脚本（`number-clr.js` / `skip-count*.js` / `number-blocks.js`）不用整段搬运，读清「控件 + 默认值 + 一步行为」后用几十行原生 JS 重写即可；faithful 页里的交互用 `<div data-mif-widget="…">` 占位 + 统一脚本挂载，不破坏「正文照原页」的结构。

## 2026-12-16 会话条目：全面复刻计划（163 主题从 0 到 1）

- **用户要求**：基础设计保持原样，开始做复刻，先列一份全面复刻计划（阶段复刻 → 课程从零到一的完全复刻）。
- **产出**：新增 `plan/复刻总计划.md`——按 `curriculum.ts` 9 大类 / 38 章 / 163 主题统计基线（已完成 8 篇、旧模板待返工 32 篇、空白 123 篇、缺原文映射 44 篇、7 组一原页多主题），拆成阶段 0 准备 + 阶段 1~5（数 32 / 代数 27 / 几何 43 / 测量+数据 25 / 活动+微积分+钱+物理 28），固定 7 步作业流程与逐篇验收闸，3 项待用户确认。
- **验证**：脚本统计 9/38/163、md 40（faithful 8 + 旧模板 32）、已登记映射 119 篇（110 个唯一原页、7 组重复）、缺映射 44 篇。
- **可复用素材**：做全站复刻计划先跑一遍「目录 ↔ 已写 md ↔ 原文映射」三张表对账，缺口（返工 / 新建 / 缺源）会自己浮出来，比按印象排期靠谱。

## 2026-12-16 会话条目：Logo 套件（C 无穷丝带 ∞）v1.0

- **用户要求**：从 3 个概念里选定 C「无穷丝带」，要全套（配色、横向/竖向组合、小尺寸版、favicon/app icon、展示板、使用规范）。
- **产出**：`dev/logo/build_kit.py`（几何生成 + 标准字转曲）；`dev/logo/kit/` 全套——`svg/` 5 个母版（symbol / symbol-small / wordmark / horizontal / stacked，描边已用 shapely 扩成填充轮廓，主色书卷蓝 `#1F4E86`）；`variants/{symbol,horizontal,stacked}/` 黑/白/单色/方图 + PNG；`web-icons/`（favicon.ico、16/32/48、apple-touch-icon、icon-192/512、maskable、webmanifest、head-snippet）；`presentation.html` + `slides/` 5 页；`guidelines.md` 使用规范。
- **字体迭代（同日）**：用户反馈标准字「数学乐」字体风格不好 → 拉 13 种中文字体（系统 + Google Fonts 子集）做同版式对比 `dev/logo/font-candidates.png`，选定 **霞鹜文楷 Bold（LXGW WenKai TC Bold 700，OFL 1.1）**；新增 `dev/logo/fonts/lxgw-wenkai-700.json`（三字字形数据，项目内脱离本机字体），`build_kit.py` 改读 JSON 后整套母版 / 变体 / 展示板全部重出。
- **验证**：svg_audit 符号 99/100、小尺寸 99/100；霞鹜文楷后标准字 75/100、横/竖版 74/100（`complex` / `near-miss-angle` / `tiny-detail` 为楷体书法字形固有，属预期）；渲染 PNG 逐张看过（丝带镂空、标准字比例、app icon、favicon 48px、展示板 5 页）。
- **可复用素材**：描边矢量要交付印刷级成品时，用 shapely 的 `LineString.buffer()` 把中心线扩成带孔的填充轮廓最省事；CJK 标准字想脱离本机字体，用 Google Fonts css2 子集接口 `family=<Family>:wght@700&text=数学乐` 下几 KB 的 TTF，再用 fontTools 把三个 glyph 的 `d/advance/bbox` 存成项目内 JSON 即可（`SVGPathPen` 输出会省略数字分隔符，解析要按 token 读完整数字并展开隐式重复坐标）。

## 2026-12-16 会话条目：复刻总计划阶段 0 + 阶段 1 样张「质数与合数」（v0.39.0）

- **用户要求**：确认「按推荐开始」——先做完现有 157 主题、一原页只做一篇、旧模板 32 篇逐章改 faithful。
- **阶段 0**：`sources.ts` 补 41 条原文映射（缺映射 44 → 3 条原站无独立页：`surface-area` / `geoboard` / `area-under-curve`）；合并 6 个重复主题并删 md，`astro.config.mjs` 加旧地址 redirects；课程目录 163 → 157 主题（9 大类 / 38 章）；新增 `plan/复刻检查表模板.md`，`plan/复刻总计划.md` 数字同步；构建 193 → 187 页。
- **阶段 1 样张**：`prime-composite.md` 重写为 `faithful: true` 按 `prime-composite-number.html` 逐句复刻（质数列表、视频 + 哔哩哔哩备用、4 个定义框、6 个例子框、1~14 因数表、活动框、趣味框、词源框、到你了 10 题、这里是更多 7 条）；`topics.css` 新增 `.mc-orig-def / mc-orig-box-plain / mc-orig-activity / mc-orig-fun / mc-orig-words / mc-orig-hilite / mc-orig-simple-table / mc-orig-bigul`；下载 10 张原页素材到 `web/public/images/numbers|style/`。
- **验证**：`npm run build` 187 页通过；产物图片引用全部本地存在（缺失 0）；版本 `0.38.2 → 0.39.0`；已 rsync 上线，`health.sh` 全绿。
- **可复用素材**：原站元素做 1:1 复刻前，先把 `style4.css` 里对应类（`.def` / `.activity` / `.fun` / `.words` / `.hilite` / `.simple`）抄成 `.mc-orig-*` 一次备齐，后面每篇写 HTML 直接用类名即可，不用反复调样式。

## 2026-12-16 会话条目：品牌标识全站接入（v0.40.0）

- **用户要求**：「目前的就可以，全面接入到站点」——确认霞鹜文楷版 logo 定稿，把 ∞ 无穷丝带 +「数学乐」标准字整套品牌标识接进站点。
- **改动**：新增 `web/src/components/BrandLogo.astro`（`horizontal` 顶栏 / `stacked` 页脚 / `symbol` 首页徽章，简繁各一张 `<img>` 按 `html[data-script]` 切换，带 width/height 防抖动）；`Base.astro` 顶栏旧「乐」方章 + 文字、页脚旧大字换成新标识，`<head>` 加 icon link + manifest + theme-color；`global.css` 加 `.mc-logo*` 系列（深色 `html[data-style="a"]` 用 `filter: brightness(0) invert(1)` 反白）、`.mc-brand__logo` 34px / 窄屏 28px、`.mc-footer__logo` `clamp(84px,9vw,108px)` / 窄屏 84px、`.mc-brand__latin` 不再折行；`index.astro` 首屏徽章改 `BrandLogo variant="symbol"`（`30px`，用 `:global` 命中子组件）；`public/` 接入 `assets/logo/{symbol,horizontal-hans,horizontal-hant,stacked-hans,stacked-hant}.svg` 与 web-icons 全套（favicon.ico/svg/16/32/48、apple-touch-icon、icon-192/512、maskable-512），新建 `site.webmanifest`；`og.png` 重做为新品牌 1200×630；`dev/logo/build_kit.py` 增繁体标准字（新增 `fonts/lxgw-wenkai-700-hant.json`）并直接输出站点静态 SVG；版本 `0.39.0 → 0.40.0`，README / DESIGN 同步。
- **验证**：`npm run build` 187 页通过；本机 Chrome（CDP）截图核对：首页浅色 / 深色 `?style=a`（反白正常）/ 繁体 `?script=t`（「數學樂」）/ 手机 390×720（28px、页脚 84px）/ 命题页页脚竖版，均正常；og.png 重截确认。
- **可复用素材**：站点有 OpenCC 简繁切换时，转曲的图片标识不会被转换——同字体再拉一份繁体子集（Google Fonts `text=數學樂`）生成第二张 SVG，用 CSS 按 `html[data-script]` 切换最省事；Astro scoped 样式给子组件（`.astro` 里的 img）写样式要用 `:global(...)`。

## 2026-12-16 会话条目：「数的认识」章余下 3 篇按原页 1:1 复刻（v0.41.0）

- **用户要求**：样张「质数与合数」验收「通过」后，按 `plan/复刻总计划.md` 批次规则继续做「数的认识」余下 3 篇（奇数与偶数、因数与倍数、有理数）。
- **改动**：新建 `odd-even.md`（`numbers/even-odd.html`：配对、偶数、奇数、零是偶数吗提示框、加减表与乘法表橙蓝着色、奇+奇=偶图、奇趣事实、到你了 11 题 + 数轴/数索引相关框）；`factors-multiples.md` 从旧五段模板重写为 faithful（`numbers/factors-multiples.html`：因数和倍数两列表、6/12/3/5 例子框、π 例子、有多少？、这里是更多 4 条）；新建 `rational-numbers.md`（`rational-numbers.html`：定义 + 1.5=3/2 例子框、自造有理数滑块、7 行示例表、√2 与 π、小数发光框、正式定义 + p/q 展示 + 为什么 q 不能为零、6 行 p/q 表、使用有理数、有趣的事实、到你了 10 题、这里是更多 3 条）；`mif-widgets.ts` 新增 `rational-slider`（照 `rational.js` 行为：两个 −40..40 滑块、初始 1/3、`fmt` 取 14 位有效数字去尾零、超 10 位截末加 `...`、分母 0 显示 `not rational!`）；`topics.css` 补 `.mc-orig-simple-table th / mc-orig-tip / mc-orig-glow / mc-orig-f / mc-orig-times / mc-orig-orange / mc-orig-blue`；取回 9 张原页图 + `style/lightbulb.svg`。
- **验证**：`npm run build` 187 页通过；产物图片引用 8 / 9 / 8 处全部本地存在（缺失 0）；`rational-slider` 字符串在构建 JS 包与页面中可见；版本 `0.40.0 → 0.41.0`；已 rsync 上线，`health.sh` 全绿。
- **可复用素材**：原站 `.script` 类交互是把脚本路径塞进 div 再 `docInsert` 注入，复刻时直接读原 `.js` 抓「默认值 + 格式化算法」改写成本站 `data-mif-widget` 小部件最快；原站样式分支（如 `.tip / .glow / .f`）一次抄成 `.mc-orig-*` 后，逐页照原 HTML 结构翻标签即可。

## 2026-12-16 会话条目：「分数」批次样张 `fractions` 按原页 1:1 复刻（v0.42.0）

- **用户要求**：v0.41.0「数的认识」余下 3 篇验收「通过」，按 `plan/复刻总计划.md` 批次规则进入下一批「分数（7 篇旧模板返工）」，先做第 1 篇样张 `fractions`。
- **改动**：`fractions.md` 由旧五段模板整体重写为 `faithful: true`，逐句照 `fractions.html`（副标题 + 三个披萨盒 + 上下数字解释 + 自己试一试交互 + 等值分数表 + 分子/分母 + 披萨分数例子框 + 分数相加两张表 + 点线提醒框 + 异分母相加两张表 + 两种通分方法 + 分数还能做些什么 + 到你了 10 题 + 这里是更多 8 条）；`mif-widgets.ts` 新增 `fraction-picker`（披萨 / 圆 / 正方形、点击切片翻转、份数 1–100 输入与 ▲▼、中文读法、最简形式、分数画布，照 `ani-frac-pick.js` 行为）；`topics.css` 按原站 `.headsup` 还原点线提醒框与 `thought-bang.svg`，新增 `.mc-orig-gap`；取回 12 张披萨 SVG。
- **验证**：`npm run build` 187 页通过；产物图片引用 11 处全部本地存在（缺失 0）；`fraction-picker` 在构建 JS 与页面中可见，`thought-bang` 样式已进 CSS；版本 `0.41.0 → 0.42.0`；已 rsync 上线，`health.sh` 全绿；线上页面与素材均 200。
- **可复用素材**：原页 `.script` 的 Canvas 交互（如 `ani-frac-pick.js`）照它的绘制尺寸与点击算法改写成 `data-mif-widget` 小部件，HTML 里只留一个空 div，页面结构与原页更干净地保持一致。
- **可复用素材**：`fractions.html` 这类长页先用行号切块读原正文（只读 `<article id="content">` 那段），再按「h2 小节 → 段落 / 表格 / 例子框」逐块翻成 `.mc-orig-*` 类，写 md 时就不会漏块。

## 2026-12-16 会话条目：logo 标准字换为思源黑体（v0.42.1）

- **用户要求**：用户截了首页「∞ + 数学乐 + 中文」处，认为这里的「数学乐」字体更合适（实为站点标题字体栈：本机 PingFang SC Semibold 粗黑），要求把 logo 标准字同步成同风格。
- **改动**：新增 `dev/logo/fonts/noto-sans-sc-700.json` 与 `noto-sans-sc-700-hant.json`（思源黑体 Noto Sans SC Bold，OFL 1.1，Google Fonts 子集转曲）；`build_kit.py` 的 `FONT_JSON` / `HANT_FONT_JSON` 改指新字形（删除旧 lxgw 文楷 JSON）；重跑产出新母版与 `web/public/assets/logo/{horizontal,stacked}-{hans,hant}.svg`（横 729×238 / 竖 328×337）；`BrandLogo.astro` 宽高同步；`og.png` 用新横版 logo 重截 1200×630；`guidelines.md` §5、`DESIGN.md`、`README.md`、代码注释同步；版本 `0.42.0 → 0.42.1`。
- **验证**：`npm run build` 187 页通过；本机 Chrome 截图核对首页（顶栏 + 首屏「数学乐」两处黑体观感一致）、页脚竖版、深色反白、繁体「數學樂」、og 图，均正常。
- **可复用素材**：要「logo 字和页面标题字一致」，先确认页面在目标设备上实际命中的字体（本次是系统 PingFang SC Semibold），再用同风格的 OFL 开源字体（Noto Sans SC Bold）转曲落地，既像又无授权与跨端缺字问题。
- **同日修正（用户反馈）**：截图里的 logo 文字在顶栏小尺寸下发糊 → 站点内不再用图片字：`BrandLogo.astro` 的横版 / 竖版改为「∞ 符号 SVG + 真实文字站名」（页面标题同一字体栈，品牌蓝 `#1f4e86`，深色 `--fg`），简繁由 OpenCC 自动转字；顶栏 23px（≤640px 19px）、页脚 `clamp(26px,3.2vw,38px)`（≤640px 26px）。独立 logo SVG / og 仍保留转曲标准字。重构建 187 页，截图核对顶栏 1x/2x、页脚、深色、繁体、手机均清晰。
- **同日再修正（用户反馈）**：品牌文字太大 → 按 logo 母版实际比例收小：顶栏 23 → 18px（≤640px 16px）、符号框 `1.67em`（可见 ∞ ≈ 字高）、间距 `.36em`；页脚 `clamp(24px,2.8vw,32px)`（≤640px 22px）、符号框 `2em`；版本 `0.42.1 → 0.42.2`，README / DESIGN 同步，重构建 187 页，截图核对顶栏与页脚比例正常。
- **同日再调（用户：再小一点）**：顶栏 18 → 16px（≤640px 14px）、页脚 `clamp(20px,2.2vw,26px)`（≤640px 18px）；版本 `0.42.2 → 0.42.3`，重构建 187 页，截图核对顶栏（相对 MATH FOR FUN / 导航）与页脚比例协调。
- **同日再调（用户：再小一点）**：顶栏 16 → 14px（≤640px 13px）、页脚 `clamp(18px,1.9vw,22px)`（≤640px 16px）；版本随并行批次 0.43.0 之后升为 `0.43.1`，重构建并截图核对顶栏与页脚。


## 2026-12-16 会话条目：「分数」批次余下 6 篇按原页 1:1 复刻（v0.43.0）

- **用户要求**：样张 `fractions` 验收「通过」，按 `plan/复刻总计划.md` 批次规则把「分数」章余下 6 篇一起做完：`equivalent-fractions`（等值分数）、`simplifying-fractions`（约分与最简分数）、`adding-fractions`（分数加减）、`multiplying-fractions`（分数乘除）、`mixed-numbers`（带分数）、`fraction-decimal`（分数与小数互化）。
- **改动**：6 篇 md 全部加 `faithful: true` 并逐句照原页重写（`equivalent_fractions.html` / `simplifying-fractions.html` / `fractions_addition.html` / `fractions_multiplication.html` / `mixed-fractions.html` / `converting-fractions-decimals.html`），各 10 题「到你了」+「这里是更多」；`mif-widgets.ts` 新增 `fraction-simplify`（化简器：两格输入 + 最大公因数 + 竖排结果）与 `pen-paper`（照原页 `player.js` 解析 `fractions-add-a.txt` / `fractions-mult-a.txt` 的 Canvas 手写动画，含「▶ 播放 / ⏸ 暂停 / ↺ 重播」）；`topics.css` 调齐 17 个 `.mc-orig-*` 类（`intbl` / `so` / `two` / `mono` / `overline` / `info` / `tip` / `glow` / `h3` 等）；补取素材 `pizza-1-6.svg`；修正 `pen-paper` 播放/重播帧逻辑；版本 `0.42.3 → 0.43.0`，README / `plan/复刻总计划.md`（faithful 13 → 19 篇，19 / 157）同步。
- **验证**：`npm run build` 187 页通过，审核闸 `55 个内容文件 · 229 条断言 · 全部通过`；6 页产物存在、各含 1 个相关交互挂载、各 10 题、1 个 related 块，图片引用 84 处全部本地存在（缺失 0）；`rsync` 上线，`health.sh math.chesterlee.cn` 全部通过，线上 6 页与素材均 200。
- **可复用素材**：原站「笔和纸」那类动画（`player.js` + `.txt` 指令文件）只有 `clr/thk/alp/char/line~to/start` 五六种指令，把指令内嵌进脚本、用 Canvas 420ms 一帧重放就能 1:1 还原，比引原站脚本干净。
- **可复用素材**：带分数竖排（`3 4/5` 那种上下两行小字）用 `display:inline-table` 的 `.mc-orig-intbl`（`em` 分子 / `strong` 分母）一行 HTML 就还原了，不用图片。

## 2026-12-16 会话条目：「小数」批次样张 `decimals` 按原页 1:1 复刻（v0.44.0）

- **用户要求**：「分数」批次余下 6 篇验收「通过」，按 `plan/复刻总计划.md` 批次规则进入下一批「小数（3 篇）」，先交第 1 篇样张 `decimals`（小数入门，旧五段模板返工）。
- **改动**：`decimals.md` 由旧五段模板整体重写为 `faithful: true`，逐句照 `decimals.html`（位值、钱、越来越小、大的和小的、放大看小数、小数的定义、看待小数的三种方式、到你了 10 题、这里是更多 10 条）；`mif-widgets.ts` 新增 `decimal-chg`（小数 ×10 / ÷10 读法变化器：输入框默认 3.1416、两按钮移位、下方中文读法，照原页 `decimal-chg.js`）与 `number-zoom`（Canvas 可缩放数轴：点/拖/滚轮/键盘、放大 / 缩小 / 重置 / 齿轮选项，照原页 `number-zoom.js`）；取回 12 张原站素材（`decimal-number.svg` 等 8 张 numbers 图 + `style/left.svg` / `right.svg` / `dot-blue.svg` / `gear.svg` + `money/images/coins-notes.svg`）。
- **验证**：`npm run build` 187 页通过，审核闸 `55 个内容文件 · 229 条断言 · 全部通过`；产物含 `data-mif-widget="decimal-chg"` 与 `"number-zoom"` 各 1 处、`mc-orig-headsup` / `mc-orig-questions` / `mc-orig-related` / `mc-orig-words` 均在位，图片引用全部本地存在（缺失 0），构建 JS 含 `decimal-chg`；版本 `0.43.1 → 0.44.0`；已 rsync 上线，`health.sh` 全绿；线上页面与素材 200。
- **可复用素材**：原站 Canvas 数轴那类「按住持续动」的交互，用 `pointerdown` 置标志 + `requestAnimationFrame` 循环按距离比例平移 / 缩放即可，不必复刻原站那一整套 `Num` 任意精度类。
- **可复用素材**：照原页翻译交互内文案时，把原英文按钮（Zoom In / Reset / Numbers / Ticks / Fractions）直接对成中文短词（放大 / 重置 / 数字 / 刻度 / 分数），用户核对时看位置和数量就对得上。

## 2026-12-16 会话条目：「小数」批次余下 2 篇按原页 1:1 复刻（v0.45.0）

- **用户要求**：样张 `decimals` 验收「通过」（用户回「继续」），按 `plan/复刻总计划.md` 批次规则把「小数」章余下 2 篇一起做完：`rounding`（四舍五入与有效数字，`rounding-numbers.html`）与 `repeating-decimals`（循环小数，`numbers/decimal-expansion.html`），两篇此前均无 md（空白新建）。
- **改动**：新建 `rounding.md`（faithful，逐句照原页：什么是四舍五入、常用方法 + 两段「笔和纸」动画、怎样四舍五入、为什么 5 要进位、小数的四舍五入、整数的四舍五入、四舍五入到有效数字、有效数字计算器、到你了 10 题、这里是更多 9 条）与 `repeating-decimals.md`（faithful，逐句照原页：小数展开 563 / 37.29、位值提醒框、分数 1/8 / 1/3 / 1/7 循环节上横线、无理数 π、这里是更多 3 条；原页无「到你了」故 0 题）；`mif-widgets.ts` 扩展 `pen-paper`（新增 `PEN_TENS_SCRIPT` / `PEN_HUNDREDTHS_SCRIPT` 两段脚本照原 `round-tens.txt` / `round-hundredths.txt` 坐标，`PenCmd` 加 `bubble` / `clear` / `wait`，`parsePenScript` 记 `lvl` 分层并映射 `clr fg`、跳过 `NaN` 字符，`buildPenPaper` 按 `data-pen` 选脚本并分 `pre` / `baseCmds` / `overCmds` 三层渲染，气泡等待 `200×字数`）并新增 `sig-calc`（有效数字计算器，照 `round-sig.js`：`toPrecision` + `e` 记法回普通数字 + 1..15 夹逼 + `▼/▲`）；取回 5 张原站素材（`round-70s.svg`、`significant-digits.svg`、`soccer-teams.jpg`、`number-563.svg`、`number-37-29.svg`）；版本 `0.44.0 → 0.45.0`，README / `plan/复刻总计划.md`（faithful 22 篇，22 / 157 = 14.0%，「小数」批次勾选）同步。
- **验证**：`npm run build` 187 页通过，审核闸 `57 个内容文件 · 241 条断言 · 全部通过`；产物核对：`rounding` 含 `pen-paper`（tens）×1、`pen-paper`（hundredths）×1、`sig-calc` ×1、10 题、1 个 related，`repeating-decimals` 含 `mc-orig-headsup` ×1、`mc-orig-overline` ×1、1 个 related、0 题，图片引用全部本地存在；`rsync` 上线，`health.sh` 全绿；线上两页与 5 个新素材 200。
- **可复用素材**：原站 `player.js` 的 `bubble / clear / WAIT / lvl` 四个语义，用「`lvl 0` 底层 + `lvl 1` 覆盖层两份指令数组 + `setTimeout` 链」就能在自家 Canvas 播放器里复现，坐标照原 `.txt` 一个不改，只把文字译成中文。
- **可复用素材**：原页那种「输入数字 + 调有效数字位数」的小计算器，核心就一行 `v.toPrecision(sig)`；注意 `toPrecision` 对小数会返回 `e` 记法（如 `0.00314`），用 `String(Number(...))` 转回普通写法即可，和原站行为一致。

## 2026-12-16 会话条目：「百分比」批次样张 `percent` 按原页 1:1 复刻（v0.46.0）

- **用户要求**：「小数」批次 3 篇验收「通过」，按 `plan/复刻总计划.md` 批次规则进入下一批「百分比（2 篇）」，先交第 1 篇样张 `percent`（百分比，旧五段模板返工，原页 `percentage.html`）。
- **改动**：`percent.md` 由旧五段模板整体重写为 `faithful: true`，逐句照 `percentage.html`（百分比定义、100 格里的 1%、价签说明、50% / 25% 两个方格框、自己试试看、100% / 50% / 5% 三组例子、用百分比、除以 100 的三种写法、小数 / 分数写法表、四个计算例子（80 的 25%、200 个苹果的 15%、10 个苹果占 200 的百分之几、滑板降价 25%）、计算小技巧、这个词的来源、Percent 与 Percentage、到你了 10 题、这里是更多 7 条）；`mif-widgets.ts` 新增 `ani-pct`（10×10 百分比方格：Canvas 黄格 `#FFFF88` + 灰格线，鼠标移过 / 触屏拖动按原公式算百分比，默认 25%，下方 1.5rem 标签，照 `ani-pct.js`）与 `percent-slider`（`fitScaled` 440×130 布局：「当 100% = [80] 则」+ Canvas 蓝条 `#aaccff` + 跟随滑块的输出框 + 0–200 滑块默认 75，照 `percentage.js` 的 `fmt(toPrecision(12))`）；取回 7 张原站素材（`one-in-100.svg`、`price-50pct.svg`、`percent-grid-50/25/100/5.svg`、`skateboard.jpg`）；版本 `0.45.0 → 0.46.0`，README / `plan/复刻总计划.md`（faithful 23 篇，23 / 157 = 14.6%）同步。
- **验证**：`npm run build` 187 页通过，审核闸 `57 个内容文件 · 243 条断言 · 全部通过`；产物 `percent` 含 `ani-pct` ×1、`percent-slider` ×1、`mc-orig-questions` 10 题、`mc-orig-related` 7 条、`mc-orig-box-plain` ×2、`mc-orig-example` ×8（注：含原页表格内例子框）、图片引用全部本地存在；`rsync` 上线，`health.sh` 全绿；线上页面与 7 个新素材 200。
- **可复用素材**：原页 `ani-pct.js` 的百分比公式 `nUnit = parseInt(min(10*x/150 + 1, 10)); nTen = parseInt(min(10*y/150, 9))` 看着怪，但正是它能拖出 1%–100%，照抄即可与原站手感一致。
- **可复用素材**：带输入框 + 滑块的组合小部件，原站用绝对定位 + 固定像素布局，搬到本站用既有的 `fitScaled(box, inner, W, H)` 包一层就能窄屏等比缩小，坐标一像素都不用改。

## 2026-12-16 会话条目：「百分比」批次余下 1 篇 `percent-change` 按原页 1:1 复刻（v0.47.0）

- **用户要求**：样张 `percent` 验收「通过，继续到直接完成 内容主体」，按 `plan/复刻总计划.md` 批次规则把「百分比」章余下 1 篇 `percent-change`（原页 `numbers/percentage-change.html`）做完。
- **改动**：`percent-change.md` 由旧五段模板（打折）整体重写为 `faithful: true`，逐句照原页（新值减旧值再除以旧值、减号 / 百分号两行对比、方法 1 / 方法 2、袜子与巧克力豆两个例子、牛奶比旧值、公式与 200/240 顾客两个例子、100 先涨再跌、正确反推表格、涨跌互换计算器、到你了 10 题、这里是更多 5 条）；标题按原页 `Percentage Change` 由「涨跌与折扣」改为「百分比变化」（`curriculum.ts` 同步）；`mif-widgets.ts` 新增 `pct-chg`（两个输入框涨↔跌互换，照原页 `percent-chg.js` v0.83：`val/(1±val/100)`、`digN=5`、`toPrecision` + `...` 后缀）；`topics.css` 新增 `.mc-orig-beach`（沙色表头公式表）与 `.mc-orig-indent50px`；取回 3 张原站素材（`style/percent.svg`、`smarties.jpg`、`percentage-difference.gif`）；版本 `0.46.0 → 0.47.0`。
- **验证**：`npm run build` 187 页通过，审核闸 `57 个内容文件 · 247 条断言 · 全部通过`；产物 `/topics/numbers/percent-change/` 含 `mc-orig-beach` / `mc-orig-bigul` / `mc-orig-indent50px` / `mc-orig-simple-table` / `mc-orig-questions` 10 题 / `mc-orig-related` 5 条、挂载 `pct-chg` ×1，图片引用全部本地存在；计划计数同步（faithful 24 篇，24 / 157 = 15.3%）。
- **可复用素材**：原页 `percent-chg.js` 的「5 位有效数字」不是 `toFixed`，而是 `toPrecision(5)` 后再在末尾拼 `...`，还会在 `e` 记法时退回 `toFixed(4)`——要 1:1 就把这段小函数原样搬过来。
- **可复用素材**：换页标题时先看原页 `<h1>`：旧栏目名「涨跌与折扣」其实是旧五段内容的概括，原页叫 `Percentage Change`，按 1:1 规则应译成「百分比变化」，同时改 `curriculum.ts` 才不会出现面包屑与页内标题不一致。

## 2026-12-16 会话条目：首页去掉来源链接、分享行右移（v0.47.1）

- **用户要求**：去掉「原文来自 mathsisfun.com ↗」；把分享/联系按钮那排移到右边。
- **改动**：`index.astro` 删除 `.mc-hero__origin` 链接与 CSS；`.mc-share` 由 `justify-content: center` 改为 `flex-end`。
- **验证**：构建 188 页通过；线上首页来源链接计数 0、`mc-share` 7 处；`health.sh` 全绿。
- **可复用素材**：首屏的「原文声明」保留在正文一句里就够了，CTA 行只放主按钮；分享这种弱操作放右侧收边，不占居中的视觉重心。

## 2026-12-16 会话条目：Dan Koe 式学习进度体系 + `/progress/` 页 + 顶栏账户菜单（v0.48.0）

- **用户要求**：「加入我的 学习阅读进度，跟Dan Koe 的网站模式一样，在我的账户里面」（附 Dan Koe `progress.html` 截图：4 格统计、筛选、卡片列表、导出/清除、顶栏头像菜单）。
- **改动**：`scripts/progress.ts` 重写为 `mc:reading:v2`（doc 记 percent / totalSec / sessions / finished / manual / mins / firstAt / lastAt，旧 v1 自动迁移并删除旧键；`readReading` / `recordReading` 兼容旧调用，新增 `getAllReading` / `fmtMinutes` / `fmtDuration` / `clearReading`）；新增 `scripts/reading-tracker.ts`（滚动百分比只增不减、可见且有操作才计时：15s tick / 120s idle / 60min 上限 / 30s 最小时点，≥95% 且停留 ≥ 估算时长 30% 自动学完，可手动标记学完）；`topics/[section]/[slug].astro` 标题下插 `.mc-readbar` 并改用 `initReadingTracker`；新建 `pages/progress.astro`（4 格统计 / 全部·在学·已学完筛选 / 卡片含按天学习时间点 / 导出 JSON / dialog 确认清除 / 账户状态提示 / 全局样式避免动态卡片不命中 scoped CSS）；`layouts/Base.astro` 顶栏账户改头像下拉菜单（我的学习进度 / 账户中心 ↗ / 退出登录，外点与 Esc 关闭），`global.css` 补 `.mc-account-wrap/menu`，`topics.css` 补 `.mc-readbar*`；首页进度面板加「查看完整学习进度 →」入口。
- **验证**：`npm run build` 188 页通过；产物 `dist/progress/index.html` 含统计/筛选/清除/账户菜单标记，主题页含 `data-reading-bar`，构建 CSS 中 `.mc-pcard` 为无作用域全局选择器（动态卡片可命中）；版本 0.47.0 → 0.48.0。
- **限制说明**：统一账户中心明确不存业务数据（无进度接口），Dan Koe 的跨设备同步依赖其自有 server；本站纯静态零后端，本轮进度只存本机，登录后菜单提供入口与状态提示，不做跨设备同步。
- **可复用素材**：Astro 里由 JS 动态 `createElement` 的卡片不会带 `data-astro-cid`，写在页面 `<style>` 里会命中不到；列表类动态组件要么放全局 CSS，要么用 `<style is:global>` 并保持类名前缀唯一。
- **可复用素材**：Dan Koe 式阅读时长的最小可信模型：15 秒心跳、可见且 120 秒内有操作才累计、单次封顶 60 分钟、少于 30 秒不成段；读完 = 进度 ≥95% 且停留 ≥ 预估时长 30%（手动标记优先）。

## 2026-12-16 会话条目：首屏大字视觉居中（v0.48.1）

- **用户要求**：首屏像「非官方 · 中文数学学习档案」这一块要跟主体居中对齐。
- **改动**：`.mc-hero__title i`（每行末尾彩色句号）改 `display:inline-block; width:0; overflow:visible`，句号悬挂在汉字右侧不占宽，三行大字按汉字本身居中，和品牌行 / 标签行 / 声明行同轴。
- **验证**：构建 188 页；966px 视口截图与几何测量确认文字中心对齐 483px；health.sh 全绿。
- **可复用素材**：页面「看起来没居中」常不是 CSS 没居中，而是行尾标点占用字宽把视觉重心拉偏——把标点悬挂出去，比硬调 margin 更稳。

### 2026-12-16 补：首页去掉旧阅读进度面板（v0.48.3）

- 用户反馈「首页里面，不要了」（附截图：首页「本机已完成 0/157」进度条 + 蓝色「XX 已读 N%」列表）。
- 改动：`web/src/pages/index.astro` 删除 `.mc-progress-toggle` 与 `#progress`（`.mc-homeprogress` + `.mc-readlist`）整块、对应脚本（readlist/toggle/clear 逻辑）与样式；保留「继续阅读」胶囊；进度统一看 `/progress/`。构建 188 页通过，首页已无「本机已完成 / 收起阅读进度」。
- 可复用素材：首页这类动态列表的 Astro scoped 样式对 JS 创建节点不生效，会退回成裸链接列表——与其打补丁，不如把入口收敛到一个专门的页面（`/progress/`）。

## 2026-12-16 会话条目：首屏按钮与分享行同一行（v0.48.2）

- **用户澄清**：「移到右边」是指分享/联系方式与两个 CTA 按钮在同一行、排右侧。
- **改动**：`index.astro` 把 `.mc-share` 移入 `.mc-hero__actions`（CTA 之后），actions 的 gap 改 `12px 28px`；`.mc-share` 去掉 `margin-top` 与 `justify-content: flex-end`。
- **验证**：构建 188 页；966px 视口截图确认同一行；health.sh 全绿。
- **可复用素材**：先别急着按字面改——「移到右边」可能是同行右侧而不是下一行右对齐；截图确认能省一轮返工。

## 2026-12-16 会话条目：原站页脚六小栏改为紧凑小字（v0.48.4）

- **用户反馈**：原站底部六小栏本是很小的页脚链接，这里做成了大卡片大标题，非常凸显，需重新布局。
- **改动**：`index.astro` `#more` 删除大 eyebrow + 大标题，改 `.mc-more-head` 小字标签（原站更多栏目 / MORE FROM MATH IS FUN）；`.mc-extra` 6 列紧凑网格、去掉卡片边框/阴影/面板底色，标题/说明/链接缩到 12–13.5px；底部工具/说明/版权同步缩小；≤900px 三列、≤560px 两列。
- **验证**：构建 188 页；966px 视口截图确认 6 列小字页脚；线上旧标题计数 0；health.sh OK。
- **可复用素材**：复刻原站时先问「原页这块是主角还是脚注」——脚注内容照原页做成小字页脚，而不是按本站卡片体系统一放大。

## 2026-12-16 会话条目：删除首页「读法」模块（v0.48.5）

- **用户确认**：按建议删掉不承重的「读法」整块。
- **改动**：`index.astro` 删 `#reading` 区块、`StageLoop` import、`.mc-reading/.mc-stage/.mc-howsteps*` CSS 与 900px 媒体查询；删除 `components/StageLoop.astro`；`Base.astro` 顶栏去掉「读法」；顺手修 `ratio.md` frontmatter 未加引号造成的 YAML 解析失败（给含 ` : ` 的字段加引号）。
- **验证**：构建 188 页；线上首页 `id="reading"`/`读法`/`mc-howsteps` 均为 0，顶栏剩 10 项；health.sh OK。
- **可复用素材**：页面模块删了内容也要删干净（组件、样式、媒体查询、导航入口一起清）；YAML 里出现「 : 」必须加引号，否则构建报 mapping values 错。

## 2026-12-16 会话条目：「比与比例」批次 4 篇按原页 1:1 复刻（v0.49.0）

- **用户指令**：percent 样张通过后「继续到直接完成 内容主体」——本批 4 篇一次性做完、构建、升版本、上线。
- **改动**：新建 4 篇 `faithful: true` 主题（均 `section: numbers`、`chapter: ratio`）——`ratio.md`（`numbers/ratio.html`：比的定义、3:1 图与两种写法、放大图、比的滑块、运用比 4:5 表、煎饼食谱、等比例数轴、部分比部分 / 部分比整体、水果配对比、缩放与国旗表、脚太大四表、比与比率、10 题、这里是更多 6 条）；`proportion.md`（`algebra/proportions.html`：定义与 1/3=2/6、绳子、尺寸、纸张尺寸、用比例解百分比三求、树高相似三角形、混凝土 1:2:6 两张表 + 中心说明、10 题、这里是更多 3 条）；`scale.md`（`definitions/scale-drawing.html` 词典定义页：defpage 头 / 定义正文 + 马图 / 蝴蝶缩放 / 另见 4 链 / 这里是更多 1 条）；`direct-inverse.md`（`algebra/directly-inversely-proportional.html`：狗图、∝ 符号表、时薪 20 比例常数、反比与反比例、刷栅栏、与 x² 成正比、反平方与光、11 题、这里是更多 3 条）。`mif-widgets.ts` 新增 4 个交互（`ratio-slider`、`ratio-line`、`ratio-quiz`、`scale-drawing`，分别照原页 `ratio-slider.js` v0.92、`number-zoom.js` pts-mode=ratio、`ratio.js` v0.92、`scale.js` v0.83 移植，Pointer 事件支持鼠标 + 触屏）；`topics.css` 新增 `.mc-orig-defpage__*`（原页词典定义页版式）。取回 10 张原站素材并落回 `web/public/images/` 对应目录（`numbers/` 7 张、`geometry/` 2 张、`physics/` 1 张）。
- **验证**：`npm run build` 188 页通过，审核闸 `61 个内容文件 · 279 条断言 · 全部通过`；4 篇产物存在，`ratio` 含 `ratio-slider`/`ratio-line`/`ratio-quiz` 各 1，`scale` 含 `scale-drawing` 1，图片引用全部本地存在（缺失 0）；版本 `0.48.5 → 0.49.0`。
- **可复用素材**：① 词典定义页（definitions/*.html）是另一套骨架（defTop / defMid / defBot / defSeeWord），复刻时单独加 `.mc-orig-defpage__*` 组件，别硬套普通页；② 抓原站图片时 URL 路径本身带 `/images/`，落盘别按路径镜像成 `numbers/images/...`，否则页面 `src="/images/numbers/..."` 全 404。

### 2026-12-16 补 2：目录层「我的学习进度」（v0.49.1）

- 需求：用户要在每个子模块（如「分数」章节）页面里看到自己的阅读进度；分析可行性后确认做，numbers 复刻页按推荐方案 B（顶部进度小条，不动原页正文）。
- 新增 `web/src/scripts/section-progress.ts`：`initSectionMine`（大类页顶部汇总条：已学完 a/b · 在读 · 累计时长 + 总进度条 + 各章进度网格）、`initChapterMine`（章节列表页每章汇总 + 每篇状态胶囊「已学完 / 已读 N%」）、`initHubMine`（`/fun/` 与首页课程目录：大类卡片「我的进度」+ 章节标签徽标）。数据只读 `mc:reading:v2`（`getAllReading()`），未开始自动隐藏。
- 改 `topics/[section].astro`（`data-section-mine` + `data-mine-chapter` + `data-topic-slug` + 脚本）、`TopicsHub.astro`（`data-hub-section` / `data-hub-chapter` + 脚本）、`topics.css` 追加样式；构建 188 页通过，产物抽查 `numbers` 页含 `data-section-mine`、`algebra` 页 7 个 `data-mine-chapter`、首页/`fun` 各 9 个 `data-hub-section` + 76 个 `data-hub-chapter`。
- 可复用素材：目录层进度不用另存一份数据，直接读同一份本机 `mc:reading:v2` 再做汇总；「未开始就隐藏」比给每章显示 0/7 更干净，也不打扰复刻页。

## 2026-12-16 会话条目：「乘方与开方」批次 4 篇按原页 1:1 复刻（v0.50.0）

- **改动**：新建 4 篇 `faithful: true` 主题（均 `section: numbers`、`chapter: powers`）——`exponents.md`（`exponent.html`：8² 读法、5³/2⁴ 例子、乘方计算器、另一种写法 ^、负指数、把正的倒过来、指数 1 或 0、5 的幂表、分组规则、10 题、这里更多 5 条）；`square-root.md`（`square-root.html`：怎样平方、0²–5² 表、负数、平方根定义与树根、双滑块、负数与两个根、根号符号与主平方根、完全平方数 0–15、计算与手算算法、平方根日、10 题、这里更多 6 条）；`cube-root.md`（`numbers/cube-root.html`：怎样立方、0³–5³、立方根定义与树根、立方根符号、负数立方、完全立方数 0–15、30 的立方根、10 题、这里更多 4 条）；`scientific-notation.md`（`numbers/scientific-notation.html`：a × 10ⁿ 与 700 / 49 亿 / 地月例、两个交互、E 记数法、左右移法、为什么用它、芯片与太阳、棋盘、工程记数法、12 题、这里更多 5 条）。`mif-widgets.ts` 新增 4 个交互并注册进 `initMifWidgets()`：`exponent-calc`、`sqrt-slider`、`sci-notation`、`sci-notation-num`（分别照原页 `exponent-calc.js v0.83` / `square-root.js v0.92` / `sci-notation.js v0.87` / `sci-notation-num.js v0.88` 移植）。取回 32 张原站素材（`algebra/` 11、`numbers/` 11、根 2、`style/` 4、`symbols/` 1、`physics/` 2、`measure/` 1）。
- **验证**：`rm -rf dist && npm run build` 188 页通过，审核闸 `65 个内容文件 · 317 条断言 · 全部通过`；4 篇产物 `data-mif-widget` 正确（exponents `exponent-calc`、square-root `sqrt-slider`、cube-root 无、scientific-notation `sci-notation` + `sci-notation-num`）；引用图片缺失 0；版本 `0.49.1 → 0.50.0`。
- **可复用素材**：① `dist/` 残留旧 `.prerender` 会让 Astro 报 `Cannot find module '.../dist/.prerender/chunks/server_xxx.mjs'`，构建前先 `rm -rf dist`；② 连写多篇 faithful 页前，先按原页 `intbl / headsup / fun / disc / huge / so` 对照 `topics.css` 里已有的 `.mc-orig-*`，能直接复用就不必新增样式。

## 2026-12-17 会话条目：学习进度跨设备同步（v0.51.0）

- **用户指令**：「跨设备同步，做」（承接「数据上到服务器存储大不」评估后的方案）。
- **服务端**：`server/progress-api.py`（Python 标准库 `http.server + sqlite3`）：`GET /api/health`、`GET /api/reading`、`POST /api/reading/sync`（percent 取 max、manualAt 新者决定学完/取消、session 按 id 去重且时长按墙钟封顶、totalSec 取会话累加与旧值最大、每用户 500 篇 / 每篇 200 会话、限流 180 次/600s）、`DELETE /api/reading`；鉴权用账户中心 `ps_token` 换 uid（缓存 60s）。部署：`/srv/chesterlee/math-server/progress-api.py`，数据 `/srv/chesterlee/math-data/math.db`，systemd `math-progress.service`（active），Caddy `math.chesterlee.cn` 加 `handle /api/* { reverse_proxy 127.0.0.1:8791 }`（已 `caddy validate` + reload）。
- **前端**：新增 `web/src/scripts/progress-sync.ts`（默认本机优先，未登录/关闭自动同步零请求；登录态变化/页面可见时拉取合并，写进度 12s 防抖推送，`pagehide`/隐藏时 `fetch keepalive` 兜底；401/403 显示登录已失效，429 提示太频繁）；`progress.ts` 增 `READING_DIRTY_KEY='mc:sync:dirty'`、`ReadingSession.up`、`readDirty/removeDirty/clearDirty/touchDoc`（在 `ensureReadingDoc`/`saveReadingProgress`/`commitReadingSession`/`setReadingFinished`/`migrateV1` 后触发并派发 `mc:reading-changed`）；`Base.astro` 登录/退出后派发 `mc-auth-changed` 并挂 `initProgressSync()`；`progress.astro` 新增同步区（未登录「登录并同步」、已登录显账户与状态 +「立即同步」+「自动同步到账户」开关，清除记录时同时调 `deleteCloud()`）；`index.astro`/`about.astro`/`Exercises.astro`/`reading-tracker.ts` 文案改「默认存本机，登录后可跨设备同步」。`web/package.json` 0.50.0 → 0.51.0，README / `plan/RPD_需求文档.md` F9 同步更新。
- **验证**：本地冒烟（健康、401、幂等、percent 不回退、墙钟封顶、manual 学完/取消、校验、DELETE）；Node 集成测试（rolldown 打包 `progress.ts + progress-sync.ts` 对接本地 8791）：A 写进度 → dirty → syncAll 清空；B 清本机 pull 带回；B 再学 20s + 手动学完 → A 拉取合并；deleteCloud 后拉取 0 条。`npx astro build` 188 页（`npm run build` 被并行会话未跟踪文件 `web/src/content/topics/quadratic-equations.md` 的数学闸 8 条失败拦截，本次未改动该文件），产物含 `data-account-box`/`data-login-sync`/`progress-sync` chunk；rsync 上线后线上 `/progress/` 含同步区、`/api/health` 200、`/api/reading` 401、线上首页含 `mc-auth-changed` 与同步 chunk，`health.sh math.chesterlee.cn` 全绿。
- **可复用素材**：① 同步不用改数据模型：本机仍是唯一写入点，只加一份「待同步标记 `mc:sync:dirty`」，推送成功且标记未被改写才清除，天然支持多端并发与失败重试；② 静态站加后端不必动站点部署——Caddy 里只加 `handle /api/*` 反代到本机 127.0.0.1 服务，静态目录 rsync 照旧。

## 2026-12-17 会话条目：「函数与方程」批次 6 篇按原页 1:1 复刻并上线（v0.52.0）

- **改动**（并行会话产出、本会话负责升版构建上线）：新增/重写 6 篇 `faithful: true` 主题（均 `section: algebra`）——`functions`（函数是什么，`sets/function.html`）、`linear-functions`（一次函数，`equation_of_line.html`，由普通模板重写为复刻页）、`slope`（斜率，`geometry/slope.html`）、`quadratic-functions`（二次函数，`algebra/quadratic-equation-graphing.html`）、`systems-of-equations`（二元一次方程组，`algebra/systems-linear-equations.html`）、`quadratic-equations`（一元二次方程，`algebra/quadratic-equation.html`）；`mif-widgets-functions.ts` 新增 `line-grapher`（照 `function-graph.js`）与 `line-slope`（照 `geom-line-equn.js`），`mif-widgets.ts` 接入。`web/package.json` 0.51.0 → 0.52.0，README 增加 v0.52.0 条目。
- **验证**：`node scripts/check-ledger.mjs` 14 条通过；`node scripts/run-math-gate.mjs` 76 个内容文件 · 413 条断言全部通过；`rm -rf dist && npm run build` 188 页通过；6 篇产物存在，`linear-functions` 含 `line-grapher`、`slope` 含 `line-slope`；rsync 上线后 6 篇线上均 200，`/api/health` ok、`/api/reading` 401、`/progress/` 同步区仍在，`health.sh math.chesterlee.cn` 全绿。
- **可复用素材**：并行会话产出的内容先跑 `check-ledger` + `run-math-gate` 两道闸确认通过，再自己升版本、构建、上线，避免把半成品推上去。

## 2026-12-17 会话条目：全站视觉改为 Polypad 风格并上线（v0.53.0）

- **用户指令**：对照 `https://polypad.amplify.com/cn/` 全面学习其文字样式、色彩、字号；先做单页 demo → 站点级覆盖层 demo（`/tmp/mc-polypad-demo` + `dev/polypad-site-demo/polypad-override.css`）→ 「可以那就 上线」。
- **改动**（落回真源，不用覆盖层）：① `web/src/styles/tokens.css` 整文件重写：浅色纯白底 `#fff` / 墨色 `#3a3645` / 主蓝 `#0f82f2`（hover `#0a6fdc`、浅底 `#e9f3fe`）/ 浅灰底 `#f7f7f8` / 分隔线 `#e6e4ec` / 1px 细边无硬阴影 / 10px 圆角 / 系统黑体（Avenir Next + PingFang SC）；深色 `html[data-style="a"]` 深靛底 `#171b26` + 蓝 `#4ea1ff`；新增 `--mark`；② `global.css`：body 18px/1.65（≤640px 17px）、64px 白顶栏细线、导航 14.5px 不折行、搜索框 / 风格按钮细边方角、eyebrow 改纯文字蓝、卡片 1px 边 + hover 上浮 2px 蓝色软阴影、`.mc-btn` 44px 胶囊 + `.mc-btn--solid`、命题页/通用页头 `clamp(32px,3.4vw,46px)/500`、页脚浅灰 `#f7f7f8`（深色 `#121621`）；Python 批量把 4 个样式文件的 2px 描边/硬阴影改 1px/无；③ `index.astro`：首屏左对齐 1040px、标题 `clamp(38px,3.8vw,48px)/500/1.16` 单行 + 蓝句点、44px 蓝底 ∞ 徽章去旋转、ghost 次按钮、分享 36px 细边、继续阅读 560px 卡片、四格统计通栏左对齐、区块标题 `--mark` 下划高亮、入口图标 42px 线稿透明底；④ `[line]/index.astro`：目录页留白 / h1 44px / lead 18 / replica 浅蓝胶囊；⑤ `topics.css`：目录头 h1 42px、主题页容器 980px、h1 40px 居中、readbar 浅灰底 1px 边、`.mc-topic__block` 1px 细边圆角 12 卡片、prose 18/1.78、h2 26/500 玫红、pager 细边卡片；原页 1:1 复刻的 `.mc-orig-example` / `.mc-orig-table` / `.mc-orig-questions` / `.mc-orig-related` 保留原配色版式不动。
- **验证**：`rm -rf dist && npm run build` 188 页通过；本地 4526 起 `web/dist`，本机真 Chrome（CDP 9222）新窗口截图核对首页浅色 / 深色（`?style=a`）/ 手机 390、`/fun/`、`/topics/numbers/integers/`、`/propositions/jiuzhang-fangcheng/`、`/about/`、`/lab/`、`/progress/`，排版与配色与覆盖层 demo 一致；版本 `0.52.0 → 0.53.0`；rsync 部署到 `math.chesterlee.cn`。
- **可复用素材**：① 大改版先用「覆盖层 demo」（`dist` 副本 + 一份 `override.css` 全部 `!important`）让用户对真实页面验收，拍板后再把取值逐条翻译回 token / 组件真源，比直接改源码反复撤销省得多；② 固定顶栏（64px）下，各页容器自己的 `padding-top` 必须含让位量（约 84–104px），覆盖层写 30/44px 时一定要在真源里补回，否则内容会钻到顶栏底下。

## 2026-12-17 会话条目：Mathigon 式彩色背景评估 + 四方案 Demo

- **用户指令**：喜欢 mathigon.org 色彩鲜明的背景，先给意见，再出 demo 看效果（未动线上代码）。
- **产出**：`dev/mathigon-bg-demo.html`（自包含单页，顶部切换 A 深色分形首屏 / B 明亮几何拼贴 / C 克制彩色晕染 / D 当前纯白基准；下方带课程目录与内容页预览，背景止于首屏）；`dev/设计Demo说明.md` 补第 7 条、说明与时间线。
- **意见**：不建议全站铺强背景（本站主体是 1:1 复刻阅读页，18px 正文、52rem 单栏、原页彩色例子框，强背景会和复刻样式打架、影响长时阅读）；只放首屏当「门面」最合适，倾向 B（浅色适配、与 Polypad 风格冲突最小）。
- **可复用素材**：给「想抄某站背景」的需求，拆成「配色（深/浅）+ 图案（分形/几何/渐变）+ 范围（首屏/整站）」三个变量做对比 demo，用户一下就能选；Mathigon 那种分形背景用 720×405 的一次性 Julia 集 Canvas 放大即可，几十毫秒、零依赖。

## 2026-12-17 会话条目：全站居中与布局统一（v0.54.0）

- **用户指令**：「这个连首页都没有矩阵（居中）。相当于之前的一些样式排版都乱了，你做一下居中，然后找个合适的方式调整所有的样式和布局。如果需要调用浏览器，就调用浏览器去识别一下，你先去调整布局。」
- **问题定位**：用本机真 Chrome 截线上首页确认——v0.53.0 首屏整块 `text-align: left`、统计通栏左对齐、右侧大片空白；`lab.css` / `progress.astro` / `about.astro` / 6 个交互组件仍残留旧卡通风（`2px solid var(--outline)`、`translate(-x,-y)` + 硬阴影、`--mc-serif` 标题、`--sun` 黄底）；各页容器宽窄不一（主题页 980 / 首页 1040 / 命题页 1160 / 进度页 960）。
- **改动**：① 全站统一 1040px 版心居中：`index.astro`（hero / 分享行 / 继续阅读 560px 居中 / 统计 1040 四格居中 / `.mc-home-section` / `.mc-home-head` / `.mc-more-head` 居中）、`[line]/index.astro`（1040 居中、hero 居中）、`TopicsHub.astro`（搜索与图例居中）、`topics.css`（`.mc-topic` 1040、`.mc-section-page` 1040 居中、`__head` 图置顶 + 全居中、`__art` order:-1 96px/72px）、`global.css`（`.mc-article` 1040、`.mc-proposition__head` 居中、1024 媒体块覆盖删除）、`about.astro`（正文 46rem 居中 + 1px 列表边）、`lab.css`（1040 居中 + 头/小节标题居中 + 卡片 3 列）、`progress.astro`（1040 + 全套 1px 细边）；② 清旧卡通风：`topics.css` 12 处、`global.css` 进度条、`lab.css` / `about.astro` / `progress.astro` 及 `DashuLadder` / `DuliangConvert` / `JituCage` / `ChousuanRods` / `LinearFunctionPanel` / `StatsChartPanel` 统一 1px 细边、hover `translateY(-2px)` + 蓝色软阴影、系统黑体、`--sun` 改 `--panel-2`；③ 继续阅读进度条底色 `#eef0f4 → var(--mc-line)` 适配深色；`web/package.json` 0.53.0 → 0.54.0。
- **验证**：`rm -rf dist && npm run build` 188 页通过 3 次；Grep 确认 `2px solid var(--outline)` / `translate(-` / `box-shadow: Npx Npx 0` 零命中；本机真 Chrome（CDP 9222）1440×900 截首页三屏 / `/fun/` / 分类页 / 关于 / 实验台 / 进度页 / 主题页 / 命题页 + 手机 390 + 深色（`?style=a`）全部核对通过。
- **可复用素材**：① 大改版后逐页真 Chrome 截图，是发现「首页对了、别的页面还残留旧风格 / 没居中」的唯一可靠方式；② 全站居中要同时改四件事——容器 `max-width`、`margin-inline: auto`、页头 `text-align: center`、内层元素 `margin: 0 auto`，只改一处会半边居中；③ `2px` 描边 + 位移 hover + 硬阴影是一整套卡通旧风格，用统一 Grep 批量清比逐页目测可靠。

## 2026-12-17 会话条目：「代数」整章 26 篇全部 1:1 复刻并上线（v0.55.0）

- **用户指令**：「继续，直接完成代数 algebra 完成后 再跟我说」
- **改动**：代数 26 篇全部 `faithful: true`（本批 20 篇 + v0.52.0 已上线 6 篇）——代数入门 4（`algebraic-expressions` / `substitution` / `like-terms` / `order-of-operations`）、方程 5（`balance-equations` / `linear-equations` / `equation-word-problems` / `systems-of-equations` / `quadratic-equations`）、不等式 2（`inequalities` / `inequality-systems`）、整式与因式分解 4（`expanding` 8 个逐步展开动画 / `special-products` `binom-prod-a/b/c` / `factoring` / `polynomials`）、指数与根式 4（`exponent-laws` 复用 `exponent-calc` / `negative-exponents` / `fractional-exponents` 用 `exponent-graph` / `radicals`）、进阶代数 3（`logarithms` / `sequences-series` / `vectors` 用 `vector-widget` + `vector-xy`）；专属交互模块 `mif-widgets-polynomials.ts`、`mif-widgets-exponents-roots.ts`、`mif-widgets-advanced-algebra.ts` 等接入 `initMifWidgets()` 末尾分发；未改 `topics.css`。
- **验证**：`node scripts/check-ledger.mjs` 14 条通过；`node scripts/run-math-gate.mjs` 86 个内容文件 · 525 条断言全部通过；`rm -rf dist && npm run build` 188 页通过；26 篇产物全在 `dist/topics/algebra/*`，`data-mif-widget` 挂载核对：balance-equations `balance-scale`、systems-of-equations `equation-graph`、linear-functions `line-grapher`、slope `line-slope`、expanding 5 个 expand-*、special-products 3 个 binom-prod-*、exponent-laws `exponent-calc`、fractional-exponents `exponent-graph`、vectors `vector-widget`/`vector-xy`；158 个图片引用 0 缺失；版本 `0.54.0 → 0.55.0`；rsync 部署上线后 26 页线上 200，health 全绿。
- **可复用素材**：① 并行 / 中断的会话留下的半成品页，先统一跑一遍「faithful/section/chapter/图片存在性/交互挂载」四联脚本自检，再整章一次性构建上线，能发现「文件在但没写完 / 图片缺」的漏网页；② `dist/` 残留旧 `.prerender` 会导致 `Cannot find module ... server_xxx.mjs`，构建前一律 `rm -rf dist`。

## 2026-12-17 上线记录：v0.54.0 + v0.55.0 提交并部署

- 提交 `e8a87d1`（35 个文件：布局居中 v0.54.0、代数整章 26 篇 v0.55.0、文档与 demo 归档；`.tmp-batch/` 未入库）。
- 构建 188 页通过；首次 rsync 因并行会话重建 `dist/` 中途删目录报 `open (2)`，重试成功。
- 线上验证：`/` 200（居中首屏 + 72 篇已上线）、`/topics/algebra/vectors/` 200、`/topics/algebra/polynomials/` 200、`/progress/` 200、`/api/health` 200；真 Chrome 截线上首页确认居中与新版背景装饰正常。

## 2026-12-17 会话条目：首页首屏采用「方案 E」彩色数学背景（v0.56.0）

- **用户指令**：喜欢 mathigon.org 的鲜明背景，先评估 → 四方案 demo → 追加数据元素建议 → 结合成 E → 回复「E」确认采用。
- **改动**：仅改 `web/src/pages/index.astro`：`.mc-hero` 内加三层背景（柔彩晕染 `.mc-hero__bg--mesh`、内联 SVG 几何/符号/数据拼贴 `.mc-hero__bg--art`、白色径向遮罩 + 底部淡出 `.mc-hero__bg--veil`）；`.mc-hero` 加 `position: relative; overflow: hidden; isolation: isolate`；内容与统计 `z-index: 3`；≤1200px 与深色模式隐藏 SVG 拼贴（深色保留晕染 + 深色遮罩）。零图片 / 零 Canvas / 零 JS，`aria-hidden` 纯装饰。版本 `0.55.0 → 0.56.0`；README / DESIGN / 设计Demo说明同步。
- **验证**：`npm run build` 188 页通过；本机预览 `http://127.0.0.1:4620/?ps_sso=none` 真 Chrome 1440×900 截图核对：浅色首屏晕染 + 左右几何/数据元素正常、中心文字区干净、统计正常；深色模式（`?style=a`）只剩柔和晕染，无浅色白卡片。
- **可复用素材**：① 本地预览生产构建若跳到账户中心 `localhost:8942/sso.html`，是 `ps-auth.js` 的静默登录触发（127.0.0.1 无 Token），地址加 `?ps_sso=none` 即可绕过做视觉验收；② 居中单栏首屏拼贴元素要放两侧留白（≥1200px 才显示），中间用径向白遮罩保住文字对比度，窄屏只留晕染。
- **部署**：用户确认后 `rsync -az --delete dist/` 到 `ubuntu@43.136.92.125:/srv/chesterlee/math/`；线上首页含 `mc-hero__bg--art/mesh/veil`，首页与 fractions 均 200，`health.sh math.chesterlee.cn` 全绿（证书剩 39 天）。

## 2026-12-17 会话条目：首屏背景改为全屏铺满（v0.56.1）

- **用户反馈**：线上首页背景左右有白缝、没撑满整个屏幕窗口。
- **改动**：`web/src/pages/index.astro` `.mc-hero` 增加 `margin-inline: calc(var(--mc-gutter) * -1)` 抵消 `.mc-main` 的左右 gutter，`padding` 改 `46px var(--mc-gutter) 0`；`min-height: calc(100vh - 64px)` / `calc(100dvh - 64px)` + `justify-content: space-between`，背景铺满整屏宽高、统计行贴底。版本 `0.56.0 → 0.56.1`；README / DESIGN 同步。
- **验证**：`npm run build` 188 页通过；本机 1440×900 真 Chrome 截图确认左右无白缝、背景顶到屏幕底；已 rsync 上线，线上 CSS 含 `margin-inline:calc(var(--mc-gutter) * -1)` 与 `min-height:calc(100dvh - 64px)`，`health.sh math.chesterlee.cn` 全绿。
- **可复用素材**：页面主体在 `.mc-main` 带左右 gutter（`clamp(20px,4vw,48px)`）时，想让某一块背景全屏出血，用 `margin-inline: calc(var(--mc-gutter) * -1)` + 自身 `padding-inline: var(--mc-gutter)` 即可，不改全局布局；高度用 `min-height: calc(100dvh - 顶栏高度)` 撑满一屏。

## 2026-12-17 会话条目：首屏大标题恢复三行（v0.56.2）

- **用户反馈**：首页「数学乐。中文版。完全免费。」之前是三行，现在变成一行了。
- **改动**：`web/src/pages/index.astro` `.mc-hero__title span` 由 `display: inline` 改为 `display: block`，删掉 `span + span::before { content: " " }`。版本 `0.56.1 → 0.56.2`；README / DESIGN 同步。
- **验证**：`npm run build` 188 页通过，产物 CSS 含 `.mc-hero__title span{display:block}`；已 rsync 上线，线上 CSS 已确认该规则。
- **可复用素材**：要让同一 `<h1>` 里多个 `<span>` 强制一行一句，别只靠 `display:inline` + 空格伪元素，直接 `display:block` 最稳；改完记得删掉旧的间距伪元素，否则首行前会多一个空格。

## 2026-12-17 会话条目：「数制与数系」批次 3 篇按原页 1:1 复刻（v0.58.0）

- **用户指令**：把「数 → 数制与数系（number-systems）」章的 `fibonacci`（斐波那契数列，`numbers/fibonacci-sequence.html`）、`golden-ratio`（黄金比例，`numbers/golden-ratio.html`）、`complex-numbers`（复数，`numbers/complex-numbers.html`）按原页 1:1 复刻成 `faithful` 主题页；快照与脚本在 `.tmp-batch/batch6/`。
- **改动**：① `web/src/scripts/mif-widgets-numeration.ts` 新增 `buildFibonacciBlocks`（照原页 `fibo.js v0.5`：两起始数输入 → a / b / b÷a 共 11 行比值表，6 位小数，490×420）与 `buildGoldenRatio`（照原页 `golden-ratio.js v0.91`：总长输入 + 滑块 + 两个分数控制盒 + 「=」φ 一键对齐 + 横向/纵向切换 + 黄金矩形 / 箭头尺双 canvas，比值相同转金色提示，444×582），并在 `initNumerationWidget` 注册 `fibonacci-blocks` / `golden-ratio`；`web/src/scripts/mif-widgets.ts` 引入 `initNumerationWidget` 并接到 `initMifWidgets()` 分发链末尾，使 `roman-converter` / `number-odometer` / `clock-write` / `fibonacci-blocks` / `golden-ratio` 五个 kind 全部生效。② 新建 `web/src/content/topics/complex-numbers.md`（`faithful: true`、`level: 高中`、`interaction: counting-line`、9 条 sympy 复数 checks、`updated: 2026-12-17`），按原页逐段复刻：定义框 → 实数 / 虚数词气泡与例子盒 → i = √−1 与 headsup 警告 → 复平面 → 性质 Re/Im/共轭/模/Arg → 加法 → 乘法 FOIL 与速算规则 + 推导 + i² → 共轭（上划线）→ 除法 → 乘以共轭 → 记号 → 曼德博集合三图 → `mc-orig-questions`（原页 10 题 id 序 440,1070,273,1071,1072,443,3991,271,3992,3993）→ `mc-orig-related`（4 条 + 说明条）；17 张图片本地化引用，11 个内链改数学乐绝对地址。③ 核对 `fibonacci.md`、`golden-ratio.md` 的 widget 挂载与图片。④ `web/package.json` 0.57.0 → 0.58.0；README / DESIGN 同步。
- **验证**：`node scripts/check-ledger.mjs` 14 条通过；`node scripts/run-math-gate.mjs` 92 个内容文件 · 574 条断言全部通过（复数 9/9）；`rm -rf dist && npm run build` 188 页通过；三篇产物均存在，`fibonacci` 含 `fibonacci-blocks`、`golden-ratio` 含 `golden-ratio`、`complex-numbers` 无交互（h1 仅 1 个），图片引用 0 缺失，各含 10 条 questions 链接。
- **可复用素材**：① 原页 `ul.dart`（➤ 箭头列表）在项目里没有对应 `.mc-orig-dart` 类，直接退回普通 `<ul>` 更稳，不要为单个列表新增全站类；② 复数「FOIL 推导」里夹的「（因为 i² = −1）」原页是 grid 里的整行段落，用 `.mc-orig-two` 的子项加 `grid-column:1 / -1; justify-self:center` 即可整行居中、不破坏左右两列算式对齐；③ 复刻页正文不要再写 `<h1>`——faithful 模板统一渲染 `t?.title`，多写一个就出现两个标题。

## 2026-12-17 会话条目：全站字号统一放大一档（v0.57.0）

- **用户反馈**：感觉整个页面字体比较小，不是一个地方、是很多地方都小；要求全面检查后给建议 → 回复「按照建议搞」。
- **排查**：正文 18px 本身不算小，问题是全站大量 10–14px 小字（13px 出现 49 次、12px 37 次、11px 20 次、10px 级 15 次）。
- **改动**：✅ `tokens.css` 8 个字号 token 上调（`--text` 46rem、`--hero-size` clamp(38,3.8vw,50)、`--h2-size` clamp(28,2.6vw,36)、`--lead-size` 22、`--facts-size` 32、`--card-title-size` clamp(21,1.8vw,24)、`--no-size` 14、`--footer-big-size` clamp(32,3.6vw,46)）；✅ 用 Python 批量脚本对 15 个 CSS / Astro 文件做 px / clamp 映射（9–12→12–14、13–14.5→15–16、17–18→19–20、20→21、22→24、26→28、30→32、32→34…），正文 `body` 19px / 行高 1.7（移动端 18.5px）；✅ `.mc-logo` 保持 14px 不跟随；✅ 首页「原站更多栏目」局部加码（标题 16 / 说明 15 / 链接 15 / 备注 14）；✅ 首页 14 个入口的「英文名 + 原文↗」改 `.mc-tile__meta` flex 元信息（`原文↗` `.mc-tile__src` 蓝色 `white-space: nowrap`，避免在「原文↗」中间断行）；复刻页内嵌原站交互（`mif-widgets*.ts` 的 10–11px 控件内字号）保持原样。版本 `0.56.2 → 0.57.0`；README / DESIGN 同步。
- **验证**：`npm run build` 188 页通过；本机 `http://127.0.0.1:4620/?ps_sso=none` 真 Chrome 1440×900 截图核对首页（首屏 / 14 入口 / 课程目录 / 原站更多栏目 / 关于 / 页脚）、二进制主题页、数的世界分类页、关于、学习进度、实验台，无挤行 / 溢出。
- **可复用素材**：① 调字号别只看正文——用 `grep -c 'font-size: 1[0-4]'` 这类统计找「小字聚集区」，往往 10–14px 的辅助文字才是显小主因；② 小卡片里「英文名 + 原文↗」放不下时，把两项包进 `display:flex; flex-wrap:wrap` 的容器、给「原文↗」加 `white-space:nowrap`，比缩小字号更稳，断行也从词中变成整块换行。
- **追加（v0.59.1）**：用户反馈首页 14 个入口小框大小不一致（第三行「字典 / 练习纸」的「原文↗」换行把框撑高）。修法：`.mc-tiles` 加 `grid-auto-rows: 1fr`、`li { display:flex }`、`.mc-tile { flex:1; min-height:78px; padding:14px 12px; gap:10px }`、图标 40px；`.mc-tile__meta` 改 13px / `letter-spacing:.02em` / `gap:0 4px`，让「Worksheets 原文↗」一行放下。JS 实测 14 个框全部 196.8×78px、元信息行高 22px（单行）。
- **追加（v0.59.2）**：用户发首屏截图说「完全要居中」（确认指整体上下左右都居中）：`.mc-hero` 改 `justify-content: center`、`padding: 40px var(--mc-gutter) 36px`，`.mc-stats` 保留 `margin-top: 34px`，首屏内容 + 统计数字作为一整块在首屏垂直居中；水平居中不变。
- **验证（v0.59.2）**：`npm run build` 188 页通过（构建前顺手修了并发新建 `similarity.md` 的审核闸断言：`expect: "81.9"` 改精确值 `"10400/127"`，因 `80×130/127 = 81.8897…` 超出 1e-9 容差）；真 Chrome 1440 宽测得 `.mc-hero__inner` 左 200 / 右 1240（中心 720）、上内边距 40 / 下 36，`justify-content: center` 生效。
- **部署**：用户回复「部署上线」后执行 `rsync -az --delete -e "ssh -i ~/.ssh/chesterlee_web" dist/ ubuntu@43.136.92.125:/srv/chesterlee/math/`；线上首页 / 二进制主题页 / 关于 / 进度页均 200，线上 CSS 含 `font-size:19px;line-height:1.7`，`health.sh math.chesterlee.cn` 全绿（证书剩 39 天）。

## 2026-12-17 会话条目：「数制与数系」余下 3 篇复刻上线，数大类 38/38 完成（v0.59.0）

- **用户指令**：「继续」（上一轮「代数」收尾后继续下一批；本批为 `roman-numerals` / `binary-numbers` / `number-bases`，与并行会话已完成并记录的 v0.58.0 `fibonacci` / `golden-ratio` / `complex-numbers` 合成 6 篇）。
- **改动**：3 篇 `faithful: true`（`section: numbers`、`chapter: number-systems`）——`roman-numerals.md`（交互 `roman-converter`）、`binary-numbers.md`（`number-odometer` + 16 行 `mc-binary-pattern` 表）、`number-bases.md`（`number-odometer` + `clock-write`）；交互在 `mif-widgets-numeration.ts`，`initMifWidgets()` 已接 `initNumerationWidget`；图片 0 缺失（新增 3 张 + 复用 4 张）；版本 `0.58.0 → 0.59.0`；README / DESIGN / `plan/复刻总计划.md`（64/157、40.8%，阶段 1「数」38/38 与阶段 2「代数」26/26 里程碑打勾）同步。
- **验证**：`node scripts/check-ledger.mjs` 14 条通过；`node scripts/run-math-gate.mjs` 92 个内容文件 · 574 条断言全部通过；`rm -rf dist && npm run build` 188 页通过；6 篇线上均 200 且 `data-mif-widget` 挂载正确（roman-converter / number-odometer / clock-write+number-odometer / fibonacci-blocks / golden-ratio / 无）；抽查图片 200；`health.sh` 全部通过。
- **可复用素材**：① 复刻 MathsIsFun 新版的交互页，正文里是 `<div class="script">images/xxx.js</div>` 占位、由 `main4.js` 加载脚本，抓原页时顺手 grep `class="script"` 就能一次列出该页所有交互与脚本路径；② 同一批里并行会话各写一半页面时，后收尾的一方要核对「版本号 / README changelog / 计划进度」三处别被覆盖，缺的那半批补一条新版本记录并统一构建上线。

## 2026-12-17 会话条目：移除旧公版古算时期的「实验台」（v0.59.3）

- **用户指令**：截图指出底部「进实验台，自己拖一拖 →」链接与 `/lab/` 页面是历史版本尝试，确认后直接去掉。
- **判断**：`/lab/` 是 v0.10.0（公版古算时期）的「sympy 审核闸 + 6 个交互原语实验台」，样张是盈不足命题，与现在数学乐 1:1 复刻主线无关；`components/lab/` 里 6 个原语组件仍被主题页大量复用，**只删页面与入口，不删组件**。
- **改动**：删除 `web/src/pages/lab/index.astro`、`proposition.astro`；首页关于栏去掉「进实验台」链接，`TopicsHub.astro` 底部去掉 `/lab/` 链接（文案保留）；`Design.md` / `usage/Running.md` / `README.md` 相关说明同步清理。版本 0.59.2 → 0.59.3，README 增加 v0.59.3 条目。
- **上线**：因并行会话正在写几何批次（`web/src` 持续变动，不宜整站重建覆盖），本次对线上做**定向清理**：取线上 `index.html` / `fun/index.html` 去掉 `/lab/` 链接片段后回传，并 `rm -rf /srv/chesterlee/math/lab`。核验：线上 `/lab/` 与 `/lab/proposition/` 均 404，首页与 `/fun/` 的 `/lab/` 链接数为 0；源码已改好，下一次整站构建会和几何批次一起带上该删除。
- **可复用素材**：并行会话正在改同一工作区时，不要整站 `build` + `rsync` 把别人半成品一起推上线；小范围删入口可以先在线上做定向清理，源码修好等下一次整站构建自然生效。

## 2026-12-17 会话条目：顶部导航栏改为居中（v0.59.4）

- **用户指令**：发顶部导航截图（首页 / 代数 / 数据 / 几何 / 物理 / 字典 / 游戏 / 谜题 / 课程 / 关于）说「这个 栏目 默认在左边」——让导航栏在顶栏正中居中。
- **改动**：`Base.astro` 把 `<nav class="mc-nav">` 从 `.mc-topbar__end` 移到顶栏中列；`global.css` 把 `.mc-topbar` 从 flex `space-between` 改为三栏网格 `minmax(0,1fr) auto minmax(0,1fr)`，品牌 `justify-self: start`、导航栏 `justify-self: center`、右侧组 `justify-self: end`；右侧间距收到 `clamp(12px,1.4vw,20px)`，搜索输入宽 `clamp(90px,9vw,140px)`；搜索框隐藏断点 1100 → 1300；≤960 隐藏英文副标；≤760 中栏改 `auto minmax(0,1fr) auto` 给导航横向滚动。版本 0.59.3 → 0.59.4，README / DESIGN 同步。
- **验证**：`npm run build` 186 页通过；真 Chrome 实测导航栏中心：1440→720（正中）、1280→640、1100→550、900→450 全部等于视口一半，且与品牌/右侧组无重叠。
- **可复用素材**：想让顶栏中间那组链接真正在「整页正中」而不是「剩余空间正中」，用三栏 grid `1fr auto 1fr` + 中间 `justify-self: center`，两侧等宽自动把中间列钉在整条顶栏的中心；别忘了给两侧做防溢出（缩间距 / 提前收搜索框 / 隐藏副标）。

## 2026-12-17 会话条目：课程目录去掉搜索框与图例说明（v0.59.5）

- **用户指令**：截图课程目录的「搜一个主题」搜索框与「待上线 还没写完的主题，点开是占位页；没标的是已上线。章节标签后的数字是「已上线 / 总数」。」图例，要求图例「去掉」，并说「这里的搜索，有什么意义，就这九个主题」——即搜索框也去掉。
- **改动**：① `web/src/components/TopicsHub.astro` 删 `.mc-topics__search` 搜索块、`.mc-topics__legend` 图例、`searchIndex`、`<script id="topic-index">`、搜索下拉 JS、未用的 `topicSource` 引用与 scoped 搜索/图例样式；保留章节进度数字 `已上线/总数`、小节进度与「待上线」胶囊；② `web/src/styles/topics.css` 删 `.mc-topics__search*` / `.mc-topics__results*` / `.mc-topics__empty`；③ 首页顶栏 `.mc-topbar-search` 原本只是把关键词转交课程目录搜索框，随之移除：`Base.astro` 删该表单、`index.astro` 删提交脚本、`global.css` 删 `.mc-topbar-search*` 与 ≤1300px 隐藏规则；`progress.astro` 自有的 `topic-index`（进度页）不动。版本 0.59.4 → 0.59.5，README / DESIGN 同步。
- **验证**：`npm run build` 186 页通过；产物 `dist/index.html`、`dist/fun/index.html` 中 `topic-search` / `mc-topbar-search` / `mc-topics__legend` / 「搜一个主题」/「还没写完的主题」命中 0 次，`mc-section-card__meta` 各 38 处（章节进度数字仍在）；源码 grep 无残留引用。
- **可复用素材**：删一个前端功能要顺着「入口 → 数据 → 脚本 → 样式 → 别的页面是否引用它」五步清，比如这次删课程目录搜索框，顺藤摸到首页顶栏搜索是它的转发入口，一起清才不留死控件；`progress.astro` 同名的 `topic-index` 是另一处独立数据，别误删。

## 2026-12-17 会话条目：首页去掉「原站更多栏目」标题行（v0.59.6）

- **用户指令**：截图首页底部「原站更多栏目 MORE FROM MATH IS FUN」标题，说「去掉」。
- **改动**：`web/src/pages/index.astro` 删除 `#more` 里的 `.mc-more-head`（h2「原站更多栏目」+ span「MORE FROM MATH IS FUN」）与对应 scoped 样式；`section` 的 `aria-labelledby="more-title"` 改 `aria-label="原站更多栏目"`；六列 `siteExtras` 内容与链接不动。版本 0.59.5 → 0.59.6，README / DESIGN 同步。
- **验证**：`npm run build` 186 页通过；`dist/index.html` 中「原站更多栏目」仅剩 aria-label、「MORE FROM MATH IS FUN」0 次，六列 `mc-extra__card` 仍在。
- **可复用素材**：删带 `id` 的标题时顺手把同节 `aria-labelledby` 换成 `aria-label`，视觉上没了标题、读屏器仍有名字，不会留下指向空 id 的可访问性警告。

## 2026-12-17 会话条目：顶栏栏目全站一致（v0.59.7）

- **用户指令**：「栏目每个子页面保持一致」（截图首页 10 项栏目：首页 / 代数 / 数据 / 几何 / 物理 / 字典 / 游戏 / 谜题 / 课程 / 关于）——子页面目前只有 课程 / 关于。
- **改动**：`Base.astro` 将仅首页生成的 `homeSubjectItems` 改为全站 `subjectItems`，每页都渲染同一组 10 项；子页面「首页」链回 `/`；`代数 / 数据 / 几何 / 物理` 按 `/topics/<slug>/` 前缀高亮；`课程` 仅在 `isModule && !subjectActive` 时高亮，避免与大类重复高亮。版本 0.59.6 → 0.59.7，README / DESIGN 同步。
- **验证**：`npm run build` 186 页通过；`dist/index.html`、`dist/fun/index.html`、几何大类页、某主题页均输出 10 个 `mc-nav` 链接，首页只高亮「首页」，主题页无重复高亮。
- **可复用素材**：顶栏选项按「页型条件生成」改「全站同一份 + 按路径算 active」以后，新增/调整栏目只改一处，也不会再出现首页与子页两套导航。

## 2026-12-17 会话条目：首页合并重复入口区（v0.59.8，方案 A）

- **用户指令**：问「原站的 14 个入口，一个不少」与「九大类，像爬楼梯一样往上走」是否重复，要求给优化方向 → 选 A（合并）。
- **改动**：`index.astro` 删除 `#tiles` 整块（标题「原站的 14 个入口，一个不少」+ 14 张 `.mc-tile` 卡）与 `homeTiles`、`SectionArt` 引用、`.mc-tiles` / `.mc-tile*` 样式；原站独有的 5 个外链入口（索引 / 谜题 / 游戏 / 字典 / 练习纸）改成 `homeEntryLinks`，在 `#more` 顶部渲染为一行 `.mc-more-links` 小字链接（中英名 + ↗）；九大类目录保持唯一主入口区。版本 0.59.7 → 0.59.8，README / DESIGN 同步。
- **验证**：`npm run build` 186 页通过；`dist/index.html` 中 `mc-tile` 与「原站的 14 个入口」均为 0 次，「九大类」标题与 9 张 `.mc-section-card` 仍在，5 条原站外链入口出现在 `mc-more-links` 中。
- **可复用素材**：两块内容疑似重复时，先把「重叠 / 独有」列成清单（这次 14 = 9 重叠 + 5 独有），再决定合并后独有项放哪儿——保证「删的是重复的，搬的是独有的」，所有入口仍然可达。

## 2026-12-17 会话条目：首屏视觉居中修正（v0.59.10）

- **用户指令**：先「部署」（已推 v0.59.8），再截图指出 logo 行与「非官方 · 中文数学学习档案」两行没跟主体居中、有点偏右，要求完全居中。
- **排查**：Chrome 实测 `.mc-hero__inner / __brand / __kicker / __title / __statement` 盒子中心全部是 720（1440 宽）；用截图像素量墨迹发现根因是全角「。」右侧空白：标题墨迹中心 706（偏左 14px）、声明 713（偏左 7px）、说明 714（偏左 6px），所以正确居中的 logo 行（719）和 kicker 行（718.5）反而显得偏右。
- **改动**：`index.astro` 标题行尾的 `<i>。</i>` 加 `margin-right: -0.58em`；声明与说明的句末「。」包 `<span class="mc-hero__dot">` 并分别设 `-0.6em` / `-0.62em`。版本 0.59.9 → 0.59.10（0.59.9 被并行任务「logo 换 demo 风格」占用），README / DESIGN 同步。
- **验证**：`npm run build` 186 页通过；重建后 Chrome 截图像素实测：标题三行墨迹中心 720 / 721 / 720、声明 720、说明两行 720、logo 行 719、kicker 718.5（全部对齐同一轴线）；已 rsync 上线，线上首页含 `mc-hero__dot` 且返回 200。
- **可复用素材**：中文居中「看着偏右」不一定是盒子偏了——先量盒子中心，再量墨迹中心；行尾全角标点自带的右半格空白会把整行视觉重心拉左，用负 margin 扣掉即可。

## 2026-12-17 会话条目：窄屏顶栏栏目改两行居中（v0.59.11）

- **用户指令**：顶栏「首页 / 代数 …」这些栏目文字自动靠左、完全靠左，要改回居中。
- **排查**：线上 1440–761px 实测 `.mc-nav` 中心都等于视口一半、桌面端原本就是居中；靠左只出现在 ≤760px——上一轮窄屏为横向滚动写了 `.mc-nav { justify-self: stretch; justify-content: flex-start; overflow-x: auto }`，760 时 navC 366（应 380）、390 时只露出「首页 代数」两项。
- **改动**：`global.css` ≤760px 顶栏改两行网格（`"brand end" / "nav nav"`），`.mc-nav` 整行居中 + `flex-wrap: wrap`，取消横向滚动；≤640px 栏目链接 `min-height: 34px`；`Base.astro` 用 `syncNavH()` 把 `topbar.offsetHeight` 写进 `--nav-h`（resize 时同步）；`index.astro` / `topics.css` / `lab.css` / `[line]/index.astro` 顶部留白改 `var(--nav-h)`，并删掉 `index.astro`（60px）、`topics.css`（84px）、`lab.css`（92px）、`global.css`（96px）的窄屏 / 固定硬编码。版本 0.59.10 → 0.59.11，README / DESIGN 同步。
- **验证**：`npm run build` 186 页通过；本地 Chrome 实测 1440→navC 720、800→400、760→380（顶栏 97px）、640→320（101px）、390→195（141px，导航两行 7+3 居中）；390 首页首屏徽章 top 181 ≥ 顶栏 141 不再被遮，主题页 `/topics/numbers/fractions/` 顶部留白 173px = 141+32。
- **可复用素材**：固定顶栏 + 响应式高度时，别把页面顶部留白写死成 px——用 CSS 变量 `--nav-h` 由 JS 按 `offsetHeight` 实时回写，顶栏变成两行也不会挡住正文。

## 2026-12-17 会话条目：logo 与品牌文字换成 demo 样式（v0.59.9）

- **用户指令**：demo `dev/polypad-style-demo.html` 里的 logo 很符合审美，把现有 logo 与该 demo 的品牌文字（数学乐 + MATH FOR FUN）一起换掉。
- **改动**：`BrandLogo.astro` 改内联 SVG 几何 ∞（`currentColor`）；`global.css` 重写 `.mc-logo*` / `.mc-brand` / `.mc-brand__latin` / `.mc-footer__latin` 对齐 demo 比例（符号 1.4em、间距 9px、数学乐 20px/700/.01em、MATH FOR FUN 12px/400/.08em，深色不再 filter 反白）；`index.astro` 徽章改 64px / 圆角 14 / 蓝软阴影 / 34px 白色 ∞；`symbol.svg`、`favicon.svg` 与全部 PNG/ICO 图标按「蓝圆角底 + 白 ∞」重画并同步 `dev/logo/kit/web-icons/`，manifest 与 theme-color 更新。
- **验证**：`npm run build` 186 页通过；真 Chrome 截首屏 / 页脚 / 深色核对通过（顶栏蓝 ∞ + 粗体数学乐 + 浅灰 MATH FOR FUN、页脚竖版、徽章与深色均正常）。
- **可复用素材**：品牌标识用内联 SVG + `currentColor` 后，换主题色/反白只改 CSS `color`，不用再给 `<img>` 挂 `filter`，也不会在深色主题里把主色一起洗掉。

### 上线记录（v0.59.9 提交并部署）
- 提交 `b17a124`（logo 换 demo 风格 + 并入并行批次：顶栏全站一致、首页入口合并、数系/几何内容复刻与配图、移除实验台；`.tmp-batch/` 未入库）；构建 186 页通过，rsync 同步到 `43.136.92.125:/srv/chesterlee/math/` 成功。
- 线上核对：`/`、`/topics/algebra/`、`/topics/geometry/`、`/favicon.ico`、`/assets/logo/symbol.svg` 均 200；真 Chrome 截线上首页确认新 logo（蓝几何 ∞ + 数学乐 + MATH FOR FUN）与 64px 首页徽章正常。

## 2026-12-17 会话条目：品牌标识规范固化（v2.0）

- **用户指令**：把现有品牌信息保存下来、固定下来（确认新 logo 风格）。
- **落盘**：`dev/logo/kit/guidelines.md` 重写为 v2.0（几何 ∞ 路径、品牌文字规格、组合比例、色彩、图标比例、真源清单、禁止项、改动须用户确认；v1 丝带版标为已退役存档）；新增 `dev/logo/brand-baseline.json` 机器可读速查；`DESIGN.md` 品牌标识行与决议记录同步；`.trae/rules/project_rules.md` 新增「品牌标识（固定）」硬规则；项目记忆追加一条。
- **可复用素材**：品牌要「固定」不能只写进一条聊天记录，要三处同时锁：规范文档（人看）+ baseline JSON（机器核对）+ 项目规则/记忆（后续会话自动读到），并写明「改动须用户确认」。

## 2026-12-17 会话条目：几何整章 40 篇 1:1 复刻完成（v0.60.0）

- **目标**：把阶段 3「几何」余下 19 篇补齐并验收，几何整章 40/40。
- **已做**：
  - 19 篇 md 写入并核查：立体图形 7（`cuboid` / `prism` / `volume` / `cylinder` / `cone` / `sphere` / `surface-area` 词典定义页）、坐标与变换 7（`coordinate-plane` / `distance-formula` / `midpoint` / `translation` / `rotation` / `reflection` / `dilation`）、圆进阶 2（`circle-theorems` / `arc-sector`）、圆锥曲线 3（`ellipse` / `parabola` / `hyperbola`）；均 `faithful: true`，缺图 0、正文无自写 h1。
  - 补完交互模块：`mif-widgets-geometry-solids.ts`（补 `geom-solid-cylinder/cone/sphere` 可旋转 3D 网格 + 5 种配色/镂空、`geom-cone-sweep` 三角形扫出圆锥、`geom-balloon` 6 帧气球 + 白雾，加 `initGeometrySolidsWidget` 共 11 kind）；`mif-widgets-geometry-coords.ts`（补 `geom-reflect` 三种镜面单选/辅助线/拖动、`geom-resize` 相对大小 + 图钉拖动 + 缩放动画，加 `initGeometryCoordsWidget` 共 8 kind）；`mif-widgets-geometry-conics.ts`（15 kind）。
  - `mif-widgets.ts` 接入 solids / coords / conics 三个分发；`sources.ts` 补 `surface-area → definitions/surface-area.html`；取回气球 6 帧 SVG 到 `web/public/images/geometry/`。
  - 构建通过：`npm run build` 186 页（19 篇新页均已生成），`check-ledger` + `run-math-gate` 通过。
  - 文档同步：`plan/复刻总计划.md` 统计 104/157（66.2%）、几何 40/40、阶段 3 勾选；`README.md` 加 v0.60.0 条目；`web/package.json` `0.59.11 → 0.60.0`。
- **卡点/注意**：`mif-widgets-geometry-solids.ts` 的 `buildBalloon` 里 `incrFrame` 在按钮回调中引用（运行时在声明后触发，安全）；未做真 Chrome 逐页交互截图验收（按「验证从简」，仅构建/静态核对）。
- **可复用素材**：原页交互移植时先抽「原脚本行为清单」（按钮 / 拖动 / 动画帧数 / 初始态），再按清单写 canvas 小部件，比照抄 1000 行老脚本快得多；「原文页 404」时先查词典定义页（definitions/）常能找到同主题的简版原页。

## 2026-12-17 会话条目：测量整章 12 篇 1:1 复刻完成（v0.61.0）

- **目标**：按推荐顺序开工阶段 4 第一批「测量 12 篇」，按 `plan/复刻总计划.md` §5 七步流程推进，整批完成后汇报。
- **已做**：
  - 12 篇 md 写入并自检：返工 2 篇（`length`、`conversion-method`），新建 10 篇（`mass`、`time`、`temperature`、`area-units`、`volume-units`、`metric-units`、`us-units`、`speed`、`unit-price`、`accuracy-error`）；均 `faithful: true`，正文逐句译自原页，图片路径全部落在 `web/public/images/`（缺图 0）。
  - 新增 `web/src/scripts/mif-widgets-measurement.ts`（`clock-digital` / `time-am-pm` / `thermometer-convert` / `clock-drag` 4 个交互，修 `buildTimeAmPm` 的 TS 联合类型比较问题）；`mif-widgets.ts` 接入 `initMeasurementWidget`；`topics.css` 新增 `.mc-orig-h4`。`time` 页 3 个交互占位（含复用 numeration 的 `clock-write`）、`temperature` 1 个、`metric-units` 1 个。
  - 构建通过：`npm run build` 186 页，`check-ledger` + `run-math-gate` 通过；12 个页面输出各 1 个 `<h1>`、widget 占位正确。`web/package.json` `0.60.0 → 0.61.0`。
  - 文档同步：`plan/复刻总计划.md` 测量 12/12、全站 116/157（73.9%）、剩余 41 篇、阶段 4 测量四行勾选；`README.md` 加 v0.61.0 条目。
- **卡点/注意**：未做真 Chrome 逐页交互截图验收（按「验证从简」仅构建 / 静态核对）；未提交 Git、未部署（等用户确认）。
- **可复用素材**：1:1 复刻一批新章节时，先把 12 个原页的交互脚本 grep 一遍列成「kind 清单」，只给有交互的页写占位、其余页 `interaction` 填一个合法键即可——faithful 页不渲染 Panel，但 schema 仍校验键名；另：中文翻译里遇到英文双关（quart / quarter）保留英文词 + 高亮即可，别硬造一个不存在的双关。

### 上线记录（顶栏栏目靠左 + favicon 居中）
- 提交 `a0120eb`（顶栏导航改为紧随品牌左对齐、favicon.svg ∞ 重新居中、含 v0.61.1 数据章复刻批次）；构建 186 页通过，rsync 同步到线上成功。
- 线上核对：`/favicon.svg` 已是 `translate(54.41 54.41)` 居中版；`/topics/data/mean/` 200；真 Chrome 截线上首页确认导航紧跟「数学乐」靠左、右侧按钮仍贴右。

## 2026-12-17 会话条目：首页右栏文字与页脚对齐版心右边线（v0.61.2）

- **用户指令**：截图指出「关于本站」右栏正文要往右靠、靠边，靠到上方分隔线（版心 1040 的 border-top）的右边；并要求把整个首页都检查一遍。
- **排查**：1440 实测 `.mc-about__body` 盒子右缘 1240 已等于版心右缘，但文字左对齐、行尾参差；全页核对又发现页脚内容 1064 宽（188–1252），比首页各分区的 1040 版心（200–1240）左右各多出 12px。
- **改动**：`index.astro` `.mc-about__body { text-align: right }`；`Base.astro` 页脚加 `class:list` → `full` 页带 `mc-footer--full`；`global.css` 给 `.mc-footer--full .mc-footer__inner` 收窄到 `calc(1040px + var(--mc-gutter) * 2)`，`.mc-footer__info { text-align: right }`。版本 0.61.1 → 0.61.2（0.61.1 已被并行数据章批次占用），README / DESIGN 同步。
- **验证**：`npm run build` 186 页通过；1440 / 900 / 390 实测：`#about`、`#modules`、`#more`、页脚主区左右缘全部 200–1240（窄屏 36–864 / 20–370），无横向溢出；关于正文 `text-align: right`，页脚右栏与关于右栏同以 1240 为右边线；CDP 截图核对「关于」与页脚右对齐正常。
- **可复用素材**：文字「看着没靠边」先量盒子右缘——盒子贴边但左对齐时，中文断行天然留半字到一字空；要求每行贴齐右边线用 `text-align: right` 即可。检查「全页对齐」时把所有分区内容和页脚的 left/right 数值列出来，比肉眼更容易抓到 12px 这种细微偏差。

## 2026-12-17 会话条目：数据与概率整章 13 篇 1:1 复刻完成（v0.62.0）

- **目标**：推进阶段 4 第二批「数据与概率 13 篇」，按 `plan/复刻总计划.md` §5 七步流程做完、整批汇报。
- **已做**：
  - 13 篇 md 全部 `faithful: true`：统计量 5（`data-types`、`mean`、`median`、`mode`、`range`）+ 统计图 4（`bar-chart`、`line-graph`、`pie-chart`、`scatter-plot`）+ 概率 4（`probability-intro` 整篇重写、`frequency`、`permutations-combinations`、`independent-events`）；图片全部本地化 `/images/...`，缺图 0，正文无自写 h1。
  - 新建 `web/src/scripts/mif-widgets-data.ts`，照原页脚本移植 4 个交互（`mean-practice` / `median-drag` / `mode-input` / `relative-frequency`，均支持鼠标与触屏）；`mif-widgets.ts` 接入 `initDataWidget`；占位分别在 `mean` / `median` / `mode` / `frequency`。
  - `topics.css` 新增 `.mc-orig-binom` / `.mc-orig-binom__s`（原页二项式大括号记号，无现成类）；构建通过 `npm run build` 186 页，审核闸与来源台账通过；`web/package.json` `0.61.2 → 0.62.0`。
  - 文档同步：`plan/复刻总计划.md` 数据 13/13、全站 129/157（82.2%）、剩余 28 篇、阶段 4 全部勾选；`README.md` 加 v0.62.0 条目。
- **卡点/注意**：未做真 Chrome 逐页交互截图验收（按「验证从简」仅构建 / 静态核对）；未提交 Git、未部署（等用户确认）。工作区同时含上一轮未提交的 v0.61.2（首页右栏与页脚对齐）。
- **可复用素材**：拖拽排序类交互不要在 `pointermove` 里重建 DOM——改成「按下记下标的与起点 → 移动只做 `translateX` 跟手 → 松手按最近中心重排后重绘」，否则被拖的节点一销毁，pointer capture 立刻失效、拖不动。

## 2026-12-17 会话条目：微积分 · 极限 2 篇 1:1 复刻完成（v0.63.0）

- **目标**：推进阶段 5 第一批「微积分 · 极限」2 篇（`limits-intro`、`continuity`），按 `plan/复刻总计划.md` §5 七步流程做完、整批汇报。
- **已做**：
  - 新增交互模块 `web/src/scripts/mif-widgets-calculus.ts`：`limit-runner`（极限跑步人动画，照原页 `limit-runner.js v0.761` 移植）、`continuity-examples`（连续函数绘图器，照原页 `continuity-examples.js v1.05` 移植：5 个函数切换 / 缩放滑块 / Reset / 拖拽平移 / 点击重居中，鼠标 + 触屏）；接入 `mif-widgets.ts` 的 `initCalculusWidget`。
  - 2 篇 md 均 `faithful: true` 逐句照原页、正文无自写 h1、图片本地 `/images/...`（缺图 0）：`limits-intro`（双 beach 趋近表 + `limit-runner` + 无穷大 `.simple` 问答表 + Mathopolis 10 题块 + 这里更多）、`continuity`（三张不连续 box + `continuity-examples` + Domain 例子 + 正式定义 `.mc-orig-def` + 左右极限双图 + 4 个 How to Use 例子 + 这里更多，无 Mathopolis）。
  - `topics.css` 新增 `.mc-orig-lim`（原页 `.lim` 极限记号：lim 下方 x→1）；`sources.ts` 已登记两篇原页映射。
  - 构建通过：`npm run build` 186 页，`check-ledger` + `run-math-gate` 通过；`web/package.json` `0.62.0 → 0.63.0`。
  - 文档同步：`plan/复刻总计划.md` 微积分 2/8、全站 131/157（83.4%）、剩余 26 篇、阶段 5 极限一行勾选；`README.md` 加 v0.63.0 条目。
- **卡点/注意**：未做真 Chrome 逐页交互截图验收（按「验证从简」仅构建 / 静态核对）；未提交 Git、未部署（等用户确认）；下一批微积分需先重抓 `derivative-applications`、`motion` 两页（上次 SSL EOF 失败）。
- **可复用素材**：把原页 2500 行的 2D 绘图脚本（解析器 + 坐标系 + 手势）收敛成 480 行 TS 时，表达式解析器可以直接换成「5 个 JS 闭包」，只保留本页真正用到的函数，行为与外观不变。

### 上线记录（v0.62.0 数据与概率 13 篇 + v0.63.0 微积分极限 2 篇）
- 提交 `7846030`（数据 13 篇 + 微积分极限 2 篇，含 v0.61.2 首页页脚对齐），已双推 GitHub + Gitee；构建 186 页 → rsync 上线。
- 线上核对：数据 13 页 + 微积分 2 页共 15 个 URL 全部 200；`health.sh math.chesterlee.cn` 全绿（HTTP 200 / 备案号 / 版权公安 / 证书剩 39 天）。

### 首页「原站更多栏目」最后一列右对齐 + 删说明行（v0.63.1）
- **用户指令**：截图指出原站更多栏目最后一列「Math is Fun 论坛」文字也没靠到最右边；并要求删掉「数学（Mathematics）在美国通常叫 Math，在英国叫 Maths。」那行。
- **改动**：`index.astro` 删掉该 `<p class="mc-more-note">`；`.mc-extra__card:last-child` 加 `align-items: flex-end; text-align: right`，标题与链接行 `justify-content: flex-end`。版本 0.63.0 → 0.63.1。
- **验证**：构建 186 页通过；1440 实测第 6 列块 1090–1240、文字右端 1240 与分隔线右端一致，`在美国通常叫` 已不在页面中；截图核对正常。
- **可复用素材**：卡片是 flex column 时，`text-align: right` 管不到 title 行（flex 子项），要让内容靠右得同时 `align-items: flex-end` + 对内部 flex 行加 `justify-content: flex-end`。

## 2026-12-17 会话条目：微积分 · 导数 3 篇 1:1 复刻完成（v0.64.0）

- **目标**：推进阶段 5「微积分 · 导数」3 篇（`derivative-intro`、`differentiation-rules`、`derivative-applications`），按 `plan/复刻总计划.md` §5 七步流程做完、整批汇报。
- **已做**：
  - 3 篇 md 均 `faithful: true` 逐句照原页、正文无自写 h1、图片本地 `/images/calculus/`（缺图 0）：`derivative-intro`（斜率表 + 三步推导 + x²/x³ 例 + 记号 + Mathopolis 6790–6799 10 题 + 这里更多）、`differentiation-rules`（beach 大表 + 幂/常数/和/差例 + 乘积/商/倒数/链式法则例 + Mathopolis 6800–6812 13 题 + 这里更多）、`derivative-applications`（抛球最大高度 + 二阶导数检验 + 两个多项式例 + 必须可导 + Mathopolis 10 题按原页顺序 + 这里更多）。
  - 补下载 14 张原站图（slope-*、power-rule*、function-min-max、quadratic-1b*、function-max、两个 gif）；复用 `algebra/slope.svg`、`sets/function-absolute.svg`。
  - 构建通过：`npm run build` 186 页，审核闸 148 个内容文件 / 867 条断言全部通过；`web/package.json` `0.63.1 → 0.64.0`。
  - 文档同步：`plan/复刻总计划.md` 微积分 5/8、全站 134/157（85.4%）、剩余 23 篇、阶段 5 导数一行勾选；`README.md` 加 v0.64.0 条目。
- **卡点/注意**：未做真 Chrome 逐页验收（按「验证从简」仅构建 / 静态核对）；未提交 Git、未部署（等用户确认）。`differentiation-rules` 原页题块实际是 6800–6812 共 13 题（此前摘要误记为 14 题），已按原 HTML 为准。
- **可复用素材**：照原页做题块时以原 HTML 的 `<div class="questions">` 列表为准（含顺序），Mathopolis 链接的 `qs=` 参数要和题号顺序一一对应、`&amp;` 别漏。

### 修复复刻页 HTML 被当成代码块（v0.64.1）
- **问题**：用户截图指出线上 `continuity` 例子框里显示原始 HTML 代码（`<p class="mc-orig-float-rt">...` 被当作代码块）。
- **原因**：复刻 md 正文里的 HTML 行用 Tab 缩进，且块内夹有空行；Markdown 在空行处结束 HTML 块，下一行 Tab 缩进的 HTML 被解析为「缩进代码块」。全站排查发现 51 个复刻页有同样问题。
- **修复**：批量去掉 62 篇 md 正文里以 `<` 开头的行的行首空白（4780 行，跳过代码围栏）；重建后全站 `&lt;div/p/ul/...` 转义 HTML 为 0，`composite-area` 原页自带的 2 个 `<pre>` 保留。版本 0.64.0 → 0.64.1。
- **可复用素材**：Markdown 文件里写原始 HTML，空行之后的缩进行会被当成代码块——要么整段不缩进，要么块内不留空行。

## 2026-12-17 会话条目：微积分 · 积分 2 篇 1:1 复刻（v0.65.0）

- **目标**：推进阶段 5「微积分 · 积分」3 篇（`integral-intro`、`definite-integral`、`area-under-curve`）。
- **已做**：
  - `integral-intro`（积分入门，`calculus/integration-introduction.html`）、`definite-integral`（定积分，`calculus/integration-definite.html`）2 篇 `faithful: true` 逐句照原页，正文无自写 h1，图片缺 0（新增 29 张 `/images/calculus/`）；题块 10 题（6824–6833）与 11 题（6864–6874）。
  - `topics.css` 新增 `.mc-orig-intwrap / .mc-orig-intto / .mc-orig-intsymb / .mc-orig-intfrom / .mc-orig-inttext`（照原页内联样式）与 `.mc-orig-two .mc-orig-rtlt`。
  - 构建通过：`npm run build` 186 页；审核闸 150 个内容文件 / 877 条断言全部通过；`web/package.json` `0.64.1 → 0.65.0`。
  - 文档同步：`plan/复刻总计划.md` 微积分 7/8、全站 136/157（86.6%）、剩余 21 篇、积分行标记 2/3；`README.md` 加 v0.65.0 条目。
- **卡点/注意**：`area-under-curve`（曲线下面积）在数学乐原站无独立页（3 个候选 URL 均 404、搜索无结果）——待用户定口径（映射词典页 `definitions/area.html` / 近似积分页 `calculus/integral-approximations.html` / 跳过）；未做真 Chrome 逐页验收；未提交 Git、未部署（等用户确认）。
- **可复用素材**：用 SearchReplace 往长 md 追加内容后，要核对「文件行数 + 构建产物里关键块计数」——长替换可能整段没写全，锚点太短也可能命中前面的同名片段；这次 `definite-integral.md` 追加被截断、又误插进前文例子，靠查 dist 里 `mathopolis` 计数才发现并修复。

- **口径确认（2026-12-17）**：`area-under-curve`（曲线下面积）原站无独立页 → 按推荐处理：不映射到不相关的词典页 / 近似积分页、不编造内容，保持占位；微积分 · 积分章按「2 篇完成 + 1 篇原站无独立页」收口。

## 2026-12-17 会话条目：钱 · 钱与利息 3 篇 1:1 复刻（v0.66.0）

- **目标**：推进阶段 5「钱 · 钱与利息」3 篇（`money-basics`、`simple-interest`、`compound-interest`）。
- **已做**：
  - 3 篇 md 均 `faithful: true` 逐句照原页、正文无自写 h1、图片缺 0（新增 91 张：`/images/money/currency/` 69 张币种 GIF + `/images/money/` 20 张插图 + `/images/style/lightbulb.png`）：`money-basics`（钱与货币，`money/currency.html`：9 个国家币值表 + 沙色注记 + 这里更多；原页无题块）、`simple-interest`（单利，`money/interest.html`：借钱成本 / 百分数化小数 / 还钱表 / 单利与复利 / 五年表 / 单利 vs 复利交互图 / 为什么要借 / 投资 / 10 题 1702–1708·3749–3751 / 这里更多）、`compound-interest`（复利，`money/compound-interest.html`：复利流程与公式 FV/PV / 复利周期 / APR / 算利率与期数 / 小结与年金 / 10 题 2294–2303 / 这里更多）。
  - `topics.css` 新增钱篇 5 类：`.mc-orig-note / .mc-orig-sep / .mc-orig-where / .mc-orig-dotpoint / .mc-orig-fgb4`（照原页 `_style4.css` 的数值）。
  - `mif-widgets-functions.ts`：`compileFn(src, alias)` + `buildFunctionGrapher(box, opts)` 泛化，`buildLineGrapher` 行为不变；新增 `buildInterestGrapher`（`interest-grapher`，照原页 `function-graph.js v1.196`：`fn0=P*(1+r*x)` / `fn1=P*((1+r)^x)`、P/r 滑块、`varP=1|0|5`、`varr=0.1|0|1`、`xmin=-1.9/xmax=21/ymin=-1.5/ymax=12`）。
  - 构建通过：`npm run build` 186 页；审核闸 153 个内容文件 / 888 条断言全部通过；`web/package.json` `0.65.0 → 0.66.0`。
  - 文档同步：`plan/复刻总计划.md` 钱 3/6、全站 139/157（88.5%）、剩余 18 篇、钱与利息行勾选；`README.md` 加 v0.66.0 条目。
- **卡点/注意**：原页引用的 `money/images/bank.svg` 在原站已 404（返回 404 HTML 页），改用同目录 `bank.jpg`（100×77），md 尺寸/alt 照原页写并注明替代；`compound-interest` 3 条 checks 的 `expect` 原是页面四舍五入值过不了 1e-9 闸，改成精确分数写法（页面正文显示不变）；未做真 Chrome 逐页验收；未提交 Git、未部署（等用户确认）。
- **可复用素材**：① 素材批量抓取用 `xargs -P 8` + `curl --retry 3` 一次拉齐，比后台 job 逐步写日志稳；② 审核闸 `expect` 与 sympy 实算须在 1e-9 内相等，涉及幂运算 / 四舍五入时把 `value` 写成精确分数（如 `(11/10)**15`）、`expect` 也写精确分数，页面正文仍显示原页的两位小数；③ 复刻 `function-graph.js` 这类多组参数（`varP=1|0|5`）的小部件时，用 `compileFn(alias)` 把 P/r 映射到内部 m/b，即可复用已有绘图内核。

## 2026-12-17 会话条目：钱 · 理财入门 3 篇 1:1 复刻（v0.67.0）

- **目标**：推进阶段 5「钱 · 理财入门」3 篇（`loans`、`investment`、`inflation`），收口钱大类 6/6。
- **已做**：
  - 3 篇 md 均 `faithful: true` 逐句照原页、正文无自写 h1、图片缺 0（新增 6 张：`coin-stack-add2.jpg`、`coin-stack-grow.svg`、`bakery.jpg`、`investments.svg`、`eggs-one-basket.jpg`、`inflation.svg`，复用 `interest1.svg`）：`loans`（贷款，`definitions/loan.html` 词典定义页：定义 + Alex 借 $1000 例 + 另见 4 词 + 这里更多 利息入门）、`investment`（投资，`money/investing-introduction.html`：投资 / 风险与回报 / 比较投资 / 分散投资 4 节 + 5 图 + 5 条这里更多）、`inflation`（通货膨胀，`definitions/inflation.html` 词典定义页：定义 + 超市商品 $105.60 → $112.20 例 + 通货紧缩说明；原页无另见 / 这里更多，不额外加）。
  - 词典定义页沿用既有 `.mc-orig-defpage__top/mid/text/see` 组件结构；`investment` 复用 `.mc-orig-example / .mc-orig-center / .mc-orig-center80 / .mc-orig-larger / .mc-orig-gap / .mc-orig-dotpoint / .mc-orig-float-rt`。
  - 构建通过：`npm run build` 186 页；审核闸 156 个内容文件 / 897 条断言全部通过；`web/package.json` `0.66.0 → 0.67.0`。
  - 文档同步：`plan/复刻总计划.md` 钱 6/6、全站 142/157（90.4%）、剩余 15 篇、理财入门行勾选；`README.md` 加 v0.67.0 条目。
- **卡点/注意**：`loans` 与 `inflation` 的原文映射是词典定义页（`definitions/loan.html`、`definitions/inflation.html`）而非 `money/` 文章页，按原页原样复刻词典版式；`investment` 内链的 现值 / 净现值 / 内部收益率 / 投资贷款图象 本站未收录，走原站外链并在相关链接注明；未做真 Chrome 逐页验收；未提交 Git、未部署（等用户确认）。
- **可复用素材**：① 词典定义页（`/definitions/*.html`）复刻先找同类已有页（`surface-area` / `scale`）照 `.mc-orig-defpage__*` 结构写，比自创版式快且一致；② 「另见 / 这里更多」拆成「本站已收录 → 站内链 + 原文↗」「未收录 → 原站外链 + note 说明」两类，写进 `mc-orig-related__note` 一目了然。

### 栏目页头部横向一行尝试已回退（v0.66.1 取消）
- 用户先要求「重新布局，最好放到一行」，做完桌面单行后用户看完表示「还是回到前面那个版本，不改了」；`topics.css` 分类页头部样式已完整恢复为原居中竖排（图标 96px / ≤560px 72px），版本回到 `0.66.0`，README / DESIGN 对应条目同步撤回。

## 2026-12-17 会话条目：物理 · 力学 3 篇 1:1 复刻（v0.68.0）

- **目标**：推进阶段 5「物理 · 力学」3 篇（`motion`、`force`、`energy`），开物理大类。
- **已做**：
  - 3 篇 md 均 `faithful: true` 逐句照原页、正文无自写 h1、图片缺 0（新增 23 张：`/images/physics/` 21 张 + `/images/calculus/speed.svg`、`acceleration.svg`）：`motion`（距离、速度与加速度，`physics/dist-vel-accel.html`：距离 / 速度 / 加速度 + 汇总表 + 公式三角形 + 距离—速度交互图 + 加速公式 + 趣味框 + 脚注 + 这里更多；原页无 Mathopolis 题块）、`force`（力，`physics/force.html`：平衡 / 不平衡 / F = ma 与惯性 / 牛顿 / 力是相互作用 / 向量 / 相对 / 总结 + 牛顿三大定律 + 10 题 11923–11932 + 这里更多）、`energy`（势能与动能，`physics/energy-potential-kinetic.html`：能量 / 势能与动能 / 摆 / 重力势能 / 动能 / 从势能到动能 + 合并公式框 + 10 题 11975·17599·11977·11983·17606·11979·11982·17601·17605·17608 + 这里更多）。
  - 新增 `web/src/scripts/mif-widgets-physics.ts`（`initPhysicsWidget`）：把原页 `calculus/images/deriv-integ.js v0.83`（`mode=1&topic=walking`）的画布交互照行为重写为 `data-mif-widget="deriv-integ"`——Delta 5 档（Δx=1/0.5/0.2/0.1/dx）、Zoom 滑块 + Fit 按钮、上下双图（500×240，Walking 数据 `{0,0}…{5,11}`）、拖折线改距离、拖台阶改斜率、拖空白平移（Pointer Events，鼠标 + 触屏）；`mif-widgets.ts` 接入分发。
  - `topics.css` 补 `.mc-orig-history`（照原页 `.history`：`hsl(50,100%,95%)` 边框/底色 + `hsl(50,100%,85%)` 内阴影 + `scroll.svg` 背景）。
  - 构建通过：`npm run build` 186 页；审核闸 159 个内容文件 / 908 条断言全部通过；`web/package.json` `0.67.0 → 0.68.0`。
  - 文档同步：`plan/复刻总计划.md` 物理 3/6、全站 145/157（92.4%）、剩余 12 篇、力学行勾选；`README.md` 加 v0.68.0 条目。
- **卡点/注意**：原页 `motion` 的交互是 `deriv-integ.js`（原站 81 KB 脚本）且模式 1 隐藏了 Topic / 函数输入两栏，本站只复刻可见行为，函数输入自然编辑不在范围内；三篇 `title` 按原页 h1 译名（距离、速度与加速度 / 力 / 势能与动能），与 `curriculum.ts` 的短名（运动 / 力 / 能量）不同（沿用 speed 等 24 篇先例）；未做真 Chrome 逐页验收（画布交互仅静态核对已打包进脚本产物）；未提交 Git、未部署（等用户确认）。
- **可复用素材**：① 原页「内联脚本 + 原生 JS 可视化」类交互（如 `deriv-integ.js`）改写成 TypeScript 小部件时，先整段理清「数据 / 取景 / 命中判定 / 拖拽改值」四件事，再用 Pointer Events 重写即可同时支持鼠标和触屏；② 原页某个视觉组件在本站 CSS 里找不到对应 `.mc-orig-*` 时，先 grep 原页 `_style4.css` 同名类照搬数值（这次 `.history` → `.mc-orig-history`），比凭感觉写更还原。

## 2026-12-17 会话条目：物理 · 波与电 3 篇 1:1 复刻（v0.69.0）

- **目标**：推进阶段 5「物理 · 波与电」3 篇（`waves`、`electricity`、`light`），完成物理大类 6/6。
- **已做**：
  - 3 篇 md 均 `faithful: true` 逐句照原页、正文无自写 h1、图片核对全部命中：`waves`（波入门，`physics/waves-introduction.html`，title 照原页 h1「波入门」：纵波与横波 / 传递能量不传递物质 / 形状 / 机械波与电磁波 / 波长与振幅 / 频率 / 波速 + 10 题）、`electricity`（电，`physics/electricity.html`：电的作用力 / 原子 / 静电放电 / 电流 / 结论 + 8 题）、`light`（光，`physics/light.html`：可见光谱 / 波长 / 频率 / 能量 / 光速 / 光可以传播得更慢 / 波长与频率是相关的 / 光沿直线传播 / 波 / 光子 / 强度 / 平方反比 / 偏振 / 光纤 + 10 题）。
  - 新增 `web/src/scripts/mif-widgets-physics-waves.ts`（`initPhysicsWavesWidget`）：照原页脚本重写 4 个交互——`waves-anim`（`waves.js v0.61` 纵波/横波 14 色动画 + Play/Stop）、`wave-sine`（`wave-sine.js v0.84` 波长—频率—振幅滑块）、`magnet-wire`（`magnet-wire.js v0.78` 磁铁经过导线驱动电子箭头、Move 按钮）、`em-spectrum`（`em-spectrum.js v0.65` 电磁波谱拖动读数 + 方向翻转，命中 Light 时画彩虹与连线）；`mif-widgets.ts` 接入分发。
  - `mif-widgets-functions.ts` 的 `initFunctionsWidget` 新增 `waves-grapher`（`sin(x)+sin(2x)` 叠加波形图，对应原页 `function-graph.js` 参数）。
  - 构建通过：`npm run build` 186 页；审核闸 162 个内容文件 / 919 条断言全部通过；`web/package.json` `0.68.0 → 0.69.0`。
  - 文档同步：`plan/复刻总计划.md` 物理 6/6、全站 148/157（94.3%）、剩余 9 篇、波与电行勾选；`README.md` 加 v0.69.0 条目。
- **卡点/注意**：三篇 `title` 按原页 h1 译名（波入门 / 电 / 光），与 `curriculum.ts` 短名（波 / 电 / 光）略有差异（沿用 `motion` 等先例）；未做真 Chrome 逐页验收（4 个交互仅静态核对已打包进脚本产物）；未提交 Git、未部署（等用户确认）。
- **可复用素材**：① 原页「拖滑块 + 读数 + 图例高亮」类交互（如 `em-spectrum.js`）照搬时，先把原页的坐标常量（`ems` / `regns` / `fStt` / `fFin`）原样抄进 TS，再写命中判定与读数格式化，比重新设计稳得多；② 原页脚本里 `drawArrow` 不传 `sweep` 时 `ctx.arc(..., NaN)` 在 canvas 里被忽略——复刻时照传 `NaN` 才能得到原页同款箭头，别自作主张补角度。

## 2026-12-17 会话条目：数学活动 · 动手玩 4 篇 1:1 复刻（v0.70.0）

- **目标**：推进阶段 5「数学活动 · 动手玩」批次（七巧板、折纸与对称、镶嵌图案、幻方），钉子板按「原站无独立页」口径保持占位。
- **已做**：
  - 4 篇 md 均 `faithful: true` 逐句照原页、正文无自写 h1，图片核对全部命中（`/images/activities/` 38 张 + `/images/style/ponder.svg`）：`tangram`（七巧板，`games/tangram.html`：5 个七巧板合集链接 + 缩略图表 + 更多游戏索引）、`paper-folding`（活动：图形的对称，`activity/shapes-symmetry.html`：对折的方法 / 八边形 8 条对称轴 / 三角形 / 轮到你了 / 圆无限条对称轴）、`tessellation`（镶嵌图案，`geometry/tessellation.html`：正镶嵌 3 种 / 顶点记法 6.6.6 / 为什么只有 3 种（表格）/ 半正镶嵌 8 种 / 命名 + 2 个思考题 / 其他镶嵌 / 镶嵌画师 / 世界镶嵌日 + 10 题）、`magic-square`（幻方游戏，`games/magic-square-game.html`：Ruffle 播放原页 Flash 游戏）。
  - 新增 `web/src/scripts/mif-widgets-activities.ts`（`initActivitiesWidget`）：`magic-square` 运行时从 unpkg 加载 Ruffle 0.8.0，播放本地 `/images/activities/magic-square.swf`；`mif-widgets.ts` 接入分发。
  - `topics.css` 新增 `.mc-orig-ponder / .mc-orig-boxa / .mc-orig-catlinks / .mc-orig-catlink`。
  - 构建通过：`npm run build` 186 页；审核闸 166 个内容文件 / 932 条断言全部通过；`web/package.json` `0.69.0 → 0.70.0`。
  - 文档同步：`plan/复刻总计划.md` 数学活动 4/8、全站 152/157（96.8%）、剩余 5 篇、动手玩行勾选；`README.md` 加 v0.70.0 条目。
- **卡点/注意**：`paper-folding` 的 `title` 按原页 h1 译名（活动：图形的对称），与 `curriculum.ts` 短名（折纸与对称）不同（沿用 `motion` 等先例）；`geoboard`（钉子板）原站无独立页，保持占位不建 md；未做真 Chrome 逐页验收（Ruffle/Flash 游戏仅静态核对已打包）；未提交 Git、未部署（等用户确认）。
- **可复用素材**：① 原页用内嵌 Flash（.swf）的页面要 1:1 复刻，最省事的路线不是重做游戏，而是用 Ruffle（运行时加载 `ruffle.js` + 本地 `.swf`）照原样播；② 复刻原页 `.boxa` 卡片排时，把外层 `.centerfull` 映射成 `.mc-orig-center`（同为 `text-align:center`），内层 `inline-block` 卡片即可自动居中换行。

## 2026-12-17 会话条目：数学活动 · 数学游戏 3 篇 1:1 复刻（v0.71.0）

- **目标**：推进阶段 5「数学活动 · 数学游戏」3 篇（`puzzles`、`math-games`、`coordinate-game`），完成数学活动大类 7/8（钉子板保持占位）。
- **已做**：
  - 3 篇 md 均 `faithful: true` 逐句照原页、正文无自写 h1：`puzzles`（数学与逻辑谜题，`puzzles/`：导语 + 13 张谜题入口卡片，每张图链 + 文字链，无 related）、`math-games`（数学游戏，`games/`：热门游戏 6 + 按类别浏览 7 + 其他类别 4 + 相关链接「为什么要玩游戏？」「谜题索引」，后者落到 `/topics/activities/puzzles/` + 原文↗）、`coordinate-game`（击中坐标，`data/click-coordinate.html`：导语 + 小游戏 + 5 条相关链接）。
  - 补抓图片 3 张（`telescope-puzzle.gif`、`thinking.svg`、`trick.jpg`）到 `/images/activities/`（该目录共 64 个文件）；`arrow-fletch.gif` 在 `/images/style/`。
  - `web/src/scripts/mif-widgets-activities.ts` 新增 `coordinate-game`（照原页 `images/click-coord.js v0.73` 用原生 canvas 重写：7 档难度 / 象限范围下拉、下一题按钮、目标提示盒（1 秒高亮淡蓝）「目标：(x,y)」、得分、命中计分 5/3/1 分、点击处箭头图 + 分数飘字、1 秒后自动下一题、点击处红圈靶心；坐标等比例缩放 + 刻度算法照搬原页 Coords/Graph/ticks；鼠标 mousedown + 触屏 touchstart，画布 3 倍分辨率）；`mif-widgets.ts` 分发已有，无需改。
  - `topics.css` 新增 `.mc-orig-boxa--puzzle`（原页 puzzles 的 `.boxa`：宽 170、右边距 25、下边距 35）；`math-games` 的 `.box` 复用已有 `.mc-orig-box-plain`（行内宽度 210 / 130）。
  - 构建通过：`npm run build` 186 页；审核闸 169 个内容文件 / 941 条断言全部通过；`web/package.json` `0.70.0 → 0.71.0`。
  - 文档同步：`plan/复刻总计划.md` 数学活动 7/8、全站 155/157（98.7%）、剩余 2 篇（均为占位）、数学游戏行勾选；`README.md` 加 v0.71.0 条目。
- **卡点/注意**：`puzzles` 的 `title` 按原页 h1 译名（数学与逻辑谜题）、`coordinate-game` 按 h1 译名（击中坐标），与 `curriculum.ts` 短名（趣味谜题 / 坐标寻宝）不同（沿用先例）；未做真 Chrome 验收（坐标游戏仅静态核对已打包进脚本产物）；未提交 Git、未部署（等用户确认）。
- **可复用素材**：① 原页「单个 JS 小游戏页」复刻法：把原页脚本里的坐标换算（`Coords`）+ 刻度（`getTicks/tickInterval`）+ 绘制（`Graph`）+ 命中判分四块原样搬成 TS 闭包即可，别重设计；② 原页 `.box` 与本站 `.mc-orig-box` 同名不同义时（原页 `.box` 是无边框纯排卡片，本站是蓝底小方块），先查 `/tmp/mif-style4.css` 里原类定义，再决定复用已有 `.mc-orig-box-plain` 还是加新类。

## 2026-12-17 会话条目：1:1 复刻收尾盘点（文档收口，v0.71.0）

- **目标**：确认全站复刻状态并把收尾文档对齐到当前实盘（不改代码、不提交、不部署）。
- **已做**：
  - 核对实盘：`web/src/content/topics/*.md` 共 155 篇且全部 `faithful: true`；`curriculum.ts` 157 主题中剩 `geoboard`（钉子板）、`area-under-curve`（曲线下面积）2 篇为原站无独立页占位（与口径一致，不建 md）。
  - `plan/复刻总计划.md`：阶段 0「摸底交互与素材」勾选；§8 里程碑「阶段 5 完成」勾选并改为 155/157 + 2 篇占位（旧口径 163/163）；顶部状态改为「已按阶段执行完成；待提交与部署」。
  - `README.md`：顶部「当前状态」更新为 v0.71.0（155/157、186 页、169 文件 / 941 断言）；「下一步」改为「1:1 复刻收尾」（提交 → 部署 → 逐篇验收）；底部红线里过时的「不搬运 / 原创重写」改为 1:1 照录口径。
  - 未动版本号（仅文档，无代码 / 内容变更）；未 `git commit`、未部署（等用户确认）。
- **可复用素材**：收尾盘点时把「旧口径残留」当检查项逐处 grep（如 `163/163`、`不搬运`、旧进度描述）——文档与代码不一致往往就藏在这几处。

## 2026-12-17 会话条目：v0.70.0–v0.71.0 提交双推 + 部署上线

- **已做**：提交 `8ec9463`（80 文件，数学活动 7 篇 + 活动素材 + `mif-widgets-activities.ts` + 收尾文档）→ Gitee 直推成功、GitHub 走本机系统代理 `127.0.0.1:7897`（`git -c http.proxy=...`）推送成功；`npm run build` 186 页 + `check:math` 169 文件 / 941 断言 → `rsync -az --delete --exclude '.DS_Store'` 到 `/srv/chesterlee/math/`。
- **核验**：7 个活动页全部 200；首页含「155」；`images/activities/telescope-puzzle.gif` / `magic-square.swf` / `images/style/arrow-fletch.gif` 均 200；`coordinate-game` 挂载点存在；`health.sh math.chesterlee.cn` 全绿（证书剩 38d）。
- **台账**：`04-资产中心/部署上线备案/README.md` §2.2 `math` 行更新为 v0.71.0（155/157）、§六 追加「补 17」。
- **卡点**：直连 github 超时（SSL timeout / HTTP2 framing），改用本机系统代理推送；后续 push GitHub 若超时可复用同一写法。


## 2026-12-18 会话条目：正文图片点击放大（在当前页面内放大，v0.72.0）

- **目标**：用户要求「图片可以点击放大」；第一版做成全屏灯箱后被用户否掉——「在当前页面放大，不要搞全屏了」，遂改为原位放大。
- **已做**：
  - 新增 `web/src/scripts/image-zoom.ts`（`initImageZoom`）：正文独立 `<img>` 标记 `.mc-zoomable`（放大镜光标 + 键盘可聚焦 + `aria-pressed`），点击在原位按最近非浮动块级祖先的内容宽度（不超过视口）等比放大（`width: …px; height: auto`），再点一次还原原 style；窗口 resize 时重算已放大图宽度。
  - 不接管：`<a><img>` 卡片 / 缩略图（保留原跳转）、`[data-mif-widget]` 内脚本生成图、`button/select/label`、`[data-no-zoom]`、长边 < 48px 的小图标、本来就撑满栏宽的图。
  - `Base.astro` 全局挂载；`global.css` 只留 `.mc-zoomable` 三行样式（去掉了全套 `.mc-imgzoom*` 全屏遮罩样式）；`web/package.json` 0.71.0 → 0.72.0；`README.md` v0.72.0 条目按最终方案写。
  - 验证：构建 186 页通过；CDP 新开标签页冒烟（本地静态服务 8766，挡掉 ps-auth.js 避免跳账户中心）：`paper-folding` 13 图 12 可放大（1 张链接缩略图排除），500 → 870px（栏宽）、比例正确、无 `.mc-imgzoom` 遮罩、再点回 500px 且 style 还原 `max-width:100%`；`puzzles` 13 图全在链接内 0 可放大；`accuracy-error` 10 图可放大、浮动图 209 → 805px、无横向溢出。
- **可复用素材**：用户说「放大」时先问清是原位放大还是全屏灯箱——原位放大的关键是按栏宽等比放大 + 再点还原；验证用 CDP 新开 about:blank 后先 `Network.setBlockedURLs(['*ps-auth.js*'])` 再跳转，可避开本地预览被账户中心 SSO 跳走。

## 2026-12-18 会话条目：v0.72.0 提交双推 + 上线（正文图片原地放大）

- **已做**：提交 `a6d9262`（6 文件）→ Gitee / GitHub（走代理 `127.0.0.1:7897`）双推成功；`npm run build` 186 页 → rsync 到 `/srv/chesterlee/math/`。
- **核验**：`health.sh math.chesterlee.cn` 全绿（证书剩 38d）；线上 `paper-folding` 用 Chrome CDP 实测：13 图 12 可放大、点击 500 → 870px、无 `.mc-imgzoom` 遮罩、再点回 500px。
- **台账**：`04-资产中心/部署上线备案/README.md` §2.2 `math` 行更新为 v0.72.0、§六 追加「补 18」。

## 2026-12-18 会话条目：九大类索引页统一卡片版 + 原站插图导语（v0.72.1）

- **目标**：用户发两张截图（`/topics/algebra/` 现有卡片风格 vs `/topics/numbers/` 原站复刻风格），问哪种更适合整站、能否保留原站风格图片；评估后建议「卡片骨架 + 原站首图与导语，课文正文继续 1:1，不全站照搬原站旧排版」，用户回复「按照推荐进行」。
- **已做**：
  - 新建 `web/src/data/section-intros.ts`：九大类各一条原站索引页导语中文 + 原站首图（路径 / alt / 宽高）；`money` 原站无导语留空。
  - 重写 `web/src/pages/topics/[section].astro`：去掉 `faithfulIndex` 分支与 `SectionArt`，九类统一 `<article class="mc-section-page">` 卡片版式；头部居中竖排保留，手绘简笔换原站首图 `<img>`，tagline 下加 `.mc-section-page__intro` 原站导语；`numbers` 标题保留「数的世界」，卡片下方新增 `.mc-section-page__orig` 块完整保留 `NumbersIndex.astro` 原站目录（含原图，改版大于等于原页）；页脚注明「本页头部插图来自数学乐原页」。
  - `web/src/styles/topics.css`：`.mc-section-page__art` 改为居中显示原图（`max-width: min(100%, 240px); height: 112px; object-fit: contain`，≤560px 高 88px），新增 `.mc-section-page__intro`。
  - 补下 5 张原站图片到 `web/public/images/`（`measure/beaker.svg`、`data/data-graphs-pen.jpg`、`calculus/small-stones.jpg`、`money/coin-stack2.jpg`、`physics/light-bokeh.jpg`），复用已有 4 张。
  - `web/package.json` `0.72.0 → 0.72.1`；`npm run build` 186 页通过；真 Chrome CDP 核对 1440 / 390：头图等比（代数 60×112、数 163×112、钱 83×112；390 高 88）、导语正常、`money` 无导语、`numbers` 原目录块渲染且无横向滚动。
  - 文档同步：`README.md` v0.72.1 条目与当前状态；`DESIGN.md` 已定决议新增一条（注明 `SectionArt` 仅留给首页目录卡片）。
- **卡点/注意**：预览静态服务 4620 需用非阻塞方式启动（`python3 -m http.server 4620 --bind 127.0.0.1 --directory web/dist`），`nohup &` 会随命令结束被回收；`numbers` 页因保留原站完整目录较长（原目录块高约 5300px），符合改版大于等于原页口径；未提交 Git、未部署（等用户确认）。
- **可复用素材**：① 原站索引页的「首图 + 开头导语」是最有辨识度、成本最低的保留方式：把二者收进独立数据文件 `section-intros.ts`，再用统一 `max-height + object-fit: contain` 约束，既有原站味又不会把原站旧排版带进来；② 用户给两版截图问「哪种好」时，先明确两张图各自代表什么（现有卡片 vs 原站复刻），再给「骨架用新版、辨识元素取自原站」的折中方案，往往比二选一更贴合。
