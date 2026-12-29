/* ============ محرر كود خفيف — تظليل نحوي بدون أي مكتبات خارجية ============ */
(function () {
  var KW = /^(False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)$/;
  var BUILTIN = /^(print|input|len|int|float|str|bool|list|tuple|set|dict|range|type|abs|pow|round|sum|max|min|sorted|reversed|enumerate|zip|map|filter|open|isinstance|ord|chr)\b/;

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlight(code) {
    var out = "";
    var i = 0, n = code.length;
    while (i < n) {
      var ch = code[i];
      // comment
      if (ch === "#") {
        var j = code.indexOf("\n", i); if (j < 0) j = n;
        out += '<span class="tok-com">' + esc(code.slice(i, j)) + "</span>";
        i = j; continue;
      }
      // strings (incl. f-strings)
      if (ch === '"' || ch === "'" || ((ch === "f" || ch === "r") && (code[i + 1] === '"' || code[i + 1] === "'"))) {
        var isF = (ch === "f" || ch === "r");
        var q = isF ? code[i + 1] : ch;
        var st = isF ? i + 1 : i;
        var k = st + 1;
        while (k < n && code[k] !== q) { if (code[k] === "\\") k++; k++; }
        k = Math.min(k + 1, n);
        out += '<span class="tok-str">' + esc(code.slice(i, k)) + "</span>";
        i = k; continue;
      }
      // number
      if (/[0-9]/.test(ch)) {
        var m = /^[0-9][0-9_]*(\.[0-9]+)?([eE][+-]?[0-9]+)?/.exec(code.slice(i));
        var len = m ? m[0].length : 1;
        out += '<span class="tok-num">' + esc(code.slice(i, i + len)) + "</span>";
        i += len; continue;
      }
      // word
      if (/[A-Za-z_]/.test(ch)) {
        var w = /^[A-Za-z_][A-Za-z0-9_]*/.exec(code.slice(i))[0];
        var cls = KW.test(w) ? "tok-kw" : (BUILTIN.test(w) ? "tok-bi" : "");
        out += cls ? '<span class="' + cls + '">' + esc(w) + "</span>" : esc(w);
        i += w.length; continue;
      }
      out += esc(ch); i++;
    }
    return out;
  }

  window.PyEditor = {
    create: function (host, opts) {
      opts = opts || {};
      var wrap = document.createElement("div");
      wrap.className = "ed-wrap";
      var value = opts.value || "";
      var lang = function () { return (window.STATE && window.STATE.lang) || "ar"; };

      var head = document.createElement("div");
      head.className = "ed-head";
      var file = document.createElement("span");
      file.className = "ed-file";
      file.textContent = opts.filename || "main.py";
      var actions = document.createElement("div");
      actions.className = "ed-actions";
      head.appendChild(file); head.appendChild(actions);

      var scroll = document.createElement("div");
      scroll.className = "editor-scroll";
      var inner = document.createElement("div");
      inner.className = "editor-inner";
      var gutter = document.createElement("div");
      gutter.className = "ed-gutter";
      var stack = document.createElement("div");
      stack.className = "ed-stack";
      var hl = document.createElement("code");
      hl.className = "ed-hl";
      var area = document.createElement("textarea");
      area.className = "ed-area";
      area.spellcheck = false;
      area.wrap = "off";
      area.setAttribute("autocapitalize", "off");
      area.setAttribute("autocorrect", "off");
      area.value = value;
      if (opts.placeholder) area.placeholder = opts.placeholder;
      stack.appendChild(hl); stack.appendChild(area);
      inner.appendChild(gutter); inner.appendChild(stack);
      scroll.appendChild(inner);
      wrap.appendChild(head); wrap.appendChild(scroll);

      var fontSize = 14;
      function render() {
        var v = area.value;
        var lines = v.split("\n");
        // trailing newline needs an extra line to keep scroll height
        hl.innerHTML = highlight(v) + (v.endsWith("\n") || v === "" ? "\n " : "");
        gutter.innerHTML = lines.map(function (_, idx) {
          return "<div" + (idx + 1 === curLine() ? ' class="cur"' : "") + ">" + (idx + 1) + "</div>";
        }).join("");
      }
      function curLine() {
        return area.value.slice(0, area.selectionStart).split("\n").length;
      }
      function syncScroll() {
        hl.style.transform = "translate(" + area.scrollLeft * -1 + "px," + area.scrollTop * -1 + "px)";
        gutter.style.transform = "translateY(" + area.scrollTop * -1 + "px)";
      }
      render();

      area.addEventListener("input", render);
      area.addEventListener("scroll", syncScroll);
      area.addEventListener("keyup", function () { render(); });
      area.addEventListener("click", function () { render(); });
      area.addEventListener("keydown", function (e) {
        if (e.key === "Tab") {
          e.preventDefault();
          var s = area.selectionStart, epos = area.selectionEnd;
          if (s === epos) {
            document.execCommand("insertText", false, "    ");
          } else {
            var v = area.value;
            var ls = v.lastIndexOf("\n", s - 1) + 1;
            var le = v.indexOf("\n", epos); if (le < 0) le = v.length;
            var block = v.slice(ls, le);
            var shifted = e.shiftKey
              ? block.replace(/^ {1,4}/gm, "")
              : block.replace(/^/gm, "    ");
            area.value = v.slice(0, ls) + shifted + v.slice(le);
            area.selectionStart = ls; area.selectionEnd = ls + shifted.length;
            render();
          }
        } else if (e.key === "Enter" && !(e.ctrlKey || e.metaKey)) {
          // auto-indent (+4 after colon)
          var v = area.value, s = area.selectionStart;
          var lineStart = v.lastIndexOf("\n", s - 1) + 1;
          var cur = v.slice(lineStart, s);
          var indent = (/^ */.exec(cur) || [""])[0];
          if (/:\s*$/.test(cur)) indent += "    ";
          if (indent) {
            e.preventDefault();
            document.execCommand("insertText", false, "\n" + indent);
            render();
          }
        } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
          if (opts.onRun) opts.onRun();
        }
      });
      // Ctrl+Enter runs even inside typing (keydown order safe)
      area.addEventListener("keydown", function (e) {
        if ((e.ctrlKey || e.metaKey) && (e.key === "Enter" || e.code === "Enter")) {
          e.preventDefault();
          if (opts.onRun) opts.onRun();
        }
      });

      var api = {
        el: wrap,
        textarea: area,
        get value() { return area.value; },
        set value(v) { area.value = v; render(); },
        focus: function () { area.focus(); },
        fontSizeStep: function (d) {
          fontSize = Math.min(22, Math.max(11, fontSize + d));
          inner.style.fontSize = fontSize + "px";
        },
        addBtn: function (label, title, cb, cls) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "ed-btn" + (cls ? " " + cls : "");
          b.textContent = label;
          if (title) b.title = title; b.setAttribute("aria-label", title || label);
          b.addEventListener("click", cb);
          actions.appendChild(b);
          return b;
        },
        setRunState: function (running) {
          var rb = wrap.querySelector(".ed-btn.run");
          if (rb) rb.disabled = running;
        }
      };
      if (opts.buttons !== false) {
        api.addBtn("▶ " + (window.t ? t("run") : "Run"), window.t ? t("keyboardHint") : "Ctrl+Enter", function () {
          if (opts.onRun) opts.onRun();
        }, "run");
      }
      return api;
    },
    highlightStatic: function (code) { return highlight(code); }
  };
})();
