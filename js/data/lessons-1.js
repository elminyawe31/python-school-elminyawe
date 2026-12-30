/* ============ دروس الأجزاء 1-3 (النصف الأول) ============ */
window.LESSONS = window.LESSONS || {};

/* ---------- الجزء الأول ---------- */
window.LESSONS["p1l1"] = {
  part: "p1",
  title: { ar: "إعداد بايثون وأول كود ليك", en: "Setup & your first code" },
  sub: { ar: "السكشن الأول · إعداد + مفاهيم + Hello World", en: "Section 01 · setup + concepts + Hello World" },
  rule: {
    ar: "بايثون لغة مفسَّرة (Interpreted): بتكتب سطر، والمفسِّر بينفّذه فورًا — عشان كده بتتعلمها بالتجربة في المحرر.",
    en: "Python is interpreted: you write a line and it runs immediately — that's why you learn it by trying."
  },
  examples: [
    {
      head: { ar: "أول كود في حياتك", en: "Your first ever code" },
      code: 'print("Hello, World!")',
      out: "Hello, World!",
      note: { ar: "دالة print بتعرض على الشاشة. أي حاجة جوه علامات التنصيص تتطبع <b>زي ما هي</b>.", en: "print() displays to the screen. Anything inside quotes prints <b>as-is</b>." }
    },
    {
      head: { ar: "بايثون حاسبة كمان", en: "Python is a calculator too" },
      code: "print(2 + 3)\nprint(10 * 5)",
      out: "5\n50",
      note: { ar: "من غير تنصيص، بايثون بتحسب العملية وتطبع الناتج.", en: "Without quotes, Python evaluates the math and prints the result." }
    },
    {
      head: { ar: "التعليق — ملاحظة لنفسك", en: "Comments — notes to yourself" },
      code: '# ده تعليق: بايثون بتتجاهله\nprint("شغال!")  # والكود اللي بعده شغال',
      out: "شغال!",
      note: { ar: "أي حاجة بعد <code>#</code> بيتعمل عليها تجاهل تام — استخدمها ليك انت.", en: "Everything after <code>#</code> is ignored — write it for yourself." }
    }
  ],
  mistake: {
    ar: "الطالب بيكتب <code>print Hello</code> من غير أقواس ولا تنصيص → SyntaxError. الصح: <code>print(\"Hello\")</code> — أقواس + تنصيص.",
    en: "Writing <code>print Hello</code> without parentheses or quotes → SyntaxError. Correct: <code>print(\"Hello\")</code>."
  },
  selftest: [
    { q: { ar: "إيه اللي بيطبع؟", en: "What does this print?" }, code: 'print("2 + 3")', opts: ["5", "2 + 3", "23"], answer: 1, expl: { ar: "جوه التنصيص → نص حرفي، مفيش حساب.", en: "Inside quotes → literal text, no math." } },
    { q: { ar: "إيه ناتج التشغيل؟", en: "What is the output?" }, code: "print(2 + 3)", opts: ["5", "2 + 3", "23"], answer: 0, expl: { ar: "من غير تنصيص → حساب فعلي: 2+3 = 5.", en: "No quotes → real math: 2+3 = 5." } }
  ],
  exercise: {
    ar: "اطبع اسمك في سطر، وبعدها اطبع السنة 2027 (رقم، من غير تنصيص).",
    en: "Print your name on one line, then the number 2027 (no quotes).",
    code: '# اكتب هنا\n'
  }
};

window.LESSONS["p1l2"] = {
  part: "p1",
  title: { ar: "print من جوه — تنصيص وفواصل", en: "print() from the inside — quotes & commas" },
  sub: { ar: "الجزء الأول · أهم درس قبل بنك الأسئلة", en: "Part 1 · the most exam-tested basics" },
  rule: {
    ar: "اللي جوه التنصيص يتطبع حرفيًا، والفاصلة بين قيمتين بتحط <b>مسافة</b> — وعلامة + بتدمج من غير مسافة.",
    en: "Inside quotes prints literally; a comma adds a <b>space</b> between values — plus joins without one."
  },
  examples: [
    {
      head: { ar: "أنواع التنصيص", en: "Quote types" },
      code: "print('single')\nprint(\"double\")",
      out: "single\ndouble",
      note: { ar: "الاثنين نصوص — بس اختار واحدة وكمّل بيها.", en: "Both are strings — pick one style and stick to it." }
    },
    {
      head: { ar: "تنصيص متداخل", en: "Nested quotes" },
      code: 'print("Don\'t panic!")\nprint(\'"ICT" is fun\')',
      out: "Don't panic!\n\"ICT\" is fun",
      note: { ar: "عايز تطبع ' → حط النص في \" ... والعكس صحيح. لو نفس النوع جوه بعض → SyntaxError.", en: "To print ' wrap in \" … and vice versa. Same type nested inside itself → SyntaxError." }
    },
    {
      head: { ar: "الفاصلة vs علامة +", en: "Comma vs plus" },
      code: 'print("AOU", "University")\nprint("AOU" + "University")\nprint("Hello " + "World")',
      out: "AOU University\nAOUUniversity\nHello World",
      note: { ar: "الفاصلة بتحط مسافة تلقائي. الـ + بيدمج من غير مسافة إلا لو كتبتها بنفسك.", en: "Comma adds an automatic space. Plus joins with no space unless you add one." }
    },
    {
      head: { ar: "نص vs رقم — الخلط الشهير", en: "Text vs number — the classic" },
      code: 'print("5+1")\nprint(5+1)\nprint("5" + "1")',
      out: "5+1\n6\n51",
      note: { ar: "جوه التنصيص: طباعة حرفية. بدون: حساب. ونص + نص = دمج مش جمع: \"51\".", en: "In quotes: literal. No quotes: math. And str + str joins: \"51\"." }
    }
  ],
  mistake: {
    ar: "في الامتحان: <code>print(\"5+1\")</code> بتطبع <b>5+1</b> مش 6 — التنصيص بيلغي الحساب. و<code>'2'+'75'</code> بتعطي <b>'275'</b> مش 77.",
    en: "Exam trap: <code>print(\"5+1\")</code> prints <b>5+1</b>, not 6 — quotes cancel the math. And <code>'2'+'75'</code> gives <b>'275'</b>, not 77."
  },
  selftest: [
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: 'print("apple", "banana", "cherry")', opts: ["applebananacherry", "apple banana cherry", "apple, banana, cherry"], answer: 1, expl: { ar: "كل فاصلة تتحول لمسافة واحدة.", en: "Each comma becomes a single space." } },
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: 'print("Don\'t")', opts: ["Don't", "SyntaxError", "Dont"], answer: 0, expl: { ar: "' جوه \" مفيش تعارض → تتطبع عادي.", en: "A ' inside \" is fine → prints normally." } }
  ],
  exercise: {
    ar: "اطبع جملة فيها علامة تنصيص جوه، زي: He said \"Python is easy\"",
    en: 'Print a sentence containing quotes, like: He said "Python is easy"',
    code: '# جرب التنصيص المتداخل هنا\n'
  }
};

/* ---------- الجزء الثاني ---------- */
window.LESSONS["p2l1"] = {
  part: "p2",
  title: { ar: "المتغيرات: قاعدة الإسناد", en: "Variables: the assignment rule" },
  sub: { ar: "السكشن الثاني · متغيرات وأنواع بيانات", en: "Section 02 · variables & data types" },
  rule: {
    ar: "المتغير اسم بيشاور على قيمة — <code>x = 5</code> معناها «خزّن 5 في x»، و = ده إسناد مش مساواة.",
    en: "A variable is a name pointing to a value — <code>x = 5</code> means \"store 5 in x\"; = is assignment, not equality."
  },
  examples: [
    {
      head: { ar: "إسناد وإعادة إسناد", en: "Assign & reassign" },
      code: "x = 10\nprint(x)\nx = 20\nprint(x)",
      out: "10\n20",
      note: { ar: "قيمة المتغير آخر حاجة اتحطت فيه.", en: "A variable holds whatever was assigned last." }
    },
    {
      head: { ar: "إسناد متعدد", en: "Multiple assignment" },
      code: "x, y, z = 2, 4, 6\nprint(x, y, z)",
      out: "2 4 6",
      note: { ar: "بايثون بتوزّع القيم على المتغيرات بالترتيب — سؤال شهير في البنك.", en: "Python spreads values to names in order — a classic bank question." }
    },
    {
      head: { ar: "المتغير في العملية", en: "Variables in expressions" },
      code: "x = 10\ny = 20\nz = x + y\nprint(z)",
      out: "30",
      note: { ar: "بايثون بتقرأ الحاجة الجوه المتغيرات وتحسب.", en: "Python reads the values and computes." }
    },
    {
      head: { ar: "أسماء صح وغلط جنب بعض", en: "Valid vs invalid names" },
      code: "age = 20        # ✓ حروف/أرقام/شرطة سفلية\nmy_age = 20      # ✓ snake_case\nage2 = 20       # ✓ الرقم في الآخر\n# 2age = 20     # ✗ يبدأ برقم\n# my-age = 20   # ✗ شرطة ناقص\n# class = 20   # ✗ كلمة محجوزة\nprint(age, my_age, age2)",
      out: "20 20 20",
      note: { ar: "اسم متغير يبدأ بحرف أو _، وأحرف إنجليزية بس، ومينفعش كلمة محجوزة زي class و if و for.", en: "Start with a letter or _, English letters only, never a reserved word like class/if/for." }
    }
  ],
  mistake: {
    ar: "<code>=</code> إسناد و <code>==</code> مقارنة. في الامتحان بيسألوك: «إيه اللي بيساوي؟» — والفرق بينهم دي غلطة بتتكلف درجات.",
    en: "<code>=</code> assigns, <code>==</code> compares. Mixing them up is a guaranteed mark-loser."
  },
  selftest: [
    { q: { ar: "إيه اللي جوه z؟", en: "What is z?" }, code: "x, y, z = 2, 4, 6", opts: ["2", "6", "4", "Error"], answer: 1, expl: { ar: "بالترتيب: x=2, y=4, z=6.", en: "In order: x=2, y=4, z=6." } },
    { q: { ar: "إيه اللي جوه my_var؟", en: "What is my_var?" }, code: "my_var = 5\nmy_var = my_var + 3\nprint(my_var)", opts: ["5", "3", "8", "53"], answer: 2, expl: { ar: "بيقرأ القيمة القديمة (5)، بيضيف 3، ويرجع يخزن 8.", en: "Reads the old value (5), adds 3, stores 8." } }
  ],
  exercise: {
    ar: "متغيرين: x فيه 5 و y فيه 10 — بدّل قيمتهم من غير ما تكتب 5 أو 10 من جديد، واطبعهم بعد التبديل.",
    en: "Two variables: x = 5 and y = 10 — swap their values without writing 5 or 10 again, then print them.",
    code: "x = 5\ny = 10\n# بدّل القيم هنا واطبع x و y\n"
  }
};

window.LESSONS["p2l2"] = {
  part: "p2",
  title: { ar: "أنواع البيانات والتحويل", en: "Data types & conversion" },
  sub: { ar: "int · float · str · bool — و type() و int() و float() و str()", en: "int · float · str · bool — type() and int()/float()/str()" },
  rule: {
    ar: "كل قيمة ليها نوع — <code>int</code> صحيح، <code>float</code> عشري، <code>str</code> نص، <code>bool</code> صح/غلط — و <code>type()</code> بتقولك.",
    en: "Every value has a type — <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code> — and <code>type()</code> tells you which."
  },
  examples: [
    {
      head: { ar: "شوف النوع بنفسك", en: "See the type" },
      code: "print(type(3))\nprint(type(3.5))\nprint(type(\"3\"))\nprint(type(True))",
      out: "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>",
      note: { ar: "3 صحيح، 3.5 عشري، \"3\" نص، True منطقي.", en: "3 is int, 3.5 float, \"3\" str, True bool." }
    },
    {
      head: { ar: "int() بتقتطع مش تقرّب!", en: "int() truncates, doesn't round!" },
      code: "print(int(3.4))\nprint(int(3.6))\nprint(int(8.9))",
      out: "3\n3\n8",
      note: { ar: "int() بتحذف الكسر العشري خالص — 3.6 تطلع 3 مش 4. أشهر فخ في البنك كله.", en: "int() chops the fraction — 3.6 becomes 3, not 4. The single most famous bank trap." }
    },
    {
      head: { ar: "float() و str()", en: "float() and str()" },
      code: "print(float(3))\nprint(str(2) + str(7))",
      out: "3.0\n27",
      note: { ar: "float(3) → 3.0. و str(2)+str(7) دمج نصوص: \"27\".", en: "float(3) → 3.0. And str(2)+str(7) joins: \"27\"." }
    },
    {
      head: { ar: "نص رقمي → رقم", en: "Numeric string → number" },
      code: "x = '2'\ny = '75'\nprint(x + y)\nprint(int(x) + int(y))\nprint(float('2.5') + float('2.75'))",
      out: "275\n77\n5.25",
      note: { ar: "'2'+'75' دمج نصوص = '275'. int('2')+int('75') جمع حقيقي = 77. التحويل قبل الجمع!", en: "'2'+'75' joins = '275'. int('2')+int('75') real math = 77. Convert before adding!" }
    }
  ],
  mistake: {
    ar: "<code>int(3.6)</code> بترجع <b>3</b> (اقتطاع) — الطلاب بيجاوبوا 4 بيالتقريب. تذكّر: بايثون بتشيل الكسر، مش بتقرّب.",
    en: "<code>int(3.6)</code> returns <b>3</b> (truncation) — students answer 4 by rounding. Python chops, it doesn't round."
  },
  selftest: [
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: "print(float(4) + 10)", opts: ["14", "14.0", "410.0"], answer: 1, expl: { ar: "أي عملية فيها float بترجع float → 14.0.", en: "Any float in the mix makes the result float → 14.0." } },
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: "x = '2.5'\ny = '2.75'\nprint(x + y)", opts: ["5.25", "2.52.75", "Error"], answer: 1, expl: { ar: "نص + نص = دمج: '2.52.75'. عايز الجمع؟ حوّل بـ float() الأول.", en: "str + str joins: '2.52.75'. Want math? float() first." } }
  ],
  exercise: {
    ar: "أربع قيم: 42 و 4.2 و \"42\" و True — اطبع نوع كل واحدة في سطر، وبعدين اطبع ناتج int(\"42\") + 8.",
    en: 'Four values: 42, 4.2, "42", True — print each one\'s type on its own line, then print int("42") + 8.',
    code: "a = 42\nb = 4.2\nc = \"42\"\nd = True\n# اطبع نوع كل قيمة\n# وبعدين: int(\"42\") + 8\n"
  }
};

window.LESSONS["p2l3"] = {
  part: "p2",
  title: { ar: "العمليات الحسابية و input()", en: "Arithmetic & input()" },
  sub: { ar: "+ - * / // % ** · أولوية العمليات · قراءة مدخلات", en: "+ - * / // % ** · precedence · reading input" },
  rule: {
    ar: "بايثون بتحسب بأولوية معروفة، و <code>input()</code> بترجع <b>نص دايمًا</b> — لو عايز رقم حوّل بـ int() أو float().",
    en: "Python follows math precedence, and <code>input()</code> <b>always returns a string</b> — convert with int()/float() for numbers."
  },
  examples: [
    {
      head: { ar: "العمليات السبعة", en: "The seven operators" },
      code: "print(7 + 3)\nprint(7 - 3)\nprint(7 * 3)\nprint(7 / 2)\nprint(7 // 2)\nprint(7 % 2)\nprint(7 ** 2)",
      out: "10\n4\n21\n3.5\n3\n1\n49",
      note: { ar: "/ قسمة عادية (float دايمًا) · // قسمة صحيحة · % باقي القسمة · ** أس.", en: "/ true division (always float) · // floor division · % remainder · ** power." }
    },
    {
      head: { ar: "الأولوية — الضرب قبل الجمع", en: "Precedence — times before plus" },
      code: "print(2 + 3 * 4)\nprint((2 + 3) * 4)",
      out: "14\n20",
      note: { ar: "زي الرياضيات بالظبط. الأقواس بتفرض ترتيبك.", en: "Just like math. Parentheses force your order." }
    },
    {
      head: { ar: "input() في الموقع ده", en: "input() on this site" },
      code: 'name = input("Enter your name: ")\nprint("Hello,", name)',
      out: "Enter your name: Yaso\nHello, Yaso",
      note: { ar: "جرّبها في المحرر تحت — الـ prompt بيظهر جوه التيرمينال وانت تكتب فيه وتدوس Enter.", en: "Try it in the editor below — the prompt appears in the terminal and you type there." }
    },
    {
      head: { ar: "الإسناد المختصر", en: "Augmented assignment" },
      code: "i = 5\ni += 1\nprint(i)\nx = 50\nx *= 2\nprint(x)",
      out: "6\n100",
      note: { ar: "i += 1 اختصار لـ i = i + 1 — بيتكرر في الحلقات كتير.", en: "i += 1 is short for i = i + 1 — loops use it constantly." }
    }
  ],
  mistake: {
    ar: "أشهر غلطة: <code>age = input()</code> وبعدها <code>age + 1</code> → TypeError (نص + رقم مفيش). الحل: <code>age = int(input())</code>. دي بالظبط سؤال 8 في تدريبات السكشن الرابع.",
    en: "Top error: <code>age = input()</code> then <code>age + 1</code> → TypeError (str + int). Fix: <code>age = int(input())</code>. This is exactly Section 04 exercise 8."
  },
  selftest: [
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: "print(10 // 3)\nprint(10 % 3)", opts: ["3.33 و 1", "3 و 1", "3 و 3"], answer: 1, expl: { ar: "// بتاخد الجزء الصحيح (3) و % باقي القسمة (1).", en: "// keeps the whole part (3), % keeps the remainder (1)." } },
    { q: { ar: "input() بترجع نوع إيه؟", en: "What type does input() return?" }, code: 'x = input("Num: ")  # 5', opts: ["int", "float", "str", "bool"], answer: 2, expl: { ar: "دايمًا نص str — حتى لو كتبت رقم. حوّل بنفسك.", en: "Always str — even digits. Convert yourself." } }
  ],
  exercise: {
    ar: "اطلب عدد ثواني واطبعه بالشكل دقائق:ثواني — مثلًا 125 تبقى 2:5 (استخدم // و %).",
    en: 'Ask for seconds and print them as minutes:seconds — e.g. 125 becomes 2:5 (use // and %).',
    code: "total = int(input(\"Seconds: \"))\n# الدقائق = ؟ والثواني المتبقية = ؟\n"
  }
};

/* ---------- الجزء الثالث ---------- */
window.LESSONS["p3l1"] = {
  part: "p3",
  title: { ar: "النصوص: فهرسة وتقطيع", en: "Strings: indexing & slicing" },
  sub: { ar: "المحاضرة الثالثة · a[0] و a[2:5] و len()", en: "Lecture 3 · a[0], a[2:5], len()" },
  rule: {
    ar: "العد بيبدأ من <b>0</b>، وفي التقطيع <code>a[start:end]</code> النهاية <b>مش مشمولة</b>.",
    en: "Counting starts at <b>0</b>, and in <code>a[start:end]</code> the end is <b>excluded</b>."
  },
  examples: [
    {
      head: { ar: "الفهرسة من الصفر", en: "Index from zero" },
      code: 'a = "Hello, World!"\nprint(a[0])\nprint(a[1])\nprint(a[2])',
      out: "H\ne\nl",
      note: { ar: "H في الفهرس 0 مش 1 — أول حرف رقمه صفر.", en: "H is index 0 not 1 — the first character is zero." }
    },
    {
      head: { ar: "فهرسة سالبة — من الآخر", en: "Negative indexing — from the end" },
      code: 'a = "Hello"\nprint(a[-1])\nprint(a[-2])',
      out: "o\nl",
      note: { ar: "-1 آخر حرف، -2 اللي قبله… مفيد لجلب آخر عنصر بسرعة.", en: "-1 is the last char, -2 the one before… handy for grabbing the end." }
    },
    {
      head: { ar: "التقطيع: النهاية مش مشمولة", en: "Slicing: end excluded" },
      code: 'a = "Hello, World!"\nprint(a[2:5])\nprint(a[4:10])\nprint(len(a))',
      out: "llo\no, Wor\n13",
      note: { ar: "a[2:5] بتاخد الفهارس 2 و 3 و 4 بس — الـ 5 مبيدخلش. و len() بتعد كل الحروف (المسافة بتتعد).", en: "a[2:5] takes indexes 2, 3, 4 only — 5 stays out. len() counts every char (spaces too)." }
    }
  ],
  mistake: {
    ar: "في البنك بيجي: «في <code>a[2:5]</code> الحرف رقم 5 مشمول؟» — الإجابة <b>False</b>. و«في Hello حرف H فهرس 1؟» — <b>False</b>، فهرسه 0.",
    en: "The bank asks: \"is index 5 included in <code>a[2:5]</code>?\" — <b>False</b>. And \"is H at index 1 in Hello?\" — <b>False</b>, it's 0."
  },
  selftest: [
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: 'a = "Hello, World!"\nprint(a[4:10])', opts: ["o, Worl", "o, Wor", "World"], answer: 1, expl: { ar: "من 4 لحد 10 غير مشمول: o, Wor.", en: "From 4 up to but excluding 10: o, Wor." } },
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: 'print("Egypt"[-1])', opts: ["p", "t", "E"], answer: 1, expl: { ar: "-1 = آخر حرف.", en: "-1 = last char." } }
  ],
  exercise: {
    ar: 'اطبع أول 3 حروف وآخر 3 حروف من كلمة "Python School" بالتقطيع.',
    en: 'Print the first 3 and last 3 characters of "Python School" using slicing.',
    code: 's = "Python School"\n# اطبع أول 3 وآخر 3\n'
  }
};
