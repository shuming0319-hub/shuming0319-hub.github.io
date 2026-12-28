// Cuts Source Han Serif down to the characters the site uses (about 250 KB instead of 25 MB).
// Runs before every build, and does nothing when the copy uses no new characters.
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import subsetFont from 'subset-font'

const src = join(import.meta.dirname, '../src')
const font = join(src, 'fonts/source-han-serif-subset.woff2')
const list = join(src, 'fonts/source-han-serif-characters.txt')
const original =
  'https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifsc/NotoSerifSC%5Bwght%5D.ttf'

const used = new Set(Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)))
for (const file of await readdir(src, { recursive: true })) {
  // The handwriting is drawn as shapes, so it needs no font.
  if (!/\.tsx?$/.test(file) || file.endsWith('handwriting.ts')) continue
  for (const c of await readFile(join(src, file), 'utf8')) if (c >= ' ') used.add(c)
}
const have = new Set(await readFile(list, 'utf8').catch(() => ''))
const missing = [...used].filter((c) => !have.has(c))

if (missing.length) {
  console.log(`Chinese font: adding ${missing.join('')}`)
  const response = await fetch(original)
  if (!response.ok) throw new Error(`Could not download the original font: ${response.status}`)
  const characters = [...used].sort().join('')
  const cut = await subsetFont(Buffer.from(await response.arrayBuffer()), characters, {
    targetFormat: 'woff2',
  })
  await writeFile(font, cut)
  await writeFile(list, characters)
}
