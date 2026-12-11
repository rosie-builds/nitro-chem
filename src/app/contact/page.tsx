"use client";

import { contact } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { IconClock, IconHeadphones, IconMail, IconPin } from "@/components/Icons";

export default function ContactPage() {
  const { lang } = useLang();
  const ar = lang === "ar";

  return (
    <div className="wrap" style={{ paddingBottom: 70 }}>
      <header className="page-head">
        <Reveal>
          <span className="eyebrow">
            <span className="dot" />
            {ar ? "تواصل وحجز" : "Contact and booking"}
          </span>
          <h1 style={{ marginTop: 16 }}>{ar ? contact.title.ar : contact.title.en}</h1>
          <p>{ar ? contact.body.ar : contact.body.en}</p>
        </Reveal>
      </header>

      <div className="contact-grid">
        <Reveal>
          <ContactForm />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="info-card">
            <h3>{ar ? "تفاصيل الحجز" : "Booking details"}</h3>
            <p style={{ fontSize: 14, color: "var(--muted)" }}>
              {ar
                ? "الحصة التجريبية ٤٥ دقيقة، بتبدأ بمراجعة سريعة لمستواك وبعدها نتفق على خطة."
                : "The trial session runs 45 minutes: a quick review of where you are, then a plan we agree on."}
            </p>

            <div className="info-row">
              <span className="ic">
                <IconClock size={16} />
              </span>
              <div>
                <span>{ar ? "المواعيد" : "Hours"}</span>
                {ar ? contact.hours.ar : contact.hours.en}
              </div>
            </div>

            <div className="info-row">
              <span className="ic">
                <IconHeadphones size={16} />
              </span>
              <div>
                <span>{ar ? "طريقة الحصة" : "Format"}</span>
                {ar ? "أونلاين، ٤٥ دقيقة، مع تسجيل للمراجعة" : "Online, 45 minutes, recorded for review"}
              </div>
            </div>

            <div className="info-row">
              <span className="ic">
                <IconMail size={16} />
              </span>
              <div>
                <span>{ar ? "الرد" : "Reply time"}</span>
                {ar ? "بنرد في نفس اليوم غالبًا" : "Usually answered the same day"}
              </div>
            </div>

            <div className="info-row">
              <span className="ic">
                <IconPin size={16} />
              </span>
              <div>
                <span>{ar ? "المكان" : "Where"}</span>
                {ar ? "أونلاين — من أي مكان في مصر" : "Online - from anywhere in Egypt"}
              </div>
            </div>

            <p className="demo-note" style={{ marginTop: 22 }}>
              {ar
                ? "النموذج ده تجريبي: البيانات مابتروحش لأي مكان ومفيش أي إرسال حقيقي في النسخة دي."
                : "This form is a demo: nothing is sent anywhere in this build."}
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
