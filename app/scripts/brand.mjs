// Makes the browser tab icon, the iPhone icon and the picture shown when the link is shared.
// Run after changing the beanie or the headline: npm run build && node scripts/brand.mjs (needs Playwright).
import { spawn } from 'node:child_process'
import { copyFile, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { join } from 'node:path'

const { chromium } = createRequire(import.meta.url)('playwright')
const site = join(import.meta.dirname, '../..')
const beanie = await readFile(join(site, 'app/brand/beanie.svg'), 'utf8')
await copyFile(join(site, 'app/brand/beanie.svg'), join(site, 'img/beanie.svg'))

const browser = await chromium.launch()

const icon = async (size, background, share) => {
  const page = await browser.newPage({ viewport: { width: size, height: size } })
  const inner = size * share
  await page.setContent(
    `<style>body{margin:0;height:100vh;display:grid;place-items:center;background:${background}}svg{display:block;width:${inner}px;height:${inner}px}</style>${beanie}`,
  )
  const png = await page.screenshot({ omitBackground: true })
  await page.close()
  return png
}

await writeFile(join(site, 'img/beanie-iphone.png'), await icon(180, '#2a489b', 0.68))

// favicon.ico: a short header, one entry per size, then the pictures.
const sizes = [16, 32, 48]
const pictures = await Promise.all(sizes.map((size) => icon(size, 'transparent', 1)))
const header = Buffer.alloc(6 + 16 * sizes.length)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(sizes.length, 4)
let offset = header.length
sizes.forEach((size, i) => {
  const at = 6 + 16 * i
  header.writeUInt8(size, at)
  header.writeUInt8(size, at + 1)
  header.writeUInt16LE(1, at + 4)
  header.writeUInt16LE(32, at + 6)
  header.writeUInt32LE(pictures[i].length, at + 8)
  header.writeUInt32LE(offset, at + 12)
  offset += pictures[i].length
})
await writeFile(join(site, 'favicon.ico'), Buffer.concat([header, ...pictures]))

// The shared picture is the top of the real homepage, without the menu.
const server = spawn('python3', ['-m', 'http.server', '8123', '-d', site], { stdio: 'ignore' })
await new Promise((resolve) => setTimeout(resolve, 800))
try {
  const page = await browser.newPage({
    viewport: { width: 1000, height: 525 },
    deviceScaleFactor: 1.2,
    reducedMotion: 'reduce',
  })
  await page.goto('http://localhost:8123/', { waitUntil: 'networkidle' })
  await page.addStyleTag({
    content: `.bar{visibility:hidden;height:0} .stops,.next,footer{visibility:hidden} .stops{padding-top:140px}
      .hey{padding-top:64px!important} h1{font-size:72px!important} .hero{min-height:525px}`,
  })
  await page.waitForTimeout(600)
  await page.screenshot({ path: join(site, 'img/share.jpg'), quality: 90 })
} finally {
  server.kill()
  await browser.close()
}
