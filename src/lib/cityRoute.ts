/** The home, school and library are anchored to their buildings. Later story
 * locations are provisional; the city artwork is 1584 × 672. */
const artworkPoints: ReadonlyArray<readonly [number, number]> = [
  [292, 201], [418, 260], [300, 245], [260, 225], [220, 235], [175, 253],
  [135, 278], [125, 320], [140, 360], [165, 395], [185, 437], [245, 478],
  [300, 460], [350, 478], [400, 478], [440, 450],
  [490, 420], [540, 405], [590, 410], [640, 425], [695, 442], [750, 464],
  [805, 490], [860, 515], [915, 538], [970, 548], [1020, 535], [1060, 507],
  [1100, 478], [1140, 450], [1185, 422], [1230, 389],
];
const toPercent = ([x, y]: readonly [number, number]) => [x / 1584 * 100, y / 672 * 100] as const;
export const CITY_ROUTE = artworkPoints.map(toPercent);
// These are visual waypoints, not lessons: the family travels from the home
// to the school after the first lesson. The third station is the library.
export const HOME_TO_SCHOOL_DOTS = ([[321, 203], [342, 207], [362, 216], [379, 230], [395, 245]] as const).map(toPercent);
export const CITY_MILESTONES = ([[460, 405], [1270, 354]] as const).map(toPercent);
