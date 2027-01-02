/* トップページの背景と節の組み立て（ほかのページでは何もしない）
   1. 背景の数式：サイトに載っている式を何段かに分けて並べ，ごく暗くして画面に止めて置く。
      段は CSS のアニメーションでゆっくり横に流れる。スクロールや操作には反応しない。
   2. 節の組み立て：見出しとその中身を1つの節にまとめる。見出しは中身の上に置き，節は真ん中の1列に並べる。
   帯の上にはヒーロー（サイト名と一行の説明）を置き，「分野から選ぶ」「院試に挑戦」も帯の上に続ける。
   その下の「何のサイト？」から運営者情報までも，同じ暗い面に続けて載せる（2026-12-25 に無地の面から変更）。 */
(function () {
  var ringEl = document.querySelector("[data-home-ring]");
  if (!ringEl) return;
  var body = document.body;

  body.classList.add("home-motion");

  /* ---------- 帯の上の部分と，無地の面に分ける ---------- */
  var hero = document.querySelector(".home-hero");
  if (hero) hero.setAttribute("data-md-color-scheme", "slate");
  var inner = document.querySelector(".md-content__inner");
  /* 「分野から選ぶ」から下は，ヒーローの背景をそのまま続けた暗い面（.home-fieldsdark）に載せる。
     この面は，ライトモードでもダークモードの部品で組む（data-md-color-scheme="slate" と，内側の .md-typeset）。
     darks・fields はそれぞれのまとまりの一覧（fields は内側の .md-typeset を入れる）。sheets は今は使わない */
  var darks = [], fields = [], sheets = [];
  if (inner) {
    var kids = Array.prototype.slice.call(inner.children), zone = "dark", box = null, kind = "";
    kids.forEach(function (el) {
      if (el.matches("h1")) return;
      if (el.matches("h2#fields")) zone = "fields";
      var k = zone;
      if (!box || k !== kind) {
        kind = k;
        var outer = document.createElement("div");
        inner.insertBefore(outer, el);
        if (k === "fields") {
          outer.className = "home-fieldsdark"; outer.setAttribute("data-md-color-scheme", "slate");
          box = document.createElement("div"); box.className = "md-typeset"; outer.appendChild(box);
          fields.push(box);
        } else {
          box = outer; box.className = k === "sheet" ? "home-sheet" : "home-dark";
          (k === "sheet" ? sheets : darks).push(box);
        }
      }
      box.appendChild(el);
    });
    if (sheets.length) sheets[sheets.length - 1].classList.add("home-sheet--last");
    var lastBox = fields[fields.length - 1];

    /* 節の組み立て：見出しと，次の見出しまでの中身を section.home-sec にまとめる（共有と運営者情報は入れない） */
    darks.concat(fields, sheets).forEach(function (box) {
      Array.prototype.forEach.call(box.querySelectorAll(":scope > h2.home-head"), function (h) {
        var sec = document.createElement("section"), main = document.createElement("div");
        sec.className = "home-sec"; main.className = "home-sec__body";
        box.insertBefore(sec, h);
        for (var n = h.nextElementSibling; n && !n.matches("h2, .page-share, .owner"); ) { var nx = n.nextElementSibling; main.appendChild(n); n = nx; }
        sec.appendChild(h); sec.appendChild(main);
      });
    });

    /* 更新履歴と運営者情報は，PC では横に並べる（.home-pair。並べ方は extra.css） */
    var newsSec = document.getElementById("news"), ownerEl = lastBox && lastBox.querySelector(":scope > .owner");
    if (newsSec && ownerEl) {
      newsSec = newsSec.closest(".home-sec");
      var pair = document.createElement("div"); pair.className = "home-pair";
      newsSec.parentNode.insertBefore(pair, newsSec); pair.appendChild(newsSec); pair.appendChild(ownerEl);
    }
  }

  /* ---------- 背景の数式 ---------- */
  /* 式の画像（assets/images/eq/）と下の一覧は tools/home_equations/ で作る */
  var base = ringEl.getAttribute("data-ring-base");
  var EQ = [[24.32,2.75],[20.38,5.66],[17.51,8.4],[29,2.37],[23.83,1.2],[23.98,1.86],[24.86,2.88],[14.38,2.95],[36.32,4.86],[22.55,2.35],[15.07,7.21],[25.93,2.68],[16.57,5.71],[21.52,2.44],[14.06,6.74],[31.49,5.65],[20.8,2.62],[21.65,2.52],[25.73,3.9],[21.34,6.73],[16.22,7.17],[12.85,5.4],[16.79,7.54],[20.5,2.69],[24.73,3.14],[15.52,6.68],[17.39,4.87],[19.59,4.04],[13.89,4.76],[25.23,4.96],[27.73,8.04],[16.02,2.51],[14.45,7.42],[13.09,6.75],[23.14,3.05],[15.34,2.81],[21.01,4.8],[15.7,2.5],[13.95,7.21],[20.31,7.74],[18.23,5.24],[23.09,2.81],[18.28,5.1],[25.04,5.14]];  /* 式の幅と高さ（文字の大きさを1とする） */
  function src(n) { return base + (n < 10 ? "0" : "") + n + ".svg"; }

  var stage = document.createElement("div");
  stage.className = "home-ring__stage";
  ringEl.appendChild(stage);

  /* 開くたびに並びが変わらないよう，種を決めた乱数を使う */
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  /* 段の中を縦の列に区切り，列ごとに，高さが余っている間は式を上から積む。文字の大きさは式ごとに変える。
     1段は同じ並びを2回続けたもので，CSS で並び1回分だけ左へ動かしてから最初に戻す（継ぎ目が見えない）。
     スマホのアドレスバーの出し入れで高さが変わっても組み直さないよう，横幅が変わったときだけ組み直す */
  var builtWidth = 0, used = {};
  function build() {
    var vw = innerWidth;
    if (vw === builtWidth) return;
    builtWidth = vw;
    stage.innerHTML = ""; used = {};
    var sp = vw < 600, H = Math.max(innerHeight, screen.height || 0), r = rng(29), left = [];
    var min = sp ? 9 : 11, max = sp ? 23 : 34, lane = sp ? 150 : 215, gap = sp ? 14 : 22;
    function take() {  /* 式を1つ取り出す。使い切ったら並べ直す */
      if (!left.length) {
        left = EQ.map(function (e, i) { return i; });
        for (var i = left.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = left[i]; left[i] = left[j]; left[j] = t; }
      }
      return left.pop();
    }
    for (var top = sp ? 92 : 98, j = 0; top < H; top += lane + gap, j++) {
      var items = [], x = 0, cols = 0;
      while (x < vw * 1.1 || cols < 3) {
        var col = [], y = 0, w = 0;
        while (y < lane * 0.72) {
          var n = take(), u = r(), fs = Math.min(min + (max - min) * u * u, (lane - y) / EQ[n][1]);  /* 小さい式を多めに */
          if (fs < min) { left.unshift(n); break; }
          var it = { n: n, w: EQ[n][0] * fs, h: EQ[n][1] * fs, y: y };
          col.push(it); y += it.h + gap; w = Math.max(w, it.w);
        }
        var rest = (lane - y + gap) / col.length;  /* 余った高さは式の間に散らす */
        col.forEach(function (it, i) { it.x = x + (w - it.w) * r(); it.y += rest * (i + r()); items.push(it); });
        x += w + gap * (1.6 + 2 * r()); cols++;
      }
      var row = document.createElement("div"), sec = x / ([9, 14, 7, 11, 8][j % 5] * (sp ? 0.8 : 1));  /* 流れる速さは段ごとに変える */
      row.className = "home-ring__row";
      row.style.cssText = "top:" + top + "px;width:" + 2 * x + "px;height:" + lane + "px;animation-duration:" + sec + "s;animation-delay:-" + (r() * sec) + "s";
      row.style.setProperty("--hr-shift", -x + "px");
      items.forEach(function (it) {
        used[it.n] = true;
        for (var rep = 0; rep < 2; rep++) {
          var im = document.createElement("img"); im.className = "home-ring__eq"; im.alt = ""; im.decoding = "async"; im.src = src(it.n);
          im.style.cssText = "left:" + (it.x + rep * x) + "px;top:" + it.y + "px;width:" + it.w + "px;height:" + it.h + "px";
          row.appendChild(im);
        }
      });
      stage.appendChild(row);
    }
  }
  addEventListener("resize", build);
  build();

  /* 使う画像を読み終えてから出す（遅い回線で1枚ずつ出てくるのを避ける。最大2.5秒待つ） */
  var ready = false;
  function onReady() { if (ready) return; ready = true; ringEl.classList.add("is-ready"); }
  (function preload() {
    var list = Object.keys(used), left = list.length;
    function one() { if (--left === 0) onReady(); }
    list.forEach(function (n) { var im = new Image(); im.onload = im.onerror = one; im.src = src(+n); });
    setTimeout(onReady, 2500);
  })();
})();
