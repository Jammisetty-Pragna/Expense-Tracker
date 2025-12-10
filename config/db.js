const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('expense_tracker', 'postgres', 'pragna', {
  host: 'localhost',
  dialect: 'postgres',
});

module.exports = sequelize;
