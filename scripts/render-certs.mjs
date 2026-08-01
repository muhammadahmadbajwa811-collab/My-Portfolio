import { pdf } from 'pdf-to-img'
import fs from 'node:fs/promises'
import path from 'node:path'

const DOCS = 'C:/Users/user/OneDrive/Documents'

const jobs = [
  [`${DOCS}/Linkedin Full Stack Developer Certificates.pdf`, 'linkedin'],
  [`${DOCS}/Google CyberSecurity Certificates.pdf`, 'google'],
  [`${DOCS}/Digiskills Certificates.pdf`, 'digiskills'],
  [`${DOCS}/Code Alpha and Decode labs Certificates.pdf`, 'internship'],
  [`${DOCS}/My Certificates.pdf`, 'extra'],
]

const outDir = 'public/certs'
await fs.mkdir(outDir, { recursive: true })

for (const [file, slug] of jobs) {
  let i = 0
  const doc = await pdf(file, { scale: 2 })
  for await (const page of doc) {
    i++
    const name = `${slug}-${String(i).padStart(2, '0')}.png`
    await fs.writeFile(path.join(outDir, name), page)
    console.log('wrote', name)
  }
}
console.log('done')
