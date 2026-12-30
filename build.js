/* build.js — بناء موقع Python School للنشر على Vercel
   =====================================================
   1) ينسخ ملفات المصدر (HTML/CSS/JS/fonts.css) من الريبو → dist/
   2) ينزّل Pyodide 0.26.4 من npm (نسخة مثبّتة ببصمة sha256) → dist/pyodide/
   3) ينزّل الخطوط من Google Fonts (URLs مثبّتة بالبصمات) → dist/fonts/
   4) يتحقق من بصمة pyodide.asm.wasm النهائية

   النتيجة: موقع ثابت صفر طلبات خارجية وقت التشغيل.
   التنزيل بيحصل وقت البناء بس. مطلوب Node >= 18، مفيش dependencies. */
"use strict";
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const crypto = require("crypto");

const ROOT = __dirname;
const DIST = path.join(ROOT, "dist");

/* ---------- بصمات التثبيت (pinned) ---------- */
const PYODIDE_TGZ_URL = "https://registry.npmjs.org/pyodide/-/pyodide-0.26.4.tgz";
const PYODIDE_TGZ_SHA256 = "04c2d423c77ec87025d2a61e7d82fe00355a8f24471d60e012da5b3731e32ea5";
const PYODIDE_FILES = [
  "pyodide.js", "pyodide.mjs", "pyodide.asm.js", "ffi.d.ts", "pyodide.d.ts",
  "package.json", "pyodide-lock.json", "pyodide.asm.wasm", "python_stdlib.zip",
];
const WASM_SHA256 = "b7e66a19427a55010ac3367c1b6c64b893f9826f783412945fdf0c3337f3bc94";

/* pdf.js لقارئ الـ PDF (مثبّت بالبصمة زي Pyodide) */
const PDFJS_TGZ_URL = "https://registry.npmjs.org/pdfjs-dist/-/pdfjs-dist-6.5.438.tgz";
const PDFJS_TGZ_SHA256 = "7461aefcd27c4ef0dd76f9ca5760f09466eb6b3f934432670c12132e7b3d6faa";
const PDFJS_FILES = {
  "package/build/pdf.min.mjs": "pdfjs/pdf.min.mjs",
  "package/build/pdf.worker.min.mjs": "pdfjs/pdf.worker.min.mjs",
};

/* خطوط Google Fonts — URLs مثبّتة بالبصمة؛ الخطوط المتغيرة بتتشرك في نفس الملف بين الأوزان */
const FONTS = [
  { url: "https://fonts.gstatic.com/s/intertight/v9/NGSwv5HMAFg6IuGlBNMjxLsH8ag.woff2",
    sha256: "77fefe8ca19b9f69b5284832c519e0493127c1f091f0a8936884be7721c4e618",
    files: ["InterTight-400-latin.woff2", "InterTight-500-latin.woff2", "InterTight-600-latin.woff2", "InterTight-700-latin.woff2"] },
  { url: "https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbv2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwBNntkaToggR7BYRbKPxDcwg.woff2",
    sha256: "83c005d49d8a6a50474c73a5a36ac0468076e9c4a29da7bdb14995d80560a5be",
    files: ["JetBrainsMono-400-latin.woff2", "JetBrainsMono-500-latin.woff2", "JetBrainsMono-700-latin.woff2"] },
  { url: "https://fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3CZRtWPQCuHme67tEYUIx3Kh0PHR9N6Ys43PWrfQ.woff2",
    sha256: "6010e7fd0dce5d527583951750728cbe3c895efbd16aa0f809ab8c824878c9d8", files: ["IBMPlexSansArabic-400-arabic.woff2"] },
  { url: "https://fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3CZRtWPQCuHme67tEYUIx3Kh0PHR9N6Ys93PU.woff2",
    sha256: "9ed8dcb02e6c7246de4c120295fafa39a7bb73085f4951a4524a07dc911069f2", files: ["IBMPlexSansArabic-400-latin.woff2"] },
  { url: "https://fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YPO_-CRXMR5Kw.woff2",
    sha256: "90aef64fea9794f232332e907d45810ab268d1a11721340025eba2a2cdb36d5c", files: ["IBMPlexSansArabic-500-arabic.woff2"] },
  { url: "https://fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YPO_-CUXMQ.woff2",
    sha256: "be6a3b2e37f3ad67aa822a55ce356d28c416331c97530a1ec076c2118240ca2d", files: ["IBMPlexSansArabic-500-latin.woff2"] },
  { url: "https://fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YPi-OCRXMR5Kw.woff2",
    sha256: "16734a5adb27b0f363e566cbbeacec480da0dc0baa19c8f0053251c2e2bc0eac", files: ["IBMPlexSansArabic-600-arabic.woff2"] },
  { url: "https://fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YPi-OCUXMQ.woff2",
    sha256: "63f4757271e403f7baec0862f284ffaa4560ea6096ba9fe8bc6e585ca656e724", files: ["IBMPlexSansArabic-600-latin.woff2"] },
  { url: "https://fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YOG-eCRXMR5Kw.woff2",
    sha256: "04c730b4292731ccedadd5bd80756124364ae4923895145d9cd7b1f28e443de1", files: ["IBMPlexSansArabic-700-arabic.woff2"] },
  { url: "https://fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YOG-eCUXMQ.woff2",
    sha256: "ae2d59f91ecf9f7ed279e4a1fc1a9da8170fb0ce5b9152917a8f759033f5777c", files: ["IBMPlexSansArabic-700-latin.woff2"] },
];

/* ملفات الريبو اللي مبتدخلش في الناتج النهائي */
const SKIP_FILES = new Set([
  "build.js", "package.json", "package-lock.json", "vercel.json",
  "README.md", ".gitignore", ".DS_Store",
]);
const SKIP_DIRS = new Set(["dist", "node_modules", ".git", ".zcode-site", "scripts"]);

/* ---------- أدوات ---------- */
function sha256(buf) { return crypto.createHash("sha256").update(buf).digest("hex"); }
function die(msg) { console.error("BUILD FAILED:", msg); process.exit(1); }

async function fetchBuf(url) {
  const res = await fetch(url);
  if (!res.ok) die(`فشل تحميل ${url} → ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

/* قارئ tar بسيط: كل مدخل هيدر 512 بايت + بيانات متبطّية */
function untar(buf, outDir, filter) {
  let off = 0, count = 0;
  while (off + 512 <= buf.length) {
    const header = buf.subarray(off, off + 512);
    if (header.every((b) => b === 0)) break; // block النهاية
    const name = header.toString("utf8", 0, 100).replace(/\0+$/, "");
    const sizeStr = header.toString("utf8", 124, 136).replace(/\0+$/, "").trim();
    const size = parseInt(sizeStr || "0", 8);
    const type = header[156];
    off += 512;
    const data = buf.subarray(off, off + size);
    off += Math.ceil(size / 512) * 512;
    if (type === 0 || type === 48) { // ملف عادي فقط
      const rel = filter ? filter(name) : name;
      if (rel) {
        const dest = path.join(outDir, rel);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, data);
        count++;
      }
    }
  }
  return count;
}

function walkFiles(dir, base, out) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const rel = path.relative(base, full);
    if (fs.statSync(full).isDirectory()) {
      if (!SKIP_DIRS.has(name)) walkFiles(full, base, out);
    } else {
      if (!SKIP_FILES.has(name)) out.push(rel);
    }
  }
  return out;
}

async function main() {
  const t0 = Date.now();
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });

  /* 1) نسخ ملفات المصدر */
  const srcFiles = walkFiles(ROOT, ROOT, []);
  for (const rel of srcFiles) {
    const dest = path.join(DIST, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(ROOT, rel), dest);
  }

  /* 2) Pyodide من npm (مثبّت بالبصمة) */
  console.log("تحميل Pyodide 0.26.4…");
  const pyoTgz = await fetchBuf(PYODIDE_TGZ_URL);
  if (sha256(pyoTgz) !== PYODIDE_TGZ_SHA256) die("بصمة حزمة Pyodide مش مطابقة");
  const pyoTar = zlib.gunzipSync(pyoTgz);
  const need = new Set(PYODIDE_FILES);
  const pyoCount = untar(pyoTar, DIST, (name) => {
    const base = path.basename(name);
    return need.has(base) ? "pyodide/" + base : null;
  });
  if (pyoCount !== PYODIDE_FILES.length) die(`ملفات Pyodide ناقصة: ${pyoCount}/${PYODIDE_FILES.length}`);

  /* 3) pdf.js من npm (مثبّت بالبصمة) — لقارئ الـ PDF */
  console.log("تحميل pdf.js…");
  const pfTgz = await fetchBuf(PDFJS_TGZ_URL);
  if (sha256(pfTgz) !== PDFJS_TGZ_SHA256) die("بصمة حزمة pdf.js مش مطابقة");
  const pfTar = zlib.gunzipSync(pfTgz);
  let pfCount = 0;
  untar(pfTar, DIST, (name) => {
    const rel = PDFJS_FILES[name];
    if (rel) pfCount++;
    return rel || null;
  });
  if (pfCount !== Object.keys(PDFJS_FILES).length) die(`ملفات pdf.js ناقصة: ${pfCount}`);

  /* 4) الخطوط من Google Fonts (URLs مثبّتة بالبصمات) */
  let fontCount = 0;
  for (const f of FONTS) {
    const buf = await fetchBuf(f.url);
    if (sha256(buf) !== f.sha256) die(`بصمة الخط ${f.files[0]} مش مطابقة`);
    for (const local of f.files) {
      const dest = path.join(DIST, "fonts", local);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, buf);
      fontCount++;
    }
  }

  /* 4) تحقق نهائي: بصمة الـ wasm + وجود الملفات الأساسية */
  const wasmBuf = fs.readFileSync(path.join(DIST, "pyodide", "pyodide.asm.wasm"));
  if (sha256(wasmBuf) !== WASM_SHA256) die("بصمة pyodide.asm.wasm النهائية مش مطابقة");
  for (const must of ["index.html", "js/app.js", "js/py-worker.js", "css/style.css", "fonts/fonts.css"]) {
    if (!fs.existsSync(path.join(DIST, must))) die(`ملف أساسي ناقص: ${must}`);
  }

  console.log(`build ok في ${((Date.now() - t0) / 1000).toFixed(1)}s — مصادر: ${srcFiles.length} · pyodide: ${pyoCount} · خطوط: ${fontCount} · dist جاهزة`);
}

main().catch((e) => die(e.stack || String(e)));
