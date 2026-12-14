import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './renewal.css'
// Variant C (bright minimal white + logo purple) is the confirmed default theme.
import './themes/variant-c.css'
import App from './App.jsx'

// Other color/mood variants remain available for preview: ?theme=a|b
// No parameter (or ?theme=c) keeps the default variant C above.
const themeLoaders = {
  a: () => import('./themes/variant-a.css'),
  b: () => import('./themes/variant-b.css'),
}
const theme = new URLSearchParams(window.location.search).get('theme')
if (themeLoaders[theme]) themeLoaders[theme]()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
