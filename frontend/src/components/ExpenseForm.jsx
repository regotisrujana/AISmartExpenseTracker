import { useEffect, useState } from "react";

const emptyForm = {
  title: "",
  amount: "",
  category: "Other",
  date: "",
  shopName: "",
  invoiceImage: ""
};

const categories = [
  "Food",
  "Grocery",
  "Shopping",
  "Travel",
  "Bills",
  "Health",
  "Entertainment",
  "Education",
  "Other"
];

const ExpenseForm = ({ extractedExpense, editingExpense, onSubmit, onCancelEdit }) => {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (editingExpense) {
      setFormData({
        title: editingExpense.title || "",
        amount: editingExpense.amount || "",
        category: editingExpense.category || "Other",
        date: editingExpense.date ? editingExpense.date.slice(0, 10) : "",
        shopName: editingExpense.shopName || "",
        invoiceImage: editingExpense.invoiceImage || ""
      });
    }
  }, [editingExpense]);

  useEffect(() => {
    if (extractedExpense) {
      const extractedData = extractedExpense.extractedData;

      setFormData({
        title: extractedData.shopName ? `Expense at ${extractedData.shopName}` : "Invoice Expense",
        amount: extractedData.amount || "",
        category: extractedData.category || "Other",
        date: extractedData.date || new Date().toISOString().slice(0, 10),
        shopName: extractedData.shopName || "",
        invoiceImage: extractedExpense.invoiceImage || ""
      });
    }
  }, [extractedExpense]);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.title || !formData.amount || !formData.category || !formData.date) {
      alert("Please fill title, amount, category, and date");
      return;
    }

    if (Number(formData.amount) <= 0) {
      alert("Amount should be greater than 0");
      return;
    }

    onSubmit({
      ...formData,
      amount: Number(formData.amount)
    });

    setFormData(emptyForm);
  };

  const handleCancel = () => {
    setFormData(emptyForm);
    onCancelEdit();
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            {editingExpense ? "Update Expense" : "Create Expense"}
          </h2>
          <p className="text-sm text-slate-500">Review AI-filled values before saving.</p>
        </div>
        {editingExpense && (
          <button onClick={handleCancel} className="text-sm font-medium text-slate-500 hover:text-slate-900">
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">
          Title
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            placeholder="Dinner, Grocery, Cab ride"
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Amount
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            placeholder="999"
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Category
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium text-slate-700">
          Date
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
          />
        </label>

        <label className="text-sm font-medium text-slate-700 md:col-span-2">
          Shop Name
          <input
            type="text"
            name="shopName"
            value={formData.shopName}
            onChange={handleChange}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            placeholder="Store or merchant name"
          />
        </label>

        <button
          type="submit"
          className="rounded-md bg-emerald-600 px-5 py-2 font-semibold text-white hover:bg-emerald-700 md:col-span-2"
        >
          {editingExpense ? "Update Expense" : "Create Expense"}
        </button>
      </form>
    </section>
  );
};

export default ExpenseForm;
