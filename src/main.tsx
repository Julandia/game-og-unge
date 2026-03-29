import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import DetGode from './DetGode.tsx'
import Forebyggelse from './Forebyggelse.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/det-gode" element={<DetGode />} />
        <Route path="/forebyggelse" element={<Forebyggelse />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
