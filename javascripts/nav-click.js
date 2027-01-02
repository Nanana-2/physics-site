// ページ内の導線リンク（前後・関連・過去問⇄本編・章一覧）のクリックを GA4 の nav_click イベントで計測する
(function () {
  var PASTEXAM = /\/pastexam\//;

  function send(navType, linkPath) {
    if (!Array.isArray(window.dataLayer)) return;
    var gtagFn = typeof window.gtag === "function"
      ? window.gtag
      : function () { window.dataLayer.push(arguments); };
    gtagFn("event", "nav_click", {
      nav_type: navType,
      link_path: linkPath || ""
    });
  }

  document.addEventListener("click", function (e) {
    var target = e.target;
    var a = target && target.closest ? target.closest("a[href]") : null;
    if (!a) return;

    var navType = null;
    if (a.matches("a.page-nav__side")) {
      navType = "prev_next";
    } else if (a.matches("a.chapter-list__link, a.side-chapter__link")) {
      navType = "chapter_list";
    } else if (a.matches("a.related__link")) {
      var fromPast = PASTEXAM.test(location.pathname);
      var toPast = PASTEXAM.test(a.pathname || "");
      if (fromPast && !toPast) navType = "past_to_main";
      else if (!fromPast && toPast) navType = "main_to_past";
      else navType = "related_main";
    }

    if (navType) send(navType, a.pathname);
  }, true);
})();
