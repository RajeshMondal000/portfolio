import {
  ArrowUpRight,
  Check,
  Crosshair,
  ExternalLink,
  Radio,
  Sparkles,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

import type { Project } from "../../types";
import StarBoxFormation from "./StarBoxFormation.tsx";
import {
  CYLINDER_CAROUSEL_CONFIG,
  type SlotTransformConfig,
} from "./cylinderCarousel.config.ts";

type ScanPhase = "scanning" | "projecting" | "ready";
type DroneCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const SCAN_DURATION = 1500;
const PROJECTION_REVEAL_DURATION = 800;

function wrapCircularOffset(index: number, scrollPosition: number, total: number): number {
  const raw = (((index - scrollPosition) % total) + total) % total;
  return raw > total / 2 ? raw - total : raw;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Smoothly interpolates top (-1), middle (0), and bottom (+1) slot overrides */
function interpolateSlotTransform(offset: number): SlotTransformConfig {
  const { top, middle, bottom } = CYLINDER_CAROUSEL_CONFIG.slots;
  const clamped = Math.max(-1.45, Math.min(1.45, offset));
  const target = clamped < 0 ? top : bottom;
  const t = Math.min(1, Math.abs(clamped));

  return {
    x: lerp(middle.x, target.x, t),
    y: lerp(middle.y, target.y, t),
    z: lerp(middle.z, target.z, t),
    rotateX: lerp(middle.rotateX, target.rotateX, t),
    rotateY: lerp(middle.rotateY, target.rotateY, t),
    rotateZ: lerp(middle.rotateZ, target.rotateZ, t),
    scale: lerp(middle.scale, target.scale, t),
    opacity: lerp(middle.opacity, target.opacity, t),
  };
}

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

function ProjectProjection({
  project,
  phase,
  index,
  runKey,
}: {
  project: Project;
  phase: ScanPhase;
  index: number;
  runKey: number;
}) {
  const highlights = project.highlights?.slice(0, 4) ?? [];
  const technologies = project.technologies?.slice(0, 5) ?? [];
  const remainingTechnologyCount = Math.max(0, project.technologies.length - technologies.length);
  const panelActive = phase !== "scanning";

  return (
    <div className={`project-projection-zone project-projection-zone--${phase}`}>
      <SupportFleet active={panelActive} />
      <StarBoxFormation phase={phase} runKey={runKey} />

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

function CylindricalProjectCard({
  project,
  realIndex,
  offset,
  stripIndices,
  isSelected,
  isScanning,
  onSelect,
}: {
  project: Project;
  realIndex: number;
  offset: number;
  stripIndices: number[];
  isSelected: boolean;
  isScanning: boolean;
  onSelect: (offset: number) => void;
}) {
  const { card, cylinder } = CYLINDER_CAROUSEL_CONFIG;
  const absOffset = Math.abs(offset);
  const isVisible = absOffset <= cylinder.visibleCutoff;

  const slot = interpolateSlotTransform(offset);
  const centerAngleDeg = -offset * cylinder.slotAngleDeg;
  const leftCurveX =
    -Math.pow(Math.min(cylinder.visibleCutoff, absOffset), cylinder.leftCurveExponent) *
    cylinder.leftCurveShiftX;

  // Fade out smoothly beyond top/bottom slots so strictly 3 cards remain visible
  const edgeFade =
    absOffset <= 1.05
      ? 1
      : Math.max(0, 1 - (absOffset - 1.05) / Math.max(0.05, cylinder.visibleCutoff - 1.05));
  const opacity = isVisible ? slot.opacity * edgeFade : 0;

  const isCenterFocus = absOffset < 0.35;
  const finalScale = card.globalScale * slot.scale;
  const totalX = leftCurveX + slot.x;

  return (
    <button
      type="button"
      className={`cyl-card ${isCenterFocus ? "is-center-focus" : ""} ${isSelected ? "is-selected" : ""} ${isScanning ? "is-scanning" : ""}`}
      style={{
        width: `${card.width}px`,
        height: `${card.height}px`,
        visibility: isVisible ? "visible" : "hidden",
        opacity,
        zIndex: Math.round(100 - absOffset * 30),
        pointerEvents: isVisible && opacity > 0.15 ? "auto" : "none",
        transform: `translate3d(calc(-50% + ${totalX.toFixed(1)}px), calc(-50% + ${slot.y.toFixed(1)}px), ${slot.z.toFixed(1)}px) rotateX(${slot.rotateX.toFixed(2)}deg) rotateY(${slot.rotateY.toFixed(2)}deg) rotateZ(${slot.rotateZ.toFixed(2)}deg) scale(${finalScale.toFixed(3)})`,
      }}
      onClick={() => onSelect(offset)}
      aria-pressed={isSelected}
      aria-label={`${project.title} (${project.category})`}
    >
      <div className="cyl-card-mesh" aria-hidden="true">
        {stripIndices.map((stripIdx) => {
          const t = (stripIdx + 0.5) / cylinder.strips - 0.5;
          const stripAngleDeg = centerAngleDeg - t * cylinder.cardArcDeg;
          const yShiftPct = -stripIdx * 100;

          return (
            <div
              key={stripIdx}
              className="cyl-card-strip"
              style={{
                height: `calc(${100 / cylinder.strips}% + 0.65px)`,
                borderTopLeftRadius: stripIdx === 0 ? `${card.borderRadius}px` : undefined,
                borderTopRightRadius: stripIdx === 0 ? `${card.borderRadius}px` : undefined,
                borderBottomLeftRadius: stripIdx === cylinder.strips - 1 ? `${card.borderRadius}px` : undefined,
                borderBottomRightRadius: stripIdx === cylinder.strips - 1 ? `${card.borderRadius}px` : undefined,
                transform: `translateY(-50%) rotateX(${stripAngleDeg.toFixed(2)}deg) translateZ(${cylinder.radius}px)`,
              }}
            >
              <div
                className="cyl-card-face"
                style={{
                  height: `${cylinder.strips * 100}%`,
                  transform: `translateY(${(yShiftPct / cylinder.strips).toFixed(4)}%)`,
                }}
              >
                <div
                  className="cyl-card-topbar"
                  style={{
                    flex: `0 0 ${card.headerHeight}px`,
                    height: `${card.headerHeight}px`,
                  }}
                >
                  <span className="cyl-card-index">{String(realIndex + 1).padStart(2, "0")}</span>
                  <div className="cyl-card-heading">
                    <strong className="cyl-card-title">{project.title}</strong>
                    <span className="cyl-card-category">{project.category}</span>
                  </div>
                  <span className="cyl-card-status">
                    {isSelected ? (isScanning ? "SCANNING" : "ACTIVE") : project.status.toUpperCase()}
                  </span>
                </div>

                <div className="cyl-card-image-box">
                  <img src={project.image} alt="" loading="lazy" draggable={false} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </button>
  );
}

export default function ProjectScannerStage({ projects }: { projects: Project[] }) {
  const { drum, cylinder, camera, physics, guides } = CYLINDER_CAROUSEL_CONFIG;

  const stripIndices = useMemo(
    () => Array.from({ length: cylinder.strips }, (_, i) => i),
    [cylinder.strips],
  );

  const drumItems = useMemo(() => {
    if (projects.length === 0) return [];
    if (projects.length >= 3) {
      return projects.map((project, realIndex) => ({
        project,
        realIndex,
        slotKey: `${project.slug}-${realIndex}`,
      }));
    }
    const repeated = [];
    while (repeated.length < 3) {
      for (let i = 0; i < projects.length; i += 1) {
        repeated.push({
          project: projects[i],
          realIndex: i,
          slotKey: `${projects[i].slug}-${repeated.length}`,
        });
      }
    }
    return repeated;
  }, [projects]);

  const slotCount = drumItems.length;
  const realCount = projects.length;
  const initialIndex = Math.min(physics.initialIndex, Math.max(0, realCount - 1));

  const viewportRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef<number>(initialIndex);
  const targetPosRef = useRef<number>(initialIndex);
  const velocityRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartYRef = useRef<number>(0);
  const dragMovedRef = useRef<boolean>(false);
  const selectedRealIndexRef = useRef<number>(initialIndex);

  const [scrollPos, setScrollPos] = useState<number>(initialIndex);
  const [selectedIndex, setSelectedIndex] = useState<number>(initialIndex);
  const [phase, setPhase] = useState<ScanPhase>("ready");
  const [scanRun, setScanRun] = useState<number>(0);

  const startScan = useCallback(
    (realIndex: number) => {
      if (realCount === 0) return;
      const safeIndex = ((realIndex % realCount) + realCount) % realCount;
      selectedRealIndexRef.current = safeIndex;
      setSelectedIndex(safeIndex);
      setPhase("scanning");
      setScanRun((run) => run + 1);
    },
    [realCount],
  );
  // Play the star-to-box animation on first load too
  useEffect(() => {
    startScan(initialIndex);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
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
    if (slotCount === 0) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isDraggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.002) {
          targetPosRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(physics.damping, dt);
        } else {
          velocityRef.current = 0;
          const nearestSlot = Math.round(targetPosRef.current);
          targetPosRef.current += (nearestSlot - targetPosRef.current) * Math.min(1, dt * physics.snapSpeed);
        }
      }

      const diff = targetPosRef.current - scrollPosRef.current;
      if (Math.abs(diff) > 0.0004 || Math.abs(velocityRef.current) > 0.002) {
        scrollPosRef.current += diff * Math.min(1, dt * physics.followSpeed);
        setScrollPos(scrollPosRef.current);

        const activeSlot = ((Math.round(scrollPosRef.current) % slotCount) + slotCount) % slotCount;
        const activeReal = drumItems[activeSlot]?.realIndex ?? 0;
        if (activeReal !== selectedRealIndexRef.current) {
          startScan(activeReal);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [drumItems, physics.damping, physics.followSpeed, physics.snapSpeed, slotCount, startScan]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || slotCount === 0) return;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      event.stopPropagation();
      const rawDelta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      const stepDelta = Math.max(-1.4, Math.min(1.4, rawDelta / physics.wheelSensitivity));
      targetPosRef.current += stepDelta;
      velocityRef.current = stepDelta * 3.2;
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  }, [physics.wheelSensitivity, slotCount]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    dragStartYRef.current = event.clientY;
    dragMovedRef.current = false;
    velocityRef.current = 0;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dy = event.clientY - dragStartYRef.current;
    if (Math.abs(dy) > 4) {
      dragMovedRef.current = true;
    }
    dragStartYRef.current = event.clientY;
    const deltaSlots = -dy / physics.dragPixelsPerSlot;
    targetPosRef.current += deltaSlots;
    velocityRef.current = deltaSlots * 14;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const rotateByOffset = (offset: number) => {
    if (dragMovedRef.current) {
      dragMovedRef.current = false;
      return;
    }
    velocityRef.current = 0;
    targetPosRef.current = Math.round(scrollPosRef.current + offset);
  };

  const jumpToRealIndex = (targetRealIndex: number) => {
    if (slotCount === 0) return;
    const currentWrapped = ((Math.round(scrollPosRef.current) % slotCount) + slotCount) % slotCount;
    const delta = wrapCircularOffset(targetRealIndex, currentWrapped, slotCount);
    velocityRef.current = 0;
    targetPosRef.current = Math.round(scrollPosRef.current) + delta;
    if (targetRealIndex !== selectedRealIndexRef.current) {
      startScan(targetRealIndex);
    }
  };

  const selectedProject = projects[selectedIndex];
  if (!selectedProject) return null;

  return (
    <div className={`project-scanner-stage project-scanner-stage--${phase}`} data-phase={phase}>
      <div className="project-scanner-grid">
        <aside className="project-selector-column" aria-label="Cylindrical project carousel">
          <div className="project-selector-body">
            <div className="project-ruler" aria-hidden="true">
              <div className="project-ruler-line" />
              {projects.map((project, index) => (
                <button
                  type="button"
                  key={project.slug}
                  tabIndex={-1}
                  className={`project-ruler-tick ${selectedIndex === index ? "is-active" : ""}`}
                  onClick={() => jumpToRealIndex(index)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <i />
                </button>
              ))}
            </div>

            <div
              ref={viewportRef}
              className="cyl-viewport"
              style={{
                perspective: `${camera.perspective}px`,
                perspectiveOrigin: `${camera.perspectiveOriginX} ${camera.perspectiveOriginY}`,
              }}
              tabIndex={0}
              role="region"
              aria-label="Vertically scrollable circular project rail"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  rotateByOffset(1);
                } else if (event.key === "ArrowUp") {
                  event.preventDefault();
                  rotateByOffset(-1);
                }
              }}
            >
              {guides.showArcGuides && (
                <svg className="cyl-arc-guide" viewBox="0 0 360 640" preserveAspectRatio="none" aria-hidden="true">
                  <path d={guides.leftArcPath} fill="none" stroke="rgba(75, 227, 245, 0.26)" strokeWidth="1.5" />
                  <path d={guides.rightArcPath} fill="none" stroke="rgba(75, 227, 245, 0.18)" strokeWidth="1.2" />
                </svg>
              )}

              <div
                className="cyl-drum"
                style={{
                  transform: `translate3d(${drum.x}px, ${drum.y}px, ${drum.z}px) rotateX(${drum.rotateX}deg) rotateY(${drum.rotateY}deg) rotateZ(${drum.rotateZ}deg)`,
                }}
              >
                {drumItems.map((item, slotIndex) => {
                  const offset = wrapCircularOffset(slotIndex, scrollPos, slotCount);
                  const isSelected = selectedIndex === item.realIndex && Math.abs(offset) < 0.5;
                  return (
                    <CylindricalProjectCard
                      key={item.slotKey}
                      project={item.project}
                      realIndex={item.realIndex}
                      offset={offset}
                      stripIndices={stripIndices}
                      isSelected={isSelected}
                      isScanning={isSelected && phase === "scanning"}
                      onSelect={rotateByOffset}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        <div className="project-energy-bridge" aria-hidden="true">
          <span className="project-energy-line" />
          <span className="project-energy-node" />
        </div>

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
            <ProjectProjection project={selectedProject} phase={phase} index={selectedIndex} runKey={scanRun} />
          </div>
        </section>
      </div>
    </div>
  );
}