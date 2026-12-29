/* هيكل الموقع: 7 أجزاء على ترتيب المنهج — من غير أيام ولا تواريخ */
window.PARTS = [
  {
    id: "p1",
    ar: "الجزء الأول: أول خطوة في بايثون",
    en: "Part 1: First steps in Python",
    descAr: "إعداد بايثون و VS Code، أول كود، ومعنى إن بايثون لغة مفسَّرة — ودالة print من جوه.",
    descEn: "Python & VS Code setup, your first code, and print() from the inside.",
    lessons: ["p1l1", "p1l2"]
  },
  {
    id: "p2",
    ar: "الجزء الثاني: المتغيرات وأنواع البيانات",
    en: "Part 2: Variables & data types",
    descAr: "المتغيرات وقواعد التسمية، int و float و str، التحويل بين الأنواع، والعمليات الحسابية و input().",
    descEn: "Variables, naming rules, int/float/str, type conversion, arithmetic, and input().",
    lessons: ["p2l1", "p2l2", "p2l3"]
  },
  {
    id: "p3",
    ar: "الجزء الثالث: المحاضرة الثالثة وبنك الأسئلة",
    en: "Part 3: Lecture 3 & the question bank",
    descAr: "النصوص والفهرسة، المقارنات والمنطق، الشروط، الحلقات، ودوال math — قلب بنك الـ 200 سؤال.",
    descEn: "Strings & indexing, comparisons, conditionals, loops, and math functions.",
    lessons: ["p3l1", "p3l2", "p3l3", "p3l4", "p3l5"]
  },
  {
    id: "p4",
    ar: "الجزء الرابع: تدريب عملي وتوقّع الناتج",
    en: "Part 4: Practice & predicting output",
    descAr: "تدريبات السكشن الرابع (متغيرات وأنواع) بـ 15 تمرين، ووضع «توقّع الناتج».",
    descEn: "Section 04 exercises (15 tasks) and the predict-the-output mode.",
    lessons: ["p4l1"]
  },
  {
    id: "p5",
    ar: "الجزء الخامس: القوائم Lists",
    en: "Part 5: Lists",
    descAr: "الإنشاء والفهرسة والتعديل، وكل الدوال: append و insert و remove و pop و sort و غيرها.",
    descEn: "Creating, indexing, updating, and every method: append, insert, remove, pop, sort…",
    lessons: ["p5l1", "p5l2"]
  },
  {
    id: "p6",
    ar: "الجزء السادس: Tuples و Sets",
    en: "Part 6: Tuples & Sets",
    descAr: "الـ Tuple الثابت وعائلته، والـ Set اللي بيمسح المكرر — وعمليات الاتحاد والتقاطع والفرق.",
    descEn: "Immutable tuples and unique-item sets — union, intersection, difference.",
    lessons: ["p6l1", "p6l2"]
  },
  {
    id: "p7",
    ar: "الجزء الأخير: مراجعة شاملة وفخاخ وامتحان",
    en: "Final part: Review, traps & exam",
    descAr: "الملخص الشامل في المحاور السبعة، فخاخ الامتحان، وامتحان تجريبي 80 سؤال موقوت.",
    descEn: "The 7-axis summary, exam traps, and a timed 80-question mock exam.",
    lessons: ["p7l1"]
  }
];

window.LESSON_IDS_ORDER = window.PARTS.flatMap(p => p.lessons);
window.partOfLesson = function (lid) {
  return window.PARTS.find(p => p.lessons.includes(lid));
};
