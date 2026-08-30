import { createCanvas, loadImage } from '@napi-rs/canvas'
import fs from 'node:fs/promises'
import path from 'node:path'

const dir = 'public/certs'
const files = (await fs.readdir(dir)).filter((f) => f.endsWith('.png'))

// Trim near-white/near-transparent page margins around the certificate artwork.
const THRESHOLD = 242
const PAD = 14

for (const file of files) {
  const img = await loadImage(path.join(dir, file))
  const canvas = createCanvas(img.width, img.height)
  const ctx = canvas.getContext('2d')
  ctx.drawImage(img, 0, 0)
  const { data } = ctx.getImageData(0, 0, img.width, img.height)

  let minX = img.width
  let minY = img.height
  let maxX = 0
  let maxY = 0

  for (let y = 0; y < img.height; y++) {
    for (let x = 0; x < img.width; x++) {
      const i = (y * img.width + x) * 4
      const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]]
      const isBackground = a < 10 || (r > THRESHOLD && g > THRESHOLD && b > THRESHOLD)
      if (!isBackground) {
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
    }
  }

  if (maxX <= minX || maxY <= minY) {
    console.log('skip (blank?)', file)
    continue
  }

  minX = Math.max(0, minX - PAD)
  minY = Math.max(0, minY - PAD)
  maxX = Math.min(img.width - 1, maxX + PAD)
  maxY = Math.min(img.height - 1, maxY + PAD)

  const w = maxX - minX + 1
  const h = maxY - minY + 1
  const out = createCanvas(w, h)
  out.getContext('2d').drawImage(img, minX, minY, w, h, 0, 0, w, h)
  await fs.writeFile(path.join(dir, file), await out.encode('png'))
  console.log('trimmed', file, `${img.width}x${img.height} -> ${w}x${h}`)
}
console.log('done')
