/**
 * 原站链接映射：
 * 每个课程页面、每个主题链接都给出对应的数学乐原站链接（mathsisfun.com）。
 * 没有单独页面的主题回落到所属大类原站索引。
 */

export const ORIGIN = {
  enName: 'MathsIsFun',
  enHome: 'https://www.mathsisfun.com/',
  statement:
    '本站是非官方、非商业的中文数学学习站，课程目录对应数学乐（MathsIsFun）原站，完全免费、零广告、不登录也能用。',
};

/** 九大类 → 数学乐对应大类索引页 */
export const SECTION_SOURCE: Record<string, string> = {
  numbers: 'https://www.mathsisfun.com/numbers/index.html',
  algebra: 'https://www.mathsisfun.com/algebra/index.html',
  geometry: 'https://www.mathsisfun.com/geometry/index.html',
  measurement: 'https://www.mathsisfun.com/measure/index.html',
  data: 'https://www.mathsisfun.com/data/index.html',
  activities: 'https://www.mathsisfun.com/activity/index.html',
  calculus: 'https://www.mathsisfun.com/calculus/index.html',
  money: 'https://www.mathsisfun.com/money/index.html',
  physics: 'https://www.mathsisfun.com/physics/index.html',
};

const ORIGIN_BASE = 'https://www.mathsisfun.com/';

/** 主题 → 数学乐对应原文页（只登记已核对可访问的页面） */
export const TOPIC_SOURCE: Record<string, string> = {
  // 数
  'natural-numbers': `${ORIGIN_BASE}numbers/counting.html`,
  'number-chart': `${ORIGIN_BASE}numbers/number-chart.html`,
  'skip-counting': `${ORIGIN_BASE}numbers/skip-counting.html`,
  'number-block-freeplay': `${ORIGIN_BASE}numbers/number-block-freeplay.html`,
  'place-value': `${ORIGIN_BASE}place-value.html`,
  'numbers-numerals-digits': `${ORIGIN_BASE}numbers/numbers-numerals-digits.html`,
  'numbers-compose-decompose': `${ORIGIN_BASE}numbers/numbers-compose-decompose.html`,
  'integers': `${ORIGIN_BASE}whole-numbers.html`,
  'rational-numbers': `${ORIGIN_BASE}rational-numbers.html`,
  'prime-composite': `${ORIGIN_BASE}prime-composite-number.html`,
  'factors-multiples': `${ORIGIN_BASE}numbers/factors-multiples.html`,
  'odd-even': `${ORIGIN_BASE}numbers/even-odd.html`,
  'fractions': `${ORIGIN_BASE}fractions.html`,
  'equivalent-fractions': `${ORIGIN_BASE}equivalent_fractions.html`,
  'simplifying-fractions': `${ORIGIN_BASE}simplifying-fractions.html`,
  'adding-fractions': `${ORIGIN_BASE}fractions_addition.html`,
  'multiplying-fractions': `${ORIGIN_BASE}fractions_multiplication.html`,
  'mixed-numbers': `${ORIGIN_BASE}mixed-fractions.html`,
  'fraction-decimal': `${ORIGIN_BASE}converting-fractions-decimals.html`,
  'decimals': `${ORIGIN_BASE}decimals.html`,
  'rounding': `${ORIGIN_BASE}rounding-numbers.html`,
  'repeating-decimals': `${ORIGIN_BASE}numbers/decimal-expansion.html`,
  'percent': `${ORIGIN_BASE}percentage.html`,
  'percent-change': `${ORIGIN_BASE}numbers/percentage-change.html`,
  'ratio': `${ORIGIN_BASE}numbers/ratio.html`,
  'proportion': `${ORIGIN_BASE}algebra/proportions.html`,
  'scale': `${ORIGIN_BASE}definitions/scale-drawing.html`,
  'direct-inverse': `${ORIGIN_BASE}algebra/directly-inversely-proportional.html`,
  'exponents': `${ORIGIN_BASE}exponent.html`,
  'square-root': `${ORIGIN_BASE}square-root.html`,
  'cube-root': `${ORIGIN_BASE}numbers/cube-root.html`,
  'scientific-notation': `${ORIGIN_BASE}numbers/scientific-notation.html`,
  'roman-numerals': `${ORIGIN_BASE}roman-numerals.html`,
  'binary-numbers': `${ORIGIN_BASE}binary-number-system.html`,
  'number-bases': `${ORIGIN_BASE}numbers/bases.html`,
  'fibonacci': `${ORIGIN_BASE}numbers/fibonacci-sequence.html`,
  'golden-ratio': `${ORIGIN_BASE}numbers/golden-ratio.html`,
  'complex-numbers': `${ORIGIN_BASE}numbers/complex-numbers.html`,

  // 代数
  'algebraic-expressions': `${ORIGIN_BASE}algebra/introduction.html`,
  'substitution': `${ORIGIN_BASE}algebra/substitution.html`,
  'like-terms': `${ORIGIN_BASE}algebra/like-terms.html`,
  'order-of-operations': `${ORIGIN_BASE}operation-order-pemdas.html`,
  'balance-equations': `${ORIGIN_BASE}algebra/add-subtract-balance.html`,
  'linear-equations': `${ORIGIN_BASE}algebra/linear-equations.html`,
  'equation-word-problems': `${ORIGIN_BASE}algebra/word-questions.html`,
  'systems-of-equations': `${ORIGIN_BASE}algebra/systems-linear-equations.html`,
  'quadratic-equations': `${ORIGIN_BASE}algebra/quadratic-equation.html`,
  'quadratic-functions': `${ORIGIN_BASE}algebra/quadratic-equation-graphing.html`,
  'functions': `${ORIGIN_BASE}sets/function.html`,
  'linear-functions': `${ORIGIN_BASE}equation_of_line.html`,
  'slope': `${ORIGIN_BASE}geometry/slope.html`,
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
  'using-protractor': `${ORIGIN_BASE}geometry/protractor-using.html`,
  'complementary-supplementary': `${ORIGIN_BASE}geometry/complementary-angles.html`,
  'parallel-lines': `${ORIGIN_BASE}geometry/parallel-lines.html`,
  'angle-sum': `${ORIGIN_BASE}geometry/interior-angles.html`,
  'congruence': `${ORIGIN_BASE}geometry/congruent.html`,
  'similarity': `${ORIGIN_BASE}geometry/similar.html`,
  'pythagoras': `${ORIGIN_BASE}pythagoras.html`,
  'trigonometry-intro': `${ORIGIN_BASE}algebra/trigonometry.html`,
  'perimeter': `${ORIGIN_BASE}geometry/perimeter.html`,
  'rectangle-area': `${ORIGIN_BASE}geometry/rectangle.html`,
  'triangle-area': `${ORIGIN_BASE}area.html`,
  'parallelogram-area': `${ORIGIN_BASE}geometry/parallelogram.html`,
  'trapezoid-area': `${ORIGIN_BASE}geometry/trapezoid.html`,
  'circle-area': `${ORIGIN_BASE}geometry/circle-area.html`,
  'composite-area': `${ORIGIN_BASE}geometry/area-irregular-polygons.html`,
  'cuboid': `${ORIGIN_BASE}geometry/cuboids-rectangular-prisms.html`,
  'prism': `${ORIGIN_BASE}geometry/prisms.html`,
  'volume': `${ORIGIN_BASE}geometry/volume.html`,
  'cylinder': `${ORIGIN_BASE}geometry/cylinder.html`,
  'cone': `${ORIGIN_BASE}geometry/cone.html`,
  'sphere': `${ORIGIN_BASE}geometry/sphere.html`,
  'surface-area': `${ORIGIN_BASE}definitions/surface-area.html`,
  'coordinate-plane': `${ORIGIN_BASE}data/cartesian-coordinates.html`,
  'distance-formula': `${ORIGIN_BASE}algebra/distance-2-points.html`,
  'midpoint': `${ORIGIN_BASE}algebra/line-midpoint.html`,
  'translation': `${ORIGIN_BASE}geometry/translation.html`,
  'rotation': `${ORIGIN_BASE}geometry/rotation.html`,
  'reflection': `${ORIGIN_BASE}geometry/reflection.html`,
  'dilation': `${ORIGIN_BASE}geometry/resizing.html`,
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
  'temperature': `${ORIGIN_BASE}temperature-conversion.html`,
  'speed': `${ORIGIN_BASE}measure/speed-velocity.html`,
  'unit-price': `${ORIGIN_BASE}measure/unit-price.html`,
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
  'permutations-combinations': `${ORIGIN_BASE}combinatorics/combinations-permutations.html`,
  'independent-events': `${ORIGIN_BASE}data/probability-events-independent.html`,

  // 活动 / 微积分 / 钱 / 物理
  'tangram': `${ORIGIN_BASE}games/tangrams.html`,
  'paper-folding': `${ORIGIN_BASE}activity/shapes-symmetry.html`,
  'tessellation': `${ORIGIN_BASE}geometry/tessellation.html`,
  'magic-square': `${ORIGIN_BASE}games/magic-square-game.html`,
  'puzzles': `${ORIGIN_BASE}puzzles/index.html`,
  'math-games': `${ORIGIN_BASE}games/index.html`,
  'coordinate-game': `${ORIGIN_BASE}data/click-coordinate.html`,
  'limits-intro': `${ORIGIN_BASE}calculus/limits.html`,
  'continuity': `${ORIGIN_BASE}calculus/continuity.html`,
  'derivative-intro': `${ORIGIN_BASE}calculus/derivatives-introduction.html`,
  'differentiation-rules': `${ORIGIN_BASE}calculus/derivatives-rules.html`,
  'derivative-applications': `${ORIGIN_BASE}calculus/maxima-minima.html`,
  'integral-intro': `${ORIGIN_BASE}calculus/integration-introduction.html`,
  'definite-integral': `${ORIGIN_BASE}calculus/integration-definite.html`,
  'money-basics': `${ORIGIN_BASE}money/currency.html`,
  'simple-interest': `${ORIGIN_BASE}money/interest.html`,
  'compound-interest': `${ORIGIN_BASE}money/compound-interest.html`,
  'loans': `${ORIGIN_BASE}definitions/loan.html`,
  'investment': `${ORIGIN_BASE}money/investing-introduction.html`,
  'inflation': `${ORIGIN_BASE}definitions/inflation.html`,
  'motion': `${ORIGIN_BASE}physics/dist-vel-accel.html`,
  'force': `${ORIGIN_BASE}physics/force.html`,
  'energy': `${ORIGIN_BASE}physics/energy-potential-kinetic.html`,
  'waves': `${ORIGIN_BASE}physics/waves-introduction.html`,
  'electricity': `${ORIGIN_BASE}physics/electricity.html`,
  'light': `${ORIGIN_BASE}physics/light.html`,
};

/** 取某主题的原文链接；没有单独页面的主题回落到大类原站索引 */
export function topicSource(slug: string, sectionSlug: string): string {
  return TOPIC_SOURCE[slug] ?? SECTION_SOURCE[sectionSlug] ?? ORIGIN.enHome;
}

/** 某主题是否已有对应原站单独页面（用于文案区分「对应页面 / 对应栏目」） */
export function hasTopicPage(slug: string): boolean {
  return Boolean(TOPIC_SOURCE[slug]);
}

/** 取某大类的原文索引链接 */
export function sectionSource(sectionSlug: string): string {
  return SECTION_SOURCE[sectionSlug] ?? ORIGIN.enHome;
}
