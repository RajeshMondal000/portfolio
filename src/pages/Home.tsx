import AboutPreview from "../components/about/AboutPreview";
import CTA from "../components/cta/CTA";
import Hero from "../components/hero/Hero";
import FeaturedProjects from "../components/projects/FeaturedProjects";
import Skills from "../components/skills/Skills";
import { featuredProjects } from "../data/featured-projects";

export default function Home() {
  return (
    <div className="space-y-28">
      <Hero />

      <AboutPreview />

      <FeaturedProjects projects={featuredProjects} />

      <Skills />

      <CTA />

    </div>
  );
}
