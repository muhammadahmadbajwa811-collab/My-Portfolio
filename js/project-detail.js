/*
  ============================================
  project-detail.js — builds a project detail page
  ============================================
  Every detail page used to be ~930 lines of hardcoded
  HTML. All of that content now lives in the `detail`
  object of each item in data/projects.json, and this
  module turns it back into the exact same markup.

  Same contract as render.js: each build* helper takes
  only its own slice of JSON and returns a finished
  node, so js/project.js (live pages) and
  js/admin-preview.js (Admin Studio) render from
  identical code and can never drift apart.

  An empty value means the section is skipped, which is
  how one renderer covers six pages that each show a
  different subset of sections.

  All dynamic text is set with textContent (safe DOM);
  innerHTML is only ever given fixed icon markup.
  ============================================
*/

import { el, arrow } from "./render.js";

/* ============================================
   Fixed icon markup (no user data)
   ============================================ */

const ICON_GITHUB =
  '<svg viewBox="0 0 24 24" class="h-4 w-4 fill-current" aria-hidden>' +
  '<path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.21.7.82.58A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>' +
  "</svg>";

const ICON_LINKEDIN =
  '<svg viewBox="0 0 24 24" class="h-4 w-4 fill-current" aria-hidden>' +
  '<path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/>' +
  "</svg>";

const ICON_FILE =
  '<svg viewBox="0 0 24 24" class="h-4 w-4 fill-[var(--color-navy)]" aria-hidden>' +
  '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm1 7V3.5L18.5 9H15zM8 13h8v1.5H8V13zm0 3h8v1.5H8V16zm0-6h5V11H8V10z"/>' +
  "</svg>";

/* innerHTML on a div parses <svg> as real SVG (foreign content),
   so this returns a genuine SVGElement, not an unknown element. */
function iconNode(markup) {
  const holder = document.createElement("div");
  holder.innerHTML = markup;
  return holder.firstElementChild;
}

/* ----- shared bits ----- */

const SIDEBAR_LINK =
  "inline-flex items-center gap-3 rounded-lg border border-[var(--color-line)] bg-white px-4 py-3 text-sm font-medium text-[var(--color-ink)] transition hover:border-[var(--color-gold-deep)]";

function goldRule(small) {
  const rule = el("span", small ? "gold-rule gold-rule-sm" : "gold-rule");
  rule.setAttribute("aria-hidden", "true");
  return rule;
}

function externalLink(className, href, label) {
  const link = el("a", className);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  if (label !== undefined) link.appendChild(document.createTextNode(label));
  return link;
}

/* the → pushed to the right edge of a sidebar link */
function sidebarArrow() {
  const span = el("span", "ml-auto text-[var(--color-navy)]", "→");
  span.setAttribute("aria-hidden", "true");
  return span;
}

/* a glass card with the small uppercase label the sidebar uses */
function sidebarCard(label) {
  const card = el("section", "glass rounded-xl p-5 sm:p-6");
  card.appendChild(
    el(
      "p",
      "font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--color-navy)] uppercase",
      label,
    ),
  );
  card.appendChild(goldRule(true));
  return card;
}

/* a glass card with a full h2 heading, used down the main column */
function proseCard(heading) {
  const card = el("section", "glass rounded-xl p-5 sm:p-7");
  card.appendChild(el("h2", "heading-md text-xl sm:text-2xl", heading));
  card.appendChild(goldRule(true));
  return card;
}

function nonEmpty(list) {
  if (!Array.isArray(list)) return [];
  return list.filter(function (item) {
    return item !== null && item !== undefined && String(item).trim() !== "";
  });
}

function text(value) {
  return value === null || value === undefined ? "" : String(value);
}

/* ============================================
   Video embed URL
   ============================================
   Paste an ordinary LinkedIn post URL or a YouTube
   link — the embed URL is derived here so nobody has
   to dig an activity ID out of a URL by hand.
   Anything unrecognised returns null, and the caller
   skips the section rather than showing a dead frame.
   ============================================ */

export function videoEmbedSrc(url) {
  const raw = text(url).trim();
  if (!raw) return null;

  /* LinkedIn post URL (…-activity-7468748903484579840-MDiu),
     an embed URL, or a bare urn:li:activity:… */
  const activity = raw.match(/(?:urn:li:activity:|activity[-:])(\d{6,})/i);
  if (activity) {
    return (
      "https://www.linkedin.com/embed/feed/update/urn:li:activity:" +
      activity[1] +
      "?compact=1"
    );
  }
  /* some other LinkedIn embed shape — pass it through untouched */
  if (/^https:\/\/www\.linkedin\.com\/embed\//i.test(raw)) return raw;

  const youtube = raw.match(
    /(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/i,
  );
  if (youtube) return "https://www.youtube.com/embed/" + youtube[1];

  return null;
}

/* ============================================
   Header — tag, year, title, summary, CTA buttons
   ============================================ */

export function buildDetailHeader(project) {
  const frag = document.createDocumentFragment();

  const meta = el("div", "flex flex-wrap items-center gap-3");
  if (text(project.tag)) {
    meta.appendChild(
      el(
        "span",
        "rounded-md border border-[var(--color-line)] bg-white px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink)] uppercase",
        project.tag,
      ),
    );
  }
  if (text(project.year)) {
    meta.appendChild(
      el("span", "font-mono text-xs text-[var(--color-muted)]", project.year),
    );
  }
  frag.appendChild(meta);

  frag.appendChild(
    el(
      "h1",
      "heading-xl mt-5 break-words text-[2.1rem] sm:text-4xl md:text-5xl",
      project.title,
    ),
  );
  frag.appendChild(goldRule(false));
  frag.appendChild(
    el(
      "p",
      "mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg",
      project.summary,
    ),
  );

  const links = (project.detail && project.detail.links) || {};
  const ctas = el("div", "mt-7 flex flex-wrap gap-3");

  if (text(links.github)) {
    const github = externalLink("btn-primary", links.github);
    github.appendChild(iconNode(ICON_GITHUB));
    github.appendChild(document.createTextNode(" GitHub repository"));
    ctas.appendChild(github);
  }
  if (text(links.demo)) {
    const demo = externalLink("btn-ghost", links.demo, "Live site ");
    demo.appendChild(arrow());
    ctas.appendChild(demo);
  }
  if (text(links.linkedin)) {
    const linked = externalLink("btn-ghost", links.linkedin);
    linked.appendChild(iconNode(ICON_LINKEDIN));
    linked.appendChild(document.createTextNode(" View on LinkedIn"));
    ctas.appendChild(linked);
  }
  if (ctas.childNodes.length) frag.appendChild(ctas);

  return frag;
}

/* ============================================
   Project video
   ============================================ */

export function buildVideoSection(video, projectTitle) {
  const src = videoEmbedSrc(video && video.url);
  if (!src) return null;

  const section = el("section", "mt-12");
  section.appendChild(el("h2", "heading-md text-xl sm:text-2xl", "Project video"));
  section.appendChild(goldRule(true));

  const shell = el(
    "div",
    "glass project-video-shell mt-5 overflow-hidden rounded-xl",
  );
  const frame = el("div", "project-video");
  const iframe = el("iframe", "absolute inset-0 h-full w-full border-0");
  iframe.title =
    text(video.title) || text(projectTitle) + " project video" || "Project video";
  iframe.src = src;
  iframe.loading = "lazy";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.setAttribute(
    "allow",
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen",
  );
  iframe.allowFullscreen = true;
  frame.appendChild(iframe);
  shell.appendChild(frame);
  section.appendChild(shell);

  return section;
}

/* ============================================
   Overview (prose) and the bullet-list sections
   ============================================ */

export function buildProseSection(heading, body) {
  if (!text(body).trim()) return null;
  const card = proseCard(heading);
  card.appendChild(
    el(
      "p",
      "mt-4 text-[15px] leading-relaxed text-[var(--color-ink-soft)] sm:text-base",
      body,
    ),
  );
  return card;
}

export function buildListSection(heading, items, note) {
  const rows = nonEmpty(items);
  if (!rows.length) return null;

  const card = proseCard(heading);
  if (text(note).trim()) {
    card.appendChild(
      el("p", "mt-3 text-sm text-[var(--color-ink-soft)]", note),
    );
  }

  const list = el("ul", "mt-4 space-y-2.5 border-l border-[var(--color-line)] pl-4");
  rows.forEach(function (row) {
    list.appendChild(
      el("li", "text-[15px] leading-relaxed text-[var(--color-ink-soft)]", row),
    );
  });
  card.appendChild(list);
  return card;
}

/* ============================================
   Sidebar — tech stack, credits, links
   ============================================ */

export function buildTechStackCard(stack) {
  const chips = nonEmpty(stack);
  if (!chips.length) return null;

  const card = sidebarCard("Tech stack");
  const row = el("div", "mt-4 flex flex-wrap gap-2");
  chips.forEach(function (item) {
    row.appendChild(
      el(
        "span",
        "rounded-md border border-[var(--color-line)] bg-white px-2.5 py-1.5 font-mono text-[11px] text-[var(--color-ink)]",
        item,
      ),
    );
  });
  card.appendChild(row);
  return card;
}

const CREDIT_ROWS = [
  { key: "developer", label: "Developer" },
  { key: "organization", label: "Organization" },
  { key: "supervisor", label: "Supervisor" },
  { key: "teammates", label: "Teammates" },
  { key: "specialThanks", label: "Special thanks" },
];

export function buildCreditsCard(credits) {
  const source = credits || {};
  const rows = CREDIT_ROWS.filter(function (row) {
    return text(source[row.key]).trim() !== "";
  });
  if (!rows.length) return null;

  const card = sidebarCard("Credits");
  const body = el("div", "mt-4 space-y-3 text-sm text-[var(--color-ink-soft)]");
  rows.forEach(function (row) {
    const block = el("div");
    block.appendChild(
      el(
        "p",
        "font-mono text-[10px] tracking-[0.14em] text-[var(--color-muted)] uppercase",
        row.label,
      ),
    );
    block.appendChild(
      el("p", "mt-1 font-medium text-[var(--color-ink)]", source[row.key]),
    );
    body.appendChild(block);
  });
  card.appendChild(body);
  return card;
}

export function buildLinksCard(links, documents) {
  const source = links || {};
  const docs = Array.isArray(documents) ? documents : [];
  const rows = [];

  if (text(source.github)) {
    rows.push({ href: source.github, label: "View on GitHub", icon: ICON_GITHUB });
  }
  if (text(source.demo)) {
    rows.push({ href: source.demo, label: "Open live site" });
  }
  if (text(source.linkedin)) {
    rows.push({
      href: source.linkedin,
      label: "View on LinkedIn",
      icon: ICON_LINKEDIN,
    });
  }
  docs.forEach(function (doc) {
    if (!doc || !text(doc.file)) return;
    rows.push({
      href: doc.file,
      label: text(doc.title) || "Project document",
      icon: ICON_FILE,
      bare: true,
    });
  });
  if (!rows.length) return null;

  const card = sidebarCard("Links");
  const body = el("div", "mt-4 flex flex-col gap-3");
  rows.forEach(function (row) {
    const link = externalLink(SIDEBAR_LINK, row.href);
    if (row.icon) {
      /* GitHub / LinkedIn marks are tinted by a wrapper; the file
         icon carries its own fill and sits directly in the link. */
      if (row.bare) {
        link.appendChild(iconNode(row.icon));
      } else {
        const tint = el("span", "text-[var(--color-navy)]");
        tint.appendChild(iconNode(row.icon));
        link.appendChild(tint);
      }
    }
    link.appendChild(document.createTextNode(" " + row.label + " "));
    link.appendChild(sidebarArrow());
    body.appendChild(link);
  });
  card.appendChild(body);
  return card;
}

/* ============================================
   Diagrams & media
   ============================================ */

export function buildMediaFigure(item) {
  const figure = el("figure", "min-w-0");

  const shell = el(
    "div",
    "overflow-hidden rounded-lg border border-[var(--color-line)] bg-white",
  );
  const link = externalLink("", item.image);
  const img = el("img", "h-auto w-full object-contain");
  img.src = item.image;
  img.alt = text(item.title);
  img.loading = "lazy";
  link.appendChild(img);
  shell.appendChild(link);
  figure.appendChild(shell);

  const caption = el("figcaption", "mt-3");
  if (text(item.title)) {
    caption.appendChild(
      el("h3", "text-base font-semibold text-[var(--color-ink)]", item.title),
    );
  }
  if (text(item.caption)) {
    caption.appendChild(
      el("p", "mt-1 text-sm text-[var(--color-ink-soft)]", item.caption),
    );
  }
  figure.appendChild(caption);

  return figure;
}

export function buildMediaSection(media) {
  const items = (Array.isArray(media) ? media : []).filter(function (item) {
    return item && text(item.image).trim() !== "";
  });
  if (!items.length) return null;

  const section = el("section", "glass mt-10 w-full rounded-xl p-5 sm:p-7 lg:p-8");
  section.appendChild(
    el("h2", "heading-md text-xl sm:text-2xl", "Diagrams & media"),
  );
  section.appendChild(goldRule(true));

  const grid = el("div", "mt-6 grid gap-6 lg:grid-cols-2");
  items.forEach(function (item) {
    grid.appendChild(buildMediaFigure(item));
  });
  section.appendChild(grid);

  return section;
}

/* ============================================
   Project documents
   ============================================ */

function isPdf(file) {
  return /\.pdf(?:[?#].*)?$/i.test(text(file));
}

export function buildDocumentBlock(doc) {
  const block = el("div");

  const head = el("div", "flex flex-wrap items-start justify-between gap-3");
  const copy = el("div", "min-w-0 max-w-3xl");
  copy.appendChild(
    el(
      "h3",
      "text-base font-semibold text-[var(--color-ink)] sm:text-lg",
      doc.title,
    ),
  );
  if (text(doc.description)) {
    copy.appendChild(
      el("p", "mt-1 text-sm text-[var(--color-ink-soft)]", doc.description),
    );
  }
  head.appendChild(copy);

  const actions = el("div", "flex flex-wrap gap-2");
  actions.appendChild(
    externalLink(
      "btn-ghost !px-3.5 !py-2 text-xs",
      doc.file,
      isPdf(doc.file) ? "Open PDF" : "Open file",
    ),
  );
  const download = el("a", "btn-primary !px-3.5 !py-2 text-xs", "Download");
  download.href = doc.file;
  download.setAttribute("download", "");
  actions.appendChild(download);
  head.appendChild(actions);
  block.appendChild(head);

  /* Inline viewer, for PDFs worth reading without leaving the page.
     Mobile browsers mostly refuse to render a PDF in an iframe, so a
     CSS-swapped fallback offers to open it instead. */
  if (doc.embed && isPdf(doc.file)) {
    const wrap = el("div", "project-pdf-wrap");

    const fallback = el("div", "project-pdf-mobile");
    fallback.appendChild(
      el(
        "p",
        null,
        "PDF preview is not supported in most mobile browsers. Tap below to open the document.",
      ),
    );
    const open = externalLink("btn-primary", doc.file, "View document ");
    open.appendChild(arrow());
    fallback.appendChild(open);
    wrap.appendChild(fallback);

    const iframe = el("iframe", "project-pdf-frame");
    iframe.title = text(doc.title);
    iframe.src = doc.file + "#view=FitH";
    iframe.loading = "lazy";
    wrap.appendChild(iframe);

    block.appendChild(wrap);
  }

  return block;
}

export function buildDocumentsSection(documents) {
  const items = (Array.isArray(documents) ? documents : []).filter(
    function (doc) {
      return doc && text(doc.file).trim() !== "";
    },
  );
  if (!items.length) return null;

  const section = el("section", "glass mt-10 w-full rounded-xl p-5 sm:p-7 lg:p-8");
  section.appendChild(
    el("h2", "heading-md text-xl sm:text-2xl", "Project documents"),
  );
  section.appendChild(goldRule(true));

  const body = el("div", "mt-6 space-y-8");
  items.forEach(function (doc) {
    body.appendChild(buildDocumentBlock(doc));
  });
  section.appendChild(body);

  return section;
}

/* ============================================
   The whole article
   ============================================ */

export function buildProjectDetail(project) {
  const detail = (project && project.detail) || {};
  const article = el("article", "mt-8");

  article.appendChild(buildDetailHeader(project));

  const video = buildVideoSection(detail.video, project.title);
  if (video) article.appendChild(video);

  /* main column + sidebar */
  const main = el("div", "space-y-6");
  [
    buildProseSection("Overview", detail.overview),
    buildListSection("What I built", detail.built),
    buildListSection("What I learned", detail.learned),
    buildListSection("Future ideas", detail.future, detail.futureNote),
  ].forEach(function (section) {
    if (section) main.appendChild(section);
  });

  const aside = el("aside", "space-y-5");
  [
    buildTechStackCard(
      nonEmpty(detail.techStack).length ? detail.techStack : project.stack,
    ),
    buildCreditsCard(detail.credits),
    buildLinksCard(detail.links, detail.documents),
  ].forEach(function (card) {
    if (card) aside.appendChild(card);
  });

  if (main.childNodes.length || aside.childNodes.length) {
    const columns = el(
      "div",
      "mt-12 grid gap-6 lg:grid-cols-[1.4fr_0.8fr] lg:gap-8",
    );
    columns.appendChild(main);
    columns.appendChild(aside);
    article.appendChild(columns);
  }

  const media = buildMediaSection(detail.media);
  if (media) article.appendChild(media);

  const documents = buildDocumentsSection(detail.documents);
  if (documents) article.appendChild(documents);

  return article;
}
