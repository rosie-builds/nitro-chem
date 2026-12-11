"use client";

import { useState } from "react";
import { chapters } from "@/content/curriculum";
import { contact } from "@/content/site";
import { useLang } from "@/lib/i18n";

export function ContactForm() {
  const { t, lang } = useLang();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", grade: "", chapter: "", message: "" });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  return (
    <form
      className="form-card"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="field-row">
        <div className="field">
          <label htmlFor="cf-name">{t(contact.fields.name)}</label>
          <input id="cf-name" required value={form.name} onChange={set("name")} placeholder={lang === "ar" ? "اسمك الكامل" : "Your full name"} />
        </div>
        <div className="field">
          <label htmlFor="cf-phone">{t(contact.fields.phone)}</label>
          <input id="cf-phone" required inputMode="tel" value={form.phone} onChange={set("phone")} placeholder="01xxxxxxxxx" />
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="cf-grade">{t(contact.fields.grade)}</label>
          <select id="cf-grade" required value={form.grade} onChange={set("grade")}>
            <option value="" disabled>
              {lang === "ar" ? "اختار الصف" : "Choose your grade"}
            </option>
            {contact.grades.map((g, i) => (
              <option key={i} value={t(g)}>
                {t(g)}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="cf-chapter">{t(contact.fields.chapter)}</label>
          <select id="cf-chapter" value={form.chapter} onChange={set("chapter")}>
            <option value="">{lang === "ar" ? "مش متأكد" : "Not sure yet"}</option>
            {chapters.map((c) => (
              <option key={c.id} value={t(c.title)}>
                {t(c.title)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="cf-message">{t(contact.fields.message)}</label>
        <textarea id="cf-message" value={form.message} onChange={set("message")} placeholder={lang === "ar" ? "مثلًا: عايز أحجز حصة تجريبية على الاتزان" : "For example: I would like a trial session on equilibrium"} />
      </div>

      <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
        {t(contact.submit)}
      </button>

      {sent && <p className="form-ok">{t(contact.success)}</p>}
    </form>
  );
}
