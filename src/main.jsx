import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Count from './Count.jsx'

createRoot(document.getElementById('root')).render(
  <>
    {/* <App /> */}
     <Count />
  </>,
)

//  Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass