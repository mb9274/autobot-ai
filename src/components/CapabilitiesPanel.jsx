import {
  Monitor,
  Globe,
  FolderKanban,
  FileText,
  SearchCheck,
  Briefcase,
} from 'lucide-react';

const ICON_MAP = {
  computer: Monitor,
  browser: Globe,
  files: FolderKanban,
  documents: FileText,
  research: SearchCheck,
  office: Briefcase,
};

export default function CapabilitiesPanel({ capabilities, expanded = false }) {
  return (
    <section className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-5">
      <div className="border-b border-slate-800/80 pb-3.5">
        <h3 className="text-sm font-semibold text-white">
          Digital Employee Modules
        </h3>
        <p className="text-xs text-slate-400">
          Modular tools orchestrated by the AutoBot agent loop
        </p>
      </div>

      <div
        className={`mt-4 grid gap-3 ${
          expanded ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'
        }`}
      >
        {capabilities.map((cap) => {
          const Icon = ICON_MAP[cap.id] ?? Briefcase;
          const isReady = cap.status === 'Ready';
          return (
            <div
              key={cap.id}
              className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5 transition-colors hover:border-slate-700"
            >
              <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-400 ring-1 ring-indigo-500/20">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="truncate text-xs font-semibold text-slate-100">
                    {cap.name}
                  </h4>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      isReady
                        ? 'bg-emerald-500/10 text-emerald-300'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {cap.stage}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {cap.description}
                </p>
                {expanded && (
                  <p className="mt-2 text-[11px] text-slate-500">
                    Completed runs: {cap.tasksCompleted}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
