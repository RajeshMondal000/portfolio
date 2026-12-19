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

/* ---------------------------------------------------------------------------------------------
 * Phones: the same "content floats in front of the background" feel, but much gentler.
 *
 *  - no near stars and no tilt/perspective, just a small translate (about a third of desktop)
 *  - there is no mouse, so it drifts slowly on its own and also leans with the phone when the
 *    browser reports device tilt (Android; iOS only if the tilt permission was already granted)
 *  - only the sections on screen are moved
 *  - optional: it switches itself off on low-end devices (little memory/few cores, Data Saver,
 *    reduced motion) and also switches itself off for good if the frame rate stays low
 *  - override: localStorage.setItem("sway", "off") disables it, "on" skips the device checks
 * ------------------------------------------------------------------------------------------- */
const PHONE_SWAY = { x: 6.4, y: 5.2, bob: 1.2 };
const FPS_GRACE_MS = 3000; // ignore the start, while the page is still loading
const FPS_WINDOW_MS = 2000;
const SLOW_FRAME_MS = 30; // an average slower than this (under ~33 fps) counts as a slow window

function phoneSwayAllowed() {
  try {
    const forced = window.localStorage.getItem("sway");
    if (forced === "off") return false;
    if (forced === "on") return true;
  } catch {
    /* storage can be blocked; fall through to the device checks */
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
  // iPhones report few cores even when fast, so only judge cores elsewhere (the frame-rate check covers old iPhones)
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent);
  if (!apple && nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency < 4) return false;
  return true;
}

function PhoneSway() {
  useEffect(() => {
    if (!phoneSwayAllowed()) return;

    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
    const cam = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };
    let base: { g: number; b: number } | null = null;
    let els: HTMLElement[] = [];
    let checkedAt = -Infinity;
    let frame = 0;
    let last = 0;
    const startedAt = performance.now();
    let windowStart = 0;
    let frames = 0;
    let total = 0;
    let slowWindows = 0;

    // Phone sections are stacked in one scroll; move only those near the screen. The mobile stylesheet
    // pins their transform to none with !important, so the sway is set as an inline !important value
    // (which wins) and removed again to fall back to that rule.
    const refresh = (now: number) => {
      checkedAt = now;
      const next = Array.from(
        document.querySelectorAll<HTMLElement>(".warp-scene-content, .section-title--inline"),
      ).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.bottom > -40 && r.top < window.innerHeight + 40;
      });
      for (const el of els) if (!next.includes(el)) el.style.removeProperty("transform");
      els = next;
    };
    const clear = () => {
      for (const el of els) el.style.removeProperty("transform");
      els = [];
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("deviceorientation", onTilt);
      clear();
    };

    // Lean with the phone, relative to how it has recently been held (so holding it at an angle does not pin the offset).
    function onTilt(e: DeviceOrientationEvent) {
      if (e.gamma === null || e.beta === null) return;
      if (!base) base = { g: e.gamma, b: e.beta };
      base.g += (e.gamma - base.g) * 0.02;
      base.b += (e.beta - base.b) * 0.02;
      tilt.x = clamp((e.gamma - base.g) / 14, -0.5, 0.5);
      tilt.y = clamp((e.beta - base.b) / 14, -0.5, 0.5);
    }

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const dt = last ? now - last : 16;
      last = now;

      // Frame-rate guard: if the device cannot keep up, stop for good.
      if (now - startedAt > FPS_GRACE_MS) {
        if (dt < 250) {
          frames += 1;
          total += dt;
        }
        if (!windowStart) windowStart = now;
        if (now - windowStart >= FPS_WINDOW_MS) {
          slowWindows = frames > 10 && total / frames > SLOW_FRAME_MS ? slowWindows + 1 : 0;
          windowStart = now;
          frames = 0;
          total = 0;
          if (slowWindows >= 2) {
            stop();
            return;
          }
        }
      }

      if (now - checkedAt > 250) refresh(now);
      if (!els.length) return;

      const t = now / 1000;
      const k = 1 - Math.exp(-dt / 400); // same easing as desktop, independent of frame rate
      cam.x += (clamp(Math.sin(t * 0.42) * 0.4 + tilt.x, -0.5, 0.5) - cam.x) * k;
      cam.y += (clamp(Math.sin(t * 0.31 + 1.3) * 0.4 + tilt.y, -0.5, 0.5) - cam.y) * k;
      const value = `translate3d(${(-cam.x * PHONE_SWAY.x).toFixed(2)}px, ${(-cam.y * PHONE_SWAY.y + Math.sin(t * 0.6) * PHONE_SWAY.bob).toFixed(2)}px, 0)`;
      for (const el of els) el.style.setProperty("transform", value, "important");
    };

    window.addEventListener("deviceorientation", onTilt);
    frame = requestAnimationFrame(loop);
    return stop;
  }, []);

  return null;
}

/** Desktop: near stars plus the mouse sway. Phones: a gentle, optional sway (no near stars). */
export default function DepthLayer() {
  if (typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches) return <PhoneSway />;
  return <DepthLayerCanvas />;
}
