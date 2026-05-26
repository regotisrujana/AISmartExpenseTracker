import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const colors = ["#0f766e", "#2563eb", "#f59e0b", "#dc2626", "#7c3aed", "#0891b2", "#65a30d", "#db2777"];

const monthKey = (date) => {
  return new Date(date).toLocaleDateString("en-IN", {
    month: "short",
    year: "2-digit"
  });
};

const Dashboard = ({ expenses, insights, onRefreshInsights, insightsLoading }) => {
  const total = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyTotal = expenses
    .filter((expense) => {
      const date = new Date(expense.date);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    })
    .reduce((sum, expense) => sum + Number(expense.amount || 0), 0);

  const categoryData = Object.values(
    expenses.reduce((acc, expense) => {
      const category = expense.category || "Other";
      acc[category] = acc[category] || { name: category, value: 0 };
      acc[category].value += Number(expense.amount || 0);
      return acc;
    }, {})
  );

  const trendData = Object.values(
    expenses.reduce((acc, expense) => {
      const month = monthKey(expense.date);
      acc[month] = acc[month] || { month, amount: 0 };
      acc[month].amount += Number(expense.amount || 0);
      return acc;
    }, {})
  ).reverse();

  const recentExpenses = expenses.slice(0, 5);

  return (
    <section className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Expenses</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">Rs. {total.toLocaleString("en-IN")}</h3>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">This Month</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">Rs. {monthlyTotal.toLocaleString("en-IN")}</h3>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Records</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">{expenses.length}</h3>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Top Category</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {categoryData.sort((a, b) => b.value - a.value)[0]?.name || "-"}
          </h3>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 font-semibold text-slate-900">Category Statistics</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={90} label>
                  {categoryData.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <h3 className="mb-4 font-semibold text-slate-900">Monthly Expenses</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <h3 className="mb-4 font-semibold text-slate-900">Expense Trends</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="amount" stroke="#0f766e" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="font-semibold text-slate-900">AI Insights</h3>
            <button
              onClick={onRefreshInsights}
              disabled={insightsLoading}
              className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white disabled:bg-slate-400"
            >
              {insightsLoading ? "Thinking..." : "Refresh"}
            </button>
          </div>
          <div className="whitespace-pre-line rounded-md bg-slate-50 p-4 text-sm leading-6 text-slate-700">
            {insights || "Click refresh to generate spending insights."}
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 font-semibold text-slate-900">Recent Expenses</h3>
        <div className="space-y-3">
          {recentExpenses.length === 0 ? (
            <p className="text-sm text-slate-500">No recent expenses yet.</p>
          ) : (
            recentExpenses.map((expense) => (
              <div key={expense._id} className="flex items-center justify-between rounded-md bg-slate-50 p-3">
                <div>
                  <p className="font-medium text-slate-900">{expense.title}</p>
                  <p className="text-sm text-slate-500">{expense.category}</p>
                </div>
                <p className="font-semibold text-slate-900">Rs. {Number(expense.amount).toLocaleString("en-IN")}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
