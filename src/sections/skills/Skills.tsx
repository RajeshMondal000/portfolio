import Section from "../../components/layout/Section";
import Container from "../../components/ui/Container";
import SkillMarquee from "./SkillMarquee";

export default function Skills() {
  return (
    <Section label="Technologies">
      <Container>
        <div className="mb-9 px-2 text-center sm:mb-14">
          <p className="text-sm font-semibold tracking-widest text-[var(--secondary)] uppercase">
            Skills
          </p>

          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Technologies I Work With
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:mt-4 sm:text-base sm:leading-7">
            Tools and technologies I frequently use to build modern AI and web
            applications.
          </p>
        </div>

        <SkillMarquee />
      </Container>
    </Section>
  );
}
