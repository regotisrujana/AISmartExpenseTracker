import Expense from "../models/expenseModel.js";
import { generateSpendingInsights } from "../utils/aiService.js";

export const getInsights = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 }).limit(100);

    if (expenses.length === 0) {
      return res.json({ insights: "Add a few expenses to generate AI insights." });
    }

    const insights = await generateSpendingInsights(expenses);
    res.json({ insights });
  } catch (error) {
    res.status(500).json({ message: "Could not generate insights", error: error.message });
  }
};
