import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { caseStudies } from './src/content.ts'

const SITE = 'https://parisdiaz19.github.io/'

const escapeAttr = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * Writes an HTML file per project, so each has a working direct link on GitHub
 * Pages and its own title and preview image when shared.
 */
function projectPages(): Plugin {
  return {
    name: 'project-pages',
    enforce: 'post',
    apply: 'build',
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') return this.error('index.html was not generated')
      const home = index.source.toString()

      for (const study of caseStudies) {
        let html = home
        const set = (pattern: RegExp, value: string) => {
          if (!pattern.test(html)) this.error(`index.html has no match for ${pattern}`)
          html = html.replace(
            pattern,
            (_match, open: string, close: string) => open + escapeAttr(value) + close,
          )
        }
        const title = `${study.title} — Paris Diaz`
        set(/(<title>)[^<]*(<\/title>)/, title)
        set(/(name="description" content=")[^"]*(")/, study.summary)
        set(/(property="og:title" content=")[^"]*(")/, title)
        set(/(property="og:description" content=")[^"]*(")/, study.summary)
        set(/(property="og:url" content=")[^"]*(")/, `${SITE}work/${study.id}/`)
        set(/(property="og:image" content=")[^"]*(")/, SITE + study.thumb)
        set(/(property="og:image:width" content=")[^"]*(")/, '1200')
        set(/(property="og:image:height" content=")[^"]*(")/, '630')
        set(/(property="og:image:alt" content=")[^"]*(")/, study.thumbAlt)
        this.emitFile({ type: 'asset', fileName: `work/${study.id}/index.html`, source: html })
      }
    },
  }
}

// `base` is passed on the command line by the deploy workflow
// (`vite build --base=...`), so the same config works whether the repo
// is served from a user-site root or a project-site subpath.
export default defineConfig({
  plugins: [react(), projectPages()],
})
