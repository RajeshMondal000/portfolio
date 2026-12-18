import Section from "../../components/layout/Section";
import { Container } from "../../components/ui";
import { SECTION_IDS } from "../../constants/sections";
import { contact } from "../../data/contact";
import { socialLinks } from "../../data/social";
import ContactTerminal from "./ContactTerminal";
import UplinkMap from "./UplinkMap";
import "./contact.css";

export default function ContactSection() {
  const email = contact.info.find((item) => item.title === "Email")?.value ?? "";
  return (
    <Section id={SECTION_IDS.contact} label="Contact">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="min-w-0 pt-10 lg:pt-12">
            <h2 className="text-4xl font-bold text-white drop-shadow-[0_0_20px_rgba(103,232,249,.4)] sm:text-5xl">
              {contact.title}
            </h2>
            <p className="mt-3 max-w-[30rem] leading-7 text-slate-100">{contact.subtitle}</p>

            <div className="mt-6 max-w-[44rem] pt-4">
              <UplinkMap />
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {socialLinks.map((social) => social.name === "Email" ? (
                <a
                  key={social.name}
                  href={`mailto:${email}`}
                  className="btn-secondary rounded-md px-3 py-1.5 text-sm"
                >
                  {social.name}
                </a>
              ) : (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="btn-secondary rounded-md px-3 py-1.5 text-sm"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          <ContactTerminal />
        </div>
      </Container>
    </Section>
  );
}
