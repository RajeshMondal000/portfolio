import { useEffect, useRef, type ReactNode } from "react";

const PAUSE_MS = 280;

/**
 * Cards side by side. The wheel moves them sideways while the pointer is over
 * them; at either end, the next scroll gesture is passed on and warps away.
 */
export default function ProjectRail({ children }: { children: ReactNode }) {
  const railRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let target = rail.scrollLeft;
    let position = target;
    let frame = 0;
    let lastUsed = 0;

    const progress = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? rail.scrollLeft / max : 1})`;
    };
    const glide = () => {
      position += (target - position) * 0.14;
      if (Math.abs(target - position) < 0.5) position = target;
      rail.scrollLeft = position;
      frame = position === target ? 0 : requestAnimationFrame(glide);
    };
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const raw = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      const delta = event.deltaMode === 1 ? raw * 16 : raw;
      const max = rail.scrollWidth - rail.clientWidth;
      if (!frame) target = position = rail.scrollLeft;
      const canMove = delta > 0 ? target < max - 1 : target > 1;
      const now = performance.now();
      // Leftover momentum at the end must not trigger a warp.
      if (!canMove && now - lastUsed > PAUSE_MS) return;
      event.preventDefault();
      event.stopPropagation();
      lastUsed = now;
      target = Math.max(0, Math.min(max, target + delta * 1.2));
      if (!frame) frame = requestAnimationFrame(glide);
    };

    const observer = new ResizeObserver(progress);
    observer.observe(rail);
    rail.addEventListener("wheel", onWheel, { passive: false });
    rail.addEventListener("scroll", progress, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      rail.removeEventListener("wheel", onWheel);
      rail.removeEventListener("scroll", progress);
    };
  }, []);

  return (
    <>
      <div ref={railRef} className="project-rail">{children}</div>
      <div className="mx-auto mt-3 h-0.5 w-48 overflow-hidden rounded bg-white/10">
        <div ref={barRef} className="h-full origin-left bg-[var(--secondary)]" style={{ transform: "scaleX(0)" }} />
      </div>
    </>
  );
}
