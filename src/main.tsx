import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import { App } from './App';

const container = document.getElementById('app');
if (!container) throw new Error('Missing #app element in index.html');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
