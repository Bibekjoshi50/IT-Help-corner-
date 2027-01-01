const guides = [
  {
    id: 1,
    title: "Fix Slow Wi-Fi on Windows 11",
    category: "windows",
    readTime: "4 min read",
    summary: "Quickly diagnose background downloads, update network drivers, and flush your DNS cache.",
    steps: [
      "Open Task Manager (Ctrl + Shift + Esc) and check if an app is using all bandwidth.",
      "Open Command Prompt as Administrator and run: ipconfig /flushdns.",
      "Restart your network adapter in Device Manager.",
      "Switch to a 5 GHz Wi-Fi band if your router supports it."
    ]
  },
  {
    id: 2,
    title: "Set Up Faster DNS (Cloudflare / Google)",
    category: "networking",
    readTime: "3 min read",
    summary: "Improve page load times and fix intermittent 'DNS server not responding' errors.",
    steps: [
      "Open Settings > Network & Internet > Wi-Fi > Hardware properties.",
      "Click Edit next to DNS server assignment and choose Manual.",
      "Enable IPv4 and set Preferred DNS to 1.1.1.1 and Alternate to 8.8.8.8.",
      "Save your changes and reconnect to Wi-Fi."
    ]
  },
  {
    id: 3,
    title: "Printer Offline? 5-Minute Fix",
    category: "hardware",
    readTime: "5 min read",
    summary: "Get your USB or wireless printer back online without reinstalling everything.",
    steps: [
      "Make sure the printer and PC are connected to the same Wi-Fi network.",
      "Open Services, find 'Print Spooler', and click Restart.",
      "In Printers & Scanners, uncheck 'Use Printer Offline' if enabled.",
      "Print a test page to confirm the connection."
    ]
  },
  {
    id: 4,
    title: "Deploy a Static Site on GitHub Pages",
    category: "coding",
    readTime: "4 min read",
    summary: "Publish your HTML, CSS, and JavaScript project live in minutes for free.",
    steps: [
      "Push your index.html, styles.css, and script.js files to a GitHub repository.",
      "Open your repository Settings and go to Pages in the left sidebar.",
      "Under Build and deployment, select the 'main' branch and '/ (root)' folder.",
      "Save and wait a minute for your live URL to appear."
    ]
  },
  {
    id: 5,
    title: "Speed Up a Sluggish Laptop",
    category: "windows",
    readTime: "6 min read",
    summary: "Trim startup apps, clear temporary files, and free up drive space safely.",
    steps: [
      "Disable unnecessary startup apps in Task Manager > Startup apps.",
      "Run Storage Sense or Disk Cleanup to remove temporary files.",
      "Check for pending Windows Updates and restart.",
      "Ensure at least 15–20% of your SSD remains free."
    ]
  },
  {
    id: 6,
    title: "Share Files Between Two PCs on LAN",
    category: "networking",
    readTime: "5 min read",
    summary: "Transfer large files over your local Wi-Fi or Ethernet without USB drives.",
    steps: [
      "Turn on Network Discovery and File Sharing in Advanced sharing settings.",
      "Right-click the folder you want to share > Properties > Sharing > Share.",
      "On the second PC, open File Explorer and type \\\\PC-NAME in the address bar.",
      "Copy your files directly over the local network."
    ]
  }
];

let activeCategory = "all";
let searchQuery = "";

const guidesGrid = document.getElementById("guidesGrid");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const filterPills = document.getElementById("filterPills");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

// Render guides
function renderGuides() {
  const filtered = guides.filter((guide) => {
    const matchesCategory = activeCategory === "all" || guide.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      guide.title.toLowerCase().includes(q) ||
      guide.summary.toLowerCase().includes(q) ||
      guide.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  guidesGrid.innerHTML = "";
  resultsCount.textContent =
    filtered.length === guides.length
      ? `Showing all ${guides.length} guides`
      : `Showing ${filtered.length} of ${guides.length} guides`;

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  filtered.forEach((guide) => {
    const card = document.createElement("article");
    card.className = "card guide-card";
    card.innerHTML = `
      <div>
        <span class="tag">${guide.category}</span>
        <h3>${guide.title}</h3>
        <p>${guide.summary}</p>
      </div>
      <div class="guide-meta">
        <span>${guide.readTime}</span>
        <span>View steps →</span>
      </div>
    `;
    card.addEventListener("click", () => openModal(guide));
    guidesGrid.appendChild(card);
  });
}

// Search & Filter Events
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  clearSearch.classList.toggle("hidden", !searchQuery);
  renderGuides();
});

clearSearch.addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  clearSearch.classList.add("hidden");
  renderGuides();
});

filterPills.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-pill");
  if (!btn) return;
  document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.category;
  renderGuides();
});

resetFiltersBtn.addEventListener("click", () => {
  activeCategory = "all";
  searchQuery = "";
  searchInput.value = "";
  clearSearch.classList.add("hidden");
  document.querySelectorAll(".filter-pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.category === "all");
  });
  renderGuides();
});

// Modal
const guideModal = document.getElementById("guideModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalSteps = document.getElementById("modalSteps");

function openModal(guide) {
  modalCategory.textContent = guide.category;
  modalTitle.textContent = guide.title;
  modalSummary.textContent = guide.summary;
  modalSteps.innerHTML = guide.steps.map((step) => `<li>${step}</li>`).join("");
  guideModal.classList.remove("hidden");
}

function closeModal() {
  guideModal.classList.add("hidden");
}

document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// FAQ Accordion
document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.parentElement;
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".accordion-item").forEach((el) => {
      el.classList.remove("open");
      el.querySelector(".accordion-icon").textContent = "+";
    });
    if (!isOpen) {
      item.classList.add("open");
      trigger.querySelector(".accordion-icon").textContent = "−";
    }
  });
});

// Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("it-help-theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("it-help-theme", isDark ? "dark" : "light");
});

// Mobile Menu
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");
mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Toast & Form Submission
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 3500);
}

document.getElementById("supportForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim() || "there";
  e.target.reset();
  showToast(`Thanks, ${name}! Your question has been received.`);
});

// Footer Year & Initial Render
document.getElementById("year").textContent = new Date().getFullYear();
renderGuides();
