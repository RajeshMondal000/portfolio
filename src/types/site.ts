export interface SiteSection {
  badge: string;

  title: string;
}

export interface Site {
  home: {
    hero: string;

    about: string;

    projects: string;

    skills: string;
  };

  sections: {
    about: SiteSection;

    projects: SiteSection;

    skills: SiteSection;

    contact: SiteSection;
  };
}