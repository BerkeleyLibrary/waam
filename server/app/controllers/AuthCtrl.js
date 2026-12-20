const passport = require('passport');
const bcrypt = require('bcryptjs');
const { User } = require('../models');
const Token = require('../models/token');
const { login, forget } = require('../utils/auth-util');

module.exports = {
    me: (req, res) => res.json(req.user),

    userExists: async (req, res) => {
        const { email } = req.query;
        const user = typeof email === 'string' && (await User.findOne({ where: { email } }));
        res.json({ status: !!user });
    },

    login: (req, res, next) => {
        if (typeof req.body?.email !== 'string' || typeof req.body.password !== 'string') {
            return res.json({ error: 'Missing credentials' });
        }
        passport.authenticate('local-login', (err, user, params) => {
            if (err) return next(err);
            if (!user) return res.json({ error: params?.message || 'Invalid Login' });
            login(req, res, user, req.body.remember).then(() => res.json(user), next);
        })(req, res, next);
    },

    signup: async (req, res) => {
        const { email, password, fullName } = req.body;
        if (typeof email !== 'string' || !email || typeof password !== 'string' || !password) {
            return res.json({ error: 'Missing credentials' });
        }
        if (await User.findOne({ where: { email } })) {
            return res.json({ error: 'That username is already taken.' });
        }
        const user = await User.create({
            email,
            password: await bcrypt.hash(password, 12),
            admin: false,
            active: false,
            name: fullName,
        });
        res.json(user);
    },

    logout: async (req, res, next) => {
        await forget(req, res);
        req.logout((err) => {
            if (err) return next(err);
            req.session.destroy((err) => {
                if (err) return next(err);
                res.clearCookie('connect.sid');
                res.json({ msg: 'User logged out.' });
            });
        });
    },

    update: async (req, res) => {
        const { name, password } = req.body;
        const data = { name };
        if (password) data.password = await bcrypt.hash(password, 12);
        const result = await User.update(data, { where: { id: req.user.id } });
        if (password) {
            await Token.destroy({ where: { uid: req.user.id } });
            res.clearCookie('remember_me');
        }
        res.json(result);
    },
};
