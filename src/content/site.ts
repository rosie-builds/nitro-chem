import type { Bi } from "./types";

export const brand = {
  name: { ar: "نايترو كيم", en: "Nitro Chem" },
  latin: "NITRO CHEM",
  tagline: {
    ar: "منصة كيمياء للثانوية العامة",
    en: "Chemistry for Thanaweya Amma",
  },
  teacher: { ar: "محمد نايترو", en: "Mohamed Nitro" },
};

export const nav: { href: string; label: Bi }[] = [
  { href: "/", label: { ar: "الرئيسية", en: "Home" } },
  { href: "/courses", label: { ar: "الكورسات", en: "Courses" } },
  { href: "/pricing", label: { ar: "الأسعار", en: "Pricing" } },
  { href: "/about", label: { ar: "المدرس", en: "The teacher" } },
  { href: "/contact", label: { ar: "تواصل", en: "Contact" } },
];

export const hero = {
  badge: {
    ar: "كيمياء الثانوية العامة — شرح من الصفر للدرجة النهائية",
    en: "Thanaweya Amma chemistry - from zero to the final mark",
  },
  title1: { ar: "الكيمياء مش حفظ،", en: "Chemistry is not memorising," },
  title2: { ar: "الكيمياء فهم", en: "it is understanding" },
  title3: { ar: "بترتيب صح", en: "in the right order" },
  body: {
    ar: "ستة أبواب كاملة، شرح مبني على الفهم مش الحفظ، وملخص مرتب لكل درس ترجع له قبل الامتحان، واختبار بعد كل وحدة بدرجة فورية وتفسير لكل إجابة. من ذرة الكربون للاتزان، ومن الخلية الجلفانية للمعايرة — كل خطوة مرتبة.",
    en: "Six full chapters, explained for understanding rather than recall, a tight summary for every lesson to review before the exam, and a quiz after every unit with instant scoring and an explanation for every answer. From the carbon atom to equilibrium, from the galvanic cell to titration - in order.",
  },
  primary: { ar: "ابدأ من الباب الأول", en: "Start with chapter one" },
  secondary: { ar: "شوف الكورسات", en: "Browse the courses" },
  note: {
    ar: "أول درس في كل باب مجاني بالكامل — جرّب قبل ما تشترك.",
    en: "The first lesson of every chapter is free - try before you subscribe.",
  },
};

export const stats: { value: string; label: Bi }[] = [
  { value: "6", label: { ar: "أبواب كاملة", en: "Full chapters" } },
  { value: "37", label: { ar: "درس مرتب", en: "Structured lessons" } },
  { value: "6", label: { ar: "اختبار بدرجة فورية", en: "Instant-score quizzes" } },
];

export const whyUs: { title: Bi; body: Bi }[] = [
  {
    title: { ar: "ابدأ من اللي ناقصك", en: "Start where you actually are" },
    body: {
      ar: "كل باب مقسوم لوحدات صغيرة، وكل درس بيقولك هو بيبني على إيه. مش هتضيع وسط ساعة شرح وإنت مش فاهم أول خمس دقايق.",
      en: "Each chapter splits into small units, and every lesson tells you what it builds on. No lost hours inside a lecture whose first five minutes you missed.",
    },
  },
  {
    title: { ar: "افهم قبل ما تحفظ", en: "Understand before you memorise" },
    body: {
      ar: "المبدأ الأول، بعدين القاعدة، بعدين المسألة. القاعدة اللي فاهمها مش بتتنسى، واللي محفوظة بتضيع في الامتحان.",
      en: "Principle first, rule second, problem last. A rule you understand stays; one you memorised disappears in the exam room.",
    },
  },
  {
    title: { ar: "اختبر نفسك في نفس اليوم", en: "Test yourself the same day" },
    body: {
      ar: "اختبار قصير بعد كل وحدة بدرجة فورية، وكل إجابة معاها تفسير يوضح ليه دي صح وليه الباقي غلط.",
      en: "A short quiz after each unit scores instantly, and every answer comes with an explanation of why it is right and the others are not.",
    },
  },
  {
    title: { ar: "اختصر المراجعة", en: "Cut the revision down" },
    body: {
      ar: "كل درس فيه ملخص لنقاطه الأساسية وترتيب خطواته، فقبل الامتحان بترجع للخطوط الكبيرة بدل ما تعيد قراءة كل حاجة من الأول.",
      en: "Every lesson carries its key points and the order of its steps, so the night before you review the outline instead of rereading everything from the start.",
    },
  },
];

export const testimonials: { name: string; grade: Bi; quote: Bi; score: Bi }[] = [
  {
    name: "سارة م.",
    grade: { ar: "تالتة ثانوي ٢٠٢٥", en: "Grade 12, 2025" },
    quote: {
      ar: "كنت بكره باب الاتزان، وبعد ما مشيت على ترتيب الوحدات بقيت بحل مسائل لوشاتلييه بسرعة. أول مرة أحس إن الباب ده منطقي.",
      en: "I used to dread equilibrium. Working through the units in order made Le Chatelier problems quick. First time the chapter felt logical.",
    },
    score: { ar: "نموذج تجريبي", en: "Sample testimonial" },
  },
  {
    name: "أحمد ع.",
    grade: { ar: "تالتة ثانوي ٢٠٢٥", en: "Grade 12, 2025" },
    quote: {
      ar: "الشرح مرتب خطوة ورا خطوة، وأول مرة أفهم الفرق بين ثابت الاتزان وموضع الاتزان من غير حفظ.",
      en: "The explanation is ordered step by step. First time I understood the difference between the equilibrium constant and its position without memorising.",
    },
    score: { ar: "نموذج تجريبي", en: "Sample testimonial" },
  },
  {
    name: "منة الله ح.",
    grade: { ar: "تانية ثانوي ٢٠٢٥", en: "Grade 11, 2025" },
    quote: {
      ar: "الاختبارات القصيرة بعد كل وحدة هي اللي ظبطت مستوايا، والتفسير بعد كل سؤال هو اللي علّمني.",
      en: "The short quizzes after each unit are what fixed my level, and the explanation after each question is what taught me.",
    },
    score: { ar: "نموذج تجريبي", en: "Sample testimonial" },
  },
];

export type Plan = {
  id: string;
  name: Bi;
  priceMonthly: number;
  priceTerm: number;
  tag: Bi;
  featured?: boolean;
  features: Bi[];
  cta: Bi;
};

export const plans: Plan[] = [
  {
    id: "single",
    name: { ar: "باب واحد", en: "Single chapter" },
    priceMonthly: 120,
    priceTerm: 350,
    tag: { ar: "للتركيز على باب ضعيف", en: "For one weak chapter" },
    features: [
      { ar: "كل دروس الباب اللي تختاره", en: "Every lesson in one chapter" },
      { ar: "اختبار الوحدة بدرجة فورية", en: "The unit quiz with instant scoring" },
      { ar: "ملخص مرتب لكل درس", en: "A summary for every lesson" },
      { ar: "صلاحية ٣٠ يوم", en: "30 days of access" },
    ],
    cta: { ar: "اختار بابك", en: "Pick a chapter" },
  },
  {
    id: "term",
    name: { ar: "الترم كامل", en: "Full term" },
    priceMonthly: 250,
    priceTerm: 700,
    featured: true,
    tag: { ar: "الأكثر اختيارًا", en: "Most chosen" },
    features: [
      { ar: "الأبواب الستة كاملة", en: "All six chapters" },
      { ar: "كل الاختبارات والتفسيرات", en: "Every quiz and explanation" },
      { ar: "ملخص مكتوب لكل درس", en: "A written summary per lesson" },
      { ar: "أسئلة الأعوام السابقة مرتبة بالباب", en: "Past-paper questions sorted by chapter" },
      { ar: "متابعة أسبوعية للتقدم", en: "Weekly progress follow-up" },
    ],
    cta: { ar: "ابدأ الترم", en: "Start the term" },
  },
  {
    id: "year",
    name: { ar: "السنة كاملة", en: "Full year" },
    priceMonthly: 420,
    priceTerm: 1200,
    tag: { ar: "للمراجعة النهائية", en: "For the final run" },
    features: [
      { ar: "كل حاجة في خطة الترم", en: "Everything in the term plan" },
      { ar: "مراجعة نهائية وامتحانات محاكية", en: "Final revision and mock exams" },
      { ar: "حصة أسبوعية مباشرة أونلاين", en: "A weekly live session online" },
      { ar: "صلاحية لحد آخر العام", en: "Access until the end of the year" },
    ],
    cta: { ar: "السنة كاملة", en: "Take the year" },
  },
];

export const pricingNote = {
  ar: "الأسعار دي بيانات تجريبية للعرض فقط، ومفيش أي دفع حقيقي في النسخة التجريبية دي.",
  en: "These prices are sample data for the demo only. No real payment happens in this build.",
};

export const faq: { q: Bi; a: Bi }[] = [
  {
    q: { ar: "المنهج ده بيغطي أي صف؟", en: "Which grade does this cover?" },
    a: {
      ar: "الترتيب مبني على منهج الكيمياء للثانوية العامة: العضوية، والاتزان، والكهربية، والحرارية، والتركيب الذري، والمحاليل. لو إنت في تانية ثانوي هتلاقي أبواب التركيب الذري والمحاليل مفيدة جدًا كتأسيس.",
      en: "The order follows the Thanaweya Amma chemistry syllabus: organic, equilibrium, electrochemistry, thermochemistry, atomic structure and solutions. If you are in grade 11, the atomic structure and solutions chapters work well as groundwork.",
    },
  },
  {
    q: { ar: "الدروس مكتوبة ولا فيديو؟", en: "Are the lessons written or video?" },
    a: {
      ar: "الدروس مكتوبة ومقسمة بترتيب الخطوات: نقاط الشرح الأساسية، وبعدها الاختبار. الاختيار ده مقصود عشان ترجع لأي جزء في أي وقت، وتقرا بالسرعة اللي تناسبك بدل ما تعيد الفيديو من الأول.",
      en: "The lessons are written and split into the order of the steps: the core points first, then the quiz. That is deliberate, so you can jump back to any part, read at your own pace, and avoid restarting a video.",
    },
  },
  {
    q: { ar: "أقدر أختبر مستوايا من غير اشتراك؟", en: "Can I test myself without subscribing?" },
    a: {
      ar: "أيوه. أول درس في كل باب مفتوح مجانًا بالكامل، واختبار الباب متاح للتجربة عشان تشوف شكل الأسئلة والتفسيرات.",
      en: "Yes. The first lesson of every chapter is fully open, and you can try a chapter quiz to see how the questions and explanations work.",
    },
  },
  {
    q: { ar: "الموقع بيشتغل من غير نت؟", en: "Does the site work offline?" },
    a: {
      ar: "الموقع تطبيق ويب مثبت: بعد أول زيارة بيتحفظ هيكل الصفحات، فتقدر تفتحه من غير نت وتشوف صفحة أوفلاين بدل رسالة خطأ.",
      en: "It is an installable web app: after the first visit the shell is cached, so it opens without a connection and shows an offline page instead of an error.",
    },
  },
];

export const contact = {
  title: { ar: "احجز حصة تجريبية", en: "Book a trial session" },
  body: {
    ar: "اكتب بياناتك وهنرجعلك بموعد مناسب. الحصة التجريبية مجانية، ومدة الحصة ٤٥ دقيقة أونلاين.",
    en: "Leave your details and we will come back with a time. The trial is free and runs 45 minutes online.",
  },
  fields: {
    name: { ar: "الاسم", en: "Name" },
    phone: { ar: "رقم الواتساب", en: "WhatsApp number" },
    grade: { ar: "الصف", en: "Grade" },
    chapter: { ar: "الباب اللي محتاج مساعدة فيه", en: "Chapter you need help with" },
    message: { ar: "أي حاجة تحب تقولها", en: "Anything else" },
  },
  grades: [
    { ar: "أولى ثانوي", en: "Grade 10" },
    { ar: "تانية ثانوي", en: "Grade 11" },
    { ar: "تالتة ثانوي", en: "Grade 12" },
    { ar: "خريج / إعادة", en: "Graduate / retake" },
  ],
  submit: { ar: "ابعت الطلب", en: "Send the request" },
  success: {
    ar: "تم استلام طلبك. ده نموذج تجريبي، فالبيانات مابتروحش لأي مكان — بس الشكل والتدفق زي الموقع الحقيقي.",
    en: "Request received. This is a demo form, so nothing is actually sent - the layout and flow are what a live site would do.",
  },
  hours: { ar: "السبت - الخميس، ٤ العصر لـ ١٠ بالليل", en: "Saturday to Thursday, 4pm to 10pm" },
};

export const footer = {
  blurb: {
    ar: "منصة كيمياء للثانوية العامة: شرح مرتب من الصفر، وملخص لكل درس، واختبارات بدرجة فورية.",
    en: "Chemistry for Thanaweya Amma: an ordered explanation from zero, a summary per lesson, and quizzes that score instantly.",
  },
  demo: {
    ar: "نسخة تجريبية: كل الأرقام والآراء ونتايج الطلبة هنا بيانات نموذجية، ومفيش أي دفع حقيقي. الموقع مبني كعرض أعمال.",
    en: "Demo build: every number, testimonial and result figure here is sample data, and no real payment happens. Built as a portfolio piece.",
  },
  rights: { ar: "كل الحقوق محفوظة", en: "All rights reserved" },
};
