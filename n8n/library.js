"use strict";
// Keep previously shared course links working without loading course assets in the library.
const params = new URLSearchParams(location.search);
function forwardPracticeLink() {
  if (["#lab","#quiz","#examples","#roadmap"].includes(location.hash) ||
      params.has("level") || params.has("case")) {
    location.replace("./n8n-practica.html" + location.search + location.hash);
  }
}
forwardPracticeLink();
window.addEventListener("hashchange", forwardPracticeLink);

let activeCategory = "all";
$("categories").innerHTML = Object.entries(categories)
  .map(
    ([id, label]) =>
      `<button class="category" data-category="${id}" aria-pressed="${id === "all"}">${label}</button>`,
  )
  .join("");
$("categories").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-category]");
  if (!btn) return;
  activeCategory = btn.dataset.category;
  document
    .querySelectorAll("[data-category]")
    .forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
  renderCards();
});
function matchesNode(n) {
  const query = normalize($("searchInput").value),
    filter = $("studyFilter").value;
  return (
    (activeCategory === "all" || n.cat === activeCategory) &&
    (filter === "all" ||
      (filter === "favorites" && state.favorites.includes(n.name)) ||
      (filter === "mastered" && state.mastered.includes(n.name)) ||
      (filter === "pending" && !state.mastered.includes(n.name))) &&
    (!query ||
      normalize(
        [
          n.name,
          n.desc,
          ...n.tags,
          ...n.ops.flatMap((op) => [op.name, op.desc]),
        ].join(" "),
      ).includes(query))
  );
}
function renderCards() {
  const visible = nodes
    .map((n, i) => ({ n, i }))
    .filter(({ n }) => matchesNode(n));
  $("cardsGrid").innerHTML = visible
    .map(({ n, i }) => {
      const favorite = state.favorites.includes(n.name),
        mastered = state.mastered.includes(n.name);
      return `<article class="card"><button class="card-open" data-open="${i}" aria-label="Ver operaciones de ${escapeHTML(n.name)}"><div class="card-head"><span class="node-icon" style="background:${n.iconBg}" aria-hidden="true">${nodeIcon(n.name)}</span><div><h3 class="node-name">${escapeHTML(n.name)}</h3><div class="node-cat" style="color:${catColors[n.cat]}">${categories[n.cat]}</div></div><span style="margin-left:auto;color:var(--muted)" aria-hidden="true">→</span></div><p class="node-desc">${escapeHTML(n.desc)}</p><div class="tags">${n.tags.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("")}</div></button><div class="card-bottom"><button data-favorite="${i}" aria-pressed="${favorite}" aria-label="${favorite ? "Quitar de" : "Agregar a"} favoritos: ${escapeHTML(n.name)}">${favorite ? "★ Guardado" : "☆ Guardar"}</button><button data-mastered="${i}" aria-pressed="${mastered}" aria-label="${mastered ? "Marcar pendiente" : "Marcar aprendido"}: ${escapeHTML(n.name)}">${mastered ? "✓ Aprendido" : "○ Por aprender"}</button></div></article>`;
    })
    .join("");
  $("resultCount").textContent =
    `${visible.length} de ${nodes.length} nodos`;
  $("emptyState").hidden = visible.length > 0;
}
$("cardsGrid").addEventListener("click", (e) => {
  const open = e.target.closest("[data-open]"),
    fav = e.target.closest("[data-favorite]"),
    mastered = e.target.closest("[data-mastered]");
  if (open) openModal(Number(open.dataset.open));
  if (fav || mastered) {
    const key = fav ? "favorites" : "mastered";
    const idx = Number(
      (fav || mastered).dataset[fav ? "favorite" : "mastered"],
    );
    toggleNode(key, idx);
    // Restore keyboard focus after re-rendering, including when the filter removes this card.
    const selector = fav
      ? `[data-favorite="${idx}"]`
      : `[data-mastered="${idx}"]`;
    const target =
      $("cardsGrid").querySelector(selector) ||
      $("cardsGrid").querySelector(".card-open") ||
      $("clearFilters");
    target.focus({ preventScroll: true });
  }
});
$("searchInput").addEventListener("input", renderCards);
$("studyFilter").addEventListener("change", renderCards);
$("clearFilters").addEventListener("click", () => {
  $("searchInput").value = "";
  $("studyFilter").value = "all";
  activeCategory = "all";
  document
    .querySelectorAll("[data-category]")
    .forEach((btn) =>
      btn.setAttribute(
        "aria-pressed",
        String(btn.dataset.category === "all"),
      ),
    );
  renderCards();
  $("searchInput").focus();
});
document.addEventListener("keydown", (e) => {
  if (
    e.key === "/" &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    !$("nodeDialog").open &&
    !e.target.closest("input,textarea,select,[contenteditable=true]")
  ) {
    e.preventDefault();
    $("searchInput").focus();
  }
});

$("resetProgress").onclick = () => {
  if (!confirm("¿Borrar los favoritos y las marcas de esta biblioteca? El avance de los cursos se conserva.")) return;
  state.favorites = [];
  state.mastered = [];
  saveState();
  renderCards();
  toast("Se borraron los favoritos y las marcas.");
};
$("searchInput").value = (params.get("q") || "").slice(0,100);
renderCards();
updateStats();
const targetNode = nodes.findIndex(n => n.name === params.get("node"));
if (targetNode >= 0) {
  document.querySelector('[data-open="' + targetNode + '"]')?.focus();
  openModal(targetNode);
}
