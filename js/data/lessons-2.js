/* ============ دروس الجزء الثالث (تتمة) + الرابع ============ */

window.LESSONS["p3l2"] = {
  part: "p3",
  title: { ar: "المقارنات والعوامل المنطقية", en: "Comparisons & Boolean logic" },
  sub: { ar: "== != > < >= <= · and · or · not", en: "== != > < >= <= · and · or · not" },
  rule: {
    ar: "المقارنة بترجع <b>True</b> أو <b>False</b> — and لازم الاتنين، or يكفي واحد، not بتعكس.",
    en: "A comparison returns <b>True/False</b> — and needs both, or needs one, not flips."
  },
  examples: [
    {
      head: { ar: "عوامل المقارنة", en: "Comparison operators" },
      code: "print(61.5 >= 50)\nprint(10 == 10.0)\nprint(10 != 7)\nprint(5 > 10)",
      out: "True\nTrue\nTrue\nFalse",
      note: { ar: "10 == 10.0 بترجع True — القيمة متساوية حتى لو النوع مختلف. و == للمقارنة مش =.", en: "10 == 10.0 is True — equal values even with different types. And == compares; = doesn't." }
    },
    {
      head: { ar: "and / or / not", en: "and / or / not" },
      code: "print(10 > 4 and 3 < 5)\nprint(10 < 4 or 3 < 5)\nprint(not (4 > 2))",
      out: "True\nTrue\nFalse",
      note: { ar: "and: لازم الاتنين صح · or: واحد يكفي · not: بتعكس النتيجة.", en: "and: both true · or: one suffices · not: flips the result." }
    },
    {
      head: { ar: "مقارنة نصوص", en: "String comparison" },
      code: "print('amal' < 'ahmed')\nprint('b' > 'a')",
      out: "False\nTrue",
      note: { ar: "بايثون بتقارن حرف بحرف حسب الترتيب الأبجدي. 'amal' vs 'ahmed': الحرف الثاني m > h → 'amal' أكبر → الجملة False.", en: "Python compares letter by letter alphabetically. In 'amal' vs 'ahmed' the 2nd letter m > h, so 'amal' is greater → False." }
    }
  ],
  mistake: {
    ar: "بنك الأسئلة بيسأل: «and بترجع True لو أحد الشروط صح؟» — <b>False</b>، دي or. و«not (4 > 2)» = <b>False</b> لأنها عكست True.",
    en: "The bank asks: \"does and return True if one condition holds?\" — <b>False</b>, that's or. And not (4 > 2) = <b>False</b>."
  },
  selftest: [
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: "print(10 < 4 or 3 < 5)", opts: ["True", "False"], answer: 0, expl: { ar: "or: الشرط التاني صح → كله True.", en: "or: second condition true → whole is True." } },
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: "print(10 > 4 and 3 > 5)", opts: ["True", "False"], answer: 1, expl: { ar: "and: التاني غلط → كله False.", en: "and: second false → whole False." } }
  ],
  exercise: {
    ar: "عرّف رقم grade واطبع True لو ناجح (>= 50) و False لو راسب — في سطر واحد.",
    en: "Define a grade and print True if passing (>= 50), else False — in one line.",
    code: "grade = 49\n# اطبع النتيجة\n"
  }
};

window.LESSONS["p3l3"] = {
  part: "p3",
  title: { ar: "الشروط: if / elif / else", en: "Conditionals: if / elif / else" },
  sub: { ar: "اتخاذ القرار — والمسافة البادئة إجبارية", en: "Decisions — and indentation is mandatory" },
  rule: {
    ar: "if بتنفّذ البلوك لما الشرط True، elif شرط تاني، else الباقي — والـ <b>indentation</b> هو اللي بيميز البلوك.",
    en: "if runs its block when true, elif checks another condition, else catches the rest — <b>indentation</b> defines the block."
  },
  examples: [
    {
      head: { ar: "if بسيطة", en: "Simple if" },
      code: "num = 5\nif num > 0:\n    print(\"Positive number\")",
      out: "Positive number",
      note: { ar: "الشرط صح → البلوك المتزحزح ناحية الشمال اتنفّذ.", en: "Condition true → the indented block ran." }
    },
    {
      head: { ar: "if / else — ناجح ولا راسب", en: "if / else — pass or fail" },
      code: "grade = 49\nif grade >= 50:\n    print(\"Pass\")\nelse:\n    print(\"Fail\")",
      out: "Fail",
      note: { ar: "grade = 49 → الشرط 49 >= 50 غلط → بيتنفّذ else. سؤال بنك مباشر.", en: "grade = 49 → 49 >= 50 false → else runs. A direct bank question." }
    },
    {
      head: { ar: "if / elif / else — الترتيب مهم", en: "if / elif / else — order matters" },
      code: 'color = "green"\nif color == "red":\n    print("Stop")\nelif color == "green":\n    print("Go")\nelse:\n    print("Check")',
      out: "Go",
      note: { ar: "بايثون بتعدّ الفروع من فوق لتحت وتنفّذ <b>أول واحد يحقق</b> وبس.", en: "Python checks top-down and runs the <b>first match only</b>." }
    },
    {
      head: { ar: "المسافة البادئة = بلوك", en: "Indentation = block" },
      code: "x = 10\nif x > 0:\n    x = x * 2\n    print(x)",
      out: "20",
      note: { ar: "السطرين الاتنين جوه البلوك (نفس الزحزحة). لو نسيت الزحزحة → IndentationError.", en: "Both lines are inside the block (same indent). Missing it → IndentationError." }
    }
  ],
  mistake: {
    ar: "بنك الأسئلة: «else بتتنفذ لما شرط if يكون <b>صح</b>؟» — <b>False</b>، else بتتنفذ لما الشرط يبقى غلط. و elseif مش كلمة بايثون — الصح <b>elif</b>.",
    en: "Bank trap: \"does else run when the if condition is <b>true</b>?\" — <b>False</b>; else runs when it's false. And elseif isn't Python — it's <b>elif</b>."
  },
  selftest: [
    { q: { ar: "إيه اللي هيتطبع؟", en: "What prints?" }, code: "x = 10\nif x > 0:\n    x = x * 2\nprint(x)", opts: ["10", "20", "0"], answer: 1, expl: { ar: "print بره الـ if — اتنفذ بعدها بقيمة x الجديدة 20.", en: "print is outside the if — runs after with the new x = 20." } },
    { q: { ar: "إيه الكلمة اللي بتختبر شرط تاني بعد if؟", en: "Which keyword tests another condition after if?" }, code: "", opts: ["elseif", "elif", "else if", "next"], answer: 1, expl: { ar: "elif هي المختصرة بتاعة بايثون.", en: "elif is Python's keyword." } }
  ],
  exercise: {
    ar: "اطلب رقم من المستخدم واطبع Positive لو أكبر من صفر، Negative لو أصغر، و Zero لو صفر.",
    en: "Ask the user for a number and print Positive / Negative / Zero.",
    code: "num = int(input(\"Enter an integer: \"))\n# if / elif / else هنا\n"
  }
};

window.LESSONS["p3l4"] = {
  part: "p3",
  title: { ar: "الحلقات: for و while و range", en: "Loops: for, while, range" },
  sub: { ar: "التكرار — قلب أسئلة المحاضرة الثالثة", en: "Repetition — the heart of Lecture 3 questions" },
  rule: {
    ar: "for مع range لعدد معروف من المرات، while طالما الشرط صح — و <code>break</code> تخرج، <code>continue</code> تتخطى الدورة.",
    en: "for + range for a known count, while as long as true — <code>break</code> exits, <code>continue</code> skips an iteration."
  },
  examples: [
    {
      head: { ar: "range بأشكالها", en: "range shapes" },
      code: "print(list(range(5)))\nprint(list(range(3, 7)))\nprint(list(range(1, 10, 2)))\nprint(list(range(10, 1, -1)))",
      out: "[0, 1, 2, 3, 4]\n[3, 4, 5, 6]\n[1, 3, 5, 7, 9]\n[10, 9, 8, 7, 6, 5, 4, 3, 2]",
      note: { ar: "range(5): 0→4 (خمسة أرقام). range(3,7): من 3 لحد <7. range(1,10,2): بخطوة 2. range(10,1,-1): تنازلي لحد 2.", en: "range(5): 0→4 (five numbers). range(3,7): from 3 to <7. range(1,10,2): step 2. range(10,1,-1): counts down to 2." }
    },
    {
      head: { ar: "حلقة for بسيطة", en: "Simple for loop" },
      code: "for i in range(1, 4):\n    print(i ** 2)",
      out: "1\n4\n9",
      note: { ar: "i بياخد 1, 2, 3 (الـ 4 مش مشمولة) والبلوك بيتربع كل مرة.", en: "i takes 1, 2, 3 (4 excluded) and the block squares each." }
    },
    {
      head: { ar: "while — طالما الشرط صح", en: "while — as long as true" },
      code: "x = 1\nwhile x < 4:\n    print(x)\n    x += 1",
      out: "1\n2\n3",
      note: { ar: "طبع 1، 2، 3 — لما x بقت 4 الشرط بقى غلط والحلقة وقفت. لو نسيت x += 1 → حلقة لا نهائية!", en: "Prints 1, 2, 3 — when x hits 4 the condition fails. Forget x += 1 → infinite loop!" }
    },
    {
      head: { ar: "break و continue جنب بعض", en: "break vs continue" },
      code: "for i in range(5):\n    if i == 3:\n        break\n    print(i)\nprint(\"---\")\nfor i in range(5):\n    if i == 3:\n        continue\n    print(i)",
      out: "0\n1\n2\n---\n0\n1\n2\n4",
      note: { ar: "break: وقفت الحلقة كلها عند 3. continue: اتخطت الـ 3 وكملت لـ 4.", en: "break: stopped the whole loop at 3. continue: skipped 3 and kept going." }
    },
    {
      head: { ar: "else بتاعة الحلقة", en: "Loop else" },
      code: "for i in range(3):\n    print(i)\nelse:\n    print(\"End\")",
      out: "0\n1\n2\nEnd",
      note: { ar: "else بتاعة الحلقة بتتنفذ لو الحلقة خلصت <b>بشكل طبيعي من غير break</b>.", en: "The loop's else runs only if it finished <b>normally without break</b>." }
    }
  ],
  mistake: {
    ar: "أشهر 3 فخاخ: (1) قيمة <b>stop في range مش مشمولة</b> — range(5) فيها 0..4. (2) <b>break بمنع else</b> بتاعة الحلقة. (3) while بتحتاج تحديث المتغير وإلا لا نهائية.",
    en: "Top 3 traps: (1) range's <b>stop is excluded</b> — range(5) is 0..4. (2) <b>break skips the loop's else</b>. (3) while needs an update or it never ends."
  },
  selftest: [
    { q: { ar: "range(5) بتعطي إيه؟", en: "What does range(5) give?" }, code: "", opts: ["1,2,3,4,5", "0,1,2,3,4", "0,1,2,3,4,5"], answer: 1, expl: { ar: "بتبدأ من 0 وتقف قبل الـ 5.", en: "Starts at 0, stops before 5." } },
    { q: { ar: "i**2 لما i=1,2,3 — إيه المطبوع؟", en: "i**2 for i=1,2,3 — printed?" }, code: "for i in range(1,4):\n    print(i**2)", opts: ["1,2,3", "1,4,9", "1,8,27"], answer: 1, expl: { ar: "مربع 1 و 2 و 3 = 1, 4, 9.", en: "Squares of 1, 2, 3 = 1, 4, 9." } },
    { q: { ar: "أول دورة في for i in range(4): print(i**2, i**3) بتطبع إيه؟", en: "First iteration of the loop prints?" }, code: "for i in range(4):\n    print(i**2, i**3)", opts: ["1 1", "0 0", "0 1"], answer: 1, expl: { ar: "أول قيمة i = 0 → 0 0.", en: "First i = 0 → 0 0." } }
  ],
  exercise: {
    ar: "اطبع جدول ضرب الـ 6 من 1×6 لحد 12×6 بالشكل: 1 x 6 = 6",
    en: "Print the 6 times table from 1×6 to 12×6 like: 1 x 6 = 6",
    code: "# استخدم for مع range\n"
  }
};

window.LESSONS["p3l5"] = {
  part: "p3",
  title: { ar: "الدوال الرياضية ومكتبة math", en: "Math functions & the math module" },
  sub: { ar: "abs · pow · round · import math · sqrt · floor · ceil", en: "abs · pow · round · import math · sqrt · floor · ceil" },
  rule: {
    ar: "abs القيمة المطلقة، pow الأس، round التقريب — و <code>import math</code> بيجيب sqrt و floor و ceil.",
    en: "abs for magnitude, pow for power, round for rounding — <code>import math</code> brings sqrt, floor, ceil."
  },
  examples: [
    {
      head: { ar: "الدوال الجاهزة", en: "Built-ins" },
      code: "print(abs(-10))\nprint(pow(10, 2))\nprint(pow(10, 3))\nprint(3 ** 2)",
      out: "10\n100\n1000\n9",
      note: { ar: "abs(-10) = 10 (بتشيل الإشارة) · pow(10,2) = 10² = 100 · و 3 ** 2 نفس pow بس بعامل **.", en: "abs(-10) = 10 (drops the sign) · pow(10,2) = 10² = 100 · 3 ** 2 is ** as the operator." }
    },
    {
      head: { ar: "round — بقرّب فعلًا", en: "round — really rounds" },
      code: "print(round(2.67))\nprint(round(2.67, 1))",
      out: "3\n2.7",
      note: { ar: "round(2.67) لأقرب عدد صحيح = 3. والرقم التاني في round(x, 1) عدد الخانات العشرية = 2.7.", en: "round(2.67) to nearest int = 3; the second arg in round(x, 1) is decimals = 2.7." }
    },
    {
      head: { ar: "import math", en: "import math" },
      code: "import math\nprint(math.sqrt(9))\nprint(math.floor(7.4))\nprint(math.ceil(7.4))",
      out: "3.0\n7\n8",
      note: { ar: "sqrt(9) = 3.0 (<b>float دايمًا</b>) · floor بينزل لتحت (7) · ceil بيطلع لفوق (8).", en: "sqrt(9) = 3.0 (<b>always float</b>) · floor goes down (7) · ceil goes up (8)." }
    }
  ],
  mistake: {
    ar: "الخلط الشهير: round(2.67) = <b>3</b> (تقريب)، بس math.floor(7.4) = <b>7</b> (نزول) و math.ceil(7.4) = <b>8</b> (صعود). و sqrt بترجع 3.0 مش 3.",
    en: "Classic mix-up: round(2.67) = <b>3</b>, but math.floor(7.4) = <b>7</b> and math.ceil(7.4) = <b>8</b>. And sqrt returns 3.0, not 3."
  },
  selftest: [
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: "print(round(2.67, 1))", opts: ["2.6", "2.7", "3"], answer: 1, expl: { ar: "خانة عشرية واحدة → 2.7.", en: "One decimal place → 2.7." } },
    { q: { ar: "إيه الدالة اللي بتقرّب لأقل عدد صحيح؟", en: "Which rounds down to the nearest integer?" }, code: "", opts: ["math.ceil()", "math.floor()", "round()", "abs()"], answer: 1, expl: { ar: "floor = أرضية = تحت.", en: "floor = down." } }
  ],
  exercise: {
    ar: "اطلب رقم عشري واطبع: قيمته المطلقة، مقرّب لخانتين عشريتين، floor و ceil بتوعه.",
    en: "Ask for a decimal and print: abs, rounded to 2 places, floor and ceil.",
    code: "import math\nnum = float(input(\"Enter a decimal: \"))\n# كمّل هنا\n"
  }
};

/* ---------- الجزء الرابع ---------- */
window.LESSONS["p4l1"] = {
  part: "p4",
  title: { ar: "تدريب السكشن الرابع — 15 تمرين", en: "Section 04 drill — 15 exercises" },
  sub: { ar: "متغيرات وأنواع بيانات · تطبيق عملي بإيدك", en: "Variables & types · hands-on practice" },
  rule: {
    ar: "الإجابة الوحيدة اللي بتفرق هي اللي انت <b>كتبت وشغّلت بنفسك</b> — كل تمرين تحت له محرر وحل نموذجي.",
    en: "The only answer that counts is the one <b>you wrote and ran yourself</b> — every exercise has an editor and a model solution."
  },
  examples: [],
  mistake: {
    ar: "في تمرين «صحّح الغلطة»: عمر الطالب بيتخزن من input() كنص ثم بييجي +1 → TypeError. الحل دايمًا: <code>int(input())</code>.",
    en: "In the fix-the-bug task: age from input() is str then +1 → TypeError. The fix is always <code>int(input())</code>."
  },
  selftest: [
    { q: { ar: "BMI = ؟", en: "BMI = ?" }, code: "# weight 70, height 1.75", opts: ["weight * height ** 2", "weight / height ** 2", "weight / height * 2"], answer: 1, expl: { ar: "BMI = الوزن ÷ (الطول²) — قسمة مش ضرب.", en: "BMI = weight / height ** 2 — divided, not multiplied." } }
  ],
  exercise: {
    ar: "افتح صفحة التدريب الكاملة من زر «تدريبات السكشن» — 15 تمرين بترتيبهم، من تحية الطالب لحد BMI.",
    en: 'Open the full practice page via "Section drills" — all 15 tasks in order, from a student greeting to BMI.',
    code: "name = input(\"Enter your name: \")\nprint(f\"Hello, {name}!\")\n# ده أول تمرين — افتح الباقي من صفحة التدريب\n"
  },
  practiceLink: true
};
