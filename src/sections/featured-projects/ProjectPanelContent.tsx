import { Check, Crosshair, Radio, Sparkles } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import type { Project } from "../../types";
import "./featured-projects.css";
import "./featured-carousel.css";
import "./featured-scanner.css";
import "./project-buttons.css";

/** The text, capabilities, tech and buttons of one project: shared by the featured section and the all-projects page. */
export default function PanelContent({ project, showAllTech = false }: { project: Project; showAllTech?: boolean }) {
  const highlights = project.highlights?.slice(0, 4) ?? [];
  const [techExpanded, setTechExpanded] = useState(showAllTech);
  const allTechnologies = project.technologies ?? [];
  const technologies = techExpanded ? allTechnologies : allTechnologies.slice(0, 5);
  const remainingTechnologyCount = showAllTech ? 0 : Math.max(0, allTechnologies.length - 5);

  return (
    <>
      <div className="project-panel-topline">
        <span className="project-panel-kicker">
          <Sparkles size={12} /> MISSION // PROJECT PROFILE
        </span>
        <Link className="project-panel-details" to="/projects">
          All projects
        </Link>
      </div>

      <div className="project-panel-body">
        <div className="project-panel-title-row">
          <div>
            <p className="project-panel-category">{project.category}</p>
            <h3>{project.title}</h3>
          </div>
          <span className={`project-panel-status project-panel-status--${project.status === "Completed" ? "completed" : "active"}`}>
            <i /> {project.status.toUpperCase()}
          </span>
        </div>

        <p className="project-panel-description">{project.description}</p>

        {highlights.length > 0 && (
          <div className="project-panel-capabilities">
            <div className="project-panel-section-label">
              <Crosshair size={13} /> KEY CAPABILITIES
            </div>
            <ul>
              {highlights.map((highlight) => (
                <li key={highlight}>
                  <Check size={13} /> <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="project-panel-tech">
          <div className="project-panel-section-label">
            <Radio size={13} /> TECH STACK
          </div>
          <div className="project-tech-list">
            {technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
            {remainingTechnologyCount > 0 && (
              <button type="button" className="project-tech-more" aria-expanded={techExpanded} onClick={() => setTechExpanded((open) => !open)}>
                {techExpanded ? "Show less" : `+${remainingTechnologyCount} more`}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="project-panel-actions">
        <Link className="project-panel-details hud-btn btn-primary" to={`/projects/${project.slug}`}>
          View details
        </Link>
        {project.demo && (
          <a className="project-panel-live btn-secondary" href={project.demo} target="_blank" rel="noopener noreferrer">
            Live Website
          </a>
        )}
        {project.github && (
          <a className="project-panel-github btn-secondary" href={project.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        )}
      </div>
    </>
  );
}
