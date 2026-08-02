# Muhammad Ahmad Bajwa — Portfolio

Personal portfolio for **Muhammad Ahmad Bajwa** — Computer Science student at UET Lahore, full stack developer and cybersecurity enthusiast.

Live content is based on his LinkedIn profile:  
[linkedin.com/in/muhammad-ahmad-bajwa-b7594b381](https://www.linkedin.com/in/muhammad-ahmad-bajwa-b7594b381)

## Features

- Navy + gold theme inspired by the UET CS Department AICT site
- Lightweight atmosphere grid (no WebGL / starfield)
- Multi-page routing so Projects and Certificates load only when opened
- Downloadable professional PDF CV from the hero
- Responsive layout for desktop, tablet and mobile
- Certificate images, issuer logos and credential links
- Framer Motion scroll animations with `prefers-reduced-motion` support

## Tech stack

| Purpose   | Library                          |
| --------- | -------------------------------- |
| Framework | React 19 + Vite 8                |
| Routing   | React Router (HashRouter)        |
| Animation | Framer Motion                    |
| Styling   | Tailwind CSS 4                   |
| Fonts     | Sora, Outfit, IBM Plex Mono      |

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # preview the production bundle
```

**Important:** Use the Vite URL (`http://localhost:5173` or `http://127.0.0.1:5173`) while developing. Opening `dist/index.html` directly shows a stale build until you run `npm run build` again.

## Pages

| Route (hash)        | Contents                                      |
| ------------------- | --------------------------------------------- |
| `/#/`               | Home — Hero, About, Skills, Experience, Contact |
| `/#/projects`       | Full projects gallery (lazy-loaded)           |
| `/#/certificates`   | Certificates gallery with filters (lazy-loaded) |
| `/#/message`        | Contact form — sends messages to Gmail        |

## Editing content

All copy and data live in one file:

```
src/data/profile.js
```

Update bio, skills, experience, projects, certifications, education and nav links there.  
Swap the portrait by replacing `src/assets/ahmad.png`.

### CV

- HTML source: `public/resume/Muhammad-Ahmad-Bajwa-CV.html`
- Downloadable PDF: `public/resume/Muhammad-Ahmad-Bajwa-CV.pdf`
- Hero button uses `profile.resume` from `src/data/profile.js`

To regenerate the PDF after editing the HTML (Chrome/Edge required):

```bash
# From the project root (PowerShell example)
$html = (Resolve-Path "public\resume\Muhammad-Ahmad-Bajwa-CV.html").Path
$pdf  = (Join-Path (Get-Location) "public\resume\Muhammad-Ahmad-Bajwa-CV.pdf")
$uri  = "file:///" + ($html -replace '\\','/')
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$pdf" "$uri"
```

### Logos & certificates

- Institution / issuer logos: `src/assets/logo-*.png`
- Certificate images: `public/certs/*.png`
- Helper scripts (optional): `scripts/render-certs.mjs`, `scripts/trim-certs.mjs`

## Project structure

```
src/
  App.jsx                 HashRouter + layout shell
  main.jsx
  index.css               Theme, glass panels, animations
  data/profile.js         All portfolio content
  assets/                 Portrait + logos
  pages/
    HomePage.jsx
    ProjectsPage.jsx
    CertificatesPage.jsx
  components/
    Hero.jsx              Intro, CTAs, CV download
    About.jsx             Bio + education
    Skills.jsx
    Experience.jsx
    Projects.jsx
    Certifications.jsx
    ExploreLinks.jsx      Home links to Projects / Certificates
    Contact.jsx
    Navbar.jsx / Footer.jsx
    Atmosphere.jsx         daylight grid + color washes
    Preloader.jsx
    ui/Section.jsx
    ui/TiltCard.jsx
public/
  certs/                  Certificate images
  resume/                 CV HTML + PDF
```

## Deploying

The build output is a static `dist/` folder with `base: './'`, so it works on most static hosts. Hash routing means deep links work without special server rewrite rules.

- **Vercel / Netlify** — build command `npm run build`, publish directory `dist`
- **GitHub Pages** — publish `dist/`, or use an action that builds and deploys it

## Performance notes

- Projects and Certificates are code-split and only load on their routes
- Heavy 3D / WebGL scenes and cursor glow were removed to keep scrolling smooth
- Glass blur is reduced on mobile; motion respects `prefers-reduced-motion`
- Certificate images use lazy loading

## Contact

- Email: muhammadahmadbajwa811@gmail.com  
- LinkedIn: [muhammad-ahmad-bajwa-b7594b381](https://www.linkedin.com/in/muhammad-ahmad-bajwa-b7594b381)
