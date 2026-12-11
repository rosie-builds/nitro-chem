"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Chapter } from "@/content/types";
import { useLang } from "@/lib/i18n";
import { IconCheck, IconX } from "./Icons";

const KEYS = ["أ", "ب", "ج", "د", "هـ"];

export function Quiz({ chapter }: { chapter: Chapter }) {
  const { t, lang } = useLang();
  const questions = chapter.quiz.questions;
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [done, setDone] = useState(false);

  const q = questions[index];
  const score = useMemo(
    () => answers.reduce<number>((sum, a, i) => (a === questions[i].correct ? sum + 1 : sum), 0),
    [answers, questions],
  );

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = i;
      return next;
    });
  };

  const goNext = () => {
    if (index + 1 >= questions.length) {
      setDone(true);
      return;
    }
    setIndex(index + 1);
    setPicked(answers[index + 1] ?? null);
  };

  const restart = () => {
    setAnswers(questions.map(() => null));
    setIndex(0);
    setPicked(null);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    const verdict =
      pct >= 80
        ? { ar: "ممتاز، الباب ده في إيدك.", en: "Strong work - this chapter is in your hands." }
        : pct >= 50
          ? { ar: "كويس، بس محتاج مراجعة للوحدة اللي غلطت فيها.", en: "Decent, but revise the unit you slipped on." }
          : { ar: "ارجع للدروس الأول، وبعدين عيد الاختبار.", en: "Go back through the lessons, then retake this." };

    return (
      <div className="quiz-shell">
        <div className="score-card">
          <div className="score-ring" style={{ ["--p" as string]: pct }}>
            <div className="score-inner">
              <b>{pct}%</b>
              <span>
                {score} / {questions.length}
              </span>
            </div>
          </div>
          <h2>{lang === "ar" ? "درجتك" : "Your score"}</h2>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>{verdict[lang]}</p>
        </div>

        <div className="review-list">
          {questions.map((item, i) => {
            const ok = answers[i] === item.correct;
            return (
              <div className="review-item" key={item.id} data-ok={ok}>
                <span className="mark">{ok ? <IconCheck size={13} /> : <IconX size={13} />}</span>
                <div>
                  <strong style={{ display: "block", marginBottom: 4 }}>{t(item.q)}</strong>
                  <span style={{ color: "var(--muted)" }}>
                    {lang === "ar" ? "الإجابة الصح: " : "Correct answer: "}
                    {t(item.options[item.correct])}
                  </span>
                  <p style={{ marginTop: 6, color: "var(--ink-2)" }}>{t(item.explain)}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="quiz-foot">
          <button type="button" className="btn btn-ghost" onClick={restart}>
            {lang === "ar" ? "أعد الاختبار" : "Retake the quiz"}
          </button>
          <Link className="btn btn-primary" href={`/courses/${chapter.slug}`}>
            {lang === "ar" ? "ارجع للباب" : "Back to the chapter"}
          </Link>
        </div>
      </div>
    );
  }

  const state = (i: number) => {
    if (picked === null) return undefined;
    if (i === q.correct) return "right";
    if (i === picked) return "wrong";
    return undefined;
  };

  return (
    <div className="quiz-shell">
      <div className="quiz-progress">
        <div style={{ width: `${((index + (picked !== null ? 1 : 0)) / questions.length) * 100}%` }} />
      </div>

      <p className="quiz-count">
        {lang === "ar" ? `سؤال ${index + 1} من ${questions.length}` : `Question ${index + 1} of ${questions.length}`}
      </p>
      <h2 className="quiz-q" style={{ marginTop: 10 }}>
        {t(q.q)}
      </h2>

      <div className="quiz-options">
        {q.options.map((opt, i) => (
          <button key={i} type="button" className="option" data-state={state(i)} onClick={() => choose(i)} disabled={picked !== null}>
            <span className="key">{KEYS[i] ?? i + 1}</span>
            <span>{t(opt)}</span>
          </button>
        ))}
      </div>

      {picked !== null && (
        <div className="explain" data-kind={picked === q.correct ? "right" : "wrong"}>
          <strong>
            {picked === q.correct ? (lang === "ar" ? "إجابة صح" : "Correct") : lang === "ar" ? "الإجابة الصح مختلفة" : "Not quite"}
          </strong>
          {t(q.explain)}
        </div>
      )}

      <div className="quiz-foot">
        <span className="quiz-count">{lang === "ar" ? `النتيجة لحد دلوقتي: ${score}` : `Score so far: ${score}`}</span>
        <button type="button" className="btn btn-primary" onClick={goNext} disabled={picked === null}>
          {index + 1 >= questions.length
            ? lang === "ar"
              ? "شوف النتيجة"
              : "See my score"
            : lang === "ar"
              ? "السؤال التالي"
              : "Next question"}
        </button>
      </div>
    </div>
  );
}
