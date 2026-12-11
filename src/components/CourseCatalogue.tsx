"use client";

import { useMemo, useState } from "react";
import { chapters } from "@/content/curriculum";
import { useLang } from "@/lib/i18n";
import { ChapterCard } from "./ChapterCard";
import { IconSearch } from "./Icons";

export function CourseCatalogue() {
  const { t, lang } = useLang();
  const [active, setActive] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filters = [
    { id: "all", label: lang === "ar" ? "كل الأبواب" : "All chapters" },
    ...chapters.map((c) => ({ id: c.slug, label: t(c.title) })),
    { id: "free", label: lang === "ar" ? "فيه دروس مجانية" : "Has free lessons" },
  ];

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return chapters.filter((c) => {
      const lessons = c.modules.flatMap((m) => m.lessons);
      const matchesFilter =
        active === "all" ? true : active === "free" ? lessons.some((l) => l.free) : c.slug === active;
      if (!matchesFilter) return false;
      if (!q) return true;
      const haystack = [
        c.title.ar,
        c.title.en,
        c.kicker.ar,
        c.kicker.en,
        c.blurb.ar,
        c.blurb.en,
        ...lessons.flatMap((l) => [l.title.ar, l.title.en]),
        ...c.modules.flatMap((m) => [m.title.ar, m.title.en]),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [active, query]);

  return (
    <>
      <div className="filters">
        {filters.map((f) => (
          <button key={f.id} type="button" className="chip" data-active={active === f.id} onClick={() => setActive(f.id)}>
            {f.label}
          </button>
        ))}
        <label className="search-box">
          <IconSearch size={16} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === "ar" ? "دوّر على درس أو باب…" : "Search a lesson or chapter…"}
            aria-label={lang === "ar" ? "بحث في الكورسات" : "Search the courses"}
          />
        </label>
      </div>

      {list.length === 0 ? (
        <div className="empty-state">
          {lang === "ar"
            ? "مفيش نتايج للبحث ده. جرّب كلمة تانية أو ارجع لكل الأبواب."
            : "No matches for that search. Try another word or go back to all chapters."}
        </div>
      ) : (
        <div className="cards-3">
          {list.map((c) => (
            <ChapterCard key={c.id} chapter={c} />
          ))}
        </div>
      )}
    </>
  );
}
