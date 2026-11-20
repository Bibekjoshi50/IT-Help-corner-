const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.getElementById("year").textContent = new Date().getFullYear();

const chips = [...document.querySelectorAll(".filter-chip")];
const cards = [...document.querySelectorAll(".article-card")];
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
let activeFilter = "All";

function updateArticles() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const categoryMatch = activeFilter === "All" || card.dataset.category === activeFilter;
    const text = (card.dataset.search + " " + card.innerText).toLowerCase();
    const searchMatch = !query || text.includes(query);
    const show = categoryMatch && searchMatch;
    card.classList.toggle("hidden", !show);
    if (show) visible++;
  });
  emptyState.hidden = visible !== 0;
}
chips.forEach(chip => chip.addEventListener("click", () => {
  activeFilter = chip.dataset.filter;
  chips.forEach(item => item.classList.toggle("selected", item === chip));
  updateArticles();
}));
document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  updateArticles();
  document.getElementById("latest").scrollIntoView({behavior:"smooth"});
});
searchInput.addEventListener("input", updateArticles);
document.querySelectorAll(".category-card").forEach(card => card.addEventListener("click", () => {
  activeFilter = card.dataset.filter;
  chips.forEach(item => item.classList.toggle("selected", item.dataset.filter === activeFilter));
  updateArticles();
}));
