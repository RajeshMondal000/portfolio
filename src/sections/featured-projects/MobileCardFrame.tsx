import { useEffect, useId, useRef, useState } from "react";

import { FEATURED_CONFIG } from "./featuredCarousel.config.ts";

/**
 * Sci-fi holder around a WHOLE phone project card (image + description).
 * Drawn at the card's real pixel size, so it never stretches. It sits behind
 * the card content; the content just needs padding for the header/footer bands.
 */
export default function MobileCardFrame({ index }: { index: number }) {
  const { frame } = FEATURED_CONFIG;
  const uid = useId().replace(/:/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) =>
      setSize({ w: Math.round(entry.contentRect.width), h: Math.round(entry.contentRect.height) }),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { w, h } = size;
  const [accentA, accentB] = frame.accents[index % frame.accents.length];
  const module = String(index + 1).padStart(2, "0");

  // geometry in px: chamfer, notch depth and notch span along top and bottom
  const c = 22, n = 6, l = w * 0.36, r = w * 0.64, s1 = h * 0.3, s2 = h * 0.7;
  const outline = `M${c} 0H${l}L${l + 8} ${n}H${r - 8}L${r} 0H${w - c}L${w} ${c}V${s1}L${w - n} ${s1 + 10}V${s2 - 10}L${w} ${s2}V${h - c}L${w - c} ${h}H${r}L${r - 8} ${h - n}H${l + 8}L${l} ${h}H${c}L0 ${h - c}V${s2}L${n} ${s2 - 10}V${s1 + 10}L0 ${s1}V${c}Z`;
  const fs = Math.max(6.5, Math.min(8.5, w * 0.022));
  const vents = Array.from({ length: 8 }, (_, i) => `M${30 + i * 6} ${h - 8}l3-6h3l-3 6z`).join("");

  return (
    <div ref={ref} className="fcm-frame" style={{ "--pf-a": accentA, "--pf-b": accentB } as React.CSSProperties}>
      {w > 0 && (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={`${uid}-edge`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" style={{ stopColor: "var(--pf-a)" }} />
              <stop offset="0.55" style={{ stopColor: "var(--pf-b)" }} />
              <stop offset="1" style={{ stopColor: "var(--pf-a)" }} />
            </linearGradient>
          </defs>
          <path d={outline} className="fcm-frame-body" />
          <path d={outline} className="fcm-frame-edge" stroke={`url(#${uid}-edge)`} />
          <rect x="9" y="27" width={w - 18} height={h - 52} rx="5" className="fcm-frame-inner" />
          <g className="fcm-frame-trim">
            <path d={vents} />
            <path d={`M10 22L19 8M${w - 10} ${h - 22}L${w - 19} ${h - 8}`} className="fcm-frame-slash" />
            <path d={`M-5 14V-5H14M${w + 5} ${h - 14}V${h + 5}H${w - 14}`} className="fcm-frame-corner" />
          </g>
          <g className="fcm-frame-text" style={{ fontSize: fs }}>
            <text x="30" y="19">[ MODULE {module} {"//"} {frame.headerLabel} ]</text>
            <text x={w - 30} y="19" textAnchor="end">[ STATUS: {frame.status} ]</text>
            <text x={w - 30} y={h - 9} textAnchor="end">[ {frame.footerLabel} ]</text>
          </g>
        </svg>
      )}
    </div>
  );
}
