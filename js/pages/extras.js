/* ============ الفخاخ + المرجع ============ */
(function () {
  window.PAGES = window.PAGES || {};

  /* ---------- الفخاخ ---------- */
  window.PAGES.traps = {
    render: function (root) {
      var head = APP.el("div", "page-head rise");
      head.innerHTML = "<h1>" + t("trapsTitle") + "</h1><p class=\"page-sub\">" + t("trapsSub") + "</p>";
      root.appendChild(head);

      var grid = APP.el("div", "rise-stagger");
      window.EXTRAS.traps.forEach(function (tr, i) {
        var card = APP.el("div", "trap-card");
        card.style.setProperty("--i", i);
        card.setAttribute("dir", "auto");
        var headEl = APP.el("div", "trap-head");
        headEl.innerHTML =
          '<span class="trap-idx">' + (i + 1) + "</span>" +
          '<span class="trap-title">' + APP.esc(L(tr.title)) + "</span>";
        var revealBtn = APP.el("button", "btn btn-sm btn-ghost", t("reveal"));
        revealBtn.type = "button";
        headEl.appendChild(revealBtn);
        card.appendChild(headEl);

        var body = APP.el("div", "trap-body");
        body.innerHTML = tr.body.ar +
          (tr.body.en ? '<div style="font-size:.88em;color:var(--faint);margin-top:8px">' + tr.body.en + "</div>" : "");
        /* أسئلة مرتبطة */
        if (tr.qs && tr.qs.length) {
          var links = APP.el("div", "q-actions");
          tr.qs.forEach(function (k) {
            var b = APP.el("button", "filter-chip", "#" + k.slice(1));
            b.type = "button";
            b.addEventListener("click", function () {
              location.hash = "#/bank";
              setTimeout(function () {
                /* افتح السؤال من الشبكة */
                var cells = APP.$$(".num-cell");
                var type = k[0] === "m" ? "MCQ" : "T/F";
                var num = k.slice(1);
                for (var c = 0; c < cells.length; c++) {
                  if (cells[c].textContent === num && (type === "MCQ") === /MCQ/.test(cells[c].title)) {
                    cells[c].click(); break;
                  }
                }
              }, 120);
            });
            links.appendChild(b);
          });
          var lbl = APP.el("span", "page-sub", t("gotoQ") + ":");
          lbl.style.fontSize = "12px";
          body.appendChild(lbl);
          body.appendChild(links);
        }
        card.appendChild(body);

        revealBtn.addEventListener("click", function () {
          var open = body.classList.toggle("show");
          revealBtn.textContent = open ? t("hide") : t("reveal");
        });
        grid.appendChild(card);
      });
      root.appendChild(grid);
    }
  };

  /* ---------- المرجع السريع ---------- */
  window.PAGES.reference = {
    render: function (root) {
      var head = APP.el("div", "page-head rise");
      head.innerHTML = "<h1>" + t("refTitle") + "</h1><p class=\"page-sub\">" + t("refSub") + "</p>";
      root.appendChild(head);

      var printBtn = APP.el("button", "btn btn-ghost no-print rise", "🖨 " + t("printRef"));
      printBtn.type = "button";
      printBtn.style.marginBottom = "18px";
      printBtn.addEventListener("click", function () { window.print(); });
      root.appendChild(printBtn);

      var grid = APP.el("div", "ref-grid rise-stagger");
      window.EXTRAS.reference.forEach(function (ax, i) {
        var card = APP.el("div", "ref-card");
        card.style.setProperty("--i", i);
        card.setAttribute("dir", "auto");
        var h = APP.el("h3");
        h.innerHTML = '<span class="ref-idx">' + ax.axis + "</span>" + APP.esc(L(ax.title));
        card.appendChild(h);
        ax.items.forEach(function (it) {
          var d = APP.el("div", "ref-item");
          d.innerHTML =
            '<div class="ref-code">' + APP.esc(it.code.replace(/</g, "&lt;")) + "</div>" +
            '<div class="ref-desc">' + it.desc.ar + "</div>";
          card.appendChild(d);
        });
        grid.appendChild(card);
      });
      root.appendChild(grid);
    }
  };
})();
