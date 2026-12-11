"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { IconArrow } from "@/components/Icons";

export default function NotFound() {
  const { lang } = useLang();
  const ar = lang === "ar";
  return (
    <div className="wrap">
      <div className="center-page">
        <div>
          <span className="eyebrow">
            <span className="dot" />
            404
          </span>
          <h1 style={{ marginTop: 14 }}>404</h1>
          <p>
            {ar
              ? "الصفحة دي مش موجودة. يمكن الرابط اتكتب غلط أو الصفحة اتنقلت."
              : "This page does not exist. The link may be mistyped, or the page moved."}
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/" className="btn btn-primary">
              {ar ? "ارجع للرئيسية" : "Back to home"} <IconArrow size={16} />
            </Link>
            <Link href="/courses" className="btn btn-ghost">
              {ar ? "شوف الأبواب" : "Browse chapters"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
