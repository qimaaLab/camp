import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { site } from './content/site'
import { withLang } from './lib/i18n'
import { paths, renderMeta } from './lib/meta'

export const siteUrl = site.url
export const urls = paths.flatMap((p) => [p, withLang(p, 'ar')])
export const pagePaths = paths
export { withLang }
export const render = (url: string) => ({ html: renderToString(<StaticRouter location={url}><App /></StaticRouter>), meta: renderMeta(url) })
