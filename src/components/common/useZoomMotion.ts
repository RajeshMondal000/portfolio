import { useCallback, useLayoutEffect, useRef } from "react";

/**
 * Zoom open/close motion for full-screen viewers.
 * The viewer grows out of the thumbnail it was opened from and shrinks back into it on close.
 *
 *  - boxRef:      the element that scales (the image, or the whole overlay)
 *  - backdropRef: optional overlay whose background fades in and out
 *  - requestClose: use this instead of closing directly; it plays the shrink, then calls onClosed
 *
 * How it avoids the "two images" look:
 *  - the thumbnail is hidden while the viewer is open (the viewer takes its place),
 *  - the viewer is clipped to the thumbnail's shape at the start, so shape and position match exactly,
 *  - nothing fades; the image stays fully opaque for the whole motion.
 *
 * Options:
 *  - align "center": thumbnail and viewer are matched around their centres (images, cards)
 *  - align "grow":   pure scale-up about the thumbnail's centre, no travel (the resume page)
 *  - radius:         corner radius used by the clip (px)
 * Tune DURATION / EASE below.
 */
const DURATION = 560;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

type Options = { align?: "center" | "grow"; radius?: number };

export function useZoomMotion<T extends HTMLElement = HTMLDivElement, B extends HTMLElement = HTMLDivElement>(
  getOrigin: () => Element | null,
  onClosed: () => void,
  { align = "center", radius = 12 }: Options = {},
) {
  const boxRef = useRef<T>(null);
  const backdropRef = useRef<B>(null);
  const closing = useRef(false);
  const enter = useRef<Animation[]>([]);
  const origin = useRef<HTMLElement | null>(null);
  const originFn = useRef(getOrigin);
  const closedFn = useRef(onClosed);
  originFn.current = getOrigin;
  closedFn.current = onClosed;

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** [thumbnail pose, resting pose]: the viewer squeezed into the thumbnail, and its normal state. */
  const poses = useCallback((exit = false): [Keyframe, Keyframe] => {
    const box = boxRef.current;
    const from = (origin.current?.isConnected ? origin.current : (originFn.current() as HTMLElement | null))?.getBoundingClientRect();
    const to = box?.getBoundingClientRect();
    if (!box || !from || !to || !from.width || !from.height || !to.width || !to.height) {
      return [{ transform: "scale(0.85)", transformOrigin: "50% 50%" }, { transform: "none", transformOrigin: "50% 50%" }];
    }
    if (align === "grow") {
      const s = from.width / to.width;
      if (exit && Math.abs(1 - s) > 0.001) {
        // Closing: scale about the one fixed point that lands the page's corner exactly on the thumbnail's
        // corner, then calibrate by measuring where the page really lands and correcting any difference,
        // so it ends precisely on the thumbnail (no "settle" when the thumbnail reappears).
        const ox = (from.left - s * to.left) / (1 - s) - to.left;
        const oy = (from.top - s * to.top) / (1 - s) - to.top;
        const exitOrigin = `${ox}px ${oy}px`;
        box.style.transformOrigin = exitOrigin;
        box.style.transform = `scale(${s})`;
        const landed = box.getBoundingClientRect();
        box.style.transform = "";
        box.style.transformOrigin = "";
        const fix = landed.width ? from.width / landed.width : 1;
        const exitStart = `translate(${from.left - landed.left}px, ${from.top - landed.top}px) scale(${s * fix})`;
        return [
          { transformOrigin: exitOrigin, transform: exitStart },
          { transformOrigin: exitOrigin, transform: "none" },
        ];
      }
      // Opening: pure scale about the thumbnail's centre point, so the page only grows and never travels.
      const origin = `${from.left + from.width / 2 - to.left}px ${from.top + from.height / 2 - to.top}px`;
      return [
        { transformOrigin: origin, transform: `scale(${s})` },
        { transformOrigin: origin, transform: "none" },
      ];
    }
    const s = Math.max(from.width / to.width, from.height / to.height);
    const insetX = Math.max(0, (to.width - from.width / s) / 2);
    const insetY = Math.max(0, (to.height - from.height / s) / 2);
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    const start: Keyframe = { transformOrigin: "50% 50%", transform: `translate(${dx}px, ${dy}px) scale(${s})` };
    const end: Keyframe = { transformOrigin: "50% 50%", transform: "none" };
    // Only clip when the thumbnail has a different shape (leaves glows and shadows alone otherwise).
    if (insetX > 1 || insetY > 1) {
      start.clipPath = `inset(${insetY}px ${insetX}px round ${radius}px)`;
      end.clipPath = `inset(0 round ${radius}px)`;
    }
    return [start, end];
  }, [align, radius]);

  useLayoutEffect(() => {
    const box = boxRef.current;
    origin.current = originFn.current() as HTMLElement | null;
    const hide = origin.current;
    if (hide) hide.style.visibility = "hidden";
    if (box && !reduced()) {
      const options = { duration: DURATION, easing: EASE };
      const [start, rest] = poses();
      enter.current = [box.animate([start, rest], options)];
      const backdrop = backdropRef.current;
      if (backdrop) {
        const color = getComputedStyle(backdrop).backgroundColor;
        enter.current.push(backdrop.animate([{ backgroundColor: "transparent" }, { backgroundColor: color }], options));
      }
    }
    return () => {
      enter.current.forEach((animation) => animation.cancel());
      if (hide) hide.style.visibility = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const requestClose = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const box = boxRef.current;
    if (!box || reduced()) {
      closedFn.current();
      return;
    }
    enter.current.forEach((animation) => animation.cancel()); // measure the final layout, not a half-way pose
    const options = { duration: DURATION * 0.85, easing: EASE, fill: "forwards" as const };
    const [start, rest] = poses(true);
    const shrink = box.animate([rest, start], options);
    const backdrop = backdropRef.current;
    if (backdrop) {
      const { backgroundColor: color, backdropFilter: blur } = getComputedStyle(backdrop);
      backdrop.animate(
        [{ backgroundColor: color, backdropFilter: blur }, { backgroundColor: "transparent", backdropFilter: "blur(0px)" }],
        options,
      );
    }
    shrink.finished.then(() => closedFn.current(), () => closedFn.current());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [poses]);

  return { boxRef, backdropRef, requestClose };
}
