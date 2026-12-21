import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Respaldo offline para imágenes externas (evita íconos rotos en terreno sin señal)
const OFFLINE_SVG_FALLBACK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260"><rect width="400" height="260" fill="#e9ece6"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#1b4332" font-family="sans-serif" font-size="18" font-weight="700">BioMercado · Modo Offline</text></svg>'
  );

window.addEventListener(
  'error',
  (ev) => {
    const t = ev.target;
    if (t && t.tagName === 'IMG' && !t.dataset.offlineFallback) {
      t.dataset.offlineFallback = '1';
      t.src = OFFLINE_SVG_FALLBACK;
    }
  },
  true
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
