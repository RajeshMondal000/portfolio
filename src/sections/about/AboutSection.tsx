import Section from "../../components/layout/Section";
import { SECTION_IDS } from "../../constants/sections";
import AboutHero from "./AboutHero";
import Education from "./Education";
import Experience from "./Experience";
import Journey from "./Journey";

export default function AboutSection() {
  return (
    <Section id={SECTION_IDS.about} label="About me">
      <div className="space-y-24 sm:space-y-28">
        <AboutHero />
        <Education />
        <Experience />
        <Journey />
      </div>
    </Section>
  );
}
