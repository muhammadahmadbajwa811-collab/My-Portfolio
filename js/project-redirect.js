/*
  Safe redirect for old project.html?id=... links.
  Only known ids are allowed (no open redirects).
*/

const raw = new URLSearchParams(location.search).get('id') || ''
const id = String(raw)
  .toLowerCase()
  .replace(/[^a-z0-9-]/g, '')

const map = {
  cineverdex: 'project-cineverdex.html',
  ambunova: 'project-ambunova.html',
  'luxe-store': 'project-luxe-store.html',
  'mab-cricket-zone': 'project-mab-cricket-zone.html',
  'spaze-maze-shooter': 'project-spaze-maze-shooter.html',
  'cs-department-website': 'project-cs-department-website.html',
}

location.replace(map[id] || 'projects.html')
