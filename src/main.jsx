import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Theme bootstrap: default to LIGHT, allow override via localStorage or system preference if explicitly enabled
const stored = localStorage.getItem('theme')
let theme = 'light'
if (stored === 'dark' || stored === 'light') {
  theme = stored
}
document.documentElement.setAttribute('data-theme', theme)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
