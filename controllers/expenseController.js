const Expense = require('../models/Expense');
const { Op } = require('sequelize');

exports.showForm = (req, res) => {
  res.render('index');
};

exports.addExpense = async (req, res) => {
  const { category, amount, date } = req.body;
  try {
    await Expense.create({ category, amount, date });
    res.redirect('/');
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
};

exports.getTodayExpenses = async (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  try {
    const expenses = await Expense.findAll({ where: { date: today } });
    res.render('today', { expenses });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
};

exports.getMonthlyExpenses = async (req, res) => {
  try {
    const expenses = await Expense.findAll();
    res.render('monthly', { expenses });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
};
