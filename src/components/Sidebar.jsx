import {
  Bot,
  LayoutDashboard,
  ListChecks,
  FlaskConical,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Robot Studio', icon: LayoutDashboard },
  { id: 'tasks', label: 'Tasks & History', icon: ListChecks },
  { id: 'lab', label: 'Labs & Docs', icon: FlaskConical },
  { id: 'security', label: 'API & Security', icon: ShieldCheck },
];

export default function Sidebar({ activeTab, onSelectTab, activeCount, mood }) {
  return (
    <aside className="flex w-full flex-col border-b border-slate-800/80 bg-[#070b1a] lg:w-64 lg:shrink-0 lg:border-r lg:border-b-0">
      <div className="flex items-center gap-3 border-b border-slate-800/80 px-5 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/25 text-cyan-300 ring-1 ring-cyan-400/40">
          <Bot className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-sm font-semibold tracking-tight text-white">
            AutoBot AI
          </h1>
          <p className="text-xs text-cyan-400/80">Digital Employee</p>
        </div>
      </div>

      <nav className="flex flex-1 gap-1 overflow-x-auto p-3 lg:flex-col">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-500/15 to-purple-500/15 text-cyan-200 ring-1 ring-cyan-400/35'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </span>
              {id === 'tasks' && activeCount > 0 && (
                <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-xs font-semibold text-cyan-300">
                  {activeCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="hidden border-t border-slate-800/80 p-4 lg:block">
        <div className="rounded-xl border border-indigo-500/25 bg-[#050814] p-3.5">
          <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            Robot State: <span className="capitalize">{mood}</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
            Office assistant identity active. Speak or type instructions to
            watch AutoBot work.
          </p>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-purple-300">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>Zero client-side API keys</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
