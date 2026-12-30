/* ============ التيرمينال + جسر الـ Worker ============
   - إخراج حي، إدخال جوه التيرمينال نفسه، إيقاف، مهلة زمنية
   - أخطاء عربية برقم السطر
*/
(function () {
  var worker = null;
  var activeTerm = null;   // التيرمينال المرتبط بالتشغيل الحالي
  var running = false;
  var booting = false;    // بايثون لسه بتتحمّل — مفيش مهلة زمنية وقت التحميل
  var waitingInput = null; // {id, term}
  var watchdog = null;
  var WATCH_MS = 20000;

  /* ---------- ترجمة أخطاء بايثون لعربي ---------- */
  function translateError(raw) {
    var m = String(raw || "");
    var lineMatch = null;
    var lines = m.split("\n");
    var lastFile = null;
    for (var i = 0; i < lines.length; i++) {
      var lm = /File ["'].*["'],? line (\d+)/.exec(lines[i]);
      if (lm) { lineMatch = lm[1]; lastFile = lines[i]; }
    }
    var errLine = "";
    for (var j = lines.length - 1; j >= 0; j--) {
      if (/^[A-Za-z]+Error|^KeyboardInterrupt/.test(lines[j].trim())) { errLine = lines[j].trim(); break; }
    }
    var ln = lineMatch ? " (السطر " + lineMatch + ")" : "";
    var kind = "";
    var msg = errLine;

    if (/INPUT_LIMIT/.test(m)) {
      return { text: t("langNote"), kind: "INPUT_LIMIT" };
    }
    var mm = /^([A-Za-z]+(?:Error|Interrupt))[:：]?\s*(.*)$/.exec(errLine);
    if (mm) { kind = mm[1]; msg = mm[2]; }

    var out;
    switch (kind) {
      case "SyntaxError":
        out = "غلط في الصياغة" + ln + " — " + (
          /unterminated string/i.test(msg) ? "علامة تنصيص مقفولةش: افتح واقفل بنفس النوع." :
          /expected ['":]/i.test(msg) ? "ناسي النقطتين : في آخر السطر." :
          /invalid syntax/i.test(msg) ? "راجع الأقواس والتنصيص والنقطتين في نهاية if / for / while." :
          /was never closed/i.test(msg) ? "في قوس أو تنصيص مفتوح ومقفلش." : msg);
        break;
      case "TypeError":
        out = "نوع غير متوافق" + ln + " — " + (
          /can only concatenate str/i.test(msg) ? "مش بينفع تدمج نص مع رقم. حوّل بـ str() أو اضربهم كمتحوّل رقمي." :
          /not callable/i.test(msg) ? "محاولة استدعاء حاجة مش دالة — اتأكد من الأقواس والاسم." :
          /unsupported operand/i.test(msg) ? "العملية دي مش شغالة بين النوعين دول — حوّل النوع الأول." : msg);
        break;
      case "NameError":
        out = "اسم مش معرّف" + ln + (msg ? " — " + msg : "") + ". متغير اتعملش قبل كده ولا في غلطة كتابة في اسمه؟";
        break;
      case "ZeroDivisionError":
        out = "قسمة على صفر" + ln + " — القاسم وصل لصفر، راجع قيمته.";
        break;
      case "IndentationError": case "TabError":
        out = "المسافة البادئة غلط" + ln + " — جسم الشرط/الحلقة لازم يتزحزح بمقدار واحد ثابت (4 مسافات).";
        break;
      case "ValueError":
        out = "قيمة غير صالحة" + ln + (msg ? " — " + msg : "") + (
          /invalid literal for int/i.test(msg) ? ". النص اللي بتحوّله مش رقم صحيح — حوّل بـ float() لو فيه علامة عشرية." : "");
        break;
      case "IndexError":
        out = "فهرس خارج القائمة" + ln + " — العد بيبدأ من 0، فأكبر فهرس = طول القائمة - 1.";
        break;
      case "KeyboardInterrupt":
        out = "اتقطع التنفيذ.";
        break;
      case "LOAD":
        out = "بايثون مانتحملتش — جرّب تعمل تحديث للصفحة.";
        break;
      default:
        out = (kind ? kind + ln : "حصل خطأ") + (msg ? ": " + msg : "");
    }
    return { text: out, kind: kind || "Error" };
  }

  function makeWorker() {
    var w = new Worker("js/py-worker.js", { type: "module" });
    booting = true; // لحد ما توصل رسالة ready
    w.onmessage = function (e) {
      var d = e.data || {};
      kickWatchdog();
      if (d.type === "loading") {
        booting = true;
        if (activeTerm) activeTerm.setStatus("loading", t("termLoading"));
      } else if (d.type === "ready") {
        booting = false;
        if (activeTerm) {
          activeTerm.setStatus("idle", t("termReady"));
          if (d.cached) activeTerm.print("⚡ " + t("readyCached"), "l-sys");
        }
      } else if (d.type === "stdout") {
        if (activeTerm) activeTerm.print(d.text, "l-out");
      } else if (d.type === "stderr") {
        if (activeTerm) activeTerm.print(d.text, "l-err");
      } else if (d.type === "input") {
        if (!activeTerm) { hardStop(); return; } // الصفحة راحت — الإدخال عمره ما هييجي
        waitingInput = { id: d.id, term: activeTerm };
        stopWatchdog();
        if (activeTerm) {
          activeTerm.printPrompt(d.prompt);
          activeTerm.focusInput();
          activeTerm.setStatus("waiting", t("termWaiting"));
        }
      } else if (d.type === "busy") {
        // نبضة: الكود لسه شغال
      } else if (d.type === "done") {
        running = false;
        stopWatchdog();
        if (waitingInput) { waitingInput = null; }
        if (activeTerm) {
          activeTerm.lockInput();
          activeTerm.setStatus("idle", t("termReady"));
          activeTerm.setRunState(false);
          if (d.error) {
            var tr = translateError(d.error.raw);
            activeTerm.print(tr.text, "l-err");
          }
        }
        activeTerm = null;
      }
    };
    w.onerror = function (e) {
      running = false; booting = false; stopWatchdog();
      if (activeTerm) {
        activeTerm.lockInput();
        activeTerm.setStatus("idle", t("termReady"));
        activeTerm.setRunState(false);
        activeTerm.print("حصلت مشكلة في تشغيل بايثون: " + (e.message || "خطأ غير معروف"), "l-err");
      }
      activeTerm = null;
      worker = null;
    };
    return w;
  }

  function kickWatchdog() {
    stopWatchdog();
    if (!running || booting) return; // وقت تحميل بايثون مفيش مهلة
    watchdog = setTimeout(function () {
      // مهلة: كود شغال وقت طويل من غير أي نبضة
      hardStop();
      if (activeTerm) {
        activeTerm.print(t("termTimeout"), "l-err");
        activeTerm.setStatus("idle", t("termReady"));
        activeTerm.setRunState(false);
      }
    }, WATCH_MS);
  }
  function stopWatchdog() {
    if (watchdog) { clearTimeout(watchdog); watchdog = null; }
  }

  function hardStop() {
    if (worker) { worker.terminate(); worker = null; }
    running = false;
    booting = false;
    waitingInput = null;
    stopWatchdog();
    if (activeTerm) {
      activeTerm.lockInput();
      activeTerm.setStatus("idle", t("termStopped"));
      activeTerm.setRunState(false);
    }
  }

  /* إيقاف خفيف عند التنقل بين الصفحات: بايثون المحمّلة بتفضل حية */
  function softStop() {
    if (waitingInput) { hardStop(); return; } // مستني إدخال على صفحة راحت — لازم إنهاء
    if (activeTerm) activeTerm.lockInput();
    activeTerm = null;
    if (!running) stopWatchdog();
    /* لو كود شغال: بيكمل في الخلفية ويخلص لوحده — والـ watchdog بيحمي من اللوب اللانهائي */
  }

  /* ---------- واجهة التشغيل العامة ---------- */
  window.PyRun = {
    isRunning: function () { return running; },
    stop: function () { if (running) hardStop(); else softStop(); },
    softStop: function () { softStop(); },
    run: function (term, code) {
      if (!code || !code.trim()) {
        term.print("الكود فاضي — اكتب حاجة الأول 🙂", "l-sys");
        return;
      }
      /* ضغطة «شغّل» دايمًا بتنتهي بالكود الجديد شغّال — أي تشغيل قديم
         (نفس التيرمينال أو شغال في الخلفية من صفحة تانية) بيتم استبداله فورًا */
      if (running) hardStop();
      activeTerm = term;
      running = true;
      if (!worker) worker = makeWorker();
      term.setRunState(true);
      term.clear(); /* لوج نضيف لكل تشغيل — من غير تراكم القديم */
      /* بايثون محمّلة بالفعل → «شغّال» مش «بتتحمّل» */
      if (worker && !booting) term.setStatus("running", t("termRunning"));
      else term.setStatus("loading", t("termLoading"));
      kickWatchdog();
      worker.postMessage({ type: "run", code: code });
    },
    submitInput: function (value) {
      if (!waitingInput || !worker) return;
      var w = waitingInput;
      waitingInput = null;
      if (w.term) {
        w.term.printInputEcho(value);
        w.term.setStatus("loading", t("termRunning"));
      }
      kickWatchdog();
      worker.postMessage({ type: "input", id: w.id, value: value });
    }
  };

  /* ---------- مكوّن التيرمينال ---------- */
  var uid = 0;
  window.PyTerminal = {
    create: function (host, opts) {
      opts = opts || {};
      var id = "term" + (++uid);
      var el = document.createElement("div");
      el.className = "terminal";
      el.setAttribute("dir", "ltr");

      var bar = document.createElement("div");
      bar.className = "term-bar";
      bar.innerHTML =
        '<span class="dots" aria-hidden="true"><span class="dot"></span><span class="dot"></span><span class="dot"></span></span>' +
        '<span class="term-title">python — terminal</span>';
      var actions = document.createElement("div");
      actions.className = "term-actions";
      bar.appendChild(actions);
      el.appendChild(bar);

      var body = document.createElement("div");
      body.className = "term-body";
      body.setAttribute("aria-live", "polite");
      el.appendChild(body);

      var inputRow = document.createElement("div");
      inputRow.className = "term-input-row";
      var promptSpan = document.createElement("span");
      promptSpan.className = "term-prompt-inline";
      var input = document.createElement("input");
      input.className = "term-input";
      input.type = "text";
      input.autocapitalize = "off";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.setAttribute("aria-label", "terminal input");
      inputRow.appendChild(promptSpan);
      inputRow.appendChild(input);
      el.appendChild(inputRow);

      var status = document.createElement("div");
      status.className = "term-status";
      status.innerHTML = '<span class="st-dot"></span><span class="st-text"></span>';
      el.appendChild(status);
      var statusText = status.querySelector(".st-text");

      var fontSize = 13.5;
      body.style.fontSize = fontSize + "px";

      var api;
      function addTermBtn(label, title, cls, cb) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "term-btn " + (cls || "");
        b.textContent = label;
        b.title = title || label;
        b.setAttribute("aria-label", title || label);
        b.addEventListener("click", cb);
        actions.appendChild(b);
        return b;
      }
      var stopBtn = addTermBtn("■", t("stop"), "stop", function () { PyRun.stop(); });
      stopBtn.style.display = "none"; /* بيظهر بس وقت التشغيل — أزرار التحكم بلا معنى قبل كده */
      var copyBtn = addTermBtn("⧉", t("copy"), "", function () {
        var txt = Array.prototype.map.call(body.children, function (l) { return l.textContent; }).join("\n");
        window.APP && window.APP.copy(txt, el);
      });
      addTermBtn("A+", "font size", "", function () {
        fontSize = Math.min(19, fontSize + 1); body.style.fontSize = fontSize + "px"; inputRow.style.fontSize = fontSize + "px";
      });
      addTermBtn("A-", "font size", "", function () {
        fontSize = Math.max(11, fontSize - 1); body.style.fontSize = fontSize + "px"; inputRow.style.fontSize = fontSize + "px";
      });
      var clearBtn = addTermBtn("✕", t("clear"), "", function () { body.innerHTML = ""; });

      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          var v = input.value;
          input.value = "";
          PyRun.submitInput(v);
        }
      });

      api = {
        el: el,
        print: function (text, cls) {
          var div = document.createElement("div");
          div.className = "term-line " + (cls || "l-out");
          div.textContent = text == null ? "" : String(text);
          body.appendChild(div);
          body.scrollTop = body.scrollHeight;
          while (body.children.length > 500) body.removeChild(body.firstChild);
        },
        printPrompt: function (prompt) {
          promptSpan.textContent = prompt || "";
          inputRow.classList.add("show");
          body.scrollTop = body.scrollHeight;
        },
        printInputEcho: function (value) {
          var div = document.createElement("div");
          div.className = "term-line l-inp";
          div.textContent = (promptSpan.textContent || "") + value;
          body.appendChild(div);
          inputRow.classList.remove("show");
          promptSpan.textContent = "";
          body.scrollTop = body.scrollHeight;
        },
        focusInput: function () { input.focus(); },
        lockInput: function () {
          inputRow.classList.remove("show");
          promptSpan.textContent = "";
        },
        setStatus: function (mode, text) {
          status.className = "term-status " + (mode || "");
          statusText.textContent = text || "";
        },
        setRunState: function (isRunning) {
          stopBtn.style.display = isRunning ? "" : "none";
        },
        clear: function () { body.innerHTML = ""; },
        printHtml: function (html, cls) {
          var div = document.createElement("div");
          div.className = "term-line " + (cls || "l-out");
          div.innerHTML = html;
          body.appendChild(div);
          body.scrollTop = body.scrollHeight;
        },
        welcome: function () {
          this.printHtml(
            '<span style="color:#3ad389">Python</span> <span style="color:#8a8a90">' +
            (opts.versionLabel || "3.12 · in your browser") + "</span>", "l-sys");
          this.setStatus("idle", t("termReady"));
        }
      };
      host.appendChild(el);
      api.welcome();
      return api;
    }
  };
})();
