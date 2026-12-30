/* ============ امتحان البابل شيت — 200 سؤال بورقة إجابة ============
   من ملف «امتحان Python بابل شيت» الأصلي:
   - دوّر الإجابة (بابل) وبيتم تصحيح فوري مع قاعدة الشرح
   - ورقة مسودة بقلم وأستيكة لكل سؤال
   - شبكة البابل على جنب: 200 سؤال بحالة كل إجابة
*/
(function () {
  window.PAGES = window.PAGES || {};

  var S = window.SHEET;
  var LETTERS = "ABCD";

  /* تحويل نص فيه `code` لـ HTML */
  function fmt(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/`([^`]+)`/g, '<code class="q-code">$1</code>');
  }
  function esc(s) { return APP.esc(s); }

  window.PAGES.sheet = {
    render: function (root) {
      var answers = (STATE.sheet && STATE.sheet.a) || {};
      var idx = 0;                 /* 0..199: 0-99 MCQ · 100-199 T/F */
      var sketches = {};           /* مسودات القلم في الذاكرة (زودناها عن الأصل) */
      var erasing = false;

      function total() { return window.BANK.mcq.length + window.BANK.tf.length; }
      function qAt(i) {
        return i < 100
          ? { type: "m", q: window.BANK.mcq[i], rule: S.mcqRules[i] }
          : { type: "t", q: window.BANK.tf[i - 100], rule: S.tfRules[i - 100] };
      }
      function correctOf(item) { return item.type === "m" ? item.q.a : (item.q.a ? 0 : 1); }

      /* ---------- الهيكل ---------- */
      var head = APP.el("div", "page-head rise");
      head.innerHTML = "<h1>" + t("sheetTitle") + "</h1><p class=\"page-sub\">" + t("sheetSub") + "</p>";
      root.appendChild(head);

      var toolbar = APP.el("div", "sheet-toolbar rise");
      var scoreChips = APP.el("div", "sheet-score");
      var resetBtn = APP.el("button", "btn btn-ghost btn-sm", "↺ " + t("sheetRestart"));
      resetBtn.type = "button";
      toolbar.appendChild(scoreChips);
      toolbar.appendChild(resetBtn);
      root.appendChild(toolbar);

      var wrap = APP.el("div", "sheet-wrap");

      /* ---------- العمود الرئيسي: السؤال + المسودة ---------- */
      var main = APP.el("div");
      var card = APP.el("div", "q-card sheet-card");
      card.setAttribute("dir", "auto");
      main.appendChild(card);

      var nav = APP.el("div", "q-actions");
      nav.style.margin = "10px 0 14px";
      var pv = APP.el("button", "btn btn-ghost btn-sm", "→ " + t("prevQ"));
      pv.type = "button";
      var nx = APP.el("button", "btn btn-primary btn-sm", t("nextQ") + " ←");
      nx.type = "button";
      nav.appendChild(pv); nav.appendChild(nx);
      main.appendChild(nav);

      /* المسودة */
      var pad = APP.el("div", "q-card scratch-card");
      pad.innerHTML = '<div class="bar" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px"></div>';
      var padBar = pad.querySelector(".bar");
      var penBtn = APP.el("button", "term-btn on", "✏️ " + t("pen"));
      penBtn.type = "button";
      var erBtn = APP.el("button", "term-btn", "🧽 " + t("eraser"));
      erBtn.type = "button";
      var clBtn = APP.el("button", "term-btn", "🗑️ " + t("clearAll"));
      clBtn.type = "button";
      padBar.appendChild(penBtn); padBar.appendChild(erBtn); padBar.appendChild(clBtn);
      var cv = document.createElement("canvas");
      cv.className = "scratch-canvas";
      cv.setAttribute("dir", "ltr");
      pad.appendChild(cv);
      main.appendChild(pad);
      wrap.appendChild(main);

      /* ---------- شبكة البابل ---------- */
      var side = APP.el("div", "q-card sheet-side rise");
      wrap.appendChild(side);

      root.appendChild(wrap);

      /* ---------- الرسم ---------- */
      var ctx = cv.getContext("2d");
      var drawing = false, lastPt = null;

      function padSize() {
        var w = cv.clientWidth || 600;
        cv.width = Math.max(320, w);
        cv.height = 240;
      }

      function tool(v) {
        erasing = v;
        erBtn.className = v ? "term-btn on" : "term-btn";
        penBtn.className = v ? "term-btn" : "term-btn on";
      }
      penBtn.addEventListener("click", function () { tool(false); });
      erBtn.addEventListener("click", function () { tool(true); });
      clBtn.addEventListener("click", function () { ctx.clearRect(0, 0, cv.width, cv.height); });

      function ptOf(e) {
        var r = cv.getBoundingClientRect();
        return [
          (e.clientX - r.left) * cv.width / r.width,
          (e.clientY - r.top) * cv.height / r.height
        ];
      }
      function line(a, b) {
        ctx.globalCompositeOperation = erasing ? "destination-out" : "source-over";
        ctx.strokeStyle = getComputedStyle(document.body).color;
        ctx.lineWidth = erasing ? 22 : 2.5;
        ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        ctx.globalCompositeOperation = "source-over";
      }
      cv.addEventListener("pointerdown", function (e) {
        cv.setPointerCapture(e.pointerId);
        drawing = true; lastPt = ptOf(e); line(lastPt, lastPt);
      });
      cv.addEventListener("pointermove", function (e) {
        if (!drawing) return;
        var p = ptOf(e); line(lastPt, p); lastPt = p;
      });
      cv.addEventListener("pointerup", function () { drawing = false; });
      cv.addEventListener("pointercancel", function () { drawing = false; });

      function saveSketch() { try { sketches[idx] = cv.toDataURL(); } catch (e) {} }
      function loadSketch() {
        ctx.clearRect(0, 0, cv.width, cv.height);
        var d = sketches[idx];
        if (d) {
          var img = new Image(), me = idx;
          img.onload = function () { if (me === idx) ctx.drawImage(img, 0, 0, cv.width, cv.height); };
          img.src = d;
        }
      }

      /* ---------- منطق البابل ---------- */
      function bubbleCls(i, k) {
        if (!(i in answers)) return "";
        return k === correctOf(qAt(i)) ? " ok" : (answers[i] === k ? " no" : "");
      }
      function bubbleLabel(item, k) {
        return item.type === "m" ? LETTERS[k] : "TF"[k];
      }

      function drawSheet() {
        var h = "";
        for (var sec = 0; sec < 2; sec++) {
          h += "<h3>" + (sec ? t("tfSection") : t("mcqSection")) + "</h3>";
          for (var n = 0; n < 100; n++) {
            var i = sec * 100 + n;
            var item = qAt(i);
            var cls = bubbleCls(i, 0) + bubbleCls(i, 1) + bubbleCls(i, 2) + bubbleCls(i, 3);
            h += '<div class="sheet-row' + (i === idx ? " cur" : "") + '" data-row="' + i + '">' +
              '<span data-go="' + i + '">' + (n + 1) + "</span>" +
              (item.type === "m" ? [0, 1, 2, 3] : [0, 1]).map(function (k) {
                return '<button type="button" class="sheet-bubble' + bubbleCls(i, k) + '" data-n="' + i + '" data-k="' + k + '">' + bubbleLabel(item, k) + "</button>";
              }).join("") +
              "</div>";
          }
        }
        var sc = side.scrollTop;
        side.innerHTML = h;
        side.scrollTop = sc;
        var cur = side.querySelector(".cur");
        if (cur) {
          var r = cur.getBoundingClientRect(), p = side.getBoundingClientRect();
          if (r.top < p.top || r.bottom > p.bottom) side.scrollTop += r.top - p.top - 100;
        }
      }

      function refreshScore() {
        var ok = 0, no = 0;
        for (var i in answers) {
          if (answers[i] == null) continue;
          answers[i] === correctOf(qAt(+i)) ? ok++ : no++;
        }
        scoreChips.innerHTML =
          '<span class="meta-chip done">✅ ' + ok + "</span>" +
          '<span class="meta-chip" style="color:var(--bad)">❌ ' + no + "</span>" +
          '<span class="meta-chip">⬜ ' + (total() - ok - no) + "</span>";
      }

      function drawQuestion() {
        var item = qAt(idx);
        var q = item.q;
        card.innerHTML = "";
        var meta = APP.el("div", "q-meta");
        meta.innerHTML =
          '<span class="q-tag ' + (item.type === "m" ? "t-mcq" : "t-tf") + '">' + (item.type === "m" ? "MCQ" : "TRUE / FALSE") + "</span>" +
          '<span class="q-num">' + t("examQ") + " " + ((idx % 100) + 1) + " / 100</span>";
        var grow = APP.el("span"); grow.style.flex = "1";
        meta.appendChild(grow);
        card.appendChild(meta);

        var qText = APP.el("p", "q-text");
        qText.setAttribute("dir", "ltr");
        qText.innerHTML = fmt(q.q);
        card.appendChild(qText);

        var opts = APP.el("div", "q-opts");
        opts.setAttribute("dir", "ltr");
        (item.type === "m" ? q.o : ["True", "False"]).forEach(function (o, k) {
          var b = APP.el("button", "sheet-opt" + bubbleCls(idx, k));
          b.type = "button";
          b.setAttribute("data-k", k);
          if (!(idx in answers)) b.setAttribute("data-pick", "1");
          b.innerHTML = '<span class="sheet-bub' + bubbleCls(idx, k) + '">' + bubbleLabel(item, k) + "</span>" +
            '<span class="sheet-opt-body">' + (item.type === "m" ? esc(o).replace(/`([^`]+)`/g, '<code class="q-code">$1</code>') : o) + "</span>";
          b.addEventListener("click", function () { pick(k); });
          opts.appendChild(b);
        });
        card.appendChild(opts);

        var fb = APP.el("div", "q-feedback no show");
        fb.hidden = true;
        card.appendChild(fb);

        if (idx in answers) showFeedback(fb, item);
      }

      function showFeedback(fb, item) {
        var correct = correctOf(item);
        if (answers[idx] === correct) { fb.hidden = true; return; }
        fb.hidden = false;
        fb.innerHTML = '<div class="qf-title">❌ ' + t("sheetWrongTitle") +
          ' <b>' + bubbleLabel(item, correct) + "</b></div>" +
          '<div style="margin-top:7px">' + fmt(S.rules[item.rule]) + "</div>";
      }

      function pick(k) {
        if (idx in answers) return;
        answers[idx] = k;
        if (!STATE.sheet) STATE.sheet = {};
        STATE.sheet.a = answers;
        saveState();
        refreshScore();
        drawQuestion();
        drawSheet();
      }

      function go(n) {
        if (n < 0 || n >= total() || n === idx) return;
        saveSketch();
        idx = n;
        drawQuestion();
        drawSheet();
        loadSketch();
      }

      pv.addEventListener("click", function () { go(idx - 1); });
      nx.addEventListener("click", function () { go(idx + 1); });

      /* شبكة البابل: رقم = روحة · بابل = روحة + إجابة */
      side.addEventListener("click", function (e) {
        var b = e.target.closest("[data-k]");
        var g = e.target.closest("[data-go]");
        if (g) go(+g.getAttribute("data-go"));
        if (b) {
          var n = +b.getAttribute("data-n");
          go(n);
          if (!(n in answers)) pick(+b.getAttribute("data-k"));
        }
      });

      /* إعادة تعيين بتأكيد مضاعف */
      var armed = false, armT = null;
      resetBtn.addEventListener("click", function () {
        if (!armed) {
          armed = true;
          resetBtn.textContent = "⚠ " + t("sheetArm");
          clearTimeout(armT);
          armT = setTimeout(function () { armed = false; resetBtn.textContent = "↺ " + t("sheetRestart"); }, 3000);
          return;
        }
        clearTimeout(armT);
        armed = false;
        resetBtn.textContent = "↺ " + t("sheetRestart");
        answers = {};
        STATE.sheet = { a: {} };
        saveState();
        sketches = {};
        idx = 0;
        refreshScore(); drawQuestion(); drawSheet(); loadSketch();
      });

      /* كيبورد: أسهم للتنقل و 1-4 للإجابة */
      function onKey(e) {
        if (!card.isConnected) { document.removeEventListener("keydown", onKey); return; }
        if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
        if (e.key === "ArrowDown" || e.key === "ArrowLeft") { go(idx + 1); e.preventDefault(); }
        else if (e.key === "ArrowUp" || e.key === "ArrowRight") { go(idx - 1); e.preventDefault(); }
        else if (e.key >= "1" && e.key <= "4" && !(idx in answers)) {
          var k = +e.key - 1;
          var item = qAt(idx);
          if (item.type === "m" || k < 2) pick(k);
        }
      }
      document.addEventListener("keydown", onKey);

      padSize();
      refreshScore();
      drawQuestion();
      drawSheet();
      loadSketch();
      window.addEventListener("resize", function onRs() {
        if (!cv.isConnected) { window.removeEventListener("resize", onRs); return; }
        padSize(); loadSketch();
      });
    }
  };
})();
