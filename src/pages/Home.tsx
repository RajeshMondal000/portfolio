import AboutPreview from "../components/about/AboutPreview";
import CTA from "../components/cta/CTA";
import Footer from "../components/footer/Footer";
import Hero from "../components/hero/Hero";
import FeaturedProjects from "../components/projects/FeaturedProjects";
import Skills from "../components/skills/Skills";

export default function Home() {
  return (
    <>
      <Hero />

      <AboutPreview />

      <FeaturedProjects />

      <Skills />

      <CTA />

      <Footer />
    </>
  );
}