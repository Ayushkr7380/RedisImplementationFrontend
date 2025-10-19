import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import StudentContext from './Contexts/StudentContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <StudentContext>
      <App />
    </StudentContext>
  </BrowserRouter>
  )
