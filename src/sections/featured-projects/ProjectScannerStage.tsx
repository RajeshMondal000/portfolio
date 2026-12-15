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
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

import type { Project } from "../../types";
import "./project-selector-layout.css";

type ScanPhase = "scanning" | "projecting" | "ready";

interface OrbitalSlotItem {
  project: Project;
  realIndex: number;
  slotKey: string;
}

const SCAN_DURATION = 950;
const PROJECTION_REVEAL_DURATION = 550;
const BUFFER_COUNT = 2; // Keeps top & bottom neighbors populated during infinite wrap

function ProjectProjection({ project, phase, index }: { project: Project; phase: ScanPhase; index: number }) {
  const highlights = project.highlights?.slice(0, 4) ?? [];
  const technologies = project.technologies?.slice(0, 6) ?? [];
  const remainingTechnologyCount = Math.max(0, project.technologies.length - technologies.length);
  const panelActive = phase !== "scanning";

  return (
    <div className={`project-projection-zone project-projection-zone--${phase}`}>
      <article
        className={`project-projection-panel ${panelActive ? "is-materializing" : ""} ${phase === "ready" ? "is-stable" : ""}`}
        aria-live="polite"
        aria-busy={phase !== "ready"}
      >
        <div className="project-panel-topline">
          <span className="project-panel-kicker"><Sparkles size={12} /> MISSION // PROJECT PROFILE</span>
          <span className={`project-panel-status project-panel-status--${phase}`}>
            <i /> {phase === "scanning" ? "SYNCING" : phase === "projecting" ? "PROJECTING" : project.status.toUpperCase()}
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
  const count = projects.length;
  const initialRealIndex = Math.min(1, Math.max(0, count - 1));
  const initialVirtualIndex = count > 1 ? initialRealIndex + BUFFER_COUNT : 0;

  const railRef = useRef<HTMLDivElement>(null);
  const rulerMarkerRef = useRef<HTMLSpanElement>(null);
  const isJumpingRef = useRef(false);
  const selectedRealIndexRef = useRef(initialRealIndex);

  const [selectedIndex, setSelectedIndex] = useState(initialRealIndex);
  const [phase, setPhase] = useState<ScanPhase>("scanning");
  const [scanRun, setScanRun] = useState(0);

  // Build looped virtual list: [tail clones..., real items..., head clones...]
  const orbitalItems = useMemo<OrbitalSlotItem[]>(() => {
    if (count <= 1) {
      return projects.map((project, idx) => ({
        project,
        realIndex: idx,
        slotKey: `single-${project.slug}`,
      }));
    }

    const items: OrbitalSlotItem[] = [];
    for (let i = count - BUFFER_COUNT; i < count; i += 1) {
      const wrapped = ((i % count) + count) % count;
      items.push({
        project: projects[wrapped],
        realIndex: wrapped,
        slotKey: `pre-${i}-${projects[wrapped].slug}`,
      });
    }
    for (let i = 0; i < count; i += 1) {
      items.push({
        project: projects[i],
        realIndex: i,
        slotKey: `main-${i}-${projects[i].slug}`,
      });
    }
    for (let i = 0; i < BUFFER_COUNT; i += 1) {
      const wrapped = i % count;
      items.push({
        project: projects[wrapped],
        realIndex: wrapped,
        slotKey: `post-${i}-${projects[wrapped].slug}`,
      });
    }
    return items;
  }, [count, projects]);

  const startScan = useCallback((realIndex: number) => {
    const safeIndex = ((realIndex % count) + count) % count;
    selectedRealIndexRef.current = safeIndex;
    setSelectedIndex(safeIndex);
    setPhase("scanning");
    setScanRun((run) => run + 1);
  }, [count]);

  // Apply orbital 3D curve, scale, opacity, and sync ruler marker based on distance from rail center
  const updateOrbitalTransforms = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;

    const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-virtual-index]"));
    if (cards.length === 0) return;

    const railRect = rail.getBoundingClientRect();
    const railCenter = railRect.top + railRect.height / 2;
    const slotStep = Math.max(1, railRect.height / 3);

    let closestCard: HTMLElement | null = null;
    let closestDistance = Number.POSITIVE_INFINITY;

    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.top + rect.height / 2;
      const signedOffset = (cardCenter - railCenter) / slotStep; // -1 = top slot, 0 = center slot, +1 = bottom slot
      const absOffset = Math.abs(signedOffset);

      if (absOffset < closestDistance) {
        closestDistance = absOffset;
        closestCard = card;
      }

      // Only 3 items (center, 1 above, 1 below) remain visible; items beyond fade smoothly out
      const clamped = Math.min(1.65, absOffset);
      const scale = Math.max(0.76, 1 - clamped * 0.14);
      const rotateX = Math.max(-24, Math.min(24, -signedOffset * 15));
      const rotateY = 10 - Math.min(6, clamped * 4); // Subtle inward tilt
      const translateX = (1 - Math.min(1, clamped)) * 8;
      const opacity = absOffset <= 1.18 ? Math.max(0.42, 1 - clamped * 0.48) : Math.max(0, 1 - (absOffset - 1.18) * 2.5);

      card.style.transform = `perspective(820px) translateX(${translateX.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) rotateX(${rotateX.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      card.style.opacity = opacity.toFixed(3);
      card.style.pointerEvents = opacity > 0.12 ? "auto" : "none";
      card.classList.toggle("is-center-focus", absOffset < 0.38);
    }

    const marker = rulerMarkerRef.current;
    if (marker && closestCard && count > 0) {
      const realIdx = Number(closestCard.dataset.realIndex ?? 0);
      marker.style.top = `${((realIdx + 0.5) / count) * 100}%`;
    }
  }, [count]);

  const scrollToVirtualIndex = useCallback((virtualIndex: number, behavior: ScrollBehavior = "smooth") => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>(`[data-virtual-index="${virtualIndex}"]`);
    if (!card) return;

    const railRect = rail.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const targetTop = rail.scrollTop + cardRect.top - railRect.top - (rail.clientHeight - cardRect.height) / 2;

    if (behavior === "instant") {
      isJumpingRef.current = true;
      rail.scrollTop = targetTop;
      updateOrbitalTransforms();
      window.requestAnimationFrame(() => {
        isJumpingRef.current = false;
      });
    } else {
      rail.scrollTo({ top: targetTop, behavior });
    }
  }, [updateOrbitalTransforms]);

  // Initial centering
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      scrollToVirtualIndex(initialVirtualIndex, "instant");
    });
    return () => window.cancelAnimationFrame(frame);
  }, [initialVirtualIndex, scrollToVirtualIndex]);

  // Re-calculate orbital geometry on resize
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(() => updateOrbitalTransforms());
    observer.observe(rail);
    return () => observer.disconnect();
  }, [updateOrbitalTransforms]);

  // Projection reveal lifecycle
  useEffect(() => {
    let timer1 = 0;
    let timer2 = 0;
    timer1 = window.setTimeout(() => {
      setPhase("projecting");
      timer2 = window.setTimeout(() => setPhase("ready"), PROJECTION_REVEAL_DURATION);
    }, SCAN_DURATION);

    return () => {
      window.clearTimeout(timer1);
      window.clearTimeout(timer2);
    };
  }, [scanRun]);

  // Infinite loop scroll listener & wheel handler
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let settleTimer = 0;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      event.stopPropagation();
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      rail.scrollTop += delta * 0.85;
    };

    const onTouchEnd = (event: TouchEvent) => event.stopPropagation();

    const handleLoopBoundaryAndSelection = () => {
      const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-virtual-index]"));
      if (cards.length === 0) return;

      const railCenter = rail.getBoundingClientRect().top + rail.clientHeight / 2;
      let nearestCard = cards[0];
      let nearestDistance = Number.POSITIVE_INFINITY;

      for (const card of cards) {
        const rect = card.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - railCenter);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestCard = card;
        }
      }

      const virtualIdx = Number(nearestCard.dataset.virtualIndex);
      const realIdx = Number(nearestCard.dataset.realIndex);

      if (realIdx !== selectedRealIndexRef.current) {
        startScan(realIdx);
      }

      // Seamlessly wrap cloned edge items back into the primary range
      if (count > 1) {
        if (virtualIdx < BUFFER_COUNT) {
          scrollToVirtualIndex(virtualIdx + count, "instant");
        } else if (virtualIdx >= BUFFER_COUNT + count) {
          scrollToVirtualIndex(virtualIdx - count, "instant");
        }
      }
    };

    const onScroll = () => {
      updateOrbitalTransforms();
      if (isJumpingRef.current) return;

      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(handleLoopBoundaryAndSelection, 95);
    };

    rail.addEventListener("wheel", onWheel, { passive: false });
    rail.addEventListener("touchend", onTouchEnd, { passive: true });
    rail.addEventListener("scroll", onScroll, { passive: true });
    updateOrbitalTransforms();

    return () => {
      window.clearTimeout(settleTimer);
      rail.removeEventListener("wheel", onWheel);
      rail.removeEventListener("touchend", onTouchEnd);
      rail.removeEventListener("scroll", onScroll);
    };
  }, [count, scrollToVirtualIndex, startScan, updateOrbitalTransforms]);

  const stepOrbital = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail || count <= 1) return;

    const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-virtual-index]"));
    const railCenter = rail.getBoundingClientRect().top + rail.clientHeight / 2;

    let currentVirtual = initialVirtualIndex;
    let bestDist = Number.POSITIVE_INFINITY;
    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      const dist = Math.abs(rect.top + rect.height / 2 - railCenter);
      if (dist < bestDist) {
        bestDist = dist;
        currentVirtual = Number(card.dataset.virtualIndex);
      }
    }

    const targetVirtual = currentVirtual + direction;
    const targetCard = rail.querySelector<HTMLElement>(`[data-virtual-index="${targetVirtual}"]`);
    if (targetCard) {
      const nextReal = Number(targetCard.dataset.realIndex);
      scrollToVirtualIndex(targetVirtual, "smooth");
      startScan(nextReal);
    }
  };

  const selectVirtualCard = (virtualIndex: number, realIndex: number) => {
    scrollToVirtualIndex(virtualIndex, "smooth");
    if (realIndex !== selectedRealIndexRef.current) {
      startScan(realIndex);
    }
  };

  const selectedProject = projects[selectedIndex];
  if (!selectedProject) return null;

  return (
    <div className={`project-scanner-stage project-scanner-stage--${phase}`} data-phase={phase}>
      <div className="project-scanner-grid">
        <aside className="project-selector-column" aria-label="Select a featured project">
          <div className="project-selector-header">
            <div>
              <span className="project-selector-eyebrow"><ScanLine size={13} /> ORBITAL ARCHIVE</span>
              <h3>Project modules</h3>
            </div>
            <span className="project-selector-count">{String(count).padStart(2, "0")} MODULES</span>
          </div>

          <div className="project-selector-list-frame">
            <div className="project-selector-ruler" aria-hidden="true">
              <span className="project-selector-ruler-track" />
              {projects.map((project, index) => (
                <button
                  type="button"
                  key={project.slug}
                  className={`project-selector-ruler-tick ${selectedIndex === index ? "is-active" : ""}`}
                  style={{ top: `${((index + 0.5) / count) * 100}%` }}
                  onClick={() => selectVirtualCard(count > 1 ? index + BUFFER_COUNT : index, index)}
                  tabIndex={-1}
                >
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  <i />
                </button>
              ))}
              <span
                ref={rulerMarkerRef}
                className="project-selector-ruler-marker"
                style={{ top: `${((initialRealIndex + 0.5) / count) * 100}%` }}
              />
            </div>

            <div className="project-selector-rail-wrap">
              <button
                type="button"
                className="project-rail-control project-rail-control--up"
                aria-label="Previous project"
                onClick={() => stepOrbital(-1)}
              >
                <ArrowUp size={14} />
              </button>

              <div className="project-selector-rail" ref={railRef} tabIndex={0} aria-label="Orbital looping project list">
                {orbitalItems.map((item, virtualIndex) => {
                  const isSelected = selectedIndex === item.realIndex;
                  return (
                    <button
                      type="button"
                      key={item.slotKey}
                      data-virtual-index={virtualIndex}
                      data-real-index={item.realIndex}
                      className={`project-orbital-card ${isSelected ? "is-selected" : ""} ${isSelected && phase === "scanning" ? "is-scanning" : ""}`}
                      onClick={() => selectVirtualCard(virtualIndex, item.realIndex)}
                      aria-pressed={isSelected}
                    >
                      <div className="project-orbital-image-box">
                        <img src={item.project.image} alt={item.project.title} loading="lazy" />
                        <span className="project-module-image-grid" />
                        <span className="project-orbital-vignette" />
                        {isSelected && phase === "scanning" && <span className="project-module-scanline" />}

                        <span className="project-orbital-badge">
                          {String(item.realIndex + 1).padStart(2, "0")} // {item.project.category}
                        </span>

                        <div className="project-orbital-center-title">
                          <strong>{item.project.title}</strong>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="project-rail-control project-rail-control--down"
                aria-label="Next project"
                onClick={() => stepOrbital(1)}
              >
                <ArrowDown size={14} />
              </button>
            </div>
          </div>

          <div className="project-selector-footer">
            <span><i /> CONTINUOUS ORBITAL LOOP</span>
            <span>{String(selectedIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
          </div>
        </aside>

        <div className="project-beam-bridge" aria-hidden="true">
          <span className="project-beam-line" />
          <span className="project-beam-node" />
        </div>

        <section className="project-projection-column" aria-label="Selected project description">
          <ProjectProjection project={selectedProject} phase={phase} index={selectedIndex} />
        </section>
      </div>
    </div>
  );
}