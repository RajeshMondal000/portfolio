import { useEffect, useRef } from "react";

import { warpSpeed } from "./warp";

/**
 * The near star layer (in front of the content) plus the camera parallax that
 * places the page content inside the scene, about 30% of the way into it.
 */
function DepthLayerCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stars = Array.from({ length: window.innerWidth < 768 ? 28 : 60 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: i % 12 === 0 ? 3 + Math.random() * 2 : 0.6 + Math.random() * 1.1,
      a: i % 12 === 0 ? 0.16 : 0.35 + Math.random() * 0.4,
      z: 0.5 + Math.random() * 0.5,
    }));
    const target = { x: 0, y: 0 };
    const cam = { x: 0, y: 0 };
    let progress = 1;
    let frame = 0;
    let lastSway = "";
    let swayEls: HTMLElement[] = [];
    let swayCheckedAt = -1;
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const t = now / 1000;
      cam.x += (target.x - cam.x) * 0.04;
      cam.y += (target.y - cam.y) * 0.04;
      const speed = warpSpeed(progress);

      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      for (const s of stars) {
        const zoom = 1 + progress * (progress < 1 ? s.z * 2 : 0);
        const px = ((s.x * w + t * s.z * 5) % w) - cam.x * 60 * s.z;
        const py = s.y * h - cam.y * 60 * s.z;
        const x = w / 2 + (px - w / 2) * zoom;
        const y = h / 2 + (py - h / 2) * zoom;
        const tail = speed * 0.28 * s.z;
        ctx.globalAlpha = s.a * (0.8 + 0.2 * Math.sin(t * 2 + s.x * 40)) * (1 - speed * 0.4);
        ctx.strokeStyle = "#dbeafe";
        ctx.lineWidth = s.r * 1.6;
        ctx.beginPath();
        ctx.moveTo(x - (x - w / 2) * tail, y - (y - h / 2) * tail);
        ctx.lineTo(x + 0.01, y);
        ctx.stroke();
      }

      if (!reduce) {
        // Gentle camera sway on the content, which sits deeper than the near stars.
        const sway = `perspective(1400px) translate3d(${(-cam.x * 18).toFixed(2)}px, ${(-cam.y * 14 + Math.sin(t * 0.6) * 3).toFixed(2)}px, 0) rotateY(${(cam.x * 2.4).toFixed(3)}deg) rotateX(${(-cam.y * 2).toFixed(3)}deg)`;
        // Only visible scenes (active, or both during a warp) need the transform.
        if (t - swayCheckedAt > 0.25 || sway !== lastSway) {
          if (t - swayCheckedAt > 0.25) {
            swayCheckedAt = t;
            // The page content and the section title layer share one plane, so they sway together.
            swayEls = Array.from(document.querySelectorAll<HTMLElement>(".warp-scene-content, .section-title-layer")).filter(
              (el) => (el.closest(".warp-scene") as HTMLElement | null)?.style.display !== "none",
            );
          }
          if (sway !== lastSway) {
            lastSway = sway;
            for (const el of swayEls) el.style.transform = sway;
          }
        }
        frame = requestAnimationFrame(draw);
      }
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      target.x = e.clientX / w - 0.5;
      target.y = e.clientY / h - 0.5;
    };
    const warp = (e: Event) => {
      const detail = (e as CustomEvent<{ progress: number; isTransitioning: boolean }>).detail;
      progress = detail.isTransitioning ? detail.progress : 1;
      swayCheckedAt = -1;
      lastSway = "";
    };

    resize();
    draw(0);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    window.addEventListener("cosmic-warp-progress", warp);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("cosmic-warp-progress", warp);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
    />
  );
}

/** The near-star / sway layer is desktop only; phones skip it entirely. */
export default function DepthLayer() {
  if (typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches) return null;
  return <DepthLayerCanvas />;
}
