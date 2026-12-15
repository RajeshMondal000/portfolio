import { Mail, MapPin, Link2 } from "lucide-react";
import Section from "../../components/layout/Section";
import HudFrame from "../../components/HudFrame";
import { Container } from "../../components/ui";
import { SECTION_IDS } from "../../constants/sections";
import { contact } from "../../data/contact";
import { socialLinks } from "../../data/social";
import ContactForm from "./ContactForm";

const link = "font-semibold text-cyan-200 transition-colors hover:text-white";
const iconFor = (title: string) => {
  const t = title.toLowerCase();
  return t.includes("mail") ? Mail : t.includes("location") ? MapPin : Link2;
};

export default function ContactSection() {
  return (
    <Section id={SECTION_IDS.contact} label="Contact">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="text-4xl font-bold text-white drop-shadow-[0_0_20px_rgba(103,232,249,.5)] sm:text-5xl">
              {contact.title}
            </h2>
            <p className="mt-4 max-w-lg leading-7 text-white">{contact.subtitle}</p>

            <HudFrame className="mt-8 grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
              {contact.info.map((item) => {
                const Icon = iconFor(item.title);
                return (
                  <div key={item.title} className={`min-w-0 ${item.title.toLowerCase().includes("mail") ? "sm:col-span-2" : ""}`}>
                    <p className="text-xs text-slate-200">{item.title}</p>
                    <p className="mt-1 flex items-center gap-2 break-all">
                      <Icon size={16} className="shrink-0 text-cyan-300" />
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className={link}>{item.value}</a>
                      ) : (
                        <span className="text-white">{item.value}</span>
                      )}
                    </p>
                  </div>
                );
              })}
            </HudFrame>

            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith("https") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="rounded-md border border-cyan-300/30 bg-cyan-400/10 px-3 py-1.5 text-sm text-cyan-100 transition hover:bg-cyan-400/25"
                >
                  {social.name} ↗
                </a>
              ))}
            </div>
          </div>

          <HudFrame className="p-5 sm:p-6">
            <ContactForm />
          </HudFrame>
        </div>
      </Container>
    </Section>
  );
}
