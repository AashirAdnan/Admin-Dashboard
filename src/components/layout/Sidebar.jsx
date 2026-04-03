import { navItems } from '../../data/dashboardData'

export default function Sidebar({ activeTab, setActiveTab, mobileOpen, setMobileOpen, darkMode }) {
  return (
    <>
      <button
        type="button"
        aria-label="Close menu"
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-30 bg-slate-950/45 transition lg:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        className={`fixed inset-y-4 left-4 z-40 w-[min(82vw,320px)] rounded-[28px] px-6 py-7 shadow-soft transition duration-300 lg:static lg:w-auto lg:translate-x-0 ${
          darkMode ? 'bg-slate-900 text-white' : 'bg-slate-950 text-white'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-[120%]'}`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-teal-400 to-orange-400 text-lg font-extrabold text-slate-950">
              A
            </div>
            <div>
              <p className="text-lg font-bold">Aashir</p>
              <p className="text-sm text-slate-400">Admin command center</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-xl border border-white/10 px-3 py-2 text-sm text-slate-300 lg:hidden"
          >
            Close
          </button>
        </div>
        <nav className="mt-10 space-y-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.name
            return (
              <button
                type="button"
                key={item.name}
                onClick={() => {
                  setActiveTab(item.name)
                  setMobileOpen(false)
                }}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition ${
                  isActive
                    ? 'bg-white text-slate-950'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="font-medium">{item.name}</span>
                {item.badge ? (
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      isActive ? 'bg-slate-950 text-white' : 'bg-teal-400/15 text-teal-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </button>
            )
          })}
        </nav>
        <div className="mt-10 rounded-[24px] bg-white/10 p-5">
          <p className="text-sm text-slate-300">Aashir workspace</p>
          <h3 className="mt-2 text-xl font-bold leading-tight">
            Track performance, review orders, and manage your team from one dashboard.
          </h3>
          <button
            type="button"
            onClick={() => {
              setActiveTab('Overview')
              setMobileOpen(false)
            }}
            className="mt-5 w-full rounded-2xl bg-gradient-to-r from-teal-400 to-orange-300 px-4 py-3 font-bold text-slate-950 transition hover:opacity-90"
          >
            Launch Insights
          </button>
        </div>
      </aside>
    </>
  )
}
