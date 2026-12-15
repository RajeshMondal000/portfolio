import {
  ArrowUpRight,
  Check,
  Crosshair,
  ExternalLink,
  Radio,
  Sparkles,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import type { Project } from "../../types";

type ScanPhase = "scanning" | "projecting" | "ready";
type DroneCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const SCAN_DURATION = 1100;
const PROJECTION_REVEAL_DURATION = 550;

function ProjectionDrone({ corner }: { corner: DroneCorner }) {
  return (
    <div className={`project-support-drone project-support-drone--${corner}`} aria-hidden="true">
      <svg viewBox="0 0 112 66" role="presentation">
        <path d="M7 31 31 17 77 17 105 31 77 45 31 45Z" fill="#263a50" stroke="#a8d8e7" strokeWidth="1.5" />
        <path d="m22 27 17-17 13 9-7 13Z" fill="#6d8799" stroke="#b7e8f2" strokeWidth="1.2" />
        <path d="m22 35 17 17 13-9-7-13Z" fill="#526b80" stroke="#a8d8e7" strokeWidth="1.2" />
        <path d="m69 19 17-12 12 7-8 14Z" fill="#415c70" stroke="#a8d8e7" strokeWidth="1.1" />
        <path d="m69 43 17 12 12-7-8-14Z" fill="#415c70" stroke="#a8d8e7" strokeWidth="1.1" />
        <path d="M31 31h48l12 0-12 6H31Z" fill="#13283b" stroke="#7cecff" strokeWidth="1" />
        <path d="M44 25h23l8 6-8 6H44l-7-6Z" fill="#102d43" stroke="#54dff6" strokeWidth="1.2" />
        <path d="M48 29h17v4H48Z" fill="#7df7ff" />
        <path d="m8 27-7-5m7 17-7 5M100 26l9-5m-9 19 9 5" stroke="#9defff" strokeWidth="2" strokeLinecap="round" />
        <path d="M5 31h-4m106 0h4" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" />
        <circle cx="14" cy="31" r="3" fill="#4be3f5" />
        <circle cx="98" cy="31" r="3" fill="#4be3f5" />
        <path d="M44 17 56 5l12 12M44 45 56 57l12-12" fill="none" stroke="#88a9bf" strokeWidth="1.2" />
      </svg>
      <span className="project-support-drone-glow" />
    </div>
  );
}

function SupportFleet({ active }: { active: boolean }) {
  return (
    <div className={`project-support-fleet ${active ? "is-powered" : ""}`} aria-hidden="true">
      <ProjectionDrone corner="top-left" />
      <ProjectionDrone corner="top-right" />
      <ProjectionDrone corner="bottom-left" />
      <ProjectionDrone corner="bottom-right" />
    </div>
  );
}

function ProjectProjection({ project, phase, index }: { project: Project; phase: ScanPhase; index: number }) {
  const highlights = project.highlights?.slice(0, 4) ?? [];
  const technologies = project.technologies?.slice(0, 5) ?? [];
  const remainingTechnologyCount = Math.max(0, project.technologies.length - technologies.length);
  const panelActive = phase !== "scanning";

  return (
    <div className={`project-projection-zone project-projection-zone--${phase}`}>
      <SupportFleet active={panelActive} />

      <article
        className={`project-projection-panel ${panelActive ? "is-materializing" : ""} ${phase === "ready" ? "is-stable" : ""}`}
        aria-live="polite"
        aria-busy={phase !== "ready"}
      >
        <div className="project-panel-topline">
          <span className="project-panel-kicker">
            <Sparkles size={12} /> MISSION // PROJECT PROFILE
          </span>
          <span className={`project-panel-status project-panel-status--${phase}`}>
            <i /> {phase === "scanning" ? "SCANNING" : phase === "projecting" ? "PROJECTING" : project.status.toUpperCase()}
          </span>
        </div>

        <div className="project-panel-body">
          <div className="project-panel-title-row">
            <div>
              <p className="project-panel-category">{project.category}</p>
              <h3>{project.title}</h3>
            </div>
            <span className="project-panel-index">{String(index + 1).padStart(2, "0")}</span>
          </div>

          <p className="project-panel-description">{project.description}</p>

          {highlights.length > 0 && (
            <div className="project-panel-capabilities">
              <div className="project-panel-section-label">
                <Crosshair size={13} /> KEY CAPABILITIES
              </div>
              <ul>
                {highlights.map((highlight) => (
                  <li key={highlight}>
                    <Check size={13} /> <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="project-panel-tech">
            <div className="project-panel-section-label">
              <Radio size={13} /> TECH STACK
            </div>
            <div className="project-tech-list">
              {technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
              {remainingTechnologyCount > 0 && (
                <span className="project-tech-more">+{remainingTechnologyCount} more</span>
              )}
            </div>
          </div>
        </div>

        <div className="project-panel-actions">
          {project.demo ? (
            <a className="project-panel-live" href={project.demo} target="_blank" rel="noopener noreferrer">
              Live Website <ExternalLink size={14} />
            </a>
          ) : project.github ? (
            <a className="project-panel-live" href={project.github} target="_blank" rel="noopener noreferrer">
              GitHub Repository <ExternalLink size={14} />
            </a>
          ) : null}
          <Link className="project-panel-details" to={`/projects/${project.slug}`}>
            View details <ArrowUpRight size={16} />
          </Link>
        </div>

        <span className="project-panel-corner project-panel-corner--tl" />
        <span className="project-panel-corner project-panel-corner--tr" />
        <span className="project-panel-corner project-panel-corner--bl" />
        <span className="project-panel-corner project-panel-corner--br" />
      </article>
    </div>
  );
}

export default function ProjectScannerStage({ projects }: { projects: Project[] }) {
  const initialIndex = Math.min(2, Math.max(0, projects.length - 1));
  const railRef = useRef<HTMLDivElement>(null);
  const selectedIndexRef = useRef(initialIndex);
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const [phase, setPhase] = useState<ScanPhase>("ready");
  const [scanRun, setScanRun] = useState(0);

  const startScan = useCallback(
    (index: number) => {
      const safeIndex = Math.max(0, Math.min(projects.length - 1, index));
      selectedIndexRef.current = safeIndex;
      setSelectedIndex(safeIndex);
      setPhase("scanning");
      setScanRun((run) => run + 1);
    },
    [projects.length],
  );

  const centerCard = useCallback((index: number, behavior: ScrollBehavior = "smooth") => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>(`[data-project-index="${index}"]`);
    if (!card) return;
    const railRect = rail.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const target = rail.scrollTop + cardRect.top - railRect.top - (rail.clientHeight - cardRect.height) / 2;
    rail.scrollTo({ top: Math.max(0, target), behavior });
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => centerCard(initialIndex, "instant"));
    return () => window.cancelAnimationFrame(frame);
  }, [centerCard, initialIndex]);

  useEffect(() => {
    if (scanRun === 0) return;
    let revealTimer = 0;
    const scanTimer = window.setTimeout(() => {
      setPhase("projecting");
      revealTimer = window.setTimeout(() => setPhase("ready"), PROJECTION_REVEAL_DURATION);
    }, SCAN_DURATION);

    return () => {
      window.clearTimeout(scanTimer);
      window.clearTimeout(revealTimer);
    };
  }, [scanRun]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let settleTimer = 0;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      event.stopPropagation();
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      rail.scrollTop += delta;
    };

    const onTouchEnd = (event: TouchEvent) => event.stopPropagation();

    const onScroll = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-project-index]"));
        if (cards.length === 0) return;
        const railCenter = rail.getBoundingClientRect().top + rail.clientHeight / 2;
        let nearestIndex = selectedIndexRef.current;
        let nearestDistance = Number.POSITIVE_INFINITY;
        for (const card of cards) {
          const rect = card.getBoundingClientRect();
          const distance = Math.abs(rect.top + rect.height / 2 - railCenter);
          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestIndex = Number(card.dataset.projectIndex);
          }
        }
        if (nearestIndex !== selectedIndexRef.current) startScan(nearestIndex);
      }, 120);
    };

    rail.addEventListener("wheel", onWheel, { passive: false });
    rail.addEventListener("touchend", onTouchEnd, { passive: true });
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(settleTimer);
      rail.removeEventListener("wheel", onWheel);
      rail.removeEventListener("touchend", onTouchEnd);
      rail.removeEventListener("scroll", onScroll);
    };
  }, [startScan]);

  const selectProject = (index: number) => {
    centerCard(index);
    if (index !== selectedIndexRef.current) {
      startScan(index);
    }
  };

  const selectedProject = projects[selectedIndex];
  if (!selectedProject) return null;

  return (
    <div className={`project-scanner-stage project-scanner-stage--${phase}`} data-phase={phase}>
      <div className="project-scanner-grid">
        {/* Full-height left scrolling column starting flush at the top */}
        <aside className="project-selector-column" aria-label="Featured project modules">
          <div className="project-selector-body">
            <div className="project-ruler" aria-hidden="true">
              <div className="project-ruler-line" />
              {projects.map((project, index) => (
                <button
                  type="button"
                  key={project.slug}
                  tabIndex={-1}
                  className={`project-ruler-tick ${selectedIndex === index ? "is-active" : ""}`}
                  onClick={() => selectProject(index)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <i />
                </button>
              ))}
            </div>

            <div className="project-selector-rail" ref={railRef} tabIndex={0} aria-label="Scrollable project list">
              {projects.map((project, index) => {
                const selected = selectedIndex === index;
                return (
                  <button
                    type="button"
                    key={project.slug}
                    data-project-index={index}
                    className={`project-module-card ${selected ? "is-selected" : ""} ${selected && phase === "scanning" ? "is-scanning" : ""}`}
                    onClick={() => selectProject(index)}
                    aria-pressed={selected}
                  >
                    <div className="project-module-topbar">
                      <span className="project-module-index">{String(index + 1).padStart(2, "0")}</span>
                      <div className="project-module-heading">
                        <strong className="project-module-title">{project.title}</strong>
                        <span className="project-module-category">{project.category}</span>
                      </div>
                      <span className="project-module-status">
                        {selected ? (phase === "scanning" ? "SCANNING" : "ACTIVE") : project.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="project-module-image-box">
                      <img src={project.image} alt={project.title} loading="lazy" />
                      {selected && phase === "scanning" && <span className="project-module-scanline" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Center energy bridge */}
        <div className="project-energy-bridge" aria-hidden="true">
          <span className="project-energy-line" />
          <span className="project-energy-node" />
        </div>

        {/* Right workspace: Featured Projects heading on top + Project Profile panel below */}
        <section className="project-right-workspace" aria-label="Selected project details">
          <header className="featured-mission-heading">
            <div className="featured-mission-title-frame">
              <span className="featured-mission-corner featured-mission-corner--tl" />
              <span className="featured-mission-corner featured-mission-corner--tr" />
              <span className="featured-mission-corner featured-mission-corner--bl" />
              <span className="featured-mission-corner featured-mission-corner--br" />
              <h2>Featured Projects</h2>
            </div>
            <p>
              <span /> Orbital Project Archive <span className="featured-heading-coordinate">SYS // 04</span>
            </p>
          </header>

          <div className="project-projection-column">
            <ProjectProjection project={selectedProject} phase={phase} index={selectedIndex} />
          </div>
        </section>
      </div>
    </div>
  );
}