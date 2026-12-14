// 站点级文案与开关，集中一处，改站名只需要改这里。
export const site = {
  // 站名（2026-12-14 暂定「数学乐」，对应 RPD v2.0 方向：中文版数学乐式课程站）
  name: '数学乐',
  // 顶栏站名后的拉丁小字
  latin: 'MATH FOR FUN',
  // 站点正式地址：canonical / og:url / sitemap / robots 都读这一处。
  url: 'https://math.chesterlee.cn',
  // 境内站点页脚必备：ICP 备案号（须带工信部链接），文案见 部署上线备案/README.md §2.3
  icp: {
    number: '陇ICP备2026009894号-2',
    href: 'https://beian.miit.gov.cn/',
  },
  // 公安联网备案（2026-10-28 通过）：须与 ICP 备案号一起挂在页脚
  police: {
    number: '甘公网安备62052302000062号',
    href: 'https://beian.mps.gov.cn/#/query/webSearch?code=62052302000062',
  },
  tagline: '按大类、按学段，一页看懂一个数学概念',
  description:
    '数学乐（MathsIsFun / shuxuele.com）的中文 1:1 复刻站，完全免费：数、代数、几何、测量、数据与概率等九大类目录，每页「定义 → 例子 → 自己试试看 → 分步讲解 → 做练习」，附原文链接，零广告、不登录也能用。',
  // 统一账户中心：可选登录，不登录也能正常做题
  // productId 需与账户中心 ac_products 登记一致；换域名时改这一处
  account: {
    apiBase: 'https://account.chesterlee.cn',
    loginUrl: 'https://account.chesterlee.cn/login.html',
    accountUrl: 'https://account.chesterlee.cn/account.html',
    productId: 'math-classics',
  },
  // 勘误入口：仓库未公开前先指向首页「关于」段的说明块；公开后换成 Issue 链接。
  errataHref: '/#errata',
  errataLabel: '勘误',
};

// 栏目线：main = 首页主入口的课程体系（/fun/ 仍可直达总览）；
// hidden = 旧公版古算栏目，只保留路由、首页与导航不展示（2026-12-14 用户确认）。
// name 必须与命题 Markdown 里的 line 字段一致，栏目页按它筛选。
export const lines = [
  {
    slug: 'jiuzhang',
    name: '九章算术',
    latin: 'NINE CHAPTERS',
    summary: '九卷各取一题，从方田量到勾股，先看古人怎么算。',
    intro: '九卷各取一题：方田、粟米、衰分、少广、商功、均输、盈不足、方程、勾股。',
    status: 'live',
    hidden: true,
  },
  {
    slug: 'sunzi',
    name: '孙子算经',
    latin: 'SUNZI SUANJING',
    summary: '从度量衡、算筹、周三径一讲起，再落到一道鸡兔同笼：五题看懂古人的算法底子。',
    intro: '按卷上到卷下的顺序读：先定单位、认清位值、取好近似，再解「雉兔同笼」。',
    status: 'live',
    hidden: true,
  },
  {
    slug: 'fun',
    name: '课程目录',
    latin: 'CURRICULUM',
    summary: '九大类，按学段往上走：每个主题一页，定义、例子、动手试一试、再做题。',
    intro:
      '按「大类 → 章节 → 主题」排好整套目录：每个主题一页，先动手拖一拖，再看讲解、例子和练习。正文陆续补完，全部原创。',
    topics: [],
    status: 'live',
  },
] as const;

export type Line = (typeof lines)[number];
