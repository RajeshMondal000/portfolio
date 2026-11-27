
import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  PlayCircle,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { Projects } from "../data/projects";
import { projectDetails } from "../data/projectDetails";
import type { Project, ProjectCaseStudy } from "../types";
import { Container } from "../components/ui";
import TechBadge from "../components/projects/TechBadge";

interface ResourceLinkProps {
  href: string;
  children: ReactNode;
}

function ResourceLink({ href, children }: ResourceLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-medium transition hover:border-[var(--secondary)] hover:text-[var(--secondary)]"
    >
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/* Demo video                                                                 */
/* -------------------------------------------------------------------------- */

function DemoPanel({
  project,
  details,
}: {
  project: Project;
  details?: ProjectCaseStudy;
}) {
  const video = details?.video;

  return (
    <section className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
          Project walkthrough
        </p>

        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
          See it in action
        </h2>
      </div>

      <div className="relative aspect-video overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        {video?.kind === "youtube" ? (
          <iframe
            src={video.src}
            title={video.title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : video?.kind === "mp4" ? (
          <video
            className="h-full w-full object-contain"
            controls
            preload="metadata"
            poster={video.poster || project.image}
          >
            <source src={video.src} type="video/mp4" />
            Your browser does not support HTML video.
          </video>
        ) : (
          <div className="absolute inset-0">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="h-full w-full object-cover opacity-55"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/60 px-6 text-center">
              <PlayCircle
                size={44}
                className="text-[var(--secondary)]"
                aria-hidden="true"
              />

              <p className="mt-3 text-lg font-semibold text-white">
                Demo video coming soon
              </p>

              <p className="mt-1 max-w-md text-sm leading-6 text-slate-200">
                A recorded demonstration of this project will be added here.
              </p>
            </div>
          </div>
        )}
      </div>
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
        {features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <h3 className="font-semibold">
              {feature.title}
            </h3>

            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Architecture                                                               */
/* -------------------------------------------------------------------------- */

function ArchitectureSection({
  details,
}: {
  details: ProjectCaseStudy;
}) {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
          System design
        </p>

        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
          Architecture & workflow
        </h2>

        <p className="mt-3 max-w-3xl leading-7 text-[var(--muted)]">
          An overview of the main processing pipeline and how the
          different components interact.
        </p>
      </div>

      <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {details.architecture.map((step, index) => (
          <li
            key={step.title}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <span className="text-xs font-semibold tracking-widest text-[var(--secondary)]">
              STEP {String(index + 1).padStart(2, "0")}
            </span>

            <h3 className="mt-3 font-semibold">
              {step.title}
            </h3>

            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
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
      </div>

      <div className="space-y-4">
        {details.implementation.map((block, index) => (
          <article
            key={block.title}
            className="grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:grid-cols-[220px_1fr]"
          >
            <div>
              <span className="text-xs font-semibold tracking-widest text-[var(--secondary)]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-2 font-semibold">
                {block.title}
              </h3>
            </div>

            <div>
              <p className="text-sm leading-7 text-[var(--muted)]">
                {block.description}
              </p>

              {block.bullets && (
                <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                  {block.bullets.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span
                        className="text-[var(--secondary)]"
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
            className="mt-5 inline-flex text-[var(--secondary)] hover:underline"
          >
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
        <div className="mx-auto max-w-6xl space-y-14">

          {/* Back navigation */}

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] transition hover:text-[var(--secondary)]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All projects
          </Link>

          {/* Project introduction */}

          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--secondary)]">
                {project.category}
              </span>

              <span className="text-xs text-[var(--muted)]">
                {project.status}
              </span>
            </div>

            <div className="max-w-4xl">
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
                {project.title}
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                {project.description}
              </p>

              {details?.intro && (
                <p className="mt-4 max-w-3xl leading-8 text-[var(--muted)]">
                  {details.intro}
                </p>
              )}
            </div>

            {/* External links */}

            <div className="flex flex-wrap gap-3">
              {project.github && (
                <ResourceLink href={project.github}>
                  <FaGithub size={17} aria-hidden="true" />
                  GitHub repository
                </ResourceLink>
              )}

              {project.demo && (
                <ResourceLink href={project.demo}>
                  <Globe size={17} aria-hidden="true" />
                  Live application
                </ResourceLink>
              )}

              {project.links?.map((link) => (
                <ResourceLink key={link.url} href={link.url}>
                  {link.label}
                </ResourceLink>
              ))}
            </div>
          </header>

          {/* Video demonstration */}

          <DemoPanel
            project={project}
            details={details}
          />

          {details && (
            <>
              {/* Problem and solution */}

              <section className="grid gap-5 md:grid-cols-2">
                <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
                    The problem
                  </p>

                  <p className="mt-3 leading-8 text-[var(--muted)]">
                    {details.problem}
                  </p>
                </article>

                <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
                    The solution
                  </p>

                  <p className="mt-3 leading-8 text-[var(--muted)]">
                    {details.solution}
                  </p>
                </article>
              </section>

              {/* Features */}

              <FeatureGrid
                details={details}
                project={project}
              />

              {/* Architecture */}

              <ArchitectureSection details={details} />

              {/* Implementation */}

              <ImplementationSection details={details} />

              {/* Outcomes */}

              <section className="space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
                    Project outcomes
                  </p>

                  <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                    What the system delivers
                  </h2>
                </div>

                <ul className="grid gap-3 md:grid-cols-2">
                  {details.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-sm leading-7 text-[var(--muted)]"
                    >
                      {outcome}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Screenshots */}

              {details.gallery && details.gallery.length > 0 && (
                <section className="space-y-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
                      Screenshots
                    </p>

                    <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                      Application previews
                    </h2>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    {details.gallery.map((image) => (
                      <figure
                        key={image.src}
                        className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
                      >
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          className="w-full object-cover"
                        />

                        <figcaption className="p-3 text-xs text-[var(--muted)]">
                          {image.alt}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}

          {/* Technology stack */}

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

          {/* Fallback for projects without detailed case studies */}

          {!details && (
            <p className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm leading-7 text-[var(--muted)]">
              The detailed project walkthrough is being prepared.
              Additional implementation notes, architecture visuals
              and a demonstration video will be added here.
            </p>
          )}

          {/* Bottom navigation */}

          <div className="border-t border-[var(--border)] pt-8">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--secondary)] hover:underline"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to all projects
            </Link>
          </div>

        </div>
      </Container>
    </div>
  );
}
