(function () {
  "use strict";

  /* Mobile nav toggle */
  const mobileNavToggleBtn = document.querySelector(".mobile-nav-toggle");

  function mobileNavToggle() {
    document.querySelector("body").classList.toggle("mobile-nav-active");
    mobileNavToggleBtn.classList.toggle("bi-list");
    mobileNavToggleBtn.classList.toggle("bi-x");
  }

  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener("click", mobileNavToggle);
  }

  document.querySelectorAll("#lab-navmenu a").forEach((navLink) => {
    navLink.addEventListener("click", () => {
      if (document.querySelector(".mobile-nav-active")) {
        mobileNavToggle();
      }
    });
  });

  /* Dropdown toggle on mobile */
  document.querySelectorAll(".lab-navmenu .toggle-dropdown").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      this.parentNode.classList.toggle("active");
      this.parentNode.nextElementSibling.classList.toggle("dropdown-active");
      e.stopImmediatePropagation();
    });
  });

  /* Header turns solid after scrolling (home hero) */
  const labHeader = document.querySelector(".lab-header");
  function toggleHeaderScrolled() {
    if (labHeader) labHeader.classList.toggle("header-scrolled", window.scrollY > 40);
  }
  toggleHeaderScrolled();
  document.addEventListener("scroll", toggleHeaderScrolled, { passive: true });

  /* Recent publications carousel (home) */
  document.querySelectorAll(".pub-carousel").forEach((carousel) => {
    const slides = carousel.querySelectorAll(".pub-slide");
    const dotsBox = carousel.querySelector(".pub-carousel-dots");
    if (slides.length < 2) return;
    let index = 0;
    let timer = null;
    const dots = Array.from(slides, (_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "Show publication " + (i + 1));
      dot.addEventListener("click", () => { show(i); restart(); });
      dotsBox.appendChild(dot);
      return dot;
    });
    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, n) => s.classList.toggle("is-active", n === index));
      dots.forEach((d, n) => d.classList.toggle("is-active", n === index));
    }
    function stop() { clearInterval(timer); timer = null; }
    function restart() {
      stop();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      timer = setInterval(() => show(index + 1), 5000);
    }
    carousel.querySelector(".prev").addEventListener("click", () => { show(index - 1); restart(); });
    carousel.querySelector(".next").addEventListener("click", () => { show(index + 1); restart(); });
    carousel.addEventListener("mouseenter", stop);
    carousel.addEventListener("mouseleave", restart);
    show(0);
    restart();
  });

  /* Scroll top button */
  const scrollTopBtn = document.querySelector(".scroll-top-btn");

  function toggleScrollTop() {
    if (scrollTopBtn) {
      window.scrollY > 100
        ? scrollTopBtn.classList.add("active")
        : scrollTopBtn.classList.remove("active");
    }
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    window.addEventListener("load", toggleScrollTop);
    document.addEventListener("scroll", toggleScrollTop);
  }

  /* Scroll animations: the library is only loaded on pages with scroll_animations: true */
  window.addEventListener("load", () => {
    if (typeof AOS !== "undefined") AOS.init({ duration: 600, easing: "ease-in-out", once: true, mirror: false });
  });

  /* News expand/collapse */
  const newsToggleBtn = document.querySelector("#news-toggle-btn");
  const newsList = document.querySelector(".news-list");
  const NEWS_MIN_ITEMS = 6;
  let newsExpanded = true;

  function newsToggle() {
    if (!newsToggleBtn || !newsList) return;

    const rows = newsList.children;

    if (rows.length <= NEWS_MIN_ITEMS) {
      newsToggleBtn.style.display = "none";
      return;
    }

    newsExpanded = !newsExpanded;
    newsToggleBtn.textContent = newsExpanded ? "Show Less" : "Show More";
    for (let i = NEWS_MIN_ITEMS; i < rows.length; i++) {
      rows[i].style.display = newsExpanded ? "" : "none";
    }

    if (typeof AOS !== "undefined") AOS.refresh();
  }

  newsToggle();
  if (newsToggleBtn) {
    newsToggleBtn.addEventListener("click", newsToggle);
  }
})();

/* ============================================================
   Dark mode toggle (preference is remembered in localStorage)
============================================================ */
(function () {
  const btns = document.querySelectorAll('.theme-toggle');
  if (!btns.length) return;
  const root = document.documentElement;
  const sync = () => btns.forEach((b) => b.setAttribute('aria-pressed', root.getAttribute('data-theme') === 'dark'));
  btns.forEach((btn) => btn.addEventListener('click', () => {
    const dark = root.getAttribute('data-theme') !== 'dark';
    if (dark) root.setAttribute('data-theme', 'dark'); else root.removeAttribute('data-theme');
    try { localStorage.setItem('lab-theme', dark ? 'dark' : 'light'); } catch (e) {}
    sync();
  }));
  sync();
})();

/* ============================================================
   Easter egg: dark mode only, click the hotspot on a .has-egg member photo
============================================================ */
document.querySelectorAll('.team-member.has-egg').forEach((card) => {
  const spot = card.querySelector('.egg-hotspot');
  if (!spot) return;
  spot.addEventListener('click', () => {
    if (document.documentElement.getAttribute('data-theme') !== 'dark') return;
    card.classList.toggle('egg-on');
  });
});
