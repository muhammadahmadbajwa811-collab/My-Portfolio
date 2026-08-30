/*
  ============================================
  admin.js — Admin Studio (private content editor)
  ============================================
  Loads the same /data JSON that the public site
  renders from, lets you edit it with friendly
  forms, autosaves drafts to localStorage, and
  exports fresh JSON files to drop into /data.

  Publishing flow:
    edit → Publish changes → one commit to GitHub
    → Vercel redeploys automatically

  Before writing, publish re-reads each data file
  from GitHub. If a file moved since this editor
  loaded it (published from another device), it
  asks instead of silently overwriting.

  Manual fallback: export JSON → replace files in
  /data → commit & push.
  ============================================
*/

import "../css/styles.css";
import "../css/admin.css";
import {
  previewHero,
  previewAbout,
  previewSkills,
  previewExperience,
  previewProject,
  previewCertificate,
  previewContact,
  previewMeta,
} from "./admin-preview.js";

import heroData from "../data/hero.json";
import aboutData from "../data/about.json";
import skillsData from "../data/skills.json";
import experienceData from "../data/experience.json";
import projectsData from "../data/projects.json";
import certificatesData from "../data/certificates.json";
import contactData from "../data/contact.json";
import metaData from "../data/meta.json";

/* ============================================
   State
   ============================================ */

const PUBLISHED = {
  hero: heroData,
  about: aboutData,
  skills: skillsData,
  experience: experienceData,
  projects: projectsData,
  certificates: certificatesData,
  contact: contactData,
  meta: metaData,
};

const DRAFT_KEY = "mabAdmin.draft.v1";
const PASS_KEY = "mabAdmin.passHash.v1";
const UNLOCK_KEY = "mabAdmin.unlocked";
const PREVIEW_KEY = "mabAdmin.previewHidden.v1";

const state = structuredClone(PUBLISHED);

/* merge saved draft over published values */
try {
  const raw = localStorage.getItem(DRAFT_KEY);
  if (raw) {
    const draft = JSON.parse(raw);
    Object.keys(PUBLISHED).forEach(function (key) {
      if (draft && typeof draft[key] === "object" && draft[key] !== null) {
        state[key] = draft[key];
      }
    });
  }
} catch (e) {
  /* corrupted draft — ignore */
}

let activeSection = "hero";
let saveTimer = null;

/* preview folded away? remembered per browser */
let previewHidden = false;
try {
  previewHidden = localStorage.getItem(PREVIEW_KEY) === "1";
} catch (e) {
  /* storage blocked — start with the preview open */
}

/* ============================================
   Small helpers
   ============================================ */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function getPath(obj, path) {
  return path.split(".").reduce(function (o, k) {
    return o == null ? undefined : o[k];
  }, obj);
}

function setPath(obj, path, value) {
  const keys = path.split(".");
  const last = keys.pop();
  const target = keys.reduce(function (o, k) {
    /* A draft saved before this field existed has no parent object
       to write into — create it rather than throwing. */
    if (o[k] === null || typeof o[k] !== "object") o[k] = {};
    return o[k];
  }, obj);
  target[last] = value;
}

function toast(message) {
  const node = document.getElementById("admin-toast");
  node.textContent = message;
  node.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(function () {
    node.classList.remove("show");
  }, 2600);
}

function saveDraft() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(function () {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
      const status = document.getElementById("save-status");
      status.textContent =
        "Draft saved · " +
        new Date().toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        });
      status.classList.remove("hidden");
    } catch (e) {
      toast("Could not save the draft (storage blocked or full).");
    }
    refreshNavBadges();
  }, 350);
}

function isDirty(sectionId) {
  return !sameJson(state[sectionId], PUBLISHED[sectionId]);
}

/* ============================================
   JSON comparison
   ============================================
   canonical() sorts object keys so that pure
   re-formatting or a reordered key never counts
   as a change. Array order still matters — it is
   the display order on the site.
   ============================================ */

function canonical(value) {
  if (Array.isArray(value)) {
    return value.map(function (item) {
      return canonical(item);
    });
  }
  if (value && typeof value === "object") {
    const sorted = {};
    Object.keys(value)
      .sort()
      .forEach(function (key) {
        sorted[key] = canonical(value[key]);
      });
    return sorted;
  }
  return value;
}

function sameJson(a, b) {
  return JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));
}

/* exactly how a data file is written to the repo */
function serialize(value) {
  return JSON.stringify(value, null, 2) + "\n";
}

/* ============================================
   Section schemas
   ============================================ */

const SECTIONS = [
  {
    id: "hero",
    label: "Hero",
    file: "hero.json",
    description:
      "The first screen of the home page — headline, typewriter roles, intro, buttons, stats and portrait.",
    preview: {
      mode: "section",
      label: "Live preview — the home page hero",
      build: function (hero, all) {
        return previewHero(hero, all.contact);
      },
    },
    fields: [
      { type: "heading", label: "Badge & headline" },
      { type: "text", path: "eyebrow", label: "Eyebrow badge", required: true },
      {
        type: "text",
        path: "greeting",
        label: "Greeting line",
        required: true,
      },
      {
        type: "lines",
        path: "nameLines",
        label: "Name (each row becomes one stacked line)",
        required: true,
      },
      {
        type: "lines",
        path: "roles",
        label: "Typewriter roles (one per row)",
        required: true,
      },
      { type: "heading", label: "Intro sentence" },
      {
        type: "textarea",
        path: "intro.before",
        label: "Intro — first part",
        required: true,
      },
      {
        type: "text",
        path: "intro.highlight",
        label: "Intro — first bold phrase",
      },
      {
        type: "text",
        path: "intro.mid",
        label: "Intro — middle (optional)",
      },
      {
        type: "text",
        path: "intro.highlight2",
        label: "Intro — second bold phrase (optional)",
      },
      {
        type: "text",
        path: "intro.after",
        label: "Intro — ending (usually just a full stop)",
      },
      { type: "heading", label: "Hero buttons" },
      {
        type: "text",
        path: "ctas.primary.label",
        label: "Primary button label",
        required: true,
      },
      {
        type: "url",
        path: "ctas.primary.href",
        label: "Primary button link",
        required: true,
      },
      {
        type: "text",
        path: "ctas.linkedin.label",
        label: "LinkedIn button label",
        required: true,
      },
      {
        type: "url",
        path: "ctas.linkedin.href",
        label: "LinkedIn button link",
        required: true,
      },
      {
        type: "text",
        path: "ctas.resume.label",
        label: "Resume button label",
        required: true,
      },
      {
        type: "url",
        path: "ctas.resume.href",
        label: "Resume file path",
        hint: "Put the PDF in public/resume/ and reference it like /resume/My-Resume.pdf",
        required: true,
      },
      {
        type: "array",
        path: "stats",
        label: "Quick stats",
        itemName: "Stat",
        itemTitle: function (item) {
          return item.value + " — " + item.label;
        },
        template: function () {
          return { value: "0", label: "New stat" };
        },
        fields: [
          { type: "text", path: "value", label: "Number", required: true },
          { type: "text", path: "label", label: "Label", required: true },
        ],
        twoCol: true,
      },
      { type: "heading", label: "Portrait card" },
      {
        type: "url",
        path: "portrait.image",
        label: "Portrait image path",
        hint: "Image lives in public/assets/",
        required: true,
      },
      {
        type: "text",
        path: "portrait.alt",
        label: "Portrait alt text",
        required: true,
      },
      {
        type: "text",
        path: "portrait.location",
        label: "Location line",
        required: true,
      },
      {
        type: "text",
        path: "portrait.name",
        label: "Name on portrait",
        required: true,
      },
      {
        type: "text",
        path: "portrait.caption",
        label: "Caption line",
        required: true,
      },
      {
        type: "lines",
        path: "marquee",
        label: "Scrolling skill ticker (one per row)",
        required: true,
      },
    ],
  },
  {
    id: "about",
    label: "About & Education",
    file: "about.json",
    description:
      "The “Fundamentals first” paragraphs and your education cards.",
    preview: {
      mode: "section",
      label: "Live preview — the about section and education cards",
      build: function (about) {
        return previewAbout(about);
      },
    },
    fields: [
      {
        type: "textList",
        path: "paragraphs",
        label: "About paragraphs",
        itemName: "Paragraph",
        required: true,
      },
      {
        type: "array",
        path: "education",
        label: "Education cards",
        itemName: "Education",
        itemTitle: function (item) {
          return item.degree || "New entry";
        },
        template: function () {
          return {
            degree: "",
            school: "",
            score: "",
            period: "",
            logo: "/assets/",
            logoAlt: "",
            details: "",
          };
        },
        fields: [
          {
            type: "text",
            path: "degree",
            label: "Degree / level",
            required: true,
          },
          { type: "text", path: "school", label: "Institute", required: true },
          {
            type: "text",
            path: "score",
            label: "Score (e.g. GPA 3.78 or A+)",
            required: true,
          },
          {
            type: "text",
            path: "period",
            label: "Period (e.g. 2025 — Present)",
            required: true,
          },
          {
            type: "url",
            path: "logo",
            label: "Logo path",
            hint: "Image in public/assets/",
            required: true,
          },
          { type: "text", path: "logoAlt", label: "Logo alt text" },
          {
            type: "textarea",
            path: "details",
            label: "Details",
            required: true,
          },
        ],
      },
    ],
  },
  {
    id: "skills",
    label: "Skills",
    file: "skills.json",
    description:
      "Skill groups on the home page. Group counters update automatically from the number of rows.",
    preview: {
      mode: "section",
      label: "Live preview — the skills grid",
      build: function (skills) {
        return previewSkills(skills);
      },
    },
    fields: [
      {
        type: "array",
        path: "groups",
        label: "Skill groups",
        itemName: "Group",
        itemTitle: function (item) {
          return item.title + " (" + item.items.length + ")";
        },
        template: function () {
          return { title: "New group", items: [] };
        },
        fields: [
          { type: "text", path: "title", label: "Group title", required: true },
          {
            type: "lines",
            path: "items",
            label: "Skills (one per row)",
            required: true,
          },
        ],
      },
    ],
  },
  {
    id: "experience",
    label: "Experience",
    file: "experience.json",
    description:
      "Internships and society roles shown on the home page timeline.",
    preview: {
      mode: "section",
      label: "Live preview — the experience timeline",
      build: function (experience) {
        return previewExperience(experience);
      },
    },
    fields: [
      {
        type: "array",
        path: "items",
        label: "Experience entries",
        itemName: "Entry",
        itemTitle: function (item) {
          return item.role + " · " + item.company;
        },
        template: function () {
          return {
            role: "",
            company: "",
            type: "Internship · Remote",
            period: "",
            logo: "/assets/",
            logoAlt: "",
            bullets: [],
            documents: [],
          };
        },
        fields: [
          { type: "text", path: "role", label: "Role", required: true },
          {
            type: "text",
            path: "company",
            label: "Company / society",
            required: true,
          },
          {
            type: "text",
            path: "type",
            label: "Type line (e.g. Internship · Remote)",
            required: true,
          },
          {
            type: "text",
            path: "period",
            label: "Period (e.g. Apr 2026)",
            required: true,
          },
          {
            type: "url",
            path: "logo",
            label: "Logo path",
            hint: "Image in public/assets/",
            required: true,
          },
          { type: "text", path: "logoAlt", label: "Logo alt text" },
          {
            type: "lines",
            path: "bullets",
            label: "Bullet points (one per row)",
            required: true,
          },
          {
            type: "array",
            path: "documents",
            label: "Attached documents (LinkedIn-style)",
            itemName: "Document",
            itemTitle: function (item) {
              return item.title || "Untitled document";
            },
            template: function () {
              return {
                title: "",
                href: "/docs/",
                thumb: "",
              };
            },
            fields: [
              {
                type: "text",
                path: "title",
                label: "Document title",
                required: true,
              },
              {
                type: "url",
                path: "href",
                label: "File path / URL",
                hint: "e.g. /docs/agreement.docx or /certs/file.webp",
                required: true,
              },
              {
                type: "url",
                path: "thumb",
                label: "Thumbnail image (optional)",
                hint: "e.g. /docs/agreement-thumb.webp",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    file: "projects.json",
    description:
      "The gallery cards and the whole detail page behind each one — video, write-up, tech stack, credits, diagrams and documents. Leave “Detail page” blank on a new project and it is served at project.html?id=<id>, so nothing else has to be created.",
    preview: {
      mode: "item",
      label: "Live preview — click into a project below to see it here",
      width: "w-full",
      build: function (project) {
        return previewProject(project);
      },
    },
    fields: [
      {
        type: "array",
        path: "items",
        label: "Projects",
        itemName: "Project",
        itemTitle: function (item) {
          return item.title || "New project";
        },
        template: function () {
          return {
            id: "",
            href: "",
            title: "",
            tag: "",
            year: String(new Date().getFullYear()),
            summary: "",
            stack: [],
            more: 0,
            detail: {
              links: { github: "", linkedin: "", demo: "" },
              video: { url: "", title: "" },
              overview: "",
              built: [],
              learned: [],
              future: [],
              futureNote: "",
              techStack: [],
              credits: {
                developer: "Muhammad Ahmad Bajwa",
                organization: "",
                supervisor: "",
                teammates: "",
                specialThanks: "",
              },
              media: [],
              documents: [],
            },
          };
        },
        fields: [
          { type: "heading", label: "Gallery card" },
          { type: "text", path: "title", label: "Title", required: true },
          {
            type: "text",
            path: "tag",
            label: "Top tag (e.g. Database Systems · Team Project)",
            required: true,
          },
          { type: "text", path: "year", label: "Year", required: true },
          {
            type: "text",
            path: "id",
            label: "Id",
            hint: "Lowercase, hyphens only — becomes project.html?id=…",
            required: true,
            pattern: /^[a-z0-9-]+$/,
            patternMessage: "Lowercase letters, numbers and hyphens only.",
          },
          {
            type: "url",
            path: "href",
            label: "Detail page (optional)",
            hint: "Only the six original projects have one. Leave blank to use project.html?id=<id>.",
          },
          {
            type: "textarea",
            path: "summary",
            label: "Summary",
            required: true,
          },
          {
            type: "lines",
            path: "stack",
            label: "Tech chips (one per row)",
            required: true,
          },
          {
            type: "number",
            path: "more",
            label: "Extra “+N” chip",
            hint: "Shows “+N” after the chips. Use 0 to hide it.",
          },

          { type: "heading", label: "Detail page — links" },
          {
            type: "url",
            path: "detail.links.github",
            label: "GitHub repository",
          },
          { type: "url", path: "detail.links.linkedin", label: "LinkedIn post" },
          {
            type: "url",
            path: "detail.links.demo",
            label: "Live site",
            hint: "Adds the “Live site →” button. Leave blank if there is none.",
          },

          {
            type: "heading",
            label: "Detail page — video",
            hint: "Paste the ordinary LinkedIn post URL or a YouTube link — the embed is worked out for you.",
          },
          {
            type: "url",
            path: "detail.video.url",
            label: "Video URL",
            hint: "Blank hides the video section.",
          },
          {
            type: "text",
            path: "detail.video.title",
            label: "Video frame title",
            hint: "Screen-reader label, e.g. “AmbuNova LinkedIn video”.",
          },

          { type: "heading", label: "Detail page — write-up" },
          {
            type: "textarea",
            path: "detail.overview",
            label: "Overview paragraph",
          },
          {
            type: "lines",
            path: "detail.built",
            label: "What I built (one bullet per row)",
          },
          {
            type: "lines",
            path: "detail.learned",
            label: "What I learned (one bullet per row)",
          },
          {
            type: "lines",
            path: "detail.future",
            label: "Future ideas (one bullet per row)",
            hint: "Empty hides the whole card.",
          },
          {
            type: "text",
            path: "detail.futureNote",
            label: "Future ideas — intro line",
          },

          { type: "heading", label: "Detail page — sidebar" },
          {
            type: "lines",
            path: "detail.techStack",
            label: "Tech stack chips (one per row)",
            hint: "Usually longer than the card chips above. Empty falls back to those.",
          },
          {
            type: "text",
            path: "detail.credits.developer",
            label: "Developer",
          },
          {
            type: "text",
            path: "detail.credits.organization",
            label: "Organization",
          },
          {
            type: "text",
            path: "detail.credits.supervisor",
            label: "Supervisor",
          },
          {
            type: "text",
            path: "detail.credits.teammates",
            label: "Teammates",
            hint: "One line, comma separated.",
          },
          {
            type: "text",
            path: "detail.credits.specialThanks",
            label: "Special thanks",
          },

          {
            type: "array",
            path: "detail.media",
            label: "Detail page — diagrams & media",
            hint: "Empty hides the section.",
            itemName: "Figure",
            itemTitle: function (item) {
              return item.title || "New figure";
            },
            template: function () {
              return { image: "/projects/", title: "", caption: "" };
            },
            fields: [
              {
                type: "url",
                path: "image",
                label: "Image path",
                hint: "e.g. /projects/ambunova/diagram.png",
                required: true,
              },
              { type: "text", path: "title", label: "Figure heading" },
              { type: "textarea", path: "caption", label: "Caption" },
            ],
          },

          {
            type: "array",
            path: "detail.documents",
            label: "Detail page — project documents",
            hint: "Empty hides the section.",
            itemName: "Document",
            itemTitle: function (item) {
              return item.title || "New document";
            },
            template: function () {
              return {
                title: "",
                description: "",
                file: "/projects/",
                embed: false,
              };
            },
            fields: [
              { type: "text", path: "title", label: "Title", required: true },
              {
                type: "textarea",
                path: "description",
                label: "Description",
              },
              {
                type: "url",
                path: "file",
                label: "File path",
                hint: "e.g. /projects/cineverdex/report.pdf",
                required: true,
              },
              {
                type: "toggle",
                path: "embed",
                label: "Show the PDF inline on the page",
                hint: "PDFs only. Otherwise it is just a link plus a download button.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "certificates",
    label: "Certificates",
    file: "certificates.json",
    description:
      "The full certificate gallery. Filter counts update automatically from the categories.",
    preview: {
      mode: "item",
      label: "Live preview — click into a card below to see it here",
      width: "mx-auto max-w-md",
      build: function (cert) {
        return previewCertificate(cert);
      },
    },
    fields: [
      {
        type: "lines",
        path: "categories",
        label: "Filter categories (one per row, order = button order)",
        required: true,
      },
      {
        type: "array",
        path: "items",
        label: "Certificates",
        itemName: "Certificate",
        itemTitle: function (item) {
          return item.title || "New certificate";
        },
        template: function () {
          return {
            category: state.certificates.categories[0] || "",
            title: "",
            issuer: "",
            issuerSub: "",
            issued: "Issued " + new Date().getFullYear(),
            description: "",
            image: "/certs/",
            imgAlt: "",
            logo: "",
            logoAlt: "",
            credentialId: "",
            credentialUrl: "",
          };
        },
        fields: [
          {
            type: "select",
            path: "category",
            label: "Category",
            options: function () {
              return state.certificates.categories;
            },
            required: true,
          },
          { type: "text", path: "title", label: "Title", required: true },
          { type: "text", path: "issuer", label: "Issuer", required: true },
          {
            type: "text",
            path: "issuerSub",
            label: "Issuer detail (shown after a ·)",
          },
          {
            type: "text",
            path: "issued",
            label: "Issued line (e.g. Issued Jul 14, 2026)",
            required: true,
          },
          {
            type: "textarea",
            path: "description",
            label: "Description",
            required: true,
          },
          {
            type: "url",
            path: "image",
            label: "Certificate image path",
            hint: "Image in public/certs/",
            required: true,
          },
          { type: "text", path: "imgAlt", label: "Image alt text" },
          {
            type: "url",
            path: "logo",
            label: "Issuer logo path",
            hint: "Leave empty to show the gold award badge instead",
          },
          { type: "text", path: "logoAlt", label: "Logo alt text" },
          {
            type: "text",
            path: "credentialId",
            label: "Credential ID (optional)",
          },
          {
            type: "url",
            path: "credentialUrl",
            label: "Credential link",
            hint: "Point it at the certificate image to show “View certificate”",
          },
        ],
      },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    file: "contact.json",
    description:
      "Email, profile links and location used across the site — header, footer, contact CTA and the message form.",
    preview: {
      mode: "section",
      label: "Live preview — the contact call-to-action",
      width: "mx-auto max-w-xl",
      build: function (contact) {
        return previewContact(contact);
      },
    },
    fields: [
      { type: "text", path: "email", label: "Email address", required: true },
      { type: "text", path: "phone", label: "Phone (with country code)" },
      { type: "text", path: "phoneDisplay", label: "Phone — display format" },
      {
        type: "url",
        path: "whatsapp",
        label: "WhatsApp chat URL (wa.me)",
      },
      {
        type: "url",
        path: "linkedin",
        label: "LinkedIn profile URL",
        required: true,
      },
      {
        type: "url",
        path: "github",
        label: "GitHub profile URL",
        required: true,
      },
      { type: "text", path: "location", label: "Location", required: true },
    ],
  },
  {
    id: "meta",
    label: "Site meta",
    file: "meta.json",
    description:
      "Identity, footer text, and browser-tab titles and descriptions.",
    preview: {
      mode: "section",
      label: "Live preview — browser tab, search result and footer",
      width: "mx-auto max-w-2xl",
      build: function (meta, all) {
        return previewMeta(meta, all.contact);
      },
    },
    fields: [
      { type: "text", path: "name", label: "Full name", required: true },
      { type: "text", path: "brand", label: "Brand initials", required: true },
      {
        type: "text",
        path: "footerTagline",
        label: "Footer tagline",
        required: true,
      },
      {
        type: "text",
        path: "copyright",
        label: "Copyright line",
        required: true,
      },
      { type: "heading", label: "Home page" },
      {
        type: "text",
        path: "pages.home.title",
        label: "Browser title",
        required: true,
      },
      {
        type: "textarea",
        path: "pages.home.description",
        label: "Search description",
        required: true,
      },
      { type: "heading", label: "Projects page" },
      {
        type: "text",
        path: "pages.projects.title",
        label: "Browser title",
        required: true,
      },
      {
        type: "textarea",
        path: "pages.projects.description",
        label: "Search description",
        required: true,
      },
      { type: "heading", label: "Certificates page" },
      {
        type: "text",
        path: "pages.certificates.title",
        label: "Browser title",
        required: true,
      },
      {
        type: "textarea",
        path: "pages.certificates.description",
        label: "Search description",
        required: true,
      },
      { type: "heading", label: "Contact page" },
      {
        type: "text",
        path: "pages.contact.title",
        label: "Browser title",
        required: true,
      },
      {
        type: "textarea",
        path: "pages.contact.description",
        label: "Search description",
        required: true,
      },
    ],
  },
];

/* ============================================
   Field builders
   ============================================ */

function fieldLabelNode(field) {
  const wrap = el("label", "admin-field");
  wrap.appendChild(el("span", null, field.label));
  if (field.hint) wrap.appendChild(el("span", "admin-hint", field.hint));
  return wrap;
}

function attachError(wrap) {
  const err = el("p", "admin-error hidden");
  wrap.appendChild(err);
  return err;
}

/*
  Builds one input/textarea/select bound to root[basePath + field.path].
  Registers a validator on the element for export-time checks.
*/
function buildInput(field, root, basePath, onChange) {
  const fullPath = basePath ? basePath + "." + field.path : field.path;

  /* A checkbox reads better with its label beside the box, so it
     builds its own wrapper instead of the stacked one below. */
  if (field.type === "toggle") {
    const row = el("label", "admin-field admin-toggle-row");
    const box = el("input", "admin-toggle");
    box.type = "checkbox";
    box.checked = getPath(root, fullPath) === true;
    box.addEventListener("change", function () {
      setPath(root, fullPath, box.checked);
      if (onChange) onChange();
      saveDraft();
    });
    const copy = el("span", "admin-toggle-copy");
    copy.appendChild(el("span", null, field.label));
    if (field.hint) copy.appendChild(el("span", "admin-hint", field.hint));
    row.appendChild(box);
    row.appendChild(copy);
    /* a checkbox always holds a valid value */
    box._validate = function () {
      return true;
    };
    box._focusable = box;
    return { wrap: row, input: box };
  }

  const wrap = fieldLabelNode(field);
  let input;

  if (field.type === "textarea") {
    input = el("textarea", "field-input min-h-24");
  } else if (field.type === "select") {
    input = el("select", "field-input");
    field.options().forEach(function (option) {
      const opt = el("option", null, option);
      opt.value = option;
      input.appendChild(opt);
    });
  } else if (field.type === "lines" || field.type === "textList") {
    /* handled elsewhere */
  } else {
    input = el("input", "field-input");
    input.type = field.type === "number" ? "number" : "text";
    if (field.type === "number") input.min = "0";
  }

  if (field.type === "lines") {
    input = el("textarea", "field-input min-h-24 font-mono !text-[13px]");
    const value = getPath(root, fullPath) || [];
    input.value = value.join("\n");
    input.addEventListener("input", function () {
      const list = input.value
        .split("\n")
        .map(function (line) {
          return line.trim();
        })
        .filter(Boolean);
      setPath(root, fullPath, list);
      if (onChange) onChange();
      clearFieldError(input);
      saveDraft();
    });
  } else {
    const current = getPath(root, fullPath);
    input.value = current === undefined || current === null ? "" : current;
    input.addEventListener("input", function () {
      let value = input.value;
      if (field.type === "number") value = Math.max(0, Number(value) || 0);
      setPath(root, fullPath, value);
      if (onChange) onChange();
      clearFieldError(input);
      saveDraft();
    });
    if (field.type === "select") {
      input.addEventListener("change", function () {
        setPath(root, fullPath, input.value);
        if (onChange) onChange();
        saveDraft();
      });
    }
  }

  wrap.appendChild(input);
  const err = attachError(wrap);

  input._validate = function () {
    const value = getPath(root, fullPath);
    let message = "";
    if (field.required) {
      const empty = Array.isArray(value)
        ? value.length === 0
        : String(value == null ? "" : value).trim() === "";
      if (empty) message = "This field is required.";
    }
    if (!message && field.pattern) {
      const text = String(value == null ? "" : value).trim();
      if (text && !field.pattern.test(text)) message = field.patternMessage;
    }
    if (!message && field.type === "url") {
      const text = String(value || "").trim();
      if (text && !/^(https?:\/\/|\/|[a-z0-9-]+\.html)/i.test(text)) {
        message =
          "Use a full URL (https://…), a /path, or a page like project-x.html";
      }
    }
    err.textContent = message;
    err.classList.toggle("hidden", !message);
    input.classList.toggle("field-input-error", Boolean(message));
    return !message;
  };
  input._focusable = input;

  return { wrap: wrap, input: input };
}

function clearFieldError(input) {
  input.classList.remove("field-input-error");
  const err = input.parentElement.querySelector(".admin-error");
  if (err) {
    err.textContent = "";
    err.classList.add("hidden");
  }
}

/* ============================================
   Section rendering
   ============================================ */

const validators = [];

function renderSection(sectionId) {
  activeSection = sectionId;
  const section = SECTIONS.find(function (s) {
    return s.id === sectionId;
  });
  const panel = document.getElementById("admin-panel");
  panel.replaceChildren();
  validators.length = 0;

  /* nav highlight */
  document
    .querySelectorAll("#admin-nav .admin-nav-btn")
    .forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.section === sectionId);
    });

  /* header */
  const head = el("div", "admin-section-head");
  const headText = el("div");
  const eyebrow = el("span", "eyebrow");
  eyebrow.appendChild(el("span", "eyebrow-dot"));
  eyebrow.appendChild(document.createTextNode(section.file));
  headText.appendChild(eyebrow);
  headText.appendChild(
    el("h1", "heading-xl mt-4 text-3xl sm:text-4xl", section.label),
  );
  const rule = el("span", "gold-rule");
  rule.setAttribute("aria-hidden", "true");
  headText.appendChild(rule);
  headText.appendChild(
    el(
      "p",
      "mt-3 max-w-2xl text-sm text-[var(--color-ink-soft)] sm:text-base",
      section.description,
    ),
  );
  head.appendChild(headText);

  const actions = el("div", "admin-actions");
  const download = el(
    "button",
    "btn-primary !px-5 !py-2.5 text-sm",
    "Download " + section.file,
  );
  download.type = "button";
  download.addEventListener("click", function () {
    exportSection(section);
  });
  const copy = el("button", "admin-chip-btn", "Copy JSON");
  copy.type = "button";
  copy.addEventListener("click", function () {
    navigator.clipboard
      .writeText(JSON.stringify(state[section.id], null, 2))
      .then(function () {
        toast(section.file + " copied to clipboard");
      })
      .catch(function () {
        toast("Clipboard is blocked in this browser");
      });
  });
  const discard = el("button", "admin-chip-btn", "Discard draft");
  discard.type = "button";
  discard.addEventListener("click", function () {
    if (!isDirty(section.id)) {
      toast("No draft changes in this section");
      return;
    }
    state[section.id] = structuredClone(PUBLISHED[section.id]);
    saveDraft();
    renderSection(section.id);
    toast("Draft discarded — back to the published " + section.file);
  });
  actions.appendChild(download);
  actions.appendChild(copy);
  actions.appendChild(discard);
  head.appendChild(actions);
  panel.appendChild(head);

  /* ----- live preview slot -----
     Two shapes, both re-rendered from `state` on every keystroke:
       mode "section" — the whole section, as the page shows it
       mode "item"    — one card from the section's list, the one
                        you last typed in or clicked into
     Links inside a preview are inert, so a stray click on a
     rendered button cannot navigate away from the editor. */
  const previewCfg = section.preview;
  let previewBody = null;
  let previewItem = null;

  if (previewCfg) {
    const preview = el("div", "admin-preview");

    const previewHead = el("div", "admin-preview-head");
    previewHead.appendChild(el("p", "admin-preview-label", previewCfg.label));
    const toggle = el(
      "button",
      "admin-chip-btn",
      previewHidden ? "Show preview" : "Hide preview",
    );
    toggle.type = "button";
    previewHead.appendChild(toggle);
    preview.appendChild(previewHead);

    previewBody = el(
      "div",
      "admin-preview-body " + (previewCfg.width || "w-full"),
    );
    if (previewHidden) previewBody.classList.add("hidden");
    preview.appendChild(previewBody);

    toggle.addEventListener("click", function () {
      previewHidden = !previewHidden;
      previewBody.classList.toggle("hidden", previewHidden);
      toggle.textContent = previewHidden ? "Show preview" : "Hide preview";
      try {
        localStorage.setItem(PREVIEW_KEY, previewHidden ? "1" : "0");
      } catch (e) {
        /* storage blocked — the choice just won't stick */
      }
      if (!previewHidden) paintPreview();
    });

    preview.addEventListener("click", function (event) {
      const link = event.target.closest("a");
      if (link) event.preventDefault();
    });
    panel.appendChild(preview);
  }

  /* the section's first array field — the source of "item" previews */
  function listItems() {
    const listField = section.fields.find(function (f) {
      return f.type === "array";
    });
    if (!listField) return [];
    return getPath(state[section.id], listField.path) || [];
  }

  /*
    Called with an item to pin the "item" preview to it, or with
    nothing to just re-render whatever is already showing. The
    repaint is debounced so holding a key down rebuilds the
    preview once per pause instead of once per character.
  */
  let previewTimer = null;

  function paintPreview() {
    if (!previewBody || previewHidden) return;

    let data;
    if (previewCfg.mode === "item") {
      const items = listItems();
      if (!items.length) {
        previewBody.replaceChildren(
          el("p", "admin-hint", "Nothing to preview yet — add an entry below."),
        );
        return;
      }
      /* the pinned item may have been deleted since */
      data = items.indexOf(previewItem) === -1 ? items[0] : previewItem;
      previewItem = data;
    } else {
      data = state[section.id];
    }

    try {
      previewBody.replaceChildren(previewCfg.build(data, state));
    } catch (e) {
      previewBody.replaceChildren(
        el(
          "p",
          "admin-hint",
          "Preview unavailable — a field below is still empty or malformed.",
        ),
      );
    }
  }

  function showPreview(item) {
    if (!previewBody) return;
    if (item) previewItem = item;
    clearTimeout(previewTimer);
    previewTimer = setTimeout(paintPreview, 90);
  }

  /* form */
  const form = el("div", "glass rounded-xl p-5 sm:p-7");
  const grid = el("div", "grid gap-5");
  form.appendChild(grid);

  section.fields.forEach(function (field) {
    if (field.type === "heading") {
      const sub = el("div", "mt-2");
      sub.appendChild(el("p", "admin-item-title", field.label));
      const smallRule = el("span", "gold-rule gold-rule-sm");
      smallRule.setAttribute("aria-hidden", "true");
      sub.appendChild(smallRule);
      grid.appendChild(sub);
      return;
    }

    if (field.type === "array" || field.type === "textList") {
      grid.appendChild(buildArrayEditor(field, state[section.id], showPreview));
      return;
    }

    const built = buildInput(field, state[section.id], "", showPreview);
    validators.push(built.input);
    grid.appendChild(built.wrap);
  });

  panel.appendChild(form);

  paintPreview();
}

/*
  Repeatable editor for arrays of objects (array) and
  arrays of paragraph strings (textList).

  `root` is the object the list hangs off: a whole section at the
  top level, or one item of an enclosing list when nested — which
  is how each project's media figures and documents are edited.

  `owners` is the chain of enclosing editors. Validators are tagged
  with the whole chain so an *outer* rebuild() also drops the ones
  a nested editor registered, instead of leaking them.
*/
function buildArrayEditor(field, root, showPreview, owners) {
  const container = el("div", owners ? "admin-nest" : null);
  container.appendChild(el("p", "admin-item-title", field.label));
  if (field.hint) container.appendChild(el("p", "admin-hint", field.hint));
  const listWrap = el("div", "mt-3");
  container.appendChild(listWrap);

  const chain = (owners || []).concat([field]);

  function items() {
    let list = getPath(root, field.path);
    if (!Array.isArray(list)) {
      /* missing in an older draft, or a project added before this
         field existed — start it empty rather than crashing */
      list = [];
      setPath(root, field.path, list);
    }
    return list;
  }

  function rebuild() {
    listWrap.replaceChildren();
    /* drop stale validators that belonged to this list, at any depth */
    for (let i = validators.length - 1; i >= 0; i--) {
      const owns = validators[i]._listOwners;
      if (owns && owns.indexOf(field) !== -1) validators.splice(i, 1);
    }

    items().forEach(function (item, index) {
      const card = el("div", "admin-item");

      const headRow = el("div", "admin-item-head");
      const title = el(
        "span",
        "admin-item-title",
        field.type === "textList"
          ? field.itemName + " " + (index + 1)
          : field.itemTitle(item) || field.itemName + " " + (index + 1),
      );
      headRow.appendChild(title);

      const controls = el("div", "flex items-center gap-1.5");
      const up = el("button", "admin-icon-btn", "↑");
      up.type = "button";
      up.title = "Move up";
      up.disabled = index === 0;
      up.addEventListener("click", function () {
        const list = items();
        [list[index - 1], list[index]] = [list[index], list[index - 1]];
        saveDraft();
        rebuild();
      });
      const down = el("button", "admin-icon-btn", "↓");
      down.type = "button";
      down.title = "Move down";
      down.disabled = index === items().length - 1;
      down.addEventListener("click", function () {
        const list = items();
        [list[index], list[index + 1]] = [list[index + 1], list[index]];
        saveDraft();
        rebuild();
      });
      const dupe = el("button", "admin-icon-btn", "⧉");
      dupe.type = "button";
      dupe.title = "Duplicate";
      dupe.addEventListener("click", function () {
        items().splice(index + 1, 0, structuredClone(item));
        saveDraft();
        rebuild();
      });
      const remove = el("button", "admin-icon-btn danger", "✕");
      remove.type = "button";
      remove.title = "Delete";
      remove.addEventListener("click", function () {
        if (
          !confirm(
            "Delete this " +
              field.itemName.toLowerCase() +
              "? You can rebuild it, but the text will be gone.",
          )
        ) {
          return;
        }
        items().splice(index, 1);
        saveDraft();
        rebuild();
      });
      controls.appendChild(up);
      controls.appendChild(down);
      controls.appendChild(dupe);
      controls.appendChild(remove);
      headRow.appendChild(controls);
      card.appendChild(headRow);

      if (field.type === "textList") {
        /* one textarea bound to a string in the array */
        const input = el("textarea", "field-input min-h-28");
        input.value = item;
        input.addEventListener("input", function () {
          items()[index] = input.value;
          if (showPreview) showPreview();
          clearFieldError(input);
          saveDraft();
        });
        card.appendChild(input);
        const err = attachError(card);
        input._validate = function () {
          const bad = field.required && !items()[index].trim();
          err.textContent = bad
            ? "This paragraph is empty — write something or delete it."
            : "";
          err.classList.toggle("hidden", !bad);
          input.classList.toggle("field-input-error", bad);
          return !bad;
        };
        input._listOwners = chain;
        validators.push(input);
      } else {
        const inner = el("div", field.twoCol ? "admin-grid-2" : "grid gap-4");
        field.fields.forEach(function (sub) {
          if (sub.type === "heading") {
            const divider = el("div", "admin-sub-head");
            divider.appendChild(el("p", "admin-item-title", sub.label));
            const smallRule = el("span", "gold-rule gold-rule-sm");
            smallRule.setAttribute("aria-hidden", "true");
            divider.appendChild(smallRule);
            if (sub.hint) divider.appendChild(el("p", "admin-hint", sub.hint));
            inner.appendChild(divider);
            return;
          }

          if (sub.type === "array" || sub.type === "textList") {
            /* A list living inside this item (media, documents). Any
               edit in there still previews the item that owns it,
               never the nested row. */
            inner.appendChild(
              buildArrayEditor(
                sub,
                items()[index],
                showPreview
                  ? function () {
                      showPreview(items()[index]);
                    }
                  : null,
                chain,
              ),
            );
            return;
          }

          const built = buildInput(sub, items()[index], "", function () {
            title.textContent =
              field.itemTitle(items()[index]) ||
              field.itemName + " " + (index + 1);
            if (showPreview) showPreview(items()[index]);
          });
          built.input._listOwners = chain;
          validators.push(built.input);
          inner.appendChild(built.wrap);
        });
        card.appendChild(inner);
        if (showPreview) {
          card.addEventListener("focusin", function () {
            showPreview(items()[index]);
          });
        }
      }

      listWrap.appendChild(card);
    });

    const add = el(
      "button",
      "admin-add-btn",
      "+ Add " + field.itemName.toLowerCase(),
    );
    add.type = "button";
    add.addEventListener("click", function () {
      items().push(field.type === "textList" ? "" : field.template());
      saveDraft();
      rebuild();
    });
    listWrap.appendChild(add);

    /* adding, deleting, reordering or duplicating all land here */
    if (showPreview) showPreview();
  }

  rebuild();
  return container;
}

/* ============================================
   Export
   ============================================ */

function validateSection() {
  let firstBad = null;
  let ok = true;
  validators.forEach(function (input) {
    if (!input._validate()) {
      ok = false;
      if (!firstBad) firstBad = input;
    }
  });
  if (firstBad) {
    firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
    firstBad.focus({ preventScroll: true });
  }
  return ok;
}

/* ============================================
   Pre-publish checks
   ============================================
   validateSection() can only see the section on
   screen, so walk every edited section before a
   publish and stop on the first problem. The JSON
   check mirrors scripts/validate-data.mjs so a
   broken file is refused here instead of failing
   the Vercel build a minute later.
   ============================================ */

const CONFLICT_RE = /^(<<<<<<<|=======|>>>>>>>)/m;

function findDataProblem(section) {
  let text;
  try {
    text = serialize(state[section.id]);
  } catch (err) {
    return section.file + " could not be turned into JSON — " + err.message;
  }
  if (CONFLICT_RE.test(text)) {
    return (
      section.file + " still contains git conflict markers — clean that field."
    );
  }
  try {
    JSON.parse(text);
  } catch (err) {
    return section.file + " is not valid JSON — " + err.message;
  }
  return null;
}

function validateDirtySections(dirty) {
  const wasActive = activeSection;
  for (let i = 0; i < dirty.length; i++) {
    const section = dirty[i];
    renderSection(section.id);
    if (!validateSection()) {
      toast("Fix the highlighted field in " + section.label + " first");
      return false;
    }
    const problem = findDataProblem(section);
    if (problem) {
      toast(problem);
      return false;
    }
  }
  renderSection(wasActive);
  return true;
}

function downloadJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2) + "\n"], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(function () {
    URL.revokeObjectURL(url);
  }, 4000);
}

function exportSection(section) {
  if (!validateSection()) {
    toast("Fix the highlighted fields first");
    return;
  }
  downloadJson(section.file, state[section.id]);
  toast(section.file + " downloaded — replace it inside data/ and push");
}

function exportAll() {
  if (!validateSection()) {
    toast("Fix the highlighted fields in this section first");
    return;
  }
  SECTIONS.forEach(function (section, index) {
    setTimeout(function () {
      downloadJson(section.file, state[section.id]);
    }, index * 350);
  });
  toast("Downloading all 8 JSON files — replace the data/ folder and push");
}

/* ============================================
   Publish straight to GitHub
   ============================================
   Uses the GitHub Git Data API with a fine-grained
   personal access token (Contents: read & write on
   this repo only). The token lives in localStorage
   of this browser — it is never part of the site.
   One publish = one commit → Vercel redeploys.
   ============================================ */

const PUBLISH_KEY = "mabAdmin.publish.v1";

const PUBLISH_DEFAULTS = {
  owner: "muhammadahmadbajwa811-collab",
  repo: "My-Portfolio",
  branch: "main",
};

function getPublishConfig() {
  try {
    const raw = localStorage.getItem(PUBLISH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function openPublishModal(message) {
  const cfg = getPublishConfig() || PUBLISH_DEFAULTS;
  document.getElementById("publish-token").value = (cfg && cfg.token) || "";
  document.getElementById("publish-owner").value =
    cfg.owner || PUBLISH_DEFAULTS.owner;
  document.getElementById("publish-repo").value =
    cfg.repo || PUBLISH_DEFAULTS.repo;
  document.getElementById("publish-branch").value =
    cfg.branch || PUBLISH_DEFAULTS.branch;
  const error = document.getElementById("publish-error");
  error.textContent = message || "";
  error.classList.toggle("hidden", !message);
  document.getElementById("publish-modal").classList.remove("hidden");
}

function closePublishModal() {
  document.getElementById("publish-modal").classList.add("hidden");
  const tokenField = document.getElementById("publish-token");
  if (tokenField) tokenField.value = "";
}

async function githubRequest(cfg, method, path, body) {
  const response = await fetch("https://api.github.com" + path, {
    method: method,
    headers: {
      Authorization: "Bearer " + cfg.token,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    const detail = await response.json().catch(function () {
      return {};
    });
    const err = new Error(detail.message || "GitHub error " + response.status);
    err.status = response.status;
    throw err;
  }
  return response.json();
}

function decodeBase64Utf8(value) {
  const binary = atob(String(value).replace(/\s/g, ""));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder("utf-8").decode(bytes);
}

/* what one data file looks like on the branch right now.
   null = the file does not exist there yet. */
async function fetchRemoteSection(cfg, section) {
  const path =
    "/repos/" +
    cfg.owner +
    "/" +
    cfg.repo +
    "/contents/data/" +
    section.file +
    "?ref=" +
    encodeURIComponent(cfg.branch);
  let res;
  try {
    res = await githubRequest(cfg, "GET", path);
  } catch (err) {
    if (err.status === 404) return null;
    throw err;
  }
  if (res.encoding !== "base64" || typeof res.content !== "string") {
    throw new Error("GitHub returned no readable content for " + section.file);
  }
  return JSON.parse(decodeBase64Utf8(res.content));
}

/* take GitHub's version as both the baseline and the draft */
function adoptRemote(sectionId, remote) {
  PUBLISHED[sectionId] = structuredClone(remote);
  state[sectionId] = structuredClone(remote);
}

/* ============================================
   Conflict prompt
   ============================================ */

let conflictResolver = null;

function settleConflict(choice) {
  document.getElementById("conflict-modal").classList.add("hidden");
  const resolve = conflictResolver;
  conflictResolver = null;
  if (resolve) resolve(choice);
}

function askAboutConflicts(sections) {
  const list = document.getElementById("conflict-list");
  list.replaceChildren();
  sections.forEach(function (section) {
    list.appendChild(el("li", null, "data/" + section.file));
  });
  document.getElementById("conflict-modal").classList.remove("hidden");
  return new Promise(function (resolve) {
    conflictResolver = resolve;
  });
}

function initConflictModal() {
  document
    .getElementById("conflict-reload")
    .addEventListener("click", function () {
      settleConflict("reload");
    });
  document
    .getElementById("conflict-overwrite")
    .addEventListener("click", function () {
      settleConflict("overwrite");
    });
  document
    .getElementById("conflict-cancel")
    .addEventListener("click", function () {
      settleConflict("cancel");
    });
  document
    .getElementById("conflict-close")
    .addEventListener("click", function () {
      settleConflict("cancel");
    });
  document
    .getElementById("conflict-modal")
    .addEventListener("click", function (event) {
      if (event.target === event.currentTarget) settleConflict("cancel");
    });
}

/* ============================================
   Pull the latest content into the studio
   ============================================ */

async function refreshFromGitHub() {
  const cfg = getPublishConfig();
  if (!cfg || !cfg.token) {
    openPublishModal(
      "Add your GitHub token first — the studio needs it to read the latest content.",
    );
    return;
  }

  const btn = document.getElementById("refresh-remote");
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Refreshing…";

  try {
    let updated = 0;
    let kept = 0;
    for (let i = 0; i < SECTIONS.length; i++) {
      const section = SECTIONS[i];
      const remote = await fetchRemoteSection(cfg, section);
      if (remote === null || sameJson(remote, PUBLISHED[section.id])) continue;
      if (isDirty(section.id)) {
        /* keep the draft, but measure it against reality from now on */
        PUBLISHED[section.id] = structuredClone(remote);
        kept++;
      } else {
        adoptRemote(section.id, remote);
        updated++;
      }
    }
    renderSection(activeSection);
    refreshNavBadges();
    saveDraft();
    if (!updated && !kept) {
      toast("Already up to date with GitHub");
    } else {
      toast(
        "Refreshed — " +
          updated +
          " section(s) updated" +
          (kept ? ", " + kept + " kept as your draft" : ""),
      );
    }
  } catch (err) {
    if (err.status === 401) {
      openPublishModal(
        "GitHub rejected the token (expired or wrong). Create a new one and save again.",
      );
    } else {
      toast("Refresh failed: " + err.message);
    }
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
}

async function publishToGitHub() {
  const cfg = getPublishConfig();
  if (!cfg || !cfg.token) {
    openPublishModal();
    return;
  }

  const dirty = SECTIONS.filter(function (section) {
    return isDirty(section.id);
  });
  if (dirty.length === 0) {
    toast("Nothing to publish — no changes since the last publish");
    return;
  }
  if (!validateDirtySections(dirty)) {
    return;
  }

  const files = dirty
    .map(function (section) {
      return section.file;
    })
    .join(", ");
  if (
    !confirm(
      "Publish " +
        files +
        " to GitHub (" +
        cfg.owner +
        "/" +
        cfg.repo +
        " on " +
        cfg.branch +
        ")?\n\nVercel will redeploy the live site automatically.",
    )
  ) {
    return;
  }

  const btn = document.getElementById("publish-btn");
  btn.disabled = true;
  btn.textContent = "Checking…";

  const base = "/repos/" + cfg.owner + "/" + cfg.repo;
  try {
    /* proves the repo and branch exist, so a 404 below
       really means "that file is missing", nothing else */
    const ref = await githubRequest(
      cfg,
      "GET",
      base + "/git/ref/heads/" + cfg.branch,
    );

    /* preflight — did any of these files move since the
       editor loaded its baseline? */
    const write = [];
    const conflicts = [];
    for (let i = 0; i < dirty.length; i++) {
      const section = dirty[i];
      const remote = await fetchRemoteSection(cfg, section);
      if (remote === null || sameJson(remote, PUBLISHED[section.id])) {
        write.push(section);
      } else if (sameJson(remote, state[section.id])) {
        /* already published from somewhere else, same content */
        adoptRemote(section.id, remote);
      } else {
        conflicts.push({ section: section, remote: remote });
      }
    }

    let parentSha = ref.object.sha;

    if (conflicts.length > 0) {
      /* button stays disabled so a second publish cannot
         start while this prompt is open */
      btn.textContent = "Waiting…";
      const choice = await askAboutConflicts(
        conflicts.map(function (item) {
          return item.section;
        }),
      );

      if (choice === "reload") {
        conflicts.forEach(function (item) {
          adoptRemote(item.section.id, item.remote);
        });
        renderSection(activeSection);
        refreshNavBadges();
        saveDraft();
        toast("Loaded GitHub's version — nothing was published");
        return;
      }
      if (choice !== "overwrite") {
        refreshNavBadges();
        toast("Publish cancelled — GitHub is unchanged");
        return;
      }

      conflicts.forEach(function (item) {
        write.push(item.section);
      });

      /* the branch may have moved while the prompt was open */
      const fresh = await githubRequest(
        cfg,
        "GET",
        base + "/git/ref/heads/" + cfg.branch,
      );
      parentSha = fresh.object.sha;
    }

    if (write.length === 0) {
      refreshNavBadges();
      toast("GitHub already has this content — nothing to publish");
      return;
    }

    btn.textContent = "Publishing…";
    const parent = await githubRequest(
      cfg,
      "GET",
      base + "/git/commits/" + parentSha,
    );

    const tree = await githubRequest(cfg, "POST", base + "/git/trees", {
      base_tree: parent.tree.sha,
      tree: write.map(function (section) {
        return {
          path: "data/" + section.file,
          mode: "100644",
          type: "blob",
          content: serialize(state[section.id]),
        };
      }),
    });

    const commit = await githubRequest(cfg, "POST", base + "/git/commits", {
      message:
        "Update site content via Admin Studio (" +
        write
          .map(function (section) {
            return section.id;
          })
          .join(", ") +
        ")",
      tree: tree.sha,
      parents: [parentSha],
    });

    await githubRequest(cfg, "PATCH", base + "/git/refs/heads/" + cfg.branch, {
      sha: commit.sha,
    });

    /* the edited content is now the published content */
    write.forEach(function (section) {
      PUBLISHED[section.id] = structuredClone(state[section.id]);
    });
    refreshNavBadges();
    toast(
      "Published! Vercel is deploying — the live site updates in about a minute.",
    );
  } catch (err) {
    if (err.status === 401) {
      openPublishModal(
        "GitHub rejected the token (expired or wrong). Create a new one and save again.",
      );
    } else if (err.status === 403) {
      openPublishModal(
        "The token is not allowed to write here — it needs Contents: Read and write on this repo.",
      );
    } else if (err.status === 404) {
      openPublishModal(
        "Repo or branch not found — check owner, repo and branch, and that the token can access this repo.",
      );
    } else if (err.status === 409 || err.status === 422) {
      toast("GitHub moved while publishing — press Publish changes again.");
    } else {
      toast("Publish failed: " + err.message);
    }
  } finally {
    btn.disabled = false;
    btn.textContent = "Publish changes";
  }
}

function initPublish() {
  initConflictModal();
  document
    .getElementById("refresh-remote")
    .addEventListener("click", refreshFromGitHub);
  document
    .getElementById("publish-btn")
    .addEventListener("click", publishToGitHub);
  document
    .getElementById("publish-settings")
    .addEventListener("click", function () {
      openPublishModal();
    });
  document
    .getElementById("publish-modal-close")
    .addEventListener("click", closePublishModal);
  document
    .getElementById("publish-modal")
    .addEventListener("click", function (event) {
      if (event.target === event.currentTarget) closePublishModal();
    });

  document
    .getElementById("publish-form")
    .addEventListener("submit", function (event) {
      event.preventDefault();
      const error = document.getElementById("publish-error");
      const cfg = {
        token: document.getElementById("publish-token").value.trim(),
        owner: document.getElementById("publish-owner").value.trim(),
        repo: document.getElementById("publish-repo").value.trim(),
        branch:
          document.getElementById("publish-branch").value.trim() || "main",
      };
      if (!cfg.token || !cfg.owner || !cfg.repo) {
        error.textContent = "Token, owner and repo are all required.";
        error.classList.remove("hidden");
        return;
      }
      localStorage.setItem(PUBLISH_KEY, JSON.stringify(cfg));
      closePublishModal();
      toast("Publish settings saved — press “Publish changes” when ready");
    });

  document
    .getElementById("publish-forget")
    .addEventListener("click", function () {
      localStorage.removeItem(PUBLISH_KEY);
      document.getElementById("publish-token").value = "";
      toast("Token removed from this device");
    });
}

/* ============================================
   Sidebar
   ============================================ */

function refreshNavBadges() {
  document
    .querySelectorAll("#admin-nav .admin-nav-btn")
    .forEach(function (btn) {
      const badge = btn.querySelector(".admin-nav-badge");
      badge.textContent = isDirty(btn.dataset.section) ? "edited" : "";
    });
}

function buildNav() {
  const nav = document.getElementById("admin-nav");
  nav.replaceChildren();
  SECTIONS.forEach(function (section) {
    const btn = el("button", "admin-nav-btn");
    btn.type = "button";
    btn.dataset.section = section.id;
    btn.appendChild(el("span", null, section.label));
    btn.appendChild(el("span", "admin-nav-badge"));
    btn.addEventListener("click", function () {
      renderSection(section.id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    nav.appendChild(btn);
  });
  refreshNavBadges();
}

/* ============================================
   Password gate
   ============================================ */

async function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map(function (b) {
      return b.toString(16).padStart(2, "0");
    })
    .join("");
}

function openStudio() {
  document.getElementById("admin-lock").classList.add("hidden");
  document.getElementById("admin-app").classList.remove("hidden");
  buildNav();
  renderSection(activeSection);
}

function initGate() {
  const stored = localStorage.getItem(PASS_KEY);
  const form = document.getElementById("lock-form");
  const password = document.getElementById("lock-password");
  const error = document.getElementById("lock-error");

  if (sessionStorage.getItem(UNLOCK_KEY) === "1") {
    openStudio();
    return;
  }

  if (!stored) {
    document.getElementById("lock-title").textContent = "Set up your studio";
    document.getElementById("lock-copy").textContent =
      "First time here on this browser — create an admin password (at least 6 characters). It is stored only on this device.";
    document.getElementById("lock-label").textContent = "Create a password";
    document.getElementById("lock-submit-label").textContent =
      "Create & open studio";
    password.autocomplete = "new-password";
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    error.classList.add("hidden");
    const value = password.value;

    if (!localStorage.getItem(PASS_KEY)) {
      if (value.length < 6) {
        error.textContent = "Use at least 6 characters.";
        error.classList.remove("hidden");
        return;
      }
      localStorage.setItem(PASS_KEY, await sha256(value));
      sessionStorage.setItem(UNLOCK_KEY, "1");
      openStudio();
      return;
    }

    if ((await sha256(value)) === localStorage.getItem(PASS_KEY)) {
      sessionStorage.setItem(UNLOCK_KEY, "1");
      openStudio();
    } else {
      error.textContent = "Wrong password — try again.";
      error.classList.remove("hidden");
      password.select();
    }
  });
}

/* ============================================
   Boot
   ============================================ */

document.getElementById("export-all").addEventListener("click", exportAll);

initPublish();

document.getElementById("discard-all").addEventListener("click", function () {
  if (
    !confirm(
      "Throw away ALL draft changes and go back to the published content?",
    )
  )
    return;
  Object.keys(PUBLISHED).forEach(function (key) {
    state[key] = structuredClone(PUBLISHED[key]);
  });
  localStorage.removeItem(DRAFT_KEY);
  renderSection(activeSection);
  refreshNavBadges();
  toast("All drafts discarded");
});

initGate();
