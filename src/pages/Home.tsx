import AboutPreview from "../components/about/AboutPreview";
import CTA from "../components/cta/CTA";
import Hero from "../components/hero/Hero";
import FeaturedProjects from "../components/projects/FeaturedProjects";
import Skills from "../components/skills/Skills";

export default function Home() {
  return (
    <div className="relative z-10 space-y-28">
      <Hero />

      <AboutPreview />

  <FeaturedProjects />

      <Skills />

      <CTA />

    </div>
  );
}
