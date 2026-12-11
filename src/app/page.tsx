"use client";

import Link from "next/link";
import { chapters } from "@/content/curriculum";
import { brand, hero, stats, testimonials, whyUs } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { Reveal } from "@/components/Reveal";
import { ChapterCard } from "@/components/ChapterCard";
import { Faq } from "@/components/Faq";
import { IconArrow, IconCheck, IconQuote, IconSpark, IconTarget } from "@/components/Icons";

export default function HomePage() {
  const { t, lang } = useLang();

  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="blob blob-a" />
          <span className="blob blob-b" />
          <span className="blob blob-c" />
        </div>

        <div className="wrap">
          <div className="hero-grid">
            <div>
              <Reveal>
                <span className="eyebrow">
                  <span className="dot" />
                  {t(hero.badge)}
                </span>
              </Reveal>

              <Reveal delay={0.05}>
                <h1>
                  {t(hero.title1)} <span className="hl">{t(hero.title2)}</span> {t(hero.title3)}
                </h1>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="lead">{t(hero.body)}</p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="hero-actions">
                  <Link href={`/courses/${chapters[0].slug}`} className="btn btn-primary">
                    {t(hero.primary)} <IconArrow size={17} />
                  </Link>
                  <Link href="/courses" className="btn btn-ghost">
                    {t(hero.secondary)}
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="hero-note">
                  <span className="tick">
                    <IconCheck size={12} />
                  </span>
                  {t(hero.note)}
                </p>
              </Reveal>

              <Reveal delay={0.25}>
                <div className="hero-stats">
                  {stats.map((s, i) => (
                    <div key={i}>
                      <div className="stat-value">{s.value}</div>
                      <div className="stat-label">{t(s.label)}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="hero-visual">
              <div className="hero-card">
                <div className="hero-frame">
                  <div className="hero-portrait">
                    <img
                      src={asset("/images/teacher.jpg")}
                      alt={lang === "ar" ? "محمد نايترو" : "Mohamed Nitro"}
                      width={880}
                      height={968}
                      loading="eager"
                    />
                    <div className="hero-portrait-tag">
                      <strong>{t(brand.teacher)}</strong>
                      <span>{lang === "ar" ? "مدرس كيمياء — ثانوية عامة" : "Chemistry teacher - Thanaweya Amma"}</span>
                    </div>
                  </div>
                </div>

                <div className="hero-side-note">
                  <span className="chapter-glyph" style={{ width: 44, height: 44, borderRadius: 14 }}>
                    <IconCheck size={20} />
                  </span>
                  <div>
                    <strong>{lang === "ar" ? "المنهج كامل في مكان واحد" : "The whole syllabus in one place"}</strong>
                    <p>
                      {lang === "ar"
                        ? "ستة أبواب بالترتيب اللي بيبني كل باب على اللي قبله، من ذرة الكربون للمعايرة."
                        : "Six chapters in the order that builds one on the next, from the carbon atom to titration."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="float-chip chip-a">
                <span className="ic">
                  <IconTarget size={16} />
                </span>
                {lang === "ar" ? "اختبار بدرجة فورية" : "Instant-score quizzes"}
              </div>
              <div className="float-chip chip-b">
                <span className="ic">
                  <IconSpark size={16} />
                </span>
                {lang === "ar" ? "٣٧ درس مرتب" : "37 lessons in order"}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- blue band ---------- */}
      <section className="band">
        <span className="band-deco" aria-hidden="true" />
        <div className="wrap">
          <div className="band-inner">
            <div>
              <h2>{lang === "ar" ? "ابدأ من الباب اللي واقف قدامك" : "Start from the chapter in front of you"}</h2>
              <p>
                {lang === "ar"
                  ? "ستة أبواب مرتبة بالترتيب اللي بيبني كل واحد فيه على اللي قبله. مش لازم تبدأ من الأول لو مش محتاجه — كل باب مستقل ومتكامل."
                  : "Six chapters in the order that builds one on the next. You do not have to start at the beginning - each chapter stands on its own."}
              </p>
            </div>
            <Link href="/courses" className="btn btn-ghost">
              {lang === "ar" ? "شوف كل الأبواب" : "See all chapters"} <IconArrow size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- chapters ---------- */}
      <section className="section" id="chapters">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">
              <span className="dot" />
              {lang === "ar" ? "المنهج كامل" : "The full syllabus"}
            </span>
            <h2>
              {lang === "ar" ? (
                <>
                  الأبواب الستة <span className="hl">بترتيبها الصح</span>
                </>
              ) : (
                <>
                  The six chapters, <span className="hl">in the right order</span>
                </>
              )}
            </h2>
            <p>
              {lang === "ar"
                ? "كل باب فيه وحدات، وكل وحدة فيها دروس بمدتها، وأول درس في كل باب مفتوح مجانًا."
                : "Every chapter has units, every unit has lessons with their durations, and the first lesson of each chapter is free."}
            </p>
          </Reveal>

          <div className="cards-3">
            {chapters.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.04}>
                <ChapterCard chapter={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- why us ---------- */}
      <section className="section" style={{ background: "linear-gradient(180deg, #fff 0%, #f7fbff 100%)", borderBlock: "1px solid var(--line)" }}>
        <span className="dot-grid" style={{ top: 40, insetInlineStart: 30 }} aria-hidden="true" />
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">
              <span className="dot" />
              {lang === "ar" ? "طريقة الشرح" : "How it works"}
            </span>
            <h2>
              {lang === "ar" ? (
                <>
                  إزاي <span className="hl">بتستفيد</span> من المنصة
                </>
              ) : (
                <>
                  What you <span className="hl">actually get</span>
                </>
              )}
            </h2>
            <p>
              {lang === "ar"
                ? "أربع خطوات بتخلي المذاكرة أقصر وأوضح، بدل ما تتنقل بين عشر مصادر."
                : "Four steps that make studying shorter and clearer instead of jumping between ten sources."}
            </p>
          </Reveal>

          <div className="steps">
            {whyUs.map((w, i) => (
              <Reveal key={i} className="step" delay={i * 0.06}>
                <div className="step-dot">
                  <span style={{ fontWeight: 800, fontFamily: "var(--font-display-ar), var(--font-display-lat), sans-serif" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3>{t(w.title)}</h3>
                <p>{t(w.body)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- testimonials ---------- */}
      <section className="section">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">
              <span className="dot" />
              {lang === "ar" ? "آراء نموذجية" : "Sample feedback"}
            </span>
            <h2>
              {lang === "ar" ? (
                <>
                  كلام من <span className="hl">طلبة زي حالك</span>
                </>
              ) : (
                <>
                  Words from <span className="hl">students like you</span>
                </>
              )}
            </h2>
            <p>
              {lang === "ar"
                ? "الآراء والأرقام في النسخة دي بيانات نموذجية للعرض، مش شهادات حقيقية."
                : "The quotes and numbers in this build are sample data for the demo, not real testimonials."}
            </p>
          </Reveal>

          <div className="cards-3">
            {testimonials.map((item, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="quote-card">
                  <span className="quote-mark">
                    <IconQuote size={28} />
                  </span>
                  <p>{t(item.quote)}</p>
                  <div className="quote-who">
                    <span className="avatar">{item.name.slice(0, 2)}</span>
                    <div>
                      <strong>{item.name}</strong>
                      <span>{t(item.grade)}</span>
                    </div>
                  </div>
                  <span className="pill blue" style={{ alignSelf: "flex-start" }}>
                    {t(item.score)}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- faq ---------- */}
      <section className="section section-tight" style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">
              <span className="dot" />
              {lang === "ar" ? "أسئلة متكررة" : "Questions"}
            </span>
            <h2>{lang === "ar" ? "اللي بيتسأل أكتر" : "What students ask first"}</h2>
          </Reveal>
          <Faq />
        </div>
      </section>

      {/* ---------- closing band ---------- */}
      <section className="band" style={{ marginTop: 30 }}>
        <span className="band-deco" aria-hidden="true" />
        <div className="wrap">
          <div className="band-inner">
            <div>
              <h2>{lang === "ar" ? "ابدأ بأول درس مجانًا" : "Start with a free first lesson"}</h2>
              <p>
                {lang === "ar"
                  ? "الباب الأول كامل مفتوح للتجربة، ومعاه اختبار بدرجة فورية وتفسير لكل إجابة. لو حسيت إن الأسلوب مناسب، كمّل."
                  : "The first chapter is open to try, with a quiz that scores instantly and explains every answer. If the style fits, carry on."}
              </p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href={`/courses/${chapters[0].slug}`} className="btn btn-ghost">
                {lang === "ar" ? "افتح الباب الأول" : "Open chapter one"} <IconArrow size={17} />
              </Link>
              <Link href="/pricing" className="btn" style={{ background: "rgba(255,255,255,0.16)", color: "#fff", border: "1px solid rgba(255,255,255,0.35)" }}>
                {lang === "ar" ? "شوف الخطط" : "See plans"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
