import { Lock, Search, Sparkles } from 'lucide-react';

export default function TopBar({ searchQuery, onSearchChange, activeTab }) {
  const titles = {
    overview: 'AutoBot AI — Digital Employee Studio',
    tasks: 'Active Tasks & Activity History',
    lab: 'Experiments, Open Source & Documentation',
    security: 'Organisation AI API & Security',
  };

  return (
    <header className="flex flex-col gap-3 border-b border-slate-800/80 bg-[#050814]/90 px-6 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-white">
          {titles[activeTab] ?? 'AutoBot AI — Digital Employee Studio'}
        </h2>
        <p className="text-xs text-slate-400">
          Intelligent digital employee for browsing, documents, files, and
          office automation.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks..."
            className="w-48 rounded-lg border border-slate-800 bg-[#090f24] py-1.5 pr-3 pl-9 text-sm text-slate-200 placeholder-slate-500 focus:border-cyan-400 focus:outline-none sm:w-56"
          />
        </div>

        <div className="flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Office Mode</span>
        </div>

        <div
          title="API credentials are stored exclusively on the backend server"
          className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#090f24] px-3 py-1.5 text-xs font-medium text-slate-300"
        >
          <Lock className="h-3.5 w-3.5 text-purple-400" />
          <span>Proxy Auth</span>
        </div>
      </div>
    </header>
  );
}
