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

/**
 * The homepage is a set of isolated destinations, not one continuous document.
 * Featured Projects is deliberately not wrapped in FitScene: its scanner
 * dashboard needs native dimensions, with an independently scrolling rail.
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
        content: <FeaturedProjects />,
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
