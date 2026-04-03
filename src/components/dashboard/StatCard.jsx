export default function StatCard({ card, darkMode }) {
  return (
    <div className={`rounded-[24px] p-5 shadow-soft backdrop-blur ${darkMode ? 'bg-slate-900/90' : 'bg-white/85'}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={`text-sm font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{card.title}</p>
          <p className={`mt-3 text-3xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-950'}`}>{card.value}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-sm font-bold ${card.tone}`}>{card.change}</span>
      </div>
      <p className={`mt-3 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{card.detail}</p>
    </div>
  )
}
