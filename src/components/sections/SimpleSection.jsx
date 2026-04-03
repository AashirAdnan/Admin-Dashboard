export default function SimpleSection({ eyebrow, title, description, children, darkMode }) {
  return (
    <section className={`rounded-[28px] p-5 shadow-soft backdrop-blur sm:p-6 ${darkMode ? 'bg-slate-900/90' : 'bg-white/85'}`}>
      <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{eyebrow}</p>
      <h2 className={`mt-2 text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-950'}`}>{title}</h2>
      <p className={`mt-2 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{description}</p>
      <div className="mt-6">{children}</div>
    </section>
  )
}
