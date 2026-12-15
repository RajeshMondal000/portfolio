import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import HudFrame from "../../components/HudFrame";
import Section from "../../components/layout/Section";
import ProjectRail from "../../components/projects/ProjectRail";
import { SECTION_IDS } from "../../constants/sections";
import { useProjects } from "../../hooks/useProjects";

const chip = "rounded-full border border-cyan-300/40 bg-cyan-400/10 px-3 py-0.5 text-xs font-medium text-cyan-50";

export default function FeaturedProjects() {
  const { featuredProjects } = useProjects();

  if (featuredProjects.length === 0) return null;

  return (
    <Section id={SECTION_IDS.featuredProjects} label="Featured projects">
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-3 sm:gap-5">
          <span className="hidden items-center sm:flex" aria-hidden="true">
            <span className="h-px w-20 bg-gradient-to-r from-transparent to-cyan-300/80 lg:w-32" />
            <span className="h-2 w-2 rotate-45 border border-cyan-200 bg-cyan-300/40 shadow-[0_0_10px_#22d3ee]" />
            <span className="ml-1 h-1 w-1 rounded-full bg-cyan-200/70" />
          </span>
          <h2 className="bg-gradient-to-r from-white via-cyan-100 to-violet-300 bg-clip-text text-3xl font-extrabold tracking-[0.12em] text-transparent uppercase drop-shadow-[0_0_18px_rgba(103,232,249,.45)] sm:text-4xl">
            Featured Projects
          </h2>
          <span className="hidden items-center sm:flex" aria-hidden="true">
            <span className="mr-1 h-1 w-1 rounded-full bg-cyan-200/70" />
            <span className="h-2 w-2 rotate-45 border border-cyan-200 bg-cyan-300/40 shadow-[0_0_10px_#22d3ee]" />
            <span className="h-px w-20 bg-gradient-to-l from-transparent to-cyan-300/80 lg:w-32" />
          </span>
        </div>
        <div className="mt-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-cyan-100 uppercase">
          <span className="text-cyan-300">◢</span> Active mission sites <span className="text-cyan-300">◣</span>
        </div>
        <div className="mt-3 h-px w-48 bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent shadow-[0_0_12px_#22d3ee]" />
      </div>

      <ProjectRail
        items={[
          ...featuredProjects.map((p, i) => (
            <div key={p.slug} className="proj">
              {/* The image (with a small heading) is all you see while scrolling */}
              <div className="proj-img">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs">
                  <span className="text-cyan-200">[ SYSTEM {String(i + 1).padStart(2, "0")} ]</span>
                  <span className="font-bold tracking-wide text-white uppercase">{p.title.split(":")[0]}</span>
                </div>
                <HudFrame flat className="p-1.5">
                  <Link to={`/projects/${p.slug}`} aria-label={`View details for ${p.title}`} className="block overflow-hidden rounded-md">
                    <img src={p.image} alt={`${p.title} preview`} loading="lazy" className="block h-auto w-full" />
                  </Link>
                </HudFrame>
              </div>

              {/* Appears only once the rail has settled on this project */}
              <span className="proj-line" aria-hidden="true" />
              <div className="proj-desc z-10 rounded-2xl border border-cyan-200/30 bg-[#081322]/95 p-5 shadow-[0_24px_60px_-12px_rgba(0,0,0,.9),0_0_32px_-8px_rgba(34,211,238,.5)]">
                <span className="inline-flex items-center gap-2 rounded-md border border-cyan-300/50 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] tracking-wider text-cyan-100">
                  <Sparkles size={12} /> {p.category.toUpperCase()}
                </span>
                <h3 className="mt-3 text-xl leading-tight font-extrabold text-white">{p.title}</h3>
                <p className="mt-2 line-clamp-5 text-sm leading-6 text-slate-100">{p.description}</p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {p.technologies.slice(0, 4).map((t) => <span key={t} className={chip}>{t}</span>)}
                  {p.technologies.length > 4 && (
                    <span className="text-xs text-slate-200">+{p.technologies.length - 4} more</span>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-5">
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit live website for ${p.title}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-sky-400 to-cyan-300 px-4 py-2 text-sm font-semibold text-slate-900 shadow-[0_0_22px_-4px_rgba(34,211,238,.9)] transition hover:brightness-110"
                    >
                      Live Website <ArrowUpRight size={15} />
                    </a>
                  )}
                  <Link to={`/projects/${p.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-100 hover:text-white">
                    View details <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          )),
          <HudFrame flat key="more" className="rail-archive flex h-full flex-col p-5">
            <p className="font-mono text-xs tracking-wider text-cyan-200">MISSION ARCHIVE // EXPLORE ALL</p>
            <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
              <h3 className="text-2xl leading-tight font-extrabold text-white uppercase">Explore more projects</h3>
              <Link
                to="/projects"
                aria-label="Open archive"
                className="mt-5 grid h-14 w-14 place-items-center rounded-full border border-cyan-300/60 bg-cyan-400/10 text-cyan-100 shadow-[0_0_24px_-4px_rgba(34,211,238,.8)] transition hover:bg-cyan-400/25"
              >
                <ArrowUpRight size={28} />
              </Link>
              <p className="mt-5 text-sm text-slate-100">
                Access the full repository of machine learning, AI, and full-stack projects.
              </p>
              <Link to="/projects" className="mt-5 rounded-md border border-cyan-300/50 bg-cyan-400/15 px-5 py-2 text-sm font-semibold text-cyan-50 hover:bg-cyan-400/25">
                Open Archive ↗
              </Link>
            </div>
          </HudFrame>,
        ]}
      />
    </Section>
  );
}
