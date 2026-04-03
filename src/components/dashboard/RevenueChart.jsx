export default function RevenueChart({ dataset, chartView, setChartView }) {
  return (
    <section className="rounded-[28px] bg-slate-950 p-5 text-white shadow-soft sm:p-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">Revenue Flow</p>
            <h2 className="mt-2 text-2xl font-bold">Performance snapshot</h2>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3">
            <div className="h-2.5 w-2.5 rounded-full bg-teal-400" />
            <span className="text-sm text-slate-200">Sales are up 18% this period</span>
          </div>
        </div>

        <div className="flex w-full flex-wrap gap-2">
          {['Weekly', 'Monthly'].map((option) => {
            const isActive = chartView === option
            return (
              <button
                type="button"
                key={option}
                onClick={() => setChartView(option)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                  isActive ? 'bg-white text-slate-950' : 'bg-white/10 text-slate-300 hover:bg-white/20'
                }`}
              >
                {option}
              </button>
            )
          })}
        </div>
      </div>

      <div className={`mt-8 grid h-72 items-end gap-3 ${dataset.length > 4 ? 'grid-cols-7' : 'grid-cols-4'}`}>
        {dataset.map((point, index) => (
          <div key={point.label} className="flex h-full min-w-0 flex-col justify-end gap-3">
            <div className="flex-1 rounded-[22px] bg-white/5 p-2">
              <div
                className={`w-full rounded-[18px] ${
                  index === dataset.length - 1
                    ? 'bg-gradient-to-t from-orange-300 to-teal-300'
                    : 'bg-gradient-to-t from-teal-500 to-teal-300'
                }`}
                style={{ height: `${point.value}%` }}
              />
            </div>
            <p className="truncate text-center text-xs font-semibold text-slate-400 sm:text-sm">{point.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
