import { contact } from "../../data/contact";

import {
  Container,
  SectionHeader,
} from "../../components/ui";

export default function ContactHero() {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="CONTACT"
          title={contact.title}
          description={contact.subtitle}
        />
      </Container>
    </section>
  );
}