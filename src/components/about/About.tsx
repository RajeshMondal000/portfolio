import {
  AboutHero,
  Education,
  Experience,
  Certifications,
  Achievements,
  Journey,
} from "../../components/about";

export default function About() {
  return (
    <div className="relative z-10 space-y-28 py-3">
      <AboutHero />

      <Education />

      <Experience />

      <Certifications />

      <Achievements />

      <Journey />
    </div>
  );
}
