import { createElement, useState, type JSX } from 'react'
import { createRoot } from 'react-dom/client'
import * as design from '../../dist/index.js'
import { gallery } from './gallery.mjs'

const App = (): JSX.Element => {
  const [collapsed, setCollapsed] = useState(new URLSearchParams(location.search).get('collapsed') === '1')
  return gallery(design, createElement, collapsed, () => setCollapsed(!collapsed))
}
createRoot(document.getElementById('root')!).render(<App />)
