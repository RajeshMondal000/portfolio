import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Brain, Code2, FlaskConical } from "lucide-react";
import HudFrame, { type Tone } from "../../components/HudFrame";
import { SECTION_IDS } from "../../constants/sections";
import Journey from "../about/Journey";
import "./about-preview.css";

const focusAreas: {
  number: string; title: string; tag: string; description: string;
  tone: Tone; icon: typeof Brain; text: string; bar: string; width: string;
}[] = [
    {
      number: "01", title: "Artificial Intelligence", tag: "NEURAL SCANNER", tone: "orange", icon: Brain,
      text: "text-orange-300", bar: "bg-orange-400", width: "w-4/5",
      description: "Building intelligent systems with machine learning, deep learning, computer vision and generative AI to solve practical problems.",
    },
    {
      number: "02", title: "Full Stack Development", tag: "DEPLOYMENT ARRAY", tone: "cyan", icon: Code2,
      text: "text-cyan-300", bar: "bg-cyan-300", width: "w-3/4",
      description: "Creating complete applications, from responsive interfaces to APIs, databases and cloud deployment.",
    },
    {
      number: "03", title: "Research", tag: "COGNITIVE CORE", tone: "blue", icon: FlaskConical,
      text: "text-sky-300", bar: "bg-sky-400", width: "w-[70%]",
      description: "Exploring how connected systems change over time, with a focus on spatio-temporal graph learning and careful experimentation.",
    },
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
  /** Desktop: the introduction is still on screen. */
  intro?: boolean;
}

export default function AboutPreview({ step = 0, moved = false, shown = false, stacked = false, intro = false }: AboutPreviewProps) {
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

  const live = shown && !intro;
  const timelineOn = stacked || (live && step === 1);
  const cardsAway = !stacked && step === 1;

  // Which CSS animation each side is running (see about-preview.css).
  let cardPhase = "loop";
  let timelinePhase = "static";
  if (!stacked) {
    if (!live) cardPhase = timelinePhase = "waiting";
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
      {(stacked || intro) && (
        <div className="about-hello">
          <h2 className="about-hello__name">Hi, I’m <span>Rajesh.</span></h2>
          <p>I’m a Computer Science undergraduate at RCC Institute of Information Technology, Kolkata, and a research and development intern at IIT Patna’s PLANR Lab.</p>
          <p>I like turning AI ideas into things people can use. My work spans machine learning, full stack development and research on how graphs change over time, and I explore 3D design beyond code.</p>
        </div>
      )}
      <div className={`about-preview__inner mx-auto w-full px-4 sm:px-6 ${stacked ? "" : intro ? "about-main--below" : "about-main--rise"}`}>
        <div className="about-preview__layout grid h-full w-full grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Introduction (stays put while the right side changes) */}
          <div className="about-preview__intro flex min-w-0 flex-col items-start justify-center">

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
    </section>
  );
}
