/* 分野の一覧などの見出しの帯（.page-hero）に，トップと同じく数式をごく暗くして横に流す。
   分野の一覧ではその分野のページに載っている式，ほかのページ（印刷，問題を探すなど）はトップと同じ式を使う。
   式の画像と大きさの一覧（sizes.json）は tools/home_equations/ で作り，hooks/page_loading.py が帯に書き込む。
   並べ方はトップ（home-motion.js）と同じで，段の高さだけ帯に合わせて低くしている */
(function () {
  var hero = document.querySelector("[data-hero-eq]");
  if (!hero) return;
  var base = hero.getAttribute("data-hero-eq"), EQ;
  try { EQ = JSON.parse(hero.getAttribute("data-eq-sizes")); } catch (e) { return; }
  if (!EQ || !EQ.length) return;
  function src(n) { return base + (n < 10 ? "0" : "") + n + ".svg"; }
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  var ring = document.createElement("div");
  ring.className = "page-hero__ring";
  ring.setAttribute("aria-hidden", "true");
  hero.insertBefore(ring, hero.firstChild);

  var builtWidth = 0, used = {};
  function build() {
    var vw = innerWidth;
    if (vw === builtWidth) return;
    builtWidth = vw;
    ring.innerHTML = ""; used = {};
    var sp = vw < 600, H = hero.offsetHeight, r = rng(29), left = [];
    var min = sp ? 9 : 11, max = sp ? 23 : 34, lane = sp ? 120 : 150, gap = sp ? 12 : 18;
    function take() {
      if (!left.length) {
        left = EQ.map(function (e, i) { return i; });
        for (var i = left.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = left[i]; left[i] = left[j]; left[j] = t; }
      }
      return left.pop();
    }
    for (var top = 8, j = 0; top < H; top += lane + gap, j++) {
      var items = [], x = 0, cols = 0;
      while (x < vw * 1.1 || cols < 3) {
        var col = [], y = 0, w = 0;
        while (y < lane * 0.72) {
          var n = take(), u = r(), fs = Math.min(min + (max - min) * u * u, (lane - y) / EQ[n][1]);
          if (fs < min) { left.unshift(n); break; }
          var it = { n: n, w: EQ[n][0] * fs, h: EQ[n][1] * fs, y: y };
          col.push(it); y += it.h + gap; w = Math.max(w, it.w);
        }
        if (!col.length) break;
        var rest = (lane - y + gap) / col.length;
        col.forEach(function (it, i) { it.x = x + (w - it.w) * r(); it.y += rest * (i + r()); items.push(it); });
        x += w + gap * (1.6 + 2 * r()); cols++;
      }
      var row = document.createElement("div"), sec = x / ([9, 14, 7, 11, 8][j % 5] * (sp ? 0.8 : 1));
      row.className = "page-hero__row";
      row.style.cssText = "top:" + top + "px;width:" + 2 * x + "px;height:" + lane + "px;animation-duration:" + sec + "s;animation-delay:-" + (r() * sec) + "s";
      row.style.setProperty("--hr-shift", -x + "px");
      items.forEach(function (it) {
        used[it.n] = true;
        for (var rep = 0; rep < 2; rep++) {
          var im = document.createElement("img"); im.className = "page-hero__eq"; im.alt = ""; im.decoding = "async"; im.src = src(it.n);
          im.style.cssText = "left:" + (it.x + rep * x) + "px;top:" + it.y + "px;width:" + it.w + "px;height:" + it.h + "px";
          row.appendChild(im);
        }
      });
      ring.appendChild(row);
    }
  }
  addEventListener("resize", build);
  build();

  /* 使う画像を読み終えてから出す（最大2.5秒待つ） */
  var ready = false;
  function onReady() { if (ready) return; ready = true; ring.classList.add("is-ready"); }
  var list = Object.keys(used), rest = list.length;
  list.forEach(function (n) { var im = new Image(); im.onload = im.onerror = function () { if (--rest === 0) onReady(); }; im.src = src(+n); });
  setTimeout(onReady, 2500);
})();
