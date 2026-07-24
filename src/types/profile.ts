export interface Hero {
  greeting: string;

  name: string;

  title: string;

  subtitle: string;

  description: string;
}

export interface Contact {
  email: string;

  location: string;
}

export interface Assets {
  profileImage: string;

  resume: string;
}

export interface HeroButton {
  text: string;

  link: string;
}

export interface Stats {
  label: string;

  value: string;
}

export interface Profile {
  hero: Hero;

  contact: Contact;

  assets: Assets;

  buttons: {
    projects: HeroButton;

    resume: HeroButton;
  };

  stats: Stats[];
}