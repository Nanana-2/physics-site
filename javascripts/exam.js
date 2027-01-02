// プリントを作る：選んだ問題（8問まで）をブラウザに保存する（登録不要・この端末だけ）。
// プリントを作るページ（exam.md）で，問題の選択と設定を受け持つ。
// ページの並びは「選んだ問題 → 印刷の設定 → 印刷のボタン → 問題を選ぶ（一覧）」。一覧は長いので一番下に置く。
// 印刷用のページ（exam/print/）には，選んだ問題と設定を URL で渡す。
// 院試過去問は problem-index.json の exams にあり，「院試過去問」のタブで年度と分野から選ぶ。
(() => {
  const KEY = "exam-problems";
  const SETTINGS = "exam-settings";
  const MAX = 8;
  const ID = /^[0-9a-z_-]+\/[0-9a-z_-]+\/[0-9A-Za-z_]+$/;
  const EXAM = "pastexam";
  // 注意書き：印を付けた定型文と，自由に書いた行（3行まで）を，題名の下（冊子は表紙）に並べる
  const NOTES = [["open", "合図まで開かない"], ["time", "解答時間"], ["pages", "ページ数"], ["sheet", "解答は別紙に"]];
  const MEMO_MAX = 3;
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (e) { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} };
  const chosen = () => read(KEY, []).filter((id) => ID.test(id)).slice(0, MAX);

  // プリントを作るページ
  const setupBuilder = async () => {
    const root = document.querySelector("[data-exam-builder]");
    if (!root) return;
    const $ = (sel) => root.querySelector(sel);
    const data = await (await fetch(root.dataset.indexUrl)).json();
    // 院試過去問は，分野を「院試過去問」，章を年度とみなして本編と同じ一覧に入れる
    const exams = (data.exams || []).map((e) => ({ ...e, exam: true, subject: "院試過去問", subjectSlug: EXAM, chapter: e.yearName, chapterSlug: e.year }));
    const index = [...data.problems, ...exams];
    const idOf = (p) => p.url.replace(/\/$/, "");
    const byId = new Map(index.map((p) => [idOf(p), p]));
    const base = new URL(".", location.href);
    const site = new URL("../", base);
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    // 問題番号は，サイトの一覧と同じく章の中で何番目かで付ける（ファイル名の番号を10で割ると 17-91 や 1-2.5 になる）
    const ordinal = new Map();
    { const seen = {}; data.problems.forEach((p) => { const k = `${p.subjectSlug}/${p.chapterSlug}`; seen[k] = (seen[k] || 0) + 1; ordinal.set(p.url, seen[k]); }); }
    const label = (p) => `${Number(p.chapterSlug) || p.chapterSlug}-${ordinal.get(p.url)}`;
    const LEVELS = { "基本": 1, "標準": 2, "発展": 3 };
    const stars = (p) => { const n = LEVELS[p.difficulty] || 0; return `<span class="toc-row__stars${p.minor ? " stars--minor" : ""}" aria-label="難易度 ${n}/3"><span class="on">${"★".repeat(n)}</span><span class="off">${"☆".repeat(3 - n)}</span></span>`; };

    // URL に問題や設定があれば，それを読み込む（共有されたリンク）
    const params = new URLSearchParams(location.search);
    const settings = Object.assign({ title: "", num: "mon", paper: "A4", book: "0", break: "0", notes: "", time: "", memos: [] }, read(SETTINGS, {}));
    if (!Array.isArray(settings.memos)) settings.memos = [];
    delete settings.memo;
    delete settings.notesOn;
    if (params.get("p")) write(KEY, params.get("p").split(",").filter((id) => ID.test(id) && byId.has(id)).slice(0, MAX));
    ["title", "num", "paper", "book", "break", "notes", "time"].forEach((k) => { if (params.has(k)) settings[k] = params.get(k); });
    if (params.has("memo")) settings.memos = params.getAll("memo").slice(0, MEMO_MAX);
    write(SETTINGS, settings);

    const query = () => {
      const q = new URLSearchParams({ p: chosen().join(","), title: settings.title || "物理学 問題", num: settings.num, paper: settings.paper, book: settings.book, break: settings.break });
      // 注意書きは，チェックを入れた定型文と，書いた行だけを渡す
      const notes = noteKeys();
      if (notes.length) q.set("notes", notes.join(","));
      if (notes.includes("time")) q.set("time", settings.time);
      settings.memos.filter(Boolean).forEach((m) => q.append("memo", m));
      return `?${q.toString()}`;
    };
    // 操作の結果は文で知らせない（選んだ問題の一覧と数が変わるので見ればわかる）。コピーだけはボタンの文字で知らせる
    const status = () => {};

    // 区分のタブ・分野・章の選択。その範囲の問題を一覧にし，行のチェックボックスで選ぶ
    const subjects = [...new Map(index.map((p) => [p.subjectSlug, p.subject])).entries()];
    // 院試過去問のタブでは，章の行を年度（選択欄），難易度の行を分野（複数選ぶ）に替える
    const FIELD_ORDER = ["力学", "電磁気学", "熱力学", "量子力学", "統計力学", "物性物理学", "微積分", "線形代数", "微分方程式", "ベクトル解析", "積分変換", "複素関数", "特殊関数・変分法", "確率・統計"];
    const examFields = [...new Set(exams.flatMap((e) => e.fields))].sort((a, b) => (FIELD_ORDER.indexOf(a) + 99) % 99 - (FIELD_ORDER.indexOf(b) + 99) % 99);
    let examYear = "";
    let fields = new Set(examFields);
    const dts = root.querySelectorAll(".exam-builder__filters dt:not([data-sub-dt])");
    // 分野は，区分（高校物理・大学物理・物理数学・院試過去問。上のメニューと同じ分け方）のタブと，その区分の分野のボタンの2段にする
    const GROUPS = [["高校物理", (s) => /hs_/.test(s)], ["大学物理", (s) => /^0[1-6]/.test(s)], ["物理数学", (s) => /^(0[7-9]|1[0-4])/.test(s)], ["院試過去問", (s) => s === EXAM]];
    const groupOf = (slug) => GROUPS.findIndex(([, f]) => f(slug));
    const subBox = root.querySelector("[data-exam-subjects2]");
    const subDt = root.querySelector("[data-sub-dt]");
    const lastInGroup = {};
    const renderTabs = () => {
      const g = groupOf(subject);
      lastInGroup[g] = subject;
      tabs.innerHTML = GROUPS.map(([name], i) => `<button type="button" class="finder__subject${i === g ? " is-on" : ""}" data-group="${i}">${name}</button>`).join("");
      const list = subjects.filter(([slug]) => groupOf(slug) === g);
      const one = list.length < 2;
      subBox.hidden = subDt.hidden = one;
      subBox.innerHTML = one ? "" : list.map(([slug, name]) => `<button type="button" data-subject="${slug}" class="${slug === subject ? "is-on" : ""}">${esc(name.replace(/^高校/, ""))}</button>`).join("");
    };
    const isExam = () => subject === EXAM;
    let subject = subjects[0][0];
    // 章と難易度はチェックで複数選ぶ。分野を替えると章はすべて選んだ状態に戻す
    const chapterBox = $("[data-exam-chapters]");
    const levelBox = $("[data-exam-levels]");
    const levelHtml = levelBox.innerHTML;
    const tabs = $("[data-exam-subjects]");
    let chapters = new Set();
    const levels = new Set(Object.keys(LEVELS));
    const markChapters = () => {
      const all = chapterBox.querySelectorAll("[data-chapter]");
      all.forEach((b) => { const on = chapters.has(b.dataset.chapter); b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", String(on)); });
      const every = chapters.size === all.length;
      const allButton = chapterBox.querySelector("[data-chapter-all]");
      allButton.classList.toggle("is-on", every);
      allButton.setAttribute("aria-pressed", String(every));
    };
    const markFields = () => {
      levelBox.querySelectorAll("[data-field]").forEach((b) => { const on = fields.has(b.dataset.field); b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", String(on)); });
      const every = fields.size === examFields.length;
      const allButton = levelBox.querySelector("[data-field-all]");
      allButton.classList.toggle("is-on", every);
      allButton.setAttribute("aria-pressed", String(every));
    };
    const fillExam = () => {
      dts[0].textContent = "年度";
      dts[1].textContent = "分野";
      const years = [...new Map(exams.map((e) => [e.year, `${e.univName} ${e.yearName}`])).entries()];
      chapterBox.innerHTML = `<select data-exam-year aria-label="年度"><option value="">すべての年度</option>${years.map(([y, n]) => `<option value="${y}"${y === examYear ? " selected" : ""}>${esc(n)}</option>`).join("")}</select>`;
      levelBox.innerHTML = '<button type="button" class="exam-builder__chip exam-builder__check" data-field-all>すべて</button>'
        + examFields.map((f) => `<button type="button" class="exam-builder__chip exam-builder__check" data-field="${esc(f)}">${esc(f)}</button>`).join("");
      markFields();
    };
    const fillChapters = () => {
      renderTabs();
      if (isExam()) { fillExam(); return; }
      dts[0].textContent = "章";
      dts[1].textContent = "難易度";
      if (!levelBox.querySelector("[data-level]")) {
        levelBox.innerHTML = levelHtml;
        levelBox.querySelectorAll("[data-level]").forEach((b) => { b.classList.toggle("is-on", levels.has(b.dataset.level)); b.setAttribute("aria-pressed", String(levels.has(b.dataset.level))); });
      }
      const list = [...new Map(index.filter((p) => p.subjectSlug === subject).map((p) => [p.chapterSlug, p.chapter])).entries()];
      chapters = new Set(list.map(([slug]) => slug));
      chapterBox.innerHTML = '<button type="button" class="exam-builder__chip exam-builder__check" data-chapter-all>すべて</button>'
        + list.map(([slug, name]) => `<button type="button" class="exam-builder__chip exam-builder__check" data-chapter="${slug}">${esc(name)}</button>`).join("");
      markChapters();
    };
    const inRange = () => isExam()
      ? exams.filter((e) => (!examYear || e.year === examYear) && e.fields.some((f) => fields.has(f)))
      : index.filter((p) => p.subjectSlug === subject && chapters.has(p.chapterSlug) && levels.has(p.difficulty));
    const groupKey = (e) => `${e.univ}/${e.year}/${e.group}`;
    const row = (p, list, full) => {
      const id = idOf(p);
      const on = list.includes(id);
      // 行の左にチェックボックスを置き，行のどこを押しても入れる・外す（題名だけは問題のページを新しいタブで開く）
      const off = !on && full;
      return `<div class="toc-row exam-builder__row exam-builder__row--check${on ? " is-on" : ""}${off ? " is-full" : ""}" data-toggle="${id}" role="checkbox" aria-checked="${on}" tabindex="0">`
        + `<span class="exam-builder__box2" aria-hidden="true"></span><span class="toc-row__num">${p.exam ? `第${p.number}問` : label(p)}</span>`
        + `<a class="toc-row__title" href="${new URL(p.url, site)}" target="_blank" rel="noopener">${esc(p.title)}</a>${p.exam ? `<span class="exam-builder__fields">${esc(p.fields.join("・"))}</span>` : stars(p)}</div>`;
    };
    const renderList = () => {
      const list = chosen();
      const full = list.length >= MAX;
      const rows = inRange();
      let html = "", last = "";
      let lastCh = "";
      rows.forEach((p) => {
        // 章ごとに灰色の帯の見出しを置く
        if (!p.exam && p.chapterSlug !== lastCh) {
          lastCh = p.chapterSlug;
          html += `<div class="exam-builder__ch-head">${esc(p.chapter)}</div>`;
        }
        // 院試過去問は年度と科目ごとに，章と同じ灰色の帯の見出しを置く
        if (p.exam && groupKey(p) !== last) {
          last = groupKey(p);
          html += `<div class="exam-builder__ch-head">${esc(p.univName)} ${esc(p.yearName)} ${esc(p.groupName)}</div>`;
        }
        html += row(p, list, full);
      });
      $("[data-exam-list]").innerHTML = html || `<p class="exam-builder__empty">${isExam() ? "年度と分野" : "章と難易度"}を選ぶと，ここに問題が並びます。</p>`;
    };
    $("[data-exam-list]").addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const b = e.target.closest("[data-toggle]");
      if (!b || b.classList.contains("is-full")) return;
      const id = b.dataset.toggle;
      const list = chosen();
      write(KEY, list.includes(id) ? list.filter((x) => x !== id) : [...list, id].slice(0, MAX));
      renderChosen();
    });
    const pick = (e) => {
      const grp = e.target.closest("[data-group]");
      if (grp) {
        const g = Number(grp.dataset.group);
        subject = lastInGroup[g] || subjects.find(([slug]) => groupOf(slug) === g)[0];
        fillChapters();
        renderList();
        return;
      }
      const b = e.target.closest("[data-subject]");
      if (!b) return;
      subject = b.dataset.subject;
      fillChapters();
      renderList();
    };
    tabs.addEventListener("click", pick);
    subBox.addEventListener("click", pick);
    chapterBox.addEventListener("change", (e) => {
      if (!e.target.matches("[data-exam-year]")) return;
      examYear = e.target.value;
      renderList();
    });
    chapterBox.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.chapterAll !== undefined) {
        const all = [...chapterBox.querySelectorAll("[data-chapter]")].map((x) => x.dataset.chapter);
        chapters = new Set(chapters.size === all.length ? [] : all);
      } else if (chapters.has(b.dataset.chapter)) chapters.delete(b.dataset.chapter);
      else chapters.add(b.dataset.chapter);
      markChapters();
      renderList();
    });
    levelBox.addEventListener("click", (e) => {
      const f = e.target.closest("[data-field], [data-field-all]");
      if (f) {
        if (f.dataset.fieldAll !== undefined) fields = new Set(fields.size === examFields.length ? [] : examFields);
        else if (fields.has(f.dataset.field)) fields.delete(f.dataset.field);
        else fields.add(f.dataset.field);
        markFields();
        renderList();
        return;
      }
      const b = e.target.closest("[data-level]");
      if (!b) return;
      if (levels.has(b.dataset.level)) levels.delete(b.dataset.level);
      else levels.add(b.dataset.level);
      b.classList.toggle("is-on", levels.has(b.dataset.level));
      b.setAttribute("aria-pressed", String(levels.has(b.dataset.level)));
      renderList();
    });

    // 範囲からランダムに1問選ぶ（すでに選んだ問題は除き，上限を超えない）
    $("[data-exam-random]").addEventListener("click", () => {
      const list = chosen();
      const room = MAX - list.length;
      if (room <= 0) { status(`すでに${MAX}問選んでいます`); return; }
      const pool = inRange().map(idOf).filter((id) => !list.includes(id));
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      const add = pool.slice(0, 1);
      write(KEY, [...list, ...add]);
      renderChosen();
      status(add.length ? `${add.length}問を加えました` : `選んだ${isExam() ? "年度と分野" : "章と難易度"}に加えられる問題がありません`);
    });

    // 問題の一覧を見ていて選んだ問題が画面の外にあるあいだ，画面の下に数の帯を出す。押すと選んだ問題へ移る
    const chosenBox = root.querySelector(".exam-builder__chosen-box");
    // チェックを入れたときだけ，チェックボックスを小さく弾ませる（Google フォームのような動き）。
    // 一覧や章の欄は押すたびに作り直すので，作り直したあとで同じ項目を探して印を付ける
    const pop = (el) => { el.classList.remove("is-pop"); void el.offsetWidth; el.classList.add("is-pop"); };
    const POP_KEYS = ["toggle", "chapter", "level", "field", "note"];
    root.addEventListener("click", (e) => {
      const t = e.target.closest(POP_KEYS.map((k) => `[data-${k}]`).join(","));
      if (!t || e.target.closest("a")) return;
      const k = POP_KEYS.find((x) => t.dataset[x] !== undefined);
      const sel = `[data-${k}="${CSS.escape(t.dataset[k])}"]`;
      setTimeout(() => { const el = root.querySelector(sel); if (el && el.classList.contains("is-on")) pop(el); }, 0);
    }, true);

    // 右に「作成する」を並べ，一覧から直接印刷用のページを開けるようにする
    const dock = document.createElement("div");
    dock.className = "exam-builder__dock";
    dock.innerHTML = '<button type="button" class="exam-builder__dock-back"><span class="exam-builder__dock-up" aria-hidden="true">↑</span><span>選んだ問題</span><span data-dock-count></span><span class="exam-builder__dock-go">上に戻る ↑</span></button>'
      + '<a class="exam-builder__dock-make" data-dock-make href="print/" target="_blank" rel="noopener">作成する</a>';
    document.body.appendChild(dock);
    dock.querySelector(".exam-builder__dock-back").addEventListener("click", () => chosenBox.scrollIntoView({ behavior: "smooth", block: "start" }));
    dock.querySelector("[data-dock-make]").addEventListener("click", (e) => { if (!chosen().length) e.preventDefault(); });
    const listEnd = root.querySelector("[data-exam-list]");
    let chosenSeen = true, listSeen = false;
    const showDock = () => dock.classList.toggle("is-shown", !chosenSeen && listSeen);
    new IntersectionObserver(([e]) => { chosenSeen = e.isIntersecting; showDock(); }).observe(chosenBox);
    new IntersectionObserver(([e]) => { listSeen = e.isIntersecting; showDock(); }).observe(listEnd);
    // 選んだ問題の一覧（並べ替え・外す）
    const renderChosen = () => {
      const list = chosen();
      $("[data-exam-count]").textContent = `${list.length} / ${MAX}`;
      dock.querySelector("[data-dock-count]").textContent = `${list.length} / ${MAX}`;
      $("[data-exam-empty]").hidden = list.length > 0;
      $("[data-exam-clear]").hidden = !list.length;
      $("[data-exam-chosen]").innerHTML = list.map((id, i) => {
        const p = byId.get(id);
        return `<div class="toc-row exam-builder__row" data-id="${id}"><span class="toc-row__num">${i + 1}</span>`
          + `<span class="exam-builder__text"><a class="toc-row__title" href="${new URL(`${id}/`, site)}">${p ? esc(p.title) : id}</a><span class="exam-builder__meta">${p ? (p.exam ? `${esc(p.univName)}・${esc(p.yearName)} ${esc(p.groupName)} ${esc(p.examNumber)}` : `${esc(p.subject)}・${esc(p.chapter)}`) : ""}</span></span>`
          + `<span class="exam-builder__ops"><button type="button" data-up="${i}" aria-label="上へ"${i ? "" : " disabled"}>↑</button>`
          + `<button type="button" data-down="${i}" aria-label="下へ"${i < list.length - 1 ? "" : " disabled"}>↓</button>`
          + `<button type="button" data-remove="${i}" aria-label="外す">×</button></span></div>`;
      }).join("");
      // 空いている枠も番号つきで並べ，ここに問題が入ることを見せる
      $("[data-exam-chosen]").innerHTML += Array.from({ length: MAX - list.length }, (_, k) => `<div class="exam-builder__slot"><span class="toc-row__num">${list.length + k + 1}</span><span></span></div>`).join("");
      const open = $("[data-exam-open]");
      open.href = `print/${query()}`;
      open.classList.toggle("is-disabled", !list.length);
      const make = dock.querySelector("[data-dock-make]");
      make.href = open.href;
      make.classList.toggle("is-disabled", !list.length);
      renderList();
    };
    $("[data-exam-chosen]").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const list = chosen();
      const i = Number(b.dataset.up ?? b.dataset.down ?? b.dataset.remove);
      const box = $("[data-exam-chosen]");
      // 入れ替える前の各行の位置を覚えておき，組み直したあと，元の位置から新しい位置へ滑らせる（番号は動かさない）
      const before = new Map([...box.querySelectorAll("[data-id]")].map((r) => [r.dataset.id, r.getBoundingClientRect().top]));
      const moved = list[i];
      let j = i;
      if (b.dataset.remove !== undefined) list.splice(i, 1);
      else { j = b.dataset.up !== undefined ? i - 1 : i + 1; [list[i], list[j]] = [list[j], list[i]]; }
      write(KEY, list);
      renderChosen();
      const still = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      box.querySelectorAll("[data-id]").forEach((r) => {
        const top = before.get(r.dataset.id);
        if (top === undefined || !still) return;
        const dy = top - r.getBoundingClientRect().top;
        if (!dy) return;
        r.querySelectorAll(".exam-builder__text").forEach((el) => el.animate(
          [{ transform: `translateY(${dy}px)` }, { transform: "none" }],
          { duration: 420, easing: "cubic-bezier(.4, 0, .2, 1)" },
        ));
        if (r.dataset.id === moved) r.animate([{ background: "rgba(0, 0, 0, .06)" }, { background: "transparent" }], { duration: 900, easing: "ease-out" });
      });
      // 続けて同じ向きに動かせるよう，動かした行の同じボタンにフォーカスを移す
      if (b.dataset.remove === undefined) {
        const key = b.dataset.up !== undefined ? "up" : "down";
        const next = box.querySelector(`[data-${key}="${j}"]`);
        if (next && !next.disabled) next.focus({ preventScroll: true });
      }
    });

    // 「下の問題の一覧」は，押すと問題を選ぶ欄までなめらかに移る（上のヘッダーに隠れない位置で止める）
    $("[data-jump-list]").addEventListener("click", (e) => {
      e.preventDefault();
      const head = document.querySelector(".md-header");
      const y = $("#exam-pick").getBoundingClientRect().top + window.scrollY - (head ? head.offsetHeight : 0) - 16;
      window.scrollTo({ top: y, behavior: "smooth" });
    });

    $("[data-exam-clear]").addEventListener("click", () => {
      write(KEY, []);
      renderChosen();
    });

    // 印刷の設定
    const title = $("[data-exam-title]");
    title.value = settings.title;
    title.addEventListener("input", () => { settings.title = title.value.trim(); write(SETTINGS, settings); renderChosen(); });
    root.querySelectorAll("[data-exam-option]").forEach((group) => {
      const key = group.dataset.examOption;
      const mark = () => group.querySelectorAll("button").forEach((b) => { b.classList.toggle("is-on", b.dataset.value === settings[key]); b.setAttribute("aria-pressed", String(b.dataset.value === settings[key])); });
      group.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        settings[key] = b.dataset.value;
        write(SETTINGS, settings);
        mark();
        if (key === "book") renderNoteList();
        renderChosen();
      });
      mark();
    });

    // 注意書き：定型文は印刷される文のまま1行ずつ並べ，チェックボックスで入れる・外す。解答時間の欄は文の中に置く
    const notesBox = $("[data-exam-notes]");
    const noteKeys = () => settings.notes.split(",").filter((k) => NOTES.some(([key]) => key === k));
    const timeInput = $("[data-exam-time]");
    const memoInputs = [...root.querySelectorAll("[data-exam-memo]")];
    const markNotes = () => {
      // 自由に書く行も左のチェックボックスで見せ，書いた行にチェックを入れる
      memoInputs.forEach((x) => {
        const was = x.parentNode.classList.contains("is-on");
        x.parentNode.classList.toggle("is-on", !!x.value.trim());
        if (!was && x.value.trim()) pop(x.parentNode);
      });
      const keys = noteKeys();
      notesBox.querySelectorAll("[data-note]").forEach((b) => {
        const on = keys.includes(b.dataset.note);
        b.classList.toggle("is-on", on);
        b.setAttribute(b.getAttribute("role") === "checkbox" ? "aria-checked" : "aria-pressed", String(on));
      });
      timeInput.disabled = !keys.includes("time");
    };
    // 冊子を選ぶと，冊子の文に変わる
    const renderNoteList = () => {
      const list = notesBox.querySelector("[data-exam-note-list]");
      const book = settings.book === "1";
      const text = {
        open: book ? "試験開始の合図があるまで，この問題冊子を開いてはいけません。" : "試験開始の合図があるまで，問題を見てはいけません。",
        time: "解答時間は <span data-time-slot></span> 分です。",
        pages: book ? "この問題冊子は，表紙を除いて ○ ページあります。" : "問題は ○ ページあります。",
        sheet: "解答は，別紙の解答用紙に書きなさい。",
      };
      list.innerHTML = NOTES.map(([key]) => `<div class="exam-builder__note-row" data-note="${key}" role="checkbox" tabindex="0"><span>${text[key]}</span></div>`).join("");
      list.querySelector("[data-time-slot]").replaceWith(timeInput);
      markNotes();
    };
    renderNoteList();
    timeInput.value = settings.time;
    memoInputs.forEach((input, i) => { input.value = settings.memos[i] || ""; });
    notesBox.addEventListener("click", (e) => {
      if (e.target.closest("input")) return;
      const b = e.target.closest("[data-note]");
      if (!b) return;
      const keys = noteKeys();
      settings.notes = (keys.includes(b.dataset.note) ? keys.filter((k) => k !== b.dataset.note) : [...keys, b.dataset.note]).join(",");
      if (b.dataset.note === "time" && !settings.time) { settings.time = "60"; timeInput.value = "60"; }
      write(SETTINGS, settings);
      markNotes();
      renderChosen();
    });
    timeInput.addEventListener("input", () => { settings.time = String(Math.max(1, Math.min(600, Number(timeInput.value) || 0)) || ""); write(SETTINGS, settings); renderChosen(); });
    memoInputs.forEach((input) => input.addEventListener("input", () => {
      settings.memos = memoInputs.map((x) => x.value.trim());
      write(SETTINGS, settings);
      markNotes();
      renderChosen();
    }));
    markNotes();

    $("[data-exam-open]").addEventListener("click", (e) => { if (!chosen().length) { e.preventDefault(); status("問題を選んでください"); } });
    $("[data-exam-share]").addEventListener("click", async () => {
      if (!chosen().length) { status("問題を選んでください"); return; }
      const button = $("[data-exam-share]");
      const label = "このセットのリンクをコピー";
      try { await navigator.clipboard.writeText(new URL(query(), base).href); button.textContent = "コピーしました"; } catch (e) { button.textContent = "コピーできませんでした"; }
      setTimeout(() => { button.textContent = label; }, 2000);
    });

    // 分野の一覧ページから来たとき（?subject=）はその分野を開く。そうでなければ，選んだ最初の問題の分野を開く
    const fromSubject = params.get("subject");
    const first = byId.get(chosen()[0]);
    if (fromSubject && subjects.some(([slug]) => slug === fromSubject)) subject = fromSubject;
    else if (first) subject = first.subjectSlug;
    fillChapters();
    renderChosen();
  };

  const setup = () => { setupBuilder(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup);
  else setup();
})();
