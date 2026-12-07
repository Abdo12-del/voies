/** The home, school, library, theatre, theatre plaza and creators club are
 * anchored to their landmarks. Later story locations remain provisional;
 * the city artwork is 1584 × 672. */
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
// The trip from the library follows the pedestrian route around the park to
// the theatre, then steps out into the sunny theatre fountain plaza for lesson 5.
export const LIBRARY_TO_THEATRE = ([[300,245],[250,285],[200,320],[190,365],[220,405],[280,440],[350,462],[430,450],[490,420],[550,405],[620,415],[700,444],[780,475],[860,515],[960,545],[1020,535],[1100,478],[1180,420],[1200,360],[1240,330],[1300,330],[1350,350]] as const).map(toPercent);
export const THEATRE_TO_PLAZA = ([[1350, 350], [1308, 368], [1265, 385]] as const).map(toPercent);
// Keep only the short local link between the creators club and station 7.
// The long provisional line from the theatre plaza across the city and all
// later provisional segments are intentionally not part of the visible map.
export const CLUB_LOCAL_ROUTE = ([[148, 520], [210, 585]] as const).map(toPercent);
// These are visual waypoints, not lessons: the family travels from the home
// to the school after the first lesson. The third station is the library.
export const HOME_TO_SCHOOL_DOTS = ([[321, 203], [342, 207], [362, 216], [379, 230], [395, 245]] as const).map(toPercent);
export const CITY_MILESTONES = ([[460, 405], [1280, 490]] as const).map(toPercent);
