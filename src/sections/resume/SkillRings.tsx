import type { IconType } from "react-icons";
import {
  SiBlender, SiDocker, SiExpress, SiFastapi, SiGit, SiHuggingface, SiJavascript, SiLangchain,
  SiMongodb, SiNodedotjs, SiOpencv, SiPython, SiPytorch, SiReact, SiSupabase,
} from "react-icons/si";

const OUTER: [string, IconType][] = [
  ["Python", SiPython], ["React", SiReact], ["Node.js", SiNodedotjs], ["Docker", SiDocker],
  ["FastAPI", SiFastapi], ["MongoDB", SiMongodb], ["Git", SiGit], ["Blender", SiBlender], ["JavaScript", SiJavascript],
];
const INNER: [string, IconType][] = [
  ["PyTorch", SiPytorch], ["OpenCV", SiOpencv], ["LangChain", SiLangchain],
  ["Hugging Face", SiHuggingface], ["Express", SiExpress], ["Supabase", SiSupabase],
];

function Ring({ items, className }: { items: [string, IconType][]; className: string }) {
  return (
    <div className={`skill-ring ${className}`}>
      {items.map(([name, Icon], i) => (
        <span key={name} className="skill-slot" style={{ "--a": `${(360 / items.length) * i}deg` } as React.CSSProperties}>
          <span className="skill-chip" role="img" aria-label={name}>
            <Icon />
          </span>
        </span>
      ))}
    </div>
  );
}

/** Two rings of technology logos behind the giant, turning in opposite directions. */
export default function SkillRings({ visible }: { visible: boolean }) {
  return (
    <div className={`skill-rings ${visible ? "is-shown" : ""}`} aria-hidden="false">
      <Ring items={OUTER} className="skill-ring-outer" />
      <Ring items={INNER} className="skill-ring-inner" />
    </div>
  );
}
