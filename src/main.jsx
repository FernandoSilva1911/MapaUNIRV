import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Lista from './Lista.jsx'
import ListaGrid from './ListaGrid.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ListaGrid />
  </StrictMode>,
)
