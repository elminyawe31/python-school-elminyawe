/* ============ دروس الأجزاء 5 و 6 و 7 ============ */

window.LESSONS["p5l1"] = {
  part: "p5",
  title: { ar: "Lists: الإنشاء والفهرسة والتعديل", en: "Lists: create, index, update" },
  sub: { ar: "السكشن الخامس · قوائم مرنة بتقبل التعديل", en: "Section 05 · flexible, editable collections" },
  rule: {
    ar: "القائمة بـ <code>[]</code> — مرنة (mutable)، بتفهرس من 0، وتقبل التكرار وخلط الأنواع.",
    en: "Lists use <code>[]</code> — mutable, indexed from 0, allow duplicates and mixed types."
  },
  examples: [
    {
      head: { ar: "إنشاء وفهرسة", en: "Create & index" },
      code: "lst = [10, 20, 30]\nprint(lst[0])\nprint(lst[-1])\nprint(lst[1:3])",
      out: "10\n30\n[20, 30]",
      note: { ar: "زي النصوص بالظبط: أول عنصر 0، و[-1] الأخير، والتقطيع [1:3] ياخد 1 و 2 بس.", en: "Exactly like strings: 0 first, -1 last, slice [1:3] takes 1 and 2 only." }
    },
    {
      head: { ar: "القائمة بتتعدل — مش زي الـ Tuple", en: "Lists are mutable — unlike tuples" },
      code: "fruits = [\"Apple\", \"Kiwi\", \"Mango\"]\nfruits[1] = \"Plum\"\nprint(fruits)",
      out: "['Apple', 'Plum', 'Mango']",
      note: { ar: "غيّرنا العنصر رقم 1 (Kiwi) لـ Plum — القائمة استقبلت التعديل في مكانها.", en: "We replaced index 1 (Kiwi) with Plum — the list changed in place." }
    },
    {
      head: { ar: "in و len و max و min و sum", en: "in, len, max, min, sum" },
      code: "lst = [4, 8, 15, 16]\nprint(8 in lst)\nprint(3 in lst)\nprint(len(lst))\nprint(max(lst), min(lst), sum(lst))",
      out: "True\nFalse\n4\n16 4 43",
      note: { ar: "in بتسأل «فيه عنصر كده؟»، len بتعدّ، و max/min/sum بيشتغلوا على الأرقام.", en: "in asks \"is it there?\", len counts, and max/min/sum work over numbers." }
    },
    {
      head: { ar: "+ و * على القوائم", en: "+ and * on lists" },
      code: "a = [1, 2]\nb = [3, 4]\nprint(a + b)\nprint(a * 2)",
      out: "[1, 2, 3, 4]\n[1, 2, 1, 2]",
      note: { ar: "+ بتدمج قائمتين في واحدة جديدة، و * بتكرر محتوى القائمة.", en: "+ merges into a new list; * repeats the content." }
    }
  ],
  mistake: {
    ar: "الطلاب بيسألوا عن <code>IndexError</code> — السبب دايمًا إنك طلبت فهرس مش موجود: قائمة فيها 3 عناصر → أكبر فهرس <b>2</b> مش 3 (لأن العد من 0).",
    en: "IndexError always means you asked for a missing index: 3 items → biggest index is <b>2</b>, not 3 (0-based)."
  },
  selftest: [
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: "lst = [10, 20, 30]\nprint(lst[1:3])", opts: ["[10, 20]", "[20, 30]", "[20]"], answer: 1, expl: { ar: "من الفهرس 1 لحد 3 غير مشمول → [20, 30].", en: "From index 1 up to (excluding) 3 → [20, 30]." } },
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: "print([10, 20, 30][-2])", opts: ["10", "20", "30"], answer: 1, expl: { ar: "-2 = التاني من الآخر = 20.", en: "-2 = second from the end = 20." } }
  ],
  exercise: {
    ar: "اعمل قائمة بأرقام، غيّر أول عنصر، واطبع القائمة و sum بتاعها.",
    en: "Make a list of numbers, change the first item, print the list and its sum.",
    code: "nums = [5, 10, 15]\n# عدّل أول عنصر واطبع sum\n"
  }
};

window.LESSONS["p5l2"] = {
  part: "p5",
  title: { ar: "دوال القوائم كلها", en: "Every list method" },
  sub: { ar: "append · insert · extend · remove · pop · clear · count · index · sort · reverse · copy", en: "append · insert · extend · remove · pop · clear · count · index · sort · reverse · copy" },
  rule: {
    ar: "append بتضيف <b>عنصر واحد</b> في الآخر — والباقي كل واحد له شغلة محددة. جرّبهم كلهم تحت.",
    en: "append adds <b>one item</b> at the end — each of the rest has one precise job. Try them all below."
  },
  examples: [
    {
      head: { ar: "append و insert و extend", en: "append, insert, extend" },
      code: "a = [1, 2]\na.append(3)\nprint(a)\na.insert(1, 9)\nprint(a)\na.extend([7, 8])\nprint(a)",
      out: "[1, 2, 3]\n[1, 9, 2, 3]\n[1, 9, 2, 3, 7, 8]",
      note: { ar: "append: عنصر واحد في الآخر · insert(فهرس، عنصر): في مكان محدد وبيزح الباقي · extend: بيدمج عناصر قائمة تانية فرادى.", en: "append: one item at the end · insert(index, item): at a spot, shifting the rest · extend: merges another list's items one by one." }
    },
    {
      head: { ar: "remove و pop و clear", en: "remove, pop, clear" },
      code: "nums = [10, 20, 30, 20]\nnums.remove(20)\nprint(nums)\nlast = nums.pop()\nprint(nums, last)\nnums.pop(0)\nprint(nums)\nnums.clear()\nprint(nums)",
      out: "[10, 30, 20]\n[10, 30] 20\n[30]\n[]",
      note: { ar: "remove(قيمة): بيشيل أول تطابق · pop(): بيشيل ويرجّع الأخير (أو فهرس محدد) · clear(): بيفضي القائمة كلها.", en: "remove(value): deletes the first match · pop(): removes & returns the last (or given index) · clear(): empties it." }
    },
    {
      head: { ar: "count و index", en: "count and index" },
      code: "nums = [1, 2, 1, 3, 1]\nprint(nums.count(1))\nprint(nums.index(3))",
      out: "3\n3",
      note: { ar: "count(قيمة): عدد مرات تكرارها · index(قيمة): فهرس أول ظهور ليها (لو مش موجودة → ValueError).", en: "count(value): occurrences · index(value): first appearance index (ValueError if absent)." }
    },
    {
      head: { ar: "sort و reverse و copy", en: "sort, reverse, copy" },
      code: "nums = [3, 1, 2]\nnums.sort()\nprint(nums)\nnums.reverse()\nprint(nums)\nb = nums.copy()\nb.append(99)\nprint(nums, b)",
      out: "[1, 2, 3]\n[3, 2, 1]\n[3, 2, 1] [3, 2, 1, 99]",
      note: { ar: "sort(): ترتيب تصاعدي (reverse=True للتنازلي) · reverse(): عكس الترتيب الحالي مش ترتيب · copy(): نسخة مستقلة — التعديل في النسخة مايلمسش الأصل.", en: "sort(): ascending (reverse=True for descending) · reverse(): flips current order, doesn't sort · copy(): independent copy — edits don't touch the original." }
    }
  ],
  mistake: {
    ar: "append([5]) بتضيف <b>القائمة كلها كعنصر واحد</b>: [1, [5]] — لو عايز عناصر منفصلة استخدم extend. و sort() بترجّع None فمتكتبش print(nums.sort()).",
    en: "append([5]) adds <b>the whole list as one item</b>: [1, [5]] — use extend for separate items. And sort() returns None, so never print(nums.sort())."
  },
  selftest: [
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: "a = [1, 2]\na.append([3, 4])\nprint(a)", opts: ["[1, 2, 3, 4]", "[1, 2, [3, 4]]"], answer: 1, expl: { ar: "append بتضيف القائمة كعنصر واحد جوه القائمة.", en: "append adds the list itself as a single element." } },
    { q: { ar: "pop() من غير فهرس بيشيل إيه؟", en: "pop() with no index removes?" }, code: "", opts: ["أول عنصر", "آخر عنصر", "عنصر عشوائي"], answer: 1, expl: { ar: "الافتراضي هو الأخير.", en: "Defaults to the last." } },
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: "print([1, 3, 2].reverse())", opts: ["[2, 3, 1]", "None", "[1, 2, 3]"], answer: 1, expl: { ar: "reverse() بتعدل القائمة في مكانها وترجع None — اطبع القائمة بعد كده.", en: "reverse() mutates in place and returns None — print the list after." } }
  ],
  exercise: {
    ar: "قائمة أدوات فيها pen و book: ضيف ruler بالآخر، أدخل bag في الأول، شيل book، واطبع القائمة وطولها.",
    en: 'Tools list with "pen" and "book": append "ruler", insert "bag" at the front, remove "book", print list + length.',
    code: 'tools = ["pen", "book"]\n# ضيف ruler، أدخل bag، شيل book، واطبع\n'
  }
};

window.LESSONS["p6l1"] = {
  part: "p6",
  title: { ar: "Tuples: ثابتة بس شغالة", en: "Tuples: fixed but useful" },
  sub: { ar: "السكشن السادس · إنشاء، ثبات، count و index، تفكيك", en: "Section 06 · create, immutability, count/index, unpacking" },
  rule: {
    ar: "الـ Tuple بـ <code>()</code> — <b>ثابت</b>: ميتعدلش بعد الإنشاء. ثباته ده هو الفرق الجوهري عن القائمة.",
    en: "Tuples use <code>()</code> and are <b>immutable</b>: no edits after creation — that's the key difference from lists."
  },
  examples: [
    {
      head: { ar: "إنشاء وفهرسة وتقطيع", en: "Create, index, slice" },
      code: "t = (10, 20, 30)\nprint(t[0])\nprint(t[-1])\nprint(t[1:3])\nprint(len(t))",
      out: "10\n30\n(20, 30)\n3",
      note: { ar: "الفهرسة والتقطيع زي القوائم بالظبط — الفرق في التعديل بس.", en: "Indexing and slicing work exactly like lists — the difference is editing." }
    },
    {
      head: { ar: "محاولة تعديل → TypeError", en: "Trying to edit → TypeError" },
      code: "t = (10, 20, 30)\n# t[0] = 99   # TypeError: 'tuple' object\n#               does not support item assignment\nprint(\"ثابتة — مايتعدلش\")",
      out: "ثابتة — مايتعدلش",
      note: { ar: "شيل علامة التعليق وجرب بنفسك — بايثون هترفض في وشه. ده سؤال تفرقة List عن Tuple.", en: "Uncomment and try — Python refuses. This is the list-vs-tuple question." }
    },
    {
      head: { ar: "عنصر واحد — الفاصلة إجبارية", en: "Single item — the comma is required" },
      code: "single = (5,)\nprint(single)\nprint(type(single))",
      out: "(5,)\n<class 'tuple'>",
      note: { ar: "(5,) tuple عنصر واحد. أما (5) بدون فاصلة فهي بس رقم بين قوسين.", en: "(5,) is a one-item tuple. (5) without the comma is just the number." }
    },
    {
      head: { ar: "count و index و in و التحويل", en: "count, index, in, conversion" },
      code: "t = (1, 2, 2, 3)\nprint(t.count(2))\nprint(t.index(3))\nprint(2 in t)\nprint(tuple([1, 2, 3]))\nprint(list(t))",
      out: "2\n3\nTrue\n(1, 2, 3)\n[1, 2, 2, 3]",
      note: { ar: "نفس دوال القوائم اللي مش بتعدل. و tuple()/list() بيحوّلوا بينهم.", en: "Same non-mutating methods as lists. tuple()/list() convert between them." }
    },
    {
      head: { ar: "التفكيك unpacking", en: "Unpacking" },
      code: "point = (4, 7)\nx, y = point\nprint(x, y)",
      out: "4 7",
      note: { ar: "كل قيمة بتتوصل لمتغيرها بالترتيب — بنفس فكرة x, y = 2, 4.", en: "Each value lands on its variable in order — like x, y = 2, 4." }
    }
  ],
  mistake: {
    ar: "بنك الأسئلة بيسأل: «Tuple بتتعدل بعد الإنشاء؟» — <b>False</b>. لو امتحانك فيها TypeError على tuple فالسبب إنك حاولت تعدّل عنصر.",
    en: "The bank asks: \"can a tuple change after creation?\" — <b>False</b>. A TypeError on a tuple always means you tried."
  },
  selftest: [
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: "t = (1, 2)\nt += (3,)\nprint(t)", opts: ["(1, 2, 3)", "TypeError", "(1, 2)"], answer: 0, expl: { ar: "الجمع بيعمل tuple جديدة — مش تعديل في القديمة. ده مش ضد الثبات.", en: "Addition builds a new tuple — not editing the old one." } },
    { q: { ar: "type((5)) بترجع إيه؟", en: "What is type((5))?" }, code: "", opts: ["tuple", "int"], answer: 1, expl: { ar: "من غير فاصلة → رقم عادي. الـ tuple الصغير: (5,)", en: "No comma → just a number. The tiny tuple: (5,)" } }
  ],
  exercise: {
    ar: "اعمل tuple فيها درجاتك، واطلب فهرس أعلى درجة وعدد مرات تكرار أقل درجة.",
    en: "Make a tuple of scores, find the index of the max and the count of the min.",
    code: "scores = (70, 95, 55, 95, 55)\n# كمّل هنا\n"
  }
};

window.LESSONS["p6l2"] = {
  part: "p6",
  title: { ar: "Sets: اللي ميتكررش", en: "Sets: no duplicates" },
  sub: { ar: "السكشن السادس · عناصر فريدة وعمليات المجموعات", en: "Section 06 · unique items & set operations" },
  rule: {
    ar: "الـ Set بـ <code>{}</code> — <b>بيمسح المكرر تلقائيًا</b>، ومالوش فهرسة ولا ترتيب.",
    en: "Sets use <code>{}</code> — <b>duplicates vanish automatically</b>, and there's no indexing or order."
  },
  examples: [
    {
      head: { ar: "المكرر بيختفي", en: "Duplicates vanish" },
      code: "s = {1, 2, 2, 3, 3, 3}\nprint(s)\nprint(len(s))",
      out: "{1, 2, 3}\n3",
      note: { ar: "عملنا 6 قيم — Set حفظ 3 بس. ده شغلة إنقاذ حياة في تنظيف البيانات.", en: "We wrote 6 values — the set kept 3. Lifesaver for cleaning data." }
    },
    {
      head: { ar: "مفيش فهرسة", en: "No indexing" },
      code: "s = {1, 2, 3}\n# print(s[0])  # TypeError: 'set' object\n#               is not subscriptable\nprint(1 in s)",
      out: "True",
      note: { ar: "s[0] مرفوضة تمامًا — استخدم in بدل الفهرسة.", en: "s[0] is rejected outright — use in instead." }
    },
    {
      head: { ar: "add و update و remove و discard", en: "add, update, remove, discard" },
      code: "s = {1, 2}\ns.add(3)\nprint(s)\ns.update([4, 5])\nprint(s)\ns.remove(5)\nprint(s)\ns.discard(99)\nprint(s)",
      out: "{1, 2, 3}\n{1, 2, 3, 4, 5}\n{1, 2, 3, 4}\n{1, 2, 3, 4}",
      note: { ar: "add: عنصر واحد · update: كتير · remove لو مش موجود → KeyError، لكن discard مش بيشتكي أبدًا.", en: "add: one item · update: many · remove raises KeyError if missing; discard never complains." }
    },
    {
      head: { ar: "الاتحاد والتقاطع والفرق", en: "Union, intersection, difference" },
      code: "a = {1, 2, 3, 4}\nb = {3, 4, 5}\nprint(a | b)\nprint(a & b)\nprint(a - b)",
      out: "{1, 2, 3, 4, 5}\n{3, 4}\n{1, 2}",
      note: { ar: "| الاتحاد (الكل) · & التقاطع (المشترك) · - الفرق (اللي في a ومش في b).", en: "| union (all) · & intersection (shared) · - difference (in a, not b)." }
    },
    {
      head: { ar: "تنظيف قائمة من المكرر", en: "Dedupe a list" },
      code: "nums = [1, 2, 2, 3, 1]\nunique = list(set(nums))\nprint(unique)",
      out: "[1, 2, 3]",
      note: { ar: "list(set(x)) — أشهر استخدام عملي للـ Set.", en: "list(set(x)) — the most practical set trick." }
    }
  ],
  mistake: {
    ar: "بنك الأسئلة: «remove() و discard() نفس الحكاية؟» — remove بتزعّق لو العنصر مش موجود (KeyError)، discard ساكتة. و set مالوش [0].",
    en: "Bank trap: remove() raises KeyError if missing; discard() stays silent. And sets have no s[0]."
  },
  selftest: [
    { q: { ar: "إيه الناتج؟", en: "Result?" }, code: "print(len({1, 1, 2, 3, 3}))", opts: ["5", "3", "2"], answer: 1, expl: { ar: "المكرر بيتمسح: {1, 2, 3} → 3 عناصر.", en: "Duplicates drop: {1, 2, 3} → 3 items." } },
    { q: { ar: "إيه اللي بيحصل؟", en: "What happens?" }, code: "s = {1, 2}\ns.discard(99)\nprint(s)", opts: ["KeyError", "{1, 2} — ولا حاجة"], answer: 1, expl: { ar: "discard ساكتة حتى لو العنصر مش موجود.", en: "discard stays silent even if missing." } }
  ],
  exercise: {
    ar: "قايمة أصحابك فيها تكرار: Ali و Sara و Ali و Omar — وأصحاب أخوك: Sara و Nada و Omar. مين المشترك بينكم؟ ومين صاحبك إنت بس؟",
    en: 'Your friends list has a duplicate: Ali, Sara, Ali, Omar — your brother\'s friends: Sara, Nada, Omar. Who\'s mutual? Who\'s only yours?',
    code: 'mine = ["Ali", "Sara", "Ali", "Omar"]\nbro = ["Sara", "Nada", "Omar"]\n# المشترك (&) واللي عندك بس (-)\n'
  }
};

window.LESSONS["p7l1"] = {
  part: "p7",
  title: { ar: "مراجعة شاملة قبل الامتحان", en: "Full pre-exam review" },
  sub: { ar: "الملخص في المحاور السبعة + الفخاخ + خطتك", en: "The 7-axis summary + traps + your plan" },
  rule: {
    ar: "المراجعة الصح = تعيد حل الأسئلة اللي غلطت فيها + تفتش الفخاخ — مش تقرأ من أول وجديد.",
    en: "A real review = re-solving your mistakes + hunting the traps — not re-reading everything."
  },
  examples: [],
  mistake: {
    ar: "أكبر غلطة قبل الامتحان: قضاء الوقت في اللي انت عارفه. افتح فلتر «غلطاتي» واشتغل عليه، وبعدين حط امتحان تجريبي بمقعدك.",
    en: "The biggest pre-exam mistake: spending time on what you know. Open the \"my mistakes\" filter, work it, then sit a timed mock."
  },
  selftest: [],
  exercise: {
    ar: "تحدٍّ ختامي بيجمع الحلقات والشروط: من 1 لـ 20 — المتقسم على 3 اطبع Fizz، وعلى 5 Buzz، وعلى الاتنين FizzBuzz، وغير كده اطبع العدد نفسه.",
    en: "A final challenge mixing loops and conditionals: 1 to 20 — multiples of 3 print Fizz, of 5 Buzz, of both FizzBuzz, else the number itself.",
    code: "for i in range(1, 21):\n    # شرطك هنا\n    print(i)\n"
  },
  reviewAxes: [
    { ar: "الطباعة والإدخال والمتغيرات والأنواع", en: "Printing, input, variables, types", page: "p2", qs: [1, 2, 3, 4, 7, 8, 9, 97, 98, 99, 100] },
    { ar: "النصوص والفهرسة والتقطيع", en: "Strings, indexing & slicing", page: "p3", qs: [13, 15, 16, 48] },
    { ar: "العمليات الحسابية والمقارنة والمنطق", en: "Arithmetic, comparison & logic", page: "p3", qs: [22, 23, 33, 38, 39, 44, 45, 46, 47, 50, 51, 52, 53] },
    { ar: "الجمل الشرطية", en: "Conditionals", page: "p3", qs: [40, 41, 42, 43, 54] },
    { ar: "الحلقات والتحكم فيها", en: "Loops & control", page: "p3", qs: [55, 56, 58, 59, 60, 61, 62, 63, 66, 67, 68, 69, 71, 89, 90, 91] },
    { ar: "الدوال الرياضية و math", en: "Math & the math module", page: "p3", qs: [73, 74, 76, 77, 78, 79, 80, 81, 85] },
    { ar: "القوائم Lists ودوالها", en: "Lists & their methods", page: "p5", qs: [] }
  ]
};
