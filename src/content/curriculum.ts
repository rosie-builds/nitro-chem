import { chaptersA } from "./chapters-a";
import { chaptersB } from "./chapters-b";
import { chaptersC } from "./chapters-c";
import type { Chapter, Lesson } from "./types";

export const chapters: Chapter[] = [...chaptersA, ...chaptersB, ...chaptersC];

export type FlatLesson = Lesson & {
  chapterId: string;
  chapterSlug: string;
  moduleId: string;
  index: number;
  chapterTitle: Lesson["title"];
};

export const allLessons: FlatLesson[] = chapters.flatMap((c) => {
  const flat = c.modules.flatMap((m) => m.lessons.map((l) => ({ l, m })));
  return flat.map(({ l, m }, i) => ({
    ...l,
    chapterId: c.id,
    chapterSlug: c.slug,
    moduleId: m.id,
    index: i,
    chapterTitle: c.title,
  }));
});

export const lessonCount = allLessons.length;
export const freeCount = allLessons.filter((l) => l.free).length;
export const totalMinutes = allLessons.reduce((s, l) => s + l.minutes, 0);
export const totalHours = Math.round((totalMinutes / 60) * 10) / 10;

export function getChapter(slug: string) {
  return chapters.find((c) => c.slug === slug);
}

export function getLesson(chapterSlug: string, lessonSlug: string) {
  const ch = getChapter(chapterSlug);
  if (!ch) return undefined;
  for (const m of ch.modules) {
    const found = m.lessons.find((l) => l.slug === lessonSlug);
    if (found) return { chapter: ch, module: m, lesson: found };
  }
  return undefined;
}

export function chapterMinutes(c: Chapter) {
  return c.modules.flatMap((m) => m.lessons).reduce((s, l) => s + l.minutes, 0);
}

export function chapterLessons(c: Chapter) {
  return c.modules.flatMap((m) => m.lessons);
}
