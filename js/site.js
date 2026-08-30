/*
  ============================================
  site.js — shared behaviour for every page
  ============================================
  - Loads CSS
  - Vercel Analytics + Speed Insights
  - Preloader, mobile menu, scroll bar
  - Back-to-top button
  - Home page: highlight active section in nav
  ============================================
*/

import "../css/styles.css";
import { inject } from "@vercel/analytics";
import { injectSpeedInsights } from "@vercel/speed-insights";
import { bindIdentity } from "./render.js";
import meta from "../data/meta.json";
import contact from "../data/contact.json";

/* ----- Vercel tracking (production only) ----- */
inject();
injectSpeedInsights();

/* ----- Identity from /data (title, footer, profile links) ----- */
bindIdentity(meta, contact);

/* ----- Grab important elements ----- */
const page = document.body.dataset.page || "home";
const header = document.getElementById("site-header");
const progress = document.getElementById("scroll-progress");
const topBtn = document.getElementById("back-to-top");
const preloader = document.getElementById("preloader");
const menuBtn = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const burger1 = document.getElementById("burger-1");
const burger2 = document.getElementById("burger-2");

/* ----- Preloader ----- */
if (preloader) {
  const bar = document.getElementById("preloader-bar");
  let percent = 0;
  const timer = setInterval(function () {
    percent = Math.min(100, percent + Math.random() * 16 + 6);
    if (bar) bar.style.width = percent + "%";
    if (percent >= 100) {
      clearInterval(timer);
      setTimeout(function () {
        preloader.style.opacity = "0";
        preloader.style.transition = "opacity 0.55s ease";
        setTimeout(function () {
          preloader.remove();
        }, 560);
      }, 420);
    }
  }, 110);
}

/* ----- Mobile menu open / close ----- */
let menuOpen = false;

function setMenu(open) {
  menuOpen = open;
  if (mobileMenu) mobileMenu.classList.toggle("hidden", !open);
  document.body.classList.toggle("nav-open", open);
  if (menuBtn) {
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (burger1 && burger2) {
    if (open) {
      burger1.className =
        "absolute top-1.5 left-0 block h-0.5 w-5 rotate-45 rounded bg-[var(--color-ink)] transition-all duration-300";
      burger2.className =
        "absolute top-1.5 left-0 block h-0.5 w-5 -rotate-45 rounded bg-[var(--color-ink)] transition-all duration-300";
    } else {
      burger1.className =
        "absolute top-0 left-0 block h-0.5 w-5 rounded bg-[var(--color-ink)] transition-all duration-300";
      burger2.className =
        "absolute top-3 left-0 block h-0.5 w-5 rounded bg-[var(--color-ink)] transition-all duration-300";
    }
  }
}

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", function () {
    setMenu(!menuOpen);
  });

  /* Tapping any link inside the menu closes it (hash links on the
     home page don't reload the page, so it stayed open before) */
  mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  /* Tapping anywhere outside the open menu closes it too */
  document.addEventListener("click", function (event) {
    if (!menuOpen) return;
    if (mobileMenu.contains(event.target) || menuBtn.contains(event.target))
      return;
    setMenu(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menuOpen) setMenu(false);
  });

  window.addEventListener("resize", function () {
    if (menuOpen && window.matchMedia("(min-width: 1024px)").matches) {
      setMenu(false);
    }
  });
}

/* ----- Back to top ----- */
if (topBtn) {
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ----- Scroll: progress bar, sticky header, back-to-top ----- */
window.addEventListener(
  "scroll",
  function () {
    const y = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;

    if (progress) {
      progress.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    }

    if (header) {
      const desktopNav = document.getElementById("desktop-nav");
      if (y > 40) {
        header.classList.add("site-header--scrolled", "py-3");
        header.classList.remove("py-4", "sm:py-6");
        if (desktopNav) {
          desktopNav.classList.add("glass-nav");
          desktopNav.classList.remove("border-transparent");
        }
      } else {
        header.classList.remove("site-header--scrolled", "py-3");
        header.classList.add("py-4", "sm:py-6");
        if (desktopNav) {
          desktopNav.classList.remove("glass-nav");
          desktopNav.classList.add("border", "border-transparent");
        }
      }
    }

    if (topBtn) {
      topBtn.classList.toggle("hidden", y <= 280);
      topBtn.classList.toggle("grid", y > 280);
    }
  },
  { passive: true },
);

/* ----- Home page: highlight the section in view ----- */
function setHomeNavActive(sectionId) {
  const ids = ["home", "about", "skills", "experience"];

  document
    .querySelectorAll("#desktop-nav [data-nav-id]")
    .forEach(function (link) {
      const id = link.getAttribute("data-nav-id");
      if (ids.indexOf(id) === -1) return;
      link.classList.toggle("is-active", id === sectionId);
    });

  document
    .querySelectorAll("#mobile-menu [data-nav-id]")
    .forEach(function (link) {
      const id = link.getAttribute("data-nav-id");
      if (ids.indexOf(id) === -1) return;
      const active = id === sectionId;
      link.className =
        "rounded-lg px-4 py-3 text-sm font-medium transition " +
        (active
          ? "bg-[var(--color-navy)]/10 text-[var(--color-navy)]"
          : "text-[var(--color-muted)] hover:bg-white hover:text-[var(--color-navy)]");
    });

  document
    .querySelectorAll("#footer-nav [data-nav-id]")
    .forEach(function (link) {
      const id = link.getAttribute("data-nav-id");
      if (ids.indexOf(id) === -1) return;
      const active = id === sectionId;
      link.className =
        "text-[13px] transition " +
        (active
          ? "font-semibold text-[var(--color-gold)]"
          : "text-white/70 hover:text-white");
    });
}

if (page === "home") {
  const sectionIds = ["home", "about", "skills", "experience"];
  const observer = new IntersectionObserver(
    function (entries) {
      const visible = entries
        .filter(function (entry) {
          return entry.isIntersecting;
        })
        .sort(function (a, b) {
          return b.intersectionRatio - a.intersectionRatio;
        })[0];
      if (visible) setHomeNavActive(visible.target.id);
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: [0.05, 0.3, 0.6] },
  );

  sectionIds.forEach(function (id) {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  if (location.hash) {
    const id = location.hash.slice(1);
    setTimeout(function () {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 80);
  }
}
