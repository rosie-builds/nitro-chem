"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { IconArrow } from "@/components/Icons";

export default function OfflinePage() {
  const { lang } = useLang();
  const ar = lang === "ar";
  return (
    <div className="wrap">
      <div className="center-page">
        <div>
          <span className="eyebrow">
            <span className="dot" />
            {ar ? "بدون اتصال" : "Offline"}
          </span>
          <h1 style={{ marginTop: 16, fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>{ar ? "إنت أوفلاين دلوقتي" : "You are offline"}</h1>
          <p>
            {ar
              ? "الصفحة دي محفوظة على جهازك، لكن الصفحة اللي طلبتها محتاجة نت. جرّب ترجع للرئيسية أو الكورسات اللي زرتها قبل كده."
              : "This page is cached on your device, but the page you asked for needs a connection. Try the home page or a course you visited earlier."}
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/" className="btn btn-primary">
              {ar ? "الرئيسية" : "Home"} <IconArrow size={16} />
            </Link>
            <Link href="/courses" className="btn btn-ghost">
              {ar ? "الكورسات" : "Courses"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
