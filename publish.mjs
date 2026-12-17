import fs from 'node:fs'
fs.mkdirSync('build', { recursive: true })
fs.writeFileSync('build/.nojekyll', '')
