"use client";

import Link from "next/link";
import { brand, stats } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { Reveal } from "@/components/Reveal";
import { IconArrow, IconCheck } from "@/components/Icons";

export default function AboutPage() {
  const { lang } = useLang();
  const ar = lang === "ar";

  return (
    <div className="wrap" style={{ paddingBottom: 70 }}>
      <header className="page-head">
        <Reveal>
          <span className="eyebrow">
            <span className="dot" />
            {ar ? "المدرس" : "The teacher"}
          </span>
          <h1 style={{ marginTop: 16 }}>{ar ? "محمد نايترو — الكيمياء بالترتيب" : "Mohamed Nitro - chemistry in order"}</h1>
        </Reveal>
      </header>

      <div className="about-grid">
        <Reveal>
          <figure className="about-photo" style={{ margin: 0 }}>
            <img src={asset("/images/teacher.jpg")} alt={ar ? "محمد نايترو" : "Mohamed Nitro"} width={880} height={968} />
            <figcaption className="caption">
              <strong>{ar ? "محمد نايترو" : "Mohamed Nitro"}</strong>
              <span>{ar ? "مدرس كيمياء — ثانوية عامة" : "Chemistry teacher - Thanaweya Amma"}</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="prose">
            <p>
              {ar
                ? "المنصة دي مبنية على فكرة واحدة: الكيمياء مش مادة تتقرا مرة قبل الامتحان، الكيمياء مادة بتتبني طبقة فوق طبقة. لو الطالب فاته إن الاتزان هو نفس منطق سرعة التفاعل من ناحية تانية، هيفضل يحفظ قواعد ومش هيعرف يستخدمها في مسألة جديدة."
                : "This platform is built on one idea: chemistry is not a subject you read once before an exam, it is built layer on layer. If a student missed that equilibrium is the same reaction-rate logic seen from another side, they end up memorising rules they cannot use on a new problem."}
            </p>
            <p>
              {ar
                ? "عشان كده الترتيب هنا مش عشوائي: العضوية الأول عشان تبني لغة المركبات، وبعدها الاتزان والكهربية والحرارية اللي كلهم بيعتمدوا على نفس الأدوات، وأخيرًا التركيب الذري والمحاليل اللي بيرجعوا يفسروا كل اللي فات من مستوى أصغر."
                : "That is why the order here is deliberate: organic chemistry first to build the language of compounds, then equilibrium, electrochemistry and thermochemistry, which all reuse the same tools, and finally atomic structure and solutions, which explain everything before them at a smaller scale."}
            </p>

            <h2>{ar ? "طريقة الشرح" : "How the teaching works"}</h2>
            <ul>
              {(ar
                ? [
                    "المبدأ الأول قبل أي قاعدة: ليه الحاجة بتحصل، وبعدين إزاي نحسبها.",
                    "ملخص مرتب لنقاط كل درس، ترجع له قبل الامتحان بدل ما تعيد قراءة الباب كله.",
                    "نقاط شرح مرتبة بترتيب الخطوات، مش كلام متصل صعب ترجع له.",
                    "اختبار بعد كل باب بدرجة فورية، وكل إجابة معاها تفسير يوضح الفرق بين الاختيارات.",
                  ]
                : [
                    "The principle before any rule: why something happens, then how to calculate it.",
                    "A tight summary of every lesson key points, to review before the exam instead of rereading the chapter.",
                    "Key points in the order of the steps, not a wall of text you cannot go back into.",
                    "A quiz after each chapter with instant scoring, and an explanation of why each option differs.",
                  ]
              ).map((item, i) => (
                <li key={i}>
                  <span className="tick">
                    <IconCheck size={12} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <h2>{ar ? "اللي هتلاقيه هنا" : "What is on the platform"}</h2>
            <p>
              {ar
                ? "ستة أبواب، وسبعة وثلاثين درس، وستة اختبارات. أول درس في كل باب مفتوح مجانًا بالكامل عشان تجرب الأسلوب قبل أي اشتراك، والموقع نفسه تطبيق ويب بيتثبت على الموبايل ويفتح من غير نت."
                : "Six chapters, thirty-seven lessons and six quizzes. The first lesson of every chapter is fully open so you can try the style before any subscription, and the site itself installs as a web app on your phone and opens offline."}
            </p>

            <div className="hero-stats" style={{ marginTop: 26 }}>
              {stats.map((s, i) => (
                <div key={i}>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{lang === "ar" ? s.label.ar : s.label.en}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
              <Link href="/courses" className="btn btn-primary">
                {ar ? "شوف الأبواب" : "Browse the chapters"} <IconArrow size={17} />
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                {ar ? "احجز حصة تجريبية" : "Book a trial session"}
              </Link>
            </div>

            <p className="demo-note" style={{ marginTop: 26 }}>
              {ar
                ? "المنصة دي عرض أعمال (Demo). مفيش هنا شهادات أو اعتمادات أو أرقام طلبة حقيقية، وكل الإحصائيات والآراء بيانات نموذجية."
                : "This platform is a portfolio demo. There are no certificates, accreditations or real student figures here; every statistic and testimonial is sample data."}
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
