import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Formulario} from './Laboratorio3/Formulario.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Formulario></Formulario>
  </StrictMode>,
)
