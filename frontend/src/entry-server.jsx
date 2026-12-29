// Build-time renderer: produces the HTML for one route so crawlers (Google, ChatGPT, Gemini, etc.)
// receive real page content instead of an empty app shell.
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { AppRoutes } from './App'
export { getRoutes } from './seo/routes'

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  )
}
