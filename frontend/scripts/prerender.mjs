// Runs after `vite build` + the SSR build. Writes one static HTML file per public route
// (dist/<route>.html), plus sitemap.xml, robots.txt and llms.txt.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const SITE = (process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://financewithpreet.vercel.app').replace(/\/$/, '')
const API = (process.env.VITE_API_URL || '').replace(/\/$/, '')

const { render, getRoutes } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const routes = getRoutes()

// Published articles from the CMS (optional — skipped if the API is unreachable at build time).
if (API) {
  try {
    const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 8000)
    const res = await fetch(`${API}/blogs`, { signal: ctrl.signal }); clearTimeout(t)
    const list = await res.json()
    for (const a of Array.isArray(list) ? list : []) {
      routes.push({ path: `/learning-centre/articles/${a.slug}`, group: 'Articles', title: a.seoTitle || `${a.title} | Finance With Preet`, description: a.seoDescription || a.excerpt || '', h1: a.title, article: a })
    }
  } catch (e) { console.warn('[prerender] articles skipped:', e.message) }
}

function headFor(r) {
  const url = SITE + (r.path === '/' ? '/' : r.path)
  let head = `<title>${esc(r.title)}</title>
    <meta name="description" content="${esc(r.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="${r.article ? 'article' : 'website'}" />
    <meta property="og:site_name" content="Finance With Preet" />
    <meta property="og:title" content="${esc(r.title)}" />
    <meta property="og:description" content="${esc(r.description)}" />
    <meta property="og:url" content="${url}" />
    <meta name="twitter:card" content="summary_large_image" />`
  const ld = r.path === '/'
    ? { '@context': 'https://schema.org', '@type': 'FinancialService', name: 'Finance With Preet', url: SITE, telephone: '+1-873-288-2055', areaServed: ['Ottawa', 'Kanata', 'Ontario', 'Canada'], founder: { '@type': 'Person', name: 'Preet Kamal Singh' } }
    : r.article
      ? { '@context': 'https://schema.org', '@type': 'Article', headline: r.h1, description: r.description, author: { '@type': 'Person', name: r.article.author || 'Preet Kamal Singh' }, datePublished: r.article.date, dateModified: r.article.updatedDate || r.article.date, mainEntityOfPage: url }
      : { '@context': 'https://schema.org', '@type': 'WebPage', name: r.title, description: r.description, url, isPartOf: { '@type': 'WebSite', name: 'Finance With Preet', url: SITE } }
  head += `\n    <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`
  return head
}

let ok = 0
for (const r of routes) {
  let body = ''
  try { body = render(r.path) } catch (e) { console.warn(`[prerender] ${r.path} render failed: ${e.message}`) }
  if (r.article) {
    // Article bodies load from the API in the browser; ship the content statically for crawlers.
    body += `<noscript><article><h1>${esc(r.h1)}</h1>${r.article.content || `<p>${esc(r.description)}</p>`}</article></noscript>`
  }
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace('</head>', `    ${headFor(r)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  const file = r.path === '/' ? path.join(dist, 'index.html') : path.join(dist, `${r.path.slice(1)}.html`)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
  ok++
}

const today = new Date().toISOString().slice(0, 10)
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(r => `  <url><loc>${SITE}${r.path === '/' ? '/' : r.path}</loc><lastmod>${today}</lastmod><priority>${r.priority || (r.article ? '0.6' : '0.7')}</priority></url>`).join('\n')}
</urlset>
`)

fs.writeFileSync(path.join(dist, 'robots.txt'), `# Search engines and AI assistants are welcome to crawl public pages.
User-agent: *
Allow: /
Disallow: /admin

User-agent: GPTBot
Allow: /
Disallow: /admin

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

Sitemap: ${SITE}/sitemap.xml
`)

const groups = {}
for (const r of routes) (groups[r.group || 'Main'] ||= []).push(r)
fs.writeFileSync(path.join(dist, 'llms.txt'), `# Finance With Preet

> Mortgage, wealth planning and insurance guidance for Canadian families, led by Preet Kamal Singh (Ottawa & Kanata, Ontario). Phone: (873) 288-2055.

${Object.entries(groups).map(([g, rs]) => `## ${g}\n\n${rs.map(r => `- [${r.h1 || r.title}](${SITE}${r.path}): ${r.description}`).join('\n')}`).join('\n\n')}
`)

console.log(`[prerender] ${ok} pages, sitemap.xml, robots.txt and llms.txt written for ${SITE}`)
