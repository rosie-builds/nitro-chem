"use client";

import { chapters, freeCount, lessonCount, totalHours } from "@/content/curriculum";
import { useLang } from "@/lib/i18n";
import { CourseCatalogue } from "@/components/CourseCatalogue";
import { Reveal } from "@/components/Reveal";

export default function CoursesPage() {
  const { lang } = useLang();

  return (
    <div className="wrap">
      <header className="page-head">
        <Reveal>
          <span className="eyebrow">
            <span className="dot" />
            {lang === "ar" ? `${chapters.length} أبواب — ${lessonCount} درس` : `${chapters.length} chapters - ${lessonCount} lessons`}
          </span>
          <h1 style={{ marginTop: 16 }}>{lang === "ar" ? "الكورسات والأبواب" : "Courses and chapters"}</h1>
          <p>
            {lang === "ar"
              ? `المنهج مقسوم لستة أبواب، ${lessonCount} درس، وحوالي ${totalHours} ساعة شرح مرتبة. فلتر بالباب أو دوّر على درس معيّن — وفيه ${freeCount} درس مفتوح مجانًا.`
              : `The syllabus is split into six chapters, ${lessonCount} lessons and roughly ${totalHours} hours of ordered teaching. Filter by chapter or search a lesson - ${freeCount} lessons are open for free.`}
          </p>
        </Reveal>
      </header>

      <CourseCatalogue />

      <div style={{ height: 60 }} />
    </div>
  );
}
