/*
  ============================================
  project.js — project detail page entry
  ============================================
  Used by all six pages/project-<id>.html shells and
  by the generic pages/project.html?id=<id>.

  The six original pages keep their own URLs and name
  their project with a data-project-id on <body>. A
  project added later from the Admin panel has no HTML
  file of its own — publishing only ever commits
  data/*.json — so it is served by project.html?id=<id>
  instead. Both paths render the same article.
  ============================================
*/

import "./site.js";
import { buildProjectDetail } from "./project-detail.js";
import projects from "../data/projects.json";

/* Same filter the old project-redirect.js used: whatever
   arrives in ?id= can only ever be matched against the ids
   already in projects.json, so there is no open redirect. */
function cleanId(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "");
}

const fromBody = cleanId(document.body.dataset.projectId);
const fromQuery = cleanId(new URLSearchParams(location.search).get("id"));
const id = fromBody || fromQuery;

const project = (projects.items || []).find(function (item) {
  return cleanId(item.id) === id;
});

/* Unknown id — behave exactly as the old redirect stub did. */
if (!project) {
  location.replace("projects.html");
} else if (!fromBody && project.href) {
  /* Reached through project.html?id=… but this project owns a
     dedicated page: send it there so content never lives at
     two URLs. Keeps old ?id= links working. */
  location.replace(project.href);
} else {
  const mount = document.getElementById("project-detail");
  if (mount) mount.replaceChildren(buildProjectDetail(project));

  /* The six dedicated pages keep their hand-written <title> and
     meta description for SEO. The generic page serves any project,
     so its tab has to be named at runtime. */
  if (!fromBody) {
    document.title = project.title + " — Muhammad Ahmad Bajwa";
    const description = document.querySelector('meta[name="description"]');
    if (description && project.summary) {
      description.setAttribute("content", project.summary);
    }
  }
}
