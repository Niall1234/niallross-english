// Update footer year automatically
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Filter focus area cards by category
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    cards.forEach((card) => {
      const matches =
        selectedFilter === "all" || card.dataset.category === selectedFilter;
      card.classList.toggle("hidden", !matches);
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // If we are on GitHub Pages subfolder (/niallross-english/) vs local root
  const isGitHubPages = window.location.pathname.startsWith("/niallross-english");
  const basePath = isGitHubPages ? "/niallross-english/" : "/";

  const headerContainer = document.getElementById("site-header");
  if (headerContainer) {
    // Fetch header using absolute root path
    fetch(`${basePath}components/header.html`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((data) => {
        headerContainer.innerHTML = data;

        // Highlight active link matching current URL
        const currentPath = window.location.pathname;
        const navLinks = headerContainer.querySelectorAll("nav a");

        navLinks.forEach((link) => {
          const href = link.getAttribute("href");
          if (href === "about" || href === "about/" || href.includes("about")) {
            if (currentPath.includes("/about")) {
              link.classList.add("active");
            }
          } else if (href === "index.html" || href === "/" || href === "") {
            if (currentPath.endsWith("/") && !currentPath.includes("/about")) {
              link.classList.add("active");
            }
          }
        });
      })
      .catch((err) => console.error("Header fetch error:", err));
  }
  const pageKey = document.body.dataset.page; // 'home' or 'about'

  fetch(`${basePath}assets/content.json`)
    .then((response) => response.json())
    .then((data) => {
      if (!pageKey || !data[pageKey]) return;

      const pageData = data[pageKey];
      if (pageData.hero) {
        const eyebrowEl = document.getElementById("hero-eyebrow");
        const headingEl = document.getElementById("hero-heading");
        const leadEl = document.getElementById("hero-lead");
        const testimonialQuote1El = document.getElementById("quote1");
        const testimonialQuote2El = document.getElementById("quote2");
        const testimonialQuote3El = document.getElementById("quote3");  

        // populate all areas if they exist in the JSON and on the page
        if (eyebrowEl && pageData.hero.eyebrow) eyebrowEl.textContent = pageData.hero.eyebrow;
        if (headingEl && pageData.hero.heading) headingEl.textContent = pageData.hero.heading;
        if (leadEl && pageData.hero.lead) leadEl.textContent = pageData.hero.lead;
        if (testimonialQuote1El && pageData.testimonials.quote1) testimonialQuote1El.textContent = pageData.testimonials.quote1;
        if (testimonialQuote2El && pageData.testimonials.quote2) testimonialQuote2El.textContent = pageData.testimonials.quote2;
        if (testimonialQuote3El && pageData.testimonials.quote3) testimonialQuote3El.textContent = pageData.testimonials.quote3;
      }

      // Populate Focus Areas if on the home page
      const grid = document.querySelector(".grid");
      if (grid && pageData.focusAreas) {
        grid.innerHTML = pageData.focusAreas
          .map(
            (item) => `
          <article class="card" data-category="${item.category}">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </article>
        `
          )
          .join("");
      }
    })
    .catch((err) => console.error("Error loading content.json:", err));
});
