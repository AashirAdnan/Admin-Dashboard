import { teamPerformance } from '../../data/dashboardData'

export default function TeamCard({ liveMode, setLiveMode, darkMode }) {
  return (
    <section className={`rounded-[28px] p-6 shadow-soft backdrop-blur ${darkMode ? 'bg-slate-900/90' : 'bg-white/85'}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Team Output</p>
          <h2 className={`mt-2 text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-950'}`}>Department performance</h2>
        </div>
        <button
          type="button"
          onClick={() => setLiveMode((current) => !current)}
          className={`rounded-full px-4 py-2 text-sm font-bold transition ${
            liveMode ? 'bg-emerald-500/10 text-emerald-700' : 'bg-slate-100 text-slate-600'
          }`}
        >
          {liveMode ? 'Live Mode On' : 'Live Mode Off'}
        </button>
      </div>
      <div className="mt-6 space-y-5">
        {teamPerformance.map((team) => {
          const boostedScore = liveMode ? Math.min(team.score + 4, 100) : team.score
          return (
            <div key={team.name}>
              <div className={`mb-2 flex items-center justify-between text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                <span>{team.name}</span>
                <span>{boostedScore}%</span>
              </div>
              <div className={`h-3 rounded-full ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
                <div className={`h-3 rounded-full ${team.color}`} style={{ width: `${boostedScore}%` }} />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
