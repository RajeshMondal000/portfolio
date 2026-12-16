import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Brain, Rocket, Sparkles } from "lucide-react";
import HudFrame, { type Tone } from "../../components/HudFrame";
import { SECTION_IDS } from "../../constants/sections";
import PlanetBackdrop from "./PlanetBackdrop";
import "./about-preview.css";

const ENVIRONMENT = "discovery";
// Translate the cards without changing their width; margins here used to
// squeeze the last card into a narrow column on desktop.
const CARD_OFFSETS = ["0px", "clamp(0.75rem, 2vw, 3rem)", "clamp(3rem, 17vw, 18rem)"];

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

export default function AboutPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const [play, setPlay] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  // Cards fly in after the scene has arrived (desktop: warp finished; phones:
  // scrolled into view), not while it is still hidden or mid-warp.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const phone = window.matchMedia("(max-width: 767px)");
    const onWarp = (event: Event) => {
      if (phone.matches) return;
      const { toId, isTransitioning } = (event as CustomEvent).detail;
      if (!isTransitioning) setPlay(toId === ENVIRONMENT);
    };
    window.addEventListener("cosmic-warp-progress", onWarp);

    const section = sectionRef.current;
    const observer = section
      ? new IntersectionObserver(([entry]) => {
          if (phone.matches && entry.isIntersecting) setPlay(true);
        }, { threshold: 0.3 })
      : null;
    if (section) observer?.observe(section);
    return () => {
      window.removeEventListener("cosmic-warp-progress", onWarp);
      observer?.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className="about-preview relative flex min-h-[min(100svh,58rem)] items-center overflow-x-clip py-10 sm:py-12">
      <PlanetBackdrop className="pointer-events-none absolute top-1/2 right-[-18%] z-0 w-[115vw] -translate-y-1/2 opacity-35 md:right-[4%] md:w-[min(58vw,66rem)] md:opacity-90" />
      <div className="mx-auto w-full max-w-[min(88vw,160rem)] px-4 sm:px-6">
        <div className="relative z-10 grid w-full grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
          {/* Introduction */}
          <div className="flex min-w-0 flex-col items-start justify-center">
            <span className="about-preview__eyebrow rounded-md border border-orange-400/60 bg-orange-400/10 px-3 py-1 font-mono text-xs tracking-wider text-orange-300 shadow-[0_0_16px_-4px_rgba(251,146,60,.7)]">
              EXPEDITION // BEYOND THE CODE
            </span>

            <h2 className="about-preview__title mt-6 max-w-[16ch] text-3xl leading-[1.04] font-extrabold tracking-tight text-white uppercase drop-shadow-[0_0_18px_rgba(255,255,255,.25)] sm:text-4xl lg:text-[clamp(3rem,3.2vw,6rem)]">
              Turning complex ideas into{" "}
              <span className="text-cyan-300">intelligent products.</span>
            </h2>

            <Link
              className="about-preview__cta group mt-10 inline-flex items-center gap-2 rounded-md border border-orange-400/70 bg-orange-400/10 px-5 py-2.5 font-mono text-sm font-semibold text-orange-300 uppercase shadow-[0_0_20px_-6px_rgba(251,146,60,.8)] transition hover:bg-orange-400/20"
              to={{ pathname: "/", hash: SECTION_IDS.about }}
            >
              Mission Log: More About Me
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>

          {/* Focus areas */}
          <div className="about-preview__cards flex min-w-0 flex-col items-stretch justify-center lg:items-end">
            <div className="flex w-full flex-col gap-4 sm:gap-5 lg:max-w-[min(100%,56rem)]">
              {focusAreas.map((a, i) => (
                <div
                  key={a.number}
                  className="about-preview__card-wrap"
                  style={{ "--ap-offset": CARD_OFFSETS[i] } as React.CSSProperties}
                >
                <div
                  className={`ap-card ${play ? "ap-card--in" : ""}`}
                  style={{ "--ap-i": i } as React.CSSProperties}
                >
                <HudFrame tone={a.tone} className="flex gap-4 p-4 sm:p-5">
                  <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5 sm:h-16 sm:w-16 ${a.text}`}>
                    <a.icon size={28} />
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
                    <p className="mt-2 text-sm leading-6 text-slate-300">{a.description}</p>
                    <div className="mt-3 h-1 w-full rounded bg-white/10">
                      <div className={`h-1 rounded ${a.bar} ${a.width}`} />
                    </div>
                  </div>
                </HudFrame>
                </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
