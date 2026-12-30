/* ============ التطبيق: حالة + راوتر + ثيم/لغة + أدوات ============ */
(function () {
  /* ---------- الحالة (localStorage) ---------- */
  var LS = "pschool.v1";
  var defaults = {
    lang: "ar", theme: "dark",
    lessonsDone: {},        // lessonId -> true
    bank: {},                // key (m#|t#) -> {r:0|1, s:starred, pick}
    bankAlwaysTrans: false,
    sheet: { a: {} },          // بابل شيت: فهرس السؤال -> الخيار المتظلل
    examBest: null,
    codes: [],               // [{name, code, ts}]
    streak: { count: 0, last: null },
    daily: { day: null, score: null }
  };
  function load() {
    try {
      var raw = localStorage.getItem(LS);
      if (!raw) return JSON.parse(JSON.stringify(defaults));
      var o = JSON.parse(raw);
      for (var k in defaults) if (!(k in o)) o[k] = defaults[k];
      return o;
    } catch (e) { return JSON.parse(JSON.stringify(defaults)); }
  }
  window.STATE = load();
  window.saveState = function () {
    try { localStorage.setItem(LS, JSON.stringify(window.STATE)); } catch (e) {}
  };

  /* ---------- أدوات عامة ---------- */
  window.APP = {
    $: function (sel, root) { return (root || document).querySelector(sel); },
    $$: function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); },
    el: function (tag, cls, html) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (html != null) e.innerHTML = html;
      return e;
    },
    esc: function (s) {
      return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    },
    /* كود HTML بتظليل — مع أرقام أسطر اختيارية */
    codeHtml: function (code, opts) {
      opts = opts || {};
      var hl = window.PyEditor.highlightStatic(code);
      var copyBtn = opts.copy === false ? "" :
        '<button class="code-copy" type="button" data-codecopy="1" aria-label="copy">' + t("copy") + "</button>";
      return '<div class="code-block">' + copyBtn +
        "<code>" + (opts.lns ? code.replace(/^/gm, function (m, i2) { return ""; }) && hl : hl) +
        "</code></div>";
    },
    codeBlock: function (code, opts) {
      var d = document.createElement("div");
      d.innerHTML = APP.codeHtml(code, opts);
      return d;
    },
    copy: function (text, hostEl) {
      function done() {
        window.APP.toast(t("copied"));
        var b = hostEl && hostEl.querySelector ? hostEl.querySelector(".code-copy") : null;
        if (b) { b.textContent = "✓"; setTimeout(function () { b.textContent = t("copy"); }, 1400); }
      }
      function legacy() {
        try {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          var ok = document.execCommand("copy");
          ta.remove();
          if (ok) done();
          else window.APP.toast(text.length > 60 ? text.slice(0, 60) + "…" : text);
        } catch (e) {
          window.APP.toast(text.length > 60 ? text.slice(0, 60) + "…" : text);
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, legacy);
      } else legacy();
    },
    toast: function (msg) {
      var stack = document.getElementById("toastStack");
      if (!stack) return;
      var d = APP.el("div", "toast", APP.esc(msg));
      stack.appendChild(d);
      setTimeout(function () { d.classList.add("t-out"); }, 2600);
      setTimeout(function () { d.remove(); }, 3100);
    },
    modal: function (title, bodyHtml, actions) {
      var back = APP.el("div", "modal-back");
      var m = APP.el("div", "modal");
      m.innerHTML = "<h3>" + APP.esc(title) + "</h3><p>" + bodyHtml + "</p>";
      var acts = APP.el("div", "modal-actions");
      (actions || [{ label: t("close"), primary: true }]).forEach(function (a) {
        var b = APP.el("button", "btn " + (a.primary ? "btn-primary" : a.danger ? "btn-danger" : "btn-ghost"), APP.esc(a.label));
        b.type = "button";
        b.addEventListener("click", function () { back.remove(); if (a.cb) a.cb(); });
        acts.appendChild(b);
      });
      m.appendChild(acts);
      back.appendChild(m);
      back.addEventListener("click", function (e) { if (e.target === back) back.remove(); });
      document.body.appendChild(back);
    },
    confirm: function (title, msg, onYes, yesLabel, danger) {
      APP.modal(title, APP.esc(msg), [
        { label: yesLabel || t("confirm"), primary: !danger, danger: !!danger, cb: onYes },
        { label: t("cancel") }
      ]);
    },
    download: function (name, content) {
      try {
        var b = new Blob([content], { type: "text/plain;charset=utf-8" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(b);
        a.download = name;
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 300);
      } catch (e) { APP.toast("مش قادر أنزّل الملف 😕"); }
    },
    /* أرقام بتعد (أنيميشن) */
    countUp: function (el, target, dur) {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.textContent = target; return;
      }
      dur = dur || 900;
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
    },
    /* سلسلة المذاكرة */
    touchStreak: function () {
      var today = new Date().toISOString().slice(0, 10);
      var s = STATE.streak;
      if (s.last === today) return;
      var yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      s.count = (s.last === yest) ? s.count + 1 : 1;
      s.last = today;
      saveState();
    },
    bankKey: function (type, n) { return (type === "m" ? "m" : "t") + n; },
    bankStats: function () {
      var solved = 0, right = 0, wrong = 0, starred = 0;
      for (var k in STATE.bank) {
        var v = STATE.bank[k];
        if (v && v.r != null) { solved++; if (v.r === 1) right++; else wrong++; }
        if (v && v.s) starred++;
      }
      return { solved: solved, right: right, wrong: wrong, starred: starred };
    }
  };

  /* ---------- الثيم واللغة ---------- */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", STATE.theme);
    var btn = document.getElementById("btnTheme");
    if (!btn) return;
    var dark = STATE.theme === "dark";
    btn.querySelector(".btn-ico").innerHTML = dark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    var lbl = btn.querySelector(".btn-label");
    if (lbl) lbl.textContent = dark ? "Dark" : "Light";
  }
  function applyLang() {
    var ar = STATE.lang === "ar";
    document.documentElement.setAttribute("lang", ar ? "ar" : "en");
    document.documentElement.setAttribute("dir", ar ? "rtl" : "ltr");
    var btn = document.getElementById("btnLang");
    if (btn) {
      btn.querySelector(".btn-ico").innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/></svg>';
      var lbl = btn.querySelector(".btn-label");
      if (lbl) lbl.textContent = ar ? "English" : "عربي";
    }
    renderNav();
    document.title = ar ? "Python School — ELMINYAWE" : "Python School — ELMINYAWE";
  }

  /* ---------- التنقل ---------- */
  var NAV = [
    { href: "#/", key: "navHome", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>' },
    { href: "#/parts", key: "navLessons", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/><path d="M9 7h6M9 11h4"/></svg>' },
    { href: "#/bank", key: "navBank", badge: "200", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 8l-4 4 4 4"/><path d="M15 8l4 4-4 4"/></svg>' },
    { href: "#/exam", key: "navExam", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>' },
    { href: "#/sheet", key: "navSheet", badge: "200", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h4M8 11h8M8 15h8M8 19h5"/></svg>' },
    { href: "#/editor", key: "navEditor", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7-4-4-7 7-1.5 5.5L12 19z"/><path d="M18 13l-4-4"/></svg>' },
    { href: "#/practice", key: "navPractice", badge: "15", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12v13l-6 4v-4H6z"/><path d="M9 9h6M9 12h3"/></svg>' },
    { href: "#/traps", key: "navTraps", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3L3 20h18L12 3z"/><path d="M12 10v4M12 17.5v.01"/></svg>' },
    { href: "#/reference", key: "navRef", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h7v16H4z"/><path d="M13 4h7v6h-7zM13 14h7v6h-7z"/></svg>' }
  ];
  function renderNav() {
    var nav = document.getElementById("mainNav");
    if (!nav) return;
    nav.innerHTML = "";
    var hash = location.hash || "#/";
    NAV.forEach(function (item) {
      var isActive = hash === item.href || (item.href !== "#/" && hash.indexOf(item.href) === 0);
      var a = APP.el("a", "nav-link" + (isActive ? " active" : ""));
      a.href = item.href;
      a.innerHTML = '<span class="nico">' + item.icon + "</span>" + t(item.key) +
        (item.badge ? ' <span class="nav-badge">' + item.badge + "</span>" : "");
      a.setAttribute("aria-label", t(item.key));
      nav.appendChild(a);
    });
    if (window._navEdgesUpdate) window._navEdgesUpdate();
  }

  document.getElementById("btnTheme").addEventListener("click", function () {
    STATE.theme = STATE.theme === "dark" ? "light" : "dark";
    saveState(); applyTheme();
  });
  document.getElementById("btnLang").addEventListener("click", function () {
    STATE.lang = STATE.lang === "ar" ? "en" : "ar";
    saveState(); applyLang(); route(true);
    var msgs = { ar: "اتحوّل الموقع للعربي 🇪🇬", en: "Site switched to English 🇬🇧" };
    APP.toast(msgs[STATE.lang]);
  });

  /* ---------- الراوتر ---------- */
  var lastRoute = null;
  function route(force) {
    var hash = location.hash || "#/";
    if (!force && hash === lastRoute && window._routeOnce) { renderNav(); return; }
    lastRoute = hash; window._routeOnce = true;
    renderNav();
    var main = document.getElementById("main");
    main.scrollTop = 0;
    window.scrollTo(0, 0);
    PyRun.softStop(); // خفيف: بايثون المحمّلة بتفضل حية بين الصفحات
    var path = hash.replace(/^#\/?/, "");
    var seg = path.split(/[\/?]/);
    var page = window.PAGES[seg[0]] || window.PAGES["home"];
    main.innerHTML = "";
    var container = APP.el("div", "container");
    main.appendChild(container);
    try {
      page.render(container, seg.slice(1));
    } catch (e) {
      container.innerHTML = '<div class="page-head"><h1>🙄</h1><p class="page-sub">حصلت مشكلة في عرض الصفحة: ' +
        APP.esc(e.message) + "</p></div>";
      if (window.console) console.error(e);
    }
  }
  window.addEventListener("hashchange", route);

  /* ---------- شريط التنقل: أسهم على الطرفين + سحب بالماوس + عجلة ----------
     صف واحد: لو فيه أقسام مقصوصة بتظهر أسهم صغيرة على الطرفين + تدرّج،
     والسحب بالماوس مفعّل بس لما يكون فيه سكرول فعلًا وبعتبة 10px
     عشان نقرة القسم العادية عمرها ما تتلغم بالغلط */
  (function initNavScroll() {
    var nav = document.getElementById("mainNav");
    if (!nav) return;
    var zone = nav.parentNode;
    var aStart = document.getElementById("navArrowStart");
    var aEnd = document.getElementById("navArrowEnd");

    function maxScroll() { return nav.scrollWidth - nav.clientWidth; }
    function atStart() { return Math.abs(nav.scrollLeft) < 2; }
    function atEnd() { return Math.abs(Math.abs(nav.scrollLeft) - maxScroll()) < 2; }

    function update() {
      var more = maxScroll() > 2;
      nav.classList.toggle("scrollable", more);
      if (zone && zone.classList && zone.classList.contains("nav-zone")) {
        zone.classList.toggle("more-start", more && !atStart());
        zone.classList.toggle("more-end", more && !atEnd());
      }
      if (aStart) aStart.classList.toggle("show", more && !atStart());
      if (aEnd) aEnd.classList.toggle("show", more && !atEnd());
    }
    window._navEdgesUpdate = update;

    function step(towardEnd) {
      var dir = (document.documentElement.getAttribute("dir") === "ltr") ? 1 : -1;
      var amount = Math.max(220, nav.clientWidth * 0.8);
      nav.scrollBy({ left: (towardEnd ? dir : -dir) * amount, behavior: "smooth" });
    }
    if (aStart) aStart.addEventListener("click", function () { step(false); });
    if (aEnd) aEnd.addEventListener("click", function () { step(true); });

    nav.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    if (window.ResizeObserver) {
      try { new ResizeObserver(update).observe(nav); } catch (e) {}
    }

    /* سحب بالماوس — بعتبة 10px، والـ dragging class بيتحط بعد أول حركة حقيقية */
    var down = false, startX = 0, startScroll = 0, moved = false;
    nav.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (maxScroll() <= 2) return;
      down = true; moved = false;
      startX = e.clientX; startScroll = nav.scrollLeft;
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 10) {
        if (!moved) { moved = true; nav.classList.add("dragging"); }
        nav.scrollLeft = startScroll - dx;
      }
    });
    window.addEventListener("pointerup", function () {
      if (!down) return;
      down = false;
      nav.classList.remove("dragging");
      /* لو سحب فعلي وسيب على فراغ (مفيش click هييجي) — صفّر العتبة بعد لحظة
         عشان النقرة الجاية مش تتلغم */
      if (moved) setTimeout(function () { moved = false; }, 60);
    });
    nav.addEventListener("click", function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
    /* عجلة الماوس فوق الشريط بتحركه أفقيًا — في RTL الاتجاه معكوس */
    nav.addEventListener("wheel", function (e) {
      if (maxScroll() <= 2) return;
      var dir = (document.documentElement.getAttribute("dir") === "ltr") ? 1 : -1;
      var before = nav.scrollLeft;
      nav.scrollLeft += dir * (e.deltaY || e.deltaX);
      if (nav.scrollLeft !== before) e.preventDefault();
    }, { passive: false });

    update();
  })();

  /* ---------- تصدير النسخ من كتل الكود (تفويض حدث) ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-codecopy]") : null;
    if (b) {
      var block = b.closest(".code-block");
      var code = block ? block.querySelector("code").innerText : "";
      APP.copy(code, block);
    }
  });

  /* ---------- البدء ---------- */
  window.APP.boot = function () {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches && !localStorage.getItem(LS)) {
      STATE.theme = "light";
    }
    /* تخزين دائم: بايثون المحفوظة على جهاز المستخدم مبتتمسش مع ضغط المساحة */
    try {
      if (navigator.storage && navigator.storage.persist) {
        navigator.storage.persist().then(function () {}, function () {});
      }
    } catch (e) { /* مش كل المتصفحات بتدعم — عادي */ }
    applyTheme();
    applyLang();
    route();
  };
})();
