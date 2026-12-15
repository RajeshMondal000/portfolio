import { useMemo } from "react";

import FitScene from "../components/layout/FitScene";
import Footer from "../components/footer/Footer";
import WarpSceneNavigator, {
  type WarpScene,
} from "../components/navigation/WarpSceneNavigator";
import { SECTION_IDS } from "../constants/sections";
import AboutSection from "../sections/about/AboutSection";
import AboutPreview from "../sections/about-preview/AboutPreview";
import ContactSection from "../sections/contact/ContactSection";
import FeaturedProjects from "../sections/featured-projects/FeaturedProjects";
import Hero from "../sections/hero/Hero";
import ResumeSection from "../sections/resume/ResumeSection";
import Skills from "../sections/skills/Skills";

/**
 * The homepage is a set of isolated destinations, not one continuous document.
 * The wheel, trackpad, touch and keyboard inputs are handled by the navigator.
 */
export default function Home() {
  const scenes = useMemo<WarpScene[]>(
    () => [
      {
        id: "hero",
        label: "Home",
        environmentId: "origin",
        sectionId: null,
        content: <FitScene><Hero /></FitScene>,
      },
      {
        id: "about-preview",
        label: "About preview",
        environmentId: "discovery",
        sectionId: null,
        content: <FitScene><AboutPreview /></FitScene>,
      },
      {
        id: "featured-projects",
        label: "Featured projects",
        environmentId: "frontier",
        anchorHash: SECTION_IDS.featuredProjects,
        sectionId: SECTION_IDS.featuredProjects,
        content: <FitScene><FeaturedProjects /></FitScene>,
      },
      {
        id: "about",
        label: "About me",
        environmentId: "wayfinder",
        anchorHash: SECTION_IDS.about,
        sectionId: SECTION_IDS.about,
        content: <FitScene><AboutSection /></FitScene>,
      },
      {
        id: "resume",
        label: "Resume",
        environmentId: "archive",
        anchorHash: SECTION_IDS.resume,
        sectionId: SECTION_IDS.resume,
        content: <ResumeSection />,
      },
      {
        id: "skills",
        label: "Skills and technologies",
        environmentId: "knowledge",
        // Sentinel: there is no Skills navbar button, so don't leave Home active.
        sectionId: SECTION_IDS.skills,
        content: <Skills />,
      },
      {
        id: "contact",
        label: "Contact",
        environmentId: "horizon",
        anchorHash: SECTION_IDS.contact,
        sectionId: SECTION_IDS.contact,
        content: (
          <FitScene fill>
            <div className="flex flex-1 flex-col justify-center">
              <ContactSection />
            </div>
            <Footer />
          </FitScene>
        ),
      },
    ],
    [],
  );

  return <WarpSceneNavigator scenes={scenes} />;
}
