import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
import fs from 'fs'

const projectIds = [
  'cineverdex',
  'ambunova',
  'luxe-store',
  'mab-cricket-zone',
  'spaze-maze-shooter',
  'cs-department-website',
]

const projectInputs = projectIds.reduce((acc, id) => {
  acc[`project-${id}`] = resolve(__dirname, `pages/project-${id}.html`)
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
  // Absolute paths work well on Vercel (site is at domain root)
  base: '/',
  plugins: [tailwindcss(), removeHtmlFromAssets()],
  server: {
    open: '/pages/index.html',
  },
  build: {
    rollupOptions: {
      input: {
        // Small root redirect → /pages/index.html
        redirect: resolve(__dirname, 'index.html'),
        home: resolve(__dirname, 'pages/index.html'),
        projects: resolve(__dirname, 'pages/projects.html'),
        projectRedirect: resolve(__dirname, 'pages/project.html'),
        certificates: resolve(__dirname, 'pages/certificates.html'),
        message: resolve(__dirname, 'pages/message.html'),
        ...projectInputs,
      },
    },
  },
})
