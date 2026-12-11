export type Bi = { ar: string; en: string };

export type Lesson = {
  id: string;
  slug: string;
  title: Bi;
  minutes: number;
  free?: boolean;
  summary: Bi;
  points: Bi[];
};

export type Module = {
  id: string;
  title: Bi;
  lessons: Lesson[];
};

export type Question = {
  id: string;
  q: Bi;
  options: Bi[];
  correct: number;
  explain: Bi;
};

export type Chapter = {
  id: string;
  slug: string;
  order: number;
  title: Bi;
  kicker: Bi;
  blurb: Bi;
  level: Bi;
  tone: "blue" | "sky" | "teal" | "violet" | "amber" | "green";
  glyph: string;
  modules: Module[];
  quiz: { title: Bi; minutes: number; questions: Question[] };
};
