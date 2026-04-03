import { schedule } from '../../data/dashboardData'

export default function ScheduleCard({ completedTasks, toggleTask, darkMode }) {
  return (
    <section className={`rounded-[28px] p-6 shadow-soft ${darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-orange-100 via-white to-teal-50'}`}>
      <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Agenda</p>
      <h2 className={`mt-2 text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-950'}`}>Aashir&apos;s focus today</h2>
      <div className="mt-6 space-y-4">
        {schedule.map((item) => {
          const isComplete = completedTasks.includes(item.time)
          return (
            <button
              type="button"
              key={item.time}
              onClick={() => toggleTask(item.time)}
              className={`grid w-full gap-3 rounded-2xl p-4 text-left transition sm:grid-cols-[56px_minmax(0,1fr)_auto] sm:items-center ${
                isComplete
                  ? 'bg-emerald-500/15'
                  : darkMode
                    ? 'bg-slate-800/90 hover:bg-slate-800'
                    : 'bg-white/80 hover:bg-white'
              }`}
            >
              <div className="min-w-14 text-sm font-extrabold text-teal-700">{item.time}</div>
              <div className="min-w-0">
                <p className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{item.title}</p>
                <p className={`mt-1 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{item.tag}</p>
              </div>
              <span
                className={`inline-flex w-fit shrink-0 justify-self-start whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold sm:justify-self-end ${
                  isComplete
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : darkMode
                      ? 'bg-slate-700 text-slate-200'
                      : 'bg-slate-200 text-slate-700'
                }`}
              >
                {isComplete ? 'Done' : 'Mark done'}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
