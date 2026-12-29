/* ============ الرئيسية ============ */
(function () {
  window.PAGES = window.PAGES || {};
  var heroTimer = null;
  function stopHero() {
    if (heroTimer) { clearTimeout(heroTimer); heroTimer = null; }
  }

  /* الكتابة البشرية البطيئة: تأخيرات متغيرة + وقفات عند الأقواس وعلامات الترقيم */
  function typeLikeHuman(term, script, onDone) {
    var lineIdx = 0, charIdx = 0;
    var codeLine = null;
    var cancelled = false;

    function delayFor(ch) {
      if ("([{".indexOf(ch) >= 0) return 420;        // وقفة قبل قوس فتح
      if (")]}").indexOf(ch) >= 0) return 300;        // قوس قفل
      if ("\"'".indexOf(ch) >= 0) return 270;        // تنصيص
      if ",;:!".indexOf(ch) >= 0) return 240;       // ترقيم
      if (ch === " ") return 130;
      if (ch === "\n") return 350;
      return Math.round(75 + Math.random() * 85);   // إيقاع متفاوت زي البني آدم
    }

    /* إلغاء صريح لما الصفحة تتغير */
    var prevStop = stopHero;
    stopHero = function () { cancelled = true; prevStop && prevStop(); };

    function next() {
      if (cancelled) return; // الصفحة اتغيرت
      if (lineIdx >= script.length) { heroTimer = setTimeout(onDone, 2800); return; }
      var item = script[lineIdx];
      if (item.type === "code") {
        if (!codeLine) {
          codeLine = document.createElement("div");
          codeLine.className = "term-line l-inp";
          term.appendChild(codeLine);
        }
        if (charIdx < item.text.length) {
          var ch = item.text[charIdx];
          codeLine.textContent += ch;
          charIdx++;
          heroTimer = setTimeout(next, delayFor(ch));
        } else {
          lineIdx++; charIdx = 0; codeLine = null;
          heroTimer = setTimeout(next, 520);
        }
      } else if (item.type === "out") {
        var o = document.createElement("div");
        o.className = "term-line l-out";
        o.textContent = item.text;
        o.style.animationDelay = "80ms";
        term.appendChild(o);
        lineIdx++;
        heroTimer = setTimeout(next, lineIdx < script.length ? 950 : 1400);
      } else if (item.type === "blank") {
        var b = document.createElement("div");
        b.className = "term-line"; b.innerHTML = "&nbsp;";
        term.appendChild(b);
        lineIdx++;
        heroTimer = setTimeout(next, 350);
      }
      term.scrollTop = term.scrollHeight;
    }
    next();
  }

  window.PAGES.home = {
    render: function (root) {
      stopHero = function () { if (heroTimer) { clearTimeout(heroTimer); heroTimer = null; } };
      heroTimer = null;
      var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      var hero = APP.el("section", "hero");
      var left = APP.el("div");
      var right = APP.el("div", "hero-terminal-wrap");

      left.innerHTML =
        '<span class="hero-kicker rise"><span class="pulse"></span>' + t("kicker") + "</span>" +
        '<h1 class="rise" style="animation-delay:.06s">' + t("hero1") + ' <span class="grad">' + t("hero2") + "</span></h1>" +
        '<p class="lead rise" style="animation-delay:.12s">' + t("lead") + "</p>";
      var cta = APP.el("div", "hero-cta rise");
      cta.style.animationDelay = ".18s";
      var startBtn = APP.el("a", "btn btn-primary", t("ctaStart"));
      startBtn.href = "#/lesson/p1l1";
      startBtn.style.fontSize = "16px";
      var bankBtn = APP.el("a", "btn btn-ghost", t("ctaBank"));
      bankBtn.href = "#/bank";
      cta.appendChild(startBtn); cta.appendChild(bankBtn);
      left.appendChild(cta);

      /* التيرمينال البطيء */
      var term = APP.el("div", "terminal float-soft");
      term.setAttribute("dir", "ltr");
      term.innerHTML =
        '<div class="term-bar"><span class="dots" aria-hidden="true"><span class="dot"></span><span class="dot"></span><span class="dot"></span></span>' +
        '<span class="term-title">yaso@elminyawe: python</span></div>' +
        '<div class="term-body" style="min-height:250px"></div>';
      var body = term.querySelector(".term-body");
      right.appendChild(term);
      hero.appendChild(left); hero.appendChild(right);
      root.appendChild(hero);

      var script = [
        { type: "code", text: 'print("Hello, Yaso!")' },
        { type: "out", text: "Hello, Yaso!" },
        { type: "blank" },
        { type: "code", text: "5 + 4 * 2" },
        { type: "out", text: "13" },
        { type: "blank" },
        { type: "code", text: "for i in range(3):" },
        { type: "code", text: "    print(i ** 2)" },
        { type: "out", text: "0\n1\n4" }
      ];

      function renderStatic() {
        script.forEach(function (it) {
          var d = document.createElement("div");
          d.className = "term-line " + (it.type === "out" ? "l-out" : it.type === "code" ? "l-inp" : "");
          if (it.type === "blank") d.innerHTML = "&nbsp;";
          else d.textContent = it.text;
          body.appendChild(d);
        });
        var cur = document.createElement("div");
        cur.innerHTML = '<span class="term-cursor"></span>';
        body.appendChild(cur);
      }
      function loop() {
        body.innerHTML = "";
        typeLikeHuman(body, script, loop);
      }
      if (reduced) renderStatic();
      else loop();

      /* إحصائيات بعدّاد تصاعدي */
      var stats = APP.el("div", "stats-row rise-stagger");
      var bank = window.BANK;
      var data = [
        { n: 7, key: "statParts" },
        { n: window.LESSON_IDS_ORDER.length, key: "statLessons" },
        { n: bank.mcq.length + bank.tf.length, key: "statBank" },
        { n: window.EXTRAS.practice.length + window.EXTRAS.predict.length, key: "statPractice" }
      ];
      data.forEach(function (d, i) {
        var c = APP.el("div", "stat-card");
        c.style.setProperty("--i", i);
        var num = APP.el("div", "stat-num", "0");
        var lbl = APP.el("div", "stat-lbl", t(d.key));
        c.appendChild(num); c.appendChild(lbl);
        stats.appendChild(c);
        APP.countUp(num, d.n, 800 + i * 180);
      });
      root.appendChild(stats);

      /* تحدي النهارده + سلسلة المذاكرة */
      var daily = APP.el("section", "next-step");
      var today = new Date().toISOString().slice(0, 10);
      var doneToday = STATE.daily.day === today && STATE.daily.score != null;
      daily.innerHTML =
        "<div><div class=\"ns-label\">" + t("dailyTitle") + "</div>" +
        "<div class=\"ns-title\">" + t("dailySub") + "</div></div>" +
        '<div class="ns-grow"></div>';
      if (doneToday) {
        daily.appendChild(APP.el("span", "meta-chip done", t("todayDone")));
      } else {
        var db = APP.el("a", "btn btn-primary", t("dailyStart"));
        db.href = "#/bank?daily=1";
        daily.appendChild(db);
      }
      var st = STATE.streak.count || 0;
      if (st > 0) {
        daily.appendChild(APP.el("span", "meta-chip done", "🔥 " + t("streak") + ": " + st + " " + t("streakDays")));
      }
      root.appendChild(daily);

      /* الأجزاء السبعة */
      var sec = APP.el("section", "section");
      var head = APP.el("div", "section-head");
      head.innerHTML = "<h2>" + t("homeParts") + "</h2>";
      sec.appendChild(head);
      var sub = APP.el("p", "page-sub", t("homePartsSub"));
      sub.style.margin = "-10px 0 16px";
      sec.appendChild(sub);

      var grid = APP.el("div", "parts-grid rise-stagger");
      window.PARTS.forEach(function (p, i) {
        var c = APP.el("a", "part-card");
        c.style.setProperty("--i", i);
        c.href = "#/part/" + p.id;
        var doneCount = p.lessons.filter(function (lid) { return STATE.lessonsDone[lid]; }).length;
        var pct = Math.round(doneCount / p.lessons.length * 100);
        var titleAr = p.ar.replace(/^الجزء [^:]*: /, "");
        var titleEn = p.en.replace(/^Part \d+: /, "");
        var chips =
          '<span class="meta-chip">' + doneCount + " " + t("partOf") + " " + p.lessons.length + " " + t("partLessons") + "</span>" +
          (pct === 100 ? '<span class="meta-chip done">' + t("partDone") + " ✓</span>" : "");
        c.innerHTML =
          '<span class="part-num">' + (i + 1) + '<span class="rule-line"></span>' +
          APP.esc(p.ar.split(": ")[0].replace("الجزء ", "P")) + "</span>" +
          "<h3>" + APP.esc(L({ ar: titleAr, en: titleEn })) + "</h3>" +
          '<div class="part-desc">' + APP.esc(L({ ar: p.descAr, en: p.descEn })) + "</div>" +
          '<div class="part-meta">' + chips + "</div>" +
          '<div class="part-progress"><i style="width:' + pct + '%"></i></div>';
        grid.appendChild(c);
      });
      sec.appendChild(grid);
      root.appendChild(sec);

      /* خطوتك الجاية */
      var nextId = window.LESSON_IDS_ORDER.find(function (lid) { return !STATE.lessonsDone[lid]; }) || "p7l1";
      var lesson = window.LESSONS[nextId];
      var part = window.partOfLesson(nextId);
      var ns = APP.el("div", "next-step rise");
      ns.innerHTML =
        "<div><div class=\"ns-label\">" + t("nextStep") + "</div>" +
        '<div class="ns-title">' + APP.esc(L(lesson.title)) + "</div>" +
        '<div class="ns-label" style="margin-top:2px">' + APP.esc(L({ ar: part.ar, en: part.en })) + "</div></div>" +
        '<div class="ns-grow"></div>';
      var go = APP.el("a", "btn btn-primary", t("nextStepGo") + " →");
      go.href = "#/lesson/" + nextId;
      ns.appendChild(go);
      root.appendChild(ns);
    }
  };

  window.addEventListener("hashchange", stopHero);
})();
