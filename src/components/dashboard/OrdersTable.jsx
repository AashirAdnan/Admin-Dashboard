export default function OrdersTable({ orders, statusFilter, setStatusFilter, darkMode }) {
  const filters = ['All', 'Paid', 'Pending', 'Review']

  return (
    <section className={`rounded-[28px] p-5 shadow-soft backdrop-blur sm:p-6 ${darkMode ? 'bg-slate-900/90' : 'bg-white/85'}`}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Transactions</p>
          <h2 className={`mt-2 text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-950'}`}>Recent orders</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const isActive = statusFilter === filter
            return (
              <button
                type="button"
                key={filter}
                onClick={() => setStatusFilter(filter)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-slate-950 text-white'
                    : darkMode
                      ? 'border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {filter}
              </button>
            )
          })}
        </div>
      </div>
      <div className="mt-6 space-y-4">
        {orders.length ? (
          orders.map((order) => (
            <div
              key={`${order.name}-${order.item}`}
              className={`grid gap-3 rounded-2xl p-4 md:grid-cols-[1.2fr_1.3fr_0.7fr_0.7fr] ${
                darkMode ? 'border border-slate-800 bg-slate-800/80' : 'border border-slate-100 bg-slate-50/80'
              }`}
            >
              <div>
                <p className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{order.name}</p>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Customer</p>
              </div>
              <div>
                <p className={`font-semibold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>{order.item}</p>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Order detail</p>
              </div>
              <div>
                <p className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{order.amount}</p>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Amount</p>
              </div>
              <div className="flex items-center md:justify-end">
                <span
                  className={`rounded-full px-3 py-1 text-sm font-bold ${
                    order.status === 'Paid'
                      ? 'bg-emerald-500/10 text-emerald-700'
                      : order.status === 'Pending'
                        ? 'bg-amber-500/10 text-amber-700'
                        : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {order.status}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className={`rounded-2xl border border-dashed px-5 py-10 text-center ${darkMode ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-white'}`}>
            <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>No orders match this filter</p>
            <p className={`mt-2 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Try a different status or search term.</p>
          </div>
        )}
      </div>
    </section>
  )
}
