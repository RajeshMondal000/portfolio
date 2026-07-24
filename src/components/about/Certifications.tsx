import { certifications } from "../../data/certifications";

import { Container, SectionHeader } from "../../components/ui";

import CertificationCard from "./CertificationCard";

export default function Certifications() {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="CERTIFICATIONS"
          title="Professional Certifications"
          description="Certifications that demonstrate my continuous learning in AI, cloud computing, and software development."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((certificate) => (
            <CertificationCard
              key={certificate.id}
              certification={certificate}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}