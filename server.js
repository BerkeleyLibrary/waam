require('dotenv').config({ quiet: true });
require('./initDockerSecrets')();

const { randomBytes } = require('node:crypto');
const path = require('node:path');
const express = require('express');
const session = require('express-session');
const MemoryStore = require('memorystore')(session);
const passport = require('passport');
const helmet = require('helmet');
const { rememberMe } = require('./server/app/utils/auth-util');

const app = express();
require('./server/config/passport')(passport);

app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                scriptSrc: [
                    "'self'",
                    'https://www.googletagmanager.com',
                    'https://*.googleapis.com',
                    'https://*.gstatic.com',
                ],
                styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
                fontSrc: ["'self'", 'data:', 'https://fonts.gstatic.com'],
                imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
                connectSrc: [
                    "'self'",
                    'https://*.googleapis.com',
                    'https://*.gstatic.com',
                    'https://*.google.com',
                    'https://*.google-analytics.com',
                    'https://*.analytics.google.com',
                    'https://*.googletagmanager.com',
                ],
                frameSrc: ["'self'", 'https://*.google.com'],
                workerSrc: ["'self'", 'blob:'],
                upgradeInsecureRequests: null,
            },
        },
    })
);
app.use(require('morgan')('dev'));
app.use(express.static('client/build'));

app.use(
    '/api',
    (req, res, next) => {
        res.set('Cache-Control', 'no-store');
        next();
    },
    require('cookie-parser')(),
    express.urlencoded({ extended: false }),
    express.json(),
    session({
        secret: process.env.SESSION_SECRET || randomBytes(32).toString('hex'),
        store: new MemoryStore({ checkPeriod: 3600000, max: 10000 }),
        resave: false,
        saveUninitialized: false,
        cookie: { sameSite: 'lax', secure: process.env.COOKIE_SECURE === 'true' },
        proxy: process.env.COOKIE_SECURE === 'true',
    }),
    passport.initialize(),
    passport.session(),
    rememberMe
);

require('./server/app/routes/index')(app);

app.get('/{*path}', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build/index.html'));
});

const port = process.env.API_PORT || 3002;
app.listen(port, () => console.log(`Find the server at: http://localhost:${port}/`));
