/**
 * 原文对照（2026-12-14 用户要求）：
 * 本站是数学乐（Shuxuele.com，MathsIsFun 中文版）的 1:1 中文复刻站，
 * 首页第一栏公开说明；每个课程页面、每个主题链接都给出对应原文链接。
 *
 * shuxuele.com 的页面路径与 mathsisfun.com 不完全一致，这里按实际可访问的
 * 中文原站路径登记；没有单独页面的主题回落到所属大类原站索引。
 */

export const ORIGIN = {
  zhName: '数学乐（Shuxuele.com）',
  zhHome: 'https://www.shuxuele.com/',
  enName: 'MathsIsFun',
  enHome: 'https://www.mathsisfun.com/',
  statement:
    '本站是数学乐（MathsIsFun · Shuxuele.com）的中文 1:1 复刻站：按原站的课程体系、页面顺序与交互形态对齐重做，完全免费、零广告、不登录也能用。',
};

/** 九大类 → 数学乐对应大类索引页 */
export const SECTION_SOURCE: Record<string, string> = {
  numbers: 'https://www.shuxuele.com/numbers/index.html',
  algebra: 'https://www.shuxuele.com/algebra/index.html',
  geometry: 'https://www.shuxuele.com/geometry/index.html',
  measurement: 'https://www.shuxuele.com/measure/index.html',
  data: 'https://www.shuxuele.com/data/index.html',
  activities: 'https://www.shuxuele.com/activity/index.html',
  calculus: 'https://www.shuxuele.com/calculus/index.html',
  money: 'https://www.shuxuele.com/money/index.html',
  physics: 'https://www.shuxuele.com/physics/index.html',
};

const ORIGIN_BASE = 'https://www.shuxuele.com/';

/** 主题 → 数学乐对应原文页（只登记已核对可访问的页面） */
export const TOPIC_SOURCE: Record<string, string> = {
  // 数
  'natural-numbers': `${ORIGIN_BASE}numbers/counting.html`,
  'integers': `${ORIGIN_BASE}positive-negative-integers.html`,
  'fractions': `${ORIGIN_BASE}fractions.html`,
  'equivalent-fractions': `${ORIGIN_BASE}equivalent_fractions.html`,
  'simplifying-fractions': `${ORIGIN_BASE}simplifying-fractions.html`,
  'adding-fractions': `${ORIGIN_BASE}fractions_addition.html`,
  'multiplying-fractions': `${ORIGIN_BASE}fractions_multiplication.html`,
  'mixed-numbers': `${ORIGIN_BASE}mixed-fractions.html`,
  'fraction-decimal': `${ORIGIN_BASE}converting-fractions-decimals.html`,
  'decimals': `${ORIGIN_BASE}decimals.html`,
  'decimal-operations': `${ORIGIN_BASE}decimals.html`,
  'rounding': `${ORIGIN_BASE}rounding-numbers.html`,
  'percent': `${ORIGIN_BASE}percentage.html`,
  'percent-change': `${ORIGIN_BASE}percentage.html`,
  'percent-problems': `${ORIGIN_BASE}percentage.html`,
  'direct-inverse': `${ORIGIN_BASE}algebra/directly-inversely-proportional.html`,
  'exponents': `${ORIGIN_BASE}exponent.html`,
  'square-root': `${ORIGIN_BASE}square-root.html`,
  'cube-root': `${ORIGIN_BASE}numbers/cube-root.html`,
  'roman-numerals': `${ORIGIN_BASE}roman-numerals.html`,
  'binary-numbers': `${ORIGIN_BASE}binary-number-system.html`,
  'number-bases': `${ORIGIN_BASE}numbers/bases.html`,
  'golden-ratio': `${ORIGIN_BASE}numbers/golden-ratio.html`,

  // 代数
  'algebraic-expressions': `${ORIGIN_BASE}algebra/introduction.html`,
  'substitution': `${ORIGIN_BASE}algebra/substitution.html`,
  'like-terms': `${ORIGIN_BASE}algebra/like-terms.html`,
  'order-of-operations': `${ORIGIN_BASE}algebra/operation-order.html`,
  'balance-equations': `${ORIGIN_BASE}algebra/add-subtract-balance.html`,
  'linear-equations': `${ORIGIN_BASE}algebra/linear-equations.html`,
  'equation-word-problems': `${ORIGIN_BASE}algebra/word-questions.html`,
  'systems-of-equations': `${ORIGIN_BASE}algebra/systems-linear-equations.html`,
  'quadratic-equations': `${ORIGIN_BASE}algebra/quadratic-equation.html`,
  'functions': `${ORIGIN_BASE}sets/function.html`,
  'linear-functions': `${ORIGIN_BASE}equation_of_line.html`,
  'inverse-proportion': `${ORIGIN_BASE}algebra/directly-inversely-proportional.html`,
  'inequalities': `${ORIGIN_BASE}algebra/inequality.html`,
  'inequality-systems': `${ORIGIN_BASE}algebra/inequality-solving.html`,
  'expanding': `${ORIGIN_BASE}algebra/expanding.html`,
  'special-products': `${ORIGIN_BASE}algebra/special-binomial-products.html`,
  'factoring': `${ORIGIN_BASE}algebra/factoring.html`,
  'polynomials': `${ORIGIN_BASE}algebra/polynomials.html`,
  'exponent-laws': `${ORIGIN_BASE}algebra/exponent-laws.html`,
  'negative-exponents': `${ORIGIN_BASE}algebra/negative-exponents.html`,
  'fractional-exponents': `${ORIGIN_BASE}algebra/exponent-fractional.html`,
  'radicals': `${ORIGIN_BASE}surds.html`,
  'logarithms': `${ORIGIN_BASE}algebra/logarithms.html`,
  'sequences-series': `${ORIGIN_BASE}algebra/sequences-series.html`,
  'vectors': `${ORIGIN_BASE}algebra/vectors.html`,

  // 几何
  'triangles': `${ORIGIN_BASE}triangle.html`,
  'quadrilaterals': `${ORIGIN_BASE}quadrilaterals.html`,
  'polygons': `${ORIGIN_BASE}geometry/polygons.html`,
  'circles': `${ORIGIN_BASE}geometry/circle.html`,
  'symmetry': `${ORIGIN_BASE}geometry/symmetry.html`,
  'angles': `${ORIGIN_BASE}angles.html`,
  'complementary-supplementary': `${ORIGIN_BASE}geometry/complementary-angles.html`,
  'parallel-lines': `${ORIGIN_BASE}geometry/parallel-lines.html`,
  'angle-sum': `${ORIGIN_BASE}geometry/interior-angles.html`,
  'congruence': `${ORIGIN_BASE}geometry/congruent.html`,
  'similarity': `${ORIGIN_BASE}geometry/similar.html`,
  'pythagoras': `${ORIGIN_BASE}pythagoras.html`,
  'trigonometry-intro': `${ORIGIN_BASE}algebra/trigonometry.html`,
  'perimeter': `${ORIGIN_BASE}geometry/perimeter.html`,
  'rectangle-area': `${ORIGIN_BASE}area.html`,
  'triangle-area': `${ORIGIN_BASE}triangle.html`,
  'parallelogram-area': `${ORIGIN_BASE}geometry/parallelogram.html`,
  'trapezoid-area': `${ORIGIN_BASE}geometry/trapezoid.html`,
  'circle-circumference': `${ORIGIN_BASE}geometry/circle.html`,
  'circle-area': `${ORIGIN_BASE}area.html`,
  'composite-area': `${ORIGIN_BASE}area.html`,
  'cylinder': `${ORIGIN_BASE}geometry/cylinder.html`,
  'cone': `${ORIGIN_BASE}geometry/cone.html`,
  'sphere': `${ORIGIN_BASE}geometry/sphere.html`,
  'coordinate-plane': `${ORIGIN_BASE}data/cartesian-coordinates.html`,
  'quadrants': `${ORIGIN_BASE}data/cartesian-coordinates.html`,
  'translation': `${ORIGIN_BASE}geometry/translation.html`,
  'rotation': `${ORIGIN_BASE}geometry/rotation.html`,
  'reflection': `${ORIGIN_BASE}geometry/reflection.html`,
  'circle-theorems': `${ORIGIN_BASE}geometry/circle-theorems.html`,
  'arc-sector': `${ORIGIN_BASE}geometry/circle-sector-segment.html`,
  'ellipse': `${ORIGIN_BASE}geometry/ellipse.html`,
  'parabola': `${ORIGIN_BASE}geometry/parabola.html`,
  'hyperbola': `${ORIGIN_BASE}geometry/hyperbola.html`,

  // 测量
  'length': `${ORIGIN_BASE}measure/metric-length.html`,
  'mass': `${ORIGIN_BASE}measure/metric-mass.html`,
  'time': `${ORIGIN_BASE}time.html`,
  'area-units': `${ORIGIN_BASE}measure/metric-area.html`,
  'volume-units': `${ORIGIN_BASE}measure/metric-volume.html`,
  'conversion-method': `${ORIGIN_BASE}measure/unit-conversion-method.html`,
  'metric-units': `${ORIGIN_BASE}measure/metric-system.html`,
  'us-units': `${ORIGIN_BASE}measure/us-standard-units-introduction.html`,
  'accuracy-error': `${ORIGIN_BASE}accuracy-precision.html`,

  // 数据与概率
  'data-types': `${ORIGIN_BASE}data/data.html`,
  'mean': `${ORIGIN_BASE}mean.html`,
  'median': `${ORIGIN_BASE}median.html`,
  'mode': `${ORIGIN_BASE}mode.html`,
  'range': `${ORIGIN_BASE}data/range.html`,
  'bar-chart': `${ORIGIN_BASE}data/bar-graphs.html`,
  'line-graph': `${ORIGIN_BASE}data/line-graphs.html`,
  'pie-chart': `${ORIGIN_BASE}data/pie-charts.html`,
  'scatter-plot': `${ORIGIN_BASE}data/scatter-xy-plots.html`,
  'probability-intro': `${ORIGIN_BASE}data/probability.html`,
  'frequency': `${ORIGIN_BASE}data/relative-frequency.html`,

  // 活动 / 微积分 / 钱 / 物理
  'puzzles': `${ORIGIN_BASE}puzzles/index.html`,
  'math-games': `${ORIGIN_BASE}games/index.html`,
  'coordinate-game': `${ORIGIN_BASE}data/click-coordinate.html`,
  'limits-intro': `${ORIGIN_BASE}calculus/limits.html`,
  'derivative-intro': `${ORIGIN_BASE}calculus/derivatives-introduction.html`,
  'differentiation-rules': `${ORIGIN_BASE}calculus/derivatives-rules.html`,
  'derivative-applications': `${ORIGIN_BASE}calculus/maxima-minima.html`,
  'compound-interest': `${ORIGIN_BASE}money/compound-interest.html`,
  'force': `${ORIGIN_BASE}physics/force.html`,
  'electricity': `${ORIGIN_BASE}physics/electricity.html`,
  'light': `${ORIGIN_BASE}physics/light.html`,
};

/** 取某主题的原文链接；没有单独页面的主题回落到大类原站索引 */
export function topicSource(slug: string, sectionSlug: string): string {
  return TOPIC_SOURCE[slug] ?? SECTION_SOURCE[sectionSlug] ?? ORIGIN.zhHome;
}

/** 某主题是否已有对应原站单独页面（用于文案区分「对应页面 / 对应栏目」） */
export function hasTopicPage(slug: string): boolean {
  return Boolean(TOPIC_SOURCE[slug]);
}

/** 取某大类的原文索引链接 */
export function sectionSource(sectionSlug: string): string {
  return SECTION_SOURCE[sectionSlug] ?? ORIGIN.zhHome;
}
