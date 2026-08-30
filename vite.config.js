import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
import fs from 'fs'

// The six original projects each own a pages/project-<id>.html shell and
// keep its filename in `href`. A project added from the Admin panel has no
// `href` — publishing only ever commits data/*.json, so it is served by
// pages/project.html?id=<id> and needs no input here.
const projectPages = JSON.parse(
  fs.readFileSync(resolve(__dirname, 'data/projects.json'), 'utf8'),
).items.filter((item) => item.href)

const projectInputs = projectPages.reduce((acc, item) => {
  acc[`project-${item.id}`] = resolve(__dirname, `pages/${item.href}`)
  return acc
}, {})

function removeHtmlFromAssets() {
  return {
    name: 'remove-html-from-assets',
    closeBundle() {
      const assetsDir = resolve(__dirname, 'dist/assets')
      if (!fs.existsSync(assetsDir)) return
      for (const name of fs.readdirSync(assetsDir)) {
        if (name.endsWith('.html')) {
          fs.unlinkSync(resolve(assetsDir, name))
        }
      }
    },
  }
}

export default defineConfig({
  // Relative base so CSS/JS resolve correctly from /pages/*.html
  base: './',
  plugins: [tailwindcss(), removeHtmlFromAssets()],
  server: {
    open: '/pages/index.html',
  },
  build: {
    cssCodeSplit: false,
    rollupOptions: {
      input: {
        redirect: resolve(__dirname, 'index.html'),
        home: resolve(__dirname, 'pages/index.html'),
        projects: resolve(__dirname, 'pages/projects.html'),
        project: resolve(__dirname, 'pages/project.html'),
        certificates: resolve(__dirname, 'pages/certificates.html'),
        message: resolve(__dirname, 'pages/message.html'),
        admin: resolve(__dirname, 'pages/admin.html'),
        ...projectInputs,
      },
    },
  },
})
