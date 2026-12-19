import { Link } from "react-router-dom";

import MobileCardFrame from "../../sections/featured-projects/MobileCardFrame";
import PanelContent from "../../sections/featured-projects/ProjectPanelContent";
import type { Project } from "../../types";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

/** Same sci-fi card as the featured section: framed screenshot on top, mission details below. */
export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <article className="fcm-card">
      <MobileCardFrame index={index} />
      <Link className="fcm-image" to={"/projects/" + project.slug} aria-label={"View details for " + project.title}>
        <img src={project.image} alt={project.title + " preview"} loading="lazy" decoding="async" draggable={false} />
      </Link>
      <div className="fcm-body">
        <PanelContent project={project} showAllTech />
      </div>
    </article>
  );
}
