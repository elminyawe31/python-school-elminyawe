/* ============ الامتحان التجريبي الموقوت ============ */
(function () {
  window.PAGES = window.PAGES || {};
  var EXAM_MINUTES = 90;
  var EXAM_MCQ = 40, EXAM_TF = 40;
  var timerInt = null;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  window.PAGES.exam = {
    render: function (root) {
      if (timerInt) { clearInterval(timerInt); timerInt = null; }
      var state = { list: [], answers: {}, marks: {}, i: 0, start: null, finished: false };

      /* ---------- شاشة البداية ---------- */
      function showIntro() {
        root.innerHTML = "";
        var wrap = APP.el("div", "lesson-wrap");
        var head = APP.el("div", "page-head rise");
        head.innerHTML = "<h1>" + t("examTitle") + "</h1><p class=\"page-sub\">" + t("examSub") + "</p>";
        wrap.appendChild(head);

        var stats = APP.bankStats();
        var prep = APP.el("div", "next-step rise");
        prep.innerHTML =
          "<div><div class='ns-title'>" + t("bankSolved") + ": " + stats.solved + " / " +
          (window.BANK.mcq.length + window.BANK.tf.length) + "</div>" +
          "<div class='ns-label' style='margin-top:4px'>" + t("bankPct") + ": " +
          (stats.solved ? Math.round(stats.right / stats.solved * 100) : 0) + "%</div></div>" +
          "<div class='ns-grow'></div>";
        if (STATE.examBest != null) {
          prep.appendChild(APP.el("span", "meta-chip done", "🏆 " + t("examResult") + ": " + STATE.examBest + "/80"));
        }
        var go = APP.el("button", "btn btn-primary", t("startExam") + " →");
        go.type = "button";
        go.style.fontSize = "16px";
        go.addEventListener("click", startExam);
        prep.appendChild(go);
        wrap.appendChild(prep);

        /* نمط بديل: البابل شيت (من ملف الامتحان الأصلي) */
        var sheetCta = APP.el("a", "btn btn-ghost", "🎯 " + t("sheetCta") + " ←");
        sheetCta.href = "#/sheet";
        sheetCta.style.display = "block";
        sheetCta.style.margin = "10px auto 0";
        sheetCta.style.width = "fit-content";
        wrap.appendChild(sheetCta);

        root.appendChild(wrap);
      }

      function startExam() {
        state.list = shuffle(window.BANK.mcq).slice(0, EXAM_MCQ).map(function (q) { return { type: "m", q: q }; })
          .concat(shuffle(window.BANK.tf).slice(0, EXAM_TF).map(function (q) { return { type: "t", q: q }; }));
        state.answers = {}; state.marks = {}; state.i = 0; state.start = Date.now();
        renderExam();
        tickTimer();
        timerInt = setInterval(tickTimer, 1000);
      }

      function tickTimer() {
        var el = document.getElementById("examTimer");
        if (!el || state.finished) return;
        var left = EXAM_MINUTES * 60 - Math.floor((Date.now() - state.start) / 1000);
        if (left <= 0) { left = 0; finish(true); return; }
        var m = Math.floor(left / 60), s = left % 60;
        el.textContent = (m < 10 ? "0" + m : m) + ":" + (s < 10 ? "0" + s : s);
        var warn = left <= 10 * 60;
        el.classList.toggle("warn", warn);
        if (left <= 0) finish(true);
      }

      function renderExam() {
        root.innerHTML = "";
        var wrap = APP.el("div", "lesson-wrap");
        var top = APP.el("div", "exam-topbar rise");
        var timer = APP.el("div", "exam-timer", "--:--");
        timer.id = "examTimer";
        timer.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span>--:--</span>';
        top.appendChild(timer);
        var cancel = APP.el("button", "btn btn-ghost btn-sm", t("cancel"));
        cancel.type = "button";
        cancel.addEventListener("click", function () {
          APP.confirm(t("cancel"), t("examCancelConfirm"), function () {
            if (timerInt) clearInterval(timerInt);
            showIntro();
          }, t("confirm"), true);
        });
        top.appendChild(cancel);
        wrap.appendChild(top);

        var prog = APP.el("div", "progress-line rise");
        prog.innerHTML = "<i style='width:" + (state.i / state.list.length * 100) + "%'></i>";
        wrap.appendChild(prog);

        /* شبكة الأرقام */
        var grid = APP.el("div", "num-grid");
        grid.style.margin = "12px 0";
        state.list.forEach(function (item, idx) {
          var cell = APP.el("button", "num-cell" +
            (state.marks[idx] ? " starred" : "") +
            (idx === state.i ? " current" : ""));
          /* مُجابة = أزرق معلوماتي محايد (مش أخضر «صح» — الامتحان من غير تصحيح فوري) */
          if (state.answers[idx] != null) {
            cell.style.background = "color-mix(in srgb, var(--info) 12%, transparent)";
            cell.style.color = "var(--info)";
            cell.style.borderColor = "color-mix(in srgb, var(--info) 35%, transparent)";
          }
          cell.type = "button";
          cell.textContent = idx + 1;
          cell.addEventListener("click", function () { state.i = idx; renderExam(); });
          grid.appendChild(cell);
        });
        wrap.appendChild(grid);
        wrap.appendChild(prog.cloneNode(false));
        wrap.appendChild(renderQuestion());
        root.appendChild(wrap);
        tickTimer();
      }

      function renderQuestion() {
        var item = state.list[state.i];
        var q = item.q;
        var card = APP.el("div", "q-card");
        card.setAttribute("dir", "auto");
        card.style.animation = "none";

        var meta = APP.el("div", "q-meta");
        meta.innerHTML =
          '<span class="q-tag ' + (item.type === "m" ? "t-mcq" : "t-tf") + '">' + (item.type === "m" ? "MCQ" : "T/F") + "</span>" +
          '<span class="q-num">' + t("examQ") + " " + (state.i + 1) + " " + t("examOf") + " " + state.list.length + "</span>";
        var markBtn = APP.el("button", "mark-review" + (state.marks[state.i] ? " on" : ""),
          "⚑ " + (state.marks[state.i] ? t("marked") : t("markForReview")));
        markBtn.type = "button";
        markBtn.addEventListener("click", function () {
          state.marks[state.i] = !state.marks[state.i];
          renderExam();
        });
        var spacer = APP.el("span"); spacer.style.flex = "1";
        meta.appendChild(spacer); meta.appendChild(markBtn);
        card.appendChild(meta);

        var qText = APP.el("p", "q-text");
        qText.innerHTML = q.q.replace(/`([^`]+)`/g, '<code class="q-code">$1</code>');
        card.appendChild(qText);

        var opts = APP.el("div", "q-opts");
        var chosen = state.answers[state.i];
        if (item.type === "m") {
          q.o.forEach(function (o, oi) {
            var b = APP.el("button", "q-opt" + (chosen === oi ? " sel" : ""));
            b.type = "button";
            b.innerHTML = '<span class="opt-key">' + "ABCD"[oi] + '</span><span class="opt-body">' + APP.esc(o) + "</span>";
            b.addEventListener("click", function () { state.answers[state.i] = oi; renderExam(); });
            opts.appendChild(b);
          });
        } else {
          [true, false].forEach(function (val, oi) {
            var b = APP.el("button", "q-opt" + (chosen === val ? " sel" : ""));
            b.type = "button";
            b.innerHTML = '<span class="opt-key">' + (val ? "T" : "F") + '</span><span class="opt-body">' + (val ? "True" : "False") + "</span>";
            b.addEventListener("click", function () { state.answers[state.i] = val; renderExam(); });
            opts.appendChild(b);
          });
        }
        card.appendChild(opts);

        var nav = APP.el("div", "q-actions");
        var prev = APP.el("button", "btn btn-ghost btn-sm", "← " + t("prevQ"));
        prev.type = "button";
        prev.disabled = state.i === 0;
        prev.addEventListener("click", function () { if (state.i > 0) { state.i--; renderExam(); } });
        var next = APP.el("button", "btn btn-primary btn-sm", t("nextQ") + " →");
        next.type = "button";
        next.disabled = state.i === state.list.length - 1;
        next.addEventListener("click", function () { if (state.i < state.list.length - 1) { state.i++; renderExam(); } });
        var finish = APP.el("button", "btn btn-sm", t("finishExam"));
        finish.type = "button";
        finish.addEventListener("click", function () {
          var blank = state.list.length - Object.keys(state.answers).length;
          var msg = blank ? "(" + blank + " " + t("examLeft") + ")" : "";
          APP.confirm(t("finishExam"), t("finishConfirm") + " " + msg, function () { finishExam(); });
        });
        nav.appendChild(prev); nav.appendChild(next); nav.appendChild(finish);
        card.appendChild(nav);
        return card;
      }

      function finish(byTime) {
        if (state.finished) return;
        state.finished = true;
        if (timerInt) { clearInterval(timerInt); timerInt = null; }
        var right = 0, wrongList = [], blank = 0;
        state.list.forEach(function (item, idx) {
          var a = state.answers[idx];
          if (a == null) { blank++; return; }
          var isRight = item.type === "m" ? a === item.q.a : a === item.q.a;
          if (isRight) right++;
          else wrongList.push(item);
          setSt(APP.bankKey(item.type, item.q.n), { r: isRight ? 1 : 0 });
        });
        if (STATE.examBest == null || right > STATE.examBest) STATE.examBest = right;
        saveState();
        APP.touchStreak();
        showResult(right, wrongList, blank, byTime);
      }
      function finishExam() { finish(false); }

      function setSt(key, patch) {
        var v = STATE.bank[key] || {};
        for (var k in patch) v[k] = patch[k];
        STATE.bank[key] = v;
      }

      function showResult(right, wrongList, blank, byTime) {
        root.innerHTML = "";
        var wrap = APP.el("div", "lesson-wrap");
        var hero = APP.el("div", "exam-result-hero rise");
        var pct = Math.round(right / state.list.length * 100);
        var verdict = pct >= 85 ? "🏆 ممتاز — جاهز للامتحان!" :
          pct >= 70 ? "👍 كويس جدًا — راجع الغلطات وهتبقى تمام" :
          pct >= 50 ? "💪 نص الطريق — ركّز على الفخاخ والغلطات" :
          "🤒 محتاجة مراجعة — ابدأ بالأجزاء الأولى والفخاخ";
        hero.innerHTML =
          (byTime ? '<div class="q-tag" style="margin-bottom:10px">' + t("timeUp") + "</div>" : "") +
          '<div class="exam-score">' + right + "<small>/" + state.list.length + "</small></div>" +
          '<div class="exam-verdict">' + verdict + "</div>" +
          '<div class="exam-stats">' +
          '<div class="exam-stat"><b style="color:var(--ok)">' + right + "</b><span>" + t("examCorrect") + "</span></div>" +
          '<div class="exam-stat"><b style="color:var(--bad)">' + wrongList.length + "</b><span>" + t("examWrong") + "</span></div>" +
          '<div class="exam-stat"><b style="color:var(--muted)">' + blank + "</b><span>" + t("examLeft") + "</span></div>" +
          "</div>";
        wrap.appendChild(hero);

        var acts = APP.el("div", "q-actions");
        acts.style.justifyContent = "center";
        var retake = APP.el("button", "btn btn-primary", t("retake"));
        retake.type = "button";
        retake.addEventListener("click", function () { root.innerHTML = ""; window.PAGES.exam.render(root); });
        var toBank = APP.el("a", "btn btn-ghost", t("navBank") + " · " + t("mistakes"));
        toBank.href = "#/bank";
        acts.appendChild(retake); acts.appendChild(toBank);
        wrap.appendChild(acts);

        if (wrongList.length) {
          wrap.appendChild(APP.el("div", "lesson-section-title", t("reviewMistakes") + " (" + wrongList.length + ")"));
          var ctx = { forceTrans: false };
          wrongList.slice(0, 40).forEach(function (item) {
            var card = APP.el("div", "q-card");
            card.setAttribute("dir", "auto");
            var meta = APP.el("div", "q-meta");
            meta.innerHTML =
              '<span class="q-tag ' + (item.type === "m" ? "t-mcq" : "t-tf") + '">' + (item.type === "m" ? "MCQ" : "T/F") + "</span>" +
              '<span class="q-num">#' + item.q.n + "</span>";
            card.appendChild(meta);
            var qt = APP.el("p", "q-text");
            qt.innerHTML = item.q.q.replace(/`([^`]+)`/g, '<code class="q-code">$1</code>');
            card.appendChild(qt);
            var fb = APP.el("div", "q-feedback no show");
            fb.innerHTML = '<div class="qf-title">✓ ' + t("correctIs") + ":</div>" +
              "<div>" + (item.type === "m" ? item.q.o[item.q.a] : (item.q.a ? "True" : "False")) + "</div>" +
              '<div style="margin-top:7px;font-size:.95em"><b>' + t("expl") + ":</b> " + APP.esc(item.q.e) + "</div>";
            card.appendChild(fb);
            wrap.appendChild(card);
          });
        }
        root.appendChild(wrap);
      }

      showIntro();
    }
  };

  window.addEventListener("hashchange", function () {
    if (timerInt) { clearInterval(timerInt); timerInt = null; }
  });
})();
