export interface Resume {
  title: string;
  subtitle: string;

  summary: string[];

  pdf: string;

  stats: { label: string; value: string }[];
}
