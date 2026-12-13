import type { ProjectCaseStudy } from "../../types";

export default function GallerySection({
  details,
}: {
  details: ProjectCaseStudy;
}) {
  if (!details.gallery?.length) return null;

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-[var(--secondary)] uppercase">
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
