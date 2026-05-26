const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

const ExpenseList = ({ expenses, onEdit, onDelete }) => {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Recent Expenses</h2>
        <p className="text-sm text-slate-500">Edit or delete saved MongoDB records.</p>
      </div>

      {expenses.length === 0 ? (
        <div className="rounded-md border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          No expenses yet. Upload an invoice or create one manually.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-3 pr-4 font-semibold">Title</th>
                <th className="py-3 pr-4 font-semibold">Shop</th>
                <th className="py-3 pr-4 font-semibold">Category</th>
                <th className="py-3 pr-4 font-semibold">Date</th>
                <th className="py-3 pr-4 text-right font-semibold">Amount</th>
                <th className="py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense._id} className="border-b border-slate-100 last:border-0">
                  <td className="py-3 pr-4 font-medium text-slate-900">{expense.title}</td>
                  <td className="py-3 pr-4 text-slate-600">{expense.shopName || "-"}</td>
                  <td className="py-3 pr-4">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                      {expense.category}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{formatDate(expense.date)}</td>
                  <td className="py-3 pr-4 text-right font-semibold text-slate-900">
                    Rs. {Number(expense.amount).toLocaleString("en-IN")}
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => onEdit(expense)}
                      className="mr-2 rounded-md border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(expense._id)}
                      className="rounded-md border border-rose-200 px-3 py-1.5 font-medium text-rose-600 hover:bg-rose-50"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default ExpenseList;
