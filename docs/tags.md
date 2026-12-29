---
title: 問題を探す
hero_image: assets/images/finder.jpg
hide:
  - navigation
  - toc
---

# 問題を探す

<div class="finder finder--pick" data-index-url="../problem-index.json">
  <label class="finder__search">
    <span class="finder__glass" aria-hidden="true"></span>
    <input type="search" data-finder-keyword placeholder="例：角運動量，分配関数" autocomplete="off" aria-label="キーワード">
  </label>

  <div class="finder__pick">
    <div class="finder__subjects" data-finder-groups role="group" aria-label="区分"></div>
    <dl class="exam-builder__filters">
      <dt data-finder-subject-dt>分野</dt>
      <dd class="exam-builder__subjects2" data-finder-subjects role="group" aria-label="分野"></dd>
      <dt data-finder-chapter-dt>章</dt>
      <dd class="exam-builder__chapters" data-finder-chapters role="group" aria-label="章"></dd>
      <dt>難易度</dt>
      <dd class="finder__levels" data-finder-levels role="group" aria-label="難易度">
        <button type="button" class="finder__level exam-builder__check is-on" data-level="基本" aria-label="基本" aria-pressed="true">★</button>
        <button type="button" class="finder__level exam-builder__check is-on" data-level="標準" aria-label="標準" aria-pressed="true">★★</button>
        <button type="button" class="finder__level exam-builder__check is-on" data-level="発展" aria-label="発展" aria-pressed="true">★★★</button>
      </dd>
    </dl>
    <p class="finder__count" data-finder-count aria-live="polite">読み込み中…</p>
  </div>

  <div class="finder__results" data-finder-results></div>
  <noscript>この検索を使うには，ブラウザのJavaScriptを有効にしてください。</noscript>
</div>
