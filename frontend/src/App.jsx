import { useEffect, useState } from "react";
import API from "./api/api";
import Dashboard from "./components/Dashboard";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Navbar from "./components/Navbar";
import UploadInvoice from "./components/UploadInvoice";

const App = () => {
  const [expenses, setExpenses] = useState([]);
  const [extractedExpense, setExtractedExpense] = useState(null);
  const [editingExpense, setEditingExpense] = useState(null);
  const [insights, setInsights] = useState("");
  const [insightsLoading, setInsightsLoading] = useState(false);

  const fetchExpenses = async () => {
    try {
      const response = await API.get("/expenses");
      setExpenses(response.data);
    } catch (error) {
      alert(error.response?.data?.message || "Could not fetch expenses");
    }
  };

  const fetchInsights = async () => {
    try {
      setInsightsLoading(true);
      const response = await API.get("/ai/insights");
      setInsights(response.data.insights);
    } catch (error) {
      alert(error.response?.data?.error || error.response?.data?.message || "Could not generate insights");
    } finally {
      setInsightsLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleSubmitExpense = async (formData) => {
    try {
      if (editingExpense) {
        await API.put(`/expenses/${editingExpense._id}`, formData);
        setEditingExpense(null);
      } else {
        await API.post("/expenses", formData);
        setExtractedExpense(null);
      }

      await fetchExpenses();
    } catch (error) {
      alert(error.response?.data?.message || "Could not save expense");
    }
  };

  const handleDeleteExpense = async (id) => {
    const shouldDelete = window.confirm("Delete this expense?");

    if (!shouldDelete) return;

    try {
      await API.delete(`/expenses/${id}`);
      await fetchExpenses();
    } catch (error) {
      alert(error.response?.data?.message || "Could not delete expense");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <Dashboard
          expenses={expenses}
          insights={insights}
          onRefreshInsights={fetchInsights}
          insightsLoading={insightsLoading}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <UploadInvoice onExtract={setExtractedExpense} />
          <ExpenseForm
            extractedExpense={extractedExpense}
            editingExpense={editingExpense}
            onSubmit={handleSubmitExpense}
            onCancelEdit={() => setEditingExpense(null)}
          />
        </div>

        <ExpenseList
          expenses={expenses}
          onEdit={setEditingExpense}
          onDelete={handleDeleteExpense}
        />
      </main>
    </div>
  );
};

export default App;
