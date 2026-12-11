import { chapters, getChapter } from "@/content/curriculum";
import { QuizPageView } from "@/components/QuizPageView";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) return {};
  return { title: chapter.quiz.title.ar };
}

export default async function QuizPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) notFound();
  return <QuizPageView chapter={chapter} />;
}
