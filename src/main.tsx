import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/lora';
import '@fontsource-variable/lora/wght-italic.css';
import '@/styles/canonical-styles.css';
import '@/styles/globals.css';
import '@/components/v7/v71.css';
import '@/components/v7/journey.css';
import '@/components/v7/v73.css';
import '@/styles/customer-paper.css';
import '@/styles/playground.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
