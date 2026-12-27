/* 押し始めたリンクの先のページを，指やマウスを離す前に読み始める。
   Chrome・Edge は overrides/main.html の speculationrules が受け持つので，ここでは何もしない */
(function () {
  if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules")) return;
  if (navigator.connection && navigator.connection.saveData) return;
  var done = {};
  function warm(e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.origin !== location.origin || a.pathname === location.pathname || done[a.pathname]) return;
    if (!/\/$/.test(a.pathname)) return;
    done[a.pathname] = true;
    fetch(a.pathname, { credentials: "same-origin" }).catch(function () {});
  }
  document.addEventListener("touchstart", warm, { passive: true });
  document.addEventListener("mousedown", warm);
})();
