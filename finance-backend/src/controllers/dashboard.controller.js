// src/controllers/dashboard.controller.js
const Record = require("../models/record.model");

exports.getSummary = async (req, res) => {
  const records = await Record.find();

  let income = 0, expense = 0;
  let categories = {};

  records.forEach(r => {
    if (r.type === "income") income += r.amount;
    else expense += r.amount;

    categories[r.category] = (categories[r.category] || 0) + r.amount;
  });

  res.json({
    totalIncome: income,
    totalExpense: expense,
    balance: income - expense,
    categoryBreakdown: categories
  });
};