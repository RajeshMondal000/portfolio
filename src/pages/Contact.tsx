import {
  ContactForm,
  ContactHero,
  ContactInfo,
  SocialLinks,
} from "../components/contact";

export default function Contact() {
  return (
    <div className="space-y-28 py-20">
      <ContactHero />

      <ContactInfo />

      <ContactForm />

      <SocialLinks />
    </div>
  );
}
