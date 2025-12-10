const express = require('express');
const router = express.Router();
const controller = require('../controllers/expenseController');

router.get('/', controller.showForm);
router.post('/add', controller.addExpense);
router.get('/today', controller.getTodayExpenses);
router.get('/monthly', controller.getMonthlyExpenses);

module.exports = router;
