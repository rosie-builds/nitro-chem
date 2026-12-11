"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { PricingTable } from "@/components/PricingTable";
import { Reveal } from "@/components/Reveal";
import { IconArrow, IconCheck } from "@/components/Icons";

const included = [
  { ar: "كل درس فيه نقاط شرح مرتبة وترتيب خطوات واضح", en: "Every lesson has ordered key points and a clear sequence of steps" },
  { ar: "اختبار لكل باب بدرجة فورية وتفسير لكل سؤال", en: "A quiz per chapter with instant scoring and an explanation per question" },
  { ar: "ملخص مكتوب لكل درس", en: "A written summary for every lesson" },
  { ar: "تطبيق ويب مثبت يفتح من غير نت", en: "An installable web app that opens offline" },
];

export default function PricingPage() {
  const { lang } = useLang();

  return (
    <div className="wrap" style={{ paddingBottom: 70 }}>
      <header className="page-head" style={{ textAlign: "center", maxWidth: 760, marginInline: "auto" }}>
        <Reveal>
          <span className="eyebrow">
            <span className="dot" />
            {lang === "ar" ? "خطط الاشتراك" : "Subscription plans"}
          </span>
          <h1 style={{ marginTop: 16 }}>{lang === "ar" ? "اختار الخطة اللي على مقاسك" : "Pick the plan that fits"}</h1>
          <p style={{ marginInline: "auto" }}>
            {lang === "ar"
              ? "باب واحد لو محتاج تقوّي باب معيّن، أو الترم كامل لو ماشي على المنهج بالترتيب. الأسعار دي بيانات تجريبية للعرض."
              : "One chapter if a single topic is holding you back, or the full term if you are working through the syllabus in order. These prices are sample data."}
          </p>
        </Reveal>
      </header>

      <PricingTable />

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="section-head start" style={{ maxWidth: 640 }}>
          <h2 style={{ fontSize: "clamp(1.4rem, 2.6vw, 1.9rem)" }}>{lang === "ar" ? "كل الخطط فيها" : "Every plan includes"}</h2>
        </div>
        <ul style={{ display: "grid", gap: 14, maxWidth: 760 }}>
          {included.map((item, i) => (
            <li key={i} style={{ display: "flex", gap: 11, alignItems: "flex-start", color: "var(--ink-2)", fontSize: 15.5 }}>
              <span className="tick" style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--green-soft)", color: "#059669", display: "grid", placeItems: "center", flex: "none", marginTop: 4 }}>
                <IconCheck size={12} />
              </span>
              {lang === "ar" ? item.ar : item.en}
            </li>
          ))}
        </ul>

        <Link href="/contact" className="btn btn-primary" style={{ marginTop: 28 }}>
          {lang === "ar" ? "احجز حصة تجريبية مجانية" : "Book a free trial session"} <IconArrow size={17} />
        </Link>
      </section>
    </div>
  );
}
