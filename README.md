# Muhammad Ahmad Bajwa — Portfolio

A 3D, animated personal portfolio built with React, Three.js and Tailwind CSS. Content is sourced
from the LinkedIn profile at
[linkedin.com/in/muhammad-ahmad-bajwa-b7594b381](https://www.linkedin.com/in/muhammad-ahmad-bajwa-b7594b381).

## Tech stack

| Purpose        | Library                                    |
| -------------- | ------------------------------------------ |
| Framework      | React 19 + Vite 8                          |
| 3D rendering   | Three.js, @react-three/fiber, @react-three/drei |
| Animation      | Framer Motion                              |
| Styling        | Tailwind CSS 4                             |
| Fonts          | Sora, JetBrains Mono                       |

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # preview the production bundle
```

## Editing your content

Everything shown on the page — bio, skills, experience, projects, certifications and education —
lives in a single file:

```
src/data/profile.js
```

Update the arrays there and the UI follows automatically. To swap the portrait, replace
`src/assets/ahmad.png` with a new image of the same name.

## Structure

```
src/
  App.jsx                 page composition
  index.css               Tailwind theme, glassmorphism and keyframes
  data/profile.js         all portfolio content
  assets/ahmad.png        portrait
  three/
    BackgroundScene.jsx   fixed starfield, drifting blobs, camera parallax
    HeroCore.jsx          orbiting atom centrepiece with electron trails
  components/
    Preloader.jsx         boot animation
    CursorGlow.jsx        pointer spotlight (desktop only)
    Navbar.jsx            scroll-spy nav + scroll progress bar
    Hero.jsx              typewriter intro, stats, marquee
    About.jsx             portrait tilt card, bio, education
    Skills.jsx            grouped skill cards
    Experience.jsx        scroll-driven timeline
    Projects.jsx          project tilt cards
    Certifications.jsx    credential tilt cards
    Contact.jsx           call to action
    Footer.jsx
    ui/Section.jsx        section shell + heading
    ui/TiltCard.jsx       3D tilt + spotlight wrapper
```

## Deploying

The build output is a fully static `dist/` folder and `base` is set to `./`, so it works on any
static host.

- **Vercel / Netlify** — build command `npm run build`, output directory `dist`.
- **GitHub Pages** — push `dist/` to a `gh-pages` branch, or use an action that builds and publishes it.

## Notes on accessibility and performance

- All motion is disabled for users with `prefers-reduced-motion: reduce`.
- The cursor spotlight only mounts on devices with a fine pointer.
- Canvas device pixel ratio is capped so the 3D scenes stay smooth on laptops and phones.
