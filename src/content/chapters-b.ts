import type { Chapter } from "./types";

export const chaptersB: Chapter[] = [
  {
    id: "equilibrium",
    slug: "equilibrium",
    order: 2,
    tone: "sky",
    glyph: "balance",
    title: { ar: "الاتزان الكيميائي", en: "Chemical Equilibrium" },
    kicker: { ar: "الباب اللي بيحب الامتحان يجيب منه", en: "The chapter exams love" },
    blurb: {
      ar: "التفاعلات الانعكاسية، وثابت الاتزان، ومبدأ لوشاتلييه، والتطبيقات الصناعية من الأمونيا لحمض الكبريتيك.",
      en: "Reversible reactions, the equilibrium constant, Le Chatelier and the industrial chemistry built on them.",
    },
    level: { ar: "الثانوية العامة - كيمياء", en: "Thanaweya Amma - Chemistry" },
    modules: [
      {
        id: "equilibrium-m1",
        title: { ar: "معنى الاتزان وقانون فعل الكتلة", en: "What equilibrium means" },
        lessons: [
          {
            id: "equilibrium-l1",
            slug: "dynamic-equilibrium",
            minutes: 18,
            free: true,
            title: { ar: "التفاعلات الانعكاسية والاتزان الديناميكي", en: "Reversible reactions and dynamic equilibrium" },
            summary: {
              ar: "يعني إيه اتزان ديناميكي، وليه التفاعل مابيوقفش، وإزاي نعرف إن النظام وصل لحالة الاتزان.",
              en: "What dynamic equilibrium really means, why the reaction never stops, and how we know a system reached it.",
            },
            points: [
              { ar: "معدل التفاعل الأمامي = معدل العكسي", en: "Forward rate equals reverse rate" },
              { ar: "ثبات التراكيز مع استمرار التفاعل", en: "Concentrations stay constant while both directions run" },
              { ar: "الاتزان في الأنظمة المغلقة", en: "Equilibrium only in closed systems" },
            ],
          },
          {
            id: "equilibrium-l2",
            slug: "kc",
            minutes: 22,
            title: { ar: "قانون فعل الكتلة وثابت الاتزان Kc", en: "Law of mass action and the equilibrium constant" },
            summary: {
              ar: "كتابة تعبير Kc صح، وحساب تراكيز الاتزان من الشروط الابتدائية، ومعنى قيمة Kc.",
              en: "Writing the Kc expression correctly, finding equilibrium concentrations from initial conditions, and what Kc tells you.",
            },
            points: [
              { ar: "أسس المواد في تعبير الاتزان", en: "Powers come from the balanced equation" },
              { ar: "جدول ICE للتراكيز", en: "The ICE table method" },
              { ar: "Kc كبيرة = نواتج أكثر", en: "Large Kc means products dominate" },
            ],
          },
        ],
      },
      {
        id: "equilibrium-m2",
        title: { ar: "العوامل المؤثرة على الاتزان", en: "Shifting the equilibrium" },
        lessons: [
          {
            id: "equilibrium-l3",
            slug: "le-chatelier",
            minutes: 20,
            title: { ar: "مبدأ لوشاتلييه", en: "Le Chatelier principle" },
            summary: {
              ar: "لو أثرت على نظام متزن، النظام بيقاوم التغيير. المبدأ في جملة واحدة، وتطبيقه في كل حالات الامتحان.",
              en: "Disturb an equilibrium and it pushes back. The principle in one sentence, applied to every exam case.",
            },
            points: [
              { ar: "الاتجاه اللي بيقاوم التغيير", en: "The system shifts to oppose the change" },
              { ar: "قراءة التغيير قبل الحكم على الاتجاه", en: "Read the disturbance before predicting the shift" },
              { ar: "أمثلة على كل عامل", en: "A worked example for each factor" },
            ],
          },
          {
            id: "equilibrium-l4",
            slug: "factors",
            minutes: 22,
            title: { ar: "تأثير التركيز والضغط ودرجة الحرارة", en: "Concentration, pressure and temperature" },
            summary: {
              ar: "كل عامل بيأثر بشكل مختلف: التركيز والضغط بيغيروا الموضع، ودرجة الحرارة هي الوحيدة اللي بتغير قيمة Kc.",
              en: "Each factor acts differently: concentration and pressure move the position, only temperature changes Kc itself.",
            },
            points: [
              { ar: "إضافة أو إزالة أحد المواد", en: "Adding or removing a species" },
              { ar: "الضغط والحجم مع الغازات", en: "Pressure and volume with gases" },
              { ar: "العامل المساعد مابيغيرش الاتزان", en: "A catalyst does not shift equilibrium" },
            ],
          },
        ],
      },
      {
        id: "equilibrium-m3",
        title: { ar: "تطبيقات وحسابات", en: "Industrial applications and calculations" },
        lessons: [
          {
            id: "equilibrium-l5",
            slug: "haber-contact",
            minutes: 18,
            title: { ar: "تصنيع الأمونيا وحمض الكبريتيك", en: "Making ammonia and sulfuric acid" },
            summary: {
              ar: "ليه عملية هابر بتشتغل على ٤٥٠ درجة و٢٠٠ ضغط جوي، وإزاي نفس المنطق بيخدم عملية التلامس.",
              en: "Why the Haber process runs at 450 C and 200 atm, and how the same logic drives the contact process.",
            },
            points: [
              { ar: "ظروف التشغيل والمقايضة بين السرعة والمردود", en: "Operating conditions: speed versus yield" },
              { ar: "عملية التلامس لحمض الكبريتيك", en: "The contact process for sulfuric acid" },
              { ar: "دور العامل المساعد", en: "What the catalyst is actually doing" },
            ],
          },
          {
            id: "equilibrium-l6",
            slug: "common-ion",
            minutes: 20,
            title: { ar: "الأيون المشترك والذوبانية", en: "The common ion effect and solubility" },
            summary: {
              ar: "ليه إضافة أيون مشترك بتقلل الذوبانية، وحاصل الإذابة Ksp وإزاي بنستخدمه في المسائل.",
              en: "Why a common ion suppresses solubility, and how the solubility product Ksp is used in problems.",
            },
            points: [
              { ar: "حاصل الإذابة Ksp", en: "The solubility product Ksp" },
              { ar: "ترسيب الأملاح بالتحكم في الأيون المشترك", en: "Precipitating salts by controlling the common ion" },
              { ar: "مسائل محلولة خطوة بخطوة", en: "Step-by-step worked problems" },
            ],
          },
        ],
      },
    ],
    quiz: {
      title: { ar: "اختبار الاتزان الكيميائي", en: "Chemical equilibrium quiz" },
      minutes: 8,
      questions: [
        {
          id: "equilibrium-q1",
          q: { ar: "في تفاعل متزن، إيه اللي بيحصل لمعدلي التفاعل الأمامي والعكسي؟", en: "At equilibrium, what happens to the forward and reverse rates?" },
          options: [
            { ar: "الاتنين بيقربوا من الصفر", en: "Both fall to zero" },
            { ar: "بيتساووا ويفضلوا مستمرين", en: "They become equal and keep going" },
            { ar: "الأمامي بيبقى أكبر", en: "The forward rate stays larger" },
            { ar: "بيتبادلوا بشكل دوري", en: "They alternate periodically" },
          ],
          correct: 1,
          explain: { ar: "الاتزان ديناميكي: المعدلان متساويان والتفاعل مستمر في الاتجاهين، والتراكيز ثابتة.", en: "Equilibrium is dynamic: the rates are equal and both directions keep running, so concentrations stay constant." },
        },
        {
          id: "equilibrium-q2",
          q: { ar: "التفاعل N2 + 3H2 ⇌ 2NH3. لو زودنا الضغط، الاتزان بيتجه؟", en: "For N2 + 3H2 ⇌ 2NH3, raising the pressure shifts equilibrium..." },
          options: [
            { ar: "ناحية النواتج", en: "towards the products" },
            { ar: "ناحية المتفاعلات", en: "towards the reactants" },
            { ar: "مابيتحركش", en: "not at all" },
            { ar: "بيتوقف", en: "it stops" },
          ],
          correct: 0,
          explain: { ar: "٤ مولات غاز في المتفاعلات مقابل ٢ في النواتج، فالضغط العالي بيفضل الجهة الأقل عددًا من المولات.", en: "Four moles of gas on the left against two on the right, so higher pressure favours the side with fewer moles." },
        },
        {
          id: "equilibrium-q3",
          q: { ar: "إيه العامل الوحيد اللي بيغير قيمة ثابت الاتزان Kc؟", en: "Which factor alone changes the value of Kc?" },
          options: [{ ar: "الضغط", en: "Pressure" }, { ar: "التركيز", en: "Concentration" }, { ar: "درجة الحرارة", en: "Temperature" }, { ar: "العامل المساعد", en: "A catalyst" }],
          correct: 2,
          explain: { ar: "Kc دالة لدرجة الحرارة فقط. العامل المساعد بيوصل أسرع للاتزان لكنه مابيغيرش قيمته.", en: "Kc depends only on temperature. A catalyst gets you there sooner without changing its value." },
        },
        {
          id: "equilibrium-q4",
          q: { ar: "إضافة أيون مشترك لمحلول مشبع من ملح قليل الذوبان بتعمل؟", en: "Adding a common ion to a saturated solution of a sparingly soluble salt will..." },
          options: [
            { ar: "تزيد الذوبانية", en: "increase solubility" },
            { ar: "تقلل الذوبانية وترسب جزء من الملح", en: "decrease solubility and precipitate some salt" },
            { ar: "مالهاش تأثير", en: "have no effect" },
            { ar: "تذيب الراسب كله", en: "dissolve all the precipitate" },
          ],
          correct: 1,
          explain: { ar: "زيادة تركيز أحد الأيونات بتزحزح الاتزان ناحية الراسب، فيقل الجزء الذائب.", en: "Raising one ion concentration pushes the dissolution equilibrium back towards the solid." },
        },
        {
          id: "equilibrium-q5",
          q: { ar: "التفاعل طارد للحرارة. رفع درجة الحرارة بيأثر إزاي؟", en: "For an exothermic reaction, raising temperature..." },
          options: [
            { ar: "بيزود النواتج", en: "increases products" },
            { ar: "بيقلل النواتج و Kc", en: "decreases products and Kc" },
            { ar: "مابيأثرش على Kc", en: "leaves Kc unchanged" },
            { ar: "بيزود Kc بس", en: "raises Kc only" },
          ],
          correct: 1,
          explain: { ar: "الحرارة بتعامل كأنها ناتج في التفاعل الطارد، فزيادتها بتزحزح الاتزان للمتفاعلات وتقلل Kc.", en: "In an exothermic reaction heat acts like a product, so adding it shifts the equilibrium back and lowers Kc." },
        },
      ],
    },
  },
  {
    id: "electrochemistry",
    slug: "electrochemistry",
    order: 3,
    tone: "teal",
    glyph: "bolt",
    title: { ar: "الكيمياء الكهربية", en: "Electrochemistry" },
    kicker: { ar: "من الفولت للبطارية اللي في إيدك", en: "From volts to the battery in your hand" },
    blurb: {
      ar: "الخلايا الجلفانية وجهود الأقطاب، والتحليل الكهربي وقانون فاراداي، والبطاريات والتآكل.",
      en: "Galvanic cells and electrode potentials, electrolysis and Faraday law, batteries and corrosion.",
    },
    level: { ar: "الثانوية العامة - كيمياء", en: "Thanaweya Amma - Chemistry" },
    modules: [
      {
        id: "electrochemistry-m1",
        title: { ar: "الخلايا الجلفانية", en: "Galvanic cells" },
        lessons: [
          {
            id: "electrochemistry-l1",
            slug: "redox-cells",
            minutes: 20,
            free: true,
            title: { ar: "الأكسدة والاختزال والخلايا الجلفانية", en: "Redox and the galvanic cell" },
            summary: {
              ar: "إزاي تفاعل كيميائي يبقى مصدر كهرباء: الأنود والكاثود، والقنطرة الملحية، واتجاه الإلكترونات.",
              en: "How a chemical reaction becomes a power source: anode, cathode, salt bridge and electron flow.",
            },
            points: [
              { ar: "الأكسدة عند الأنود والاختزال عند الكاثود", en: "Oxidation at the anode, reduction at the cathode" },
              { ar: "دور القنطرة الملحية", en: "What the salt bridge does" },
              { ar: "خلية دانيال كمثال كامل", en: "The Daniell cell as the full example" },
            ],
          },
          {
            id: "electrochemistry-l2",
            slug: "potentials",
            minutes: 24,
            title: { ar: "جهد القطب القياسي والسلسلة الكهروكيميائية", en: "Standard electrode potentials and the series" },
            summary: {
              ar: "قراءة جدول جهود الاختزال، وحساب القوة الدافعة الكهربية للخلية، وتحديد الأنود والكاثود.",
              en: "Reading the reduction potential table, computing the cell emf, and deciding which electrode is which.",
            },
            points: [
              { ar: "قطب الهيدروجين القياسي كمرجع", en: "The standard hydrogen electrode as reference" },
              { ar: "E°cell = E°cathode - E°anode", en: "E°cell = E°cathode - E°anode" },
              { ar: "العلاقة بين E° وتلقائية التفاعل", en: "Linking E° to whether the reaction runs" },
            ],
          },
        ],
      },
      {
        id: "electrochemistry-m2",
        title: { ar: "التحليل الكهربي", en: "Electrolysis" },
        lessons: [
          {
            id: "electrochemistry-l3",
            slug: "electrolysis",
            minutes: 20,
            title: { ar: "خلايا التحليل الكهربي والطلاء", en: "Electrolytic cells and electroplating" },
            summary: {
              ar: "العكس بيحصل هنا: كهرباء بتعمل تفاعل. تحليل محلول كلوريد الصوديوم والطلاء بالكروم والنيكل.",
              en: "Here the current drives the reaction: electrolysing brine, and plating with chromium or nickel.",
            },
            points: [
              { ar: "الأنود في التحليل الكهربي موجب", en: "In electrolysis the anode is the positive electrode" },
              { ar: "تفريغ الأيونات حسب الأولوية", en: "Which ion discharges first" },
              { ar: "خطوات الطلاء الكهربي", en: "How electroplating is set up" },
            ],
          },
          {
            id: "electrochemistry-l4",
            slug: "faraday",
            minutes: 24,
            title: { ar: "قانون فاراداي وحسابات الكتلة", en: "Faraday law and mass calculations" },
            summary: {
              ar: "كمية المادة المترسبة = شحنة × كفاءة. الحسابات اللي بتيجي في الامتحان بنفس الشكل كل سنة.",
              en: "Mass deposited depends on charge and efficiency. The calculation that turns up in the exam every year.",
            },
            points: [
              { ar: "Q = I × t واستخدام ٩٦٥٠٠ كولوم", en: "Q = I × t with 96500 C per mole of electrons" },
              { ar: "الكتلة المكافئة", en: "Equivalent mass" },
              { ar: "مسائل محلولة بالخطوات", en: "Worked problems, step by step" },
            ],
          },
        ],
      },
      {
        id: "electrochemistry-m3",
        title: { ar: "تطبيقات من الواقع", en: "Real-world applications" },
        lessons: [
          {
            id: "electrochemistry-l5",
            slug: "batteries",
            minutes: 16,
            title: { ar: "البطاريات وخلايا الوقود", en: "Batteries and fuel cells" },
            summary: {
              ar: "بطارية الرصاص الحمضية، والليثيوم أيون في موبايلك، وخلية الهيدروجين.",
              en: "The lead-acid battery, the lithium-ion cell in your phone, and the hydrogen fuel cell.",
            },
            points: [
              { ar: "بطارية قابلة لإعادة الشحن مقابل خلية أولية", en: "Secondary versus primary cells" },
              { ar: "تفاعلات الشحن والتفريغ", en: "Charge and discharge reactions" },
              { ar: "كفاءة خلايا الوقود", en: "Fuel cell efficiency" },
            ],
          },
          {
            id: "electrochemistry-l6",
            slug: "corrosion",
            minutes: 18,
            title: { ar: "التآكل والحماية الكاثودية", en: "Corrosion and cathodic protection" },
            summary: {
              ar: "ليه الحديد بيصدي، وإزاي الجلفنة والحماية الكاثودية بيوقفوا الصدأ.",
              en: "Why iron rusts, and how galvanising and cathodic protection stop it.",
            },
            points: [
              { ar: "الصدأ كخلية جلفانية صغيرة", en: "Rusting as a tiny galvanic cell" },
              { ar: "الجلفنة بالزنك", en: "Galvanising with zinc" },
              { ar: "الأنود المضحي", en: "Sacrificial anodes" },
            ],
          },
        ],
      },
    ],
    quiz: {
      title: { ar: "اختبار الكيمياء الكهربية", en: "Electrochemistry quiz" },
      minutes: 8,
      questions: [
        {
          id: "electrochemistry-q1",
          q: { ar: "في الخلية الجلفانية، الأنود هو القطب اللي بتحصل عنده؟", en: "In a galvanic cell the anode is where..." },
          options: [{ ar: "الاختزال", en: "reduction happens" }, { ar: "الأكسدة", en: "oxidation happens" }, { ar: "الترسيب", en: "deposition happens" }, { ar: "الاتزان", en: "equilibrium happens" }],
          correct: 1,
          explain: { ar: "في الخلية الجلفانية الأنود سالب وتحدث عنده الأكسدة، والكاثود موجب وتحدث عنده الاختزال.", en: "In a galvanic cell the anode is negative and oxidation happens there; the cathode is positive and reduces." },
        },
        {
          id: "electrochemistry-q2",
          q: { ar: "لو E° للخلية قيمة موجبة، فالتفاعل؟", en: "If E°cell is positive, the reaction is..." },
          options: [{ ar: "غير تلقائي", en: "non-spontaneous" }, { ar: "تلقائي", en: "spontaneous" }, { ar: "في حالة اتزان", en: "at equilibrium" }, { ar: "مستحيل", en: "impossible" }],
          correct: 1,
          explain: { ar: "E°cell الموجبة معناها ΔG سالبة، والتفاعل بيسير تلقائيًا في الاتجاه المكتوب.", en: "A positive E°cell means a negative ΔG, so the reaction runs as written." },
        },
        {
          id: "electrochemistry-q3",
          q: { ar: "لترسيب مول واحد من الأيونات أحادية التكافؤ يلزم شحنة قدرها؟", en: "Depositing one mole of a singly charged ion needs a charge of..." },
          options: [{ ar: "٩٦٥٠٠ كولوم", en: "96500 coulombs" }, { ar: "١٩٣٠٠٠ كولوم", en: "193000 coulombs" }, { ar: "٤٨٢٥٠ كولوم", en: "48250 coulombs" }, { ar: "١ كولوم", en: "1 coulomb" }],
          correct: 0,
          explain: { ar: "مول الإلكترونات = ٩٦٥٠٠ كولوم (فاراداي واحد)، والأيون أحادي التكافؤ بيحتاج إلكترون واحد.", en: "One mole of electrons is 96500 C - one faraday - and a singly charged ion takes one electron." },
        },
        {
          id: "electrochemistry-q4",
          q: { ar: "الجلفنة بتعتمد على تغطية الحديد بطبقة من؟", en: "Galvanising protects iron with a coating of..." },
          options: [{ ar: "النحاس", en: "copper" }, { ar: "الزنك", en: "zinc" }, { ar: "الذهب", en: "gold" }, { ar: "الرصاص", en: "lead" }],
          correct: 1,
          explain: { ar: "الزنك أكثر نشاطًا من الحديد فيتأكسد بدلًا عنه، حتى لو الطبقة اتخدشت.", en: "Zinc is more reactive than iron so it oxidises in its place, even when the coating is scratched." },
        },
        {
          id: "electrochemistry-q5",
          q: { ar: "في خلية التحليل الكهربي، الإلكترونات بتتحرك من؟", en: "In an electrolytic cell, electrons move from..." },
          options: [
            { ar: "المصدر للمصعد ثم للمحلول", en: "the supply to the anode" },
            { ar: "الكاثود للمصعد داخل المحلول", en: "cathode to anode through the solution" },
            { ar: "المحلول للسلك", en: "the solution into the wire" },
            { ar: "الأنود للكاثود داخل المحلول", en: "anode to cathode inside the solution" },
          ],
          correct: 0,
          explain: { ar: "المصدر بيسحب الإلكترونات من الأنود ويدفعها للكاثود؛ التيار في المحلول بيتحمل بأيونات.", en: "The supply pulls electrons from the anode and pushes them to the cathode; ions carry the current inside the solution." },
        },
      ],
    },
  },
];
