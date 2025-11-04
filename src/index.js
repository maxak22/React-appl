import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css'; // optional — keep if you have global styles

const container = document.getElementById('root');
createRoot(container).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);