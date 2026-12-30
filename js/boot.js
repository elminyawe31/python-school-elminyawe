/* ============ الإقلاع + فحص ذاتي لتكامل البيانات ============
   بيتحمّل بعد كل ملفات الصفحات — هنا بنعرّف PAGES وبنعمل route أولي ============ */
(function () {
  window.PAGES = window.PAGES || {};
  var errors = [];

  /* فحص بنك الأسئلة: 200 (100 + 100) كامل بمفاتيح الـ PDF الرسمية */
  function selfCheck() {
    var B = window.BANK;
    var ids = {};
    B.mcq.forEach(function (q) {
      if (q.n < 1 || q.n > 100) errors.push("MCQ رقم غريب: " + q.n);
      if (ids["m" + q.n]) errors.push("MCQ مكرر: " + q.n);
      ids["m" + q.n] = 1;
      if (!q.q || !q.ar) errors.push("MCQ ناقص ترجمة: " + q.n);
      if (!q.o || q.o.length !== 4) errors.push("MCQ خيارات ناقصة: " + q.n);
      if (q.a == null || q.a < 0 || q.a > 3) errors.push("MCQ إجابة غلط: " + q.n);
      if (!q.e) errors.push("MCQ بدون تفسير: " + q.n);
      if (q.fb && q.fb.length !== 4) errors.push("MCQ fb ناقص: " + q.n);
    });
    B.tf.forEach(function (q) {
      if (q.n < 1 || q.n > 100) errors.push("T/F رقم غريب: " + q.n);
      if (ids["t" + q.n]) errors.push("T/F مكرر: " + q.n);
      ids["t" + q.n] = 1;
      if (!q.q || !q.ar) errors.push("T/F ناقص ترجمة: " + q.n);
      if (typeof q.a !== "boolean") errors.push("T/F إجابة غلط: " + q.n);
      if (!q.e) errors.push("T/F بدون تفسير: " + q.n);
    });
    if (B.mcq.length !== 100) errors.push("عدد MCQ = " + B.mcq.length + " المفروض 100");
    if (B.tf.length !== 100) errors.push("عدد T/F = " + B.tf.length + " المفروض 100");
    if (B.mcq.length + B.tf.length !== 200) errors.push("الإجمالي = " + (B.mcq.length + B.tf.length) + " المفروض 200");
    if (window.LESSON_IDS_ORDER.length !== 16) errors.push("عدد الدروس = " + window.LESSON_IDS_ORDER.length + " المفروض 16");
    var lids = {};
    window.LESSON_IDS_ORDER.forEach(function (lid) {
      if (!window.LESSONS[lid]) errors.push("درس مش موجود: " + lid);
      if (lids[lid]) errors.push("درس مكرر: " + lid);
      lids[lid] = 1;
    });
    return errors;
  }

  window.SELFCHECK = {
    run: selfCheck,
    errors: errors,
    report: function () {
      var errs = selfCheck();
      return {
        ok: errs.length === 0,
        errors: errs,
        counts: {
          mcq: window.BANK.mcq.length,
          tf: window.BANK.tf.length,
          total: window.BANK.mcq.length + window.BANK.tf.length,
          lessons: window.LESSON_IDS_ORDER.length,
          parts: window.PARTS.length,
          practice: window.EXTRAS.practice.length,
          predict: window.EXTRAS.predict.length,
          traps: window.EXTRAS.traps.length
        }
      };
    }
  };

  var rep = window.SELFCHECK.report();
  if (rep.errors.length && window.console) {
    console.warn("⚠ فحص البيانات:", rep.errors.join(" | "));
  } else if (window.console) {
    console.log("✓ بنك الأسئلة: " + rep.counts.total + " (100 MCQ + 100 T/F) — الدروس: " + rep.counts.lessons + " — الفحص الذاتي سليم");
  }

  /* الإقلاع: التطبيق بيبدأ هنا بعد ما كل الصفحات اتعرفت */
  window.APP.boot();
})();
