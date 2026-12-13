import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import {
  CREATORS_CLUB_SESSIONS,
  CREATORS_CLUB_STORY,
  type ClubGirl,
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

// كل ملف في cast لوحة شفافة مستقلة على Canvas موحّد وخط قدم واحد.
// لذلك لا نغيّر ارتفاع مريم أو ليلى أو سامي من مشهد إلى آخر؛ ما نغيّره
// هو الوضعية والموضع فقط. الخلفية لا تحتوي أي شخص مرسوم.
const CAST = {
  maryam: {
    greet: "maryam-greet",
    confident: "maryam-confident",
    asking: "maryam-asking",
    practice: "maryam-practice",
    wave: "maryam-wave",
    introduce: "maryam-introduce",
    present: "maryam-present",
    intonate: "maryam-intonate",
    describe: "maryam-describe",
    point: "maryam-point",
    listen: "maryam-listen",
    respond: "maryam-respond",
    thank: "maryam-thank",
    proud: "maryam-proud",
    seated: "maryam-seated",
    walking: "maryam-walking",
  },
  laila: {
    example: "laila-example",
    explain: "laila-explain",
    greet: "laila-greet",
    reassure: "laila-reassure",
    wave: "laila-wave",
    introduce: "laila-introduce",
    present: "laila-present",
    intonate: "laila-intonate",
    describe: "laila-describe",
    point: "laila-point",
    listen: "laila-listen",
    respond: "laila-respond",
    thank: "laila-thank",
    proud: "laila-proud",
    seated: "laila-seated",
    walking: "laila-walking",
  },
  sara: {
    standing: "sara-standing",
    speaking: "sara-speaking",
    wave: "sara-wave",
    introduce: "sara-introduce",
    present: "sara-present",
    intonate: "sara-intonate",
    describe: "sara-describe",
    point: "sara-point",
    listen: "sara-listen",
    respond: "sara-respond",
    thank: "sara-thank",
    proud: "sara-proud",
    seated: "sara-seated",
    walking: "sara-walking",
  },
  friend: {
    standing: "friend-standing",
    wave: "friend-wave",
    introduce: "friend-introduce",
    present: "friend-present",
    intonate: "friend-intonate",
    describe: "friend-describe",
    point: "friend-point",
    listen: "friend-listen",
    respond: "friend-respond",
    thank: "friend-thank",
    proud: "friend-proud",
    seated: "friend-seated",
    walking: "friend-walking",
  },
  sami: {
    monotone: "sami-monotone",
    expressive: "sami-introducing",
    walking: "sami-walking",
    listening: "sami-listening",
    inviting: "sami-inviting",
  },
} as const;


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

const WALKING_GROUP: readonly Figure[] = [
  figure(CAST.maryam.walking, 13, 20, 54),
  figure(CAST.sara.walking, 24, 18, 54),
  figure(CAST.laila.walking, 35, 21, 54),
  figure(CAST.friend.walking, 48, 19, 54),
  figure(CAST.sami.walking, 60, 22, 54),
];

const CLUB_GROUP: readonly Figure[] = [
  figure(CAST.maryam.greet, 11, 22, 62),
  figure(CAST.sara.speaking, 22, 22, 62, { flip: true }),
  figure(CAST.laila.explain, 33, 22, 62),
  figure(CAST.friend.standing, 45, 22, 62),
  figure(CAST.sami.expressive, 59, 22, 62),
];

const SEATED_GIRLS = {
  maryam: (x: number) => figure(CAST.maryam.seated, x, 8, 70),
  sara: (x: number) => figure(CAST.sara.seated, x, 8, 70, { flip: true }),
  laila: (x: number) => figure(CAST.laila.seated, x, 8, 70),
  friend: (x: number) => figure(CAST.friend.seated, x, 8, 70, { flip: true }),
};

function stageAudience(
  except?: "maryam" | "laila" | "sara" | "friend",
  includeSami = true,
) {
  const girls: Record<string, (x: number) => Figure> = SEATED_GIRLS;
  const names = ["maryam", "sara", "laila", "friend"].filter(
    (name) => name !== except,
  );
  const positions = names.length === 4 ? [8, 20, 32, 44] : [8, 20, 32];
  const audience = names.map((name, index) => girls[name](positions[index]));
  if (includeSami) {
    // سامي واقف في الصف الأوسط؛ والمؤدية تكون إلى يمينه بعيدًا عن البطاقة.
    audience.push(
      figure(CAST.sami.expressive, names.length === 4 ? 56 : 43, 11, 54),
    );
  }
  return audience;
}

function performerSource(performer: ClubPerformer): string {
  const [owner, action] = performer.split("-");
  if (owner === "sami") {
    return action === "monotone" ? CAST.sami.monotone : CAST.sami.expressive;
  }
  const girl = owner as ClubGirl;
  const poses = CAST[girl] as Record<string, string>;
  return poses[action] ?? poses.present ?? poses.standing;
}

function performerFigure(
  performer: ClubPerformer,
  x = 58,
  height = 62,
  bottom = 27,
): Figure {
  return figure(performerSource(performer), x, bottom, height, {
    performer: true,
  });
}

const ALL_GIRLS_FALLBACK: readonly ClubPerformer[] = [
  "maryam-present",
  "sara-present",
  "laila-present",
  "friend-present",
];

function allGirlsStage(performers?: readonly ClubPerformer[]): readonly Figure[] {
  const selected = ALL_GIRLS_FALLBACK.map(
    (fallback, index) => performers?.[index] ?? fallback,
  );
  const positions = [18, 30, 42, 56];
  return [
    // سامي يتابع العرض من الطرف البعيد عن بطاقة النص، من غير أن يزاحم الفتيات.
    figure(CAST.sami.expressive, 5, 13, 52),
    ...selected.map((performer, index) =>
      performerFigure(performer, positions[index], 48, 26),
    ),
  ];
}

function sceneFigures(scene: CreatorsClubScene): readonly Figure[] {
  switch (scene.setting) {
    case "library-whisper":
      return [];
    case "library-sami": {
      const pose = scene.id === "sami-arrives"
        ? CAST.sami.walking
        : scene.id === "we-explain"
          ? CAST.sami.listening
          : scene.id === "sami-idea"
            ? CAST.sami.inviting
            : CAST.sami.expressive;
      return [figure(pose, 64, 16, 64)];
    }
    case "club-exterior":
      return WALKING_GROUP;
    case "club-interior":
      return CLUB_GROUP;
    case "sami-stage":
      return [
        ...stageAudience(undefined, false),
        performerFigure(scene.performer ?? "sami-expressive"),
      ];
    case "maryam-stage":
      return [
        ...stageAudience("maryam"),
        performerFigure(scene.performer ?? "maryam-greet"),
      ];
    case "sara-stage":
      return [
        ...stageAudience("sara"),
        performerFigure(scene.performer ?? "sara-introduce"),
      ];
    case "laila-stage":
      return [
        ...stageAudience("laila"),
        performerFigure(scene.performer ?? "laila-example"),
      ];
    case "friend-stage":
      return [
        ...stageAudience("friend"),
        performerFigure(scene.performer ?? "friend-introduce"),
      ];
    case "group-stage": {
      const performers = scene.performers ?? ["maryam-confident", "laila-example"];
      const positions = [45, 58];
      return [
        figure(CAST.sara.seated, 8, 8, 70, { flip: true }),
        figure(CAST.friend.seated, 20, 8, 70),
        figure(CAST.sami.expressive, 32, 11, 54),
        ...performers.map((performer, index) =>
          performerFigure(performer, positions[index] ?? 44),
        ),
      ];
    }
    case "all-girls-stage":
      return allGirlsStage(scene.performers);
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
    "library-whisper": "library-background",
    "library-sami": "library-background",
  "club-exterior": "map-route-arrive",
  "club-interior": "club-interior-wide",
  "sami-stage": "club-stage-girls-seated",
  "maryam-stage": "club-interior-wide",
  "sara-stage": "club-interior-wide",
  "laila-stage": "club-interior-wide",
  "friend-stage": "club-interior-wide",
  "group-stage": "club-interior-wide",
  "all-girls-stage": "club-interior-wide",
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
  // Each library beat gets its own seated-group pose while reusing the exact
  // library-station room plate and the same joined table/chair foreground method.
  const librarySeatingByScene: Record<string, string> = {
    "theatre-closed": "library-girls-theatre-closed",
    "library-quiet": "library-girls-quiet",
    "whisper-practice": "library-girls-whisper-layer",
    "need-place": "library-girls-planning-layer",
    "sami-arrives": "library-girls-explain-sami",
    "we-explain": "library-girls-explain-sami",
    "sami-idea": "library-girls-sami-idea",
  };
  const librarySeating = librarySeatingByScene[scene.id] ?? "library-girls-seated-layer";
  const normalizeLibraryPose = [
    "library-girls-whisper-layer",
    "library-girls-planning-layer",
    "library-girls-explain-sami",
    "library-girls-sami-idea",
  ].includes(librarySeating);
  const backgroundUrl = scene.setting === "library-whisper" || scene.setting === "library-sami"
    ? "/lesson-three/library-background.webp"
    : `/lesson-six/${background}.webp`;
  return (
    <>
      <div className={`club-shot is-${scene.setting}`} aria-hidden="true">
        <div key={scene.id} className="club-shot-bg" style={{ backgroundImage: `url(${backgroundUrl})` }} />
        {(scene.setting === "library-whisper" || scene.setting === "library-sami") && (
          <img className={`club-library-seating${normalizeLibraryPose ? " is-normalized" : ""}`} src={`/lesson-six/${librarySeating}.webp`} alt="" draggable={false} />
        )}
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

const CLUB_JOURNEY_BACKGROUNDS = ["library-quiet-whisper", "map-route-library", "map-route-street", "map-route-arrive"] as const;
const CLUB_JOURNEY_CAPTIONS = [
  "نستعد لمغادرة المكتبة معًا.",
  "خرجنا من المكتبة إلى الحديقة.",
  "نسير في الممر نحو نادي المبدعين.",
  "وصلنا إلى نادي المبدعين!",
];

function ClubJourney({ onFinish, onSkip }: { onFinish: () => void; onSkip: () => void }) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [phase, setPhase] = useState(0);
  const skip = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    skip.current?.focus({ preventScroll: true });
    let active = true;
    const timeout = window.setTimeout(() => { if (active) setStatus("error"); }, 12000);
    const paths = [
      ...CLUB_JOURNEY_BACKGROUNDS.map((name) => `/lesson-six/${name}.webp`),
      ...[...new Set([...LIBRARY_GIRLS, ...WALKING_GROUP].map((person) => castSrc(person.name)))],
    ];
    const load = (src: string) => new Promise<void>((resolve, reject) => {
      const image = new Image();
      image.onload = () => { void (image.decode?.().catch(() => {}) ?? Promise.resolve()).then(resolve); };
      image.onerror = () => reject(new Error("Club journey frame failed to load"));
      image.src = src;
    });
    void Promise.all(paths.map(load)).then(() => {
      if (active) { clearTimeout(timeout); setStatus("ready"); }
    }).catch(() => {
      if (active) { clearTimeout(timeout); setStatus("error"); }
    });
    return () => { active = false; clearTimeout(timeout); };
  }, []);

  useEffect(() => {
    if (status !== "ready") return;
    const timings = [1500, 3100, 4700];
    const timers = timings.map((time, index) => window.setTimeout(() => setPhase(index + 1), time));
    timers.push(window.setTimeout(onFinish, 6300));
    return () => timers.forEach(window.clearTimeout);
  }, [status, onFinish]);

  const renderFrame = (frame: number, outgoing = false) => {
    const figures = frame === 0 ? LIBRARY_GIRLS : WALKING_GROUP;
    return <div key={frame} className={`club-journey-frame${outgoing ? " is-outgoing" : " is-current"}${frame > 0 ? " is-traveling" : ""}`} aria-hidden="true">
      <div className="club-journey-art" style={{ backgroundImage: `url(/lesson-six/${CLUB_JOURNEY_BACKGROUNDS[frame]}.webp)` }} />
      <div className="club-journey-cast">
        {figures.map((person, index) => <img key={`${person.name}-${index}`} src={castSrc(person.name)} alt="" draggable={false} style={{ "--figure-x": `${person.x}%`, "--figure-bottom": `${person.bottom}%`, "--figure-height": `${person.height}%` } as CSSProperties} />)}
      </div>
    </div>;
  };

  return <main className="club-journey" dir="rtl" aria-label="الطريق من المكتبة إلى نادي المبدعين">
    <h1 className="sr-only">الطريق من المكتبة إلى نادي المبدعين</h1>
    {status === "ready" && [phase - 1, phase].filter((frame) => frame >= 0).map((frame) => renderFrame(frame, frame < phase))}
    <p className="club-journey-status" role="status">{status === "loading" ? "نجهّز الطريق إلى نادي المبدعين..." : status === "error" ? "تعذّر تحميل الانتقال؛ يمكنك الدخول إلى النادي مباشرةً." : CLUB_JOURNEY_CAPTIONS[phase]}</p>
    <button ref={skip} className="club-journey-skip" type="button" onClick={onSkip}>تخطّي الانتقال <span aria-hidden="true">←</span></button>
  </main>;
}

export function CreatorsClubLesson({
  mode,
  onBack,
  onPickSpeaker,
  onComplete,
}: Props) {
  const [index, setIndex] = useState(0);
  const [journey, setJourney] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLElement>(null);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const scene = CREATORS_CLUB_STORY[index];
  const finishJourney = useCallback(() => {
    setJourney(false);
    setIndex(CREATORS_CLUB_STORY.findIndex((item) => item.id === "to-club"));
  }, []);

  const goTo = useCallback(
    (next: number) => {
      if (journey) return;
      if (index === 7 && next === 8 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setJourney(true);
        return;
      }
      setIndex((current) => {
        const clamped = Math.max(
          0,
          Math.min(CREATORS_CLUB_STORY.length - 1, next),
        );
        return clamped === current ? current : clamped;
      });
    },
    [index, journey],
  );

  useEffect(() => {
    if (card.current) card.current.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, [index]);

  // Only warm the next scene while idle. Eagerly preloading every pose and
  // character used to pull several megabytes before the learner viewed them.
  useEffect(() => {
    const nextScene = CREATORS_CLUB_STORY[index + 1];
    if (!nextScene) return;
    const timer = window.setTimeout(() => {
      const urls = new Set<string>();
      const sceneBackground = BACKGROUND[nextScene.setting];
      urls.add(
        nextScene.setting === "library-whisper" || nextScene.setting === "library-sami"
          ? "/lesson-three/library-background.webp"
          : `/lesson-six/${sceneBackground}.webp`,
      );
      const libraryPoseByScene: Record<string, string> = {
        "theatre-closed": "library-girls-theatre-closed",
        "library-quiet": "library-girls-quiet",
        "whisper-practice": "library-girls-whisper-layer",
        "need-place": "library-girls-planning-layer",
        "sami-arrives": "library-girls-explain-sami",
        "we-explain": "library-girls-explain-sami",
        "sami-idea": "library-girls-sami-idea",
      };
      if (nextScene.setting === "library-whisper" || nextScene.setting === "library-sami") {
        urls.add(`/lesson-six/${libraryPoseByScene[nextScene.id] ?? "library-girls-seated-layer"}.webp`);
      }
      sceneFigures(nextScene).forEach((figure) => urls.add(castSrc(figure.name)));
      urls.forEach((src) => {
        const image = new Image();
        image.decoding = "async";
        image.src = src;
      });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [index]);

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

  if (journey) return <ClubJourney onFinish={finishJourney} onSkip={finishJourney} />;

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