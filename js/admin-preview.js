/*
  ============================================
  admin-preview.js — Admin Studio live previews
  ============================================
  One preview builder per content section.

  Card-shaped sections reuse the exact build*
  helpers that js/render.js uses on the live pages,
  so a preview can never drift from the real thing.

  Only the three sections with no JS-built markup of
  their own are composed here — the hero layout, the
  contact CTA panel, and the browser-tab / search
  result metadata — and they use the site's own CSS
  classes so they still look like the real page.

  All text goes in with textContent (safe DOM).
  ============================================
*/

import {
  el,
  arrow,
  buildHeroNameLines,
  buildHeroIntroNodes,
  buildHeroStat,
  buildMarqueeChip,
  buildAboutParagraph,
  buildEducationCard,
  buildSkillGroupCard,
  buildExperienceCard,
  buildProjectCard,
  buildCertCard,
  projectUrl,
} from "./render.js";
import { buildProjectDetail } from "./project-detail.js";

/* small shared caption inside a preview */
function subLabel(text) {
  return el("p", "admin-preview-label", text);
}

/* ============================================
   Hero
   ============================================ */

export function previewHero(hero, contact) {
  const outer = el("div", "grid gap-5");
  const wrap = el(
    "div",
    "grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center",
  );

  const left = el("div", "min-w-0");

  const eyebrow = el("span", "eyebrow");
  eyebrow.appendChild(el("span", "eyebrow-dot"));
  eyebrow.appendChild(document.createTextNode(hero.eyebrow));
  left.appendChild(eyebrow);

  left.appendChild(
    el(
      "p",
      "mt-6 font-mono text-sm font-medium tracking-wide text-[var(--color-navy)]",
      hero.greeting,
    ),
  );

  const name = el("h1", "heading-xl mt-2 text-[clamp(2rem,5vw,3.4rem)]");
  name.replaceChildren.apply(name, buildHeroNameLines(hero.nameLines));
  left.appendChild(name);

  /* The typewriter animation itself lives on the real page — show the
     first role with the cursor, then list the ones it cycles through. */
  const roleLine = el(
    "div",
    "mt-4 text-lg font-medium text-[var(--color-ink)] sm:text-xl",
  );
  roleLine.appendChild(el("span", "text-[var(--color-gold-deep)]", "> "));
  roleLine.appendChild(el("span", null, hero.roles[0] || ""));
  roleLine.appendChild(
    el(
      "span",
      "ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-pulse bg-[var(--color-gold)]",
    ),
  );
  left.appendChild(roleLine);

  if (hero.roles.length > 1) {
    left.appendChild(
      el(
        "p",
        "mt-2 font-mono text-[10px] tracking-[0.1em] text-[var(--color-muted)]",
        "then cycles → " + hero.roles.slice(1).join(" · "),
      ),
    );
  }

  const intro = el(
    "p",
    "mt-5 max-w-xl text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg",
  );
  intro.replaceChildren.apply(intro, buildHeroIntroNodes(hero.intro));
  left.appendChild(intro);

  const ctas = el("div", "mt-7 flex flex-wrap items-center gap-3");
  const primary = el("a", "btn-primary");
  primary.href = hero.ctas.primary.href;
  primary.appendChild(document.createTextNode(hero.ctas.primary.label + " "));
  primary.appendChild(arrow());
  ctas.appendChild(primary);

  const linked = el("a", "btn-ghost", hero.ctas.linkedin.label);
  linked.href = hero.ctas.linkedin.href || contact.linkedin;
  ctas.appendChild(linked);

  const resume = el("a", "btn-ghost", hero.ctas.resume.label);
  resume.href = hero.ctas.resume.href;
  ctas.appendChild(resume);
  left.appendChild(ctas);

  const stats = el("dl", "mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4");
  hero.stats.forEach(function (stat) {
    stats.appendChild(buildHeroStat(stat));
  });
  left.appendChild(stats);
  wrap.appendChild(left);

  /* portrait card */
  const right = el(
    "div",
    "mx-auto w-full max-w-[16rem] lg:mx-0 lg:justify-self-end",
  );
  const frame = el("div", "portrait-frame relative aspect-[4/5] w-full");
  const img = el("img", "h-full w-full object-cover object-top");
  img.src = hero.portrait.image;
  img.alt = hero.portrait.alt;
  frame.appendChild(img);
  frame.appendChild(
    el(
      "div",
      "absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/85 via-[var(--color-ink)]/15 to-transparent",
    ),
  );
  const caption = el("div", "absolute inset-x-0 bottom-0 z-[2] p-4 sm:p-5");
  caption.appendChild(
    el(
      "p",
      "font-mono text-[10px] tracking-[0.2em] text-white/80 uppercase",
      hero.portrait.location,
    ),
  );
  caption.appendChild(
    el(
      "p",
      "font-display mt-1 text-lg font-bold text-white",
      hero.portrait.name,
    ),
  );
  caption.appendChild(el("p", "text-sm text-white/75", hero.portrait.caption));
  frame.appendChild(caption);
  right.appendChild(frame);
  wrap.appendChild(right);

  outer.appendChild(wrap);

  /* scrolling skill ticker — shown static so it can be read */
  const strip = el(
    "div",
    "overflow-x-auto border-y border-[var(--color-line)] bg-white/40 py-3",
  );
  const track = el("div", "flex w-max gap-8 whitespace-nowrap");
  hero.marquee.forEach(function (item) {
    track.appendChild(buildMarqueeChip(item));
  });
  strip.appendChild(track);
  outer.appendChild(strip);

  return outer;
}

/* ============================================
   About & Education
   ============================================ */

export function previewAbout(about) {
  const wrap = el("div", "grid gap-5");

  if (about.paragraphs.length) {
    const paragraphs = el("div", "grid gap-4");
    about.paragraphs.forEach(function (text) {
      paragraphs.appendChild(buildAboutParagraph(text));
    });
    wrap.appendChild(paragraphs);
  }

  if (about.education.length) {
    const block = el("div");
    block.appendChild(subLabel("Education cards"));
    const cards = el("div", "grid gap-5");
    about.education.forEach(function (edu) {
      cards.appendChild(buildEducationCard(edu));
    });
    block.appendChild(cards);
    wrap.appendChild(block);
  }

  return wrap;
}

/* ============================================
   Skills
   ============================================ */

export function previewSkills(skills) {
  const grid = el("div", "grid gap-5 lg:grid-cols-2");
  skills.groups.forEach(function (group) {
    grid.appendChild(buildSkillGroupCard(group));
  });
  return grid;
}

/* ============================================
   Experience
   ============================================ */

export function previewExperience(experience) {
  const wrap = el("div", "grid gap-5 border-l border-[var(--color-line)] pl-7");
  experience.items.forEach(function (job) {
    const row = el("div", "relative");
    const dot = el(
      "span",
      "absolute top-8 -left-[calc(1.75rem+9px)] grid h-[19px] w-[19px] place-items-center rounded-full border-2 border-[var(--color-paper)] bg-[var(--color-navy)]",
    );
    dot.appendChild(
      el("span", "h-1.5 w-1.5 rounded-full bg-[var(--color-gold)]"),
    );
    row.appendChild(dot);
    row.appendChild(buildExperienceCard(job));
    wrap.appendChild(row);
  });
  return wrap;
}

/* ============================================
   Projects / Certificates
   ============================================ */

/*
  The panel edits the gallery card and the whole detail page in one
  place, so preview both — the detail comes straight from the live
  renderer, which is what the real page runs.
*/
export function previewProject(project) {
  const wrap = el("div", "grid gap-6");

  const cardBlock = el("div");
  cardBlock.appendChild(subLabel("Gallery card"));
  const cardWrap = el("div", "mx-auto max-w-md");
  cardWrap.appendChild(buildProjectCard(project));
  cardBlock.appendChild(cardWrap);
  wrap.appendChild(cardBlock);

  const detailBlock = el("div");
  detailBlock.appendChild(subLabel("Detail page — " + projectUrl(project)));
  detailBlock.appendChild(buildProjectDetail(project));
  wrap.appendChild(detailBlock);

  return wrap;
}

export function previewCertificate(cert) {
  return buildCertCard(cert);
}

/* ============================================
   Contact
   ============================================ */

export function previewContact(contact) {
  const wrap = el("div", "grid gap-4");

  const panel = el(
    "div",
    "rounded-xl bg-[var(--color-navy)] p-5 text-center sm:p-7",
  );
  const eyebrow = el("span", "eyebrow eyebrow-light mx-auto");
  eyebrow.appendChild(el("span", "eyebrow-dot"));
  eyebrow.appendChild(document.createTextNode("Let’s talk"));
  panel.appendChild(eyebrow);

  const row = el(
    "div",
    "mt-6 flex flex-wrap items-center justify-center gap-3",
  );
  const linked = el(
    "a",
    "inline-flex items-center gap-2 rounded-lg bg-[var(--color-gold)] px-5 py-3.5 text-sm font-semibold text-[var(--color-navy)]",
  );
  linked.href = contact.linkedin;
  linked.appendChild(document.createTextNode("Connect on LinkedIn "));
  linked.appendChild(arrow());
  row.appendChild(linked);

  const github = el("a", "btn-ghost-light");
  github.href = contact.github;
  github.appendChild(document.createTextNode("View GitHub "));
  github.appendChild(arrow());
  row.appendChild(github);

  if (contact.whatsapp) {
    const wa = el("a", "btn-ghost-light", "WhatsApp me");
    wa.href = contact.whatsapp;
    wa.target = "_blank";
    wa.rel = "noopener noreferrer";
    row.appendChild(wa);
  }
  panel.appendChild(row);

  const mail = el(
    "a",
    "mt-6 inline-block max-w-full break-all font-mono text-xs text-white/85 sm:text-sm",
    contact.email,
  );
  mail.href = "mailto:" + contact.email;
  panel.appendChild(mail);

  panel.appendChild(
    el(
      "p",
      "mt-3 font-mono text-[11px] tracking-[0.18em] text-white/55 uppercase",
      contact.location,
    ),
  );
  wrap.appendChild(panel);

  /* these four values are reused well outside the CTA */
  const note = el(
    "div",
    "rounded-xl border border-[var(--color-line)] bg-white/70 p-4",
  );
  note.appendChild(subLabel("The same values also drive"));
  const list = el(
    "ul",
    "grid gap-1.5 text-xs leading-relaxed text-[var(--color-ink-soft)]",
  );
  [
    "Header — the LinkedIn button on every page",
    "Footer — the email line and the My Profiles links",
    "Message page — where the contact form replies go",
  ].forEach(function (line) {
    list.appendChild(el("li", null, "· " + line));
  });
  note.appendChild(list);
  wrap.appendChild(note);

  return wrap;
}

/* ============================================
   Site meta
   ============================================
   Nothing on the page shows meta.json directly —
   it becomes the browser tab, the search result and
   the footer identity, so preview those three.
   ============================================ */

const META_PAGES = [
  { key: "home", label: "Home", path: "/pages/index.html" },
  { key: "projects", label: "Projects", path: "/pages/projects.html" },
  {
    key: "certificates",
    label: "Certificates",
    path: "/pages/certificates.html",
  },
  { key: "contact", label: "Message", path: "/pages/message.html" },
];

/* Google trims titles near 60 and descriptions near 155 characters */
const TITLE_LIMIT = 60;
const DESC_LIMIT = 155;

function lengthNote(label, text, limit) {
  const count = text.length;
  const over = count > limit;
  const node = el(
    "span",
    over
      ? "font-mono text-[10px] font-semibold text-[#b91c1c]"
      : "font-mono text-[10px] text-[var(--color-muted)]",
    label + " " + count + "/" + limit + (over ? " — will be cut off" : ""),
  );
  return node;
}

export function previewMeta(meta, contact) {
  const wrap = el("div", "grid gap-5");
  const host = window.location.host || "your-domain.vercel.app";

  /* ----- browser tab strip ----- */
  const browser = el("div");
  browser.appendChild(subLabel("Browser tabs"));
  const bar = el(
    "div",
    "flex items-end gap-1 overflow-x-auto rounded-t-xl border border-[var(--color-line)] bg-[var(--color-paper)] px-2 pt-2",
  );
  META_PAGES.forEach(function (page, index) {
    const tab = el(
      "div",
      "flex min-w-0 max-w-[14rem] shrink-0 items-center gap-2 rounded-t-lg px-3 py-2 " +
        (index === 0
          ? "border border-b-0 border-[var(--color-line)] bg-white"
          : "opacity-55"),
    );
    tab.appendChild(
      el(
        "span",
        "grid h-4 w-4 shrink-0 place-items-center rounded-sm bg-[var(--color-royal)] font-mono text-[8px] font-semibold text-white",
        meta.brand,
      ),
    );
    tab.appendChild(
      el(
        "span",
        "truncate text-[11px] text-[var(--color-ink)]",
        ((meta.pages && meta.pages[page.key]) || {}).title || "",
      ),
    );
    bar.appendChild(tab);
  });
  browser.appendChild(bar);
  browser.appendChild(
    el(
      "div",
      "rounded-b-xl border border-t-0 border-[var(--color-line)] bg-white px-3 py-2 font-mono text-[11px] text-[var(--color-muted)]",
      host + META_PAGES[0].path,
    ),
  );
  wrap.appendChild(browser);

  /* ----- search results ----- */
  const search = el("div");
  search.appendChild(subLabel("How each page looks in search"));
  const results = el("div", "grid gap-3");
  META_PAGES.forEach(function (page) {
    const entry = (meta.pages && meta.pages[page.key]) || {};
    const title = entry.title || "";
    const description = entry.description || "";

    const card = el(
      "div",
      "rounded-xl border border-[var(--color-line)] bg-white/80 p-4",
    );
    card.appendChild(
      el(
        "p",
        "font-mono text-[11px] text-[var(--color-ink-soft)]",
        host + page.path,
      ),
    );
    card.appendChild(
      el(
        "p",
        "mt-1 text-[17px] leading-snug text-[var(--color-royal)] underline-offset-2",
        title,
      ),
    );
    card.appendChild(
      el(
        "p",
        "mt-1 text-[13px] leading-relaxed text-[var(--color-ink-soft)]",
        description,
      ),
    );

    const counts = el(
      "div",
      "mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1",
    );
    counts.appendChild(lengthNote("title", title, TITLE_LIMIT));
    counts.appendChild(lengthNote("description", description, DESC_LIMIT));
    card.appendChild(counts);

    results.appendChild(card);
  });
  search.appendChild(results);
  wrap.appendChild(search);

  /* ----- footer identity ----- */
  const footerBlock = el("div");
  footerBlock.appendChild(subLabel("Footer on every page"));
  const footer = el(
    "div",
    "rounded-xl border-t-[3px] border-[var(--color-gold)] bg-[var(--color-navy-deep)] p-5",
  );
  footer.appendChild(el("p", "heading-sm text-base !text-white", meta.name));
  footer.appendChild(
    el(
      "p",
      "mt-1 font-mono text-[11px] tracking-[0.14em] text-white/55 uppercase",
      meta.footerTagline,
    ),
  );
  const footerMail = el(
    "a",
    "mt-1.5 inline-block font-mono text-[12px] text-white/70",
    contact.email,
  );
  footerMail.href = "mailto:" + contact.email;
  footer.appendChild(footerMail);
  footer.appendChild(
    el("p", "mt-4 font-mono text-[11px] text-white/45", meta.copyright),
  );
  footerBlock.appendChild(footer);
  wrap.appendChild(footerBlock);

  return wrap;
}
