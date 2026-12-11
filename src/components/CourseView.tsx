"use client";

import Link from "next/link";
import { chapterLessons, chapterMinutes } from "@/content/curriculum";
import type { Chapter } from "@/content/types";
import { useLang } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { glyphs, IconArrow, IconBook, IconCheck, IconClock, IconLayers, IconTarget } from "./Icons";

export function CourseView({ chapter }: { chapter: Chapter }) {
  const { t, lang } = useLang();
  const lessons = chapterLessons(chapter);
  const Glyph = glyphs[chapter.glyph] ?? glyphs.hex;
  const minutes = chapterMinutes(chapter);

  return (
    <div className="wrap">
      <header className="course-hero">
        <Link href="/courses" className="back">
          <IconArrow size={15} style={{ transform: lang === "ar" ? "none" : "rotate(180deg)" }} />
          {lang === "ar" ? "كل الأبواب" : "All chapters"}
        </Link>

        <Reveal>
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <span className={`chapter-glyph tone-${chapter.tone}`} style={{ width: 58, height: 58, borderRadius: 18 }}>
              <Glyph size={30} />
            </span>
            <span className="eyebrow">
              <span className="dot" />
              {lang === "ar" ? `الباب ${chapter.order}` : `Chapter ${chapter.order}`} — {t(chapter.level)}
            </span>
          </div>

          <h1 style={{ marginTop: 18 }}>{t(chapter.title)}</h1>
          <p className="blurb">{t(chapter.blurb)}</p>

          <div className="course-meta">
            <span className="pill">
              <IconBook size={13} /> {lessons.length} {lang === "ar" ? "درس" : "lessons"}
            </span>
            <span className="pill">
              <IconLayers size={13} /> {chapter.modules.length} {lang === "ar" ? "وحدات" : "units"}
            </span>
            <span className="pill">
              <IconClock size={13} /> {minutes} {lang === "ar" ? "دقيقة" : "minutes"}
            </span>
            <span className="pill green">
              <IconCheck size={12} /> {lang === "ar" ? "أول درس مجاني" : "first lesson free"}
            </span>
          </div>
        </Reveal>
      </header>

      <div className="layout-2" style={{ marginTop: 34, paddingBottom: 60 }}>
        <div>
          {chapter.modules.map((mod, mi) => (
            <Reveal key={mod.id} delay={mi * 0.04}>
              <section className="module-block">
                <div className="module-head">
                  <span className="module-index">{String(mi + 1).padStart(2, "0")}</span>
                  <h3>{t(mod.title)}</h3>
                  <span className="count">
                    {mod.lessons.length} {lang === "ar" ? "دروس" : "lessons"}
                  </span>
                </div>

                {mod.lessons.map((lesson, li) => {
                  const globalIndex = lessons.findIndex((l) => l.id === lesson.id) + 1;
                  return (
                    <Link key={lesson.id} href={`/courses/${chapter.slug}/${lesson.slug}`} className="lesson-row">
                      <span className="lesson-play">
                        <IconArrow size={16} style={{ transform: lang === "ar" ? "none" : "rotate(180deg)" }} />
                      </span>
                      <div className="body">
                        <p className="title">
                          {globalIndex}. {t(lesson.title)}
                        </p>
                        <p className="sub">{t(lesson.summary)}</p>
                      </div>
                      <div className="end">
                        {lesson.free && <span className="pill green">{lang === "ar" ? "مجاني" : "free"}</span>}
                        <span className="pill">
                          <IconClock size={12} /> {lesson.minutes} {lang === "ar" ? "د" : "min"}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </section>
            </Reveal>
          ))}
        </div>

        <aside>
          <div className="side-card">
            <h3>{lang === "ar" ? "اختبر نفسك في الباب" : "Test yourself on this chapter"}</h3>
            <p style={{ fontSize: 14, color: "var(--muted)", marginTop: 8 }}>
              {lang === "ar"
                ? `${chapter.quiz.questions.length} أسئلة، درجة فورية بعد كل إجابة، وتفسير لكل سؤال.`
                : `${chapter.quiz.questions.length} questions, instant scoring after each answer, and an explanation for every one.`}
            </p>
            <div className="rows">
              <div className="side-row">
                <span>{lang === "ar" ? "عدد الأسئلة" : "Questions"}</span>
                <strong>{chapter.quiz.questions.length}</strong>
              </div>
              <div className="side-row">
                <span>{lang === "ar" ? "الوقت المتوقع" : "Estimated time"}</span>
                <strong>
                  {chapter.quiz.minutes} {lang === "ar" ? "دقيقة" : "min"}
                </strong>
              </div>
              <div className="side-row">
                <span>{lang === "ar" ? "التصحيح" : "Marking"}</span>
                <strong>{lang === "ar" ? "فوري" : "Instant"}</strong>
              </div>
            </div>
            <Link href={`/quiz/${chapter.slug}`} className="btn btn-primary">
              <IconTarget size={16} /> {lang === "ar" ? "ابدأ الاختبار" : "Start the quiz"}
            </Link>
            <p className="side-note">
              {lang === "ar" ? "الاختبار متاح من غير اشتراك في النسخة التجريبية." : "The quiz is open without a subscription in this demo."}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
