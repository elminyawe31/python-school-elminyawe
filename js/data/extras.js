/* ============ فخاخ + تدريبات السكشن الرابع + توقّع الناتج + المرجع ============ */
window.EXTRAS = {};

/* ---------- الفخاخ (مربوطة بأرقام أسئلة البنك) ---------- */
window.EXTRAS.traps = [
  {
    id: "tr1",
    title: { ar: "النص مقابل العملية الحسابية", en: "String vs math" },
    body: {
      ar: "أي حاجة جوه علامات التنصيص تتطبع حرفيًا زي ما هي: <code>print(\"5+1\")</code> بتطبع <b>5+1</b> مش 6. و<code>'100' + '50'</code> بتعطي <b>'10050'</b> مش 150 — دمج نصوص.",
      en: "Anything inside quotes prints literally: <code>print(\"5+1\")</code> prints <b>5+1</b>, not 6. And <code>'100' + '50'</code> gives <b>'10050'</b>, not 150."
    },
    qs: ["m4", "m22", "m36", "t4", "t99"]
  },
  {
    id: "tr2",
    title: { ar: "الفاصلة vs علامة + في الطباعة", en: "Comma vs plus in print" },
    body: {
      ar: "الفاصلة في <code>print(\"AOU\", \"University\")</code> بتحط مسافة تلقائية، وعلامة + في <code>\"Hello\" + \"World\"</code> بدمج من غير مسافة إلا لو كتبتها بإيدك: <code>\"Hello \" + \"World\"</code>.",
      en: "The comma in <code>print(\"AOU\", \"University\")</code> adds an automatic space; plus joins with none unless you type it yourself."
    },
    qs: ["m9", "m38", "m88", "t6", "t22", "t23"]
  },
  {
    id: "tr3",
    title: { ar: "علامات التنصيص المتداخلة", en: "Nested quotes" },
    body: {
      ar: "عايز تطبع ' → حط النص في \"...\" والعكس صح: <code>print(\"'AOU'\")</code> بتطبع <b>'AOU'</b>. لو حطيت نفس النوع جوه بعض → SyntaxError.",
      en: "To print ' wrap the string in \"...\" and vice versa: <code>print(\"'AOU'\")</code> prints <b>'AOU'</b>. Same type nested → SyntaxError."
    },
    qs: ["m8", "m11", "m12"]
  },
  {
    id: "tr4",
    title: { ar: "int() بتقتطع مش بتقرّب", en: "int() truncates, never rounds" },
    body: {
      ar: "<code>int(3.6)</code> = <b>3</b> مش 4، و<code>int(8.9)</code> = <b>8</b> مش 9 — بايثون بتشيل الكسر خالص. اللي بتقرّب فعلاً هي <code>round()</code>.",
      en: "<code>int(3.6)</code> = <b>3</b>, not 4 — Python chops the fraction. Only <code>round()</code> actually rounds."
    },
    qs: ["m19", "m20", "m100", "t13", "t14"]
  },
  {
    id: "tr5",
    title: { ar: "الفهرسة والتقطيع", en: "Indexing & slicing" },
    body: {
      ar: "العد بيبدأ من <b>0</b>: أول حرف فهرسه صفر. وفي <code>a[2:5]</code> النهاية <b>مش مشمولة</b> — بتاخد 2 و 3 و 4 بس.",
      en: "Counting starts at <b>0</b>, and in <code>a[2:5]</code> the end is <b>excluded</b> — you get 2, 3, 4 only."
    },
    qs: ["m13", "m15", "m16", "t7", "t9"]
  },
  {
    id: "tr6",
    title: { ar: "= و == و !=", en: "= vs == vs !=" },
    body: {
      ar: "<code>=</code> إسناد (خزّن)، <code>==</code> مقارنة مساواة، <code>!=</code> عدم مساواة. الخلط بينهم أكتر غلطة في الامتحان كله.",
      en: "<code>=</code> assigns, <code>==</code> compares, <code>!=</code> is not-equal. Mixing them is the most common exam slip."
    },
    qs: ["m92", "m93", "t25", "t26", "t27"]
  },
  {
    id: "tr7",
    title: { ar: "10 == 10.0 بترجع True", en: "10 == 10.0 is True" },
    body: {
      ar: "int و float بيختلفوا في النوع بس لما القيمة واحدة: <code>10 == 10.0</code> بترجع <b>True</b>. وأي عملية فيها float بترجع float: <code>float(4) + 10</code> = <b>14.0</b>.",
      en: "int and float differ in type but compare by value: <code>10 == 10.0</code> is <b>True</b>. Any float in an operation makes the result float."
    },
    qs: ["m33", "m44", "t32"]
  },
  {
    id: "tr8",
    title: { ar: "range: البداية مشمولة والنهاية لأ", en: "range: start in, stop out" },
    body: {
      ar: "<code>range(5)</code> = 0..4 (خمس قيم بتبدأ صفر). <code>range(3,7)</code> = 3..6. <code>range(1,10,2)</code> = الفردية 1..9. <code>range(10,1,-1)</code> = تنازلي 10..2.",
      en: "<code>range(5)</code> = 0..4; <code>range(3,7)</code> = 3..6; <code>range(1,10,2)</code> = odd 1..9; <code>range(10,1,-1)</code> = 10 down to 2."
    },
    qs: ["m56", "m58", "m59", "m60", "m65", "t40", "t41", "t42", "t43", "t44", "t45", "t46"]
  },
  {
    id: "tr9",
    title: { ar: "break vs continue vs else", en: "break vs continue vs else" },
    body: {
      ar: "<code>break</code> بتقفل الحلقة كلها وبتمنع else بتاعتها. <code>continue</code> بتتخطى الدورة الحالية بس. وelse بتاعة الحلقة بتشتغل بس لو خلصت طبيعي.",
      en: "<code>break</code> exits the loop and skips its else; <code>continue</code> skips one iteration; the loop's else runs only after a clean finish."
    },
    qs: ["m66", "m67", "m71", "t58", "t59", "t60", "t93"]
  },
  {
    id: "tr10",
    title: { ar: "round و floor و ceil", en: "round, floor, ceil" },
    body: {
      ar: "<code>round(2.67)</code> = 3 تقريب، <code>round(2.67,1)</code> = 2.7 خانة عشرية. <code>math.floor(7.4)</code> = 7 تحت، <code>math.ceil(7.4)</code> = 8 فوق. و<code>math.sqrt(9)</code> = <b>3.0</b> float دايمًا.",
      en: "<code>round(2.67)</code> = 3; <code>round(2.67,1)</code> = 2.7; floor goes down, ceil goes up; sqrt always returns float."
    },
    qs: ["m76", "m77", "m80", "m81", "m82", "m83", "m79", "t72"]
  },
  {
    id: "tr11",
    title: { ar: "input() بترجع نص دايمًا", en: "input() always returns str" },
    body: {
      ar: "<code>age = input()</code> وبعدها <code>age + 1</code> → TypeError لأنه نص. الحل: <code>age = int(input())</code> — أو <code>float()</code> للأعداد العشرية.",
      en: "<code>age = input()</code> then <code>age + 1</code> → TypeError because it's a string. Fix: <code>age = int(input())</code>."
    },
    qs: []
  },
  {
    id: "tr12",
    title: { ar: "while بدون تحديث = حلقة لا نهائية", en: "while without update = infinite loop" },
    body: {
      ar: "الحلقة محتاجة حاجة تغيّر شرطها جواها — زي <code>x += 1</code>. لو نسيتها الحلقة مش بتقف أبدًا (وفي امتحانك هتاكل الوقت كله).",
      en: "The loop needs something inside that changes its condition — like <code>x += 1</code>. Without it, it never ends."
    },
    qs: ["m68", "t57"]
  }
];

/* ---------- تدريبات السكشن الرابع (15) ---------- */
window.EXTRAS.practice = [
  { n: 1,
    title: { ar: "بطاقة الطالب", en: "Student card" },
    body: { ar: "اعمل متغيرات لاسم طالب وعمره ومعدله (GPA)، واطبعهم في جملة واحدة بـ f-string.", en: "Create variables for a student's name, age, and GPA. Print them in one sentence using an f-string." },
    starter: 'name = "Yaseen"\nage = 20\ngpa = 3.4\n# اطبع جملة واحدة فيها الثلاثة\n',
    answer: 'name = "Yaseen"\nage = 20\ngpa = 3.4\nprint(f"My name is {name}, I am {age} years old, and my GPA is {gpa}")' },
  { n: 2,
    title: { ar: "فاتورة بخصم", en: "Bill with discount" },
    body: { ar: "اطلب سعر صنف وكميته، واطبع إجمالي الفاتورة بعد خصم 10%.", en: "Ask for an item's price and quantity, then print the total bill after a 10% discount." },
    starter: 'price = float(input("Price: "))\nqty = int(input("Quantity: "))\n# اطبع الإجمالي بعد الخصم\n',
    answer: 'price = float(input("Price: "))\nqty = int(input("Quantity: "))\ntotal = price * qty\ntotal = total - total * 0.1\nprint("Total after discount:", total)' },
  { n: 3,
    title: { ar: "متوسط الدرجات", en: "Average of scores" },
    body: { ar: "اطلب 3 درجات واطبع متوسطهم.", en: "Ask for 3 exam scores and print their average." },
    starter: 's1 = float(input("Score 1: "))\ns2 = float(input("Score 2: "))\ns3 = float(input("Score 3: "))\n# اطبع المتوسط\n',
    answer: 's1 = float(input("Score 1: "))\ns2 = float(input("Score 2: "))\ns3 = float(input("Score 3: "))\navg = (s1 + s2 + s3) / 3\nprint("Average:", avg)' },
  { n: 4,
    title: { ar: "الاسم وسنة الميلاد", en: "Name and birth year" },
    body: { ar: "اطلب اسم المستخدم وسنة ميلاده، واطبع رسالة باسمه وعمره (اعتبر السنة الحالية 2026).", en: "Ask for name and birth year, then print a message with their name and age (assume the current year is 2026)." },
    starter: 'name = input("Name: ")\nyear = int(input("Birth year: "))\n# اطبع الرسالة\n',
    answer: 'name = input("Name: ")\nyear = int(input("Birth year: "))\nage = 2026 - year\nprint(f"{name} will be {age} years old")' },
  { n: 5,
    title: { ar: "الضعف", en: "Double it" },
    body: { ar: "اطلب رقم واطبع ضعفه.", en: "Ask for a number and print its double." },
    starter: 'num = float(input("Number: "))\n# اطبع الضعف\n',
    answer: 'num = float(input("Number: "))\nprint("Double:", num * 2)' },
  { n: 6,
    title: { ar: "اللون المفضل", en: "Favorite color" },
    body: { ar: "اطلب اللون المفضل واطبع جملة بتستخدمه.", en: "Ask for their favorite color and print a sentence using it." },
    starter: 'color = input("Favorite color: ")\n# اطبع جملة\n',
    answer: 'color = input("Favorite color: ")\nprint("My favorite color is", color)' },
  { n: 7,
    title: { ar: "المحفظة", en: "The wallet" },
    body: { ar: "محفظة بـ 500 جنيه. ضيف مرتب 200، اطرح غدا 150، وبعدين ضاعف الباقي — واطبع الرصيد النهائي.", en: "A wallet starts with 500 EGP. Add 200 salary, subtract 150 lunch, then double the rest — print the final balance." },
    starter: "balance = 500\n# ضيف 200، اطرح 150، ضاعف الباقي، اطبع\n",
    answer: "balance = 500\nbalance += 200\nbalance -= 150\nbalance *= 2\nprint(balance)  # 1100" },
  { n: 8,
    title: { ar: "صحّح الغلطة", en: "Fix the bug" },
    body: { ar: "دوّر على الغلط في الكود ده وصحّحه — الكود بيطلب العمر وبعدين بيحاول يضيف 1.", en: "Find and fix the error in this code — it asks for age then tries to add 1." },
    starter: 'age = input("Enter your age: ")\nnext_year = age + 1\nprint("Next year you will be " + next_year)\n',
    answer: 'age = int(input("Enter your age: "))\nnext_year = age + 1\nprint("Next year you will be " + str(next_year))',
    hint: { ar: "input() بترجع نص — و نص + رقم بيولّد TypeError. حوّل الأول.", en: "input() returns str — and str + int is a TypeError. Convert first." } },
  { n: 9,
    title: { ar: "نص 25", en: "The text \"25\"" },
    body: { ar: "خزّن النص \"25\" في متغير، اطبع نوعه، حوّله لرقم، ضيف 5، واطبع الناتج ونوعه الجديد.", en: 'Store "25" as text, print its type, convert to a number, add 5, print result + new type.' },
    starter: 'value = "25"\n# اطبع النوع، حوّل، ضيف 5، اطبع الناتج والنوع الجديد\n',
    answer: 'value = "25"\nprint(type(value))\nvalue = int(value)\nvalue = value + 5\nprint(value)\nprint(type(value))' },
  { n: 10,
    title: { ar: "مؤشر كتلة الجسم BMI", en: "BMI" },
    body: { ar: "اطلب الوزن (كجم) والطول (م)، واحسب واطبع الـ BMI = الوزن ÷ الطول².", en: "Ask weight (kg) and height (m), then calculate BMI = weight / height ** 2." },
    starter: 'weight = float(input("Weight (kg): "))\nheight = float(input("Height (m): "))\n# اطبع الـ BMI\n',
    answer: 'weight = float(input("Weight (kg): "))\nheight = float(input("Height (m): "))\nbmi = weight / height ** 2\nprint("BMI:", bmi)' },
  { n: 11,
    title: { ar: "جمع وضرب", en: "Sum & product" },
    body: { ar: "اطلب رقمين واطبع جمعهم وضربهم.", en: "Ask for two numbers, then print their sum and product." },
    starter: 'a = float(input("First: "))\nb = float(input("Second: "))\n# اطبع الجمع والضرب\n',
    answer: 'a = float(input("First: "))\nb = float(input("Second: "))\nprint("Sum:", a + b)\nprint("Product:", a * b)' },
  { n: 12,
    title: { ar: "القيمة 7.5", en: "The value 7.5" },
    body: { ar: "اعمل متغير قيمته 7.5، واطبع قيمته ونوعه بـ type().", en: "Create a variable with value 7.5 and print its value and type with type()." },
    starter: "x = 7.5\n# اطبع القيمة والنوع\n",
    answer: "x = 7.5\nprint(x)\nprint(type(x))" },
  { n: 13,
    title: { ar: "مساحة مستطيل", en: "Rectangle area" },
    body: { ar: "اطلب الطول والعرض واحسب واطبع مساحة المستطيل.", en: "Ask for length and width, then calculate and print the rectangle's area." },
    starter: 'length = float(input("Length: "))\nwidth = float(input("Width: "))\n# اطبع المساحة\n',
    answer: 'length = float(input("Length: "))\nwidth = float(input("Width: "))\nprint("Area:", length * width)' },
  { n: 14,
    title: { ar: "الاسم والمادة", en: "Name & subject" },
    body: { ar: "اطلب الاسم الأول والمادة المفضلة، واطبع جملة واحدة فيها الاتنين.", en: "Ask for first name and favorite subject, then print one sentence with both." },
    starter: 'first = input("First name: ")\nsubject = input("Favorite subject: ")\n# جملة واحدة بالاتنين\n',
    answer: 'first = input("First name: ")\nsubject = input("Favorite subject: ")\nprint(f"{first} loves {subject}")' },
  { n: 15,
    title: { ar: "مربع ومكعب", en: "Square & cube" },
    body: { ar: "اطلب رقم واطبع مربعه ومكعبه بعامل الأس (**).", en: "Ask for a number and print its square and cube using the ** operator." },
    starter: 'num = float(input("Number: "))\n# اطبع المربع والمكعب\n',
    answer: 'num = float(input("Number: "))\nprint("Square:", num ** 2)\nprint("Cube:", num ** 3)' }
];

/* ---------- توقّع الناتج (أصلي) ---------- */
window.EXTRAS.predict = [
  { q: { ar: "إيه الناتج؟", en: "Output?" }, code: "x = 7\nx = x + 3\nx = x * 2\nprint(x)",
    opts: ["20", "13", "26", "10"], a: 0,
    expl: { ar: "7+3 = 10، بعدين 10*2 = 20 — كل سطر بيشتغل على آخر قيمة.", en: "7+3 = 10, then 10*2 = 20 — each line works on the latest value." } },
  { q: { ar: "إيه الناتج؟", en: "Output?" }, code: 'print(\"5\" + \"5\")\nprint(5 + 5)',
    opts: ["55 ثم 10", "10 ثم 10", "55 ثم 55", "10 ثم 55"], a: 0,
    expl: { ar: "نص+نص = دمج '55'، رقم+رقم = جمع 10.", en: "str+str joins '55'; int+int sums 10." } },
  { q: { ar: "إيه الناتج؟", en: "Output?" }, code: "a = 10\nb = 3\nprint(a // b, a % b)",
    opts: ["3 و 1", "3.33 و 1", "3 و 3", "1 و 3"], a: 0,
    expl: { ar: "// القسمة الصحيحة = 3، و % باقي القسمة = 1.", en: "// floor = 3; % remainder = 1." } },
  { q: { ar: "إيه الناتج؟", en: "Output?" }, code: "for i in range(2, 6):\n    if i % 2 == 0:\n        print(i)",
    opts: ["2 و 4", "2 و 4 و 6", "3 و 5", "6 بس"], a: 0,
    expl: { ar: "من 2 لحد 5، الزوجية بس: 2 و 4.", en: "From 2 to 5, evens only: 2 and 4." } },
  { q: { ar: "إيه الناتج؟", en: "Output?" }, code: 's = \"banana\"\nprint(s.count(\"a\"))',
    opts: ["3", "2", "6", "1"], a: 0,
    expl: { ar: "عدد مرات حرف a في banana = 3.", en: "'a' appears 3 times in banana." } },
  { q: { ar: "إيه الناتج؟", en: "Output?" }, code: "lst = [5, 1, 9]\nlst.append([2, 2])\nprint(len(lst))",
    opts: ["4", "5", "2", "3"], a: 0,
    expl: { ar: "append ضافت القائمة كلها كعنصر واحد → عناصر القائمة 4.", en: "append adds the list as one item → 4 items." } },
  { q: { ar: "إيه الناتج؟", en: "Output?" }, code: "t = (1, 2, 3)\nprint(t + (4,))",
    opts: ["(1, 2, 3, 4)", "TypeError", "(1, 2, 3)(4)", "(5,)"], a: 0,
    expl: { ar: "دمج tuple جديدة — مش تعديل في القديمة.", en: "Concatenation builds a new tuple." } },
  { q: { ar: "إيه الناتج؟", en: "Output?" }, code: 'x = \"10\"\ny = 3\nprint(x * y)',
    opts: ["101010", "30", "13", "TypeError"], a: 0,
    expl: { ar: "نص * رقم = تكرار النص تلات مرات!", en: "str * int repeats the string 3 times!" } },
  { q: { ar: "إيه الناتج؟", en: "Output?" }, code: "print(bool(0), bool(\"\"), bool(5))",
    opts: ["False False True", "True True True", "False False False", "0 0 True"], a: 0,
    expl: { ar: "الصفر والنص الفاضي False، وأي حاجة تانية True.", en: "Zero and empty string are False; anything else is True." } },
  { q: { ar: "إيه الناتج؟", en: "Output?" }, code: 'print(\"a\" in \"cat\", \"z\" in \"cat\")',
    opts: ["True False", "False True", "True True", "False False"], a: 0,
    expl: { ar: "a موجودة في cat، z مش موجودة.", en: "a is in cat; z isn't." } },
  { q: { ar: "إيه الناتج؟", en: "Output?" }, code: "import math\nprint(math.floor(-2.5))",
    opts: ["-3", "-2", "2", "3"], a: 0,
    expl: { ar: "floor بينزل لتحت — أدنى من -2.5 هو -3 مش -2!", en: "floor goes down — below -2.5 is -3, not -2!" } },
  { q: { ar: "إيه الناتج؟", en: "Output?" }, code: "i = 0\nwhile i < 3:\n    i += 1\nprint(i)",
    opts: ["3", "2", "0", "1"], a: 0,
    expl: { ar: "الحلقة بتقف لما i توصل 3 — و print بره الحلقة بيطبع آخر قيمة.", en: "The loop stops when i = 3, printed after the loop." } }
];

/* ---------- المرجع السريع: المحاور السبعة ---------- */
window.EXTRAS.reference = [
  { axis: 1,
    title: { ar: "الطباعة والإدخال والمتغيرات والأنواع", en: "Print, input, variables, types" },
    items: [
      { code: 'print("A", "B")  # A B', desc: { ar: "الفاصلة بتفصل بمسافة", en: "Comma separates with a space" } },
      { code: 'age = 20\nprint(f"Age: {age}")', desc: { ar: "f-string لدمج المتغيرات في نص", en: "f-string embeds variables" } },
      { code: 'name = input("Name: ")', desc: { ar: "المدخل بيتخزن دايمًا كنص str", en: "Input is always stored as str" } },
      { code: "x, y, z = 2, 4, 6", desc: { ar: "إسناد متعدد في سطر", en: "Multiple assignment" } },
      { code: "type(3.5)  # <class 'float'>", desc: { ar: "معرفة نوع القيمة", en: "Check a value's type" } },
      { code: 'int(3.6)  # 3\nfloat(3)  # 3.0\nstr(2) + str(7)  # "27"', desc: { ar: "التحويل — int بتقتطع", en: "Conversions — int truncates" } }
    ] },
  { axis: 2,
    title: { ar: "النصوص والفهرسة والتقطيع", en: "Strings, indexing & slicing" },
    items: [
      { code: 'print("Don\'t!")  # Don\'t!', desc: { ar: "تنصيص متداخل: ' جوه \"", en: "Nested quotes" } },
      { code: '"2" + "75"  # "275"', desc: { ar: "دمج نصوص بدون مسافة", en: "Concatenation joins without space" } },
      { code: 'a = "Hello"\na[0]  # \'H\'\na[-1]  # \'o\'', desc: { ar: "الفهرسة من 0 ومن الآخر بالسالب", en: "Index from 0; negative from end" } },
      { code: '"Hello, World!"[2:5]  # "llo"', desc: { ar: "التقطيع: النهاية مش مشمولة", en: "Slicing: end excluded" } },
      { code: 'len("Hello")  # 5', desc: { ar: "عدد الحروف", en: "Length" } }
    ] },
  { axis: 3,
    title: { ar: "العوامل الحسابية والمقارنة والمنطق", en: "Arithmetic, comparison & logic" },
    items: [
      { code: "10 // 3  # 3\n10 % 3  # 1\n3 ** 2  # 9", desc: { ar: "قسمة صحيحة، باقي، وأس", en: "Floor, remainder, power" } },
      { code: "10 == 10.0  # True\n15 != 10  # True", desc: { ar: "المقارنة بالقيمة مش بالنوع", en: "Compares by value, not type" } },
      { code: "True and False  # False\nTrue or False  # True\nnot True  # False", desc: { ar: "and لازم الاتنين، or واحد، not عكس", en: "and both; or one; not flips" } },
      { code: "x = 50\nx += 20  # 70\nx /= 2  # 35.0", desc: { ar: "الإسناد المختصر", en: "Augmented assignment" } }
    ] },
  { axis: 4,
    title: { ar: "الشروط", en: "Conditionals" },
    items: [
      { code: 'g = 49\nif g >= 50:\n    print("Pass")\nelse:\n    print("Fail")', desc: { ar: "if/else — الزحزحة إجبارية", en: "if/else — indentation required" } },
      { code: 'c = "green"\nif c == "red":\n    print("Stop")\nelif c == "green":\n    print("Go")', desc: { ar: "elif شرط إضافي — فرع واحد بس بيتنفذ", en: "elif — only one branch runs" } }
    ] },
  { axis: 5,
    title: { ar: "الحلقات والتحكم", en: "Loops & control" },
    items: [
      { code: "for i in range(1, 4):\n    print(i ** 2)  # 1 4 9", desc: { ar: "for مع range", en: "for with range" } },
      { code: "range(5)      # 0..4\nrange(3, 7)   # 3..6\nrange(1,10,2)  # 1 3 5 7 9\nrange(10,1,-1) # 10..2", desc: { ar: "أشكال range — النهاية مش مشمولة", en: "range shapes — stop excluded" } },
      { code: "x = 1\nwhile x < 4:\n    print(x)\n    x += 1", desc: { ar: "while — لازم تحديث وإلا لا نهائية", en: "while — update or it never ends" } },
      { code: "if i == 3: break\nif i == 3: continue", desc: { ar: "break تخرج نهائي، continue تتخطى دورة", en: "break exits; continue skips" } },
      { code: 'while cond:\n    ...\nelse:\n    print("End")  # بدون break', desc: { ar: "else بتاعة الحلقة: بتشتغل بس لما تخلص طبيعي", en: "Loop else runs only on clean finish" } }
    ] },
  { axis: 6,
    title: { ar: "الدوال الرياضية و math", en: "Math functions & math module" },
    items: [
      { code: "abs(-10)  # 10\npow(10, 2)  # 100", desc: { ar: "القيمة المطلقة والأس", en: "Absolute value and power" } },
      { code: "round(2.67)   # 3\nround(2.67, 1) # 2.7", desc: { ar: "التقريب — والرقم التاني خانات عشرية", en: "Rounding; 2nd arg = decimals" } },
      { code: "import math\nmath.sqrt(9)   # 3.0\nmath.floor(7.4) # 7\nmath.ceil(7.4)  # 8", desc: { ar: "sqrt float دايمًا، floor تحت، ceil فوق", en: "sqrt always float; floor down; ceil up" } }
    ] },
  { axis: 7,
    title: { ar: "القوائم ودوالها", en: "Lists & their methods" },
    items: [
      { code: "lst = [10, 20, 30]\nlst[-1]  # 30", desc: { ar: "إنشاء وفهرسة من 0 و-1 الأخير", en: "Create; index 0 and -1" } },
      { code: "lst[1] = 99  # تعديل مباشر", desc: { ar: "القائمة مرنة mutable", en: "Lists are mutable" } },
      { code: "a = [1, 2]\na.append(3)\na.insert(1, 9)\na.extend([7, 8])", desc: { ar: "append واحد، insert بمكان، extend كتير", en: "append one; insert at; extend many" } },
      { code: "lst.remove(20)  # أول تطابق\nlst.pop()  # الأخير\nlst.clear()", desc: { ar: "الحذف بأنواعه", en: "Ways to delete" } },
      { code: "lst.sort()\nlst.reverse()\nb = lst.copy()", desc: { ar: "ترتيب، عكس، نسخة مستقلة", en: "Sort, reverse, independent copy" } },
      { code: "'Kiwi' in fruits  # True\n[1, 2] * 2  # [1, 2, 1, 2]\nmax/sum/len", desc: { ar: "العضوية والتكرار والإجماليات", en: "Membership, repetition, aggregates" } }
    ] }
];
