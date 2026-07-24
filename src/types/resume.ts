export interface ResumeStat {
  label: string;
  value: string;
}

export interface Resume {
  title: string;
  subtitle: string;

  summary: string[];

  pdf: string;

  stats: ResumeStat[];
}