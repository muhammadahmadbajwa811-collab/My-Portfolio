# Muhammad Ahmad Bajwa — Portfolio

Personal portfolio website for **Muhammad Ahmad Bajwa** — Computer Science student (CS-29) at UET Lahore, full stack developer, and cybersecurity enthusiast.

**LinkedIn:** [muhammad-ahmad-bajwa-b7594b381](https://www.linkedin.com/in/muhammad-ahmad-bajwa-b7594b381)  
**GitHub:** [muhammadahmadbajwa811-collab](https://github.com/muhammadahmadbajwa811-collab)

---

## How this site is built

Classic multi-page site: **HTML for content**, **CSS for style**, **JavaScript only for interactivity**.

Vite + Tailwind build the production files into `dist/` (published on Vercel).

| Page           | File                      | What it is                                          |
| -------------- | ------------------------- | --------------------------------------------------- |
| Home           | `pages/index.html`        | Hero, about, education, skills, experience, contact |
| Projects       | `pages/projects.html`     | List of project cards                               |
| Project detail | `pages/project-*.html`    | Write-up for each of the six original projects      |
| Project detail | `pages/project.html`      | The same write-up for any other project (`?id=`)    |
| Certificates   | `pages/certificates.html` | Filterable certificate gallery                      |
| Message        | `pages/message.html`      | Contact form → Gmail                                |
| Admin Studio   | `pages/admin.html`        | Private content editor (not linked anywhere)        |

The root `index.html` only redirects visitors to `pages/index.html` (so `/` works on Vercel).

**Content lives in `data/*.json`.** The page layouts stay in HTML, but the text-heavy
parts (hero, about, education, skills, experience, project cards **and the whole of each
project detail page**, certificates, contact links, page titles) are rendered from the JSON
files by `js/render.js` and `js/project-detail.js` at load time, and bundled by Vite at
build time — the deployed site is still fully static.

### Project URLs

The six original projects each keep their own page — `pages/project-cineverdex.html` and
friends — which is now a thin shell: it names its project with `data-project-id` on `<body>`
and mounts the rendered write-up into `<div id="project-detail">`.

A project **added from the Admin Studio has no page of its own**, because publishing only
ever commits `data/*.json` and cannot create a file. Leave `href` blank and the project is
served by the generic `pages/project.html?id=<id>` instead, from the same renderer. The
gallery card works out which URL to use on its own.

### What a project holds

Each entry in `data/projects.json` has the card fields at the top level and everything on
its detail page under `detail`:

```jsonc
{
  "id": "ambunova",                 // lowercase letters, numbers, hyphens — the ?id= value
  "href": "project-ambunova.html",  // blank = served at project.html?id=<id>
  "title": "AmbuNova",
  "tag": "Team Project",
  "year": "2026",
  "summary": "…",                   // the card blurb
  "stack": ["Flutter", "Firebase"], // chips on the card
  "more": 4,                        // "+4 more" after the chips

  "detail": {
    "links":     { "github": "…", "linkedin": "…", "demo": "" },
    "video":     { "url": "…", "title": "AmbuNova project video" },
    "overview":  "prose paragraph…",
    "built":     ["…"],             // What I built
    "learned":   ["…"],             // What I learned
    "future":    ["…"],             // Future ideas
    "futureNote": "…",              // small note under Future ideas
    "techStack": ["…"],             // sidebar list — richer than the card's `stack`
    "credits":   { "developer": "…", "organization": "…", "supervisor": "…",
                   "teammates": "…", "specialThanks": "…" },
    "media":     [{ "image": "/projects/x.png", "title": "…", "caption": "…" }],
    "documents": [{ "title": "…", "description": "…",
                    "file": "/projects/x.pdf", "embed": true }]
  }
}
```

**Anything left blank or empty disappears** — a section, a credit row, a link button. That
is how one renderer covers six very different pages, and why a new project can start with
just a title and grow.

The **video** takes the URL you'd normally copy from the address bar — a LinkedIn post
(`…/posts/…activity-7468748903484579840-…`) or a YouTube link (`watch?v=`, `youtu.be/`).
`js/project-detail.js` derives the embed URL from it; a URL it doesn't recognise simply
hides the video rather than showing a broken frame. `documents` with `embed: true` are
shown in an inline viewer (PDFs); the rest become download buttons.

---

## Project layout

```
├── index.html                 # redirect → /pages/index.html
├── pages/                     # all real HTML pages
│   ├── index.html
│   ├── projects.html
│   ├── certificates.html
│   ├── message.html
│   ├── admin.html             # Admin Studio (private editor)
│   ├── project.html           # generic detail page — project.html?id=<id>
│   └── project-*.html         # the six original detail pages (shells)
├── data/                      # editable site content (JSON)
│   ├── hero.json              # headline, roles, buttons, stats, portrait
│   ├── about.json             # about paragraphs + education cards
│   ├── skills.json            # skill groups
│   ├── experience.json        # internships + society roles
│   ├── projects.json          # gallery cards + every detail page
│   ├── certificates.json      # certificate gallery + filter categories
│   ├── contact.json           # email, LinkedIn, GitHub, location
│   └── meta.json              # identity, footer, page titles/descriptions
├── css/
│   ├── styles.css
│   └── admin.css              # Admin Studio layout chrome
├── js/
│   ├── site.js                # menu, scroll, preloader, identity binding (all pages)
│   ├── render.js              # builds sections from data/*.json
│   ├── home.js                # home sections + typewriter
│   ├── projects.js            # project cards
│   ├── project.js             # detail page entry (dedicated + generic)
│   ├── project-detail.js      # builds a detail page from projects.json
│   ├── certificates.js        # certificate cards + filter buttons
│   ├── contact.js             # form checks + send
│   ├── admin.js               # Admin Studio (forms, drafts, publish)
│   └── admin-preview.js       # live previews for every admin section
├── public/                    # images, PDFs, resume
├── vite.config.js
├── vercel.json
└── package.json
```

---

## Getting started

Needs Node.js 18+.

```bash
npm install
npm run dev       # opens /pages/index.html
npm run build     # creates dist/
npm run preview   # preview the dist build
```

---

## Editing content — the Admin Studio

Open **`/pages/admin.html`** (it is not linked from the public site). The first time,
it asks you to create a password for that browser; afterwards it unlocks with it.

The workflow:

1. **Edit** any section (Hero, About & Education, Skills, Experience, Projects,
   Certificates, Contact, Site meta). Drafts autosave to the browser as you type,
   so a refresh never loses work. **Every section shows a live preview** of the
   real thing above the form — see [Live previews](#live-previews) below.
2. **Publish changes** — commits the edited `data/*.json` straight to GitHub and
   Vercel redeploys automatically. Live in about a minute, works from a phone too.

### Live previews

Each section previews itself as you type, using the site's own rendering code:

| Section           | What the preview shows                                               |
| ----------------- | -------------------------------------------------------------------- |
| Hero              | The whole hero — badge, name, roles, intro, buttons, stats, portrait |
| About & Education | The about paragraphs and every education card                        |
| Skills            | The full skills grid, with the automatic group counters              |
| Experience        | The timeline, card by card                                           |
| Projects          | The gallery card **and the whole detail page** you are editing       |
| Certificates      | The card you are editing (click into a card to switch)               |
| Contact           | The contact call-to-action panel                                     |
| Site meta         | Browser tabs, a search-result mock per page, and the footer          |

The card-shaped previews call the **same functions** `js/render.js` uses on the
live pages (`buildEducationCard`, `buildSkillGroupCard`, `buildExperienceCard`,
`buildProjectCard`, `buildCertCard`, …), so a preview cannot drift from the real
site. Only the hero layout, the contact panel and the meta mock-ups are composed
separately, in `js/admin-preview.js`, because those have no JS-built markup to
reuse.

Two extras worth knowing: the **Site meta** preview flags titles over 60
characters and descriptions over 155, the points where Google starts trimming
them; and **Hide preview** (top-right of the preview box) folds it away when you
want the form higher up the screen — the choice is remembered per browser.

Links inside a preview are deliberately dead, so clicking a rendered button
never navigates you out of the editor.

### One-time publish setup (per device)

1. GitHub → **Settings → Developer settings → Personal access tokens →
   Fine-grained tokens → Generate new token**
2. Repository access: **Only select repositories** → `My-Portfolio`
3. Permissions: **Contents → Read and write** (nothing else)
4. In the Admin Studio press **⚙** (or the Publish button the first time) and paste
   the token. It is stored only in that browser's localStorage — never in the repo.

Set an expiry you're comfortable with; when the token expires, just generate a new
one and paste it again. After publishing from another device, run `git pull` on the
PC before editing files locally, so the local copy has the new content.

### Editing from more than one device

Publishing re-reads each `data/*.json` from GitHub first and compares it with the
copy the editor started from. Three outcomes:

- **Unchanged** — it publishes normally.
- **Already the same content** — nothing to commit; the studio just catches up.
- **Changed elsewhere** — it stops and asks, instead of overwriting the newer
  content. Choose _Load GitHub's version_ (drop your draft for those files) or
  _Publish mine anyway_ (deliberately replace it).

**Refresh from GitHub** (in the sidebar) pulls the latest content into the studio at
any time — use it before editing on a second device and the prompt never appears.
Sections you have unpublished drafts in keep their drafts.

Every edited section is validated before a publish, not just the one on screen, and
the JSON is checked against the same rules as `npm run validate` — so a broken file
is refused in the studio rather than failing the Vercel build a minute later.

If `git pull` ever reports a **merge conflict**, do not commit until the conflict is
resolved (no `<<<<<<<` markers left in any file). Every build runs
`npm run validate` first — invalid JSON or leftover conflict markers fail the build
on purpose, so a broken `data/*.json` cannot go live on Vercel again.

### Manual fallback (no token needed)

1. **Export** — _Download hero.json_ (per section) or _Export JSON_ for all files.
2. **Replace** the downloaded files inside the **`data/`** folder of this project.
3. **Commit & push** — Vercel rebuilds and the live site updates.

Notes:

- New images/PDFs still go under `public/` — link them with a leading slash,
  e.g. `/assets/photo.png` or `/certs/file.png`.
- A brand-new project needs **no** new file: leave _Detail page (optional)_ blank and it is
  served at `project.html?id=<id>`. See [Project URLs](#project-urls).
- The password gate is a convenience lock, not bank security: the editor only ever
  changes JSON in _your_ browser, and nothing goes live until you publish (or push).
- Keep the GitHub token private — anyone with it can change this repo's contents.
  If a device is lost, revoke the token on GitHub (Settings → Developer settings).
- _Discard draft_ (per section) or _Discard all drafts_ returns to the published content.

You can also edit `data/*.json` directly in a code editor — the admin panel is just a
friendlier way to do the same thing.

---

## Deploy

Hosted on **Vercel**. Build: `npm run build` · output: `dist/`.

`@vercel/analytics` and `@vercel/speed-insights` load from `js/site.js`. Enable **Web Analytics** and **Speed Insights** in the Vercel dashboard if needed.

---

## Security (what this site does)

This is a static site, so there is no login database to “hack,” but these protections are in place:

| Protection                                                      | Where                    |
| --------------------------------------------------------------- | ------------------------ |
| HTTPS + HSTS, clickjacking block, MIME sniffing block           | `vercel.json` headers    |
| Content Security Policy (limits scripts, frames, form posts)    | `vercel.json`            |
| Contact form validation, honeypot, rate limit, safe DOM updates | `js/contact.js`          |
| Project `?id=` accepted only if it matches a project in the JSON | `js/project.js`          |
| External links use `rel="noreferrer"`                           | HTML pages               |

After deploy, confirm the contact form still sends and LinkedIn project videos still load. If a CSP rule is too strict, adjust `Content-Security-Policy` in `vercel.json`.

---

## License

Personal portfolio — all rights reserved © Muhammad Ahmad Bajwa.
