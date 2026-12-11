import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import '@astryxdesign/theme-neutral/theme.css';
import './themes/deadbolt-tech/deadbolt-tech.css';
import './globals.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
