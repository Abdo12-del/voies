import { useCallback, useEffect, useRef, useState } from "react";
import {
  BODY_LANGUAGE_SESSIONS,
  BODY_LANGUAGE_STORY,
  type BodyLanguageGuideTopic,
  type BodyLanguageScene,
  type YasminPose,
  type YassinPose,
} from "../data/bodyLanguageStory";
import { Icon } from "./icons";
import "./LibraryLesson.css";
import "./BodyLanguageLesson.css";

interface Props {
  id: number;
  mode: "learn" | "review";
  onBack: () => void;
  onPickSpeaker: () => void;
  onComplete: () => void;
}

const PRELOAD_ASSETS = [
  "plaza-audience",
  "plaza-maryam-response",
  "plaza-sara-response",
  "plaza-laila-response",
  "plaza-friend-response",
  "plaza-maryam-practice",
  "bench-puzzled",
  "bench-surprised",
  "bench-guessing",
  "bench-aha",
  "bench-listening",
  "sami-surprised",
  "sami-introducing",
  "yasmin-welcome",
  "yasmin-wave",
  "yasmin-dont-know",
  "yasmin-gesture-person",
  "yasmin-joy",
  "yasmin-empathy",
  "yasmin-silent-shh",
  "yasmin-silent-bravo",
  "yasmin-slouch",
  "yasmin-mime-flower",
  "yasmin-counting",
  "yasmin-gaze",
  "yassin-welcome",
  "yassin-introduce-self",
  "yassin-point-thing",
  "yassin-surprise",
  "yassin-thinking",
  "yassin-point-eyes",
  "yassin-mime-zone",
  "yassin-slouch",
  "yassin-mime-wall",
  "yassin-size-gesture",
  "yassin-calm-rest",
];

function cameraGroup(setting: BodyLanguageScene["setting"]) {
  if (setting === "bench-front") return "bench";
  if (setting === "guide") return "guide";
  return "plaza";
}

function sceneBackgroundAsset(scene: BodyLanguageScene) {
  if (scene.setting === "maryam-practice") return "plaza-maryam-practice";
  if (scene.setting === "bench-front") return scene.bench ?? "bench-puzzled";
  return scene.audience ?? "plaza-audience";
}

function SceneVisual({
  scene,
  transitionClass,
}: {
  scene: BodyLanguageScene;
  transitionClass?: string;
}) {
  if (scene.setting === "guide") {
    return (
      <BodyLanguageGuide
        topic={scene.guideTopic ?? "posture"}
        yasmin={scene.yasmin ?? "yasmin-welcome"}
        yassin={scene.yassin ?? "yassin-calm-rest"}
        transitionClass={transitionClass}
      />
    );
  }
  const bg = sceneBackgroundAsset(scene);
  return (
    <div
      className={`plaza-shot is-shot-${scene.setting}${transitionClass ? ` ${transitionClass}` : ""}`}
      aria-hidden="true"
    >
      <div
        className="plaza-illustration"
        data-has-sami={scene.sami ? "true" : undefined}
        data-bench={scene.bench ?? ""}
        data-sami={scene.sami ?? ""}
        data-yasmin={scene.yasmin ?? ""}
        data-yassin={scene.yassin ?? ""}
        style={{ backgroundImage: `url(/lesson-five/${bg}.webp)` }}
      >
        {scene.setting === "plaza-mime" && scene.sami && (
          <img
            className="plaza-sami"
            src={`/lesson-five/${scene.sami}.webp`}
            alt=""
          />
        )}
        {(scene.setting === "plaza-mime" || scene.setting === "maryam-practice") &&
          scene.yasmin && (
            <img
              className="plaza-yasmin"
              src={`/lesson-five/${scene.yasmin}.webp`}
              alt=""
            />
          )}
        {(scene.setting === "plaza-mime" || scene.setting === "maryam-practice") &&
          scene.yassin && (
            <img
              className="plaza-yassin"
              src={`/lesson-five/${scene.yassin}.webp`}
              alt=""
            />
          )}
      </div>
    </div>
  );
}

const GUIDE_CONTENT: Record<
  BodyLanguageGuideTopic,
  {
    caption: string;
    items: {
      title: string;
      subtitle: string;
      icon: JSX.Element;
    }[];
  }
> = {
  posture: {
    caption: "كيف أقف بثبات وراحة؟",
    items: [
      {
        title: "١. قدماي ثابتتان على الأرض",
        subtitle: "أقف براحةٍ من غير تمايل",
        icon: (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 20h3v-6H8zM13 20h3v-6h-3zM6 20h12" />
            <path d="M12 4v7" />
          </svg>
        ),
      },
      {
        title: "٢. كتفاي مرتاحان وظهري معتدل",
        subtitle: "لأتنفّس وأتكلّم بسهولة",
        icon: (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="6" r="2.5" />
            <path d="M5 13c2-2 4.5-2.5 7-2.5s5 .5 7 2.5" />
            <path d="M9 14v5M15 14v5" />
          </svg>
        ),
      },
      {
        title: "٣. أنظر إلى مَن يسمعني بلطف",
        subtitle: "أنقل نظري بهدوءٍ من شخصٍ إلى آخر",
        icon: (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z" />
            <circle cx="12" cy="12" r="2.8" />
          </svg>
        ),
      },
    ],
  },
  emotions: {
    caption: "حركات المشاعر في الوجه واليدين",
    items: [
      {
        title: "١. الفرح والحماس",
        subtitle: "ابتسامةٌ مشرقة وذراعان مفتوحتان بحيويّة",
        icon: (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M8.5 14.2c1 1.6 2.2 2.3 3.5 2.3s2.5-.7 3.5-2.3" />
            <path d="M9 9.5h.01M15 9.5h.01" />
          </svg>
        ),
      },
      {
        title: "٢. الدهشة والتفكير",
        subtitle: "عينان متّسعتان للتعجّب، أو يدٌ على الذقن للتفكير",
        icon: (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="15" r="1.8" />
            <path d="M8.5 9.5h.01M15.5 9.5h.01" />
          </svg>
        ),
      },
      {
        title: "٣. التعاطف والحنان",
        subtitle: "ملامح لطيفة هادئة وكفّان قريبتان من القلب",
        icon: (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
          </svg>
        ),
      },
    ],
  },
  everyday: {
    caption: "الترحيب والتعريف و«لا أعرف»",
    items: [
      {
        title: "١. حركة الترحيب",
        subtitle: "ألوّح بيدي أو أفتح كفّيّ بابتسامةٍ دافئة",
        icon: (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 14l-3-3a1.5 1.5 0 0 1 2-2l3 3V6a1.5 1.5 0 0 1 3 0v5h1V7a1.5 1.5 0 0 1 3 0v5h1V9a1.5 1.5 0 0 1 3 0v6a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-6z" />
          </svg>
        ),
      },
      {
        title: "٢. حركة تعريف النفس",
        subtitle: "أضع كفّي برفقٍ على صدري وأقول اسمي بثقة",
        icon: (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="6.5" r="3" />
            <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
            <path d="M10 14.5h4" />
          </svg>
        ),
      },
      {
        title: "٣. حركة «لا أعرف»",
        subtitle: "أرفع كفّيّ المفتوحتين بلطفٍ وصدقٍ بلا خجل",
        icon: (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 11l3 3h3M20 11l-3 3h-3" />
            <circle cx="12" cy="7.5" r="2.5" />
            <path d="M9 20v-4h6v4" />
          </svg>
        ),
      },
    ],
  },
  gestures: {
    caption: "الإشارة وتحريك اليدين عند الحديث",
    items: [
      {
        title: "١. الإشارة لشخص",
        subtitle: "أمدّ كفّي المفتوحة نحوه بلطف، لا بإصبعٍ حادّ",
        icon: (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 13h11l4-2a1.6 1.6 0 0 1 1.5 2.8L14 17H7l-4-2" />
          </svg>
        ),
      },
      {
        title: "٢. الإشارة لشيء",
        subtitle: "أمدّ يدي بوضوحٍ نحوه وأبقى مواجِهًا لمَن يسمعني",
        icon: (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12h13M13 8l4 4-4 4" />
            <rect x="18" y="6" width="3" height="12" rx="1" />
          </svg>
        ),
      },
      {
        title: "٣. تحريك اليدين عند الحديث",
        subtitle: "أعدّ وأصف بهدوءٍ بين الصدر والخصر ثمّ أريحهما",
        icon: (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12h16M7 9l-3 3 3 3M17 9l3 3-3 3" />
          </svg>
        ),
      },
    ],
  },
};

function BodyLanguageGuide({
  topic,
  yasmin,
  yassin,
  transitionClass,
}: {
  topic: BodyLanguageGuideTopic;
  yasmin: YasminPose;
  yassin: YassinPose;
  transitionClass?: string;
}) {
  const guide = GUIDE_CONTENT[topic];
  return (
    <div
      className={`plaza-guide${transitionClass ? ` ${transitionClass}` : ""}`}
      aria-hidden="true"
    >
      <div className="plaza-guide-twins">
        <img
          className="plaza-guide-portrait"
          src={`/lesson-five/${yasmin}.webp`}
          alt=""
        />
        <img
          className="plaza-guide-portrait"
          src={`/lesson-five/${yassin}.webp`}
          alt=""
        />
      </div>
      <figure className="plaza-guide-diagram">
        <figcaption>{guide.caption}</figcaption>
        <div className="plaza-guide-list">
          {guide.items.map((item) => (
            <div key={item.title} className="plaza-guide-item">
              <span className="plaza-guide-icon">{item.icon}</span>
              <div className="plaza-guide-copy">
                <strong>{item.title}</strong>
                <span>{item.subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </figure>
    </div>
  );
}

export function BodyLanguageLesson({
  mode,
  onBack,
  onPickSpeaker,
  onComplete,
}: Props) {
  const [index, setIndex] = useState(0);
  const [cameraTransition, setCameraTransition] = useState<{
    prev: BodyLanguageScene;
    direction: "to-bench" | "to-plaza";
  } | null>(null);
  const transitionTimer = useRef<number>();
  const heading = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLElement>(null);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const scene = BODY_LANGUAGE_STORY[index];

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(
        0,
        Math.min(BODY_LANGUAGE_STORY.length - 1, next),
      );
      if (clamped === index) return;
      const currentScene = BODY_LANGUAGE_STORY[index];
      const nextScene = BODY_LANGUAGE_STORY[clamped];
      const fromGroup = cameraGroup(currentScene.setting);
      const toGroup = cameraGroup(nextScene.setting);
      const animate = !window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches;

      window.clearTimeout(transitionTimer.current);
      if (animate && fromGroup !== toGroup && (fromGroup === "bench" || toGroup === "bench")) {
        setCameraTransition({
          prev: currentScene,
          direction: toGroup === "bench" ? "to-bench" : "to-plaza",
        });
        transitionTimer.current = window.setTimeout(
          () => setCameraTransition(null),
          620,
        );
      } else {
        setCameraTransition(null);
      }
      setIndex(clamped);
    },
    [index],
  );

  useEffect(() => () => window.clearTimeout(transitionTimer.current), []);

  useEffect(() => {
    if (card.current) card.current.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, [index]);

  useEffect(() => {
    for (const name of PRELOAD_ASSETS) {
      const img = new Image();
      img.src = `/lesson-five/${name}.webp`;
    }
  }, []);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (
        document.querySelector("[role=dialog], dialog[open]") ||
        (event.target as HTMLElement | null)?.closest(
          "input, textarea, select, [contenteditable]",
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
        goTo(BODY_LANGUAGE_STORY.length - 1);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [index, goTo]);

  const angleLabel =
    scene.setting === "bench-front"
      ? "عند المقعد"
      : scene.setting === "guide"
        ? "بطاقة التذكّر"
        : "في الساحة";

  return (
    <main
      className="plaza-lesson"
      dir="rtl"
      aria-label="المحطة الخامسة: لغة الجسد والتمثيل الصامت"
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
        className={`plaza-stage is-${scene.setting}${cameraTransition ? ` is-panning-${cameraTransition.direction}` : ""}`}
        data-has-sami={scene.sami ? "true" : undefined}
        data-bench={scene.bench}
        aria-label={`المشهد ${index + 1} من ${BODY_LANGUAGE_STORY.length}: ${scene.title}`}
        onTouchStart={(event) => {
          const p = event.changedTouches[0];
          gesture.current = { x: p.clientX, y: p.clientY };
        }}
        onTouchEnd={(event) => {
          const p = event.changedTouches[0];
          const start = gesture.current;
          gesture.current = null;
          if (
            start &&
            !(event.target as HTMLElement).closest("button") &&
            Math.abs(p.clientX - start.x) >= 48 &&
            Math.abs(p.clientX - start.x) > Math.abs(p.clientY - start.y) * 1.2
          ) {
            goTo(index + (p.clientX < start.x ? 1 : -1));
          }
        }}
        onTouchCancel={() => {
          gesture.current = null;
        }}
      >
        {cameraTransition && (
          <SceneVisual
            key={`prev-${cameraTransition.prev.id}`}
            scene={cameraTransition.prev}
            transitionClass={`is-outgoing-${cameraTransition.direction}`}
          />
        )}
        <SceneVisual
          key={`curr-${scene.id}`}
          scene={scene}
          transitionClass={
            cameraTransition
              ? `is-incoming-${cameraTransition.direction}`
              : undefined
          }
        />

        <article
          ref={card}
          className="plaza-card"
          tabIndex={0}
          aria-label="نص المشهد وإرشادات المعلم"
        >
          <p className="plaza-eyebrow">
            ✦{" "}
            {scene.session
              ? BODY_LANGUAGE_SESSIONS[scene.session].label
              : "المحطة الخامسة · ساحة العروض"}
            {` · ${angleLabel}`}
            {scene.phase && ` · ${scene.phase}`}
          </p>
          <h1 ref={heading} tabIndex={-1}>
            {scene.title}
          </h1>
          <span className="plaza-speaker">{scene.speaker}</span>
          <p className="plaza-dialogue">{scene.text}</p>
          {scene.example && <p className="plaza-example">{scene.example}</p>}
          {scene.prompt && <p className="plaza-prompt">{scene.prompt}</p>}
          {scene.finale &&
            (mode === "review" ? (
              <>
                <p className="plaza-review">
                  هذه مراجعة ولا تغيّر تقدّم الرحلة.
                </p>
                <button className="plaza-finish" type="button" onClick={onBack}>
                  العودة إلى رحلتي
                </button>
              </>
            ) : (
              <button
                className="plaza-finish"
                type="button"
                onClick={onComplete}
              >
                إنهاء الحصة ✓
              </button>
            ))}
        </article>
      </section>

      <nav className="plaza-nav" aria-label="التنقّل بين مشاهد الحصة">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => goTo(index - 1)}
        >
          <Icon name="chevron-right" size={18} /> السابق
        </button>
        <span>
          <bdi>
            المشهد {index + 1} من {BODY_LANGUAGE_STORY.length}
          </bdi>
        </span>
        <button
          type="button"
          disabled={index === BODY_LANGUAGE_STORY.length - 1}
          onClick={() => goTo(index + 1)}
        >
          التالي <Icon name="chevron-left" size={18} />
        </button>
      </nav>
    </main>
  );
}
