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

console.log("validate-data: OK — " + files.length + " files in /data");
