import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Loader2,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  FileCheck2,
} from 'lucide-react';

const STATUS_STYLES = {
  Completed: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  'In Progress': 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
  Queued: 'border-purple-500/30 bg-purple-500/10 text-purple-300',
  Stopped: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
};

function StatusIcon({ status }) {
  if (status === 'Completed') {
    return <CheckCircle2 className="h-4 w-4 text-emerald-400" />;
  }
  if (status === 'In Progress') {
    return <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />;
  }
  if (status === 'Stopped') {
    return <AlertTriangle className="h-4 w-4 text-rose-400" />;
  }
  return <Clock className="h-4 w-4 text-purple-400" />;
}

export default function ActivityFeed({
  title,
  subtitle,
  tasks,
  emptyMessage = 'No tasks in this list.',
}) {
  const [expandedId, setExpandedId] = useState(tasks[0]?.id ?? null);

  return (
    <section className="rounded-2xl border border-slate-800/90 bg-[#090f24]/90 p-5">
      <div className="border-b border-slate-800/80 pb-3.5">
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        <p className="text-xs text-slate-400">{subtitle}</p>
      </div>

      <div className="mt-4 space-y-3">
        {tasks.length === 0 ? (
          <p className="py-6 text-center text-xs text-slate-500">
            {emptyMessage}
          </p>
        ) : (
          tasks.map((task) => {
            const isExpanded = expandedId === task.id;
            return (
              <div
                key={task.id}
                className="rounded-xl border border-slate-800/80 bg-[#050814]/80 p-4 transition-colors hover:border-indigo-500/40"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <div className="mt-0.5">
                      <StatusIcon status={task.status} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] text-slate-500">
                          {task.id}
                        </span>
                        <span className="rounded bg-slate-800/90 px-2 py-0.5 text-[11px] font-medium text-cyan-300">
                          {task.activityLabel}
                        </span>
                      </div>
                      <h4 className="mt-1 text-sm font-medium text-slate-100">
                        {task.title}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        STATUS_STYLES[task.status] ??
                        'border-slate-700 bg-slate-800 text-slate-300'
                      }`}
                    >
                      {task.status}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : task.id)
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2 py-1 text-[11px] text-slate-300 hover:text-white"
                    >
                      {task.status === 'Completed' ? 'Review' : 'Steps'}
                      {isExpanded ? (
                        <ChevronUp className="h-3 w-3" />
                      ) : (
                        <ChevronDown className="h-3 w-3" />
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-3 space-y-2.5 border-t border-slate-800/70 pt-3">
                    {task.steps && task.steps.length > 0 && (
                      <ul className="space-y-1">
                        {task.steps.map((step, idx) => (
                          <li
                            key={`${task.id}-step-${idx}`}
                            className="text-xs text-slate-400"
                          >
                            • {step}
                          </li>
                        ))}
                      </ul>
                    )}

                    {task.outputSummary && (
                      <div className="flex items-start gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 p-2.5 text-xs text-emerald-200">
                        <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{task.outputSummary}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
                  <span>{task.timestamp}</span>
                  <span>Duration: {task.duration}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
