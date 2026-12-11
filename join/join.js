// הצטרפות קלה לספר משפחתי. הקוד בקישור אחרי "#" — לא נשלח לשרת, והדף לא פונה לרשת (CSP בלי connect-src).
// קלט זר: רק התבנית המדויקת של קוד BiteBase. שם הספר / המנהל (אם הדפדפן יודע לפרוס) — רק textContent, "לפי ההזמנה".
(function () {
  "use strict";
  var CODE = /^BB1-[A-Za-z0-9_-]{16,8188}$/;
  var raw = "";
  try { raw = decodeURIComponent((location.hash || "").slice(1)).replace(/\s+/g, ""); } catch (e) { raw = ""; }
  var code = CODE.test(raw) ? "BB1-" + raw.slice(4) : "";
  var $ = function (id) { return document.getElementById(id); };
  if (!code) { $("bad").hidden = false; return; }
  $("ok").hidden = false;
  $("open").href = "bitebase://join#" + code;
  $("code").value = code;

  $("copy").addEventListener("click", function () {
    var done = function () { $("copied").textContent = "הקוד הועתק."; };
    var manual = function () {
      $("code").focus(); $("code").select();
      try { if (document.execCommand("copy")) { done(); return; } } catch (e) { /* ממשיכים */ }
      $("copied").textContent = "סמן את הקוד שלמטה והעתק (Ctrl+C).";
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, manual);
    else manual();
  });

  // "הזמנה לספר X מאת Y" — רק אם הדפדפן יודע לפרוס zlib (DecompressionStream). כל כישלון — הנוסח הכללי נשאר.
  if (typeof DecompressionStream !== "function" || typeof TextDecoder !== "function") return;
  try {
    var b64 = code.slice(4).replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    var bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate"));
    new Response(stream).arrayBuffer().then(function (buf) {
      if (buf.byteLength > 16384) return;
      var d = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(buf));
      var clean = function (s, n) {
        return typeof s === "string" ? s.replace(/[\u0000-\u001f\u007f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "").trim().slice(0, n) : "";
      };
      var book = clean(d && d.n, 80), mgr = clean(d && d.m, 60);
      if (!book) return;
      $("who").textContent = (mgr || "בן משפחה") + " הזמין אותך לספר המתכונים \"" + book + "\" ב-BiteBase (לפי ההזמנה).";
    }).catch(function () { /* הנוסח הכללי */ });
  } catch (e) { /* הנוסח הכללי */ }
})();
