const Navbar = () => {
  return (
    <nav className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Smart Expense Tracker</h1>
          <p className="text-sm text-slate-500">AI invoices, CRUD expenses, live analytics</p>
        </div>
        <div className="hidden rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 sm:block">
          Groq powered
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
