# Muhammad Ahmad Bajwa — Portfolio

Personal portfolio website for **Muhammad Ahmad Bajwa** — Computer Science student (CS-29) at UET Lahore, full stack developer, and cybersecurity enthusiast.

**LinkedIn:** [muhammad-ahmad-bajwa-b7594b381](https://www.linkedin.com/in/muhammad-ahmad-bajwa-b7594b381)  
**GitHub:** [muhammadahmadbajwa811-collab](https://github.com/muhammadahmadbajwa811-collab)

---

## How this site is built

Classic multi-page site: **HTML for content**, **CSS for style**, **JavaScript only for interactivity**.

Vite + Tailwind build the production files into `dist/` (published on Vercel).

| Page | File | What it is |
| ---- | ---- | ---------- |
| Home | `pages/index.html` | Hero, about, education, skills, experience, contact |
| Projects | `pages/projects.html` | List of project cards |
| Project detail | `pages/project-*.html` | Full write-up for each project |
| Certificates | `pages/certificates.html` | Filterable certificate gallery |
| Message | `pages/message.html` | Contact form → Gmail |

The root `index.html` only redirects visitors to `pages/index.html` (so `/` works on Vercel).

---

## Project layout

```
├── index.html                 # redirect → /pages/index.html
├── pages/                     # all real HTML pages
│   ├── index.html
│   ├── projects.html
│   ├── certificates.html
│   ├── message.html
│   ├── project.html           # old ?id= links redirect here
│   └── project-*.html
├── css/
│   └── styles.css
├── js/
│   ├── site.js                # menu, scroll, preloader (all pages)
│   ├── home.js                # typewriter on home
│   ├── certificates.js        # filter buttons
│   └── contact.js             # form checks + send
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

## Editing content

Edit files inside **`pages/`**. Put new images/PDFs under `public/` and link them with a leading slash, for example `/assets/photo.png` or `/certs/file.png`.

Contact form email is set in `js/contact.js` (`MY_EMAIL`).

---

## Deploy

Hosted on **Vercel**. Build: `npm run build` · output: `dist/`.

`@vercel/analytics` and `@vercel/speed-insights` load from `js/site.js`. Enable **Web Analytics** and **Speed Insights** in the Vercel dashboard if needed.

---

## License

Personal portfolio — all rights reserved © Muhammad Ahmad Bajwa.
