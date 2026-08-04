/*
  ============================================
  home.js — typewriter effect on the hero
  ============================================
  Cycles through the role titles under the name.
  Only used on pages/index.html
  ============================================
*/

const roles = [
  'Computer Science Student @ UET Lahore',
  'Full Stack Engineer',
  'Cybersecurity Enthusiast',
  'C++ / C# / Node.js Developer',
]

const el = document.getElementById('typewriter')

if (el) {
  let index = 0
  let text = ''
  let deleting = false

  function tick() {
    const word = roles[index]
    const doneTyping = !deleting && text === word
    const doneDeleting = deleting && text === ''
    const delay = doneTyping ? 1900 : deleting ? 32 : 62

    setTimeout(function () {
      if (doneTyping) {
        deleting = true
      } else if (doneDeleting) {
        deleting = false
        index = (index + 1) % roles.length
      } else if (deleting) {
        text = word.slice(0, text.length - 1)
      } else {
        text = word.slice(0, text.length + 1)
      }

      el.innerHTML =
        text +
        '<span class="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-pulse bg-[var(--color-gold)]"></span>'
      tick()
    }, delay)
  }

  tick()
}
