const stateKey = "automationhub.n8n.learning.v1";
let state = { favorites: [], mastered: [], solved: [], attempts: {} };
const validNames = new Set(nodes.map((n) => n.name));
const practice = Boolean($("view-quiz"));
function readSaved() {
  try {
    const value = JSON.parse(localStorage.getItem(stateKey));
    if (value && typeof value === "object" && !Array.isArray(value)) return value;
  } catch {
    $("storageNote").hidden = false;
  }
  return {};
}
function loadMarks(saved) {
  for (const key of ["favorites", "mastered"]) {
    state[key] = Array.isArray(saved[key])
      ? [...new Set(saved[key].filter((name) => validNames.has(name)))]
      : [];
  }
}
loadMarks(readSaved());
function saveState(part = "marks") {
  const saved = readSaved();
  if (part === "quiz") {
    saved.solved = state.solved;
    saved.attempts = state.attempts;
  } else {
    saved.favorites = state.favorites;
    saved.mastered = state.mastered;
  }
  try {
    localStorage.setItem(stateKey, JSON.stringify(saved));
  } catch {
    $("storageNote").hidden = false;
  }
  updateStats();
}
function updateStats() {
  if (practice) {
    $("quizCount").textContent = state.solved.length + "/" + questions.length;
  } else {
    $("nodeCount").textContent = nodes.length;
    $("masteredCount").textContent = state.mastered.length;
  }
}
let toastTimer;
function toast(message) {
  clearTimeout(toastTimer);
  $("toast").textContent = message;
  $("toast").hidden = false;
  toastTimer = setTimeout(() => {
    $("toast").hidden = true;
  }, 2600);
}
function toggleNode(key, index) {
  const name = nodes[index].name;
  state[key] = state[key].includes(name)
    ? state[key].filter((x) => x !== name)
    : [...state[key], name];
  saveState();
  if (!practice) renderCards();
  if ($("nodeDialog").open) renderModalActions();
}
let modalIndex = 0,
  modalReturnFocus;
function renderModalActions() {
  const n = nodes[modalIndex];
  for (const [key, id, label] of [
    ["favorites", "modalFavorite", "★ Favorito"],
    ["mastered", "modalMastered", "✓ Aprendido"],
  ]) {
    const active = state[key].includes(n.name);
    $(id).textContent = active
      ? label
      : key === "favorites"
        ? "☆ Guardar favorito"
        : "○ Marcar aprendido";
    $(id).setAttribute("aria-pressed", String(active));
  }
}
function openModal(index) {
  modalIndex = index;
  const n = nodes[index];
  modalReturnFocus = document.activeElement;
  $("modalIcon").innerHTML = nodeIcon(n.name);
  $("modalIcon").style.background = n.iconBg;
  $("modalName").textContent = n.name;
  $("modalCat").textContent = categories[n.cat];
  $("modalCat").style.color = catColors[n.cat];
  $("modalDesc").textContent = n.desc;
  $("modalOps").innerHTML = n.ops
    .map(
      (op) =>
        `<div class="op-item"><div class="op-name">${escapeHTML(op.name)}</div><p class="op-desc">${escapeHTML(op.desc)}</p></div>`,
    )
    .join("");
  $("modalTips").innerHTML = n.tips?.length
    ? '<span class="panel-title">TIPS Y BUENAS PRÁCTICAS</span>' +
      n.tips
        .map((t) => `<p class="tip-text">${escapeHTML(t)}</p>`)
        .join("")
    : "";
  if (practice) {
    $("modalExamples").hidden = !businessExamples.some((example) =>
      example.steps.some((step) => step.node === n.name),
    );
  }
  renderModalActions();
  $("nodeDialog").showModal();
  document.body.style.overflow = "hidden";
  $("nodeDialog").scrollTop = 0;
}
$("modalFavorite").addEventListener("click", () =>
  toggleNode("favorites", modalIndex),
);
$("modalMastered").addEventListener("click", () =>
  toggleNode("mastered", modalIndex),
);
$("closeModal").addEventListener("click", () => $("nodeDialog").close());
$("nodeDialog").addEventListener("click", (e) => {
  const rect = $("nodeDialog").getBoundingClientRect();
  if (
    e.target === $("nodeDialog") &&
    (e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom)
  )
    $("nodeDialog").close();
});
$("nodeDialog").addEventListener("close", () => {
  document.body.style.overflow = "";
  if (modalReturnFocus?.isConnected)
    modalReturnFocus.focus({ preventScroll: true });
  else if (!practice)
    (
      $("cardsGrid").querySelector(`[data-open="${modalIndex}"]`) ||
      $("searchInput")
    ).focus({ preventScroll: true });
});
