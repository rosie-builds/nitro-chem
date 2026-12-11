"use client";

import { useState } from "react";
import { faq } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { IconPlus } from "./Icons";

export function Faq() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {faq.map((item, i) => (
        <div key={i} className="faq-item" data-open={open === i}>
          <button type="button" className="faq-q" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
            {t(item.q)}
            <span className="plus">
              <IconPlus size={17} />
            </span>
          </button>
          {open === i && <div className="faq-a">{t(item.a)}</div>}
        </div>
      ))}
    </div>
  );
}
