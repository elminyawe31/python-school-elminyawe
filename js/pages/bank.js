/* ============ بنك الأسئلة ============ */
(function () {
  window.PAGES = window.PAGES || {};
  var ALL = [];

  function buildAll() {
    ALL = [];
    window.BANK.mcq.forEach(function (q) { ALL.push({ type: "m", q: q }); });
    window.BANK.tf.forEach(function (q) { ALL.push({ type: "t", q: q }); });
    ALL.sort(function (a, b) { return a.type === b.type ? a.q.n - b.q.n : (a.type === "m" ? -1 : 1); });
  }

  function stOf(key) { return STATE.bank[key] || {}; }
  function setSt(key, patch) {
    var v = STATE.bank[key] || {};
    for (var k in patch) v[k] = patch[k];
    STATE.bank[key] = v;
    saveState();
  }

  function matchesSearch(item, term) {
    if (!term) return true;
    term = term.toLowerCase();
    var q = item.q;
    return ("#" + q.n + " " + (item.type === "m" ? "mcq " : "tf ") + q.q + " " + (q.ar || "") + " " + (q.o || []).join(" ") + " " + (q.e || ""))
      .toLowerCase().indexOf(term) >= 0;
  }

  function questionCard(item, ctx) {
    var key = APP.bankKey(item.type, item.q.n);
    var st = stOf(key);
    var q = item.q;
    var card = APP.el("div", "q-card");
    card.setAttribute("dir", "auto");

    /* الرأس: نوع + رقم + أزرار */
    var meta = APP.el("div", "q-meta");
    meta.innerHTML =
      '<span class="q-tag ' + (item.type === "m" ? "t-mcq" : "t-tf") + '">' + (item.type === "m" ? "MCQ" : "TRUE / FALSE") + "</span>" +
      '<span class="q-num">#' + q.n + (item.type === "t" ? " · T/F" : "") + "</span>";
    var transBtn = APP.el("button", "btn btn-sm btn-ghost", t("showTrans"));
    transBtn.type = "button";
    var starBtn = APP.el("button", "q-star" + (st.s ? " on" : ""), st.s ? "★" : "☆");
    starBtn.type = "button";
    starBtn.title = t("star");
    starBtn.setAttribute("aria-label", t("star"));
    starBtn.addEventListener("click", function () {
      setSt(key, { s: !st.s });
      starBtn.classList.toggle("on", !st.s);
      starBtn.textContent = !st.s ? "★" : "☆";
      ctx.refreshGrid && ctx.refreshGrid();
    });
    meta.appendChild(transBtn);
    var spacer = APP.el("span");
    spacer.style.flex = "1";
    meta.appendChild(spacer);
    meta.appendChild(starBtn);
    card.appendChild(meta);

    /* نص السؤال + الترجمة */
    var qText = APP.el("p", "q-text");
    qText.innerHTML = q.q.replace(/`([^`]+)`/g, '<code class="q-code">$1</code>');
    card.appendChild(qText);
    var trans = APP.el("div", "q-trans" + (STATE.bankAlwaysTrans || ctx.forceTrans ? " show" : ""));
    trans.textContent = q.ar || "";
    card.appendChild(trans);
    transBtn.addEventListener("click", function () {
      trans.classList.toggle("show");
    });

    /* الخيارات */
    var opts = APP.el("div", "q-opts");
    var picked = null;
    if (item.type === "m") {
      q.o.forEach(function (o, oi) {
        var b = APP.el("button", "q-opt");
        b.type = "button";
        b.innerHTML = '<span class="opt-key">' + "ABCD"[oi] + '</span><span class="opt-body">' +
          APP.esc(o).replace(/`([^`]+)`/g, '<code class="q-code">$1</code>') + "</span>";
        b.addEventListener("click", function () { pick(oi); });
        opts.appendChild(b);
      });
    } else {
      ["True", "False"].forEach(function (o, oi) {
        var b = APP.el("button", "q-opt");
        b.type = "button";
        b.innerHTML = '<span class="opt-key">' + (oi === 0 ? "T" : "F") + '</span><span class="opt-body">' + o + "</span>";
        b.addEventListener("click", function () { pick(oi === 0); });
        opts.appendChild(b);
      });
    }
    card.appendChild(opts);

    var feedback = APP.el("div", "q-feedback");
    card.appendChild(feedback);

    var actions = APP.el("div", "q-actions");
    var nextBtn = APP.el("button", "btn btn-primary btn-sm", t("nextQ") + " →");
    nextBtn.type = "button";
    nextBtn.style.display = "none";
    nextBtn.addEventListener("click", function () { ctx.onNext && ctx.onNext(); });
    actions.appendChild(nextBtn);
    card.appendChild(actions);

    function pick(val) {
      if (picked != null) return;
      picked = val;
      var isRight;
      if (item.type === "m") {
        isRight = val === q.a;
        APP.$$(".q-opt", opts).forEach(function (b, bi) {
          b.disabled = true;
          if (bi === q.a) b.classList.add("right");
          else if (bi === val) b.classList.add("wrong");
        });
      } else {
        isRight = val === q.a;
        APP.$$(".q-opt", opts).forEach(function (b, bi) {
          b.disabled = true;
          var truth = bi === 0;
          if (truth === q.a) b.classList.add("right");
          else if (truth === val) b.classList.add("wrong");
        });
      }
      setSt(key, { r: isRight ? 1 : 0, pick: item.type === "m" ? val : (val ? "T" : "F") });
      APP.touchStreak();
      ctx.refreshGrid && ctx.refreshGrid();
      ctx.refreshStats && ctx.refreshStats();

      /* التغذية الراجعة اللطيفة */
      var html;
      if (isRight) {
        feedback.className = "q-feedback ok show";
        html = '<div class="qf-title">✓ ' + t("correct") + "</div>";
      } else {
        feedback.className = "q-feedback no show";
        var why = "";
        if (item.type === "m" && q.fb && q.fb[val]) why = q.fb[val];
        html = '<div class="qf-title">↺ ' + t("wrongPick") + ":</div>" +
          (why ? "<div>" + why + "</div>" : "") +
          '<div style="margin-top:7px;font-size:.95em"><b>' + t("expl") + ":</b> " + APP.esc(q.e) + "</div>";
      }
      if (isRight) {
        html += '<div style="margin-top:7px;font-size:.95em"><b>' + t("expl") + ":</b> " + APP.esc(q.e) + "</div>";
      }
      feedback.innerHTML = html;
      nextBtn.style.display = "";
      if (ctx.onAnswer) ctx.onAnswer(isRight);
    }

    /* اختصارات الكيبورد 1-4 / T-F */
    card.tabIndex = -1;
    card.dataset.kbd = "1";
    ctx.registerKbd && ctx.registerKbd(function () { return picked == null; }, function (n) {
      if (picked == null) {
        if (item.type === "m") { if (n < q.o.length) pick(n); }
        else pick(n === 0 ? true : n === 1 ? false : null);
      }
    });

    return card;
  }

  window.PAGES.bank = {
    render: function (root, seg) {
      if (window._bankKeyCleanup) window._bankKeyCleanup(); // امسح listener قديم قبل ما تضيف جديد
      if (!ALL.length) buildAll();
      var isDaily = seg && seg.length && String(seg[0]).indexOf("daily=1") >= 0;

      var head = APP.el("div", "page-head rise");
      head.innerHTML = "<h1>" + t("bankTitle") + "</h1><p class=\"page-sub\">" + t("bankSub") + "</p>";
      root.appendChild(head);

      /* ملفات PDF الأصلية: قارئ جوه الموقع + تنزيل */
      var pdfRow = APP.el("div", "q-actions rise");
      pdfRow.style.margin = "0 0 4px";
      pdfRow.style.flexWrap = "wrap";
      var readBank = APP.el("a", "btn btn-primary btn-sm", "📖 " + t("readNow") + " · " + t("pdfBank"));
      readBank.href = "#/reader/bank";
      var dlBank = APP.el("a", "btn btn-ghost btn-sm", "⬇ " + t("pdfBank"));
      dlBank.href = "files/Python-Question-Bank-200-Questions.pdf";
      dlBank.setAttribute("download", "");
      var readLec = APP.el("a", "btn btn-ghost btn-sm", "📖 " + t("readNow") + " · " + t("pdfLecture"));
      readLec.href = "#/reader/omnitrix";
      var dlLec = APP.el("a", "btn btn-ghost btn-sm", "⬇ " + t("pdfLecture"));
      dlLec.href = "files/The-Python-Ultimate-Omnitrix.pdf";
      dlLec.setAttribute("download", "");
      pdfRow.appendChild(readBank); pdfRow.appendChild(dlBank);
      pdfRow.appendChild(readLec); pdfRow.appendChild(dlLec);
      root.appendChild(pdfRow);

      /* شريط الإحصائيات الحية */
      var statsRow = APP.el("div", "stats-row rise");
      statsRow.style.margin = "6px 0 14px";
      function refreshStats() {
        var s = APP.bankStats();
        statsRow.innerHTML =
          statCard(s.solved + " / " + ALL.length, t("bankSolved")) +
          statCard((s.solved ? Math.round(s.right / s.solved * 100) : 0) + "%", t("bankPct")) +
          statCard(s.wrong, t("review")) +
          statCard(s.starred, t("starOn"));
      }
      function statCard(num, lbl) {
        return '<div class="stat-card"><div class="stat-num" style="font-size:22px">' + num + '</div><div class="stat-lbl">' + lbl + "</div></div>";
      }
      refreshStats();

      if (isDaily) { startDaily(); return; }

      /* شريط الفلاتر + البحث */
      var toolbar = APP.el("div", "bank-toolbar rise");
      var filters = [
        { id: "all", label: t("all"), f: function () { return true } },
        { id: "mcq", label: t("mcqSection"), f: function (x) { return x.type === "m" } },
        { id: "tf", label: t("tfSection"), f: function (x) { return x.type === "t" } },
        { id: "wrong", label: t("mistakes"), f: function (x) { var s = stOf(APP.bankKey(x.type, x.q.n)); return s.r === 0 } },
        { id: "starred", label: t("starred"), f: function (x) { return stOf(APP.bankKey(x.type, x.q.n)).s } },
        { id: "unanswered", label: t("unanswered"), f: function (x) { return stOf(APP.bankKey(x.type, x.q.n)).r == null } }
      ];
      var activeFilter = "all";
      var term = "";

      var chipWrap = APP.el("div");
      chipWrap.style.display = "flex"; chipWrap.style.gap = "8px"; chipWrap.style.flexWrap = "wrap";
      toolbar.appendChild(chipWrap);
      var search = APP.el("div", "search-box");
      search.innerHTML = '<span class="s-ico"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>';
      var inp = APP.el("input");
      inp.type = "search";
      inp.placeholder = t("searchPh");
      inp.setAttribute("aria-label", t("searchPh"));
      search.appendChild(inp);
      toolbar.appendChild(search);

      /* إعداد «الترجمة دايمًا» + إعادة تعيين */
      var rightTools = APP.el("div");
      rightTools.style.display = "flex"; rightTools.style.gap = "8px";
      var transAlways = APP.el("button", "filter-chip" + (STATE.bankAlwaysTrans ? " on" : ""), t("transAlways"));
      transAlways.type = "button";
      transAlways.addEventListener("click", function () {
        STATE.bankAlwaysTrans = !STATE.bankAlwaysTrans;
        saveState();
        transAlways.classList.toggle("on", STATE.bankAlwaysTrans);
        renderQuestionList();
      });
      rightTools.appendChild(transAlways);
      var resetBtn = APP.el("button", "filter-chip", "↺ " + t("resetProgress"));
      resetBtn.type = "button";
      resetBtn.addEventListener("click", function () {
        APP.confirm(t("resetProgress"), t("resetConfirm"), function () {
          STATE.bank = {}; STATE.examBest = null; STATE.daily = { day: null, score: null };
          saveState();
          root.innerHTML = ""; /* امسح القديم الأول — من غيرها البنك بيتكرر فوق بعضه */
          window.PAGES.bank.render(root, seg);
          window.scrollTo(0, 0);
        }, t("confirm"), true);
      });
      rightTools.appendChild(resetBtn);
      toolbar.appendChild(rightTools);

      /* الشبكة */
      var gridWrap = APP.el("div");
      var grid = APP.el("div", "num-grid rise");
      gridWrap.appendChild(grid);

      /* منطقة السؤال */
      var qHost = APP.el("div");
      qHost.style.marginTop = "18px";

      function currentItems() {
        return filters.find(function (f) { return f.id === activeFilter; }).f
          ? ALL.filter(function (x) { return filters.find(function (f) { return f.id === activeFilter; }).f(x) && matchesSearch(x, term); })
          : [];
      }
      function refreshGrid() {
        var items = currentItems();
        grid.innerHTML = "";
        if (!items.length) {
          gridWrap.innerHTML = '<p class="page-sub" style="text-align:center;padding:30px 0">— ' + t("unanswered") + ": 0 —</p>";
          return;
        }
        gridWrap.innerHTML = "";
        gridWrap.appendChild(grid);
        items.forEach(function (x) {
          var key = APP.bankKey(x.type, x.q.n);
          var s = stOf(key);
          var cell = APP.el("button", "num-cell" +
            (s.r === 1 ? " done-right" : s.r === 0 ? " done-wrong" : "") +
            (s.s ? " starred" : ""));
          cell.type = "button";
          cell.textContent = x.q.n;
          cell.title = (x.type === "m" ? "MCQ" : "T/F") + " #" + x.q.n;
          cell.addEventListener("click", function () {
            openQuestion(x, items);
          });
          grid.appendChild(cell);
        });
      }

      var kbdHandler = null;
      var kbdActive = null;
      var ctx = {
        forceTrans: STATE.bankAlwaysTrans,
        refreshGrid: refreshGrid,
        refreshStats: refreshStats,
        registerKbd: function (isFree, onNum) {
          kbdActive = { isFree: isFree, onNum: onNum };
        },
        onNext: function () {
          if (!currentQ) return;
          var items = currentItems();
          var idx = items.indexOf(currentQ);
          var nx = items[idx + 1] || items[0];
          if (nx) openQuestion(nx, items);
        }
      };
      var currentQ = null;

      function openQuestion(item, items) {
        currentQ = item;
        qHost.innerHTML = "";
        var card = questionCard(item, ctx);
        qHost.appendChild(card);
        // highlight in grid
        APP.$$(".num-cell", grid).forEach(function (c) {
          c.classList.toggle("current", c.textContent == item.q.n && (item.type === "m") === /MCQ/.test(c.title));
        });
        card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      document.addEventListener("keydown", onKey);
      function onKey(e) {
        if (!qHost.isConnected || !kbdActive) return;
        if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
        if (e.key >= "1" && e.key <= "4") {
          if (kbdActive.isFree()) kbdActive.onNum(parseInt(e.key, 10) - 1);
        } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
          if (currentQ) ctx.onNext();
        }
      }
      window._bankKeyCleanup = function () { document.removeEventListener("keydown", onKey); };

      chips();
      function chips() {
        chipWrap.innerHTML = "";
        filters.forEach(function (f) {
          var c = APP.el("button", "filter-chip" + (f.id === activeFilter ? " on" : ""));
          c.type = "button";
          var cnt = ALL.filter(f.f).length;
          c.innerHTML = f.label + ' <span class="cnt">' + cnt + "</span>";
          c.addEventListener("click", function () {
            activeFilter = f.id;
            chips(); refreshGrid();
          });
          chipWrap.appendChild(c);
        });
      }
      inp.addEventListener("input", function () { term = inp.value.trim(); refreshGrid(); });

      root.appendChild(statsRow);
      root.appendChild(toolbar);
      root.appendChild(gridWrap);
      root.appendChild(qHost);
      refreshGrid();
      refreshStats();

      /* ---------- تحدي يومي ---------- */
      function startDaily() {
        var today = new Date().toISOString().slice(0, 10);
        var seed = 0;
        for (var i = 0; i < today.length; i++) seed = (seed * 31 + today.charCodeAt(i)) >>> 0;
        var pool = ALL.slice();
        var picks = [];
        var rnd = seed;
        function rand() { rnd = (rnd * 1103515245 + 12345) >>> 0; return rnd / 4294967296; }
        while (picks.length < 10 && pool.length) {
          var idx = Math.floor(rand() * pool.length);
          picks.push(pool.splice(idx, 1)[0]);
        }
        var score = 0, i2 = 0;
        root.innerHTML = "";
        var wrap = APP.el("div");
        var head2 = APP.el("div", "page-head rise");
        head2.innerHTML = "<h1>" + t("dailyTitle") + "</h1><p class=\"page-sub\">" + t("dailySub") + "</p>";
        wrap.appendChild(head2);
        var prog = APP.el("div", "progress-line");
        prog.innerHTML = "<i style='width:0%'></i>";
        wrap.appendChild(prog);
        var host = APP.el("div");
        wrap.appendChild(host);
        root.appendChild(wrap);

        function showNext() {
          host.innerHTML = "";
          if (i2 >= picks.length) {
            STATE.daily = { day: today, score: score };
            saveState();
            APP.touchStreak();
            host.innerHTML = '<div class="exam-result-hero"><div class="exam-score">' + score + "<small>/10</small></div>" +
              '<div class="exam-verdict">' + (score >= 8 ? "🔥 ممتاز" : score >= 5 ? "👍 كويس — كمّل" : "💪 راجع الفخاخ وارجع") + "</div>" +
              '<div class="exam-stats"><div class="exam-stat"><b>' + score + "</b><span>" + t("examCorrect") + "</span></div>" +
              '<div class="exam-stat"><b>' + (10 - score) + "</b><span>" + t("examWrong") + "</span></div></div></div>";
            var back = APP.el("a", "btn btn-primary", t("back") + " → " + t("navBank"));
            back.href = "#/bank";
            back.style.display = "block";
            back.style.margin = "0 auto";
            back.style.width = "fit-content";
            host.appendChild(back);
            return;
          }
          prog.querySelector("i").style.width = (i2 / picks.length * 100) + "%";
          var ctxd = {
            forceTrans: false,
            onAnswer: function (right) { if (right) score++; },
            onNext: function () { i2++; showNext(); }
          };
          var card = questionCard(picks[i2], ctxd);
          host.appendChild(card);
        }
        showNext();
      }
    }
  };

  window.addEventListener("hashchange", function () {
    if (window._bankKeyCleanup) window._bankKeyCleanup();
  });
})();
