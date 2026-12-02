import { skills } from "../../data/skills";
import { Marquee } from "../ui/marquee";
import SkillCard from "./SkillCard";

export default function SkillMarquee() {
  const firstRow = skills.slice(
    0,
    Math.ceil(skills.length / 2)
  );

  const secondRow = skills.slice(
    Math.ceil(skills.length / 2)
  );

  return (
    <div className="relative flex flex-col gap-4 overflow-hidden py-3 sm:gap-6 sm:py-4">

      <Marquee
        pauseOnHover
        className="[--duration:25s] [--gap:1rem] sm:[--duration:22s] sm:[--gap:1.5rem]"
      >
        {firstRow.map((skill) => (
          <SkillCard
            key={skill.name}
            {...skill}
          />
        ))}
      </Marquee>

      <Marquee
        reverse
        pauseOnHover
        className="[--duration:25s] [--gap:1rem] sm:[--duration:22s] sm:[--gap:1.5rem]"
      >
        {secondRow.map((skill) => (
          <SkillCard
            key={skill.name}
            {...skill}
          />
        ))}
      </Marquee>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-28 bg-gradient-to-r from-[var(--background)] to-transparent" />

      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-28 bg-gradient-to-l from-[var(--background)] to-transparent" />

    </div>
  );
}