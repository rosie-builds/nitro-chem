"use client";

import { useState } from "react";
import Link from "next/link";
import { plans, pricingNote } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { IconCheck } from "./Icons";

export function PricingTable() {
  const { t, lang } = useLang();
  const [cycle, setCycle] = useState<"term" | "monthly">("term");

  return (
    <>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 34 }}>
        <div className="toggle" role="group" aria-label={lang === "ar" ? "مدة الاشتراك" : "Billing period"}>
          <button type="button" data-active={cycle === "term"} onClick={() => setCycle("term")}>
            {lang === "ar" ? "بالترم" : "Per term"}
          </button>
          <button type="button" data-active={cycle === "monthly"} onClick={() => setCycle("monthly")}>
            {lang === "ar" ? "شهري" : "Monthly"}
          </button>
        </div>
      </div>

      <div className="plans">
        {plans.map((plan) => {
          const price = cycle === "term" ? plan.priceTerm : plan.priceMonthly;
          return (
            <div key={plan.id} className="plan" data-featured={plan.featured ?? false}>
              <span className="tag">{t(plan.tag)}</span>
              <h3>{t(plan.name)}</h3>
              <div className="price">
                <b>{price}</b>
                <span>{lang === "ar" ? "جنيه" : "EGP"}</span>
              </div>
              <p style={{ fontSize: 13, color: "var(--muted)", marginTop: -8 }}>
                {cycle === "term"
                  ? lang === "ar"
                    ? "دفعة واحدة للترم"
                    : "one payment for the term"
                  : lang === "ar"
                    ? "لكل شهر"
                    : "per month"}
              </p>
              <ul>
                {plan.features.map((f, i) => (
                  <li key={i}>
                    <span className="tick">
                      <IconCheck size={12} />
                    </span>
                    {t(f)}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className={plan.featured ? "btn btn-primary" : "btn btn-ghost"}>
                {t(plan.cta)}
              </Link>
            </div>
          );
        })}
      </div>
      <p className="price-note">{t(pricingNote)}</p>
    </>
  );
}
