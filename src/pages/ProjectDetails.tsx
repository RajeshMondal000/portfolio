
import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Globe,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { Projects } from "../data/projects";
import { projectDetails } from "../data/projectDetails";
import type { Project, ProjectCaseStudy } from "../types";
import { Container } from "../components/ui";
import TechBadge from "../components/projects/TechBadge";

/* -------------------------------------------------------------------------- */
/* External resource link                                                     */
/* -------------------------------------------------------------------------- */

function ResourceLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) 
{
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="resource-link-glow group relative inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-slate-950/70 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-400/10 hover:text-cyan-200">
      {children}

      <ExternalLink
        size={15}
        aria-hidden="true"
      />
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/* Prominent live website banner                                              */
/* -------------------------------------------------------------------------- */

function LiveWebsiteBanner({
  url,
}: {
  url: string;
}) {
  let hostname = url;

  try {
    hostname = new URL(url).hostname;
  } catch {
    // Keep the provided URL as the display fallback.
  }

  return (
    <section className="relative overflow-hidden rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-indigo-500/10 p-5 sm:p-7">

      {/* Decorative background */}

      <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

        {/* Information */}

        <div className="space-y-2">

          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            Live Project
          </div>

          <h2 className="text-xl font-bold sm:text-2xl">
            Try the project yourself
          </h2>

          <p className="text-sm text-[var(--muted)]">
            Explore the deployed application and experience its features.
          </p>

          <p className="text-xs text-cyan-400/80">
            {hostname}
          </p>

        </div>

        {/* Website CTA */}

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-blue-500/40"
        >
          <Globe size={18} aria-hidden="true" />

          Visit Live Website

          <ArrowUpRight size={17} aria-hidden="true" />
        </a>

      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Project overview image                                                     */
/* -------------------------------------------------------------------------- */


function ProjectCover({
  project,
}: {
  project: Project;
}) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[#020817] p-2 sm:p-3">
      <img
        src={project.image}
        alt={`${project.title} application preview`}
        className="mx-auto block h-auto max-h-[78vh] w-full rounded-xl object-contain"
      />
    </figure>
  );
}


/* -------------------------------------------------------------------------- */
/* Problem and solution                                                       */
/* -------------------------------------------------------------------------- */

function ProjectIntroduction({
  details,
}: {
  details: ProjectCaseStudy;
}) {
  return (
    <section className="grid gap-5 md:grid-cols-2">

      <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
          The problem
        </p>

        <p className="mt-4 leading-8 text-[var(--muted)]">
          {details.problem}
        </p>

      </article>

      <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
          The solution
        </p>

        <p className="mt-4 leading-8 text-[var(--muted)]">
          {details.solution}
        </p>

      </article>

    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Key features                                                               */
/* -------------------------------------------------------------------------- */

function FeatureGrid({
  details,
  project,
}: {
  details?: ProjectCaseStudy;
  project: Project;
}) {
  const features =
    details?.features ??
    project.highlights.map((highlight, index) => ({
      title: `Project highlight ${index + 1}`,
      description: highlight,
    }));

  return (
    <section className="space-y-6">

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
          Capabilities
        </p>

        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
          Key features
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

        {features.map((feature, index) => (
          <article
            key={feature.title}
            className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--secondary)]/40"
          >

            <span className="text-xs font-semibold tracking-widest text-[var(--secondary)]">
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3 className="mt-3 font-semibold">
              {feature.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {feature.description}
            </p>

          </article>
        ))}

      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Technical implementation                                                  */
/* -------------------------------------------------------------------------- */

function ImplementationSection({
  details,
}: {
  details: ProjectCaseStudy;
}) {
  return (
    <section className="space-y-6">

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
          Under the hood
        </p>

        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
          Technical implementation
        </h2>

        <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--muted)]">
          A closer look at the components, tools and engineering
          decisions behind the project.
        </p>
      </div>

      <div className="space-y-4">

        {details.implementation.map((block, index) => (
          <article
            key={block.title}
            className="grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:grid-cols-[220px_1fr] md:p-6"
          >

            <div>
              <span className="text-xs font-semibold tracking-widest text-[var(--secondary)]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-2 font-semibold text-lg">
                {block.title}
              </h3>
            </div>

            <div>

              <p className="text-sm leading-7 text-[var(--muted)]">
                {block.description}
              </p>

              {block.bullets && (
                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">

                  {block.bullets.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3"
                    >
                      <span
                        className="font-bold text-[var(--secondary)]"
                        aria-hidden="true"
                      >
                        ›
                      </span>

                      <span>{item}</span>
                    </li>
                  ))}

                </ul>
              )}

            </div>

          </article>
        ))}

      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Project outcomes                                                           */
/* -------------------------------------------------------------------------- */

function OutcomesSection({
  details,
}: {
  details: ProjectCaseStudy;
}) {
  return (
    <section className="space-y-6">

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
          Results
        </p>

        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
          Project outcomes
        </h2>
      </div>

      <div className="grid gap-3 md:grid-cols-2">

        {details.outcomes.map((outcome, index) => (
          <div
            key={outcome}
            className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
          >
            <span className="mt-0.5 text-[var(--secondary)]">
              {String(index + 1).padStart(2, "0")}
            </span>

            <p className="text-sm leading-7 text-[var(--muted)]">
              {outcome}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Screenshots                                                                */
/* -------------------------------------------------------------------------- */


function GallerySection({
  details,
}: {
  details: ProjectCaseStudy;
}) {
  if (!details.gallery?.length) return null;

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
          Visual overview
        </p>

        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
          Application previews
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {details.gallery.map((image) => (
          <figure
            key={image.src}
            className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[#020817]"
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="mx-auto block h-auto max-h-[70vh] w-full object-contain p-2 sm:p-3"
            />

            <figcaption className="border-t border-[var(--border)] p-3 text-xs text-[var(--muted)]">
              {image.alt}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* -------------------------------------------------------------------------- */
/* Technology stack                                                           */
/* -------------------------------------------------------------------------- */

function TechnologySection({
  project,
}: {
  project: Project;
}) {
  return (
    <section className="space-y-5 border-t border-[var(--border)] pt-8">

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
          Built with
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          Technology stack
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">

        {project.technologies.map((technology) => (
          <TechBadge
            key={technology}
            technology={technology}
          />
        ))}

      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Main project details page                                                  */
/* -------------------------------------------------------------------------- */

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
                  ? "bg-green-500/10 text-green-500"
                  : "bg-orange-500/10 text-orange-500"
                  }`}
              >
                {project.status}
              </span>

              {project.featured && (
                <span className="text-xs font-semibold uppercase tracking-wide text-yellow-500">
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
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--secondary)] hover:underline"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to all projects
            </Link>

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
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
