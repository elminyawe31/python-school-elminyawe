/* ============ قارئ PDF جوه الموقع (pdf.js محلي — ممنوع CDN) ============ */
(function () {
  window.PAGES = window.PAGES || {};

  var PDFS = {
    bank: { src: "files/Python-Question-Bank-200-Questions.pdf", titleKey: "pdfBank" },
    omnitrix: { src: "files/The-Python-Ultimate-Omnitrix.pdf", titleKey: "pdfLecture" }
  };

  window.PAGES.reader = {
    render: function (root, seg) {
      var which = (seg && seg[0]) || "bank";
      var info = PDFS[which] || PDFS.bank;

      var head = APP.el("div", "page-head rise");
      head.innerHTML = "<h1>📖 " + t("readerTitle") + " — " + t(info.titleKey) + "</h1>";
      root.appendChild(head);

      /* شريط الأدوات */
      var bar = APP.el("div", "pdf-toolbar rise");
      var back = APP.el("a", "btn btn-ghost btn-sm", "→ " + t("navBank"));
      back.href = "#/bank";
      var pv = APP.el("button", "btn btn-sm", "→");
      pv.type = "button"; pv.title = t("prevQ");
      var pageLbl = APP.el("span", "pdf-page-lbl", "…");
      pageLbl.setAttribute("dir", "ltr");
      var nx = APP.el("button", "btn btn-sm", "←");
      nx.type = "button"; nx.title = t("nextQ");
      var zo = APP.el("button", "btn btn-sm", "A−");
      zo.type = "button"; zo.title = t("zoomOut");
      var zi = APP.el("button", "btn btn-sm", "A+");
      zi.type = "button"; zi.title = t("zoomIn");
      var dl = APP.el("a", "btn btn-ghost btn-sm", "⬇ " + t("downloadFile"));
      dl.href = info.src;
      dl.setAttribute("download", "");
      [back, pv, pageLbl, nx, zo, zi, dl].forEach(function (el) { bar.appendChild(el); });
      root.appendChild(bar);

      /* المسرح */
      var stage = APP.el("div", "pdf-stage rise");
      stage.setAttribute("dir", "ltr");
      var canvas = document.createElement("canvas");
      canvas.className = "pdf-canvas";
      var status = APP.el("div", "pdf-status", t("pdfLoading"));
      stage.appendChild(canvas);
      root.appendChild(stage);
      root.appendChild(status);

      var doc = null, pageNum = 1, scale = 0, baseScale = 0;

      function render() {
        if (!doc) return;
        pageLbl.textContent = pageNum + " / " + doc.numPages;
        doc.getPage(pageNum).then(function (page) {
          var vw = Math.min(stage.clientWidth - 24, 1040);
          if (!baseScale) {
            baseScale = vw / page.getViewport({ scale: 1 }).width;
            scale = baseScale;
          }
          var s = baseScale * scale;
          if (s === baseScale) s = baseScale; /* fit-width افتراضي */
          var viewport = page.getViewport({ scale: scale });
          var dpr = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = viewport.width * dpr;
          canvas.height = viewport.height * dpr;
          canvas.style.width = viewport.width + "px";
          canvas.style.height = viewport.height + "px";
          page.render({
            canvasContext: canvas.getContext("2d"),
            viewport: viewport,
            transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined
          }).promise.then(function () {
            status.textContent = "";
          }, function () { status.textContent = ""; });
        });
      }

      pv.addEventListener("click", function () { if (doc && pageNum > 1) { pageNum--; render(); } });
      nx.addEventListener("click", function () { if (doc && pageNum < doc.numPages) { pageNum++; render(); } });
      zo.addEventListener("click", function () { scale = Math.max(0.4, scale - 0.2); render(); });
      zi.addEventListener("click", function () { scale = Math.min(4, scale + 0.2); render(); });

      function onKey(e) {
        if (!stage.isConnected) { document.removeEventListener("keydown", onKey); return; }
        if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
        if (e.key === "ArrowDown" || e.key === "ArrowLeft") { nx.click(); e.preventDefault(); }
        else if (e.key === "ArrowUp" || e.key === "ArrowRight") { pv.click(); e.preventDefault(); }
      }
      document.addEventListener("keydown", onKey);

      /* تحميل المكتبة والملف */
      import("/pdfjs/pdf.min.mjs").then(function (lib) {
        lib.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs";
        return lib.getDocument({ url: info.src }).promise;
      }).then(function (d) {
        doc = d;
        render();
      }).catch(function (err) {
        status.textContent = t("pdfError");
        if (window.console) console.error(err);
      });

      window.addEventListener("resize", function onRs() {
        if (!stage.isConnected) { window.removeEventListener("resize", onRs); return; }
        baseScale = 0; render();
      });
    }
  };
})();
