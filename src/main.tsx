import { createRoot } from 'react-dom/client';

import App from './App.tsx';
import { patchDomForTranslate } from './lib/patchDomForTranslate';
import './globals.css';

patchDomForTranslate();

createRoot(document.getElementById('root')!).render(<App />);
