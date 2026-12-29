// 問題の印刷ページ：URL の設定に従って問題ページから問題と解答を取り出し，試験問題のような体裁でページに割り付ける。
// 例：?p=01mechanics/03/03_050,pastexam/todai-ributsu/R7_1&title=物理学 期末試験&num=mon&paper=A4&break=0&book=0&notes=open,time&time=90&memo=…&memo=…
// 院試過去問を含むときは，題名の下に出典の注を入れる（東大理物の二次利用の条件：出典，引用元，改変したこと，解答が大学の公表したものでないこと）。
// 設定は問題を印刷するページ（docs/exam.md と docs/javascripts/exam.js）が作る。
(() => {
  const SITE = "https://practice-physics.com/";
  const MAX = 8;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // 用紙の大きさと余白（上下，左右，ページ番号の下端からの位置）。B5 は日本の B5（JIS）。
  // 余白は LaTeX（jsarticle）の A4 の標準に合わせ，B5 は用紙の大きさに比例させる
  // B4 は B5 で組んだページを 2 ページずつ B4 の横向き（364 × 257 mm）に並べる
  const PAPER = { A4: [210, 297, 35, 25, 20], B5: [182, 257, 30, 22, 17] };
  const q = new URLSearchParams(location.search);
  const ids = (q.get("p") || "").split(",").filter((id) => /^[0-9a-z_-]+\/[0-9a-z_-]+\/[0-9A-Za-z_]+$/.test(id)).slice(0, MAX);
  const opt = {
    title: (q.get("title") || "物理学 問題").replace(/[<>&"]/g, ""),
    num: ["box", "dai", "mon"].includes(q.get("num")) ? q.get("num") : "mon",
    paper: ["B5", "B4"].includes(q.get("paper")) ? q.get("paper") : "A4",
    breakEach: q.get("break") === "1",
    book: q.get("book") === "1",
    notes: (q.get("notes") || "").split(","),
    time: String(Math.min(600, Number(q.get("time")) || 0) || ""),
    memos: q.getAll("memo").map((m) => m.slice(0, 60)).filter(Boolean).slice(0, 3),
  };
  const isExam = (id) => id.startsWith("pastexam/");
  // 注意書きの定型文。pages の数は組み終えてから入れる
  const noteLines = () => {
    const text = {
      open: opt.book ? "試験開始の合図があるまで，この問題冊子を開いてはいけません。" : "試験開始の合図があるまで，問題を見てはいけません。",
      time: opt.time ? `解答時間は ${opt.time} 分です。` : "",
      pages: opt.book ? "この問題冊子は，表紙を除いて <span data-page-count></span> ページあります。" : "問題は <span data-page-count></span> ページあります。",
      sheet: "解答は，別紙の解答用紙に書きなさい。",
    };
    const lines = ["open", "time", "pages", "sheet"].filter((k) => opt.notes.includes(k) && text[k]).map((k) => text[k]);
    opt.memos.forEach((m) => lines.push(esc(m)));
    return lines;
  };
  const plain = (i) => opt.num === "box" ? `<span class="cite-box">${i}</span>` : opt.num === "dai" ? `第 ${i} 問` : `問題 ${i}`;
  const label = (i) => opt.num === "box" ? `<span class="q-head__box">${i}</span>` : opt.num === "dai" ? `<span>第<span class="q-head__num">${i}</span>問</span>` : `<span>問題<span class="q-head__num">${i}</span></span>`;

  // 答えは黄色の下地ではなく枠で囲む。数式の中の日本語は本文と同じフォントにする
  window.MathJax = {
    tex: { inlineMath: [["\\(", "\\)"]], displayMath: [["\\[", "\\]"]], macros: { finalanswer: ["\\boxed{#1}", 1] } },
    svg: { fontCache: "global", matchFontHeight: false, mtextInheritFont: true }, // 数式は本文と同じ 10pt（和文の x の高さに合わせて拡大しない）
    startup: { typeset: false },
    // 読み上げ用の情報は印刷には要らない。作ると数式を組む時間が大きく延びるので作らない
    options: { enableEnrichment: false, enableSpeech: false, enableBraille: false, enableExplorer: false, menuOptions: { settings: { enrich: false, speech: false, braille: false, assistiveMml: false } } },
    // 数式のフォントは LaTeX の標準に近い Latin Modern（MathJax 4 の既定の New Computer Modern より線が細い）
    loader: { paths: { "mathjax-modern": "https://cdn.jsdelivr.net/npm/@mathjax/mathjax-modern-font@4.0.0" } },
    output: { font: "mathjax-modern" },
  };

  const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return [...t.content.children]; };
  const status = (text) => { document.querySelector("[data-status]").textContent = text; };
  // 組み終えるまでの進み具合：問題の読み込み（0〜40%），数式（40〜70%），ページ割り（70〜100%）
  const progress = (ratio, text) => {
    const bar = document.querySelector("[data-progress]");
    if (bar) { bar.hidden = ratio >= 1; bar.firstElementChild.style.width = `${Math.round(ratio * 100)}%`; }
    if (text) status(text);
  };
  const tick = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));

  // 問題ページの HTML から，問題・考え方・解答を取り出す
  const extract = (doc, url) => {
    doc.querySelectorAll('img[src*="#only-dark"]').forEach((img) => img.remove());
    // 問題ページの図は loading="lazy" なので，画面の外に置いた組版用の領域では読み込まれない。すぐに読み込ませる
    doc.querySelectorAll("img").forEach((img) => { img.removeAttribute("loading"); img.src = new URL(img.getAttribute("src"), url).href; });
    // 数式の前後の半角スペースは消し，間隔は CSS でそろえる。段落の頭と約物の隣には間隔を入れない
    const PUNCT_L = /[\s（「『【〔［｛，、。・：；]$/, PUNCT_R = /^[\s）」』】〕］｝，、。・：；！？]/;
    doc.querySelectorAll("span.arithmatex").forEach((m) => {
      [m.previousSibling, m.nextSibling].forEach((t, k) => {
        if (t && t.nodeType === 3) t.textContent = k ? t.textContent.replace(/^ +/, "") : t.textContent.replace(/ +$/, "");
      });
      const prev = m.previousSibling, next = m.nextSibling;
      const before = prev ? prev.textContent : "", after = next ? next.textContent : "";
      if (!prev || before === "" || PUNCT_L.test(before)) m.classList.add("no-l");
      if (!next || after === "" || PUNCT_R.test(after)) m.classList.add("no-r");
    });
    // 別行の数式に続く段落は，LaTeX と同じく行頭を下げない
    doc.querySelectorAll("div.arithmatex + p").forEach((p) => p.classList.add("cont"));
    // 「$a,\ b,\ c$」のように読点で区切って並べた長い文中の数式は，1つのままだと途中で改行できず，
    // 前の行が両端そろえで字間の大きく空いた行になる。最上位の「,\ 」で別々の数式に分け，間の「\ 」を普通の空白に替えて，そこで改行できるようにする
    doc.querySelectorAll("span.arithmatex").forEach((m) => {
      const tex = m.textContent.match(/^\\\(([\s\S]*)\\\)$/);
      if (!tex) return;
      const pieces = [];
      let depth = 0, start = 0;
      const t = tex[1];
      for (let i = 0; i < t.length; i++) {
        const c = t[i];
        // 波括弧，\\left と \\right，\\begin と \\end の内側では分けない
        if (c === "{" && t[i - 1] !== "\\") depth++;
        else if (c === "}" && t[i - 1] !== "\\") depth--;
        else if (c === "\\" && /^\\(left|begin)(?![A-Za-z])/.test(t.slice(i, i + 8))) depth++;
        else if (c === "\\" && /^\\(right|end)(?![A-Za-z])/.test(t.slice(i, i + 8))) depth--;
        else if (c === "," && depth === 0 && t.startsWith("\\ ", i + 1)) { pieces.push(t.slice(start, i + 1)); start = i + 3; }
      }
      if (!pieces.length) return;
      pieces.push(t.slice(start));
      const nodes = [];
      pieces.forEach((piece, k) => {
        const span = doc.createElement("span");
        span.className = m.className;
        span.textContent = `\\(${piece}\\)`;
        if (k > 0) { span.classList.add("no-l"); nodes.push(doc.createTextNode(" ")); }
        if (k < pieces.length - 1) span.classList.add("no-r");
        else span.classList.toggle("no-r", m.classList.contains("no-r"));
        if (k === 0) span.classList.toggle("no-l", m.classList.contains("no-l"));
        nodes.push(span);
      });
      m.replaceWith(...nodes);
    });
    const parts = [...doc.querySelectorAll("h3.solution-part")].map((h) => {
      let a = h.nextElementSibling;
      while (a && !a.classList.contains("answer")) a = a.nextElementSibling;
      return { head: h.textContent.trim(), body: a ? [...a.querySelector(".answer__inner").children] : [] };
    });
    const notes = [...doc.querySelectorAll(".rigor-note__body")].map((n) => el(`<aside>補足：${n.innerHTML}</aside>`)[0]);
    return {
      title: doc.querySelector("h1.problem-title")?.textContent.trim() || "",
      // 過去問の出典の注記は，題名の下の注にまとめるので問題文からは除く
      problem: [...(doc.querySelector(".problem-box__body")?.children || [])].filter((n) => !n.classList.contains("problem-source")),
      // 過去問の出典（大学，年度，科目，大問，引用元）。ページの出典の注記から読む
      source: (() => {
        const n = doc.querySelector(".problem-source");
        const m = n && n.textContent.match(/出典：(\S+) (\S+?年度)(?:修士課程入学試験)? (.+?) (第\d+問)（引用元：(\S+?)）/);
        return m ? { university: m[1], head: `${m[2]} ${m[3]}`, number: m[4], url: m[5] } : null;
      })(),
      approach: [...(doc.querySelector(".approach")?.children || [])],
      parts,
      notes,
    };
  };

  // 流し込む要素の列。keep は次の要素と同じページに置く，page は新しいページから始める
  const blocks = (items) => {
    const prob = [], ans = [];
    items.forEach((it, i) => {
      // 大問は 1 つのまとまり（group）として扱い，1 ページに収まるなら途中で分けない
      prob.push({ node: el(`<h2 class="q-head">${label(i + 1)}</h2>`)[0], keep: true, page: i > 0 && opt.breakEach, group: i });
      it.problem.forEach((n) => prob.push({ node: n, group: i }));
      ans.push({ node: el(`<h2 class="q-head">${label(i + 1)}<span>${it.title}</span></h2>`)[0], keep: true });
      if (it.approach.length) {
        ans.push({ node: el('<p class="a-label">考え方</p>')[0], keep: true });
        it.approach.forEach((n) => ans.push({ node: n }));
      }
      it.parts.forEach((p) => {
        ans.push({ node: el(`<h3 class="a-part">${p.head}</h3>`)[0], keep: true });
        p.body.forEach((n) => ans.push({ node: n }));
      });
      it.notes.forEach((n) => ans.push({ node: n }));
      ans.push({ node: el(`<p class="a-source">出典：${SITE}${it.id}/</p>`)[0] });
    });
    return { prob, ans };
  };

  const newPage = (site) => {
    const [page] = el(`<section class="page"><div class="page__body"></div><footer class="page__foot"><span class="page__no"></span>${site ? `<span class="page__site">Practice Physics　${SITE}</span>` : ""}</footer></section>`);
    document.getElementById("pages").append(page);
    return page;
  };
  const fits = (body) => body.scrollHeight <= body.clientHeight + 1;

  // 要素を順にページへ入れ，はみ出したら次のページへ送る
  const paginate = (list, site, first) => {
    const pages = [];
    let page = first || newPage(site);
    pages.push(page);
    const body = () => page.querySelector(".page__body");
    const turn = () => { page = newPage(site); pages.push(page); };
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (b.page && body().children.length) turn();
      // 大問のまとまりは，今のページに入らず新しいページなら収まるとき，まとめて次のページへ送る
      if (b.group !== undefined && (i === 0 || list[i - 1].group !== b.group)) {
        let k = i;
        while (k + 1 < list.length && list[k + 1].group === b.group) k++;
        const nodes = list.slice(i, k + 1).map((x) => x.node);
        const hadContent = body().children.length > 0;
        body().append(...nodes);
        if (fits(body())) { i = k; continue; }
        const height = nodes[nodes.length - 1].getBoundingClientRect().bottom - nodes[0].getBoundingClientRect().top;
        if (hadContent && height <= body().clientHeight) { turn(); body().append(...nodes); i = k; continue; }
        // 1 ページに収まらない長い大問でも，残りが 4 分の 1 ページ未満なら次のページから始める
        const rest = body().getBoundingClientRect().bottom - nodes[0].getBoundingClientRect().top;
        nodes.forEach((n) => n.remove());
        if (hadContent && rest < body().clientHeight / 4) turn();
      }
      body().append(b.node);
      if (fits(body()) || body().children.length === 1) continue;
      // 見出しが下端に取り残されないよう，直前の keep の要素も一緒に送る
      const move = [b.node];
      let prev = b.node.previousElementSibling, j = i - 1;
      while (prev && list[j] && list[j].keep && body().children.length > move.length + 1) { move.unshift(prev); prev = prev.previousElementSibling; j--; }
      turn();
      body().append(...move);
    }
    return pages;
  };

  const padTo4 = (pages, site) => { while (pages.length % 4) pages.push(newPage(site)); return pages; };
  // 題名の下に置くもの：注意書き（問題の側だけ）と，院試過去問の出典の注（問題と解答の両方）
  // 出典の注は，問題の側では注意事項の最後の番号として入れる。解答・解説の側では「注」の段落にする
  let cites = [];
  const notesHtml = (answer) => {
    if (answer) return cites.map((c) => `<p class="exam-cite">注　${c}</p>`).join("");
    const lines = [...noteLines(), ...cites];
    return lines.length ? `<div class="exam-notes"><p class="exam-notes__head">【注意事項】</p><ol class="exam-notes__list">${lines.map((l) => `<li>${l}</li>`).join("")}</ol></div>` : "";
  };
  // 冊子の表紙：題名を大きく字間を空けて上のほうに置き，その下に注意事項を並べる（試験の問題冊子の表紙の配置）
  const cover = (answer) => {
    const page = newPage(false);
    const extra = notesHtml(answer);
    page.querySelector(".page__body").append(...el(`<div class="cover"><div class="cover__head"><h1 class="cover__title">${opt.title}</h1>${answer ? '<p class="cover__sub">解答・解説</p>' : ""}</div>${extra ? `<div class="cover__notes">${extra}</div>` : ""}</div>`));
    return page;
  };
  const number = (pages) => pages.forEach((p, i) => { p.querySelector(".page__no").textContent = i + 1; });

  // 画面での表示の倍率。印刷には影響しない。初めは用紙1枚（B4 の2面なら見開き）が画面に収まる大きさにする。
  // スマホのように縦長の画面では高さに合わせると小さすぎるので，幅だけに合わせる。
  // 用紙は操作欄の下の枠（.viewport）の中でスクロールするので，拡大しても操作欄は動かない
  let zoom = null; // null は「全体」，数は倍率
  const viewport = () => document.querySelector(".viewport");
  const fitScale = () => {
    const page = document.querySelector("#pages .sheet") || document.querySelector("#pages .page");
    const v = viewport();
    if (!page) return 1;
    const w = (v.clientWidth - 32) / page.offsetWidth;
    if (v.clientWidth < 700) return Math.min(1, w);
    const h = (v.clientHeight - 48) / page.offsetHeight;
    return Math.min(w, h);
  };
  const applyZoom = (scale) => {
    document.getElementById("pages").style.zoom = scale;
    const label = document.querySelector("[data-zoom-label]");
    if (label) label.textContent = `${Math.round(scale * 100)}%`;
    const fit = document.querySelector("[data-zoom-fit]");
    if (fit) fit.setAttribute("aria-pressed", zoom === null ? "true" : "false");
  };
  const fitScreen = () => { document.getElementById("pages").style.zoom = ""; applyZoom(zoom ?? fitScale()); };
  // (x, y) は枠の中の位置。その位置にある紙の上の点が，拡大・縮小のあとも同じ場所に来るようにする。
  // 用紙は画面より狭いと中央に寄るので，倍率から計算せず，最初の用紙の位置を測ってそろえる
  const zoomAt = (next, x, y) => {
    const v = viewport();
    const pages = document.getElementById("pages");
    const ref = pages.querySelector(".sheet, .page") || pages;
    const vr = v.getBoundingClientRect();
    const now = Number(pages.style.zoom) || 1;
    next = Math.max(0.25, Math.min(3, next));
    const r0 = ref.getBoundingClientRect();
    const u = (vr.left + x - r0.left) / now, w = (vr.top + y - r0.top) / now;
    zoom = next;
    applyZoom(next);
    const r1 = ref.getBoundingClientRect();
    v.scrollLeft += r1.left + u * next - (vr.left + x);
    v.scrollTop += r1.top + w * next - (vr.top + y);
  };
  // つまんで拡大・縮小する。PC はトラックパッドのピンチと Ctrl＋ホイール（Chrome・Edge・Firefox は Ctrl つきのホイール，
  // Safari は gesture のイベント），スマホ・タブレットは2本指のピンチ。
  // 倍率（zoom）を変えると用紙の中身を全部組み直して重いので，つまんでいるあいだは transform で絵だけを拡大・縮小し，
  // 指を離したとき（PC は手を止めたとき）に倍率を確定する
  const setupPinch = () => {
    const v = viewport();
    const pages = document.getElementById("pages");
    const rel = (cx, cy) => { const r = v.getBoundingClientRect(); return [cx - r.left, cy - r.top]; };
    const cur = () => Number(pages.style.zoom) || 1;
    let base = null, anchor = null, scale = 1, timer = 0;
    const commit = () => {
      clearTimeout(timer);
      if (base === null) return;
      pages.style.transform = "";
      pages.style.transformOrigin = "";
      const next = base * scale;
      const [x, y] = anchor;
      base = null;
      zoomAt(next, x, y);
    };
    const preview = (next, x, y, auto) => {
      if (base === null) {
        base = cur();
        anchor = [x, y];
        pages.style.transformOrigin = `${(v.scrollLeft + x) / base}px ${(v.scrollTop + y) / base}px`;
      }
      scale = Math.max(0.25, Math.min(3, next)) / base;
      pages.style.transform = `scale(${scale})`;
      const label = document.querySelector("[data-zoom-label]");
      if (label) label.textContent = `${Math.round(base * scale * 100)}%`;
      clearTimeout(timer);
      if (auto) timer = setTimeout(commit, 180);
    };
    const now = () => (base === null ? cur() : base * scale);
    v.addEventListener("wheel", (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      preview(now() * Math.exp(-Math.max(-50, Math.min(50, e.deltaY)) * 0.005), ...rel(e.clientX, e.clientY), true);
    }, { passive: false });
    // iPhone・iPad の Safari は指のピンチでも gesture のイベントを出すので，タッチの画面では使わない
    const touch = matchMedia("(pointer: coarse)").matches;
    let g0 = 1;
    v.addEventListener("gesturestart", (e) => { e.preventDefault(); if (!touch) g0 = now(); });
    v.addEventListener("gesturechange", (e) => { e.preventDefault(); if (!touch) preview(g0 * e.scale, ...rel(e.clientX, e.clientY), true); });
    v.addEventListener("gestureend", (e) => e.preventDefault());
    let t0 = null;
    const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const mid = (t) => rel((t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2);
    v.addEventListener("touchstart", (e) => { if (e.touches.length === 2) t0 = { d: dist(e.touches), z: now(), m: mid(e.touches) }; }, { passive: true });
    v.addEventListener("touchmove", (e) => {
      if (!t0 || e.touches.length !== 2) return;
      e.preventDefault();
      preview(t0.z * dist(e.touches) / t0.d, ...t0.m, false);
    }, { passive: false });
    const end = (e) => { if (t0 && e.touches.length < 2) { t0 = null; commit(); } };
    v.addEventListener("touchend", end);
    v.addEventListener("touchcancel", end);
  };

  // 数式の大きさを px に固定する。MathJax は数式の幅と高さを ex で書くので，そのままでは周りのフォントの
  // x の高さや，画面に合わせて縮めたときのブラウザの扱いで数式の大きさが変わり，行からはみ出すことがある。
  // ここでは 1ex = 0.514em（体裁を決めたときの原ノ味明朝での値）で px に直し，どの環境でも本文に対して同じ大きさにする。
  // あわせて，本文の幅より広い別行の式は，幅に収まるよう縮める
  const EX = 0.514;
  const fixMath = (flow) => {
    const width = flow.clientWidth;
    flow.querySelectorAll("mjx-container > svg").forEach((svg) => {
      const w = parseFloat(svg.getAttribute("width")), h = parseFloat(svg.getAttribute("height"));
      if (!w || !/ex$/.test(svg.getAttribute("width") || "")) return;
      const ex = EX * parseFloat(getComputedStyle(svg.parentNode).fontSize);
      const display = svg.parentNode.getAttribute("display") === "true";
      const scale = display && w * ex > width ? width / (w * ex) : 1;
      const va = parseFloat(svg.style.verticalAlign) || 0;
      svg.style.width = `${(w * ex * scale).toFixed(2)}px`;
      svg.style.height = `${(h * ex * scale).toFixed(2)}px`;
      if (va) svg.style.verticalAlign = `${(va * ex * scale).toFixed(2)}px`;
    });
  };

  const build = async () => {
    document.querySelector("[data-back]").href = `../${location.search}`;
    if (!ids.length) { status(""); document.getElementById("pages").innerHTML = '<p class="message">問題が選ばれていません。問題を印刷するページで問題を選んでください。</p>'; return; }
    const twoUp = opt.paper === "B4";
    const [w, h, my, mx, foot] = PAPER[twoUp ? "B5" : opt.paper];
    const css = { "--paper-w": w, "--paper-h": h, "--margin-y": my, "--margin-x": mx, "--foot": foot };
    Object.entries(css).forEach(([k, v]) => document.documentElement.style.setProperty(k, `${v}mm`));
    document.getElementById("paper").textContent = `@page { size: ${twoUp ? 2 * w : w}mm ${h}mm; margin: 0; }`;
    document.title = opt.title;

    const base = new URL("../../", location.href);
    let loaded = 0;
    progress(0, `問題を読み込んでいます（0 / ${ids.length}）`);
    const items = await Promise.all(ids.map(async (id) => {
      const url = new URL(`${id}/`, base);
      const res = await fetch(url);
      if (!res.ok) throw new Error(id);
      const item = { id, ...extract(new DOMParser().parseFromString(await res.text(), "text/html"), url) };
      loaded++;
      progress(0.4 * loaded / ids.length, `問題を読み込んでいます（${loaded} / ${ids.length}）`);
      return item;
    }));
    // 院試過去問の出典の注。大学ごとに，どの問題がどの年度の何問かを並べる
    // 同じ年度と科目の大問は「令和7年度 専門科目 第1問，第2問」のようにまとめる
    const merge = (rows) => rows.map(([, head, no], k) => esc(k && rows[k - 1][1] === head ? no : `${head} ${no}`)).join("，");
    const examIdx = items.map((it, i) => [it, i]).filter(([it]) => isExam(it.id));
    if (examIdx.length) {
      const byUniv = new Map();
      examIdx.forEach(([it, i]) => {
        const e = it.source;
        if (!e) return;
        if (!byUniv.has(e.university)) byUniv.set(e.university, { url: e.url, rows: [] });
        byUniv.get(e.university).rows.push([i + 1, e.head, e.number]);
      });
      cites = [...byUniv.entries()].map(([univ, { url, rows }]) =>
        `${rows.map(([n]) => plain(n)).join("，")} は，${esc(univ)}の入学試験問題（${merge(rows)}）からの引用です。引用元は <span class="nowrap">${esc(url)}</span> です。Web 掲載にあたり，数式のテキスト化などの改変をしています。解答・解説は当サイトが独自に作成したもので，大学が公表したものではありません。`);
    }
    const { prob, ans } = blocks(items);

    // 数式を組み，フォントと図を読み込んでから大きさを測る
    const flow = document.getElementById("flow");
    flow.append(...prob.map((b) => b.node), ...ans.map((b) => b.node));
    while (!(window.MathJax && MathJax.typesetPromise)) await new Promise((r) => setTimeout(r, 50));
    await MathJax.startup.promise;
    // 数式は要素を少しずつ組み，そのたびに進み具合を進める（一度に組むと，終わるまで画面が止まって見える）
    const nodes = [...flow.children];
    const STEP = 12;
    for (let k = 0; k < nodes.length; k += STEP) {
      progress(0.4 + 0.3 * k / nodes.length, "数式を組んでいます");
      await MathJax.typesetPromise(nodes.slice(k, k + STEP));
    }
    await document.fonts.ready;
    // 図が読み込めないときも止まらないよう，1 枚あたり 10 秒で待つのをやめる
    await Promise.all([...flow.querySelectorAll("img")].map((img) => img.complete ? 0 : new Promise((r) => { img.onload = img.onerror = r; setTimeout(r, 10000); })));
    fixMath(flow);
    progress(0.7, "ページに割り付けています");
    await tick();
    // 図はサイトでは 1.4 倍に拡大して表示している。印刷では TikZ で描いたときの大きさに戻す
    flow.querySelectorAll("img").forEach((img) => { if (img.naturalWidth) img.style.width = `${(img.naturalWidth * 0.75 / 1.4).toFixed(1)}pt`; });

    const books = [];
    if (opt.book) {
      // 冊子：問題と解答・解説に表紙をつけ，それぞれ 4 の倍数のページにそろえる
      const c1 = cover(false);
      const p1 = paginate(prob, false);
      number(p1);
      document.querySelectorAll("[data-page-count]").forEach((n) => { n.textContent = p1.length; });
      books.push(padTo4([c1, ...p1], false));
      const c2 = cover(true);
      const p2 = paginate(ans, true);
      number(p2);
      books.push(padTo4([c2, ...p2], true));
    } else {
      const first = newPage(false);
      first.querySelector(".page__body").append(...el(`<h1 class="exam-title">${opt.title}</h1>${notesHtml(false)}`));
      const p1 = paginate(prob, false, first);
      document.querySelectorAll("[data-page-count]").forEach((n) => { n.textContent = p1.length; });
      // B4 に 2 ページずつ並べるときは，解答・解説が新しい用紙から始まるよう，問題のページを偶数にそろえる
      if (twoUp && p1.length % 2) newPage(false);
      const head = [{ node: el('<h1 class="exam-title">解答・解説</h1>')[0], keep: true }, ...el(notesHtml(true) || "<i></i>").filter((n) => n.tagName === "P").map((node) => ({ node, keep: true }))];
      const p2 = paginate([...head, ...ans], true);
      number([...p1, ...p2]);
    }
    flow.remove();
    const total = document.querySelectorAll(".page").length;
    if (twoUp) {
      // B5 のページを 2 ページずつ 1 枚の用紙（.sheet）にまとめる
      const sheet = (pair) => { const [s] = el('<div class="sheet"></div>'); s.append(...pair); document.getElementById("pages").append(s); };
      if (opt.book) {
        // 冊子は中とじの順に並べる。両面（短辺とじ）で印刷して重ね，真ん中で折ると B5 の冊子になる。
        // n ページの冊子の k 枚目は，表が [n - 2k, 2k + 1]，裏が [2k + 2, n - 2k - 1] ページ（1 から数える）
        books.forEach((b) => {
          const n = b.length;
          for (let k = 0; k < n / 4; k++) {
            sheet([b[n - 1 - 2 * k], b[2 * k]]);
            sheet([b[2 * k + 1], b[n - 2 - 2 * k]]);
          }
        });
      } else {
        const all = [...document.querySelectorAll(".page")];
        for (let k = 0; k < all.length; k += 2) sheet(all.slice(k, k + 2));
      }
    }
    progress(1, twoUp ? `B4（B5 を2面）・${total} ページ・用紙 ${Math.ceil(total / 2)} 枚` : `${opt.paper}・${total} ページ`);
    const button = document.querySelector("[data-print]");
    button.disabled = false;
    button.addEventListener("click", () => window.print());
    fitScreen();
    window.addEventListener("resize", fitScreen);
    setupPinch();
    document.querySelector("[data-zoom-fit]").addEventListener("click", () => { zoom = null; fitScreen(); viewport().scrollTo(0, 0); });
    document.querySelector("[data-zoom]").hidden = false;
    document.body.dataset.ready = "1";
  };
  build().catch(() => status("問題を読み込めませんでした。時間をおいて開き直してください。"));
})();
