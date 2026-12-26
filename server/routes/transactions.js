import express from "express";
import mongoose from "mongoose";
import Transaction from "../models/Transaction.js";

const router = express.Router();

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const allowedTypes = ["income", "expense"];

function validatePayload(body) {
  const { title, amount, type, category, date } = body;
  if (!title?.trim()) return "Title is required";
  if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) return "Amount must be greater than zero";
  if (!allowedTypes.includes(type)) return "Type must be income or expense";
  if (!category?.trim()) return "Category is required";
  if (!date || Number.isNaN(new Date(date).getTime())) return "A valid date is required";
  return null;
}

router.get(
  "/summary",
  asyncHandler(async (req, res) => {
    const all = await Transaction.find().lean();
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const thisMonth = all.filter((item) => new Date(item.date) >= monthStart);
    const sum = (items, type) => items
      .filter((item) => item.type === type)
      .reduce((total, item) => total + item.amount, 0);

    const income = sum(thisMonth, "income");
    const expenses = sum(thisMonth, "expense");
    const categoryMap = {};
    thisMonth.filter((item) => item.type === "expense").forEach((item) => {
      categoryMap[item.category] = (categoryMap[item.category] || 0) + item.amount;
    });

    const categories = Object.entries(categoryMap)
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount);

    res.json({
      balance: sum(all, "income") - sum(all, "expense"),
      income,
      expenses,
      savingsRate: income > 0 ? Math.round(((income - expenses) / income) * 100) : 0,
      categories,
      transactionCount: all.length
    });
  })
);

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { type, category, month, search } = req.query;
    const filter = {};
    if (allowedTypes.includes(type)) filter.type = type;
    if (category && category !== "All") filter.category = category;
    if (month && /^\d{4}-\d{2}$/.test(month)) {
      const [year, monthNumber] = month.split("-").map(Number);
      filter.date = {
        $gte: new Date(year, monthNumber - 1, 1),
        $lt: new Date(year, monthNumber, 1)
      };
    }
    if (search?.trim()) filter.title = { $regex: search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };

    const transactions = await Transaction.find(filter).sort({ date: -1, createdAt: -1 });
    res.json(transactions);
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const error = validatePayload(req.body);
    if (error) return res.status(400).json({ message: error });
    const transaction = await Transaction.create({
      ...req.body,
      title: req.body.title.trim(),
      category: req.body.category.trim(),
      amount: Number(req.body.amount)
    });
    res.status(201).json(transaction);
  })
);

router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid transaction ID" });
    }
    const error = validatePayload(req.body);
    if (error) return res.status(400).json({ message: error });

    const transaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        title: req.body.title.trim(),
        category: req.body.category.trim(),
        amount: Number(req.body.amount)
      },
      { new: true, runValidators: true }
    );
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.json(transaction);
  })
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid transaction ID" });
    }
    const transaction = await Transaction.findByIdAndDelete(req.params.id);
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.json({ message: "Transaction deleted" });
  })
);

export default router;
