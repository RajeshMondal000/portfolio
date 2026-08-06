import {
  ContactForm,
  ContactHero,
  ContactInfo,
  SocialLinks,
} from "../components/contact";

export default function Contact() {
  return (
    <div className="relative z-10 space-y-28">
      <ContactHero />

      <ContactInfo />

      <ContactForm />

      <SocialLinks />
    </div>
  );
}
