// Builds the web-sized homepage hero images from the full-size original.
// Uses sharp, which wrangler already installs.
// Re-run after replacing public/brand/brand_discussion.avif:  node scripts/build-hero.mjs
import sharp from 'sharp'

const src = 'public/brand/brand_discussion.avif'
const avif = { quality: 48, effort: 6 }

await sharp(src).resize(1600).avif(avif).toFile('public/brand/hero-1600.avif')
await sharp(src).resize(2400).avif(avif).toFile('public/brand/hero-2400.avif')

// Phones show a tall hero, so they get a portrait crop around the same focal point (60% across).
const { width, height } = await sharp(src).metadata()
const cropWidth = Math.round(height * 0.75)
const left = Math.round((width - cropWidth) * 0.6)
await sharp(src)
  .extract({ left, top: 0, width: cropWidth, height })
  .resize(900)
  .avif(avif)
  .toFile('public/brand/hero-portrait-900.avif')
