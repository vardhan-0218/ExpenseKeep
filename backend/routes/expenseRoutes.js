const r = require('express').Router();
const c = require('../controllers/expenseController');
r.route('/notes/:id/expenses').get(c.getExpensesByNote).post(c.createExpense);
r.route('/expenses/:id').get(c.getExpense).put(c.updateExpense).delete(c.deleteExpense);
module.exports = r;
