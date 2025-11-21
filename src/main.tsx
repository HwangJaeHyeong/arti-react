import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './global.css';
import { MainPage } from './page/Main';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MainPage />
  </StrictMode>
);
