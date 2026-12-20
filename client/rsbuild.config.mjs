import { defineConfig, loadEnv } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

const { publicVars } = loadEnv({ prefixes: ['REACT_APP_'] });

export default defineConfig({
    plugins: [pluginReact()],
    source: {
        define: {
            'process.env.REACT_APP_GOOGLE_ANALYTICS_ACCOUNT_ID': 'undefined',
            'process.env.REACT_APP_GOOGLE_MAPS_API_KEY': 'undefined',
            ...publicVars,
        },
    },
    tools: { cssLoader: { url: { filter: (url) => !url.startsWith('/') } } },
    html: { template: './index.html' },
    output: { distPath: { root: 'build' } },
    server: {
        port: 3000,
        proxy: { '/api': 'http://localhost:3002' },
    },
});
