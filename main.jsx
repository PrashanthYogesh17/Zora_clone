import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Screen from './screen.jsx'
import Choose from './Choose.jsx'
import Services from './Services.jsx'
import Why from './Why.jsx'
import Frequent from './Frequent.jsx'
import Foot from './Foot.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Screen />
    <Choose/>
    <Services/>
    <Why/>
    <Frequent/>
    <Foot/>
  
  </StrictMode>
)
