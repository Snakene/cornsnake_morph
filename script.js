/* ============================================================
   玉米蛇型態圖鑑 — 渲染與互動邏輯
   Corn Snake Morph Guide — render & interaction logic
   ============================================================ */
(function () {
  "use strict";

  const grid = document.getElementById("grid");
  const legendGrid = document.getElementById("legend-grid");
  const typeChips = document.getElementById("type-chips");
  const categoryChips = document.getElementById("category-chips");
  const searchInput = document.getElementById("search");
  const resultCount = document.getElementById("result-count");
  const emptyState = document.getElementById("empty-state");

  const CATEGORY_LABELS = {
    base:   { en: "Baseline",     zh: "基準" },
    single: { en: "Single Gene",  zh: "單基因" },
    combo:  { en: "Combo Morph",  zh: "複合型態" }
  };

  let activeType = "all";
  let activeCategory = "all";
  let query = "";

  /* ---------- 圖例 Legend ---------- */
  function renderLegend() {
    legendGrid.innerHTML = Object.entries(GENE_TYPES).map(([key, t]) => `
      <li>
        <span class="legend-stamp" data-type="${key}">${t.tag}</span>
        <span class="legend-text">
          <span class="zh">${t.zh}</span>
          <span class="en">${t.en}</span>
        </span>
      </li>
    `).join("");
  }

  /* ---------- 篩選按鈕 Filter chips ---------- */
  function renderChips() {
    const typeEntries = Object.entries(GENE_TYPES);
    typeChips.innerHTML =
      chipHTML("all", "全部模式 ・ All types", true) +
      typeEntries.map(([key, t]) => chipHTML(key, `${t.zh} ${t.en}`)).join("");

    const catEntries = Object.entries(CATEGORY_LABELS);
    categoryChips.innerHTML =
      chipHTML("all", "全部分類 ・ All categories", true, true) +
      catEntries.map(([key, c]) => chipHTML(key, `${c.zh} ${c.en}`, false, true)).join("");

    typeChips.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      activeType = btn.dataset.key;
      setPressed(typeChips, activeType);
      render();
    });
    categoryChips.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      activeCategory = btn.dataset.key;
      setPressed(categoryChips, activeCategory);
      render();
    });
  }

  function chipHTML(key, label, pressed, isCategory) {
    return `<button type="button" class="chip" data-key="${key}" aria-pressed="${pressed ? "true" : "false"}">${label}</button>`;
  }

  function setPressed(container, key) {
    container.querySelectorAll(".chip").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.key === key ? "true" : "false");
    });
  }

  /* ---------- 篩選邏輯 Filtering ---------- */
  function getFiltered() {
    const q = query.trim().toLowerCase();
    return MORPHS.filter((m) => {
      if (activeType !== "all" && m.type !== activeType) return false;
      if (activeCategory !== "all" && m.category !== activeCategory) return false;
      if (!q) return true;
      const haystack = [m.en, m.zh, m.aka, m.locus].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }

  /* ---------- 卡片渲染 Card rendering ---------- */
  function cardHTML(m) {
    const tag = GENE_TYPES[m.type].tag;
    return `
      <button type="button" class="card" data-id="${m.id}" aria-haspopup="dialog">
        <div class="card-image">
          <span class="stamp" data-type="${m.type}">${tag}</span>
          <span class="zh">圖片待補</span>
          <span class="en">Photo Pending</span>
        </div>
        <div class="card-body">
          <span class="card-name-zh">${m.zh}</span>
          <span class="card-name-en">${m.en}</span>
          ${m.aka ? `<span class="card-aka">${m.aka}</span>` : ""}
          <span class="card-locus">${m.locus}</span>
        </div>
      </button>
    `;
  }

  function render() {
    const items = getFiltered();
    grid.innerHTML = items.map(cardHTML).join("");
    resultCount.textContent = `${items.length} / ${MORPHS.length} 種型態顯示中 ・ showing ${items.length} of ${MORPHS.length}`;
    emptyState.hidden = items.length !== 0;

    grid.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("click", () => openModal(card.dataset.id));
    });
  }

  /* ---------- 詳細視窗 Modal ---------- */
  const backdrop = document.getElementById("modal-backdrop");
  const modal = document.getElementById("modal");
  const modalClose = document.getElementById("modal-close");
  let lastFocused = null;

  function openModal(id) {
    const m = MORPHS.find((x) => x.id === id);
    if (!m) return;
    const t = GENE_TYPES[m.type];

    document.getElementById("modal-stamp").textContent = `${t.tag} ・ ${t.zh} / ${t.en}`;
    document.getElementById("modal-stamp").setAttribute("data-type", m.type);
    document.getElementById("modal-title").textContent = `${m.zh}　${m.en}`;
    document.getElementById("modal-aka").textContent = m.aka ? `aka. ${m.aka}` : "";
    document.getElementById("modal-locus").textContent = m.locus;
    document.getElementById("modal-genotype").textContent = m.genotype;
    document.getElementById("modal-inheritance").textContent = `${t.zh} / ${t.en}`;
    document.getElementById("modal-desc-zh").textContent = m.descZh;
    document.getElementById("modal-desc-en").textContent = m.descEn;

    lastFocused = document.activeElement;
    backdrop.hidden = false;
    modalClose.focus();
    document.addEventListener("keydown", onKeydown);
  }

  function closeModal() {
    backdrop.hidden = true;
    document.removeEventListener("keydown", onKeydown);
    if (lastFocused) lastFocused.focus();
  }

  function onKeydown(e) {
    if (e.key === "Escape") closeModal();
  }

  modalClose.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  /* ---------- 搜尋 Search ---------- */
  searchInput.addEventListener("input", (e) => {
    query = e.target.value;
    render();
  });

  /* ---------- 啟動 Init ---------- */
  renderLegend();
  renderChips();
  render();
})();
