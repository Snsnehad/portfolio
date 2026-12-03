import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Variable display/body face (browsers fetch only the subsets a page uses) and a latin-only mono.
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import './styles/index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
