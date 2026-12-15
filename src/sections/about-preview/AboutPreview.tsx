import { Link } from "react-router-dom";
import { ArrowUpRight, Brain, Rocket, Sparkles } from "lucide-react";
import HudFrame, { type Tone } from "../../components/HudFrame";
import { Container } from "../../components/ui";
import { SECTION_IDS } from "../../constants/sections";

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
  return (
    <section className="relative py-12 sm:py-20">
      <Container>
        <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Introduction */}
          <div className="flex min-w-0 flex-col items-start justify-center">
            <span className="rounded-md border border-orange-400/60 bg-orange-400/10 px-3 py-1 font-mono text-xs tracking-wider text-orange-300 shadow-[0_0_16px_-4px_rgba(251,146,60,.7)]">
              EXPEDITION // BEYOND THE CODE
            </span>

            <h2 className="mt-6 max-w-xl text-3xl leading-tight font-extrabold tracking-tight text-white uppercase drop-shadow-[0_0_18px_rgba(255,255,255,.25)] sm:text-4xl lg:text-5xl">
              Turning complex ideas into{" "}
              <span className="text-cyan-300">intelligent products.</span>
            </h2>

            <HudFrame className="mt-8 w-full max-w-xl p-5 text-sm leading-7 text-slate-300 sm:p-6 sm:text-base">
              <p>
                I'm interested in the complete engineering process — understanding a problem, exploring possible
                solutions, building intelligent systems, and turning them into usable applications.
              </p>
              <p className="mt-4">
                My work sits at the intersection of Artificial Intelligence, Generative AI, and software engineering.
              </p>
            </HudFrame>

            <Link
              to={{ pathname: "/", hash: SECTION_IDS.about }}
              className="group mt-8 inline-flex items-center gap-2 rounded-md border border-orange-400/70 bg-orange-400/10 px-5 py-2.5 font-mono text-sm font-semibold text-orange-300 uppercase shadow-[0_0_20px_-6px_rgba(251,146,60,.8)] transition hover:bg-orange-400/20"
            >
              Mission Log: More About Me
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>

          {/* Focus areas */}
          <div className="min-w-0">
            <h3 className="font-mono text-sm leading-relaxed font-bold tracking-wider text-white uppercase md:text-base">
              Expedition Objectives //<br />Specialization Cores
            </h3>
            <div className="mt-6 space-y-5">
              {focusAreas.map((a) => (
                <HudFrame key={a.number} tone={a.tone} className="flex gap-4 p-4 sm:p-5">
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
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
