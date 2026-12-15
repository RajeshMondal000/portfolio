import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Crosshair,
  ExternalLink,
  Radio,
  ScanLine,
  Sparkles,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import type { Project } from "../../types";
import scannerMachine from "../../assets/images/projects/project-scanner.webp";

type ScanPhase = "scanning" | "projecting" | "ready";
type DroneCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const SCAN_DURATION = 1650;
const PROJECTION_REVEAL_DURATION = 880;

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
      <svg className="project-support-beams" viewBox="0 0 1000 620" preserveAspectRatio="none">
        <defs>
          <linearGradient id="supportBeamTL" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a6fbff" stopOpacity=".02" />
            <stop offset="1" stopColor="#35dff7" stopOpacity=".38" />
          </linearGradient>
          <linearGradient id="supportBeamTR" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a6fbff" stopOpacity=".02" />
            <stop offset="1" stopColor="#35dff7" stopOpacity=".38" />
          </linearGradient>
          <linearGradient id="supportBeamBL" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#a6fbff" stopOpacity=".02" />
            <stop offset="1" stopColor="#35dff7" stopOpacity=".38" />
          </linearGradient>
          <linearGradient id="supportBeamBR" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#a6fbff" stopOpacity=".02" />
            <stop offset="1" stopColor="#35dff7" stopOpacity=".38" />
          </linearGradient>
        </defs>
        <path d="M110 22 240 112 175 112Z" fill="url(#supportBeamTL)" />
        <path d="M890 22 825 112 760 112Z" fill="url(#supportBeamTR)" />
        <path d="M110 598 175 508 240 508Z" fill="url(#supportBeamBL)" />
        <path d="M890 598 825 508 760 508Z" fill="url(#supportBeamBR)" />
        <path d="M110 22 175 112M890 22 825 112M110 598 175 508M890 598 825 508" className="project-support-beam-edge" />
      </svg>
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

      <article className={`project-projection-panel ${panelActive ? "is-materializing" : ""} ${phase === "ready" ? "is-stable" : ""}`} aria-live="polite" aria-busy={phase !== "ready"}>
        <div className="project-panel-topline">
          <span className="project-panel-kicker"><Sparkles size={12} /> MISSION // PROJECT PROFILE</span>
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
              <div className="project-panel-section-label"><Crosshair size={13} /> KEY CAPABILITIES</div>
              <ul>
                {highlights.map((highlight) => (
                  <li key={highlight}><Check size={13} /> <span>{highlight}</span></li>
                ))}
              </ul>
            </div>
          )}

          <div className="project-panel-tech">
            <div className="project-panel-section-label"><Radio size={13} /> TECH STACK</div>
            <div className="project-tech-list">
              {technologies.map((technology) => <span key={technology}>{technology}</span>)}
              {remainingTechnologyCount > 0 && <span className="project-tech-more">+{remainingTechnologyCount} more</span>}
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
  const [phase, setPhase] = useState<ScanPhase>("scanning");
  const [scanProgress, setScanProgress] = useState(0);
  const [scanRun, setScanRun] = useState(0);

  const startScan = useCallback((index: number) => {
    const safeIndex = Math.max(0, Math.min(projects.length - 1, index));
    selectedIndexRef.current = safeIndex;
    setSelectedIndex(safeIndex);
    setPhase("scanning");
    setScanProgress(0);
    setScanRun((run) => run + 1);
  }, [projects.length]);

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

  // Keep the selected mission centered in the vertical list on first render.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => centerCard(initialIndex, "instant"));
    return () => window.cancelAnimationFrame(frame);
  }, [centerCard, initialIndex]);

  // A real progress animation drives the scan sweep and the scanner status.
  useEffect(() => {
    let frame = 0;
    let startedAt = 0;
    let revealTimer = 0;

    const tick = (now: number) => {
      if (!startedAt) startedAt = now;
      const progress = Math.min(1, (now - startedAt) / SCAN_DURATION);
      setScanProgress(progress);

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
        return;
      }

      setPhase("projecting");
      revealTimer = window.setTimeout(() => setPhase("ready"), PROJECTION_REVEAL_DURATION);
    };

    frame = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(revealTimer);
    };
  }, [scanRun]);

  // A wheel gesture over the mission list scrolls that list, not the full-screen
  // scene navigator. Touch remains native, but its end event is contained too.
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
      }, 110);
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

  const moveSelection = (direction: -1 | 1) => {
    const nextIndex = (selectedIndex + direction + projects.length) % projects.length;
    centerCard(nextIndex);
    startScan(nextIndex);
  };

  const selectProject = (index: number) => {
    centerCard(index);
    startScan(index);
  };

  const selectedProject = projects[selectedIndex];
  const isProjecting = phase !== "scanning";

  if (!selectedProject) return null;

  return (
    <div className={`project-scanner-stage project-scanner-stage--${phase}`} data-phase={phase}>
      <div className="project-scanner-grid">
        <aside className="project-selector-column" aria-label="Select a featured project">
          <div className="project-selector-header">
            <div>
              <span className="project-selector-eyebrow"><ScanLine size={13} /> MISSION ARCHIVE</span>
              <h3>Project modules</h3>
            </div>
            <span className="project-selector-count">{String(projects.length).padStart(2, "0")} UNITS</span>
          </div>

          <button type="button" className="project-rail-control project-rail-control--up" aria-label="Previous project" onClick={() => moveSelection(-1)}>
            <ArrowUp size={15} />
          </button>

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
                  <span className="project-module-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="project-module-image-wrap">
                    <img src={project.image} alt="" loading="lazy" />
                    <span className="project-module-image-grid" />
                    {selected && phase === "scanning" && <span className="project-module-scanline" />}
                  </span>
                  <span className="project-module-copy">
                    <span className="project-module-category">{project.category}</span>
                    <strong>{project.title}</strong>
                    <span className="project-module-status">{selected ? (phase === "scanning" ? "ANALYZING MODULE" : "MODULE LOCKED") : project.status.toUpperCase()}</span>
                  </span>
                  <span className="project-module-target"><Crosshair size={16} /></span>
                </button>
              );
            })}
          </div>

          <button type="button" className="project-rail-control project-rail-control--down" aria-label="Next project" onClick={() => moveSelection(1)}>
            <ArrowDown size={15} />
          </button>

          <div className="project-selector-footer">
            <span><i /> LIVE PROJECT FEED</span>
            <span>{String(selectedIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
          </div>
        </aside>

        <div className="project-scanner-column" aria-label="Central scanning machine">
          <div className="project-scanner-orbit project-scanner-orbit--outer" />
          <div className="project-scanner-orbit project-scanner-orbit--inner" />
          <div className="project-scanner-scan-ray" />
          <div className="project-scanner-machine-wrap">
            <img className="project-scanner-machine" src={scannerMachine} alt="Futuristic cyan energy scanning machine" />
            <span className="project-scanner-machine-core" />
          </div>
          <div className="project-scanner-readout">
            <div className="project-scanner-readout-top">
              <span><ActivityIcon /> {phase === "scanning" ? "SCANNING MODULE" : phase === "projecting" ? "BEAM CALIBRATION" : "ANALYSIS COMPLETE"}</span>
              <strong>{Math.round(scanProgress * 100)}%</strong>
            </div>
            <div className="project-scanner-progress"><span style={{ width: `${scanProgress * 100}%` }} /></div>
            <small>{phase === "scanning" ? "READING PROJECT SIGNATURE" : phase === "projecting" ? "DEPLOYING PROJECTION FLEET" : "PROJECT PROFILE TRANSMITTED"}</small>
          </div>
          <div className="project-scanner-coordinates">SCANNER // 01-A</div>
        </div>

        <section className="project-projection-column" aria-label="Selected project description">
          <ProjectProjection project={selectedProject} phase={phase} index={selectedIndex} />
        </section>
      </div>

      <div className="project-scanner-instruction">
        <span><Sparkles size={12} /> SELECT A PROJECT MODULE TO INITIATE ANALYSIS</span>
        <span className="project-scanner-instruction-divider" />
        <span>VERTICAL SCROLL // MODULE NAVIGATION</span>
      </div>
    </div>
  );
}

function ActivityIcon() {
  return <span className="project-scanner-activity-icon" aria-hidden="true"><i /><i /><i /></span>;
}
