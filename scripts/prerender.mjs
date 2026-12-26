// Turns the built SPA into static HTML per page and language, plus sitemap.xml and robots.txt.
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { dirname } from 'node:path'
const { render, urls, pagePaths, siteUrl, withLang } = await import('../.ssr/entry-server.js')
const tpl = readFileSync('dist/index.html', 'utf8')
const page = (url, file) => {
  const { html, meta } = render(url)
  const ar = url === '/ar' || url.startsWith('/ar/')
  const out = tpl.replace('<html lang="en" dir="ltr">', `<html lang="${ar ? 'ar' : 'en'}" dir="${ar ? 'rtl' : 'ltr'}">`)
    .replace(/<!--meta-start-->.*?<!--meta-end-->/s, () => meta).replace('<div id="root"><!--app-->', () => `<div id="root" data-path="${url}">${html}`)
  mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, out)
}
for (const u of urls) page(u, u === '/' ? 'dist/index.html' : `dist${u}/index.html`)
page('/404', 'dist/404.html')
for (const l of ['', '/ar']) for (const [from, to] of [['home', l || '/'], ['book', `${l}/stay`]]) { // aliases
  mkdirSync(`dist${l}/${from}`, { recursive: true })
  writeFileSync(`dist${l}/${from}/index.html`, `<!doctype html><meta charset="utf-8"><title>Sea View Camp</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${to}"><a href="${to}">Sea View Camp</a>`)
}
if (siteUrl) {
  const alt = (p) => ['en', 'ar'].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${siteUrl}${withLang(p, l)}"/>`).join('')
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pagePaths.flatMap((p) => ['en', 'ar'].map((l) => `<url><loc>${siteUrl}${withLang(p, l)}</loc>${alt(p)}</url>`)).join('\n')}\n</urlset>\n`)
  writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`)
} else {
  writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\n')
  console.warn('VITE_SITE_URL is not set: pages are noindex and no sitemap was written.')
}
rmSync('.ssr', { recursive: true, force: true })
console.log(`prerendered ${urls.length + 1} pages`)
