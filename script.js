// 1. Page Loader Handler
window.addEventListener("load", () => {
  const loader = document.getElementById("pageLoader");
  if (loader) {
    setTimeout(() => {
      loader.classList.add("hidden");
    }, 300);
  }
});

// 2. Translate button ygy
const langToggle = document.getElementById("langToggle");
const langText = document.getElementById("langText");
let currentLang = "id"; // Default bahasa Indonesia

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "id" ? "en" : "id";
  langText.textContent = currentLang === "id" ? "EN" : "ID";

  // Nah ini fitur translate nya dari atribut data-id dan data-en
  document.querySelectorAll("[data-id][data-en]").forEach((el) => {
    if (
      el.tagName.toLowerCase() === "input" ||
      el.tagName.toLowerCase() === "textarea"
    ) {
      return;
    }

    if (currentLang === "en") {
      el.textContent = el.getAttribute("data-en");
    } else {
      el.textContent = el.getAttribute("data-id");
    }
  });

  // Buat placeholder input form kalo ada
  document
    .querySelectorAll("input[data-en], textarea[data-en]")
    .forEach((el) => {
      if (currentLang === "en") {
        el.placeholder = el.getAttribute("data-en");
      } else {
        el.placeholder = el.getAttribute("data-id");
      }
    });
});

// 3. THEME SWITCHER
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const savedTheme = localStorage.getItem("raffa-theme");

// Mode awal di dark
if (savedTheme) {
  document.documentElement.dataset.theme = savedTheme;
} else {
  document.documentElement.dataset.theme = "dark";
}
updateThemeIcon();

themeToggle.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("raffa-theme", nextTheme);
  updateThemeIcon();
});

function updateThemeIcon() {
  themeIcon.textContent =
    document.documentElement.dataset.theme === "dark" ? "☀" : "☾";
}

// 4. TOGGLE MENU NAVIGASI UNTUK MOBILE(hamburger menu)
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 5. SCROLL REVEAL ANIMATION BUAT ELEMEN DENGAN KELAS "reveal"
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document
  .querySelectorAll(".reveal")
  .forEach((element) => revealObserver.observe(element));

// 6. INDIKATOR GARIS PROGRES SCROLL DI ATAS BIAR KEREN
const progressBar = document.getElementById("scrollProgress");
window.addEventListener(
  "scroll",
  () => {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  },
  { passive: true },
);

// 6. CONTACT FORM HANDLER

// PENGATURAN EMAIL TUJUAN
const GMAIL_TUJUAN = "zafirjaa83@gmail.com";

const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const displayEmail = document.getElementById("displayEmail");

// Sinkronkan teks email di halaman
if (displayEmail) {
  displayEmail.textContent = `${GMAIL_TUJUAN} ↗`;
  displayEmail.href = `mailto:${GMAIL_TUJUAN}`;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  const subject = encodeURIComponent(`Pesan Portfolio dari ${name}`);
  const body = encodeURIComponent(
    `Halo Raffa,

Nama: ${name}
Email Pengirim: ${email}

Isi Pesan:
${message}`,
  );

  // Buka Gmail Web Compose di new tab
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    GMAIL_TUJUAN,
  )}&su=${subject}&body=${body}`;

  formNote.textContent =
    "Membuka jendela Gmail dengan pesan yang sudah terisi otomatis...";
  window.open(gmailComposeUrl, "_blank", "noopener,noreferrer");
});

// ==========================================================================
// 8. INTERACTIVE PROJECTS FILTER, SEARCH, & ACCORDION DETAIL
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("projectSearch");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const noResultsEl = document.getElementById("noResults");

  let currentCategory = "all";
  let searchQuery = "";

  // Fungsi Filter & Search Utama
  function filterAndSearchProjects() {
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      const title = card.getAttribute("data-title") || "";
      const description =
        card.querySelector(".project-info p")?.textContent.toLowerCase() || "";

      const matchesCategory =
        currentCategory === "all" || category === currentCategory;
      const matchesSearch =
        title.includes(searchQuery) || description.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.style.display = "flex";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (noResultsEl) {
      noResultsEl.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  // Event Listener untuk Tombol Filter Kategori
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.getAttribute("data-filter");
      filterAndSearchProjects();
    });
  });

  // Event Listener untuk Kolom Search
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterAndSearchProjects();
    });
  }

  // Event Listener untuk Toggle Detail Proyek (Accordion Buka-Tutup) dengan Support Multi-Bahasa
  const detailButtons = document.querySelectorAll(".toggle-detail-btn");
  detailButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".project-card");
      const detailContent = card.querySelector(".project-detail-content");
      const textSpan = btn.querySelector(".btn-text-state");
      const isExpanded = btn.getAttribute("aria-expanded") === "true";

      // Toggle state
      btn.setAttribute("aria-expanded", !isExpanded);
      detailContent.classList.toggle("show");

      // Mendapatkan bahasa aktif (id / en) dari script utama portfolio
      const activeLang =
        typeof currentLang !== "undefined" ? currentLang : "id";

      if (!isExpanded) {
        // Saat dibuka
        textSpan.setAttribute("data-id", "Tutup detail -");
        textSpan.setAttribute("data-en", "Close details -");
        textSpan.textContent =
          activeLang === "en" ? "Close details -" : "Tutup detail -";
      } else {
        // Saat ditutup
        textSpan.setAttribute("data-id", "Detail proyek +");
        textSpan.setAttribute("data-en", "Project details +");
        textSpan.textContent =
          activeLang === "en" ? "Project details +" : "Detail proyek +";
      }
    });
  });
});

// 8. year footer otomatis
document.getElementById("year").textContent = new Date().getFullYear();
