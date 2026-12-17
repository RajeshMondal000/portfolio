import { useId } from "react";

import type { Project } from "../../types";
import { FEATURED_CONFIG } from "./featuredCarousel.config.ts";

/**
 * The sci-fi screen holder around every project image, drawn as SVG.
 * The geometry follows the supplied holder artwork (viewBox units = its pixels);
 * colours and labels come from FEATURED_CONFIG.frame.
 */

// Outer silhouette: chamfered corners, notched top and bottom, recessed sides.
const BEZEL =
  "M172 61H339L362 87H857L899 116H994L1021 141H1559L1586 116H1681L1723 87H2223L2244 61H2413L2496 143V327L2473 352V459L2454 479V1047L2473 1070V1182L2495 1204V1382L2407 1467H2245L2220 1442H1725L1679 1413H1585L1563 1389H1020L993 1413H899L854 1442H361L336 1467H170L82 1380V1207L104 1184V1070L125 1047V481L104 459V354L83 330V145Z";

// Screen opening (the image shows through it).
const SCREEN = { x: 172, y: 165, w: 2230, h: 1199, r: 34 };
const SCREEN_PATH = `M${SCREEN.x + SCREEN.r} ${SCREEN.y}H${SCREEN.x + SCREEN.w - SCREEN.r}Q${SCREEN.x + SCREEN.w} ${SCREEN.y} ${SCREEN.x + SCREEN.w} ${SCREEN.y + SCREEN.r}V${SCREEN.y + SCREEN.h - SCREEN.r}Q${SCREEN.x + SCREEN.w} ${SCREEN.y + SCREEN.h} ${SCREEN.x + SCREEN.w - SCREEN.r} ${SCREEN.y + SCREEN.h}H${SCREEN.x + SCREEN.r}Q${SCREEN.x} ${SCREEN.y + SCREEN.h} ${SCREEN.x} ${SCREEN.y + SCREEN.h - SCREEN.r}V${SCREEN.y + SCREEN.r}Q${SCREEN.x} ${SCREEN.y} ${SCREEN.x + SCREEN.r} ${SCREEN.y}Z`;

const VIEW = { x: 30, y: 20, w: 2550, h: 1510 };

/** Slanted vent stripes, e.g. vents(1727, 104, 9, 32, 24, 14) */
const vents = (x: number, y: number, count: number, step: number, height: number, skew: number) =>
  Array.from({ length: count }, (_, i) => {
    const left = x + i * step;
    return `M${left} ${y + height}L${left + skew} ${y}H${left + skew + step * 0.55}L${left + step * 0.55} ${y + height}Z`;
  }).join("");

/** Positions of the image inside the card, as % of the card (matches SCREEN). */
export const SCREEN_BOX = {
  left: ((SCREEN.x - VIEW.x) / VIEW.w) * 100,
  top: ((SCREEN.y - VIEW.y) / VIEW.h) * 100,
  width: (SCREEN.w / VIEW.w) * 100,
  height: (SCREEN.h / VIEW.h) * 100,
};

export default function ProjectFrame({ project, index }: { project: Project; index: number }) {
  const { frame } = FEATURED_CONFIG;
  const uid = useId().replace(/:/g, "");
  const [accentA, accentB] = frame.accents[index % frame.accents.length];
  const module = String(index + 1).padStart(2, "0");

  return (
    <div className="pf" style={{ "--pf-a": accentA, "--pf-b": accentB } as React.CSSProperties}>
      <img
        className="pf-screen"
        src={project.image}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
        style={{
          left: `${SCREEN_BOX.left}%`,
          top: `${SCREEN_BOX.top}%`,
          width: `${SCREEN_BOX.width}%`,
          height: `${SCREEN_BOX.height}%`,
        }}
      />
      <svg className="pf-svg" viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`${uid}-edge`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "var(--pf-a)" }} />
            <stop offset="0.55" style={{ stopColor: "var(--pf-b)" }} />
            <stop offset="1" style={{ stopColor: "var(--pf-a)" }} />
          </linearGradient>
          <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#10263d" />
            <stop offset="0.5" stopColor="#081827" />
            <stop offset="1" stopColor="#0c1f33" />
          </linearGradient>
          <linearGradient id={`${uid}-glare`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
            <stop offset="0.35" stopColor="#fff" stopOpacity="0.04" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <pattern id={`${uid}-lines`} width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="2" fill="#fff" opacity="0.05" />
          </pattern>
          <clipPath id={`${uid}-screen`}>
            <path d={SCREEN_PATH} />
          </clipPath>
        </defs>

        {/* bezel body with the screen cut out */}
        <path d={`${BEZEL}${SCREEN_PATH}`} fillRule="evenodd" fill={`url(#${uid}-metal)`} fillOpacity="0.96" />
        <path d={`${BEZEL}${SCREEN_PATH}`} fillRule="evenodd" className="pf-tint" />

        {/* glowing outer edge and screen edge */}
        <path d={BEZEL} className="pf-edge" stroke={`url(#${uid}-edge)`} />
        <path d={SCREEN_PATH} className="pf-edge pf-edge--inner" stroke={`url(#${uid}-edge)`} />
        <path d={SCREEN_PATH} transform="translate(0 0)" className="pf-inset" />

        {/* glass over the screen */}
        {frame.glare && (
          <g clipPath={`url(#${uid}-screen)`}>
            <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} fill={`url(#${uid}-glare)`} />
            <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} fill={`url(#${uid}-lines)`} />
          </g>
        )}

        {/* in-screen guides: corner brackets and crosshairs */}
        <g className="pf-guide">
          <path d="M242 305V235H312M2332 305V235H2262M242 1224V1294H312M2332 1224V1294H2262" />
          <path d="M2210 223H2368V365M2368 1155V1321H2210M231 1321H370M2368 1321v0M2346 223h44M2368 201v44M2346 1321h44M2368 1299v44M209 1321h44M231 1299v44" />
        </g>

        {/* header / footer decoration */}
        <g className="pf-trim">
          <path d={vents(1727, 104, 9, 32, 24, 14)} />
          <path d={vents(572, 1417, 9, 32, 22, 14)} />
          <path d={vents(1732, 1417, 9, 32, 22, 14)} />
          <path d="M798 108l22-0h12l-22 20h-12zM830 108h22l-22 20h-22zM862 108h14l-22 20h-14z" />
          <path d="M2032 142l12-21h30l-12 21z" />
          <path d="M200 121L147 178M2394 1424l63-59" className="pf-slash" />
          <path d="M241 1400h140M241 1414h220M241 1428h90M520 1396v36M546 1396v36" className="pf-bars" />
          <path d="M1030 128H1550M1030 1405H1550" className="pf-glowbar" />
          <path d="M128 252h30v189h-30zM2446 262h26v148h-26zM128 1113h30v163h-30zM2446 1113h26v163h-26z" className="pf-side" />
          <path d="M128 285h30M128 330h30M128 375h30M2446 295h26M2446 340h26M128 1150h30M128 1200h30M128 1245h30M2446 1150h26M2446 1200h26M2446 1245h26" className="pf-ticks" />
          <path d="M42 94V31H105M2567 1449V1517H2499" className="pf-outer-corner" />
        </g>

        {/* labels */}
        <g className="pf-text">
          <text x="248" y="146">
            [ MODULE {module} {"//"} {frame.headerLabel} ]
          </text>
          <text x="2357" y="146" textAnchor="end">
            [ STATUS: {frame.status} ]
          </text>
          <text x="2350" y="1422" textAnchor="end">
            [ {frame.footerLabel} ]
          </text>
        </g>
      </svg>
    </div>
  );
}
