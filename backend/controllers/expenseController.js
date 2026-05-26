import Expense from "../models/expenseModel.js";
import { parseBillImage } from "../utils/aiService.js";

export const createExpense = async (req, res) => {
  try {
    const { title, amount, category, date, shopName, invoiceImage } = req.body;

    if (!title || !amount || !category || !date) {
      return res.status(400).json({ message: "Title, amount, category, and date are required" });
    }

    const expense = await Expense.create({
      title,
      amount,
      category,
      date,
      shopName,
      invoiceImage
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: "Could not create expense", error: error.message });
  }
};

export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1, createdAt: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch expenses", error: error.message });
  }
};

export const updateExpense = async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    if (!title || !amount || !category || !date) {
      return res.status(400).json({ message: "Title, amount, category, and date are required" });
    }

    const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: "Could not update expense", error: error.message });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Could not delete expense", error: error.message });
  }
};

export const uploadInvoice = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload a valid invoice image" });
    }

    const extractedData = await parseBillImage(req.file.path);

    res.json({
      extractedData,
      invoiceImage: `/uploads/${req.file.filename}`
    });
  } catch (error) {
    res.status(500).json({ message: "AI extraction failed", error: error.message });
  }
};
