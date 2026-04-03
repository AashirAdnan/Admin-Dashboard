import { MoonIcon, SunIcon } from '../icons/ThemeIcons'

export default function TopBar({ searchTerm, setSearchTerm, setMobileOpen, activeTab, darkMode, setDarkMode }) {
  return (
    <div
      className={`flex flex-col gap-4 rounded-[28px] p-4 shadow-soft backdrop-blur sm:p-5 lg:flex-row lg:items-center lg:justify-between ${
        darkMode ? 'bg-slate-900/90 text-white' : 'bg-white/80'
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className={`mt-1 rounded-2xl px-3 py-2 text-sm font-semibold lg:hidden ${
            darkMode
              ? 'border border-slate-700 bg-slate-800 text-slate-100'
              : 'border border-slate-200 bg-white text-slate-700'
          }`}
        >
          Menu
        </button>
        <div>
          <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${darkMode ? 'text-teal-300' : 'text-teal-700'}`}>{activeTab}</p>
          <h1 className={`mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl ${darkMode ? 'text-white' : 'text-slate-950'}`}>
            Welcome back, Aashir. Your store is performing beautifully.
          </h1>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label
          className={`flex items-center gap-2 rounded-2xl px-3 py-2 ${
            darkMode
              ? 'border border-slate-700 bg-slate-800 text-slate-300'
              : 'border border-slate-200 bg-white text-slate-500'
          }`}
        >
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className={`w-full bg-transparent text-sm font-medium outline-none sm:w-56 ${
              darkMode ? 'text-white placeholder:text-slate-500' : 'text-slate-900 placeholder:text-slate-400'
            }`}
            placeholder="Search customers or orders..."
          />
        </label>
        <button
          type="button"
          onClick={() => setDarkMode((current) => !current)}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          className={`rounded-2xl px-3 py-2 text-sm font-bold transition ${
            darkMode
              ? 'bg-white text-slate-950 hover:bg-slate-200'
              : 'bg-slate-950 text-white hover:bg-slate-800'
          }`}
        >
          {darkMode ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </div>
  )
}
