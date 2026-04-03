import { messageThreads } from '../../data/dashboardData'

export default function MessagesCard({ darkMode }) {
  return (
    <section className={`rounded-[28px] p-6 shadow-soft backdrop-blur ${darkMode ? 'bg-slate-900/90' : 'bg-white/85'}`}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Messages</p>
          <h2 className={`mt-2 text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-950'}`}>Latest updates</h2>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
          {messageThreads.length} unread
        </span>
      </div>
      <div className="mt-6 space-y-4">
        {messageThreads.map((message) => (
          <div
            key={`${message.from}-${message.time}`}
            className={`rounded-2xl p-4 ${darkMode ? 'border border-slate-800 bg-slate-800/80' : 'border border-slate-100 bg-slate-50/80'}`}
          >
            <div className="flex items-center justify-between gap-3">
              <p className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{message.from}</p>
              <span className="text-xs font-semibold text-slate-400">{message.time}</span>
            </div>
            <p className={`mt-2 text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{message.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
