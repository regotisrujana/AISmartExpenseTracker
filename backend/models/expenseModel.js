import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: Date,
    required: true
  },
  shopName: {
    type: String,
    trim: true,
    default: ""
  },
  invoiceImage: {
    type: String,
    default: ""
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Third argument keeps the MongoDB collection name exactly "expense".
const Expense = mongoose.model("Expense", expenseSchema, "expense");

export default Expense;
