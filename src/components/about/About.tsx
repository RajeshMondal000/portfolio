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
    <main className="space-y-28 py-20">
      <AboutHero />

      <Education />

      <Experience />

      <Certifications />

      <Achievements />

      <Journey />
    </main>
  );
}