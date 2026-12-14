import Section from "../../components/layout/Section";
import { Container } from "../../components/ui";
import { SECTION_IDS } from "../../constants/sections";
import { contact } from "../../data/contact";
import { socialLinks } from "../../data/social";
import ContactForm from "./ContactForm";

const link = "font-semibold text-[var(--secondary)] underline underline-offset-4";

export default function ContactSection() {
  return (
    <Section id={SECTION_IDS.contact} label="Contact">
      <Container>
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="text-4xl font-bold sm:text-5xl">{contact.title}</h2>
            <p className="mt-3 max-w-lg leading-7 text-[var(--muted)]">{contact.subtitle}</p>
            <dl className="mt-5 grid grid-cols-2 gap-3">
              {contact.info.map((item) => (
                <div key={item.title}>
                  <dt className="text-sm text-[var(--muted)]">{item.title}</dt>
                  <dd className="font-semibold break-words">
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className={link}>{item.value}</a>
                    ) : item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap gap-6">
              {socialLinks.map((social) => (
                <a key={social.name} href={social.url} target={social.url.startsWith("https") ? "_blank" : undefined} rel="noopener noreferrer" className={link}>
                  {social.name}
                </a>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </Container>
    </Section>
  );
}
