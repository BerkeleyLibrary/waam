import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './bootstrap.css';
import './index-scss-compiled.css';

import React from 'react';
import { createRoot } from 'react-dom/client';
import Root from './containers/Root';
import { version } from '../package.json';

createRoot(document.getElementById('root')).render(<Root />);

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready.then(registration => registration.unregister());
}
window.__APP_VER__ = version;
