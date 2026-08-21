/*
  ============================================
  home.js — typewriter effect on the hero
  ============================================
  Cycles through the role titles under the name.
  Only used on pages/index.html
  Uses textContent (safer than innerHTML).
  ============================================
*/

import "./site.js";
import {
  renderHero,
  renderAbout,
  renderSkills,
  renderExperience,
  renderContactCta,
} from "./render.js";
import hero from "../data/hero.json";
import about from "../data/about.json";
import skills from "../data/skills.json";
import experience from "../data/experience.json";
import contact from "../data/contact.json";

/* ----- Build home sections from /data ----- */
renderHero(hero, contact);
renderAbout(about);
renderSkills(skills);
renderExperience(experience);
renderContactCta(contact);

const roles = hero.roles;

const el = document.getElementById("typewriter");

if (el) {
  let index = 0;
  let text = "";
  let deleting = false;

  const cursor = document.createElement("span");
  cursor.className =
    "ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-pulse bg-[var(--color-gold)]";
  cursor.setAttribute("aria-hidden", "true");

  const label = document.createElement("span");

  el.replaceChildren(label, cursor);

  function tick() {
    const word = roles[index];
    const doneTyping = !deleting && text === word;
    const doneDeleting = deleting && text === "";
    const delay = doneTyping ? 1900 : deleting ? 32 : 62;

    setTimeout(function () {
      if (doneTyping) {
        deleting = true;
      } else if (doneDeleting) {
        deleting = false;
        index = (index + 1) % roles.length;
      } else if (deleting) {
        text = word.slice(0, text.length - 1);
      } else {
        text = word.slice(0, text.length + 1);
      }

      label.textContent = text;
      tick();
    }, delay);
  }

  tick();
}
