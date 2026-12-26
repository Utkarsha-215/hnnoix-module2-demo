import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import TechnologyPage from './pages/technology/TechnologyPage.jsx';
import './styles/technology.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TechnologyPage />
  </StrictMode>
);
