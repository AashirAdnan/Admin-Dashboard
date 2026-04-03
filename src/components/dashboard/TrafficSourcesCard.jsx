const sources = [
  { name: 'Organic Search', value: '48%', color: 'bg-emerald-500' },
  { name: 'Instagram Ads', value: '24%', color: 'bg-sky-500' },
  { name: 'Email Campaigns', value: '18%', color: 'bg-violet-500' },
  { name: 'Direct', value: '10%', color: 'bg-amber-500' },
]

export default function TrafficSourcesCard({ darkMode }) {
  return (
    <section className={`rounded-[28px] p-6 shadow-soft backdrop-blur ${darkMode ? 'bg-slate-900/90' : 'bg-white/85'}`}>
      <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Traffic Sources</p>
      <h2 className={`mt-2 text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-950'}`}>Acquisition mix</h2>
      <div className="mt-6 space-y-4">
        {sources.map((source) => (
          <div key={source.name}>
            <div className={`mb-2 flex items-center justify-between text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              <span>{source.name}</span>
              <span>{source.value}</span>
            </div>
            <div className={`h-2.5 rounded-full ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
              <div className={`h-2.5 rounded-full ${source.color}`} style={{ width: source.value }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
