// スマホの分野タブ（横スクロール）：今いる分野を見える位置へ，続きがある側の端をぼかす，初回だけ少し覗かせる
document.addEventListener("DOMContentLoaded", () => {
  const list = document.querySelector(".md-tabs__list");
  if (!list || list.scrollWidth <= list.clientWidth) return;

  const updateEdges = () => {
    list.classList.toggle("has-more-left", list.scrollLeft > 4);
    list.classList.toggle("has-more-right", list.scrollLeft + list.clientWidth < list.scrollWidth - 4);
  };
  list.addEventListener("scroll", updateEdges, { passive: true });

  const active = list.querySelector(".md-tabs__item--active");
  if (active) {
    list.style.scrollBehavior = "auto";
    list.scrollLeft = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
    list.style.scrollBehavior = "";
  }
  updateEdges();

  let seen = false;
  try { seen = localStorage.getItem("tabs-peek") === "1"; } catch (e) {}
  if (seen || list.scrollLeft > 4 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setTimeout(() => {
    list.scrollLeft = 60;
    setTimeout(() => { list.scrollLeft = 0; }, 700);
  }, 600);
  try { localStorage.setItem("tabs-peek", "1"); } catch (e) {}
});

// 「高校物理」「大学物理」「物理数学」「便利な機能」のタブ：ページへ移らず，ヘッダーの下に幅いっぱいの一覧を開く。
// マウスのある端末では触れた時点で開き，離れると閉じる。スマホなどはタップで開閉する。
document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelector(".md-tabs");
  if (!tabs) return;
  tabs.querySelectorAll(".md-tabs__menu-toggle").forEach((toggle) => setupTabMenu(toggle, tabs));
});

// 開いている一覧は1つだけにする（ほかのタブの一覧を開いたら閉じる）
const tabMenuClosers = [];

function setupTabMenu(toggle, tabs) {
  const item = toggle.closest(".md-tabs__item");
  const menu = document.getElementById(toggle.getAttribute("aria-controls"));
  if (!menu) return;
  // ヘッダーの中では背景のぼかしが効かないので，一覧はヘッダーの直後へ移し，ヘッダーの下端に合わせる
  const header = tabs.closest(".md-header") || tabs;
  header.after(menu);
  const place = () => { menu.style.top = header.getBoundingClientRect().bottom + "px"; };
  const resetField = setupFields(menu);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const setOpen = (open) => {
    if (open === isOpen()) return;
    toggle.setAttribute("aria-expanded", String(open));
    item.classList.toggle("md-tabs__item--open", open);
    if (open) {
      tabMenuClosers.forEach((close) => { if (close !== closeThis) close(); });
      menu.hidden = false;
      resetField();
      place();
      requestAnimationFrame(() => menu.classList.add("is-open"));
    } else {
      menu.classList.remove("is-open");
      const done = () => { if (!isOpen()) menu.hidden = true; };
      if (reduce) done(); else setTimeout(done, 220);
    }
  };
  const closeThis = () => setOpen(false);
  tabMenuClosers.push(closeThis);
  toggle.addEventListener("click", (e) => { e.stopPropagation(); setOpen(!isOpen()); });
  document.addEventListener("click", (e) => { if (isOpen() && !menu.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) { setOpen(false); toggle.focus(); } });
  addEventListener("resize", () => { if (isOpen()) place(); });

  const hover = matchMedia("(hover: hover) and (pointer: fine)");
  let timer;
  // 検索窓などへ移る途中で通っただけでは開かないよう，何も開いていないときは少し待つ
  const enter = () => {
    if (!hover.matches) return;
    clearTimeout(timer);
    if (tabs.querySelector(".md-tabs__item--open")) setOpen(true);
    else timer = setTimeout(() => setOpen(true), 120);
  };
  const leave = () => { if (!hover.matches) return; clearTimeout(timer); timer = setTimeout(() => setOpen(false), 180); };
  for (const el of [item, menu]) { el.addEventListener("mouseenter", enter); el.addEventListener("mouseleave", leave); }
  menu.addEventListener("focusout", (e) => { if (!menu.contains(e.relatedTarget) && e.relatedTarget !== toggle) setOpen(false); });
}

// 一覧の左の分野に触れる（タッチの端末では押す）と，右にその分野の章を出す。開いたときは今いる分野（なければ最初の分野）を出す。
function setupFields(menu) {
  const items = [...menu.querySelectorAll(".md-tabs__menu-item")].filter((el) => el.querySelector(".md-tabs__chapters"));
  if (!items.length) return () => {};
  const show = (item) => items.forEach((el) => el.classList.toggle("is-shown", el === item));
  let timer, lastX = 0;
  menu.addEventListener("mousemove", (e) => { lastX = e.clientX; });
  menu.addEventListener("mouseleave", () => clearTimeout(timer));
  items.forEach((item) => {
    const link = item.querySelector(".md-tabs__menu-link");
    // 右の章へ斜めに動かす途中で別の分野に触れても切り替わらないよう，右へ動いているときは少し待つ
    link.addEventListener("mouseenter", (e) => {
      clearTimeout(timer);
      timer = setTimeout(() => show(item), e.clientX > lastX + 2 ? 220 : 50);
    });
    link.addEventListener("focus", () => show(item));
    // タッチの端末では，章が出ていない分野を押したら章を出すだけにする（もう一度押すと分野の一覧へ移る）。
    // 押した時点で focus が先に起きる端末があるので，押し始めの状態を覚えておく
    let wasShown = true;
    link.addEventListener("pointerdown", (e) => { wasShown = e.pointerType === "mouse" || item.classList.contains("is-shown"); });
    link.addEventListener("click", (e) => { if (!wasShown) { e.preventDefault(); show(item); } wasShown = true; });
    item.querySelector(".md-tabs__chapters").addEventListener("mouseenter", () => clearTimeout(timer));
  });
  return () => { clearTimeout(timer); show(items.find((el) => el.classList.contains("md-tabs__menu-item--active")) || items[0]); };
}
