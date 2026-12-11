import { chapters, getLesson } from "@/content/curriculum";
import { LessonView } from "@/components/LessonView";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export function generateStaticParams() {
  return chapters.flatMap((c) =>
    c.modules.flatMap((m) => m.lessons.map((l) => ({ slug: c.slug, lesson: l.slug }))),
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string; lesson: string }> }): Promise<Metadata> {
  const { slug, lesson } = await params;
  const found = getLesson(slug, lesson);
  if (!found) return {};
  return { title: found.lesson.title.ar, description: found.lesson.summary.ar };
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string; lesson: string }> }) {
  const { slug, lesson } = await params;
  const found = getLesson(slug, lesson);
  if (!found) notFound();
  return <LessonView chapter={found.chapter} module={found.module} lesson={found.lesson} />;
}
