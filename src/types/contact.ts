export interface ContactInfo {
  title: string;
  value: string;
  href?: string;
}

export interface Contact {
  title: string;
  subtitle: string;
  info: ContactInfo[];
}
