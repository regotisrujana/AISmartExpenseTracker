import express from "express";
import {
  createExpense,
  deleteExpense,
  getExpenses,
  updateExpense,
  uploadInvoice
} from "../controllers/expenseController.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

const uploadInvoiceImage = (req, res, next) => {
  upload.single("invoice")(req, res, (error) => {
    if (error) {
      return res.status(400).json({ message: error.message });
    }

    next();
  });
};

router.post("/", createExpense);
router.get("/", getExpenses);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);
router.post("/upload", uploadInvoiceImage, uploadInvoice);

export default router;
