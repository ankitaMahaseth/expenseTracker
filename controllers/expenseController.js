const asyncHandler = require('express-async-handler');
const expenseModel = require("../models/expenseModel");
const mongoose = require('mongoose');
const express = require('express');

// Create expense
// POST /api/expense

 exports.createExpense = asyncHandler(async (req, res) => {
  const { title, amount, category, date, description } = req.body;
  const expense = await expenseModel.create({
    user: req.user._id,
    title,
    amount,
    category,
    date: date || Date.now(),
    description,
  });
  res.status(201).json(expense);
});

//exporting all expense data
// GET /api/expense

exports.getExpense = asyncHandler( async (req, res) => {
  const expenses = await expenseModel.find({ user: req.user._id });
  res.json(expenses);
});


// @desc Get expenses (with filters, pagination, sort)
// GET api/expenses


// exports.getExpense = asyncHandler(async (req, res) => {
//   const { category, start, end, minAmount, maxAmount, sort, page = 1, limit = 20 } = req.query;

//   const query = { user: req.user._id };

//   if (category) query.category = category;
//   if (minAmount || maxAmount) {
//     query.amount = {};
//     if (minAmount) query.amount.$gte = Number(minAmount);
//     if (maxAmount) query.amount.$lte = Number(maxAmount);
//   }
//   if (start || end) {
//     query.date = {};
//     if (start) query.date.$gte = new Date(start);
//     if (end) query.date.$lte = new Date(end);
//   }

//   const skip = (Number(page) - 1) * Number(limit);
//   let mongooseQuery = expenseModel.find(query).skip(skip).limit(Number(limit));

//   if (sort === 'amount') mongooseQuery = mongooseQuery.sort({ amount: -1 });
//   else mongooseQuery = mongooseQuery.sort({ date: -1 });

//   const expenses = await mongooseQuery;
//   const total = await expenseModel.countDocuments(query);

//   res.json({ expenses, total, page: Number(page), pages: Math.ceil(total / limit) });
// });

//Update expense
//PUT /api/expenses/:id

exports.updateExpense = asyncHandler(async (req, res) => {
  const expense = await expenseModel.findById(req.params.id);
  // console.log(req.params.id);
  if (!expense) return res.status(404).json({ message: 'Expense not found' });
  if (expense.user.toString() !== req.user._id.toString())
    return res.status(403).json({ message: 'Not authorized' });

  const { amount, category, date, description } = req.body;
  expense.amount = amount ?? expense.amount;
  expense.category = category ?? expense.category;
  expense.date = date ?? expense.date;
  expense.description = description ?? expense.description;

  const updated = await expense.save();
  res.json(updated);
  console.log("{ message: 'Expense updated'}")
});

// Delete expense
//DELETE /api/expense/:id

exports.deleteExpense = asyncHandler(async (req, res) => {
  // console.log(req.params.id)
  const expense = await expenseModel.findById(req.params.id);
  if (!expense) return res.status(404).json({ message: 'Expense not found' });
  if (expense.user.toString() !== req.user._id.toString())
    return res.status(403).json({ message: 'Not authorized' });
  await expense.deleteOne();
  res.json({ message: 'Expense removed' });
});

// @desc Monthly totals (aggregation)
// @route GET /api/expenses/reports/monthly?year=2025&month=10

exports.monthlyReport = asyncHandler(async (req, res) => {
  const year = Number(req.query.year) || new Date().getFullYear();
  const month = Number(req.query.month); // 1-12 (optional)
  const match = { user:(req.user._id) };
  if (month) {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    match.date = { $gte: start, $lt: end };
  } else {
    const start = new Date(year, 0, 1);
    const end = new Date(year + 1, 0, 1);
    match.date = { $gte: start, $lt: end };
  }

  const agg = await expenseModel.aggregate([
    { $match: match },
    {
      $group: {
        _id: { $month: '$date' },
        totalAmount: { $sum: '$amount' },
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  res.json(agg);
});

//Total Expenses\

exports.totalSpentMoney = asyncHandler(async (req, res) => {
  const users = await expenseModel.find({ user: req.user._id });
 const totalExpense = users.reduce((total, expense) => {
  return total + expense.amount;
}, 0);
  // console.log(totalExpense)
  res.json({
    TotalExpenses : totalExpense
  })
})
