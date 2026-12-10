/*
  HIDDEN DAVAO — INTERACTIONS
  Search, category filters, sorting, café detail dialog, favorites, and mobile nav.
*/

const cafeGrid = document.querySelector("#cafe-grid");
const searchInput = document.querySelector("#cafe-search");
const filterRow = document.querySelector("#filter-row");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const sortSelect = document.querySelector("#sort-select");
const savedPreview = document.querySelector("#saved-preview");
const navSavedCount = document.querySelector("#nav-saved-count");
const dialog = document.querySelector("#cafe-dialog");
const dialogContent = document.querySelector("#dialog-content");
const toast = document.querySelector("#toast");

const FAVORITES_KEY = "hiddenDavaoFavorites";
let activeFilter = "all";
let toastTimer;

function getSavedIds() {
  try {
    const stored = JSON.parse(localStorage.getItem(FAVORITES_KEY));
    return Array.isArray(stored) ? stored : [];
  } catch (error) {
    console.warn("Saved cafés could not be read:", error);
    return [];
  }
}

function saveIds(ids) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  updateSavedPreview();
  updateSavedCount();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

function createCafeCard(cafe) {
  const saved = getSavedIds().includes(cafe.id);
  const article = document.createElement("article");
  article.className = "cafe-card";

  article.innerHTML = `
    <div class="card-image-wrap">
      <img class="card-image" src="${cafe.image}" alt="${cafe.imageAlt}" loading="lazy">
      <span class="card-vibe">${cafe.vibe}</span>
      <button class="favorite-button ${saved ? "is-saved" : ""}" type="button"
        data-favorite="${cafe.id}" aria-label="${saved ? "Remove" : "Save"} ${cafe.name} ${saved ? "from" : "to"} favorites"
        aria-pressed="${saved}">${saved ? "♥" : "♡"}</button>
    </div>
    <div class="card-content">
      <div class="card-meta"><span>${cafe.area}, Davao</span><span class="tiny-flower">✿</span></div>
      <h3>${cafe.name}</h3>
      <p>${cafe.description}</p>
      <div class="card-bottom">
        <span class="card-price">${cafe.priceNote}</span>
        <button class="details-button" type="button" data-details="${cafe.id}">Explore café <span aria-hidden="true">↗</span></button>
      </div>
    </div>
  `;
  return article;
}

function getVisibleCafes() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = cafes.filter((cafe) => {
    const matchesFilter = activeFilter === "all" || cafe.tags.includes(activeFilter);
    const searchable = `${cafe.name} ${cafe.area} ${cafe.address} ${cafe.description} ${cafe.vibe}`.toLowerCase();
    return matchesFilter && searchable.includes(query);
  });

  if (sortSelect.value === "name") {
    visible.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortSelect.value === "area") {
    visible.sort((a, b) => a.area.localeCompare(b.area) || a.name.localeCompare(b.name));
  }
  return visible;
}

function renderCafes() {
  const visible = getVisibleCafes();
  cafeGrid.replaceChildren(...visible.map(createCafeCard));
  resultsCount.textContent = `Showing ${visible.length} of ${cafes.length} cafés`;
  emptyState.hidden = visible.length !== 0;
}

function updateSavedCount() {
  const count = getSavedIds().length;
  navSavedCount.textContent = count;
}

function updateSavedPreview() {
  const savedCafes = getSavedIds()
    .map((id) => cafes.find((cafe) => cafe.id === id))
    .filter(Boolean);

  if (savedCafes.length === 0) {
    savedPreview.innerHTML = `<span class="preview-heart">♡</span><p>Your saved cafés will appear here.</p>`;
    return;
  }

  savedPreview.innerHTML = savedCafes.slice(0, 3).map((cafe) => `
    <div class="saved-item">
      <span class="saved-item-icon">♡</span>
      <span>${cafe.name}</span>
      <small>${cafe.area}</small>
    </div>
  `).join("") + (savedCafes.length > 3 ? `<p class="more-saved">+ ${savedCafes.length - 3} more saved</p>` : "");
}

function toggleFavorite(id) {
  const saved = getSavedIds();
  const exists = saved.includes(id);
  const updated = exists ? saved.filter((savedId) => savedId !== id) : [...saved, id];
  saveIds(updated);
  renderCafes();
  const cafe = cafes.find((item) => item.id === id);
  showToast(exists ? `${cafe.name} removed from your list.` : `${cafe.name} saved for later!`);
}

function openCafeDetails(id) {
  const cafe = cafes.find((item) => item.id === id);
  if (!cafe) return;

  const saved = getSavedIds().includes(id);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cafe.mapsQuery)}`;
  dialogContent.innerHTML = `
    <img class="dialog-image" src="${cafe.image}" alt="${cafe.imageAlt}">
    <div class="dialog-body">
      <p class="eyebrow">${cafe.area.toUpperCase()} · DAVAO CITY</p>
      <h2 id="dialog-title">${cafe.name}</h2>
      <span class="dialog-vibe">${cafe.vibe}</span>
      <p class="dialog-description">${cafe.description}</p>
      <div class="detail-block"><span class="detail-label">ADDRESS</span><p>${cafe.address}</p></div>
      <div class="detail-block"><span class="detail-label">MENU & PRICES</span><p>${cafe.priceNote}. Please check directly with the café for updated information.</p></div>
      <div class="dialog-actions">
        <a class="button button-primary" href="${mapUrl}" target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a>
        <button class="button button-secondary" type="button" data-dialog-favorite="${cafe.id}">${saved ? "♥ Saved" : "♡ Save café"}</button>
      </div>
      <p class="detail-disclaimer">Directory details are provided as a starting point. Confirm current hours, menu, and branch information with the café before visiting. Photos are illustrative and may not depict the actual establishment.</p>
    </div>
  `;
  dialog.showModal();
}

searchInput.addEventListener("input", renderCafes);
sortSelect.addEventListener("change", renderCafes);

filterRow.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  filterRow.querySelectorAll(".filter-chip").forEach((chip) => {
    const selected = chip === button;
    chip.classList.toggle("active", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });
  renderCafes();
});

cafeGrid.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const detailsButton = event.target.closest("[data-details]");
  if (favoriteButton) toggleFavorite(favoriteButton.dataset.favorite);
  if (detailsButton) openCafeDetails(detailsButton.dataset.details);
});

dialogContent.addEventListener("click", (event) => {
  const button = event.target.closest("[data-dialog-favorite]");
  if (!button) return;
  const id = button.dataset.dialogFavorite;
  toggleFavorite(id);
  button.textContent = getSavedIds().includes(id) ? "♥ Saved" : "♡ Save café";
});

document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelector("#clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  activeFilter = "all";
  sortSelect.value = "featured";
  filterRow.querySelectorAll(".filter-chip").forEach((chip) => {
    const selected = chip.dataset.filter === "all";
    chip.classList.toggle("active", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });
  renderCafes();
});

const menuToggle = document.querySelector("#menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  primaryNav.classList.toggle("is-open", !expanded);
});
primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// Keyboard shortcut: press "/" to focus the café search (unless typing elsewhere).
document.addEventListener("keydown", (event) => {
  const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName);
  if (event.key === "/" && !typing) {
    event.preventDefault();
    searchInput.focus();
  }
});

renderCafes();
updateSavedPreview();
updateSavedCount();
