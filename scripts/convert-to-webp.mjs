/*
  One-off / repeatable: convert raster images under public/ to WebP.
  Skips SVG and PDF. Removes the original after a successful write.
*/

import fs from "fs";
import path from "path";
import sharp from "sharp";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const RASTER = /\.(png|jpe?g)$/i;

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, out);
    else if (RASTER.test(name)) out.push(full);
  }
  return out;
}

const files = walk(publicDir);
let converted = 0;

for (const file of files) {
  const out = file.replace(RASTER, ".webp");
  if (fs.existsSync(out)) fs.unlinkSync(out);

  await sharp(file)
    .webp({ quality: 82, effort: 4 })
    .toFile(out);

  fs.unlinkSync(file);
  converted++;
  const rel = path.relative(root, out).replace(/\\/g, "/");
  console.log("webp:", rel);
}

console.log("convert-to-webp: done —", converted, "files");
