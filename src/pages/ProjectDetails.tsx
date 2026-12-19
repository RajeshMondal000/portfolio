import { SECTION_IDS } from "../constants/sections";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import ResourceLink from "../components/project-details/ResourceLink";
import LiveWebsiteBanner from "../components/project-details/LiveWebsiteBanner";
import ProjectCover from "../components/project-details/ProjectCover";
import ProjectIntroduction from "../components/project-details/ProjectIntroduction";
import FeatureGrid from "../components/project-details/FeatureGrid";
import ImplementationSection from "../components/project-details/ImplementationSection";
import OutcomesSection from "../components/project-details/OutcomesSection";
import GallerySection from "../components/project-details/GallerySection";
import TechnologySection from "../components/project-details/TechnologySection";
import { Container } from "../components/ui";
import { projectDetails } from "../data/project-details";
import { Projects } from "../data/projects";

export default function ProjectDetailsPage() {
  const { slug } = useParams<{ slug: string }>();

  const project = Projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return (
      <Container>
        <div className="py-24 text-center">

          <h1 className="text-3xl font-bold">
            Project not found
          </h1>

          <Link
            to="/projects"
            className="mt-5 inline-flex items-center gap-2 text-[var(--secondary)] hover:underline"
          >
            <ArrowLeft size={16} />
            Back to projects
          </Link>

        </div>
      </Container>
    );
  }

  const details = projectDetails[project.slug];

  return (
    <div className="relative z-10 py-8 sm:py-12">

      <Container>

        <div className="mx-auto max-w-6xl space-y-12">

          {/* Back navigation */}

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] transition hover:text-[var(--secondary)]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All projects
          </Link>

          {/* Project header */}

          <header className="space-y-6">

            <div className="flex flex-wrap items-center gap-3">

              <span className="rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--secondary)]">
                {project.category}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${project.status === "Completed"
                  ? "bg-cyan-500/10 text-cyan-500"
                  : "bg-orange-500/10 text-orange-500"
                  }`}
              >
                {project.status}
              </span>

              {project.featured && (
                <span className="text-xs font-semibold uppercase tracking-wide text-orange-500">
                  Featured Project
                </span>
              )}

            </div>

            <div className="max-w-4xl">

              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>

              <p className="mt-6 text-base leading-8 text-[var(--muted)] sm:text-lg">
                {project.description}
              </p>

              {details?.intro && (
                <p className="mt-4 max-w-4xl leading-8 text-[var(--muted)]">
                  {details.intro}
                </p>
              )}

            </div>

          </header>

          {/* Highlighted live website link */}

          {project.demo && (
            <LiveWebsiteBanner url={project.demo} />
          )}

          {/* Secondary external resources */}

          <div className="flex flex-wrap gap-3">

            {project.github && (
              <ResourceLink href={project.github}>
                <FaGithub size={17} aria-hidden="true" />
                GitHub Repository
              </ResourceLink>
            )}

            {project.links?.map((link) => (
              <ResourceLink
                key={link.url}
                href={link.url}
              >
                {link.label}
              </ResourceLink>
            ))}

          </div>

          {/* Main project image */}

          <ProjectCover project={project} />

          {details ? (
            <>
              <ProjectIntroduction details={details} />

              <FeatureGrid
                details={details}
                project={project}
              />

              <ImplementationSection details={details} />

              <OutcomesSection details={details} />

              <GallerySection details={details} />
            </>
          ) : (
            <p className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm leading-7 text-[var(--muted)]">
              The detailed case study for this project is being prepared.
            </p>
          )}

          {/* Technology stack */}

          <TechnologySection project={project} />

          {/* Bottom navigation */}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-8">

            <Link
              to={`/#${SECTION_IDS.featuredProjects}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--secondary)] hover:underline"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to featured projects
            </Link>

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                <Globe size={16} aria-hidden="true" />
                Visit Live Website
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}

          </div>

        </div>

      </Container>
    </div>
  );
}
