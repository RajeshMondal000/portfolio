import Section from "../../components/layout/Section";
import { Container } from "../../components/ui";
import { SECTION_IDS } from "../../constants/sections";
import { contact } from "../../data/contact";
import { socialLinks } from "../../data/social";
import ContactTerminal from "./ContactTerminal";
import UplinkMap from "./UplinkMap";
import "./contact.css";

export default function ContactSection() {
  return (
    <Section id={SECTION_IDS.contact} label="Contact">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="min-w-0">
            <p className="uplink-tag">UPLINK // CONTACT<span className="uplink-cursor">_</span></p>
            <p className="mt-1 font-mono text-[10px] tracking-widest text-cyan-200/70">[ FREQ // SUBSPACE LINK ]</p>

            <h2 className="mt-5 text-4xl font-bold text-white drop-shadow-[0_0_20px_rgba(103,232,249,.4)] sm:text-5xl">
              {contact.title}
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-slate-100">{contact.subtitle}</p>

            <div className="mt-6 max-w-[40rem]">
              <UplinkMap />
            </div>

            <div className="mt-4 flex flex-wrap gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={`uplink-btn ${index === 2 ? "uplink-btn--violet" : ""}`}
                >
                  <span>{social.name}</span>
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
