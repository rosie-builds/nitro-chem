"use client";

import Link from "next/link";
import type { Chapter, Lesson, Module } from "@/content/types";
import { chapterLessons } from "@/content/curriculum";
import { useLang } from "@/lib/i18n";
import { IconArrow, IconCheck, IconClock, IconTarget } from "./Icons";

export function LessonView({ chapter, module, lesson }: { chapter: Chapter; module: Module; lesson: Lesson }) {
  const { t, lang } = useLang();
  const all = chapterLessons(chapter);
  const i = all.findIndex((l) => l.id === lesson.id);
  const prev = i > 0 ? all[i - 1] : null;
  const next = i < all.length - 1 ? all[i + 1] : null;

  return (
    <div className="wrap" style={{ paddingBottom: 70 }}>
      <div className="crumbs" style={{ paddingTop: 26 }}>
        <Link href="/courses">{lang === "ar" ? "الكورسات" : "Courses"}</Link>
        <span>/</span>
        <Link href={`/courses/${chapter.slug}`}>{t(chapter.title)}</Link>
        <span>/</span>
        <span>{t(module.title)}</span>
      </div>

      <div className="layout-2">
        <div>
          <section className="player">
            <span className="eyebrow">
              <span className="dot" />
              {lang === "ar" ? `الدرس ${i + 1} من ${all.length}` : `Lesson ${i + 1} of ${all.length}`}
            </span>
            <h1>{t(lesson.title)}</h1>
            <div className="meta">
              <span>
                <IconClock size={13} /> {lesson.minutes} {lang === "ar" ? "دقيقة" : "minutes"}
              </span>
              <span>
                {lang === "ar" ? "الوحدة: " : "Unit: "}
                {t(module.title)}
              </span>
              {lesson.free && <span>{lang === "ar" ? "درس مجاني" : "Free lesson"}</span>}
            </div>

            <p className="player-lead">{t(lesson.summary)}</p>
          </section>

          <section className="lesson-body">
            <h2>{lang === "ar" ? "هتفهم إيه في الدرس ده" : "What this lesson covers"}</h2>
            <p style={{ color: "var(--muted)", marginBottom: 18 }}>{t(lesson.summary)}</p>
            <ul className="point-list">
              {lesson.points.map((p, idx) => (
                <li key={idx}>
                  <span className="tick">
                    <IconCheck size={12} />
                  </span>
                  {t(p)}
                </li>
              ))}
            </ul>

            <div className="lesson-nav">
              {prev ? (
                <Link href={`/courses/${chapter.slug}/${prev.slug}`} className="btn btn-ghost">
                  <IconArrow size={16} /> {lang === "ar" ? "الدرس السابق" : "Previous lesson"}
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link href={`/courses/${chapter.slug}/${next.slug}`} className="btn btn-primary">
                  {lang === "ar" ? "الدرس التالي" : "Next lesson"}
                  <IconArrow size={16} style={{ transform: lang === "ar" ? "rotate(180deg)" : "none" }} />
                </Link>
              ) : (
                <Link href={`/quiz/${chapter.slug}`} className="btn btn-primary">
                  {lang === "ar" ? "اختبر نفسك في الباب" : "Take the chapter quiz"}
                  <IconTarget size={16} />
                </Link>
              )}
            </div>
          </section>
        </div>

        <aside>
          <div className="side-card">
            <h3>{t(module.title)}</h3>
            <div className="rows">
              {module.lessons.map((l) => (
                <Link
                  key={l.id}
                  href={`/courses/${chapter.slug}/${l.slug}`}
                  className="side-row"
                  style={{ color: l.id === lesson.id ? "var(--blue-700)" : "var(--muted)", fontWeight: l.id === lesson.id ? 700 : 500 }}
                >
                  <span>{t(l.title)}</span>
                  <strong>{l.minutes}′</strong>
                </Link>
              ))}
            </div>
            <Link href={`/quiz/${chapter.slug}`} className="btn btn-ghost">
              <IconTarget size={16} /> {lang === "ar" ? "اختبار الباب" : "Chapter quiz"}
            </Link>
            <p className="side-note">
              {lang === "ar"
                ? "الدرس ده جزء من وحدة كاملة — تقدر تمشي بالترتيب أو تختار درس معيّن."
                : "This lesson belongs to a full unit - work through it in order or jump to one lesson."}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
