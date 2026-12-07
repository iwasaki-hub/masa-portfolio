import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const temp = await mkdtemp(resolve('.prerender-'))
try {
  await build({
    configFile: false,
    plugins: [react()],
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: temp,
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } },
    },
  })
  const { render } = await import(pathToFileURL(resolve(temp, 'entry-server.mjs')).href)
  const htmlPath = resolve('dist/index.html')
  const html = await readFile(htmlPath, 'utf8')
  const marker = '<div id="root"></div>'
  if (!html.includes(marker)) throw new Error('Missing prerender root')
  const markup = render()
  for (const name of ['DineStory', 'Link Dashboard', 'Codex Tips']) {
    if (!markup.includes(name)) throw new Error('Missing static project: ' + name)
  }
  await writeFile(htmlPath, html.replace(marker, () => '<div id="root">' + markup + '</div>'))
  console.log('Portfolio HTML prerendered successfully')
} finally {
  await rm(temp, { recursive: true, force: true })
}
