import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/tokens.css'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/inter'
import SmoothScroll from './motion/SmoothScroll.jsx'
import App from './App.jsx'
import './index.css'
import './styles/typography.css'
import './styles/photos.css'
import './styles/interactions.css'
import './styles/theme-solid.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <SmoothScroll>
        <App />
      </SmoothScroll>
    </BrowserRouter>
  </React.StrictMode>,
)
