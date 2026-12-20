const { createHash, randomBytes } = require('node:crypto');
const { promisify } = require('node:util');
const { User, Login } = require('../models');
const Token = require('../models/token');

const maxAge = 7 * 24 * 60 * 60 * 1000;
const digest = (token) => createHash('sha256').update(token).digest('hex');

async function login(req, res, user, remember, returning = false) {
    await promisify(req.login.bind(req))(user);
    if (!returning && req.cookies.remember_me) await forget(req, res);
    if (remember) {
        const token = `${Date.now() + maxAge}.${randomBytes(32).toString('hex')}`;
        await Token.create({ token: digest(token), uid: user.id });
        res.cookie('remember_me', token, {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.COOKIE_SECURE === 'true',
            maxAge,
        });
    }
    const details = returning
        ? { loginType: 1 }
        : { ip: req.headers['x-forwarded-for'] || req.socket.remoteAddress };
    await Login.create({ userId: user.id, ...details }).catch(() => {
        console.warn('Could not record login');
    });
}

async function forget(req, res) {
    const token = req.cookies.remember_me;
    if (typeof token === 'string') {
        await Token.destroy({ where: { token: digest(token) } });
    }
    res.clearCookie('remember_me');
}

async function rememberMe(req, res, next) {
    const token = req.cookies.remember_me;
    if (req.user || typeof token !== 'string' || ['/logout', '/login'].includes(req.path)) return next();

    const row = await Token.findOne({ where: { token: digest(token) } });
    const consumed = row && (await Token.destroy({ where: { id: row.id } }));
    const expires = Number(token.split('.')[0]);
    if (!consumed || !Number.isFinite(expires) || expires <= Date.now()) {
        res.clearCookie('remember_me');
        return next();
    }

    const user = await User.findOne({ where: { id: row.uid, active: true } });
    if (user) await login(req, res, user, true, true);
    next();
}

module.exports = { login, rememberMe, forget };
