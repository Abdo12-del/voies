import { lazy, Suspense, useEffect, useState } from "react";
import { DEFAULT_DESTINATION, WORLD_DESTINATIONS } from "../data/world";
import "./JourneyWelcome.css";

const InteractivePlanet = lazy(() => import("./InteractivePlanet").then((module) => ({ default: module.InteractivePlanet })));

interface Props {
  onStart: () => void;
  exiting?: boolean;
}

/** The fictional world is introduced as an illustrated planet before entering its first neighborhood. */
export function JourneyWelcome({ onStart, exiting = false }: Props) {
  const [zooming, setZooming] = useState(false);
  const [selectedDestinationId, setSelectedDestinationId] = useState(DEFAULT_DESTINATION.id);
  const selectedDestination = WORLD_DESTINATIONS.find((item) => item.id === selectedDestinationId) ?? DEFAULT_DESTINATION;
  useEffect(() => {
    if (!zooming) return;
    const timer = window.setTimeout(onStart, 720);
    return () => window.clearTimeout(timer);
  }, [zooming, onStart]);

  return (
    <main
      className={`journey-welcome${zooming ? " is-zooming" : ""}${exiting ? " is-exiting" : ""}`}
      aria-labelledby="journey-welcome-title"
      aria-hidden={exiting || undefined}
      ref={(element) => { if (element) element.inert = exiting; }}
    >
      <div className="planet-stars" aria-hidden="true" />
      <div className="planet-orbit planet-orbit-one" aria-hidden="true" />
      <div className="planet-orbit planet-orbit-two" aria-hidden="true" />
      <div className="planet-scene" aria-hidden="true">
        <Suspense fallback={<div className="storybook-planet interactive-planet"><div className="planet-css-fallback" aria-hidden="true"><span /><i /><b /></div></div>}>
          <InteractivePlanet className="storybook-planet" onSelect={() => setSelectedDestinationId(DEFAULT_DESTINATION.id)} />
        </Suspense>
        <div className="neighborhood-tag"><span className="neighborhood-tag-pin">⌂</span><span><small>{selectedDestination.continent} · {selectedDestination.city}</small><strong>{selectedDestination.neighborhood}</strong></span></div>
      </div>
      <div className="journey-welcome-copy">
        <p className="journey-welcome-kicker">✦ عالمٌ نصنعه معًا</p>
        <h1 id="journey-welcome-title">رحلتي مع<br /><span>المتحدث الصغير</span></h1>
        <p className="journey-welcome-description">كوكبنا مليء بالحكايات... اختر حيّك وانطلق في مغامرة التعلّم!</p>
        <div className="destination-picker" role="group" aria-label="اختر دورة أو ورشة وموقعها">
          {WORLD_DESTINATIONS.filter((destination) => destination.available).map((destination) => (
            <button
              className={`destination-choice${selectedDestinationId === destination.id ? " is-selected" : ""}`}
              key={destination.id}
              type="button"
              aria-pressed={selectedDestinationId === destination.id}
              onClick={() => setSelectedDestinationId(destination.id)}
              disabled={zooming || exiting}
            >
              <span className="destination-choice-icon" aria-hidden="true">✦</span>
              <span className="destination-choice-copy"><strong>{destination.courseTitle}</strong><small>{destination.continent} ← {destination.city} ← {destination.neighborhood}</small></span>
              <span className="destination-choice-check" aria-hidden="true">✓</span>
            </button>
          ))}
        </div>
        <button className="journey-welcome-start" type="button" onClick={() => setZooming(true)} disabled={zooming || exiting}>
          {zooming ? `نقترب من ${selectedDestination.neighborhood}…` : `اكتشف ${selectedDestination.neighborhood}`} <span aria-hidden="true">←</span>
        </button>
      </div>
      <p className="journey-welcome-hint">حيّ الحكايات · محطّات تنتظرك ✦</p>
    </main>
  );
}
