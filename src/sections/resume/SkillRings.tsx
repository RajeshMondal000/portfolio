import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  SiBlender, SiDocker, SiFastapi, SiFirebase, SiFlask, SiGit, SiHuggingface,
  SiJavascript, SiJupyter, SiLangchain, SiMongodb, SiNextdotjs, SiNodedotjs,
  SiNumpy, SiOpencv, SiPandas, SiPostgresql, SiPython, SiPytorch, SiReact, SiScikitlearn,
  SiTailwindcss, SiTensorflow, SiTypescript,
} from "react-icons/si";

const OUTER: [string, IconType][] = [
  ["React", SiReact], ["Node.js", SiNodedotjs], ["Docker", SiDocker],
  ["FastAPI", SiFastapi], ["Flask", SiFlask], ["MongoDB", SiMongodb], ["PostgreSQL", SiPostgresql],
  ["Firebase", SiFirebase], ["Git", SiGit],
  ["TypeScript", SiTypescript], ["JavaScript", SiJavascript], ["Next.js", SiNextdotjs],
  ["Tailwind CSS", SiTailwindcss], ["Blender", SiBlender],
];
const INNER: [string, IconType][] = [
  ["Python", SiPython], ["PyTorch", SiPytorch], ["TensorFlow", SiTensorflow], ["scikit-learn", SiScikitlearn],
  ["OpenCV", SiOpencv], ["LangChain", SiLangchain], ["Hugging Face", SiHuggingface], ["NumPy", SiNumpy],
  ["Pandas", SiPandas], ["Jupyter", SiJupyter],
];

/* Spinner feel: tune here. */
const BASE_SPEED = 16; // deg/s the rings cruise at
const SPIN_DOWN_S = 2.4; // seconds for a fling to settle back to cruising speed
const MAX_SPEED = 900; // deg/s cap for a hard fling
const INNER_RATIO = 1.25; // inner ring turns this much faster, the opposite way

function Ring({ items, className }: { items: [string, IconType][]; className: string }) {
  return (
    <div className={`skill-ring ${className}`}>
      {items.map(([name, Icon], i) => (
        <span key={name} className="skill-slot" style={{ "--a": `${(360 / items.length) * i}deg` } as React.CSSProperties}>
          <span className="skill-chip" role="img" aria-label={name} data-name={name}>
            <Icon />
          </span>
        </span>
      ))}
    </div>
  );
}

/**
 * Two rings of technology logos behind the giant, linked like a fidget spinner:
 * drag either way to spin (the other ring turns the opposite way), release to fling,
 * hover for a name, click a logo to stop or resume.
 */
export default function SkillRings({ visible, active = true }: { visible: boolean; active?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const [stopped, setStopped] = useState(false);
  const stoppedRef = useRef(false);
  useEffect(() => {
    stoppedRef.current = stopped;
  }, [stopped]);
  // The spin loop only runs while the Resume section is live (see ResumeSection).
  const activeRef = useRef(active);
  const wakeRef = useRef<() => void>(() => {});
  useEffect(() => {
    activeRef.current = active;
    if (active) wakeRef.current();
  }, [active]);

  useEffect(() => {
    const root = rootRef.current;
    const box = root?.parentElement;
    const tip = tipRef.current;
    if (!root || !box || !tip) return;
    const outer = root.querySelector<HTMLElement>(".skill-ring-outer")!;
    const inner = root.querySelector<HTMLElement>(".skill-ring-inner")!;
    const chips = [...root.querySelectorAll<HTMLElement>(".skill-chip")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let angle = 0;
    let speed = reduce ? 0 : BASE_SPEED;
    let last = performance.now();
    let raf = 0;
    let hover: HTMLElement | null = null;
    let dragging = false;
    let dragAngle = 0;
    let dragTime = 0;
    let downX = 0;
    let downY = 0;
    let downChip: HTMLElement | null = null;
    let travelled = 0;

    const origin = () => {
      const r = root.getBoundingClientRect();
      return { x: r.left, y: r.top };
    };
    const centre = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width };
    };
    const pick = (x: number, y: number) => {
      let best: HTMLElement | null = null;
      let bestD = Infinity;
      for (const chip of chips) {
        const c = centre(chip);
        const d = Math.hypot(c.x - x, c.y - y);
        if (d < c.w / 2 + 4 && d < bestD) {
          best = chip;
          bestD = d;
        }
      }
      return best;
    };
    const outerRadius = () => {
      const o = origin();
      const c = centre(chips[0]);
      return Math.hypot(c.x - o.x, c.y - o.y) + c.w;
    };
    const pointerAngle = (x: number, y: number) => {
      const o = origin();
      return (Math.atan2(y - o.y, x - o.x) * 180) / Math.PI;
    };
    const showTip = () => {
      if (!hover) {
        tip.style.opacity = "0";
        return;
      }
      const o = origin();
      const c = centre(hover);
      tip.textContent = stoppedRef.current ? `${hover.dataset.name} · paused` : hover.dataset.name ?? "";
      tip.style.transform = `translate(${c.x - o.x}px, ${c.y - o.y - c.w / 2 - 10}px) translate(-50%, -100%)`;
      tip.style.opacity = "1";
    };
    const setHover = (chip: HTMLElement | null) => {
      if (chip === hover) return;
      hover?.classList.remove("is-hover");
      hover = chip;
      hover?.classList.add("is-hover");
    };

    const frame = (now: number) => {
      if (!activeRef.current) {
        raf = 0;
        return;
      }
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!dragging) {
        const target = stoppedRef.current || reduce ? 0 : BASE_SPEED;
        speed += (target - speed) * (1 - Math.exp(-dt / SPIN_DOWN_S));
        angle += speed * dt;
      }
      outer.style.setProperty("--ra", `${angle}deg`);
      inner.style.setProperty("--ra", `${-angle * INNER_RATIO}deg`);
      showTip();
      raf = requestAnimationFrame(frame);
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      // Clicks on the resume preview and the Download / View pills must stay normal clicks.
      // (Capturing the pointer for ring dragging would redirect their click to the box.)
      if ((e.target as Element | null)?.closest(".giant-card, .giant-pill")) return;
      const o = origin();
      if (Math.hypot(e.clientX - o.x, e.clientY - o.y) > outerRadius()) return;
      dragging = true;
      dragAngle = pointerAngle(e.clientX, e.clientY);
      dragTime = performance.now();
      downX = e.clientX;
      downY = e.clientY;
      downChip = pick(e.clientX, e.clientY);
      travelled = 0;
      box.setPointerCapture(e.pointerId);
      box.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) {
        const now = performance.now();
        const a = pointerAngle(e.clientX, e.clientY);
        let d = a - dragAngle;
        if (d > 180) d -= 360;
        if (d < -180) d += 360;
        angle += d;
        const seconds = Math.max(0.008, (now - dragTime) / 1000);
        speed = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, speed * 0.6 + (d / seconds) * 0.4));
        dragAngle = a;
        dragTime = now;
        travelled = Math.hypot(e.clientX - downX, e.clientY - downY);
        return;
      }
      const chip = pick(e.clientX, e.clientY);
      setHover(chip);
      const o = origin();
      box.style.cursor = chip ? "pointer" : Math.hypot(e.clientX - o.x, e.clientY - o.y) < outerRadius() ? "grab" : "";
    };
    let resumeTimer = 0;
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (box.hasPointerCapture(e.pointerId)) box.releasePointerCapture(e.pointerId);
      box.style.cursor = "";
      // A cancelled gesture (e.g. the browser took over for scrolling) is never a tap.
      if (e.type === "pointercancel") return;
      // A tap on a logo stops/resumes the rings. While stopped, a tap anywhere on the rings resumes them.
      if (travelled < 5 && (downChip || stoppedRef.current)) {
        const next = !stoppedRef.current;
        stoppedRef.current = next;
        setStopped(next);
        speed = 0;
        window.clearTimeout(resumeTimer);
        // On touch screens there is no hover to cancel a pause, so it ends by itself.
        if (next && e.pointerType === "touch") {
          resumeTimer = window.setTimeout(() => {
            stoppedRef.current = false;
            setStopped(false);
          }, 6000);
        }
      }
    };
    const onLeave = () => setHover(null);

    box.addEventListener("pointerdown", onDown);
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerup", onUp);
    box.addEventListener("pointercancel", onUp);
    box.addEventListener("pointerleave", onLeave);
    wakeRef.current = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    if (activeRef.current) wakeRef.current();
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resumeTimer);
      box.removeEventListener("pointerdown", onDown);
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerup", onUp);
      box.removeEventListener("pointercancel", onUp);
      box.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} className={`skill-rings ${visible ? "is-shown" : ""} ${stopped ? "is-stopped" : ""}`}>
      <Ring items={OUTER} className="skill-ring-outer" />
      <Ring items={INNER} className="skill-ring-inner" />
      <div ref={tipRef} className="skill-tip" aria-hidden="true" />
    </div>
  );
}
