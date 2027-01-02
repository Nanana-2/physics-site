// 「問題を探す」ページ：キーワードと，区分・分野・章・難易度で絞り込む。
// 絞り込みの部品は「プリントを作る」ページ（exam.md）と同じ形（区分のタブ，分野のボタン，章と難易度のチェックボックス）。
// 結果は章ごと（「すべて」のときは分野ごと）の灰色の帯の下に並べ，行を押すと問題のページを開く。
(() => {
  const LEVELS = { 基本: 1, 標準: 2, 発展: 3 };
  // 区分は上のメニューと同じ分け方。「すべて」はサイトの問題全体からキーワードで探すためのもの
  const GROUPS = [
    ["すべて", () => true],
    ["高校物理", (s) => /hs_/.test(s)],
    ["大学物理", (s) => /^0[1-6]/.test(s)],
    ["物理数学", (s) => /^(0[7-9]|1[0-4])/.test(s)],
  ];

  const normalize = (value) =>
    String(value || "")
      .normalize("NFKC")
      .toLocaleLowerCase("ja")
      .replace(/\s+/g, " ")
      .trim();

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]));

  const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const stars = (level, minor) =>
    `<span class="toc-row__stars${minor ? " stars--minor" : ""}" aria-label="難易度 ${level}/3"><span class="on">${"★".repeat(level)}</span><span class="off">${"☆".repeat(3 - level)}</span></span>`;

  // 問題文のうちキーワードが当たった辺りを1行だけ抜き出し，その語に黄色の下地を敷く（数式は「…」で省く）
  const snippet = (problem, words) => {
    if (!words.length) return "";
    const text = problem.plainText;
    const at = normalize(text).indexOf(words[0]);
    if (at < 0) return "";
    const start = Math.max(0, at - 18);
    const part = escapeHtml(text.slice(start, at + words[0].length + 30));
    const pattern = new RegExp(`(${words.map((w) => escapeRegExp(escapeHtml(w))).join("|")})`, "gi");
    return `<span class="finder__snippet">${start > 0 ? "…" : ""}${part.replace(pattern, "<mark>$1</mark>")}…</span>`;
  };

  const press = (button, on) => {
    button.classList.toggle("is-on", on);
    button.setAttribute("aria-pressed", String(on));
  };

  const setupFinder = async (finder) => {
    if (finder.dataset.ready === "true") return;
    finder.dataset.ready = "true";

    const $ = (sel) => finder.querySelector(sel);
    const keyword = $("[data-finder-keyword]");
    const groupBox = $("[data-finder-groups]");
    const subjectBox = $("[data-finder-subjects]");
    const chapterBox = $("[data-finder-chapters]");
    const levelBox = $("[data-finder-levels]");
    const count = $("[data-finder-count]");
    const results = $("[data-finder-results]");
    let problems = [];
    let subjects = [];
    const state = { group: 0, subject: "", chapters: new Set(), levels: new Set(Object.keys(LEVELS)) };
    const lastInGroup = {};
    const groupOf = (slug) => GROUPS.findIndex(([, f], i) => i > 0 && f(slug));

    const render = () => {
      const words = normalize(keyword.value).split(" ").filter(Boolean);
      const all = state.group === 0;
      const hits = problems.filter(
        (p) =>
          (all || (p.subjectSlug === state.subject && state.chapters.has(p.chapterSlug))) &&
          state.levels.has(p.difficulty) &&
          words.every((w) => p.haystack.includes(w))
      );
      count.textContent = `${hits.length}問`;
      if (!hits.length) {
        results.innerHTML = '<p class="finder__empty">条件に合う問題がありません。</p>';
        return;
      }
      let html = "";
      let group = "";
      hits.forEach((p) => {
        // 分野を1つ選んだときは章ごと，「すべて」のときは分野ごとに灰色の帯を置く
        const key = all ? p.subjectSlug : `${p.subjectSlug}/${p.chapterSlug}`;
        if (key !== group) {
          group = key;
          html += `<div class="exam-builder__ch-head">${escapeHtml(all ? p.subject : p.chapter)}</div>`;
        }
        const href = new URL(`../${p.url}`, window.location.href).href;
        html += `<a class="toc-row finder__row" href="${escapeHtml(href)}"><span class="toc-row__num">${p.label}</span><span class="finder__text"><span class="toc-row__title">${escapeHtml(p.title)}</span>${snippet(p, words)}</span>${stars(LEVELS[p.difficulty] || 0, p.minor)}</a>`;
      });
      results.innerHTML = html;
    };

    const markChapters = () => {
      const buttons = chapterBox.querySelectorAll("[data-chapter]");
      buttons.forEach((b) => press(b, state.chapters.has(b.dataset.chapter)));
      const allButton = chapterBox.querySelector("[data-chapter-all]");
      if (allButton) press(allButton, state.chapters.size === buttons.length);
    };

    // 区分のタブ，その区分の分野のボタン，その分野の章のチェックボックスを作り直す
    const fill = () => {
      groupBox.innerHTML = GROUPS.map(([name], i) => `<button type="button" class="finder__subject${i === state.group ? " is-on" : ""}" data-group="${i}">${name}</button>`).join("");
      const all = state.group === 0;
      $("[data-finder-subject-dt]").hidden = subjectBox.hidden = all;
      $("[data-finder-chapter-dt]").hidden = chapterBox.hidden = all;
      if (all) {
        subjectBox.innerHTML = chapterBox.innerHTML = "";
        return;
      }
      lastInGroup[state.group] = state.subject;
      const list = subjects.filter(([slug]) => groupOf(slug) === state.group);
      subjectBox.innerHTML = list.map(([slug, name]) => `<button type="button" data-subject="${slug}" class="${slug === state.subject ? "is-on" : ""}">${escapeHtml(name.replace(/^高校/, ""))}</button>`).join("");
      const chapters = [...new Map(problems.filter((p) => p.subjectSlug === state.subject).map((p) => [p.chapterSlug, p.chapter])).entries()];
      state.chapters = new Set(chapters.map(([slug]) => slug));
      chapterBox.innerHTML = '<button type="button" class="exam-builder__chip exam-builder__check" data-chapter-all>すべて</button>'
        + chapters.map(([slug, name]) => `<button type="button" class="exam-builder__chip exam-builder__check" data-chapter="${slug}">${escapeHtml(name)}</button>`).join("");
      markChapters();
    };

    try {
      const response = await fetch(new URL(finder.dataset.indexUrl, window.location.href));
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      problems = (await response.json()).problems || [];

      // 章の中で何問目か（1-1, 1-2, …）を，索引の並び順から付ける
      const position = {};
      problems.forEach((p) => {
        const key = `${p.subjectSlug}/${p.chapterSlug}`;
        position[key] = (position[key] || 0) + 1;
        p.label = `${parseInt(p.chapter, 10)}-${position[key]}`;
        p.plainText = p.searchText.replace(/\$[^$]*\$/g, "…").replace(/\s+/g, " ");
        p.haystack = normalize(`${p.title} ${p.subject} ${p.chapter} ${p.searchText}`);
      });
      subjects = [...new Map(problems.map((p) => [p.subjectSlug, p.subject])).entries()];

      // ?keyword= / ?subject= / ?difficulty= で条件を引き継ぐ（右上の検索や難易度タグ，分野の一覧から来たとき）
      const params = new URLSearchParams(window.location.search);
      keyword.value = params.get("keyword") || "";
      // URL の値はセレクタに埋め込まず，分野の一覧と比べる
      const requestedSubject = params.get("subject");
      if (subjects.some(([slug]) => slug === requestedSubject)) {
        state.subject = requestedSubject;
        state.group = groupOf(requestedSubject);
      }
      const requestedLevel = params.get("difficulty");
      if (Object.prototype.hasOwnProperty.call(LEVELS, requestedLevel)) state.levels = new Set([requestedLevel]);
      levelBox.querySelectorAll("[data-level]").forEach((b) => press(b, state.levels.has(b.dataset.level)));
      fill();
      render();

      keyword.addEventListener("input", render);
      groupBox.addEventListener("click", (event) => {
        const button = event.target.closest("[data-group]");
        if (!button) return;
        state.group = Number(button.dataset.group);
        if (state.group > 0) state.subject = lastInGroup[state.group] || subjects.find(([slug]) => groupOf(slug) === state.group)[0];
        fill();
        render();
      });
      subjectBox.addEventListener("click", (event) => {
        const button = event.target.closest("[data-subject]");
        if (!button) return;
        state.subject = button.dataset.subject;
        fill();
        render();
      });
      chapterBox.addEventListener("click", (event) => {
        const button = event.target.closest("button");
        if (!button) return;
        if (button.dataset.chapterAll !== undefined) {
          const every = [...chapterBox.querySelectorAll("[data-chapter]")].map((b) => b.dataset.chapter);
          state.chapters = new Set(state.chapters.size === every.length ? [] : every);
        } else if (state.chapters.has(button.dataset.chapter)) state.chapters.delete(button.dataset.chapter);
        else state.chapters.add(button.dataset.chapter);
        markChapters();
        render();
      });
      levelBox.addEventListener("click", (event) => {
        const button = event.target.closest("[data-level]");
        if (!button) return;
        if (state.levels.has(button.dataset.level)) state.levels.delete(button.dataset.level);
        else state.levels.add(button.dataset.level);
        press(button, state.levels.has(button.dataset.level));
        render();
      });
    } catch (error) {
      console.error("Problem index could not be loaded:", error);
      count.textContent = "問題一覧を読み込めませんでした。ページを再読み込みしてください。";
    }
  };

  const redirectDifficultyTags = () => {
    document.querySelectorAll('a.md-tag[href*="tag-index/"]').forEach((link) => {
      const difficulty = link.textContent.trim();
      if (!(difficulty in LEVELS)) return;
      const destination = new URL(link.href);
      destination.pathname = destination.pathname.replace(/tag-index\/?$/, "tags/");
      destination.hash = "";
      destination.search = "";
      destination.searchParams.set("difficulty", difficulty);
      link.href = destination.href;
    });
  };

  const initialize = () => {
    redirectDifficultyTags();
    document.querySelectorAll(".finder").forEach(setupFinder);
  };

  if (typeof document$ !== "undefined") {
    document$.subscribe(initialize);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
