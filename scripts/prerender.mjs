// Puts the rendered page into dist/index.html so crawlers read the content without running JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises'

const { render } = await import('../dist-ssr/entry-server.js')
const template = await readFile('dist/index.html', 'utf8')
const marker = '<div id="root"></div>'
if (!template.includes(marker)) throw new Error('prerender: root element not found in dist/index.html')

await writeFile('dist/index.html', template.replace(marker, () => `<div id="root">${render()}</div>`))
await rm('dist-ssr', { recursive: true, force: true })
console.log('✓ pre-rendered dist/index.html')
