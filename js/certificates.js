/*
  ============================================
  certificates.js — filter the certificate cards
  ============================================
  Buttons have data-filter="All" / "Coursera" / etc.
  Cards have data-category="Coursera" / etc.
  ============================================
*/

import './site.js'

const filterButtons = document.querySelectorAll('#cert-filters [data-filter]')
const cards = document.querySelectorAll('.cert-card')

const activeClasses =
  'relative shrink-0 rounded-md px-3 py-2 text-[11px] font-medium transition sm:px-5 sm:py-2.5 sm:text-[13px] bg-[var(--color-royal)]/8 text-[var(--color-ink)] ring-1 ring-[var(--color-royal)]/25'

const idleClasses =
  'relative shrink-0 rounded-md px-3 py-2 text-[11px] font-medium transition sm:px-5 sm:py-2.5 sm:text-[13px] border border-[var(--color-line)] bg-white text-[var(--color-muted)]'

function setFilter(filter) {
  // Update which button looks selected
  filterButtons.forEach(function (btn) {
    const isActive = btn.getAttribute('data-filter') === filter
    btn.className = isActive ? activeClasses : idleClasses
  })

  // Show or hide each card
  cards.forEach(function (card) {
    const match = filter === 'All' || card.getAttribute('data-category') === filter
    card.classList.toggle('hidden', !match)
  })
}

filterButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    setFilter(btn.getAttribute('data-filter'))
  })
})
