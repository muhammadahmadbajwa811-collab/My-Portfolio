/*
  ============================================
  render.js — builds page sections from /data JSON
  ============================================
  The JSON files in /data are bundled by Vite at
  build time, so the public site stays fully static.
  All dynamic text is set with textContent (safe DOM);
  innerHTML is only ever given fixed icon markup.
  ============================================
*/

/* ----- tiny DOM helpers ----- */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function arrow() {
  const span = document.createElement("span");
  span.setAttribute("aria-hidden", "true");
  span.textContent = "→";
  return span;
}

/* Fixed decorative icon (no user data) for event certificates */
const AWARD_SVG =
  '<svg viewBox="0 0 48 48" class="h-8 w-8" fill="none" aria-hidden>' +
  '<circle cx="24" cy="19" r="12.5" stroke="#003366" stroke-width="1.6" opacity="0.55"/>' +
  '<circle cx="24" cy="19" r="8" stroke="#003366" stroke-width="1.2" opacity="0.85"/>' +
  '<path d="m20.5 19 2.6 2.7 4.9-5.2" stroke="#003366" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
  '<path d="M17.5 30.5 15 44l9-4.6L33 44l-2.5-13.5" stroke="#003366" stroke-width="1.6" stroke-linejoin="round" opacity="0.75"/>' +
  "</svg>";

/* ============================================
   Site-wide identity (footer, header, page meta)
   ============================================ */

export function bindIdentity(meta, contact) {
  const page = document.body.dataset.page;
  const pageMeta = meta.pages && meta.pages[page];
  if (pageMeta) {
    if (pageMeta.title) document.title = pageMeta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc && pageMeta.description) {
      desc.setAttribute("content", pageMeta.description);
    }
  }

  /* Header: brand + Connect buttons */
  document
    .querySelectorAll('#site-header a[href*="linkedin.com"]')
    .forEach(function (a) {
      a.href = contact.linkedin;
    });

  /* Footer identity */
  document.querySelectorAll(".site-footer").forEach(function (footer) {
    const name = footer.querySelector(".heading-sm");
    if (name) name.textContent = meta.name;
    if (name && name.nextElementSibling) {
      name.nextElementSibling.textContent = meta.footerTagline;
    }
    footer.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
      a.href = "mailto:" + contact.email;
      if (a.textContent.indexOf("@") !== -1) a.textContent = contact.email;
    });
    footer.querySelectorAll('a[href*="linkedin.com"]').forEach(function (a) {
      a.href = contact.linkedin;
    });
    footer.querySelectorAll('a[href*="github.com"]').forEach(function (a) {
      a.href = contact.github;
    });
    const copyright = footer.querySelector("p.font-mono:last-child");
    if (copyright && meta.copyright) copyright.textContent = meta.copyright;
  });
}

/* ============================================
   Home page sections
   ============================================ */

export function renderHero(hero, contact) {
  const eyebrow = document.getElementById("hero-eyebrow-text");
  if (eyebrow) eyebrow.textContent = hero.eyebrow;

  const greeting = document.getElementById("hero-greeting");
  if (greeting) greeting.textContent = hero.greeting;

  const name = document.getElementById("hero-name");
  if (name) {
    name.replaceChildren();
    hero.nameLines.forEach(function (line) {
      name.appendChild(el("span", "block", line));
    });
  }

  const intro = document.getElementById("hero-intro");
  if (intro) {
    intro.replaceChildren();
    intro.appendChild(document.createTextNode(hero.intro.before));
    if (hero.intro.highlight) {
      intro.appendChild(
        el(
          "span",
          "font-semibold text-[var(--color-ink)]",
          hero.intro.highlight,
        ),
      );
    }
    intro.appendChild(document.createTextNode(hero.intro.after || ""));
  }

  const primary = document.getElementById("hero-cta-primary");
  if (primary) {
    primary.href = hero.ctas.primary.href;
    primary.replaceChildren(
      document.createTextNode(hero.ctas.primary.label + " "),
      arrow(),
    );
  }

  const linked = document.getElementById("hero-cta-linkedin");
  if (linked) {
    linked.href = hero.ctas.linkedin.href || contact.linkedin;
    linked.textContent = hero.ctas.linkedin.label;
  }

  const resume = document.getElementById("hero-cta-resume");
  if (resume) {
    resume.href = hero.ctas.resume.href;
    resume.setAttribute(
      "download",
      hero.ctas.resume.href.split("/").pop() || "CV.pdf",
    );
    const label = document.getElementById("hero-cta-resume-label");
    if (label) label.textContent = hero.ctas.resume.label;
  }

  const stats = document.getElementById("hero-stats");
  if (stats) {
    stats.replaceChildren();
    hero.stats.forEach(function (stat) {
      const box = el(
        "div",
        "rounded-xl border border-[var(--color-line)] bg-white/70 px-3 py-3.5 text-center sm:px-4 sm:py-4",
      );
      box.appendChild(el("dt", "heading-md text-2xl sm:text-3xl", stat.value));
      box.appendChild(
        el(
          "dd",
          "mt-1.5 text-[11px] font-medium leading-tight text-[var(--color-ink-soft)] sm:text-xs",
          stat.label,
        ),
      );
      stats.appendChild(box);
    });
  }

  const img = document.getElementById("hero-portrait-img");
  if (img) {
    img.src = hero.portrait.image;
    img.alt = hero.portrait.alt;
  }
  const loc = document.getElementById("hero-portrait-location");
  if (loc) loc.textContent = hero.portrait.location;
  const pname = document.getElementById("hero-portrait-name");
  if (pname) pname.textContent = hero.portrait.name;
  const caption = document.getElementById("hero-portrait-caption");
  if (caption) caption.textContent = hero.portrait.caption;

  const marquee = document.getElementById("skill-marquee");
  if (marquee) {
    marquee.replaceChildren();
    const doubled = hero.marquee.concat(hero.marquee);
    doubled.forEach(function (item) {
      const span = el(
        "span",
        "font-mono text-xs tracking-[0.14em] text-[var(--color-muted)] uppercase sm:text-sm",
        item,
      );
      span.appendChild(
        el("span", "ml-8 text-[var(--color-royal)]/35 sm:ml-10", "/"),
      );
      marquee.appendChild(span);
    });
  }
}

export function renderAbout(about) {
  const wrap = document.getElementById("about-paragraphs");
  if (wrap) {
    wrap.replaceChildren();
    about.paragraphs.forEach(function (text) {
      wrap.appendChild(
        el(
          "p",
          "glass w-full rounded-xl p-5 text-base leading-[1.75] text-[var(--color-ink-soft)] sm:p-6 sm:text-lg md:leading-[1.8]",
          text,
        ),
      );
    });
  }

  const list = document.getElementById("education-list");
  if (!list) return;
  list.replaceChildren();
  about.education.forEach(function (edu) {
    const card = el("article", "glass relative rounded-xl p-5 sm:p-6 md:p-7");

    const corner = el(
      "div",
      "absolute top-5 right-5 text-right sm:top-6 sm:right-6 md:top-7 md:right-7",
    );
    corner.appendChild(
      el(
        "p",
        "heading-sm text-base text-[var(--color-navy)] sm:text-lg",
        edu.score,
      ),
    );
    const rule = el("span", "gold-rule gold-rule-sm ml-auto");
    rule.setAttribute("aria-hidden", "true");
    corner.appendChild(rule);
    corner.appendChild(
      el(
        "p",
        "mt-1 font-mono text-[11px] font-medium tracking-[0.08em] whitespace-nowrap text-[var(--color-ink-soft)] sm:text-xs",
        edu.period,
      ),
    );
    card.appendChild(corner);

    const row = el(
      "div",
      "flex items-start gap-3 pr-[6.5rem] sm:gap-4 sm:pr-[7.5rem]",
    );
    const logoBox = el(
      "span",
      "grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-[var(--color-line)] bg-white sm:h-14 sm:w-14",
    );
    const logo = el("img", "h-9 w-9 object-contain sm:h-11 sm:w-11");
    logo.src = edu.logo;
    logo.alt = edu.logoAlt || edu.school + " logo";
    logo.loading = "lazy";
    logoBox.appendChild(logo);
    row.appendChild(logoBox);

    const body = el("div", "min-w-0 flex-1");
    body.appendChild(
      el("h4", "heading-sm text-lg sm:text-xl md:text-2xl", edu.degree),
    );
    body.appendChild(
      el(
        "p",
        "mt-1.5 text-base font-medium leading-snug text-[var(--color-ink)]",
        edu.school,
      ),
    );
    row.appendChild(body);
    card.appendChild(row);

    card.appendChild(
      el(
        "p",
        "mt-4 text-[15px] leading-relaxed text-[var(--color-ink-soft)] sm:mt-5 sm:text-base",
        edu.details,
      ),
    );
    list.appendChild(card);
  });
}

export function renderSkills(skills) {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;
  grid.replaceChildren();
  skills.groups.forEach(function (group) {
    const cell = el("div", "md:last:col-span-2");
    const card = el("div", "glass h-full rounded-xl p-5 sm:p-7");

    const head = el("div", "flex items-center gap-3");
    head.appendChild(el("span", "h-8 w-1 rounded-full bg-[var(--color-gold)]"));
    head.appendChild(el("h3", "heading-md text-xl sm:text-2xl", group.title));
    head.appendChild(
      el(
        "span",
        "ml-auto font-mono text-xs font-medium text-[var(--color-navy)]",
        String(group.items.length).padStart(2, "0"),
      ),
    );
    card.appendChild(head);

    const tags = el("div", "mt-6 flex flex-wrap gap-2.5");
    group.items.forEach(function (item) {
      tags.appendChild(
        el(
          "span",
          "rounded-md border border-[var(--color-line)] bg-white px-3 py-1.5 text-[13px] font-medium text-[var(--color-ink)] sm:px-3.5 sm:py-2 sm:text-sm",
          item,
        ),
      );
    });
    card.appendChild(tags);
    cell.appendChild(card);
    grid.appendChild(cell);
  });
}

export function renderExperience(experience) {
  const list = document.getElementById("experience-list");
  if (!list) return;
  list.replaceChildren();
  experience.items.forEach(function (job) {
    const item = el("article", "relative");

    const dot = el(
      "span",
      "absolute top-8 -left-8 grid h-[19px] w-[19px] place-items-center rounded-full border-2 border-[var(--color-paper)] bg-[var(--color-navy)] sm:-left-12",
    );
    dot.appendChild(
      el("span", "h-1.5 w-1.5 rounded-full bg-[var(--color-gold)]"),
    );
    item.appendChild(dot);

    const card = el("div", "glass rounded-xl p-5 sm:p-7 md:p-8");

    const top = el(
      "div",
      "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-4",
    );
    const left = el("div", "flex min-w-0 items-start gap-3 sm:gap-4");
    const logoBox = el(
      "span",
      "grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-[var(--color-line)] bg-white sm:h-14 sm:w-14",
    );
    const logo = el("img", "h-9 w-9 object-contain sm:h-11 sm:w-11");
    logo.src = job.logo;
    logo.alt = job.logoAlt || job.company + " logo";
    logo.loading = "lazy";
    logoBox.appendChild(logo);
    left.appendChild(logoBox);

    const info = el("div", "min-w-0");
    info.appendChild(
      el("h3", "heading-md text-xl sm:text-2xl md:text-[1.65rem]", job.role),
    );
    info.appendChild(
      el(
        "p",
        "mt-1.5 text-base font-semibold text-[var(--color-ink)] sm:text-lg",
        job.company,
      ),
    );
    info.appendChild(
      el(
        "p",
        "mt-1 font-mono text-xs font-medium tracking-[0.12em] text-[var(--color-navy)] uppercase",
        job.type,
      ),
    );
    left.appendChild(info);
    top.appendChild(left);

    top.appendChild(
      el(
        "span",
        "w-fit rounded-md border border-[var(--color-line)] bg-white/80 px-3 py-1.5 font-mono text-[10px] whitespace-nowrap text-[var(--color-muted)] sm:px-4 sm:text-[11px]",
        job.period,
      ),
    );
    card.appendChild(top);

    const ul = el("ul", "mt-5 space-y-2.5 sm:mt-6 sm:space-y-3");
    job.bullets.forEach(function (bullet) {
      const li = el(
        "li",
        "flex gap-3 text-[15px] leading-relaxed text-[var(--color-ink-soft)] sm:text-base",
      );
      li.appendChild(
        el(
          "span",
          "mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-gold)]",
        ),
      );
      li.appendChild(document.createTextNode(bullet));
      ul.appendChild(li);
    });
    card.appendChild(ul);
    item.appendChild(card);
    list.appendChild(item);
  });
}

export function renderContactCta(contact) {
  const linked = document.getElementById("contact-cta-linkedin");
  if (linked) linked.href = contact.linkedin;
  const github = document.getElementById("contact-cta-github");
  if (github) github.href = contact.github;
  const email = document.getElementById("contact-cta-email");
  if (email) {
    email.href = "mailto:" + contact.email;
    email.textContent = contact.email;
  }
  const loc = document.getElementById("contact-cta-location");
  if (loc) loc.textContent = contact.location;
}

/* ============================================
   Projects listing
   ============================================ */

export function buildProjectCard(project) {
  const card = el(
    "a",
    "glass group relative flex h-full flex-col overflow-hidden rounded-xl p-5 transition hover:border-[var(--color-gold-deep)] sm:p-7 md:p-8",
  );
  card.href = project.href;

  const top = el("div", "flex items-start justify-between gap-4");
  top.appendChild(
    el(
      "span",
      "rounded-md border border-[var(--color-line)] bg-white px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink)] uppercase",
      project.tag,
    ),
  );
  top.appendChild(
    el("span", "font-mono text-xs text-[var(--color-muted)]", project.year),
  );
  card.appendChild(top);

  card.appendChild(
    el(
      "h3",
      "heading-md mt-5 break-words text-2xl sm:mt-6 sm:text-3xl md:text-[2.1rem]",
      project.title,
    ),
  );
  card.appendChild(
    el(
      "p",
      "mt-3 text-[15px] leading-relaxed text-[var(--color-ink-soft)] sm:mt-4 sm:text-base",
      project.summary,
    ),
  );

  const foot = el("div", "mt-auto pt-7");
  const chips = el("div", "flex flex-wrap gap-2");
  project.stack.forEach(function (tech) {
    chips.appendChild(
      el(
        "span",
        "rounded-md border border-[var(--color-line)] bg-white px-2.5 py-1.5 font-mono text-[11px] text-[var(--color-ink)]",
        tech,
      ),
    );
  });
  if (project.more > 0) {
    chips.appendChild(
      el(
        "span",
        "rounded-md border border-[var(--color-line)] bg-white px-2.5 py-1.5 font-mono text-[11px] text-[var(--color-muted)]",
        "+" + project.more,
      ),
    );
  }
  foot.appendChild(chips);

  const view = el(
    "span",
    "mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-royal)] underline-offset-4 group-hover:underline",
  );
  view.appendChild(document.createTextNode("View full details "));
  view.appendChild(arrow());
  foot.appendChild(view);
  card.appendChild(foot);

  return card;
}

export function renderProjects(projects) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  grid.replaceChildren();
  projects.items.forEach(function (project) {
    grid.appendChild(buildProjectCard(project));
  });
}

/* ============================================
   Certificates gallery
   ============================================ */

const FILTER_ACTIVE =
  "relative shrink-0 rounded-md px-3 py-2 text-[11px] font-medium transition sm:px-5 sm:py-2.5 sm:text-[13px] bg-[var(--color-royal)]/8 text-[var(--color-ink)] ring-1 ring-[var(--color-royal)]/25";

const FILTER_IDLE =
  "relative shrink-0 rounded-md px-3 py-2 text-[11px] font-medium transition sm:px-5 sm:py-2.5 sm:text-[13px] border border-[var(--color-line)] bg-white text-[var(--color-muted)]";

export function renderCertificates(certs) {
  const filters = document.getElementById("cert-filters");
  if (filters) {
    filters.replaceChildren();
    const counts = { All: certs.items.length };
    certs.items.forEach(function (item) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    const names = ["All"].concat(certs.categories);
    names.forEach(function (nameFilter, index) {
      const btn = el("button", index === 0 ? FILTER_ACTIVE : FILTER_IDLE);
      btn.type = "button";
      btn.setAttribute("data-filter", nameFilter);
      btn.appendChild(document.createTextNode(nameFilter));
      btn.appendChild(
        el(
          "span",
          "ml-2 font-mono text-[11px] text-[var(--color-ink)]",
          String(counts[nameFilter] || 0),
        ),
      );
      filters.appendChild(btn);
    });
  }

  const grid = document.getElementById("cert-grid");
  if (!grid) return;
  grid.replaceChildren();

  certs.items.forEach(function (cert) {
    grid.appendChild(buildCertCard(cert));
  });
}

export function buildCertCard(cert) {
  const cell = el("div", "cert-card h-full");
  cell.setAttribute("data-category", cert.category);

  const card = el(
    "div",
    "glass relative flex h-full flex-col overflow-hidden rounded-xl",
  );

  /* certificate image */
  const imgLink = el(
    "a",
    "group/img relative block overflow-hidden border-b border-[var(--color-line)] bg-white",
  );
  imgLink.href = cert.image;
  imgLink.target = "_blank";
  imgLink.rel = "noreferrer";
  imgLink.title = "Open " + cert.title + " certificate full size";
  const img = el("img", "aspect-[16/10] w-full object-contain p-3");
  img.src = cert.image;
  img.alt = cert.imgAlt || cert.title + " certificate";
  img.loading = "lazy";
  imgLink.appendChild(img);
  imgLink.appendChild(
    el(
      "span",
      "absolute right-3 bottom-2.5 rounded-md bg-[var(--color-ink)]/85 px-3 py-1 font-mono text-[10px] tracking-wide text-white opacity-0 transition-opacity duration-300 group-hover/img:opacity-100",
      "View full size ↗",
    ),
  );
  card.appendChild(imgLink);

  const body = el("div", "flex flex-1 flex-col p-4 sm:p-6");

  const head = el("div", "flex items-start gap-3 sm:gap-4");
  const logoBox = el(
    "div",
    "grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] sm:h-12 sm:w-12",
  );
  if (cert.logo) {
    const logo = el("img", "h-9 w-9 object-contain");
    logo.src = cert.logo;
    logo.alt = cert.logoAlt || cert.issuer + " logo";
    logo.loading = "lazy";
    logoBox.appendChild(logo);
  } else {
    logoBox.innerHTML = AWARD_SVG;
  }
  head.appendChild(logoBox);

  const info = el("div", "min-w-0");
  info.appendChild(
    el("h3", "heading-sm text-lg leading-snug sm:text-xl", cert.title),
  );
  const issuer = el(
    "p",
    "mt-1.5 text-sm font-medium text-[var(--color-ink)]",
    cert.issuer,
  );
  if (cert.issuerSub) {
    issuer.appendChild(document.createTextNode(" "));
    issuer.appendChild(
      el("span", "text-[var(--color-ink-soft)]", "· " + cert.issuerSub),
    );
  }
  info.appendChild(issuer);
  info.appendChild(
    el(
      "p",
      "mt-1 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--color-royal)] uppercase",
      cert.issued,
    ),
  );
  head.appendChild(info);
  body.appendChild(head);

  body.appendChild(
    el(
      "p",
      "mt-4 text-[15px] leading-relaxed text-[var(--color-ink-soft)]",
      cert.description,
    ),
  );

  const foot = el("div", "cert-card-foot");
  if (cert.credentialId) {
    const id = el("span", "cert-id", "ID " + cert.credentialId);
    id.title = cert.credentialId;
    foot.appendChild(id);
  } else {
    foot.appendChild(el("span"));
  }
  if (cert.credentialUrl) {
    const link = el(
      "a",
      "inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-royal)] underline-offset-4 hover:underline",
    );
    link.href = cert.credentialUrl;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.appendChild(
      document.createTextNode(
        (cert.credentialUrl === cert.image
          ? "View certificate"
          : "Show credential") + " ",
      ),
    );
    link.appendChild(arrow());
    foot.appendChild(link);
  }
  body.appendChild(foot);
  card.appendChild(body);
  cell.appendChild(card);
  return cell;
}

export { FILTER_ACTIVE, FILTER_IDLE };
