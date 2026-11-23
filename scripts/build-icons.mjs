// Bundles only the Lucide icons used in src/ so icons render offline,
// without runtime requests to the Iconify API. Re-run after adding icons:
//   node scripts/build-icons.mjs
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { getIcons } from '@iconify/utils'

const lucide = JSON.parse(readFileSync('node_modules/@iconify-json/lucide/icons.json', 'utf8'))

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
}

const names = new Set()
for (const file of walk('src')) {
  if (!/\.(vue|ts)$/.test(file)) continue
  for (const m of readFileSync(file, 'utf8').matchAll(/i-lucide-([a-z0-9-]+)/g)) names.add(m[1])
}

const subset = getIcons(lucide, [...names])
writeFileSync('src/assets/lucide-icons.json', JSON.stringify(subset))
console.log(`Bundled ${Object.keys(subset.icons).length} icons:`, [...names].sort().join(', '))
