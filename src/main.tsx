import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Importations Fontsource
import "@fontsource/montserrat";       // Importe le poids 400 par défaut
import "@fontsource/montserrat/700.css"; // Importe le poids gras (Bold)
import "@fontsource/montserrat/400-italic.css"; // Importe l'italique

import '@fontsource/dela-gothic-one';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
