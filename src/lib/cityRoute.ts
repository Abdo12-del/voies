/** Station and achievement positions on the city artwork (1584 × 672).
 * The home, school, library, theatre, theatre plaza and creators club are
 * anchored to their landmarks. Stops are deliberately unconnected: no
 * route lines or waypoint dots are drawn between them. */
const artworkPoints: ReadonlyArray<readonly [number, number]> = [
  [292, 201], [418, 260], [300, 245], [1350, 350], [1265, 385], [148, 520],
  [210, 585], [295, 610], [380, 590], [445, 540], [470, 480], [390, 390],
  [300, 460], [350, 478], [400, 478], [440, 450],
  [490, 420], [540, 405], [590, 410], [640, 425], [695, 442], [750, 464],
  [805, 490], [860, 515], [915, 538], [970, 548], [1020, 535], [1060, 507],
  [1100, 478], [1140, 450], [1185, 422], [1225, 475],
];
const toPercent = ([x, y]: readonly [number, number]) => [x / 1584 * 100, y / 672 * 100] as const;
export const CITY_ROUTE = artworkPoints.map(toPercent);
export const CITY_MILESTONES = ([[460, 405], [1280, 490]] as const).map(toPercent);
