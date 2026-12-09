import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

const URL_RENDER = "https://TU-BACKEND.onrender.com";
const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:8080" : URL_RENDER);
const fetchOriginal = window.fetch;

window.fetch = (url, opciones) => {
  if (typeof url === "string" && url.startsWith("http://localhost:8080")) {
    url = url.replace("http://localhost:8080", API_URL);
  }
  return fetchOriginal(url, opciones);
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)