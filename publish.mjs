import fs from 'node:fs'
import assert from 'node:assert/strict'

// Never publish an empty directory or a page with broken project-relative assets.
const html = fs.readFileSync('build/index.html', 'utf8')
for (const ext of ['js', 'css']) {
  const asset = [...html.matchAll(/(?:src|href)="\.\/(assets\/[\w.-]+)"/g)]
    .map(match => match[1]).find(file => file.endsWith('.' + ext))
  assert.ok(asset && fs.statSync('build/' + asset).size > 0, 'Missing Pages asset: ' + ext)
}
fs.writeFileSync('build/.nojekyll', '')
