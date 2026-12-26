// 問題を印刷する：選んだ問題（6問まで）をブラウザに保存する（登録不要・この端末だけ）。
// 問題を印刷するページ（exam.md）で，問題の選択と設定を受け持つ。
// 印刷用のページ（exam/print/）には，選んだ問題と設定を URL で渡す。
// 院試過去問は problem-index.json の exams にあり，「院試過去問」のタブで年度と分野から選ぶ。
(() => {
  const KEY = "exam-problems";
  const SETTINGS = "exam-settings";
  const MAX = 6;
  const ID = /^[0-9a-z_-]+\/[0-9a-z_-]+\/[0-9A-Za-z_]+$/;
  const EXAM = "pastexam";
  // 注意書き：印を付けた定型文と，自由に書いた行（3行まで）を，題名の下（冊子は表紙）に並べる
  const NOTES = [["open", "合図まで開かない"], ["time", "解答時間"], ["pages", "ページ数"], ["sheet", "解答は別紙に"]];
  const MEMO_MAX = 3;
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (e) { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} };
  const chosen = () => read(KEY, []).filter((id) => ID.test(id)).slice(0, MAX);

  // 問題を印刷するページ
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
    const label = (p) => `${Number(p.chapterSlug) || p.chapterSlug}-${Number(p.number.split("_")[1]) / 10}`;
    const LEVELS = { "基本": 1, "標準": 2, "発展": 3 };
    const stars = (p) => { const n = LEVELS[p.difficulty] || 0; return `<span class="toc-row__stars${p.minor ? " stars--minor" : ""}" aria-label="難易度 ${n}/3"><span class="on">${"★".repeat(n)}</span><span class="off">${"☆".repeat(3 - n)}</span></span>`; };

    // URL に問題や設定があれば，それを読み込む（共有されたリンク）
    const params = new URLSearchParams(location.search);
    const settings = Object.assign({ title: "", num: "mon", paper: "A4", book: "0", break: "0", notes: "", time: "", memos: [], notesOn: "0" }, read(SETTINGS, {}));
    if (!Array.isArray(settings.memos)) settings.memos = [];
    delete settings.memo;
    if (params.get("p")) write(KEY, params.get("p").split(",").filter((id) => ID.test(id) && byId.has(id)).slice(0, MAX));
    ["title", "num", "paper", "book", "break", "notes", "time"].forEach((k) => { if (params.has(k)) settings[k] = params.get(k); });
    if (params.has("memo")) settings.memos = params.getAll("memo").slice(0, MEMO_MAX);
    if (params.has("notes") || params.has("memo")) settings.notesOn = "1";
    write(SETTINGS, settings);

    const query = () => {
      const q = new URLSearchParams({ p: chosen().join(","), title: settings.title || "物理学 問題", num: settings.num, paper: settings.paper, book: settings.book, break: settings.break });
      // 注意書きは「入れる」を選んだときだけ渡す（「なし」にしても書いた内容は残しておく）
      if (settings.notesOn !== "1") return `?${q.toString()}`;
      const notes = noteKeys();
      if (notes.length) q.set("notes", notes.join(","));
      if (notes.includes("time")) q.set("time", settings.time);
      settings.memos.filter(Boolean).forEach((m) => q.append("memo", m));
      return `?${q.toString()}`;
    };
    // 操作の結果は文で知らせない（選んだ問題の一覧と数が変わるので見ればわかる）。コピーだけはボタンの文字で知らせる
    const status = () => {};

    // 分野のタブと章の選択。その範囲の問題を一覧にし，行の「追加」で選ぶ
    const subjects = [...new Map(index.map((p) => [p.subjectSlug, p.subject])).entries()];
    // 院試過去問のタブでは，章の行を年度（選択欄），難易度の行を分野（複数選ぶ）に替える
    const FIELD_ORDER = ["力学", "電磁気学", "熱力学", "量子力学", "統計力学", "物性物理学", "微積分", "線形代数", "微分方程式", "ベクトル解析", "積分変換", "複素関数", "特殊関数・変分法", "確率・統計"];
    const examFields = [...new Set(exams.flatMap((e) => e.fields))].sort((a, b) => (FIELD_ORDER.indexOf(a) + 99) % 99 - (FIELD_ORDER.indexOf(b) + 99) % 99);
    let examYear = "";
    let fields = new Set(examFields);
    const dts = root.querySelectorAll(".exam-builder__filters dt");
    const isExam = () => subject === EXAM;
    let subject = subjects[0][0];
    // 章と難易度はチェックで複数選ぶ。分野を替えると章はすべて選んだ状態に戻す
    const chapterBox = $("[data-exam-chapters]");
    const levelBox = $("[data-exam-levels]");
    const levelHtml = levelBox.innerHTML;
    const tabs = $("[data-exam-subjects]");
    let chapters = new Set();
    const levels = new Set(Object.keys(LEVELS));
    tabs.innerHTML = subjects.map(([slug, name]) => `<button type="button" class="finder__subject finder__subject--${slug}" data-subject="${slug}">${esc(name)}</button>`).join("");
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
      tabs.querySelectorAll("button").forEach((b) => b.classList.toggle("is-on", b.dataset.subject === subject));
      $("[data-exam-random-label]").textContent = `選んだ${isExam() ? "年度と分野" : "章と難易度"}からランダムに`;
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
      return `<div class="toc-row exam-builder__row${on ? " is-on" : ""}"><span class="toc-row__num">${p.exam ? `第${p.number}問` : label(p)}</span>`
        + `<a class="toc-row__title" href="${new URL(p.url, site)}">${esc(p.title)}</a>${p.exam ? `<span class="exam-builder__fields">${esc(p.fields.join("・"))}</span>` : stars(p)}`
        + `<button type="button" class="exam-builder__add" data-toggle="${id}"${!on && full ? " disabled" : ""}>${on ? "✓ 追加済み" : "＋ 追加"}</button></div>`;
    };
    const renderList = () => {
      const list = chosen();
      const full = list.length >= MAX;
      const rows = inRange();
      let html = "", last = "";
      rows.forEach((p) => {
        // 院試過去問は年度と科目ごとに見出しを置き，その年度の大問をまとめて加えるボタンを付ける
        if (p.exam && groupKey(p) !== last) {
          last = groupKey(p);
          const all = exams.filter((e) => groupKey(e) === last);
          const rest = all.filter((e) => !list.includes(idOf(e)));
          html += `<div class="exam-builder__group"><span>${esc(p.univName)} ${esc(p.yearName)} ${esc(p.groupName)}</span>`
            + `<button type="button" class="exam-builder__chip" data-group="${last}"${rest.length ? "" : " disabled"}>${rest.length ? `${all.length}問をまとめて加える` : "すべて追加済み"}</button></div>`;
        }
        html += row(p, list, full);
      });
      $("[data-exam-list]").innerHTML = html || `<p class="exam-builder__empty">${isExam() ? "年度と分野" : "章と難易度"}を選ぶと，ここに問題が並びます。</p>`;
    };
    $("[data-exam-list]").addEventListener("click", (e) => {
      const g = e.target.closest("[data-group]");
      if (g) {
        const list = chosen();
        const add = exams.filter((x) => groupKey(x) === g.dataset.group).map(idOf).filter((id) => !list.includes(id));
        if (list.length + add.length > MAX) { status(`${MAX}問を超えるので加えられません。あと${MAX - list.length}問まで選ぶことができます`); return; }
        write(KEY, [...list, ...add]);
        renderChosen();
        status(`${add.length}問を加えました`);
        return;
      }
      const b = e.target.closest("[data-toggle]");
      if (!b) return;
      const id = b.dataset.toggle;
      const list = chosen();
      write(KEY, list.includes(id) ? list.filter((x) => x !== id) : [...list, id].slice(0, MAX));
      renderChosen();
    });
    tabs.addEventListener("click", (e) => {
      const b = e.target.closest("[data-subject]");
      if (!b) return;
      subject = b.dataset.subject;
      fillChapters();
      renderList();
    });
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

    // 範囲からランダムに選ぶ（すでに選んだ問題は除き，上限を超えない）。選んだ問題は問題番号の順に加える
    const countSel = $("[data-exam-random-count]");
    countSel.innerHTML = Array.from({ length: MAX }, (_, i) => i + 1).map((n) => `<option value="${n}"${n === 3 ? " selected" : ""}>${n}</option>`).join("");
    $("[data-exam-random]").addEventListener("click", () => {
      const list = chosen();
      const room = MAX - list.length;
      if (room <= 0) { status(`すでに${MAX}問選んでいます`); return; }
      const pool = inRange().map(idOf).filter((id) => !list.includes(id));
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      const order = new Map(index.map((p, i) => [idOf(p), i]));
      const add = pool.slice(0, Math.min(Number(countSel.value), room)).sort((a, b) => order.get(a) - order.get(b));
      write(KEY, [...list, ...add]);
      renderChosen();
      status(add.length ? `${add.length}問を加えました` : `選んだ${isExam() ? "年度と分野" : "章と難易度"}に加えられる問題がありません`);
    });

    // 選んだ問題の一覧（並べ替え・外す）
    const renderChosen = () => {
      const list = chosen();
      $("[data-exam-count]").textContent = `${list.length} / ${MAX}`;
      $("[data-exam-empty]").hidden = list.length > 0;
      $("[data-exam-clear]").hidden = !list.length;
      $("[data-exam-chosen]").innerHTML = list.map((id, i) => {
        const p = byId.get(id);
        return `<div class="toc-row exam-builder__row"><span class="toc-row__num">${i + 1}</span>`
          + `<span class="exam-builder__text"><a class="toc-row__title" href="${new URL(`${id}/`, site)}">${p ? esc(p.title) : id}</a><span class="exam-builder__meta">${p ? (p.exam ? `${esc(p.univName)}・${esc(p.yearName)} ${esc(p.groupName)} ${esc(p.examNumber)}` : `${esc(p.subject)}・${esc(p.chapter)}`) : ""}</span></span>`
          + `<span class="exam-builder__ops"><button type="button" data-up="${i}" aria-label="上へ"${i ? "" : " disabled"}>↑</button>`
          + `<button type="button" data-down="${i}" aria-label="下へ"${i < list.length - 1 ? "" : " disabled"}>↓</button>`
          + `<button type="button" data-remove="${i}" aria-label="外す">×</button></span></div>`;
      }).join("");
      $("[data-exam-notes]").hidden = settings.notesOn !== "1";
      const open = $("[data-exam-open]");
      open.href = `print/${query()}`;
      open.classList.toggle("is-disabled", !list.length);
      renderList();
    };
    $("[data-exam-chosen]").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const list = chosen();
      const i = Number(b.dataset.up ?? b.dataset.down ?? b.dataset.remove);
      if (b.dataset.remove !== undefined) list.splice(i, 1);
      else { const j = b.dataset.up !== undefined ? i - 1 : i + 1; [list[i], list[j]] = [list[j], list[i]]; }
      write(KEY, list);
      renderChosen();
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
        renderChosen();
      });
      mark();
    });

    // 注意書き：定型文は押すたびに入れる・外すを切り替える。合わせて4行を超えるものは押せなくする
    const notesBox = $("[data-exam-notes]");
    const noteKeys = () => settings.notes.split(",").filter((k) => NOTES.some(([key]) => key === k));
    const timeInput = $("[data-exam-time]");
    const memoInputs = [...root.querySelectorAll("[data-exam-memo]")];
    const markNotes = () => {
      const keys = noteKeys();
      notesBox.querySelectorAll("[data-note]").forEach((b) => {
        const on = keys.includes(b.dataset.note);
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", String(on));
      });
      timeInput.disabled = !keys.includes("time");

    };
    notesBox.querySelector("[data-exam-note-list]").innerHTML = NOTES.map(([key, name]) => `<button type="button" data-note="${key}">${name}</button>`).join("");
    timeInput.value = settings.time;
    memoInputs.forEach((input, i) => { input.value = settings.memos[i] || ""; });
    notesBox.addEventListener("click", (e) => {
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
