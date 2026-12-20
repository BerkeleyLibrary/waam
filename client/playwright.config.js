const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    use: {
        baseURL: process.env.WAAM_URL || 'http://localhost:3002',
        channel: process.env.CHROME_CHANNEL,
    },
});
