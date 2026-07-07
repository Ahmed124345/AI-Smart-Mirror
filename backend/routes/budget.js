const express = require('express');
const router = express.Router();
const budgetController = require('../controllers/budgetController');

// Budget endpoints
router.get('/current', budgetController.getBudget);
router.put('/current', budgetController.updateBudget);

// Expense endpoints
router.get('/expenses/all', budgetController.getAllExpenses);
router.get('/expenses/month', budgetController.getMonthExpenses);
router.post('/expenses', budgetController.createExpense);
router.delete('/expenses/:id', budgetController.deleteExpense);

// Summary endpoint
router.get('/summary/spending', budgetController.getSpendingSummary);

module.exports = router;
