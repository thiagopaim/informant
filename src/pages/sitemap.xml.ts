import type { APIRoute } from 'astro'

// Gera o sitemap a partir das páginas existentes em src/pages,
// sem depender de integrações externas.
const pages = import.meta.glob('./**/*.astro')

const EXCLUDE = new Set(['/404'])

export const get: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://informant.com.br')

  const paths = Object.keys(pages)
    .map((file) =>
      file
        .replace(/^\.\//, '/')
        .replace(/\.astro$/, '')
        .replace(/\/index$/, '') || '/'
    )
    .filter((path) => !EXCLUDE.has(path))
    .sort()

  const urls = paths
    .map((path) => {
      const loc = new URL(path, base).href
      const priority = path === '/' ? '1.0' : '0.8'
      return `  <url><loc>${loc}</loc><priority>${priority}</priority></url>`
    })
    .join('\n')

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

  return { body }
}
