import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import 'bootstrap/dist/css/bootstrap.min.css'          // estilos de Bootstrap
import 'bootstrap-icons/font/bootstrap-icons.css'      // íconos de Bootstrap
import './estilos.css'                                 // nuestros estilos (siempre al final)

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
