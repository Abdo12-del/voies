import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import {
  CREATORS_CLUB_SESSIONS,
  CREATORS_CLUB_STORY,
  type ClubPerformer,
  type ClubSetting,
  type CreatorsClubScene,
} from "../data/creatorsClubStory";
import { Icon } from "./icons";
import "./LibraryLesson.css";
import "../creators-club-lesson.css";

interface Props {
  id: number;
  mode: "learn" | "review";
  onBack: () => void;
  onPickSpeaker: () => void;
  onComplete: () => void;
}

const PRELOAD_ASSETS = [
  "library-quiet-whisper",
  "library-sami-arrives",
  "club-exterior",
  "club-interior-wide",
  "club-stage-girls-seated",
  "club-seats-listening",
  "club-seats-applause",
];

// كل ملف في cast لوحة شفافة مستقلة على Canvas موحّد وخط قدم واحد.
// لذلك لا نغيّر ارتفاع مريم أو ليلى أو سامي من مشهد إلى آخر؛ ما نغيّره
// هو الوضعية والموضع فقط. الخلفية لا تحتوي أي شخص مرسوم.
const CAST = {
  maryam: {
    greet: "maryam-greet",
    confident: "maryam-confident",
    asking: "maryam-asking",
    practice: "maryam-practice",
    seated: "maryam-seated",
    walking: "maryam-walking",
  },
  laila: {
    example: "laila-example",
    explain: "laila-explain",
    greet: "laila-greet",
    reassure: "laila-reassure",
    seated: "laila-seated",
    walking: "laila-walking",
  },
  sara: {
    standing: "sara-standing",
    speaking: "sara-speaking",
    seated: "sara-seated",
    walking: "sara-walking",
  },
  friend: {
    standing: "friend-standing",
    seated: "friend-seated",
    walking: "friend-walking",
  },
  sami: {
    monotone: "sami-monotone",
    expressive: "sami-introducing",
    walking: "sami-walking",
  },
} as const;

const CAST_PRELOADS = [...new Set(Object.values(CAST).flatMap((poses) => Object.values(poses)))];

type Figure = {
  name: string;
  x: number;
  bottom: number;
  height: number;
  flip?: boolean;
  clipBottom?: number;
  performer?: boolean;
};

const figure = (
  name: string,
  x: number,
  bottom: number,
  height: number,
  extra: Partial<Pick<Figure, "flip" | "clipBottom" | "performer">> = {},
): Figure => ({ name, x, bottom, height, ...extra });

// الجالسات حول طاولة المكتبة: تُقصّ أطراف الصورة السفلية فقط حتى
// تبدو الأجسام خلف الطاولة، لا موضوعة فوقها.
const LIBRARY_GIRLS: readonly Figure[] = [
  figure(CAST.maryam.seated, 16, 20, 76, { clipBottom: 30 }),
  figure(CAST.sara.seated, 31, 18, 76, { clipBottom: 30, flip: true }),
  figure(CAST.laila.seated, 47, 20, 76, { clipBottom: 30 }),
  figure(CAST.friend.seated, 62, 22, 76, { clipBottom: 30, flip: true }),
];

const LIBRARY_GIRLS_WITH_SAMI: readonly Figure[] = [
  figure(CAST.maryam.seated, 14, 20, 76, { clipBottom: 30 }),
  figure(CAST.sara.seated, 26, 18, 76, { clipBottom: 30, flip: true }),
  figure(CAST.laila.seated, 39, 20, 76, { clipBottom: 30 }),
  figure(CAST.friend.seated, 52, 22, 76, { clipBottom: 30, flip: true }),
];

const WALKING_GROUP: readonly Figure[] = [
  figure(CAST.maryam.walking, 17, 20, 54),
  figure(CAST.sara.walking, 30, 18, 54),
  figure(CAST.laila.walking, 43, 21, 54),
  figure(CAST.friend.walking, 56, 19, 54),
  figure(CAST.sami.walking, 70, 22, 54),
];

const CLUB_GROUP: readonly Figure[] = [
  figure(CAST.maryam.greet, 12, 22, 62),
  figure(CAST.sara.speaking, 23, 22, 62, { flip: true }),
  figure(CAST.laila.explain, 35, 22, 62),
  figure(CAST.friend.standing, 47, 22, 62),
  figure(CAST.sami.expressive, 58, 22, 62),
];

const SEATED_GIRLS = {
  maryam: (x: number) => figure(CAST.maryam.seated, x, 8, 70),
  sara: (x: number) => figure(CAST.sara.seated, x, 8, 70, { flip: true }),
  laila: (x: number) => figure(CAST.laila.seated, x, 8, 70),
  friend: (x: number) => figure(CAST.friend.seated, x, 8, 70, { flip: true }),
};

function stageAudience(except?: "maryam" | "laila" | "sara" | "friend") {
  const girls: Record<string, (x: number) => Figure> = SEATED_GIRLS;
  const names = ["maryam", "sara", "laila", "friend"].filter(
    (name) => name !== except,
  );
  const positions = names.length === 4 ? [10, 23, 38, 50] : [12, 28, 47];
  const audience = names.map((name, index) => girls[name](positions[index]));
  // سامي واقف في الصف الخلفي؛ لذلك يبقى أطول من الجالسات بصورة طبيعية.
  audience.push(figure(CAST.sami.expressive, 60, 11, 54));
  return audience;
}

function performerFigure(performer: ClubPerformer, x = 44): Figure {
  const source = performer.startsWith("sami-")
    ? CAST.sami[performer === "sami-monotone" ? "monotone" : "expressive"]
    : performer.startsWith("maryam-")
      ? CAST.maryam[performer.replace("maryam-", "") as keyof typeof CAST.maryam]
      : CAST.laila.example;
  return figure(source, x, 27, 62, { performer: true });
}

function sceneFigures(scene: CreatorsClubScene): readonly Figure[] {
  switch (scene.setting) {
    case "library-whisper":
      return LIBRARY_GIRLS;
    case "library-sami":
      return [
        ...LIBRARY_GIRLS_WITH_SAMI,
        figure(CAST.sami.expressive, 62, 17, 64),
      ];
    case "club-exterior":
      return WALKING_GROUP;
    case "club-interior":
      return CLUB_GROUP;
    case "sami-stage":
      return [
        ...stageAudience(),
        performerFigure(scene.performer ?? "sami-expressive"),
      ];
    case "maryam-stage":
      return [
        ...stageAudience("maryam"),
        performerFigure(scene.performer ?? "maryam-greet"),
      ];
    case "laila-stage":
      return [
        ...stageAudience("laila"),
        performerFigure(scene.performer ?? "laila-example"),
      ];
    case "group-stage": {
      const performers = scene.performers ?? ["maryam-confident", "laila-example"];
      const positions = [38, 53];
      return [
        figure(CAST.sara.seated, 16, 8, 70, { flip: true }),
        figure(CAST.friend.seated, 50, 8, 70),
        figure(CAST.sami.expressive, 60, 11, 54),
        ...performers.map((performer, index) =>
          performerFigure(performer, positions[index] ?? 44),
        ),
      ];
    }
    case "club-listening":
    case "club-applause":
      return [
        ...stageAudience("maryam"),
        performerFigure("maryam-confident"),
      ];
  }
}

function castSrc(name: string) {
  return `/lesson-six/cast/${name}.webp`;
}

const BACKGROUND: Record<ClubSetting, string> = {
  "library-whisper": "library-quiet-whisper",
  "library-sami": "library-sami-arrives",
  "club-exterior": "club-exterior",
  "club-interior": "club-interior-wide",
  "sami-stage": "club-stage-girls-seated",
  "maryam-stage": "club-interior-wide",
  "laila-stage": "club-interior-wide",
  "group-stage": "club-interior-wide",
  "club-listening": "club-seats-listening",
  "club-applause": "club-seats-applause",
};

function ClubGuide({ kind }: { kind: "integration" | "finale-plan" }) {
  const integration = kind === "integration";
  const items = integration
    ? [
        { title: "إلقاءٌ واضح", text: "أقول الكلمات براحة ومن غير صراخ." },
        { title: "تنغيمٌ معبّر", text: "أرفع نغمتي أو أهدّئها بحسب المعنى." },
        { title: "لغة جسد صادقة", text: "أقف براحة، وأنظر بلطف، وأشير بهدوء." },
      ]
    : [
        { title: "البداية", text: "تحيةٌ واضحة وموضوعٌ أعرفه." },
        { title: "الوسط", text: "فكرتان قصيرتان وصوتٌ وحركةٌ متّفقان." },
        { title: "الخاتمة", text: "سؤالٌ للجمهور ثم شكرٌ لطيف." },
      ];
  return (
    <div className="club-guide" aria-hidden="true">
      <div className="club-guide-heading">
        <span>{integration ? "ثلاث مهارات معًا" : "خريطة أدائي الختامي"}</span>
        <strong>{integration ? "كيف يصل كلامي؟" : "من البداية إلى الخاتمة"}</strong>
      </div>
      <div className="club-guide-list">
        {items.map((item, index) => (
          <div className="club-guide-item" key={item.title}>
            <span className="club-guide-number">{index + 1}</span>
            <div>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SceneVisual({ scene }: { scene: CreatorsClubScene }) {
  const background = BACKGROUND[scene.setting];
  const figures = sceneFigures(scene);
  return (
    <>
      <div
        className={`club-shot is-${scene.setting}`}
        style={{ backgroundImage: `url(/lesson-six/${background}.webp)` }}
        aria-hidden="true"
      >
        {figures.map((item, index) => (
          <img
            key={`${item.name}-${index}`}
            className={`club-figure${item.performer ? " club-performer" : ""} is-${item.name}${item.flip ? " is-flipped" : ""}`}
            src={castSrc(item.name)}
            alt=""
            draggable={false}
            style={
              {
                "--figure-x": `${item.x}%`,
                "--figure-bottom": `${item.bottom}%`,
                "--figure-height": `${item.height}%`,
                "--figure-clip": `${item.clipBottom ?? 0}%`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      {scene.guide && <ClubGuide kind={scene.guide} />}
    </>
  );
}

export function CreatorsClubLesson({
  mode,
  onBack,
  onPickSpeaker,
  onComplete,
}: Props) {
  const [index, setIndex] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLElement>(null);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const scene = CREATORS_CLUB_STORY[index];

  const goTo = useCallback(
    (next: number) => {
      setIndex((current) => {
        const clamped = Math.max(
          0,
          Math.min(CREATORS_CLUB_STORY.length - 1, next),
        );
        return clamped === current ? current : clamped;
      });
    },
    [],
  );

  useEffect(() => {
    if (card.current) card.current.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, [index]);

  useEffect(() => {
    for (const name of PRELOAD_ASSETS) {
      const image = new Image();
      image.src = `/lesson-six/${name}.webp`;
    }
    for (const name of CAST_PRELOADS) {
      const image = new Image();
      image.src = castSrc(name);
    }
  }, []);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (
        document.querySelector("[role=dialog], dialog[open]") ||
        (event.target as HTMLElement | null)?.closest(
          "input, textarea, select [contenteditable], [contenteditable]",
        )
      )
        return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(index + 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(index - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        goTo(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goTo(CREATORS_CLUB_STORY.length - 1);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [index, goTo]);

  const placeLabel =
    scene.setting === "library-whisper" || scene.setting === "library-sami"
      ? "في المكتبة"
      : scene.setting === "club-exterior"
        ? "على طريق النادي"
        : scene.setting === "club-listening" || scene.setting === "club-applause"
          ? "من مقاعد الجمهور"
          : scene.setting.includes("stage")
            ? "على منصة النادي"
            : "في نادي المبدعين";

  return (
    <main
      className="club-lesson creators-club-lesson"
      dir="rtl"
      aria-label="المحطة السادسة: نادي المبدعين"
      data-lesson="6"
    >
      <div className="library-top">
        <button type="button" onClick={onBack}>
          <Icon name="back" size={18} /> العودة إلى رحلتي
        </button>
        {mode === "review" && <span>وضع المراجعة</span>}
        <button type="button" onClick={onPickSpeaker}>
          <Icon name="wheel" size={18} /> مَن يتحدث؟
        </button>
      </div>

      <section
        className={`club-stage is-${scene.setting}`}
        aria-label={`المشهد ${index + 1} من ${CREATORS_CLUB_STORY.length}: ${scene.title}`}
        onTouchStart={(event) => {
          const point = event.changedTouches[0];
          gesture.current = { x: point.clientX, y: point.clientY };
        }}
        onTouchEnd={(event) => {
          const point = event.changedTouches[0];
          const start = gesture.current;
          gesture.current = null;
          if (
            start &&
            !(event.target as HTMLElement).closest("button") &&
            Math.abs(point.clientX - start.x) >= 48 &&
            Math.abs(point.clientX - start.x) >
              Math.abs(point.clientY - start.y) * 1.2
          ) {
            goTo(index + (point.clientX < start.x ? 1 : -1));
          }
        }}
        onTouchCancel={() => {
          gesture.current = null;
        }}
      >
        <SceneVisual key={scene.id} scene={scene} />

        <article
          ref={card}
          className="club-card"
          tabIndex={0}
          aria-label="نص المشهد وإرشادات المعلم"
        >
          <p className="club-eyebrow">
            ✦ {scene.session
              ? CREATORS_CLUB_SESSIONS[scene.session].label
              : "المحطة السادسة · نادي المبدعين"}
            {` · ${placeLabel}`}
            {scene.phase && ` · ${scene.phase}`}
          </p>
          <h1 ref={heading} tabIndex={-1}>
            {scene.title}
          </h1>
          <span className="club-speaker">{scene.speaker}</span>
          <p className="club-dialogue">{scene.text}</p>
          {scene.example && <p className="club-example">{scene.example}</p>}
          {scene.prompt && <p className="club-prompt">{scene.prompt}</p>}
          {scene.finale &&
            (mode === "review" ? (
              <>
                <p className="club-review">هذه مراجعة ولا تغيّر تقدّم الرحلة.</p>
                <button className="club-finish" type="button" onClick={onBack}>
                  العودة إلى رحلتي
                </button>
              </>
            ) : (
              <button className="club-finish" type="button" onClick={onComplete}>
                إنهاء الحصة ✓
              </button>
            ))}
        </article>
      </section>

      <nav className="club-nav" aria-label="التنقّل بين مشاهد الحصة">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => goTo(index - 1)}
        >
          <Icon name="chevron-right" size={18} /> السابق
        </button>
        <span>
          <bdi>
            المشهد {index + 1} من {CREATORS_CLUB_STORY.length}
          </bdi>
        </span>
        <button
          type="button"
          disabled={index === CREATORS_CLUB_STORY.length - 1}
          onClick={() => goTo(index + 1)}
        >
          التالي <Icon name="chevron-left" size={18} />
        </button>
      </nav>
    </main>
  );
}