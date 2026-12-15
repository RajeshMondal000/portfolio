import { memo, useEffect, useState, type ComponentType } from "react";
import { m, useReducedMotion } from "framer-motion";
import letterH from "../../assets/images/hero/letter-h.webp";
import letterO from "../../assets/images/hero/letter-o.webp";

const TYPE_MS = 160;
const START_MS = 500;
const FLY_S = 2.6;

// H flies in from the right (1), O from the left (-1).
const ART = {
  H: { src: letterH, className: "hud-h", side: 1 },
  O: { src: letterO, className: "hud-o", side: -1 },
};

// A curved 3D-looking path: shrinks deep into space mid-flight, then returns.
function flightPath(side: number) {
  const p = Array.from({ length: 41 }, (_, i) => (1 - Math.cos((Math.PI * i) / 40)) / 2);
  const depth = p.map((t) => Math.sin(Math.PI * t));
  return {
    x: p.map((t, i) => `${side * (60 * (1 - t) - 20 * depth[i])}vw`),
    y: depth.map((d) => `${-1.4 * d}em`),
    scale: p.map((t, i) => 1 + 0.8 * (1 - t) ** 3 - 0.88 * depth[i]),
    rotate: p.map((t) => side * 360 * (t - 1)),
    opacity: p.map((t, i) => Math.min(1, t * 12) * (1 - 0.35 * depth[i])),
  };
}

function ArtLetter({ char, typed, fly }: { char: "H" | "O"; typed: boolean; fly: boolean }) {
  const [landed, setLanded] = useState(false);
  const { src, className, side } = ART[char];

  return (
    <span className="name-slot">
      <span className={`name-dash hud-text ${typed && !landed ? "" : "name-hidden"}`}>-</span>
      <m.img
        src={src}
        alt=""
        className={className}
        initial={{ opacity: 0 }}
        animate={fly ? flightPath(side) : { opacity: 0 }}
        transition={{ duration: FLY_S, ease: "linear" }}
        onAnimationComplete={() => fly && setLanded(true)}
      />
    </span>
  );
}

const PlainLetter = memo(function PlainLetter({
  char,
  isTyped,
  Letter,
}: {
  char: string;
  isTyped: boolean;
  Letter: ComponentType<{ char: string }>;
}) {
  return (
    <span className={`name-cell ${isTyped ? "" : "name-hidden"}`}>
      <Letter char={char} />
    </span>
  );
});

function Typing({ name, Letter }: Props) {
  const reduce = useReducedMotion();
  const words = name.toUpperCase().split(" ");
  const total = words.join(" ").length;
  const [count, setCount] = useState(0);
  const typed = reduce ? total : count;

  useEffect(() => {
    if (count >= total) return;
    const id = window.setTimeout(() => setCount(count + 1), count ? TYPE_MS : START_MS);
    return () => window.clearTimeout(id);
  }, [count, total]);

  return words.map((word, w) => {
    // the space takes one keystroke
    const start = w ? words.slice(0, w).join(" ").length + 1 : 0;
    return (
      <span className="hud-word" key={`${word}-${w}`}>
        {[...word].map((char, i) => {
          const isTyped = start + i < typed;
          const cursor = start + i === typed - 1 && typed < total ? "name-cursor" : "";
          return (
            <span className={`name-cell ${cursor}`} key={i}>
              {char === "H" || char === "O" ? (
                reduce ? (
                  <img src={ART[char].src} alt="" className={ART[char].className} />
                ) : (
                  <ArtLetter char={char} typed={isTyped} fly={typed >= total} />
                )
              ) : (
                <PlainLetter char={char} isTyped={isTyped} Letter={Letter} />
              )}
            </span>
          );
        })}
      </span>
    );
  });
}

interface Props {
  name: string;
  Letter: ComponentType<{ char: string }>;
}

/** Types the name, then flies H and O into place. Replays on "replay-name". */
export default function AnimatedName(props: Props) {
  const [run, setRun] = useState(0);

  useEffect(() => {
    const replay = () => setRun((r) => r + 1);
    window.addEventListener("replay-name", replay);
    return () => window.removeEventListener("replay-name", replay);
  }, []);

  return <Typing key={run} {...props} />;
}
