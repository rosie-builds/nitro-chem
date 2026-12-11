import type { Chapter } from "./types";

export const chaptersC: Chapter[] = [
  {
    id: "thermochemistry",
    slug: "thermochemistry",
    order: 4,
    tone: "amber",
    glyph: "flame",
    title: { ar: "الكيمياء الحرارية", en: "Thermochemistry" },
    kicker: { ar: "الطاقة اللي بتتحول في كل تفاعل", en: "The energy inside every reaction" },
    blurb: {
      ar: "المحتوى الحراري وحرارة التكوين، وقانون هس، وطاقة الرابطة، وتلقائية التفاعل.",
      en: "Enthalpy and heat of formation, Hess law, bond energy, and what makes a reaction go.",
    },
    level: { ar: "الثانوية العامة - كيمياء", en: "Thanaweya Amma - Chemistry" },
    modules: [
      {
        id: "thermochemistry-m1",
        title: { ar: "الطاقة والمحتوى الحراري", en: "Energy and enthalpy" },
        lessons: [
          {
            id: "thermochemistry-l1",
            slug: "enthalpy",
            minutes: 18,
            free: true,
            title: { ar: "الطاقة في التفاعلات والمحتوى الحراري", en: "Energy in reactions and enthalpy" },
            summary: {
              ar: "تفاعل طارد وآخر ماص، وقراءة مخطط الطاقة، وإشارة ΔH من غير حفظ.",
              en: "Exothermic versus endothermic, reading an energy diagram, and getting the sign of ΔH without memorising.",
            },
            points: [
              { ar: "ΔH سالبة للطارد وموجبة للماص", en: "ΔH is negative exothermic, positive endothermic" },
              { ar: "طاقة التنشيط ومخطط التفاعل", en: "Activation energy on the diagram" },
              { ar: "الوحدة كيلوجول/مول", en: "The unit is kJ per mole" },
            ],
          },
          {
            id: "thermochemistry-l2",
            slug: "formation-combustion",
            minutes: 20,
            title: { ar: "حرارة التكوين وحرارة الاحتراق", en: "Heat of formation and combustion" },
            summary: {
              ar: "حرارة تكوين المركب من عناصره في الحالة القياسية، وحرارة الاحتراق الكامل، والعلاقة بينهم.",
              en: "Formation from elements in their standard states, heat of complete combustion, and how the two relate.",
            },
            points: [
              { ar: "حرارة تكوين العنصر في حالته القياسية = صفر", en: "Elements in their standard state have zero formation enthalpy" },
              { ar: "ΔH للتفاعل من حرارة التكوين", en: "Reaction ΔH from formation data" },
              { ar: "تطبيقات وقودية", en: "Fuel value applications" },
            ],
          },
        ],
      },
      {
        id: "thermochemistry-m2",
        title: { ar: "القوانين والحسابات", en: "Laws and calculations" },
        lessons: [
          {
            id: "thermochemistry-l3",
            slug: "hess",
            minutes: 22,
            title: { ar: "قانون هس ودورة الطاقة", en: "Hess law and energy cycles" },
            summary: {
              ar: "التغير الحراري مالوش طريق واحد: بنختار مسار معلوم ونحسب منه المجهول.",
              en: "Enthalpy change does not care about the path: pick a known route and work out the unknown.",
            },
            points: [
              { ar: "عكس التفاعل بيقلب إشارة ΔH", en: "Reversing a reaction flips the sign" },
              { ar: "ضرب المعادلة بيضرب ΔH", en: "Scaling an equation scales ΔH" },
              { ar: "دورة بورن هابر كمثال", en: "The Born-Haber cycle as an example" },
            ],
          },
          {
            id: "thermochemistry-l4",
            slug: "bond-energy",
            minutes: 20,
            title: { ar: "طاقة الرابطة وحساب ΔH", en: "Bond energy and calculating ΔH" },
            summary: {
              ar: "كسر الروابط بيستهلك طاقة وتكوينها بيطلعها، وده أسرع طريق لحساب حرارة التفاعل.",
              en: "Breaking bonds costs energy and making them releases it - the fastest route to a reaction enthalpy.",
            },
            points: [
              { ar: "ΔH = مجموع طاقات المكسورة - المتكونة", en: "ΔH = bonds broken minus bonds formed" },
              { ar: "متوسط طاقة الرابطة", en: "Mean bond enthalpy" },
              { ar: "ليه الرابطة الأقوى = تفاعل أكثر طردًا", en: "Stronger bonds mean a more exothermic reaction" },
            ],
          },
          {
            id: "thermochemistry-l5",
            slug: "spontaneity",
            minutes: 18,
            title: { ar: "الإنتروبيا وتلقائية التفاعل", en: "Entropy and spontaneity" },
            summary: {
              ar: "مش كل تفاعل طارد بيحصل لوحده. الإنتروبيا والطاقة الحرة هما اللي بيحسموا.",
              en: "Not every exothermic reaction happens on its own. Entropy and free energy decide.",
            },
            points: [
              { ar: "زيادة العشوائية", en: "Entropy as disorder" },
              { ar: "ΔG = ΔH - TΔS", en: "ΔG = ΔH - TΔS" },
              { ar: "أربع حالات للتلقائية", en: "The four spontaneity cases" },
            ],
          },
        ],
      },
    ],
    quiz: {
      title: { ar: "اختبار الكيمياء الحرارية", en: "Thermochemistry quiz" },
      minutes: 7,
      questions: [
        {
          id: "thermochemistry-q1",
          q: { ar: "تفاعل إشارة ΔH بتاعته سالبة، يبقى التفاعل؟", en: "A reaction with negative ΔH is..." },
          options: [{ ar: "ماص للحرارة", en: "endothermic" }, { ar: "طارد للحرارة", en: "exothermic" }, { ar: "متعادل", en: "neutral" }, { ar: "غير تلقائي دائمًا", en: "always non-spontaneous" }],
          correct: 1,
          explain: { ar: "الإشارة السالبة معناها إن النظام فقد طاقة للحرارة، يعني تفاعل طارد.", en: "A negative sign means the system released heat, so the reaction is exothermic." },
        },
        {
          id: "thermochemistry-q2",
          q: { ar: "حرارة تكوين أي عنصر في حالته القياسية تساوي؟", en: "The enthalpy of formation of an element in its standard state is..." },
          options: [{ ar: "صفر", en: "zero" }, { ar: "سالب دائمًا", en: "always negative" }, { ar: "موجب دائمًا", en: "always positive" }, { ar: "لا نهائي", en: "infinite" }],
          correct: 0,
          explain: { ar: "بالاتفاق العنصر في حالته القياسية عند ٢٥°م و١ ضغط جوي حرارة تكوينه صفر.", en: "By convention an element in its standard state at 25 C and 1 atm has zero formation enthalpy." },
        },
        {
          id: "thermochemistry-q3",
          q: { ar: "لو عكسنا معادلة تفاعل، إشارة ΔH؟", en: "Reversing an equation changes ΔH how?" },
          options: [{ ar: "بتفضل زي ما هي", en: "it stays the same" }, { ar: "بتنقلب", en: "it flips sign" }, { ar: "بتتضاعف", en: "it doubles" }, { ar: "بتبقى صفر", en: "it becomes zero" }],
          correct: 1,
          explain: { ar: "قانون هس: نفس المسار بالعكس يعني نفس المقدار بإشارة معاكسة.", en: "Hess law: the same path backwards is the same magnitude with the opposite sign." },
        },
        {
          id: "thermochemistry-q4",
          q: { ar: "التفاعل بيبقى تلقائي عند ΔG؟", en: "A reaction is spontaneous when ΔG is..." },
          options: [{ ar: "موجبة", en: "positive" }, { ar: "سالبة", en: "negative" }, { ar: "صفر", en: "zero" }, { ar: "أكبر من ١", en: "greater than one" }],
          correct: 1,
          explain: { ar: "ΔG السالبة معناها إن التفاعل بيقدر يسير لوحده ويبذل شغل.", en: "A negative ΔG means the reaction can proceed on its own and do work." },
        },
      ],
    },
  },
  {
    id: "atomic-structure",
    slug: "atomic-structure",
    order: 5,
    tone: "violet",
    glyph: "atom",
    title: { ar: "التركيب الذري والروابط", en: "Atomic Structure and Bonding" },
    kicker: { ar: "من الذرة للجزيء", en: "From the atom to the molecule" },
    blurb: {
      ar: "النماذج الذرية، والأعداد الكمية، والتوزيع الإلكتروني، وأنواع الروابط والتهجين.",
      en: "Atomic models, quantum numbers, electron configuration, bond types and hybridisation.",
    },
    level: { ar: "الثانوية العامة - كيمياء", en: "Thanaweya Amma - Chemistry" },
    modules: [
      {
        id: "atomic-structure-m1",
        title: { ar: "التركيب الذري", en: "Inside the atom" },
        lessons: [
          {
            id: "atomic-structure-l1",
            slug: "models",
            minutes: 18,
            free: true,
            title: { ar: "من دالتون للنموذج الموجي", en: "From Dalton to the wave model" },
            summary: {
              ar: "إزاي فهمنا الذرة اتغير عبر الزمن، وليه نموذج بور مابقاش كافي.",
              en: "How our picture of the atom changed over time, and why Bohr stopped being enough.",
            },
            points: [
              { ar: "تجربة رذرفورد والنواة", en: "Rutherford and the nucleus" },
              { ar: "مستويات الطاقة في بور", en: "Bohr energy levels" },
              { ar: "الطبيعة المزدوجة للإلكترون", en: "The wave-particle duality" },
            ],
          },
          {
            id: "atomic-structure-l2",
            slug: "quantum-numbers",
            minutes: 24,
            title: { ar: "الأعداد الكمية والتوزيع الإلكتروني", en: "Quantum numbers and electron configuration" },
            summary: {
              ar: "الأعداد الأربعة، وقاعدة أوفباو، واستثناءات الكروم والنحاس اللي بتيجي في الامتحان.",
              en: "The four quantum numbers, the Aufbau order, and the chromium and copper exceptions exams love.",
            },
            points: [
              { ar: "n و l و m و s", en: "n, l, m and s" },
              { ar: "قاعدة هوند ومبدأ باولي", en: "Hund rule and Pauli exclusion" },
              { ar: "استثناءات التوزيع الإلكتروني", en: "Configuration exceptions" },
            ],
          },
          {
            id: "atomic-structure-l3",
            slug: "periodic-trends",
            minutes: 18,
            title: { ar: "الجدول الدوري واتجاهات الخواص", en: "The periodic table and its trends" },
            summary: {
              ar: "نصف القطر، والكهروسلبية، وطاقة التأين: ليه بتزيد في اتجاه وتقل في التاني.",
              en: "Radius, electronegativity and ionisation energy: why they rise one way and fall the other.",
            },
            points: [
              { ar: "التوزيع الإلكتروني هو سبب الدورية", en: "Electron configuration explains the periodicity" },
              { ar: "الاتجاهات في الدورة والمجموعة", en: "Trends across a period and down a group" },
              { ar: "الفلزات واللافلزات وأشباه الفلزات", en: "Metals, non-metals and metalloids" },
            ],
          },
        ],
      },
      {
        id: "atomic-structure-m2",
        title: { ar: "الروابط الكيميائية", en: "Chemical bonds" },
        lessons: [
          {
            id: "atomic-structure-l4",
            slug: "ionic-covalent",
            minutes: 20,
            title: { ar: "الرابطة الأيونية والتساهمية", en: "Ionic and covalent bonds" },
            summary: {
              ar: "متى الإلكترون بينتقل ومتى بيتشارك، وخصائص كل نوع من المركبات.",
              en: "When an electron transfers and when it is shared, plus the properties that follow.",
            },
            points: [
              { ar: "الرابطة الأيونية في الأملاح", en: "Ionic bonding in salts" },
              { ar: "الرابطة التساهمية الأحادية والثنائية", en: "Single and double covalent bonds" },
              { ar: "التناسقية والقطبية", en: "Coordinate bonds and polarity" },
            ],
          },
          {
            id: "atomic-structure-l5",
            slug: "hybridisation",
            minutes: 22,
            title: { ar: "التهجين والأشكال الهندسية", en: "Hybridisation and molecular shape" },
            summary: {
              ar: "ليه الميثان رباعي الأوجه والتكافؤ ده مش هيئة حرف V: تهجين sp3 و sp2 و sp.",
              en: "Why methane is tetrahedral rather than a flat V: sp3, sp2 and sp hybridisation.",
            },
            points: [
              { ar: "أنواع التهجين الثلاثة", en: "The three hybridisation types" },
              { ar: "زوايا الروابط والأشكال", en: "Bond angles and shapes" },
              { ar: "الرابطة باي في الإيثيلين", en: "The pi bond in ethene" },
            ],
          },
          {
            id: "atomic-structure-l6",
            slug: "intermolecular",
            minutes: 18,
            title: { ar: "الرابطة الهيدروجينية وقوى التجاذب", en: "Hydrogen bonding and intermolecular forces" },
            summary: {
              ar: "ليه الماء بيغلي عند ١٠٠ درجة والنشادر أقل رغم إنه أثقل: قوى التجاذب بين الجزيئات.",
              en: "Why water boils at 100 C while heavier ammonia does not: forces between molecules.",
            },
            points: [
              { ar: "الرابطة الهيدروجينية وشروطها", en: "What makes a hydrogen bond" },
              { ar: "قوى فان دير فالس", en: "Van der Waals forces" },
              { ar: "تأثيرها على الغليان والذوبان", en: "Effects on boiling and solubility" },
            ],
          },
        ],
      },
    ],
    quiz: {
      title: { ar: "اختبار التركيب الذري والروابط", en: "Atomic structure and bonding quiz" },
      minutes: 7,
      questions: [
        {
          id: "atomic-structure-q1",
          q: { ar: "العدد الكمي الرئيسي n بيحدد؟", en: "The principal quantum number n determines..." },
          options: [{ ar: "شكل المجال", en: "orbital shape" }, { ar: "مستوى الطاقة الرئيسي", en: "the main energy level" }, { ar: "اتجاه الدوران", en: "spin direction" }, { ar: "عدد النيوترونات", en: "the neutron count" }],
          correct: 1,
          explain: { ar: "n بيحدد المستوى الرئيسي وحجم المنطقة اللي بيدور فيها الإلكترون.", en: "n sets the main energy level and the size of the region the electron occupies." },
        },
        {
          id: "atomic-structure-q2",
          q: { ar: "شكل الجزيء في الميثان CH4 هو؟", en: "The shape of methane, CH4, is..." },
          options: [{ ar: "مستوٍ مربع", en: "square planar" }, { ar: "رباعي الأوجه", en: "tetrahedral" }, { ar: "خطي", en: "linear" }, { ar: "هرمي ثلاثي", en: "trigonal pyramidal" }],
          correct: 1,
          explain: { ar: "التهجين sp3 بيدي أربع روابط بزاوية ١٠٩.٥ درجة وشكل رباعي الأوجه.", en: "sp3 hybridisation gives four bonds at 109.5 degrees, a tetrahedron." },
        },
        {
          id: "atomic-structure-q3",
          q: { ar: "التوزيع الإلكتروني للصوديوم ١١Na هو؟", en: "The electron configuration of sodium (11) is..." },
          options: [{ ar: "1s2 2s2 2p6 3s1", en: "1s2 2s2 2p6 3s1" }, { ar: "1s2 2s2 2p6 3s2", en: "1s2 2s2 2p6 3s2" }, { ar: "1s2 2s2 2p5 3s2", en: "1s2 2s2 2p5 3s2" }, { ar: "1s2 2s2 2p6 3p1", en: "1s2 2s2 2p6 3p1" }],
          correct: 0,
          explain: { ar: "١١ إلكترون: ٢ + ٢ + ٦ + ١، والإلكترون الأخير في 3s.", en: "Eleven electrons fill 2 + 2 + 6, leaving one in 3s." },
        },
        {
          id: "atomic-structure-q4",
          q: { ar: "الماء بيغلي عند درجة أعلى من كبريتيد الهيدروجين بسبب؟", en: "Water boils higher than hydrogen sulfide because of..." },
          options: [{ ar: "الرابطة الهيدروجينية", en: "hydrogen bonding" }, { ar: "كتلته الأقل", en: "its lower mass" }, { ar: "طبيعته الأيونية", en: "its ionic nature" }, { ar: "عدم قطبيته", en: "its non-polarity" }],
          correct: 0,
          explain: { ar: "الرابطة الهيدروجينية بين جزيئات الماء (H مع O عالية الكهروسلبية) بتحتاج طاقة أكبر للكسر.", en: "Hydrogen bonds between water molecules, with H attached to very electronegative O, take more energy to break." },
        },
      ],
    },
  },
  {
    id: "solutions",
    slug: "solutions",
    order: 6,
    tone: "green",
    glyph: "flask",
    title: { ar: "المحاليل والتركيز", en: "Solutions and Concentration" },
    kicker: { ar: "كل معمل بيدأ من هنا", en: "Every lab starts here" },
    blurb: {
      ar: "الذوبانية ووحدات التركيز، والتحليل الحجمي، والأس الهيدروجيني، والمحاليل المنظمة.",
      en: "Solubility and concentration units, titration, pH and buffer solutions.",
    },
    level: { ar: "الثانوية العامة - كيمياء", en: "Thanaweya Amma - Chemistry" },
    modules: [
      {
        id: "solutions-m1",
        title: { ar: "المحاليل والذوبانية", en: "Solutions and solubility" },
        lessons: [
          {
            id: "solutions-l1",
            slug: "solubility",
            minutes: 18,
            free: true,
            title: { ar: "أنواع المحاليل وعوامل الذوبان", en: "Types of solutions and what dissolves" },
            summary: {
              ar: "ليه الملح بيذوب في الماء والزيت لأ، وإزاي الحرارة والضغط بيغيروا الذوبانية.",
              en: "Why salt dissolves in water but not in oil, and how heat and pressure change solubility.",
            },
            points: [
              { ar: "المذيب القطبي وغير القطبي", en: "Polar and non-polar solvents" },
              { ar: "محلول مشبع وفوق مشبع", en: "Saturated and supersaturated" },
              { ar: "تأثير الحرارة على ذوبانية الغازات", en: "Heat and gas solubility" },
            ],
          },
          {
            id: "solutions-l2",
            slug: "concentration-units",
            minutes: 22,
            title: { ar: "المولارية والمولالية والنسبة المئوية", en: "Molarity, molality and percentage" },
            summary: {
              ar: "الفرق بين M و m و %، والتحويل بينهم في خطوات ثابتة.",
              en: "Molarity versus molality versus percent, with a fixed set of conversion steps.",
            },
            points: [
              { ar: "M = مولات المذاب / لتر المحلول", en: "M = moles of solute per litre of solution" },
              { ar: "المولالية وعلاقتها بالكتلة", en: "Molality uses mass of solvent" },
              { ar: "التخفيف: M1V1 = M2V2", en: "Dilution: M1V1 = M2V2" },
            ],
          },
        ],
      },
      {
        id: "solutions-m2",
        title: { ar: "المعايرة والحموض", en: "Titration and acids" },
        lessons: [
          {
            id: "solutions-l3",
            slug: "titration",
            minutes: 20,
            title: { ar: "التحليل الحجمي (المعايرة)", en: "Volumetric analysis (titration)" },
            summary: {
              ar: "خطوات المعايرة، ونقطة التكافؤ، وحساب تركيز مجهول من حجم معروف.",
              en: "Titration steps, the equivalence point, and finding an unknown concentration.",
            },
            points: [
              { ar: "الدليل المناسب لكل نوع معايرة", en: "Choosing the right indicator" },
              { ar: "حسابات المعايرة بالمعادلة الموزونة", en: "Stoichiometry of the titration" },
              { ar: "أخطاء المعايرة الشائعة", en: "Common titration errors" },
            ],
          },
          {
            id: "solutions-l4",
            slug: "ph",
            minutes: 20,
            title: { ar: "الأس الهيدروجيني وحساباته", en: "pH and its calculations" },
            summary: {
              ar: "pH = -log[H+]، والعلاقة مع pOH، وحساب pH لمحلول حمض قوي أو قاعدة قوية.",
              en: "pH = -log[H+], its link to pOH, and computing pH for strong acids and bases.",
            },
            points: [
              { ar: "السلم من ٠ لـ ١٤", en: "The 0 to 14 scale" },
              { ar: "Kw عند ٢٥ درجة", en: "Kw at 25 C" },
              { ar: "حساب pH في حالات متقدمة", en: "Harder pH cases" },
            ],
          },
          {
            id: "solutions-l5",
            slug: "buffers",
            minutes: 18,
            title: { ar: "المحاليل المنظمة والتخفيف", en: "Buffer solutions and dilution" },
            summary: {
              ar: "ليه الدم بيفضل pH ثابت، وإزاي المحلول المنظم بيقاوم إضافة حمض أو قاعدة.",
              en: "Why blood holds a steady pH, and how a buffer resists added acid or base.",
            },
            points: [
              { ar: "مكونات المحلول المنظم", en: "What a buffer is made of" },
              { ar: "معادلة هندرسون", en: "The Henderson equation" },
              { ar: "التخفيف وأثره على pH", en: "Dilution and pH" },
            ],
          },
        ],
      },
    ],
    quiz: {
      title: { ar: "اختبار المحاليل والتركيز", en: "Solutions and concentration quiz" },
      minutes: 7,
      questions: [
        {
          id: "solutions-q1",
          q: { ar: "محلول يحتوي ٠.٥ مول من المذاب في ٢ لتر، تركيزه المولاري؟", en: "A solution with 0.5 mol of solute in 2 litres has a molarity of..." },
          options: [{ ar: "٠.٢٥ M", en: "0.25 M" }, { ar: "٠.٥ M", en: "0.5 M" }, { ar: "١ M", en: "1 M" }, { ar: "٢ M", en: "2 M" }],
          correct: 0,
          explain: { ar: "M = ٠.٥ ÷ ٢ = ٠.٢٥ مول/لتر.", en: "M = 0.5 divided by 2 = 0.25 mol per litre." },
        },
        {
          id: "solutions-q2",
          q: { ar: "محلول pH بتاعه ٣، تركيز أيون الهيدروجين؟", en: "A solution of pH 3 has a hydrogen ion concentration of..." },
          options: [{ ar: "10⁻³ M", en: "10^-3 M" }, { ar: "10³ M", en: "10^3 M" }, { ar: "٣ M", en: "3 M" }, { ar: "10⁻¹¹ M", en: "10^-11 M" }],
          correct: 0,
          explain: { ar: "pH = -log[H+]، يعني [H+] = 10⁻pH = 10⁻³ مول/لتر.", en: "pH = -log[H+], so [H+] = 10^-pH = 10^-3 mol per litre." },
        },
        {
          id: "solutions-q3",
          q: { ar: "في معايرة حمض قوي بقاعدة قوية، الدليل المناسب؟", en: "Titrating a strong acid with a strong base, the right indicator is..." },
          options: [{ ar: "الفينولفثالين", en: "phenolphthalein" }, { ar: "الميثيل البرتقالي", en: "methyl orange" }, { ar: "أي دليل", en: "any indicator" }, { ar: "بدون دليل", en: "none at all" }],
          correct: 0,
          explain: { ar: "نقطة التكافؤ عند pH ٧، والفينولفثالين مداه ٨.٢-١٠ فيناسب معظم حالات الحمض القوي مع القاعدة القوية.", en: "The equivalence point sits at pH 7 and phenolphthalein changes at 8.2 to 10, which fits this pair." },
        },
        {
          id: "solutions-q4",
          q: { ar: "المحلول المنظم بيقاوم التغير في pH لأنه؟", en: "A buffer resists pH change because it..." },
          options: [
            { ar: "بيحتوي حمض وقاعدته المرافقة", en: "contains an acid and its conjugate base" },
            { ar: "متعادل تمامًا", en: "is perfectly neutral" },
            { ar: "ماء مقطر", en: "is distilled water" },
            { ar: "خالي من الأيونات", en: "has no ions" },
          ],
          correct: 0,
          explain: { ar: "الزوج الحمض/القاعدة المرافقة بيمتص الأيونات المضافة ويحافظ على نسبة ثابتة.", en: "The acid and its conjugate base soak up added ions and keep the ratio steady." },
        },
      ],
    },
  },
];
