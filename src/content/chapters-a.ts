import type { Chapter } from "./types";

export const chaptersA: Chapter[] = [
  {
    id: "organic",
    slug: "organic",
    order: 1,
    tone: "blue",
    glyph: "hex",
    title: { ar: "الكيمياء العضوية", en: "Organic Chemistry" },
    kicker: { ar: "الباب اللي بيبدأ منه كل حاجة", en: "Where the whole subject starts" },
    blurb: {
      ar: "من ذرة الكربون الواحدة لملايين المركبات: التسمية، والأيزومرات، والهيدروكربونات، والمجموعات الوظيفية، والبوليمرات اللي حواليك في كل مكان.",
      en: "From one carbon atom to millions of compounds: naming, isomers, hydrocarbons, functional groups and the polymers around you.",
    },
    level: { ar: "الثانوية العامة - كيمياء", en: "Thanaweya Amma - Chemistry" },
    modules: [
      {
        id: "organic-m1",
        title: { ar: "أساسيات المركبات العضوية", en: "Foundations of organic compounds" },
        lessons: [
          {
            id: "organic-l1",
            slug: "intro-carbon",
            minutes: 18,
            free: true,
            title: { ar: "مقدمة في الكيمياء العضوية وخصائص الكربون", en: "Intro to organic chemistry and the carbon atom" },
            summary: {
              ar: "ليه الكربون هو أساس الحياة، وإيه اللي بيفرق بين المركب العضوي وغير العضوي، وإزاي نقرا صيغة بنائية من أول نظرة.",
              en: "Why carbon underpins life, what separates organic from inorganic compounds, and how to read a structural formula at a glance.",
            },
            points: [
              { ar: "التكافؤ الرباعي للكربون وسلاسله الطويلة", en: "Carbon has four bonds and forms long chains" },
              { ar: "الفرق بين الصيغة الجزيئية والبنائية", en: "Molecular formula vs structural formula" },
              { ar: "أول قاعدة في التسمية: عدد ذرات الكربون", en: "Naming rule one: count the carbons" },
            ],
          },
          {
            id: "organic-l2",
            slug: "naming-groups",
            minutes: 22,
            title: { ar: "التسمية والمجموعات الوظيفية", en: "Naming and functional groups" },
            summary: {
              ar: "خطوات التسمية بالطريقة المنهجية، والمجموعات الوظيفية الستة اللي بتحدد خواص أي مركب.",
              en: "The step-by-step naming method and the six functional groups that decide how a compound behaves.",
            },
            points: [
              { ar: "اختيار السلسلة الرئيسية وترقيمها", en: "Choosing and numbering the main chain" },
              { ar: "الهيدروكسيل والكربوكسيل والأمين", en: "Hydroxyl, carboxyl and amine groups" },
              { ar: "أخطاء شائعة في الترقيم", en: "Common numbering mistakes" },
            ],
          },
          {
            id: "organic-l3",
            slug: "isomers",
            minutes: 16,
            title: { ar: "الأيزومرات والهياكل البنائية", en: "Isomers and structural formulas" },
            summary: {
              ar: "نفس الصيغة الجزيئية، مركبات مختلفة تمامًا. إزاي ترسم كل الأيزومرات الممكنة من غير ما تنسى واحد.",
              en: "Same molecular formula, different compounds. How to draw every possible isomer without missing one.",
            },
            points: [
              { ar: "الأيزومرات البنائية والفراغية", en: "Structural and stereoisomers" },
              { ar: "طريقة العد المنظم", en: "A systematic way to count them" },
              { ar: "تأثير الأيزومر على درجة الغليان", en: "How branching changes boiling point" },
            ],
          },
        ],
      },
      {
        id: "organic-m2",
        title: { ar: "الهيدروكربونات وتفاعلاتها", en: "Hydrocarbons and their reactions" },
        lessons: [
          {
            id: "organic-l4",
            slug: "alkanes",
            minutes: 20,
            title: { ar: "الألكانات: التحضير والخصائص", en: "Alkanes: preparation and properties" },
            summary: {
              ar: "الهيدروكربونات المشبعة، والاستبدال الجذري، وليه الألكانات مستقرة كيميائيًا.",
              en: "Saturated hydrocarbons, free-radical substitution, and why alkanes are so unreactive.",
            },
            points: [
              { ar: "الاستبدال الجذري بالهالوجين", en: "Radical substitution with halogens" },
              { ar: "الاحتراق الكامل وغير الكامل", en: "Complete and incomplete combustion" },
              { ar: "التكسير الحراري", en: "Thermal cracking" },
            ],
          },
          {
            id: "organic-l5",
            slug: "alkenes-alkynes",
            minutes: 24,
            title: { ar: "الألكينات والألكاينات: الإضافة والبوليمرة", en: "Alkenes and alkynes: addition and polymerisation" },
            summary: {
              ar: "الرابطة المزدوجة هي المفتاح: تفاعلات الإضافة، واختبار بروم، والبلمرة اللي بتعمل البلاستيك.",
              en: "The double bond is the key: addition reactions, the bromine test, and the polymerisation behind plastics.",
            },
            points: [
              { ar: "الإضافة الهالوجينية والهيدروجينية", en: "Halogen and hydrogen addition" },
              { ar: "قاعدة ماركونيكوف", en: "Markovnikov rule" },
              { ar: "البلمرة بالإضافة", en: "Addition polymerisation" },
            ],
          },
          {
            id: "organic-l6",
            slug: "aromatics",
            minutes: 18,
            title: { ar: "المركبات العطرية: البنزين", en: "Aromatic compounds: benzene" },
            summary: {
              ar: "ليه البنزين مستقر رغم إنه غير مشبع، والاستبدال الإلكتروفيلي بأبسط صورة.",
              en: "Why benzene is stable despite being unsaturated, and electrophilic substitution in its simplest form.",
            },
            points: [
              { ar: "الرنين وسحابة باي", en: "Resonance and the pi cloud" },
              { ar: "النيترة والهلجنة", en: "Nitration and halogenation" },
              { ar: "التولوين ومشتقاته", en: "Toluene and its derivatives" },
            ],
          },
        ],
      },
      {
        id: "organic-m3",
        title: { ar: "مجموعات الأكسجين والبوليمرات", en: "Oxygen groups and polymers" },
        lessons: [
          {
            id: "organic-l7",
            slug: "alcohols",
            minutes: 20,
            title: { ar: "الكحولات والفينولات", en: "Alcohols and phenols" },
            summary: {
              ar: "من الإيثانول في المطهرات للجليسرول في الكريمات: الأكسدة، والتجفيف، والقطبية.",
              en: "From the ethanol in sanitisers to the glycerol in creams: oxidation, dehydration and polarity.",
            },
            points: [
              { ar: "الكحول الأولي والثانوي والثالثي", en: "Primary, secondary and tertiary alcohols" },
              { ar: "الأكسدة بمحلول ثاني كرومات البوتاسيوم", en: "Oxidation with acidified dichromate" },
              { ar: "حمضية الفينول مقارنة بالكحول", en: "Phenol acidity versus alcohols" },
            ],
          },
          {
            id: "organic-l8",
            slug: "acids-esters",
            minutes: 22,
            title: { ar: "الأحماض الكربوكسيلية والإسترات والتصبن", en: "Carboxylic acids, esters and saponification" },
            summary: {
              ar: "من الخل للصابون: الأسترة، والتحلل المائي، والتصبن في خطوات واضحة.",
              en: "From vinegar to soap: esterification, hydrolysis and saponification, step by step.",
            },
            points: [
              { ar: "الأسترة الحمضية", en: "Acid-catalysed esterification" },
              { ar: "التحلل المائي القاعدي (التصبن)", en: "Alkaline hydrolysis (saponification)" },
              { ar: "الدهون والزيوت كإسترات", en: "Fats and oils as esters" },
            ],
          },
          {
            id: "organic-l9",
            slug: "polymers",
            minutes: 16,
            title: { ar: "البوليمرات: البلاستيك والألياف", en: "Polymers: plastics and fibres" },
            summary: {
              ar: "البلمرة بالإضافة والتكاثف، والفرق بين البولي إيثيلين والنايلون، وإزاي البوليمر بيتصنع في المصنع.",
              en: "Addition versus condensation polymerisation, polyethylene versus nylon, and how a polymer is made in a plant.",
            },
            points: [
              { ar: "البلمرة بالتكاثف", en: "Condensation polymerisation" },
              { ar: "اللدائن الحرارية والمتصلدة", en: "Thermoplastics and thermosets" },
              { ar: "إعادة تدوير البلاستيك", en: "Recycling plastics" },
            ],
          },
        ],
      },
    ],
    quiz: {
      title: { ar: "اختبار الكيمياء العضوية", en: "Organic chemistry quiz" },
      minutes: 8,
      questions: [
        {
          id: "organic-q1",
          q: { ar: "عدد الروابط التساهمية اللي بيكوّنها ذرة الكربون في المركبات العضوية؟", en: "How many covalent bonds does a carbon atom form in organic compounds?" },
          options: [{ ar: "٢", en: "2" }, { ar: "٣", en: "3" }, { ar: "٤", en: "4" }, { ar: "٦", en: "6" }],
          correct: 2,
          explain: { ar: "الكربون تكافؤه رباعي، وده السبب في قدرته على تكوين سلاسل وحلقات لا نهائية.", en: "Carbon is tetravalent, which is exactly why it can build endless chains and rings." },
        },
        {
          id: "organic-q2",
          q: { ar: "مركب صيغته C4H10، عدد الأيزومرات البنائية الممكنة؟", en: "A compound with formula C4H10 has how many structural isomers?" },
          options: [{ ar: "واحد", en: "One" }, { ar: "اثنان", en: "Two" }, { ar: "ثلاثة", en: "Three" }, { ar: "أربعة", en: "Four" }],
          correct: 1,
          explain: { ar: "البيوتان العادي (سلسلة مستقيمة) و٢-ميثيل بروبان (متفرع). أيزومران فقط.", en: "n-Butane (straight chain) and 2-methylpropane (branched). Only two." },
        },
        {
          id: "organic-q3",
          q: { ar: "إيه اللي بيحصل للبروم المذاب في رابع كلوريد الكربون عند إضافته للإيثين؟", en: "What happens to bromine dissolved in carbon tetrachloride when added to ethene?" },
          options: [
            { ar: "لونه الأحمر البني بيختفي", en: "Its red-brown colour disappears" },
            { ar: "لونه بيبقى أغمق", en: "Its colour deepens" },
            { ar: "بيترسب راسب أبيض", en: "A white precipitate forms" },
            { ar: "مفيش تغير", en: "No change at all" },
          ],
          correct: 0,
          explain: { ar: "البروم بيتضاف على الرابطة المزدوجة ويكوّن ١،٢-ثنائي برومو إيثان عديم اللون، وده اختبار كشف عدم التشبع.", en: "Bromine adds across the double bond forming colourless 1,2-dibromoethane, the classic unsaturation test." },
        },
        {
          id: "organic-q4",
          q: { ar: "التفاعل بين الحمض الكربوكسيلي والكحول في وجود حمض الكبريتيك بيدي؟", en: "A carboxylic acid reacting with an alcohol in the presence of sulfuric acid gives..." },
          options: [{ ar: "إيثر", en: "An ether" }, { ar: "إستر", en: "An ester" }, { ar: "كيتون", en: "A ketone" }, { ar: "ألدهيد", en: "An aldehyde" }],
          correct: 1,
          explain: { ar: "ده تفاعل الأسترة: الحمض + الكحول ⇌ إستر + ماء، ولازم وجود حمض قوي كعامل مساعد.", en: "Esterification: acid + alcohol ⇌ ester + water, with a strong acid as catalyst." },
        },
        {
          id: "organic-q5",
          q: { ar: "تصبن الدهون بالصودا الكاوية بينتج؟", en: "Saponification of fats with sodium hydroxide produces..." },
          options: [
            { ar: "جليسرول وأملاح أحماض دهنية", en: "Glycerol and salts of fatty acids" },
            { ar: "إيثانول وحمض كربوكسيلي", en: "Ethanol and a carboxylic acid" },
            { ar: "جلوكوز وصابون", en: "Glucose and soap" },
            { ar: "أمونيا وأملاح", en: "Ammonia and salts" },
          ],
          correct: 0,
          explain: { ar: "التصبن تحلل مائي قاعدي للإستر الثلاثي، والناتج جليسرول + أملاح الصوديوم للأحماض الدهنية وهي الصابون.", en: "Saponification is alkaline hydrolysis of a triglyceride, giving glycerol plus sodium salts of fatty acids - soap." },
        },
      ],
    },
  },
];
