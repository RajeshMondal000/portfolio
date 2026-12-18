import { useEffect, useId, useRef, useState } from "react";

/**
 * Border for the chat window: a stepped "tech panel" outline with a second inner outline,
 * accent bars and tick marks. Drawn at the window's real pixel size and sits behind the content.
 */
const ACCENT_A = "#22d3ee";
const ACCENT_B = "#a78bfa";

export default function ChatFrame() {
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
  // Stepped top-right shoulder, cut top-left and bottom-right, small cut bottom-left (resize handle).
  const outline = `M20 0H${w - 78}L${w - 64} 12H${w - 16}L${w} 28V${h - 30}L${w - 30} ${h}H12L0 ${h - 12}V20Z`;
  const inset = 6;
  const sx = (w - inset * 2) / w;
  const sy = (h - inset * 2) / h;
  const ticks = Array.from({ length: 7 }, (_, i) => `M${w - 168 + i * 7} 4V9`).join("");

  return (
    <div ref={ref} className="chat-frame" aria-hidden="true">
      {w > 0 && (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} focusable="false">
          <defs>
            <linearGradient id={`${uid}-edge`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={ACCENT_A} />
              <stop offset="0.6" stopColor={ACCENT_B} />
              <stop offset="1" stopColor={ACCENT_A} />
            </linearGradient>
          </defs>
          <path d={outline} className="chat-frame-body" />
          <path d={outline} className="chat-frame-edge" stroke={`url(#${uid}-edge)`} />
          <path
            d={outline}
            className="chat-frame-inner"
            transform={`translate(${inset} ${inset}) scale(${sx} ${sy})`}
            vectorEffect="non-scaling-stroke"
          />
          <g className="chat-frame-accent">
            <path d="M32 1.5H104" className="chat-frame-bar chat-frame-bar--a" />
            <path d={`M1.5 ${h * 0.38}V${h * 0.38 + 48}`} className="chat-frame-bar chat-frame-bar--b" />
            <path d={`M${w - 120} ${h - 1.5}H${w - 48}`} className="chat-frame-bar chat-frame-bar--a" />
            <path d={`M${w - 1.5} ${h * 0.3}V${h * 0.3 + 30}`} className="chat-frame-bar chat-frame-bar--b" />
            <path d={ticks} className="chat-frame-tick" />
            <path d={`M${w - 22} ${h - 14}h5v5h-5zM${w - 33} ${h - 14}h5v5h-5z`} className="chat-frame-pip" />
            <path d={`M-4 ${h - 26}V${h + 4}H26`} className="chat-frame-corner" />
          </g>
        </svg>
      )}
    </div>
  );
}
