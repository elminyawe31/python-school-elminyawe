/* ============ الأجزاء + الدروس ============ */
(function () {
  window.PAGES = window.PAGES || {};

  /* ---------- قائمة الأجزاء ---------- */
  window.PAGES.parts = {
    render: function (root) {
      var head = APP.el("div", "page-head rise");
      head.innerHTML = "<h1>" + t("homeParts") + "</h1><p class=\"page-sub\">" + t("homePartsSub") + "</p>";
      root.appendChild(head);

      var grid = APP.el("div", "parts-grid rise-stagger");
      window.PARTS.forEach(function (p, i) {
        var c = APP.el("a", "part-card");
        c.style.setProperty("--i", i);
        c.href = "#/part/" + p.id;
        var doneCount = p.lessons.filter(function (lid) { return STATE.lessonsDone[lid]; }).length;
        var pct = Math.round(doneCount / p.lessons.length * 100);
        var titleAr = p.ar.replace(/^الجزء [^:]*: /, "");
        var titleEn = p.en.replace(/^Part \d+: /, "");
        c.innerHTML =
          '<span class="part-num">' + (i + 1) + '<span class="rule-line"></span>' +
          APP.esc(p.ar.split(": ")[0].replace("الجزء ", "P")) + "</span>" +
          "<h3>" + APP.esc(L({ ar: titleAr, en: titleEn })) + "</h3>" +
          '<div class="part-desc">' + APP.esc(L({ ar: p.descAr, en: p.descEn })) + "</div>" +
          '<div class="part-meta">' +
          '<span class="meta-chip">' + doneCount + " " + t("partOf") + " " + p.lessons.length + " " + t("partLessons") + "</span>" +
          (pct === 100 ? '<span class="meta-chip done">' + t("partDone") + " ✓</span>" : "") +
          "</div>" +
          '<div class="part-progress"><i style="width:' + pct + '%"></i></div>';
        grid.appendChild(c);
      });
      root.appendChild(grid);
    }
  };

  /* ---------- صفحة جزء واحد ---------- */
  window.PAGES.part = {
    render: function (root, seg) {
      var id = seg[0];
      var p = window.PARTS.find(function (x) { return x.id === id; }) ||
        window.PARTS.find(function (x) { return x.id === id.replace("part", "p"); });
      if (!p) { root.innerHTML = '<div class="page-head"><h1>404</h1></div>'; return; }
      var idx = window.PARTS.indexOf(p);

      var head = APP.el("div", "page-head rise");
      head.innerHTML =
        '<div class="crumbs"><a href="#/parts">' + t("navLessons") + '</a> <span class="sep">/</span> <span>' + APP.esc(p.ar.split(": ")[0]) + "</span></div>" +
        "<h1>" + APP.esc(L({ ar: p.ar.replace(/^الجزء [^:]*: /, "الجزء: "), en: p.en.replace(/^Part (\d+): /, "Part $1: ") })) + "</h1>" +
        '<p class="page-sub">' + APP.esc(L({ ar: p.descAr, en: p.descEn })) + "</p>";
      root.appendChild(head);

      var doneCount = p.lessons.filter(function (lid) { return STATE.lessonsDone[lid]; }).length;
      var line = APP.el("div", "progress-line rise");
      line.innerHTML = '<i style="width:' + Math.round(doneCount / p.lessons.length * 100) + '%"></i>';
      root.appendChild(line);

      var label = APP.el("p", "page-sub", doneCount + " " + t("partOf") + " " + p.lessons.length + " " + t("partLessons"));
      root.appendChild(label);

      var list = APP.el("div", "lesson-row rise-stagger");
      p.lessons.forEach(function (lid, li) {
        var lesson = window.LESSONS[lid];
        var c = APP.el("a", "lesson-card");
        c.style.setProperty("--i", li);
        c.href = "#/lesson/" + lid;
        var done = !!STATE.lessonsDone[lid];
        c.innerHTML =
          '<span class="lesson-index">' + (idx + 1) + "." + (li + 1) + "</span>" +
          '<div class="lc-body"><h3>' + APP.esc(L(lesson.title)) + "</h3>" +
          '<div class="lc-sub">' + APP.esc(L(lesson.sub)) + "</div>" +
          '<div class="lc-open" style="color:var(--accent);font-size:12px;font-weight:600;margin-top:6px">' + t("openLesson") + " " + (STATE.lang === "ar" ? "‹" : "›") + "</div></div>" +
          (done ? '<span class="lc-done">' + t("partDone") + "</span>" : "") +
          '<span class="lc-chevron">' + (STATE.lang === "ar" ? "‹" : "›") + "</span>";
        list.appendChild(c);
      });
      root.appendChild(list);

      /* زر كمّل: أول درس لسه مش متذاكر */
      var nextId = p.lessons.find(function (lid) { return !STATE.lessonsDone[lid]; });
      if (nextId) {
        var ns = APP.el("div", "next-step");
        ns.innerHTML = '<div><div class="ns-label">' + t("nextStep") + "</div>" +
          '<div class="ns-title">' + APP.esc(L(window.LESSONS[nextId].title)) + "</div></div>" +
          '<div class="ns-grow"></div>';
        var go = APP.el("a", "btn btn-primary", t("nextStepGo") + " →");
        go.href = "#/lesson/" + nextId;
        ns.appendChild(go);
        root.appendChild(ns);
      } else if (idx < window.PARTS.length - 1) {
        var nextPart = window.PARTS[idx + 1];
        var ns2 = APP.el("div", "next-step");
        ns2.innerHTML = '<div><div class="ns-label">' + t("nextStep") + "</div>" +
          '<div class="ns-title">' + APP.esc(L({ ar: nextPart.ar, en: nextPart.en })) + "</div></div>" +
          '<div class="ns-grow"></div>';
        var go2 = APP.el("a", "btn btn-primary", t("nextStepGo") + " →");
        go2.href = "#/part/" + nextPart.id;
        ns2.appendChild(go2);
        root.appendChild(ns2);
      }
    }
  };

  /* ---------- صفحة درس ---------- */
  window.PAGES.lesson = {
    render: function (root, seg) {
      var lid = seg[0];
      var lesson = window.LESSONS[lid];
      if (!lesson) { root.innerHTML = '<div class="page-head"><h1>404</h1></div>'; return; }
      var part = window.partOfLesson(lid);
      var order = window.LESSON_IDS_ORDER;
      var pos = order.indexOf(lid);
      var prevId = pos > 0 ? order[pos - 1] : null;
      var nextId = pos < order.length - 1 ? order[pos + 1] : null;
      var done = !!STATE.lessonsDone[lid];

      var wrap = APP.el("div", "lesson-wrap");

      /* رأس الدرس */
      var head = APP.el("div", "page-head rise");
      head.innerHTML =
        '<div class="crumbs"><a href="#/parts">' + t("navLessons") + '</a> <span class="sep">/</span>' +
        '<a href="#/part/' + part.id + '">' + APP.esc(part.ar.split(": ")[0]) + "</a></div>" +
        "<h1>" + APP.esc(L(lesson.title)) + "</h1>" +
        '<p class="page-sub">' + APP.esc(L(lesson.sub)) + "</p>";
      wrap.appendChild(head);

      /* زر علّم كمذاكرة */
      var doneBar = APP.el("div", "q-actions rise");
      var doneBtn = APP.el("button", "btn btn-sm " + (done ? "btn-primary" : "btn-ghost"),
        done ? "✓ " + t("lessonDone") : t("lessonDone"));
      doneBtn.type = "button";
      doneBtn.addEventListener("click", function () {
        if (STATE.lessonsDone[lid]) delete STATE.lessonsDone[lid];
        else { STATE.lessonsDone[lid] = true; APP.touchStreak(); }
        saveState();
        root.innerHTML = ""; /* امسح القديم الأول — من غيرها الدرس بيتكرر فوق بعضه */
        window.PAGES.lesson.render(root, seg);
        window.scrollTo(0, 0);
      });
      doneBar.appendChild(doneBtn);
      wrap.appendChild(doneBar);

      /* القاعدة في سطر */
      if (lesson.rule) {
        var rule = APP.el("div", "rule-line-box rise");
        rule.innerHTML =
          '<span class="rl-ico"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5A6 6 0 0 0 12 3z"/></svg></span>' +
          "<div>" + lesson.rule.ar + "<div style='font-size:.85em;margin-top:6px;color:var(--muted);font-weight:500'>" + lesson.rule.en + "</div></div>";
        rule.setAttribute("dir", "auto");
        wrap.appendChild(rule);
      }

      /* الأمثلة (Omnitrix: كود + ناتج حقيقي + شرح) */
      if (lesson.examples && lesson.examples.length) {
        var exTitle = APP.el("div", "lesson-section-title", t("examplesTitle"));
        wrap.appendChild(exTitle);
        var grid = APP.el("div", "ex-grid " + (lesson.examples.length > 2 ? "" : ""));
        lesson.examples.forEach(function (ex, i) {
          var card = APP.el("div", "ex-card rise");
          card.style.animationDelay = (i * 90) + "ms";
          var cardHead = APP.el("div", "ex-head");
          cardHead.innerHTML = "<span>" + APP.esc(L(ex.head)) + "</span>";
          var runBtn = APP.el("button", "term-btn", "▶ " + t("tryEditor"));
          runBtn.type = "button";
          runBtn.style.fontSize = "11px";
          runBtn.addEventListener("click", function () {
            scrollToEditor();
            pageEditor.value = ex.code;
            APP.toast(STATE.lang === "ar" ? "الكود اتحطّ في المحرر — شغّله!" : "Code loaded into the editor — run it!");
          });
          cardHead.appendChild(runBtn);
          card.appendChild(cardHead);
          card.insertAdjacentHTML("beforeend",
            APP.codeHtml(ex.code) +
            '<div class="out-strip"><span class="out-lbl">OUTPUT</span><span>' + APP.esc(ex.out) + "</span></div>" +
            '<div class="ex-note" dir="auto"><b>' + (i + 1) + ".</b> " + ex.note.ar + "</div>");
          grid.appendChild(card);
        });
        wrap.appendChild(grid);
      }

      /* الغلطة الشائعة */
      if (lesson.mistake) {
        var mk = APP.el("div", "mistake-box rise");
        mk.setAttribute("dir", "auto");
        mk.innerHTML =
          '<span class="mb-ico"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3L3 20h18L12 3z"/><path d="M12 10v4M12 17.5v.01"/></svg></span>' +
          "<div><div class=\"mb-title\">" + t("mistakeTitle") + "</div><div class=\"mb-body\">" + lesson.mistake.ar +
          (lesson.mistake.en ? '<div style="font-size:.88em;color:var(--faint);margin-top:6px">' + lesson.mistake.en + "</div>" : "") + "</div></div>";
        wrap.appendChild(mk);
      }

      /* اختبر نفسك */
      if (lesson.selftest && lesson.selftest.length) {
        wrap.appendChild(APP.el("div", "lesson-section-title", t("selftestTitle")));
        var quiz = APP.el("div", "quiz-mini rise");
        var qHead = APP.el("div", "qm-head", t("selftestTitle") + " — " + lesson.selftest.length);
        quiz.appendChild(qHead);
        var qBody = APP.el("div", "qm-body");
        lesson.selftest.forEach(function (item, qi) {
          var row = APP.el("div", "qm-row");
          var qq = APP.el("div", "qm-q");
          qq.setAttribute("dir", "auto");
          qq.innerHTML = (qi + 1) + ". " + L(item.q) + (item.code ? "<br>" + APP.codeHtml(item.code, { copy: false }) : "");
          row.appendChild(qq);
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
                if (xi === item.answer) x.classList.add("right");
                else if (xi === oi) x.classList.add("wrong");
              });
              var ex = APP.el("div", "qm-expl show");
              ex.setAttribute("dir", "auto");
              ex.innerHTML = (oi === item.answer ? "✅ " : "❌ ") + L(item.expl);
              row.appendChild(ex);
            });
            opts.appendChild(b);
          });
          row.appendChild(opts);
          qBody.appendChild(row);
        });
        quiz.appendChild(qBody);
        wrap.appendChild(quiz);
      }

      /* محاور المراجعة (درس المراجعة) */
      if (lesson.reviewAxes) {
        wrap.appendChild(APP.el("div", "lesson-section-title", t("reviewAxes")));
        var rg = APP.el("div", "ex-grid rise-stagger");
        lesson.reviewAxes.forEach(function (ax, i) {
          var c = APP.el("a", "ex-card");
          c.style.setProperty("--i", i);
          c.href = "#/part/" + ax.page;
          var linkedPart = window.PARTS.find(function (pp) { return pp.id === ax.page; });
          c.innerHTML = '<div class="ex-head"><span>' + (i + 1) + ". " + APP.esc(L(ax)) + "</span><span>→</span></div>" +
            (ax.qs.length
              ? '<div class="ex-note"><b>' + t("relatedQ") + ":</b> " + ax.qs.length + "</div>"
              : (linkedPart ? '<div class="ex-note">' + t("fullLesson") + ": " + APP.esc(L({ ar: linkedPart.ar, en: linkedPart.en })) + "</div>" : ""));
          rg.appendChild(c);
        });
        wrap.appendChild(rg);
      }

      /* التمرين + المحرر */
      wrap.appendChild(APP.el("div", "lesson-section-title", t("exerciseTitle")));
      if (lesson.exercise) {
        var exCard = APP.el("div", "ex-card rise");
        var exBody = APP.el("div", "ex-note");
        exBody.setAttribute("dir", "auto");
        exBody.innerHTML = "<b>" + t("exerciseTitle") + ":</b> " + lesson.exercise.ar;
        exCard.appendChild(exBody);
        wrap.appendChild(exCard);
      }
      if (lesson.practiceLink) {
        var pl = APP.el("div", "next-step");
        pl.innerHTML = '<div><div class="ns-title">' + t("practiceTitle") + "</div></div><div class='ns-grow'></div>";
        var plGo = APP.el("a", "btn btn-primary", t("tabDrills") + " →");
        plGo.href = "#/practice";
        pl.appendChild(plGo);
        wrap.appendChild(pl);
      }

      /* المحرر والتيرمينال */
      var edWrap = APP.el("div", "rise");
      edWrap.id = "lesson-editor";
      edWrap.style.marginTop = "16px";
      var termHost = APP.el("div");
      termHost.id = "lesson-terminal";
      edWrap.appendChild(termHost);
      wrap.appendChild(edWrap);

      var term = PyTerminal.create(termHost, {});
      var editor = PyEditor.create(edWrap, {
        value: (lesson.exercise && lesson.exercise.code) || "# write your code\nprint('Hello')\n",
        filename: "lesson_" + lid + ".py",
        onRun: function () { PyRun.run(term, editor.value); }
      });
      termHost.parentNode.insertBefore(editor.el, termHost);
      term.el.style.marginTop = "-1px";
      var pageEditor = editor;

      function scrollToEditor() {
        edWrap.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      /* تنقل الدروس */
      var foot = APP.el("div", "lesson-footer-nav");
      if (prevId) {
        var pb = APP.el("a", "btn btn-ghost", "← " + t("prevLesson"));
        pb.href = "#/lesson/" + prevId;
        foot.appendChild(pb);
      } else {
        foot.appendChild(APP.el("span"));
      }
      if (nextId) {
        var nb = APP.el("a", "btn btn-primary", t("nextLesson") + " →");
        nb.href = "#/lesson/" + nextId;
        foot.appendChild(nb);
      } else {
        var ex = APP.el("a", "btn btn-primary", t("startExam") + " →");
        ex.href = "#/exam";
        foot.appendChild(ex);
      }
      wrap.appendChild(foot);

      root.appendChild(wrap);
    }
  };
})();
