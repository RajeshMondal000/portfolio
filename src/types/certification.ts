export interface Certification {
  id: number;

  title: string;

  issuer: string;

  year: string;

  image: string;

  credentialUrl?: string;

  skills?: string[];
}