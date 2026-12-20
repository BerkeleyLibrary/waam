const Sequelize = require('sequelize');

const sequelize = require('../sequelize-factory');

const User = sequelize.define(
    'user',
    {
        id: {
            type: Sequelize.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        name: Sequelize.STRING,
        email: Sequelize.STRING,
        password: Sequelize.TEXT,
        admin: Sequelize.BOOLEAN,
        active: Sequelize.BOOLEAN,
    }
);

User.prototype.toJSON = function() {
    const values = this.get({ plain: true });
    const { password, ...user } = values;
    return user;
};

module.exports = User;
