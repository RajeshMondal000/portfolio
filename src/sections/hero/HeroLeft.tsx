import { ArrowUpRight, BrainCircuit, Cpu, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { SECTION_IDS } from "../../constants/sections";
import AnimatedName from "./AnimatedName";
import { profile } from "../../data/profile";

interface GlyphData {
  w: number;
  body: string;
  circuits: string[];
  nodes: [number, number][];
}

// Unified 20-unit bold geometric glyphs on a 0..100 grid (cap-height y: 12..88)
const ROBOTIC_GLYPHS: Record<string, GlyphData> = {
  R: {
    w: 96,
    body: "M 8 20 L 16 12 L 76 12 L 88 24 L 88 46 L 78 56 L 68 56 L 90 88 L 67 88 L 48 58 L 28 58 L 28 88 L 8 88 Z M 28 29 L 64 29 L 68 33 L 68 39 L 64 43 L 28 43 Z",
    circuits: [
      "M 15 24 L 15 54 L 19 58 L 19 80",
      "M 36 18 L 72 18 L 79 25 L 79 42",
      "M 57 63 L 75 82",
    ],
    nodes: [
      [15, 24],
      [19, 80],
      [36, 18],
      [79, 42],
      [57, 63],
    ],
  },
  A: {
    w: 100,
    body: "M 36 12 L 64 12 L 94 88 L 73 88 L 66 70 L 34 70 L 27 88 L 6 88 Z M 44 29 L 56 29 L 62 54 L 38 54 Z",
    circuits: [
      "M 40 20 L 24 62 L 24 72 L 18 82",
      "M 60 20 L 78 68 L 82 82",
      "M 41 62 L 59 62",
    ],
    nodes: [
      [40, 20],
      [18, 82],
      [82, 82],
      [41, 62],
      [59, 62],
    ],
  },
  J: {
    w: 82,
    body: "M 54 12 L 74 12 L 74 74 L 60 88 L 22 88 L 8 74 L 8 56 L 28 56 L 28 66 L 32 70 L 50 70 L 54 66 Z",
    circuits: ["M 64 20 L 64 68 L 56 79 L 28 79 L 18 69 L 18 63"],
    nodes: [
      [64, 20],
      [18, 63],
    ],
  },
  E: {
    w: 86,
    body: "M 8 22 L 18 12 L 78 12 L 78 29 L 28 29 L 28 42 L 68 42 L 74 50 L 68 58 L 28 58 L 28 71 L 78 71 L 78 88 L 18 88 L 8 78 Z",
    circuits: [
      "M 16 74 L 16 24 L 22 19 L 69 19",
      "M 24 50 L 62 50",
      "M 24 80 L 69 80",
    ],
    nodes: [
      [16, 74],
      [69, 19],
      [62, 50],
      [69, 80],
    ],
  },
  S: {
    w: 90,
    body: "M 20 12 L 80 12 L 80 28 L 28 28 L 28 41 L 70 41 L 82 53 L 82 76 L 70 88 L 10 88 L 10 72 L 62 72 L 62 58 L 20 58 L 8 46 L 8 24 Z",
    circuits: [
      "M 70 20 L 22 20 L 17 25 L 17 44 L 23 50 L 66 50 L 72 56 L 72 74 L 66 80 L 20 80",
    ],
    nodes: [
      [70, 20],
      [20, 80],
    ],
  },
  M: {
    w: 114,
    body: "M 8 20 L 16 12 L 32 12 L 57 48 L 82 12 L 98 12 L 106 20 L 106 88 L 86 88 L 86 38 L 63 70 L 51 70 L 28 38 L 28 88 L 8 88 Z",
    circuits: [
      "M 16 80 L 16 22 L 22 22 L 49 58",
      "M 98 80 L 98 22 L 92 22 L 65 58",
    ],
    nodes: [
      [16, 80],
      [49, 58],
      [98, 80],
      [65, 58],
    ],
  },
  N: {
    w: 96,
    body: "M 8 20 L 16 12 L 32 12 L 68 62 L 68 12 L 88 12 L 88 80 L 80 88 L 64 88 L 28 38 L 28 88 L 8 88 Z",
    circuits: ["M 16 80 L 16 21 L 23 21 L 72 79 L 79 79 L 79 20"],
    nodes: [
      [16, 80],
      [79, 20],
    ],
  },
  D: {
    w: 94,
    body: "M 8 20 L 16 12 L 64 12 L 86 34 L 86 66 L 64 88 L 16 88 L 8 80 Z M 28 29 L 56 29 L 66 39 L 66 61 L 56 71 L 28 71 Z",
    circuits: [
      "M 16 23 L 16 77",
      "M 36 19 L 60 19 L 77 36 L 77 64 L 60 81 L 36 81",
    ],
    nodes: [
      [16, 23],
      [16, 77],
      [36, 19],
      [36, 81],
    ],
  },
  L: {
    w: 82,
    body: "M 8 20 L 16 12 L 28 12 L 28 71 L 74 71 L 74 88 L 18 88 L 8 78 Z",
    circuits: ["M 17 20 L 17 76 L 21 80 L 66 80"],
    nodes: [
      [17, 20],
      [66, 80],
    ],
  },
};

function CyberDefs() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{ position: "absolute", overflow: "hidden", pointerEvents: "none" }}
    >
      <defs>
        {/* Solid metallic slate-cyan to deep cosmic violet body */}
        <linearGradient id="cyber-body" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1b4675" />
          <stop offset="48%" stopColor="#222a63" />
          <stop offset="100%" stopColor="#482175" />
        </linearGradient>

        {/* Top-to-bottom specular sheen */}
        <linearGradient id="cyber-sheen" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9cf7ff" stopOpacity="0.28" />
          <stop offset="45%" stopColor="#4be3f5" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#c77dff" stopOpacity="0.22" />
        </linearGradient>

        {/* Outer neon rim */}
        <linearGradient id="cyber-rim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7cf6ff" />
          <stop offset="52%" stopColor="#4be3f5" />
          <stop offset="100%" stopColor="#c47aff" />
        </linearGradient>

        {/* Subtle internal PCB trace gradient */}
        <linearGradient id="cyber-circuit" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8ef7ff" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#d49bff" stopOpacity="0.55" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function CyberLetter({ char }: { char: string }) {
  const glyph = ROBOTIC_GLYPHS[char];
  if (!glyph) {
    return <span className="hud-text">{char}</span>;
  }

  return (
    <svg
      viewBox={`0 0 ${glyph.w} 100`}
      className="hud-glyph"
      aria-hidden="true"
    >
      {/* Solid metallic letter with outer-only neon stroke */}
      <path
        d={glyph.body}
        fill="url(#cyber-body)"
        fillRule="evenodd"
        stroke="url(#cyber-rim)"
        strokeWidth="2.5"
        strokeLinejoin="miter"
        paintOrder="stroke fill"
      />
      {/* Glossy top/bottom highlight layer */}
      <path d={glyph.body} fill="url(#cyber-sheen)" fillRule="evenodd" />

      {/* Subtle micro-circuit traces */}
      {glyph.circuits.map((d, idx) => (
        <path
          key={idx}
          d={d}
          fill="none"
          stroke="url(#cyber-circuit)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {glyph.nodes.map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r="2"
          fill="#9cf7ff"
          fillOpacity="0.75"
        />
      ))}
    </svg>
  );
}

const GLITCH = "<>/_#01";

/** Characters scramble, then lock in from left to right. */
function Decode({ text, delay }: { text: string; delay: number }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    let id = 0;
    const wait = window.setTimeout(() => {
      id = window.setInterval(() => setStep((s) => s + 1), 40);
    }, delay);
    return () => {
      window.clearTimeout(wait);
      window.clearInterval(id);
    };
  }, [delay]);

  const done = reduce ? text.length : Math.floor(step / 2);
  const shown = [...text]
    .map((c, i) => (i < done || c === " " ? c : GLITCH[(i + step) % GLITCH.length]))
    .join("");

  return (
    <span aria-label={text}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}

/** Each element drifts forward out of deep space. */
const emerge = (delay: number) => ({
  initial: { opacity: 0, scale: 0.6, filter: "blur(10px)" },
  animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
  transition: { delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
});

export default function HeroLeft() {
  const reduce = useReducedMotion();
  const chips = profile.hero.subtitle.split("•").map((s) => s.trim());

  return (
    <div className="hud-left">
      <CyberDefs />

      <motion.p
        className="hud-greet"
        initial={reduce ? false : { opacity: 0, letterSpacing: "0.9em" }}
        animate={{ opacity: 1, letterSpacing: "0.3em" }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      >
        {profile.hero.greeting}
      </motion.p>

      <h1 className="hud-name" aria-label={profile.hero.name}>
        <span aria-hidden="true">
          <AnimatedName name={profile.hero.name} Letter={CyberLetter} />
        </span>
      </h1>

      <h2 className="hud-title">
        <Decode text={profile.hero.title} delay={900} />
      </h2>

      <ul className="hud-row">
        {chips.map((chip, i) => {
          const Icon = i === 0 ? Cpu : BrainCircuit;
          return (
            <motion.li key={chip} className="hud-chip" {...(reduce ? {} : emerge(1.6 + i * 0.2))}>
              <Icon size={18} aria-hidden="true" />
              {chip}
            </motion.li>
          );
        })}
      </ul>

      <p className="hud-desc">
        {profile.hero.description.split(" ").map((word, i) => (
          <motion.span
            key={i}
            initial={reduce ? false : { opacity: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: 2 + i * 0.04, duration: 0.5 }}
          >
            {word}{" "}
          </motion.span>
        ))}
      </p>

      <motion.div className="hud-row" {...(reduce ? {} : emerge(2.7))}>
        <Link to={{ pathname: "/", hash: SECTION_IDS.featuredProjects }} className="hud-btn">
          {profile.buttons.projects.text} <ArrowUpRight size={18} />
        </Link>
        <a href={profile.assets.resume} download="Rajesh-Mondal-Resume.pdf" className="hud-btn">
          {profile.buttons.resume.text} <Download size={18} />
        </a>
      </motion.div>
    </div>
  );
}