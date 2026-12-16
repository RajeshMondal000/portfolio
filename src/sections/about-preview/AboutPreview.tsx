import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Brain, Rocket, Sparkles } from "lucide-react";
import HudFrame, { type Tone } from "../../components/HudFrame";
import { SECTION_IDS } from "../../constants/sections";
import Journey from "../about/Journey";
import "./about-preview.css";

const focusAreas: {
  number: string; title: string; tag: string; description: string;
  tone: Tone; icon: typeof Brain; text: string; bar: string; width: string;
}[] = [
    {
      number: "01", title: "Applied AI", tag: "NEURAL SCANNER", tone: "orange", icon: Brain,
      text: "text-orange-300", bar: "bg-orange-400", width: "w-4/5",
      description: "Computer vision, deep learning, and machine learning applications that solve practical problems.",
    },
    {
      number: "02", title: "Generative AI", tag: "COGNITIVE CORE", tone: "cyan", icon: Sparkles,
      text: "text-cyan-300", bar: "bg-cyan-300", width: "w-3/4",
      description: "LLM-powered applications, RAG pipelines, embeddings, and intelligent document processing.",
    },
    {
      number: "03", title: "Product Engineering", tag: "DEPLOYMENT ARRAY", tone: "blue", icon: Rocket,
      text: "text-sky-300", bar: "bg-sky-400", width: "w-[70%]",
      description: "Building complete applications through APIs, databases, frontend-backend integration, and cloud deployment.",
    },
  ];

const BIO_LINES = [
  "I'm Rajesh, a Computer Science undergraduate from Kolkata turning AI ideas into things people can use.",
  "Working across computer vision, retrieval systems, full-stack development, and exploring 3D design beyond code.",
];

interface AboutPreviewProps {
  /** Desktop stage: 0 = the three focus cards, 1 = the timeline replaces them. */
  step?: 0 | 1;
  /** True once the step has changed since the scene was entered. */
  moved?: boolean;
  /** Desktop: the warp has landed on this scene. */
  shown?: boolean;
  /** Phones/tablets: no stage, cards and timeline are simply stacked. */
  stacked?: boolean;
}

export default function AboutPreview({ step = 0, moved = false, shown = false, stacked = false }: AboutPreviewProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [cardsInView, setCardsInView] = useState(false);
  const [timelineInView, setTimelineInView] = useState(false);

  // Stacked layout: only run the loops while they are actually on screen.
  useEffect(() => {
    if (!stacked) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === listRef.current) setCardsInView(entry.isIntersecting);
        else setTimelineInView(entry.isIntersecting);
      }
    });
    if (listRef.current) observer.observe(listRef.current);
    if (timelineRef.current) observer.observe(timelineRef.current);
    return () => observer.disconnect();
  }, [stacked]);

  const timelineOn = stacked || (shown && step === 1);
  const cardsAway = !stacked && step === 1;

  // Which CSS animation each side is running (see about-preview.css).
  let cardPhase = "loop";
  let timelinePhase = "static";
  if (!stacked) {
    if (!shown) cardPhase = timelinePhase = "waiting";
    else if (step === 0) {
      cardPhase = moved ? "return" : "in";
      timelinePhase = moved ? "out" : "waiting";
    } else {
      cardPhase = moved ? "up" : "gone";
      timelinePhase = "in";
    }
  }

  return (
    <section
      className={`about-preview relative flex flex-1 overflow-hidden ${stacked ? "about-preview--stacked flex-col py-10" : ""}`}
    >
      <div className="about-preview__inner mx-auto w-full px-4 sm:px-6">
        <div className="about-preview__layout grid h-full w-full grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Introduction (stays put while the right side changes) */}
          <div className="about-preview__intro flex min-w-0 flex-col items-start justify-center">
            <span className="about-preview__eyebrow rounded-md border border-orange-400/60 bg-orange-400/10 px-3 py-1 font-mono text-xs tracking-wider text-orange-300 shadow-[0_0_16px_-4px_rgba(251,146,60,.7)]">
              EXPEDITION // BEYOND THE CODE
            </span>

            <h2 className="about-preview__title mt-6 max-w-[14ch] text-3xl leading-[1.04] font-extrabold tracking-tight text-white uppercase drop-shadow-[0_0_18px_rgba(255,255,255,.25)] sm:text-4xl">
              Turning complex ideas into{" "}
              <span className="text-cyan-300">intelligent products.</span>
            </h2>

            <Link
              className="about-preview__cta group mt-10 inline-flex items-center gap-2 rounded-md border border-orange-400/70 bg-orange-400/10 px-5 py-2.5 font-mono text-sm font-semibold text-orange-300 uppercase shadow-[0_0_20px_-6px_rgba(251,146,60,.8)] transition hover:bg-orange-400/20"
              to={{ pathname: "/", hash: `#${SECTION_IDS.contact}` }}
            >
              Let's Work Together
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>

          {/* Right side: focus cards, replaced by the timeline on the next scroll step */}
          <div className="about-preview__right relative min-w-0">
            <div
              className={`about-layer about-preview__cards ${cardsAway ? "is-away" : ""} ${cardPhase === "up" || cardPhase === "gone" ? `about-turn--${cardPhase}` : ""}`}
              inert={cardsAway}
            >
              <div
                ref={listRef}
                className={`about-preview__card-list ${stacked && !cardsInView ? "is-paused" : ""}`}
              >
                {focusAreas.map((a, i) => (
                  <div key={a.number} className="about-preview__card-wrap" data-card-index={i + 1}>
                    <div
                      className={`ap-card ap-card--${cardPhase}`}
                      style={{ "--ap-i": i } as React.CSSProperties}
                    >
                      <HudFrame tone={a.tone} className="about-preview__card flex items-center gap-3">
                        <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5 sm:h-12 sm:w-12 ${a.text}`}>
                          <a.icon size={22} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-mono text-sm font-bold tracking-wide text-white uppercase">
                              {a.number} // {a.title}
                            </h4>
                            <span className={`hidden rounded border border-white/15 px-2 py-0.5 font-mono text-[10px] whitespace-nowrap sm:block ${a.text}`}>
                              [ {a.tag} ]
                            </span>
                          </div>
                          <p className="mt-1 text-sm leading-5 text-slate-300">{a.description}</p>
                          <div className="mt-2 h-1 w-full rounded bg-white/10">
                            <div className={`h-1 rounded ${a.bar} ${a.width}`} />
                          </div>
                        </div>
                      </HudFrame>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              ref={timelineRef}
              id="about-timeline"
              className={`about-layer about-layer--timeline about-slide--${timelinePhase}`}
              inert={!timelineOn}
            >
              <Journey running={stacked ? timelineInView : timelineOn} />
            </div>
          </div>
        </div>
      </div>

      {/* One or two lines about me, only while the timeline is showing */}
      <p className={`about-preview__bio about-slide--${timelinePhase}`}>
        {BIO_LINES.map((line) => (
          <span key={line} className="about-preview__bio-line">{line}</span>
        ))}
      </p>
    </section>
  );
}
