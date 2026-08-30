/*
  ============================================
  validate-data.mjs — guardrail for /data JSON
  ============================================
  Runs before every Vite build (local + Vercel).
  Fails fast if any data/*.json file is invalid
  or still contains unresolved git conflict
  markers (<<<<<<< / ======= / >>>>>>>).
  ============================================
*/

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = path.join(root, "data");
const CONFLICT_RE = /^(<<<<<<<|=======|>>>>>>>)/m;

const files = fs
  .readdirSync(dataDir)
  .filter((name) => name.endsWith(".json"))
  .sort();

if (files.length === 0) {
  console.error("validate-data: no JSON files found in /data");
  process.exit(1);
}

let failed = false;

for (const name of files) {
  const full = path.join(dataDir, name);
  const text = fs.readFileSync(full, "utf8");

  if (CONFLICT_RE.test(text)) {
    console.error(
      "validate-data: " +
        name +
        " still has git conflict markers (<<<<<<< / ======= / >>>>>>>).\n" +
        "  Resolve the conflict, then commit again — do not push unresolved merges.",
    );
    failed = true;
    continue;
  }

  try {
    JSON.parse(text);
  } catch (err) {
    console.error(
      "validate-data: " + name + " is not valid JSON — " + err.message,
    );
    failed = true;
  }
}

if (failed) {
  process.exit(1);
}

/*
  projects.json also drives routing and the Vite inputs, so check the
  few things that would otherwise fail late (a broken build) or quietly
  (a card linking to a page that does not exist).
*/
const ID_RE = /^[a-z0-9-]+$/;

function checkProjects() {
  const file = path.join(dataDir, "projects.json");
  if (!fs.existsSync(file)) return false;

  const items = JSON.parse(fs.readFileSync(file, "utf8")).items;
  if (!Array.isArray(items)) {
    console.error("validate-data: projects.json has no items array");
    return true;
  }

  const problems = [];
  const seen = new Set();

  items.forEach((item, index) => {
    const where = 'projects.json items[' + index + '] ("' + (item.title || "untitled") + '")';

    if (!ID_RE.test(String(item.id || ""))) {
      problems.push(
        where + ": id must be lowercase letters, numbers and hyphens",
      );
    } else if (seen.has(item.id)) {
      problems.push(where + ': duplicate id "' + item.id + '"');
    } else {
      seen.add(item.id);
    }

    /* href is optional — without one the project is served by
       pages/project.html?id=<id>, which needs no file of its own */
    if (item.href) {
      const page = path.join(root, "pages", item.href);
      if (!fs.existsSync(page)) {
        problems.push(where + ": href points at missing pages/" + item.href);
      } else if (
        !fs.readFileSync(page, "utf8").includes('data-project-id="' + item.id + '"')
      ) {
        problems.push(
          where + ": pages/" + item.href + ' has no data-project-id="' + item.id + '"',
        );
      }
    }

    const detail = item.detail || {};
    (detail.media || []).forEach((figure, i) => {
      if (!figure || !String(figure.image || "").trim()) {
        problems.push(where + ": detail.media[" + i + "] has no image path");
      }
    });
    (detail.documents || []).forEach((doc, i) => {
      if (!doc || !String(doc.file || "").trim()) {
        problems.push(where + ": detail.documents[" + i + "] has no file path");
      }
      if (!doc || !String(doc.title || "").trim()) {
        problems.push(where + ": detail.documents[" + i + "] has no title");
      }
    });
  });

  problems.forEach((line) => console.error("validate-data: " + line));
  return problems.length > 0;
}

if (checkProjects()) {
  process.exit(1);
}

console.log("validate-data: OK — " + files.length + " files in /data");
