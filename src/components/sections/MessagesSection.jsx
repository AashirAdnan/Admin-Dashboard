import { messageThreads } from '../../data/dashboardData'
import SimpleSection from './SimpleSection'

export default function MessagesSection({ darkMode, selectedThreadId, setSelectedThreadId }) {
  const selectedThread =
    messageThreads.find((thread) => thread.id === selectedThreadId) ?? messageThreads[0]

  return (
    <SimpleSection
      eyebrow="Messages"
      title="Inbox"
      description="Select any conversation to open a dummy chat thread."
      darkMode={darkMode}
    >
      <div className="grid gap-4 xl:grid-cols-[340px_minmax(0,1fr)]">
        <div className="space-y-4">
          {messageThreads.map((thread) => {
            const isActive = thread.id === selectedThread.id
            return (
              <button
                type="button"
                key={thread.id}
                onClick={() => setSelectedThreadId(thread.id)}
                className={`w-full rounded-2xl p-5 text-left transition ${
                  isActive
                    ? 'border border-teal-500/50 bg-teal-500/10'
                    : darkMode
                      ? 'border border-slate-800 bg-slate-800/80 hover:bg-slate-800'
                      : 'border border-slate-100 bg-slate-50/80 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{thread.from}</p>
                  <span className="text-xs font-semibold text-slate-400">{thread.time}</span>
                </div>
                <p className={`mt-3 line-clamp-2 text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{thread.text}</p>
              </button>
            )
          })}
        </div>
        <div className={`rounded-[24px] p-5 ${darkMode ? 'border border-slate-800 bg-slate-800/70' : 'border border-slate-100 bg-slate-50/80'}`}>
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{selectedThread.from}</p>
              <p className={`mt-1 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{selectedThread.status}</p>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-400">
              Active
            </span>
          </div>
          <div className="mt-5 space-y-4">
            {selectedThread.messages.map((message) => (
              <div key={`${message.sender}-${message.time}-${message.text}`} className={`flex ${message.own ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    message.own
                      ? 'bg-teal-500 text-white'
                      : darkMode
                        ? 'bg-slate-900 text-slate-100'
                        : 'bg-white text-slate-800'
                  }`}
                >
                  <p className="text-sm font-medium">{message.text}</p>
                  <p className={`mt-2 text-[11px] ${message.own ? 'text-teal-50/80' : 'text-slate-400'}`}>{message.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={`mt-5 rounded-2xl px-4 py-3 text-sm ${darkMode ? 'bg-slate-900 text-slate-400' : 'bg-white text-slate-500'}`}>
            Dummy chat preview only. Reply box can be added next.
          </div>
        </div>
      </div>
    </SimpleSection>
  )
}
