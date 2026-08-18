import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { TugasProvider } from './context/TugasProvider.jsx'

createRoot(document.getElementById('root')).render( // root mengacu pada index.html
  <StrictMode>
    <TugasProvider>
    <App /> 
    </TugasProvider>
    {/* tampilan utama vite, kalau di-comment, dia akan lgsg ngilang/blank */}
{/* <p> hiiiii</p> */}
  </StrictMode>,
)
