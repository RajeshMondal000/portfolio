import Button from "../../components/ui/Button";
import { profile } from "../../data/profile";
import { heroSkills } from "../../data/skills";

export default function HeroLeft() {
  return (

    <div className="hero-body flex w-full max-w-xl flex-col items-center space-y-6 text-center sm:space-y-8 lg:max-w-none lg:items-start lg:text-left">

      <div className="space-y-3 sm:space-y-4">

        <p className="hero-mono text-xs tracking-[0.2em] text-[var(--muted)] sm:text-sm">
          {profile.hero.greeting}
        </p>

        <h1 className="hero-display text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
          {profile.hero.name}
        </h1>

        <h2 className="hero-display text-2xl font-semibold text-[var(--secondary)] sm:text-3xl">
          {profile.hero.title}
        </h2>

        <p className="text-base font-medium text-[var(--muted)] sm:text-lg">
          {profile.hero.subtitle}
        </p>

      </div>

      <p className="max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
        {profile.hero.description}
      </p>

      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 lg:justify-start">
        <Button to={profile.buttons.projects.link}>
          {profile.buttons.projects.text}
        </Button>

        <Button
          variant="secondary"
          href={profile.assets.resume}
          download="Rajesh-Mondal-Resume.pdf"
        >
          {profile.buttons.resume.text}
        </Button>
      </div>

      {heroSkills.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
          {heroSkills.map((skill) => (
            <span
              key={skill.name}
              className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm"
            >
              {skill.name}
            </span>
          ))}
        </div>
      )}

    </div>

  );
}
