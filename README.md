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
| Project detail | `pages/project-*.html`    | Full write-up for each project                      |
| Certificates   | `pages/certificates.html` | Filterable certificate gallery                      |
| Message        | `pages/message.html`      | Contact form → Gmail                                |
| Admin Studio   | `pages/admin.html`        | Private content editor (not linked anywhere)        |

The root `index.html` only redirects visitors to `pages/index.html` (so `/` works on Vercel).

**Content lives in `data/*.json`.** The page layouts stay in HTML, but the text-heavy
parts (hero, about, education, skills, experience, project cards, certificates,
contact links, page titles) are rendered from the JSON files by `js/render.js` at load
time, and bundled by Vite at build time — the deployed site is still fully static.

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
│   ├── project.html           # old ?id= links redirect here
│   └── project-*.html
├── data/                      # editable site content (JSON)
│   ├── hero.json              # headline, roles, buttons, stats, portrait
│   ├── about.json             # about paragraphs + education cards
│   ├── skills.json            # skill groups
│   ├── experience.json        # internships + society roles
│   ├── projects.json          # project cards on the gallery page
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
│   ├── certificates.js        # certificate cards + filter buttons
│   ├── contact.js             # form checks + send
│   └── admin.js               # Admin Studio (forms, drafts, export)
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
   so a refresh never loses work. Projects and certificates show a **live preview**
   of the real card while you type.
2. **Publish changes** — commits the edited `data/*.json` straight to GitHub and
   Vercel redeploys automatically. Live in about a minute, works from a phone too.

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
- A brand-new project card still needs its own `pages/project-<id>.html` detail page
  (and an entry in `vite.config.js`'s `projectIds`).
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
| Safe project redirects (whitelist only)                         | `js/project-redirect.js` |
| External links use `rel="noreferrer"`                           | HTML pages               |

After deploy, confirm the contact form still sends and LinkedIn project videos still load. If a CSP rule is too strict, adjust `Content-Security-Policy` in `vercel.json`.

---

## License

Personal portfolio — all rights reserved © Muhammad Ahmad Bajwa.
