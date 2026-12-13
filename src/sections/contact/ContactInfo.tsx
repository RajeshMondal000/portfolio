import { contact } from "../../data/contact";

import { Container } from "../../components/ui";

export default function ContactInfo() {
  return (
    <div>
      <Container>
        <div className="grid gap-6 md:grid-cols-3">
          {contact.info.map((item) => {
            const content = (
              <>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 break-words text-[var(--muted)]">
                  {item.value}
                </p>
              </>
            );
            const className =
              "rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8";

            return item.href ? (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${className} transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--secondary)]`}
              >
                {content}
              </a>
            ) : (
              <div key={item.title} className={className}>
                {content}
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
