import AboutSection from "../sections/about/AboutSection";
import AboutPreview from "../sections/about-preview/AboutPreview";
import ContactSection from "../sections/contact/ContactSection";
import FeaturedProjects from "../sections/featured-projects/FeaturedProjects";
import Hero from "../sections/hero/Hero";
import ResumeSection from "../sections/resume/ResumeSection";
import Skills from "../sections/skills/Skills";

/** The home page is just the ordered list of its sections. */
export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedProjects />
      <AboutSection />
      <ResumeSection />
      <Skills />
      <ContactSection />
    </>
  );
}
