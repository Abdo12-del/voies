/** Content locations for the fictional learning world. Add a destination here
 * when its course/workshop and map are ready; do not expose empty destinations. */
export interface WorldDestination {
  id: string;
  continent: string;
  city: string;
  neighborhood: string;
  /** Direction vector on the globe's local coordinates; place it over the matching continent. */
  globePoint: readonly [number, number, number];
  journeyTitle: string;
  courseTitle: string;
  mapId: string;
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
];

export const DEFAULT_DESTINATION = WORLD_DESTINATIONS.find((destination) => destination.available)!;
