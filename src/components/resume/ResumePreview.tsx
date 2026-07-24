import { resume } from "../../data/resume";

import {
  Button,
  Container,
  SectionHeader,
} from "../../components/ui";

export default function ResumePreview() {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="PREVIEW"
          title="Resume Preview"
          description="View my resume directly or download a copy."
        />

        <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
          <iframe
            src={resume.pdf}
            title="Resume"
            className="h-[900px] w-full"
          />

          <div className="flex justify-center border-t border-[var(--border)] p-6">
            <Button href={resume.pdf}>
              Download Resume
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}