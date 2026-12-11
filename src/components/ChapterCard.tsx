"use client";

import Link from "next/link";
import type { Chapter } from "@/content/types";
import { chapterLessons, chapterMinutes } from "@/content/curriculum";
import { useLang } from "@/lib/i18n";
import { glyphs, IconArrow, IconBook, IconClock } from "./Icons";

export function ChapterCard({ chapter }: { chapter: Chapter }) {
  const { t, lang } = useLang();
  const lessons = chapterLessons(chapter);
  const Glyph = glyphs[chapter.glyph] ?? glyphs.hex;
  const free = lessons.filter((l) => l.free).length;

  return (
    <Link href={`/courses/${chapter.slug}`} className={`chapter-card tone-${chapter.tone}`}>
      <div className="top">
        <span className="chapter-glyph">
          <Glyph size={26} />
        </span>
        <span className="chapter-num">
          {lang === "ar" ? `الباب ${chapter.order}` : `Chapter ${chapter.order}`}
        </span>
      </div>
      <span className="kicker">{t(chapter.kicker)}</span>
      <h3>{t(chapter.title)}</h3>
      <p className="blurb">{t(chapter.blurb)}</p>
      <div className="chapter-meta">
        <span className="pill">
          <IconBook size={13} /> {lessons.length} {lang === "ar" ? "درس" : "lessons"}
        </span>
        <span className="pill">
          <IconClock size={13} /> {chapterMinutes(chapter)} {lang === "ar" ? "دقيقة" : "min"}
        </span>
        {free > 0 && (
          <span className="pill green">
            {free} {lang === "ar" ? "درس مجاني" : "free"}
          </span>
        )}
      </div>
      <span className="link-arrow">
        {lang === "ar" ? "افتح الباب" : "Open chapter"} <IconArrow size={16} />
      </span>
    </Link>
  );
}
