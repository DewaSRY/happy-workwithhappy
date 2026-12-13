// Bundles only the Lucide icons used in src/ so icons render offline and in
// SSR HTML, without runtime requests to the Iconify API.
// Any quoted string in src/*.vue|ts that is a Lucide icon name is included
// (e.g. <AppIcon name="check" />, icon="arrow-right", 'menu').
// Re-run after adding icons:  npm run icons
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { getIcons } from '@iconify/utils'

const lucide = JSON.parse(readFileSync('node_modules/@iconify-json/lucide/icons.json', 'utf8'))
const available = new Set([...Object.keys(lucide.icons), ...Object.keys(lucide.aliases ?? {})])

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
}

const names = new Set()
for (const file of walk('src')) {
  if (!/\.(vue|ts)$/.test(file)) continue
  const src = readFileSync(file, 'utf8')
  for (const m of src.matchAll(/(?:name|icon)="([a-z0-9-]+)"|'([a-z0-9-]+)'|i-lucide-([a-z0-9-]+)/g)) {
    const n = m[1] ?? m[2] ?? m[3]
    if (available.has(n)) names.add(n)
  }
}

const subset = getIcons(lucide, [...names])
writeFileSync('src/assets/lucide-icons.json', JSON.stringify(subset))
console.log(`Bundled ${Object.keys(subset.icons).length} icons:`, [...names].sort().join(', '))
