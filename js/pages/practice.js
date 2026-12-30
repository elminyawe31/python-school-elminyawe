/* ============ التدريب العملي: تدريبات السكشن + توقّع الناتج ============ */
(function () {
  window.PAGES = window.PAGES || {};
  window.PAGES.practice = {
    render: function (root, seg) {
      var tab = seg && seg.length && seg[0] === "predict" ? "predict" : "drills";

      var head = APP.el("div", "page-head rise");
      head.innerHTML = "<h1>" + t("practiceTitle") + "</h1><p class=\"page-sub\">" + t("practiceSub") + "</p>";
      root.appendChild(head);

      var tabs = APP.el("div", "pr-tabs rise");
      var tabDrills = APP.el("button", "filter-chip" + (tab === "drills" ? " on" : ""), t("tabDrills"));
      tabDrills.type = "button";
      var tabPredict = APP.el("button", "filter-chip" + (tab === "predict" ? " on" : ""), t("tabPredict"));
      tabPredict.type = "button";
      tabs.appendChild(tabDrills); tabs.appendChild(tabPredict);
      root.appendChild(tabs);

      var body = APP.el("div");
      root.appendChild(body);

      function switchTab(which) {
        location.hash = "#/practice" + (which === "predict" ? "/predict" : "");
      }
      tabDrills.addEventListener("click", function () { switchTab("drills"); });
      tabPredict.addEventListener("click", function () { switchTab("predict"); });

      if (tab === "drills") renderDrills(body);
      else renderPredict(body);
    }
  };

  /* ---------- تدريبات السكشن الرابع ---------- */
  function renderDrills(body) {
    var term = null, editor = null;
    var exHost = APP.el("div");

    /* التيرمينال + المحرر في الأعلى: التمرين النشط */
    var edWrap = APP.el("div", "rise");
    edWrap.style.marginBottom = "20px";
    var termHost = APP.el("div");
    edWrap.appendChild(termHost);
    body.appendChild(edWrap);

    term = PyTerminal.create(termHost, {});
    editor = PyEditor.create(edWrap, {
      value: t("editorPlaceholder"),
      filename: "practice.py",
      onRun: function () { PyRun.run(term, editor.value); }
    });
    termHost.parentNode.insertBefore(editor.el, termHost);
    term.el.style.marginTop = "-1px";

    window.EXTRAS.practice.forEach(function (ex) {
      var card = APP.el("div", "exercise-card");
      card.setAttribute("dir", "auto");
      card.innerHTML =
        '<div class="ex-num">' + t("examQ") + " " + ex.n + "</div>" +
        '<div class="ex-title">' + APP.esc(L(ex.title)) + "</div>" +
        '<div class="ex-body">' + ex.body.ar + "</div>";

      var actions = APP.el("div", "ex-actions");
      var loadBtn = APP.el("button", "btn btn-sm btn-primary", "▶ " + t("runStarter"));
      loadBtn.type = "button";
      loadBtn.addEventListener("click", function () {
        editor.value = ex.starter;
        edWrap.scrollIntoView({ behavior: "smooth", block: "start" });
        PyRun.run(term, editor.value); /* «شغّل الكود» = تشغيل فعلي، مش مجرد تحميل في المحرر */
        editor.focus();
      });
      actions.appendChild(loadBtn);

      if (ex.hint) {
        var hintBtn = APP.el("button", "btn btn-sm btn-ghost", "💡 " + t("hint"));
        hintBtn.type = "button";
        hintBtn.addEventListener("click", function () {
          APP.modal(t("hint"), APP.esc(L(ex.hint)), [{ label: t("close"), primary: true }]);
        });
        actions.appendChild(hintBtn);
      }

      var solBtn = APP.el("button", "btn btn-sm btn-ghost", t("showSolution"));
      solBtn.type = "button";
      actions.appendChild(solBtn);
      card.appendChild(actions);

      var reveal = APP.el("div", "ans-reveal");
      reveal.innerHTML = '<div class="ar-title">' + t("showSolution") + "</div>";
      reveal.appendChild(APP.codeBlock ? APP.codeBlock(ex.answer) : APP.el("span"));
      solBtn.addEventListener("click", function () {
        var open = reveal.classList.toggle("show");
        solBtn.textContent = open ? t("hideSolution") : t("showSolution");
      });
      card.appendChild(reveal);
      exHost.appendChild(card);
    });
    body.appendChild(exHost);
  }

  /* ---------- توقّع الناتج ---------- */
  function renderPredict(body) {
    window.EXTRAS.predict.forEach(function (item, i) {
      var card = APP.el("div", "exercise-card rise");
      card.style.animationDelay = (i * 70) + "ms";
      card.setAttribute("dir", "auto");
      card.innerHTML =
        '<div class="ex-num">' + (i + 1) + " · " + L(item.q) + "</div>";
      card.appendChild(APP.codeBlock ? APP.codeBlock(item.code) : APP.el("span"));

      var opts = APP.el("div", "qm-opts");
      var answered = false;
      item.opts.forEach(function (o, oi) {
        var b = APP.el("button", "qm-opt", o);
        b.type = "button";
        b.setAttribute("dir", "ltr");
        b.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          APP.$$(".qm-opt", opts).forEach(function (x, xi) {
            x.disabled = true;
            if (xi === item.a) x.classList.add("right");
            else if (xi === oi) x.classList.add("wrong");
          });
          var ex = APP.el("div", "qm-expl show");
          ex.setAttribute("dir", "auto");
          ex.innerHTML = (oi === item.a ? "✅ " : "❌ ") + L(item.expl);
          card.appendChild(ex);
        });
        opts.appendChild(b);
      });
      card.appendChild(opts);
      body.appendChild(card);
    });
  }
})();
