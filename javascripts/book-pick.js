// 問題ページの最後の参考書紹介：同じ分野の本のうち1冊をランダムに見せる
(function () {
  function pick() {
    document.querySelectorAll(".book-pick__box").forEach(function (box) {
      var cards = box.querySelectorAll(".book-pick__card");
      if (cards.length < 2) return;
      var n = Math.floor(Math.random() * cards.length);
      cards.forEach(function (c, i) { c.hidden = i !== n; });
    });
  }
  if (window.document$) document$.subscribe(pick); else document.addEventListener("DOMContentLoaded", pick);
})();
