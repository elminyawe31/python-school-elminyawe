/* ============ Web Worker — بايثون حقيقية جوه المتصفح ============
   - Pyodide مضمّن كأصول نفس الأصل (ممنوع CDN)
   - تخزين بايثون على جهاز المستخدم (Cache API): أول زيارة بس بتشبك النت،
     وبعدها كل تشغيل/تحديث/قفل وفتح للمتصفح بييجي من ذاكرة الجهاز فورًا
   - إصلاح MIME بتاع .wasm بإعادة تغليف الاستجابة application/wasm
   - input() تفاعلي حقيقي: AST transform يلف كل نداء input() بـ await
*/
"use strict";

const PY_CACHE = "pschool-pyodide-0.26.4"; // اسم الإصدار — لو اتغيرت نسخة Pyodide بيتغيّر
let netFetches = 0; // عدد الملفات اللي اتحمّلت من النت فعليًا في الجلسة دي

const realFetch = fetch.bind(globalThis);

/* إعادة تغليف MIME بتاع الـ wasm (الاستجابة المخزّنة والجاية من النت نفس المعاملة) */
function rewrapWasm(res, path) {
  try {
    if (path && path.indexOf("pyodide.asm.wasm") !== -1) {
      const ct = (res.headers && res.headers.get("content-type")) || "";
      if (!ct.includes("application/wasm")) {
        return new Response(res.body, {
          status: res.status,
          headers: { "Content-Type": "application/wasm" },
        });
      }
    }
  } catch (e) { /* keep original response */ }
  return res;
}

globalThis.fetch = async function (url, opts) {
  /* pyodide بينادي fetch بـ URL object أو Request — مش string دايمًا */
  let raw = null;
  if (typeof url === "string") raw = url;
  else if (url instanceof URL) raw = url.href;
  else if (url && typeof url.url === "string") raw = url.url;
  let path = "";
  try {
    if (raw) {
      const u = new URL(raw, self.location.href);
      if (u.origin === self.location.origin && u.pathname.indexOf("/pyodide/") !== -1) {
        path = u.pathname;
        if (!opts || !opts.method || String(opts.method).toUpperCase() === "GET") {
          try {
            const cache = await caches.open(PY_CACHE);
            /* من ذاكرة الجهاز؟ يبقى مفيش نت خالص */
            const hit = await cache.match(u.href);
            if (hit) return rewrapWasm(hit, path);
            /* أول مرة: نزّلها من النت وخزّنها على الجهاز */
            const res = await realFetch(url, opts);
            if (res && res.status === 200) {
              netFetches++;
              try { await cache.put(u.href, res.clone()); } catch (e) { /* التخزين مش متاح */ }
            }
            return rewrapWasm(res, path);
          } catch (e) { /* مفيش Cache API — عادي، شغّل من النت مباشرة */ }
        }
      }
    }
  } catch (e) { /* URL مش مفهومة — سيبها للـ fetch العادي */ }
  const res = await realFetch(url, opts);
  return rewrapWasm(res, path);
};

let pyodide = null;
let loading = null;

function post(msg) { self.postMessage(msg); }

/* إعداد بايثون: input() غير المتزامنة + محوّل AST + المفاتيح */
const BOOTSTRAP = `
from js import __pyInput

async def __input_async(prompt=""):
    r = await __pyInput(str(prompt))
    return r

def __input_sync(prompt=""):
    raise RuntimeError("INPUT_LIMIT")

def __use_async_input():
    global input
    input = __input_async

def __use_sync_input():
    global input
    input = __input_sync

__use_async_input()

import ast

class _Xform(ast.NodeTransformer):
    def __init__(self):
        self.fnames = set()

    def visit_FunctionDef(self, node):
        self.generic_visit(node)
        self.fnames.add(node.name)
        return ast.AsyncFunctionDef(
            name=node.name, args=node.args, body=node.body,
            decorators=node.decorator_list, returns=node.returns,
            type_comment=node.type_comment,
            lineno=node.lineno, col_offset=node.col_offset,
            end_lineno=node.end_lineno, end_col_offset=node.end_col_offset)

    def visit_Call(self, node):
        self.generic_visit(node)
        if isinstance(node.func, ast.Name):
            if node.func.id == "input":
                return ast.Await(value=node)
            if node.func.id in self.fnames:
                return ast.Await(value=node)
        return node

def __transform(code):
    tree = ast.parse(code)
    tree = _Xform().visit(tree)
    ast.fix_missing_locations(tree)
    return ast.unparse(tree)
`;

async function ensurePy() {
  if (pyodide) return pyodide;
  if (loading) return loading;
  post({ type: "loading" });
  const mod = await import("../pyodide/pyodide.mjs");
  pyodide = await mod.loadPyodide({
    indexURL: new URL("../pyodide/", import.meta.url).href,
  });
  pyodide.setStdout({ batched: (s) => post({ type: "stdout", text: s }) });
  pyodide.setStderr({ batched: (s) => post({ type: "stderr", text: s }) });
  await pyodide.runPythonAsync(BOOTSTRAP);
  post({ type: "ready", cached: netFetches === 0 }); // صفر شبكة = اتحمّلت كلها من الجهاز
  return pyodide;
}

self.__pyInput = function (prompt) {
  return new Promise((resolve) => {
    const id = "in" + Math.random().toString(36).slice(2);
    self.__pendingInput = { id, resolve };
    post({ type: "input", id, prompt });
  });
};

self.onmessage = async function (e) {
  const data = e.data || {};
  if (data.type === "run") {
    post({ type: "busy" });
    let py;
    try {
      py = await ensurePy();
    } catch (err) {
      post({ type: "done", error: { raw: String((err && err.message) || err), kind: "LOAD" } });
      return;
    }
    const code = data.code;
    let source = code;
    let transformed = false;
    try {
      source = await py.runPythonAsync("__transform(" + JSON.stringify(code) + ")");
      transformed = true;
    } catch (e) {
      transformed = false;
    }
    try {
      py.runPython(transformed ? "__use_async_input()" : "__use_sync_input()");
    } catch (e) { /* ignore */ }
    try {
      await py.runPythonAsync(source);
      post({ type: "done" });
    } catch (err) {
      post({ type: "done", error: { raw: String((err && err.message) || err) } });
    }
  } else if (data.type === "input") {
    const p = self.__pendingInput;
    if (p && p.id === data.id) {
      self.__pendingInput = null;
      p.resolve(data.value + "\n");
    }
  }
};
