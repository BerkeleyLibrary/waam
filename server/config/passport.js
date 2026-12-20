const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcryptjs');
const User = require('../app/models/user');

module.exports = function (passport) {
    passport.serializeUser((user, done) => done(null, user.id));
    passport.deserializeUser((id, done) => {
        User.findOne({ where: { id, active: true } }).then(
            (user) => done(null, user || false),
            done
        );
    });

    passport.use(
        'local-login',
        new LocalStrategy({ usernameField: 'email' }, async (email, password, done) => {
            try {
                const user = await User.findOne({ where: { email } });
                if (!user) {
                    return done(null, false, { message: 'No user found.' });
                }
                if (!user.active || !(await bcrypt.compare(password, user.password))) {
                    return done(null, false, { message: 'Wrong credentials.' });
                }
                done(null, user);
            } catch (err) {
                done(err);
            }
        })
    );
};
