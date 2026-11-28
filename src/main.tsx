import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { ValidationScreen } from './components/ValidationScreen';
import { catalog } from './lib/catalog';
import '@xyflow/react/dist/style.css';
import './index.css';

const root = document.getElementById('root');
if (!root) throw new Error('Root element #root is missing.');

createRoot(root).render(
  <StrictMode>
    {catalog.ok ? (
      <HashRouter>
        <AppRoutes nodes={catalog.nodes} notes={catalog.notes} />
      </HashRouter>
    ) : (
      <ValidationScreen errors={catalog.errors} />
    )}
  </StrictMode>,
);
