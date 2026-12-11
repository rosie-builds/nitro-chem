"use client";

import Link from "next/link";
import type { Chapter } from "@/content/types";
import { useLang } from "@/lib/i18n";
import { Quiz } from "./Quiz";
import { IconArrow } from "./Icons";

export function QuizPageView({ chapter }: { chapter: Chapter }) {
  const { t, lang } = useLang();
  return (
    <div className="wrap" style={{ paddingBottom: 70 }}>
      <div className="crumbs" style={{ paddingTop: 26 }}>
        <Link href="/courses">{lang === "ar" ? "الكورسات" : "Courses"}</Link>
        <span>/</span>
        <Link href={`/courses/${chapter.slug}`}>{t(chapter.title)}</Link>
        <span>/</span>
        <span>{lang === "ar" ? "اختبار" : "Quiz"}</span>
      </div>

      <header style={{ marginBottom: 24 }}>
        <span className="eyebrow">
          <span className="dot" />
          {lang === "ar" ? `${chapter.quiz.questions.length} أسئلة — تصحيح فوري` : `${chapter.quiz.questions.length} questions - instant marking`}
        </span>
        <h1 style={{ marginTop: 14, fontSize: "clamp(1.7rem, 3.2vw, 2.3rem)" }}>{t(chapter.quiz.title)}</h1>
        <p style={{ color: "var(--muted)", marginTop: 10 }}>
          {lang === "ar"
            ? "اختار إجابة واحدة لكل سؤال، وهتشوف التفسير فورًا، والدرجة في الآخر."
            : "Pick one answer per question, see the explanation straight away, and your score at the end."}
        </p>
      </header>

      <Quiz chapter={chapter} />

      <p style={{ marginTop: 22 }}>
        <Link href={`/courses/${chapter.slug}`} className="link-arrow">
          <IconArrow size={16} /> {lang === "ar" ? "ارجع لدروس الباب" : "Back to the chapter lessons"}
        </Link>
      </p>
    </div>
  );
}
