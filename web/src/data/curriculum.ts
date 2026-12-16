/**
 * 全站课程体系（唯一真源）。
 * 2026-12-14（RPD v2.0）：按数学乐（MathsIsFun）顶层 9 大类重排：大类 → 章 → 主题，每个主题标学段。
 * 这里只放导航与编排；每个主题的正文在 src/content/topics/<slug>.md，
 * 没有 Markdown 的主题照样有路由，页面会显示「编写中」并给出同章导航。
 */

export interface TopicRef {
  slug: string;
  title: string;
  /** 学段标签：小学 / 小学高年级 / 初中 / 高中 / 拓展 */
  level: string;
}

export interface Chapter {
  slug: string;
  title: string;
  topics: TopicRef[];
}

export interface Section {
  slug: string;
  title: string;
  latin: string;
  tagline: string;
  chapters: Chapter[];
}

export const curriculum: Section[] = [
  {
    slug: 'numbers',
    title: '数',
    latin: 'NUMBERS',
    tagline: '从数数到分数、小数、百分比、比例与乘方：先把「数」这件事说清楚。',
    chapters: [
      {
        slug: 'counting',
        title: '数的认识',
        topics: [
          { slug: 'natural-numbers', title: '计数', level: '小学' },
          { slug: 'number-chart', title: '可涂色的数字表', level: '小学' },
          { slug: 'skip-counting', title: '跳过计数', level: '小学' },
          { slug: 'number-block-freeplay', title: '数字积木自由玩', level: '小学' },
          { slug: 'place-value', title: '位值', level: '小学' },
          { slug: 'numbers-numerals-digits', title: '数、数字和数码', level: '小学' },
          { slug: 'numbers-compose-decompose', title: '数的组成', level: '小学' },
          { slug: 'integers', title: '整数', level: '小学' },
          { slug: 'rational-numbers', title: '有理数', level: '初中' },
          { slug: 'prime-composite', title: '质数与合数', level: '小学' },
          { slug: 'factors-multiples', title: '因数与倍数', level: '小学' },
          { slug: 'odd-even', title: '奇数与偶数', level: '小学' },
        ],
      },
      {
        slug: 'fractions',
        title: '分数',
        topics: [
          { slug: 'fractions', title: '分数', level: '小学' },
          { slug: 'equivalent-fractions', title: '等值分数', level: '小学' },
          { slug: 'simplifying-fractions', title: '约分与最简分数', level: '小学' },
          { slug: 'adding-fractions', title: '分数加减', level: '小学' },
          { slug: 'multiplying-fractions', title: '分数乘除', level: '小学' },
          { slug: 'mixed-numbers', title: '带分数', level: '小学' },
          { slug: 'fraction-decimal', title: '分数与小数互化', level: '小学' },
        ],
      },
      {
        slug: 'decimals',
        title: '小数',
        topics: [
          { slug: 'decimals', title: '小数入门', level: '小学' },
          { slug: 'rounding', title: '四舍五入与有效数字', level: '小学' },
          { slug: 'repeating-decimals', title: '循环小数', level: '初中' },
        ],
      },
      {
        slug: 'percent',
        title: '百分比',
        topics: [
          { slug: 'percent', title: '百分比', level: '小学' },
          { slug: 'percent-change', title: '百分比变化', level: '小学高年级' },
        ],
      },
      {
        slug: 'ratio',
        title: '比与比例',
        topics: [
          { slug: 'ratio', title: '比', level: '小学高年级' },
          { slug: 'proportion', title: '比例', level: '小学高年级' },
          { slug: 'scale', title: '比例尺', level: '小学高年级' },
          { slug: 'direct-inverse', title: '正比与反比', level: '初中' },
        ],
      },
      {
        slug: 'powers',
        title: '乘方与开方',
        topics: [
          { slug: 'exponents', title: '指数与乘方', level: '初中' },
          { slug: 'square-root', title: '平方根', level: '初中' },
          { slug: 'cube-root', title: '立方根', level: '初中' },
          { slug: 'scientific-notation', title: '科学记数法', level: '初中' },
        ],
      },
      {
        slug: 'number-systems',
        title: '数制与数系',
        topics: [
          { slug: 'roman-numerals', title: '罗马数字', level: '小学' },
          { slug: 'binary-numbers', title: '二进制', level: '拓展' },
          { slug: 'number-bases', title: '进制转换', level: '拓展' },
          { slug: 'fibonacci', title: '斐波那契数列', level: '拓展' },
          { slug: 'golden-ratio', title: '黄金比例', level: '拓展' },
          { slug: 'complex-numbers', title: '复数', level: '高中' },
        ],
      },
    ],
  },
  {
    slug: 'algebra',
    title: '代数',
    latin: 'ALGEBRA',
    tagline: '用字母代替数，把「关系」写成式子，再解出来。',
    chapters: [
      {
        slug: 'algebra-basics',
        title: '代数入门',
        topics: [
          { slug: 'algebraic-expressions', title: '用字母表示数', level: '初中' },
          { slug: 'substitution', title: '代入求值', level: '初中' },
          { slug: 'like-terms', title: '合并同类项', level: '初中' },
          { slug: 'order-of-operations', title: '运算次序', level: '小学高年级' },
        ],
      },
      {
        slug: 'equations',
        title: '方程',
        topics: [
          { slug: 'balance-equations', title: '天平与等式', level: '小学高年级' },
          { slug: 'linear-equations', title: '一元一次方程', level: '初中' },
          { slug: 'equation-word-problems', title: '方程应用题', level: '初中' },
          { slug: 'systems-of-equations', title: '二元一次方程组', level: '初中' },
          { slug: 'quadratic-equations', title: '一元二次方程', level: '初中' },
        ],
      },
      {
        slug: 'functions',
        title: '函数',
        topics: [
          { slug: 'functions', title: '函数是什么', level: '初中' },
          { slug: 'linear-functions', title: '一次函数', level: '初中' },
          { slug: 'slope', title: '斜率', level: '初中' },
          { slug: 'quadratic-functions', title: '二次函数', level: '初中' },
        ],
      },
      {
        slug: 'inequalities',
        title: '不等式',
        topics: [
          { slug: 'inequalities', title: '一元一次不等式', level: '初中' },
          { slug: 'inequality-systems', title: '不等式组', level: '初中' },
        ],
      },
      {
        slug: 'polynomials',
        title: '整式与因式分解',
        topics: [
          { slug: 'expanding', title: '整式乘法与展开', level: '初中' },
          { slug: 'special-products', title: '乘法公式', level: '初中' },
          { slug: 'factoring', title: '因式分解', level: '初中' },
          { slug: 'polynomials', title: '多项式', level: '初中' },
        ],
      },
      {
        slug: 'exponents-roots',
        title: '指数与根式',
        topics: [
          { slug: 'exponent-laws', title: '指数定律', level: '初中' },
          { slug: 'negative-exponents', title: '负指数', level: '初中' },
          { slug: 'fractional-exponents', title: '分数指数', level: '高中' },
          { slug: 'radicals', title: '根式与化简', level: '高中' },
        ],
      },
      {
        slug: 'advanced-algebra',
        title: '进阶代数',
        topics: [
          { slug: 'logarithms', title: '对数', level: '高中' },
          { slug: 'sequences-series', title: '数列与级数', level: '高中' },
          { slug: 'vectors', title: '向量', level: '高中' },
        ],
      },
    ],
  },
  {
    slug: 'geometry',
    title: '几何',
    latin: 'GEOMETRY',
    tagline: '先看图，再动手画：形状、角度、面积、体积都能拖出来。',
    chapters: [
      {
        slug: 'shapes',
        title: '图形认识',
        topics: [
          { slug: 'triangles', title: '三角形', level: '小学' },
          { slug: 'quadrilaterals', title: '四边形', level: '小学' },
          { slug: 'polygons', title: '多边形', level: '小学' },
          { slug: 'circles', title: '圆', level: '小学' },
          { slug: 'symmetry', title: '对称', level: '小学' },
        ],
      },
      {
        slug: 'angles',
        title: '角',
        topics: [
          { slug: 'angles', title: '角的度量', level: '小学' },
          { slug: 'using-protractor', title: '用量角器量角', level: '小学' },
          { slug: 'complementary-supplementary', title: '余角与补角', level: '初中' },
          { slug: 'parallel-lines', title: '平行线与截线', level: '初中' },
        ],
      },
      {
        slug: 'triangles-advanced',
        title: '三角形进阶',
        topics: [
          { slug: 'angle-sum', title: '三角形内角和', level: '小学' },
          { slug: 'congruence', title: '全等三角形', level: '初中' },
          { slug: 'similarity', title: '相似三角形', level: '初中' },
          { slug: 'pythagoras', title: '勾股定理', level: '初中' },
          { slug: 'trigonometry-intro', title: '三角函数入门', level: '高中' },
        ],
      },
      {
        slug: 'perimeter-area',
        title: '周长与面积',
        topics: [
          { slug: 'perimeter', title: '周长', level: '小学' },
          { slug: 'rectangle-area', title: '长方形面积', level: '小学' },
          { slug: 'triangle-area', title: '三角形面积', level: '小学' },
          { slug: 'parallelogram-area', title: '平行四边形面积', level: '小学' },
          { slug: 'trapezoid-area', title: '梯形面积', level: '小学' },
          { slug: 'circle-area', title: '圆的面积', level: '小学' },
          { slug: 'composite-area', title: '组合图形面积', level: '小学' },
        ],
      },
      {
        slug: 'solids',
        title: '立体图形',
        topics: [
          { slug: 'cuboid', title: '长方体', level: '小学' },
          { slug: 'prism', title: '棱柱', level: '初中' },
          { slug: 'cylinder', title: '圆柱', level: '小学' },
          { slug: 'cone', title: '圆锥', level: '小学' },
          { slug: 'sphere', title: '球', level: '初中' },
          { slug: 'volume', title: '体积', level: '小学' },
          { slug: 'surface-area', title: '表面积', level: '小学' },
        ],
      },
      {
        slug: 'coordinates',
        title: '坐标与变换',
        topics: [
          { slug: 'coordinate-plane', title: '平面直角坐标系', level: '初中' },
          { slug: 'distance-formula', title: '两点间的距离', level: '初中' },
          { slug: 'midpoint', title: '中点坐标', level: '初中' },
          { slug: 'translation', title: '平移', level: '初中' },
          { slug: 'rotation', title: '旋转', level: '初中' },
          { slug: 'reflection', title: '轴对称', level: '初中' },
          { slug: 'dilation', title: '缩放', level: '初中' },
        ],
      },
      {
        slug: 'circles-advanced',
        title: '圆进阶',
        topics: [
          { slug: 'circle-theorems', title: '圆定理', level: '高中' },
          { slug: 'arc-sector', title: '弧与扇形', level: '初中' },
        ],
      },
      {
        slug: 'conic-sections',
        title: '圆锥曲线',
        topics: [
          { slug: 'ellipse', title: '椭圆', level: '高中' },
          { slug: 'parabola', title: '抛物线', level: '高中' },
          { slug: 'hyperbola', title: '双曲线', level: '高中' },
        ],
      },
    ],
  },
  {
    slug: 'measurement',
    title: '测量',
    latin: 'MEASURE',
    tagline: '长度、面积、体积、时间、温度：单位是数学和现实之间的翻译器。',
    chapters: [
      {
        slug: 'measurement-basics',
        title: '常见量',
        topics: [
          { slug: 'length', title: '长度', level: '小学' },
          { slug: 'mass', title: '质量', level: '小学' },
          { slug: 'time', title: '时间', level: '小学' },
          { slug: 'temperature', title: '温度', level: '小学' },
        ],
      },
      {
        slug: 'unit-conversion',
        title: '单位换算',
        topics: [
          { slug: 'area-units', title: '面积单位', level: '小学' },
          { slug: 'volume-units', title: '体积与容积单位', level: '小学' },
          { slug: 'conversion-method', title: '单位换算的方法', level: '小学' },
        ],
      },
      {
        slug: 'metric-units',
        title: '公制与美制',
        topics: [
          { slug: 'metric-units', title: '公制单位', level: '小学' },
          { slug: 'us-units', title: '美制单位', level: '小学高年级' },
        ],
      },
      {
        slug: 'rates',
        title: '速率与误差',
        topics: [
          { slug: 'speed', title: '速率', level: '初中' },
          { slug: 'unit-price', title: '单价', level: '小学' },
          { slug: 'accuracy-error', title: '准确度与误差', level: '初中' },
        ],
      },
    ],
  },
  {
    slug: 'data',
    title: '数据与概率',
    latin: 'DATA',
    tagline: '把一堆数字变成一句结论：统计量、图表和概率。',
    chapters: [
      {
        slug: 'statistics',
        title: '统计量',
        topics: [
          { slug: 'data-types', title: '数据类型', level: '初中' },
          { slug: 'mean', title: '平均数', level: '小学' },
          { slug: 'median', title: '中位数', level: '初中' },
          { slug: 'mode', title: '众数', level: '初中' },
          { slug: 'range', title: '极差', level: '初中' },
        ],
      },
      {
        slug: 'charts',
        title: '统计图',
        topics: [
          { slug: 'bar-chart', title: '条形图', level: '小学' },
          { slug: 'line-graph', title: '折线图', level: '小学' },
          { slug: 'pie-chart', title: '扇形图', level: '小学' },
          { slug: 'scatter-plot', title: '散点图', level: '初中' },
        ],
      },
      {
        slug: 'probability',
        title: '概率',
        topics: [
          { slug: 'probability-intro', title: '概率入门', level: '初中' },
          { slug: 'frequency', title: '频率与试验', level: '初中' },
          { slug: 'permutations-combinations', title: '排列与组合', level: '高中' },
          { slug: 'independent-events', title: '独立事件', level: '高中' },
        ],
      },
    ],
  },
  {
    slug: 'activities',
    title: '数学活动',
    latin: 'ACTIVITIES',
    tagline: '动手做出来的数学，比背下来的记得久。',
    chapters: [
      {
        slug: 'hands-on',
        title: '动手玩',
        topics: [
          { slug: 'tangram', title: '七巧板', level: '小学' },
          { slug: 'geoboard', title: '钉子板', level: '小学' },
          { slug: 'paper-folding', title: '折纸与对称', level: '小学' },
          { slug: 'tessellation', title: '镶嵌图案', level: '小学' },
          { slug: 'magic-square', title: '幻方', level: '小学高年级' },
        ],
      },
      {
        slug: 'math-games',
        title: '数学游戏',
        topics: [
          { slug: 'puzzles', title: '趣味谜题', level: '拓展' },
          { slug: 'math-games', title: '数学游戏', level: '拓展' },
          { slug: 'coordinate-game', title: '坐标寻宝', level: '小学高年级' },
        ],
      },
    ],
  },
  {
    slug: 'calculus',
    title: '微积分',
    latin: 'CALCULUS',
    tagline: '从「无限接近」到面积与变化率：把高中最后一块拼图补上。',
    chapters: [
      {
        slug: 'limits',
        title: '极限',
        topics: [
          { slug: 'limits-intro', title: '极限入门', level: '高中' },
          { slug: 'continuity', title: '连续', level: '高中' },
        ],
      },
      {
        slug: 'derivatives',
        title: '导数',
        topics: [
          { slug: 'derivative-intro', title: '导数入门', level: '高中' },
          { slug: 'differentiation-rules', title: '求导法则', level: '高中' },
          { slug: 'derivative-applications', title: '导数的应用', level: '高中' },
        ],
      },
      {
        slug: 'integrals',
        title: '积分',
        topics: [
          { slug: 'integral-intro', title: '积分入门', level: '高中' },
          { slug: 'definite-integral', title: '定积分', level: '高中' },
          { slug: 'area-under-curve', title: '曲线下面积', level: '高中' },
        ],
      },
    ],
  },
  {
    slug: 'money',
    title: '钱',
    latin: 'MONEY',
    tagline: '利息、折扣、复利、贷款：生活里天天用到的数学。',
    chapters: [
      {
        slug: 'money-basics',
        title: '钱与利息',
        topics: [
          { slug: 'money-basics', title: '钱与货币', level: '小学高年级' },
          { slug: 'simple-interest', title: '单利', level: '初中' },
          { slug: 'compound-interest', title: '复利', level: '初中' },
        ],
      },
      {
        slug: 'finance',
        title: '理财入门',
        topics: [
          { slug: 'loans', title: '贷款', level: '初中' },
          { slug: 'investment', title: '投资', level: '初中' },
          { slug: 'inflation', title: '通货膨胀', level: '初中' },
        ],
      },
    ],
  },
  {
    slug: 'physics',
    title: '物理',
    latin: 'PHYSICS',
    tagline: '用数学读懂世界：运动、力、能量、波与电。',
    chapters: [
      {
        slug: 'mechanics',
        title: '力学',
        topics: [
          { slug: 'motion', title: '运动', level: '初中' },
          { slug: 'force', title: '力', level: '初中' },
          { slug: 'energy', title: '能量', level: '初中' },
        ],
      },
      {
        slug: 'waves-electricity',
        title: '波与电',
        topics: [
          { slug: 'waves', title: '波', level: '初中' },
          { slug: 'electricity', title: '电', level: '初中' },
          { slug: 'light', title: '光', level: '初中' },
        ],
      },
    ],
  },
];

export interface FlatTopic {
  section: Section;
  chapter: Chapter;
  slug: string;
  title: string;
  level: string;
  href: string;
}

export const allTopics: FlatTopic[] = curriculum.flatMap((section) =>
  section.chapters.flatMap((chapter) =>
    chapter.topics.map((topic) => ({
      section,
      chapter,
      slug: topic.slug,
      title: topic.title,
      level: topic.level,
      href: `/topics/${section.slug}/${topic.slug}/`,
    })),
  ),
);

export const topicBySlug = new Map(allTopics.map((topic) => [topic.slug, topic]));

