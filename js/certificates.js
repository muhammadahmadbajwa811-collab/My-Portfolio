/*
  ============================================
  certificates.js — certificate gallery
  ============================================
  Renders cards from /data/certificates.json,
  then wires the category filter buttons.
  Buttons have data-filter="All" / "Coursera" / etc.
  Cards have data-category="Coursera" / etc.
  ============================================
*/

import "./site.js";
import { renderCertificates, FILTER_ACTIVE, FILTER_IDLE } from "./render.js";
import certs from "../data/certificates.json";

renderCertificates(certs);

const filterButtons = document.querySelectorAll("#cert-filters [data-filter]");
const cards = document.querySelectorAll(".cert-card");

function setFilter(filter) {
  // Update which button looks selected
  filterButtons.forEach(function (btn) {
    const isActive = btn.getAttribute("data-filter") === filter;
    btn.className = isActive ? FILTER_ACTIVE : FILTER_IDLE;
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  // Show or hide each card
  cards.forEach(function (card) {
    const match =
      filter === "All" || card.getAttribute("data-category") === filter;
    card.classList.toggle("hidden", !match);
  });
}

filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    setFilter(btn.getAttribute("data-filter"));
  });
});
