const express = require("express");
const router = express.Router();

const {
    getExpense,
    createExpense,
    updateExpense, 
    deleteExpense,
    monthlyReport,
    totalSpentMoney
} = require('../controllers/expenseController');
const { authorizeUser } = require('../middleware/authMiddleware');

// router.use(authorizeUser);

router.get("/",authorizeUser, getExpense);
router.post('/',authorizeUser, createExpense);
router.put('/:id',authorizeUser, updateExpense);
router.delete('/:id',authorizeUser, deleteExpense);
router.get('/reports/monthly',authorizeUser, monthlyReport);
router.get('/total',authorizeUser, totalSpentMoney)

module.exports = router;
