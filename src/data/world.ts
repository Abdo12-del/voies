/** Content locations on the fictional planet. Every available destination opens
 * its own independent map; neighborhoods are not stations on another map. */
export interface WorldDestination {
  id: string;
  continent: string;
  city: string;
  neighborhood: string;
  /** Direction vector on the globe's local coordinates; place it over the matching continent. */
  globePoint: readonly [number, number, number];
  journeyTitle: string;
  courseTitle: string;
  mapId: "speaker-journey" | "question-workshop";
  available: boolean;
}

export const WORLD_DESTINATIONS: readonly WorldDestination[] = [
  {
    id: "storyteller-neighborhood",
    continent: "قارة الحكايات",
    city: "مدينة الحكايات",
    neighborhood: "حيّ الحكايات",
    globePoint: [1, 0.1, 0],
    journeyTitle: "رحلتي مع المتحدث الصغير",
    courseTitle: "المتحدث الصغير · 32 حصة",
    mapId: "speaker-journey",
    available: true,
  },
  {
    id: "question-workshop",
    continent: "قارة الحكايات",
    city: "مدينة دائرة السؤال",
    neighborhood: "حيّ الورشة",
    // Offset the marker to a distinct point on the same globe, separate from the old neighborhood.
    // Place it on the central continent's eastern neighborhood, visibly on land and apart from the old city marker.
    globePoint: [0.88, 0.13, -0.47],
    journeyTitle: "رحلة دائرة السؤال",
    courseTitle: "ورشة ثلاثة أيام · 11 حلقة",
    mapId: "question-workshop",
    available: true,
  },
];

export const DEFAULT_DESTINATION = WORLD_DESTINATIONS.find((destination) => destination.available)!;
