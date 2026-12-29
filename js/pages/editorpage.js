/* ============ صفحة المحرر الكاملة ============ */
(function () {
  window.PAGES = window.PAGES || {};
  window.PAGES.editor = {
    render: function (root) {
      var head = APP.el("div", "page-head rise");
      head.innerHTML = "<h1>" + t("editorTitle") + "</h1><p class=\"page-sub\">" + t("editorSub") + "</p>";
      root.appendChild(head);

      var wrap = APP.el("div", "rise");

      var term = PyTerminal.create(wrap, {});
      var editor = PyEditor.create(wrap, {
        value: (STATE.codes[0] && STATE.codes[0].code) || t("editorPlaceholder"),
        filename: "main.py",
        onRun: function () { PyRun.run(term, editor.value); }
      });
      // المحرر فوق التيرمينال
      wrap.insertBefore(editor.el, term.el);
      term.el.style.marginTop = "-1px";
      term.el.style.borderTopLeftRadius = "0";
      term.el.style.borderTopRightRadius = "0";

      /* أزرار إضافية: تنزيل، حفظ، أكوادي */
      editor.addBtn("⭳ " + t("download"), t("download"), function () {
        APP.download("main.py", editor.value);
      });
      editor.addBtn("💾 " + t("saveCode"), t("saveCode"), function () {
        STATE.codes.unshift({ name: "code-" + (STATE.codes.length + 1), code: editor.value, ts: Date.now() });
        STATE.codes = STATE.codes.slice(0, 12);
        saveState();
        APP.toast(STATE.lang === "ar" ? "اتحفظ الكود ✓" : "Code saved ✓");
        renderSaved();
      });
      var savedHost = APP.el("div", "q-actions");
      savedHost.style.marginTop = "12px";
      wrap.appendChild(savedHost);

      function renderSaved() {
        savedHost.innerHTML = "";
        if (!STATE.codes.length) {
          savedHost.appendChild(APP.el("span", "page-sub", t("noSaved")));
          return;
        }
        var lbl = APP.el("span", "meta-chip", t("savedCodes"));
        savedHost.appendChild(lbl);
        STATE.codes.forEach(function (c, i) {
          var b = APP.el("button", "filter-chip", c.name);
          b.type = "button";
          b.title = c.code.slice(0, 80);
          b.addEventListener("click", function () { editor.value = c.code; APP.toast("↺ " + c.name); });
          var del = APP.el("button", "q-star", "✕");
          del.style.minHeight = "40px";
          del.style.width = "40px";
          del.setAttribute("aria-label", t("cancel"));
          del.addEventListener("click", function () {
            STATE.codes.splice(i, 1); saveState(); renderSaved();
          });
          savedHost.appendChild(b);
          savedHost.appendChild(del);
        });
      }
      renderSaved();

      /* أمثلة سريعة تتحط في المحرر بضغطة */
      var quick = APP.el("div", "q-actions");
      quick.style.marginTop = "16px";
      var quickLbl = APP.el("span", "meta-chip", STATE.lang === "ar" ? "جرّب:" : "Try:");
      quick.appendChild(quickLbl);
      [
        { label: 'input() ✓', code: 'name = input("Enter your name: ")\nprint("Hello,", name)\n\nn = int(input("Squares up to: "))\ni = 1\nwhile i <= n:\n    print(i, "->", i ** 2)\n    i += 1\n' },
        { label: "work ✓", code: 'a = 5\nif 5 >= 5:\n    print("work")\n' },
        { label: "range", code: "for i in range(1, 10, 2):\n    print(i ** 2)\n" },
        { label: "lists", code: 'fruits = ["Apple", "Kiwi", "Mango"]\nfruits.insert(1, "Plum")\nfruits.remove("Kiwi")\nprint(fruits, len(fruits))\n' },
        { label: "sets", code: "nums = [1, 2, 2, 3, 1]\nprint(set(nums))\nprint({1, 2} | {2, 3})\n" }
      ].forEach(function (s) {
        var b = APP.el("button", "filter-chip", s.label);
        b.type = "button";
        b.addEventListener("click", function () { editor.value = s.code; editor.focus(); });
        quick.appendChild(b);
      });
      wrap.appendChild(quick);

      root.appendChild(wrap);
    }
  };
})();
