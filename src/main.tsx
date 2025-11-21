import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './global.css';
import { SubPage } from './page/Sub';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SubPage />
  </StrictMode>
);
