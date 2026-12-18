/**
 * 九大类索引页的「原站导语 + 原站插图」（2026-12-18 用户确认：现有卡片框架 + 原站插图导语）。
 * 导语照数学乐原站各大类索引页开头的文字译成中文；插图取原页首图，已取回本机 public/images/ 下。
 */
export interface SectionIntro {
  /** 原站导语中文（原站该页没有导语则为空） */
  intro: string;
  /** 原站索引页首图（本地 public/images/ 路径） */
  image: string;
  alt: string;
  width: number;
  height: number;
}

export const SECTION_INTRO: Record<string, SectionIntro> = {
  numbers: {
    intro: '数字技能非常宝贵。',
    image: '/images/numbers/arrow-thinks-4.jpg',
    alt: '小狗 Arrow 正在想数字 4',
    width: 300,
    height: 206,
  },
  algebra: {
    intro: '代数很有趣——它会让你像解谜题一样解题！',
    image: '/images/algebra/sage-holds-x.svg',
    alt: '小狗 Sage 举着一块写着字母 x 的积木',
    width: 86,
    height: 161,
  },
  geometry: {
    intro: '几何讲的就是形状和它们的性质。如果你喜欢摆弄物体，或者喜欢画画，那几何正适合你！',
    image: '/images/geometry/plane.svg',
    alt: '平面几何里的图形',
    width: 250,
    height: 109,
  },
  measurement: {
    intro: '测量，就是找出一个数，用来说明某个东西的大小或多少。',
    image: '/images/measure/beaker.svg',
    alt: '用来量体积的量杯',
    width: 144,
    height: 240,
  },
  data: {
    intro: '数据是事实和数字的集合。概率告诉我们某件事发生的可能性有多大。统计学就像侦探工作，从数据里找出规律、破解数字谜案。',
    image: '/images/data/data-graphs-pen.jpg',
    alt: '用笔在纸上画数据图表',
    width: 140,
    height: 120,
  },
  activities: {
    intro: '我们动手做，学得最好！这里有一些很棒的活动，也适合拿来做项目。',
    image: '/images/style/activity-div.svg',
    alt: '数学活动',
    width: 105,
    height: 78,
  },
  calculus: {
    intro: '微积分（Calculus）这个词来自拉丁语，意思是「小石头」——它就像通过观察一小块一小块的东西来理解整体。',
    image: '/images/calculus/small-stones.jpg',
    alt: '一堆小石头',
    width: 200,
    height: 150,
  },
  money: {
    intro: '',
    image: '/images/money/coin-stack2.jpg',
    alt: '一叠硬币',
    width: 150,
    height: 203,
  },
  physics: {
    intro: '了解我们身边的世界。',
    image: '/images/physics/light-bokeh.jpg',
    alt: '洒下的光斑',
    width: 200,
    height: 196,
  },
};
