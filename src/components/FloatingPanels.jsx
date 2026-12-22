import {
  Activity,
  CheckCircle2,
  Cpu,
  History,
  Loader2,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';

export function CurrentTaskPanel({ currentTask, mood, liveMessage }) {
  return (
    <div className="glass-panel rounded-2xl p-4 transition-all duration-300 hover:shadow-xl">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-sky-600 uppercase">
          <Activity className="h-3.5 w-3.5" />
          Current Task
        </span>
        <span className="rounded-full bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-medium capitalize text-sky-700">
          {mood}
        </span>
      </div>
      <p className="mt-2 text-sm font-semibold text-slate-900">
        {currentTask ? currentTask.title : 'Standing by at workstation'}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-slate-600">
        {liveMessage}
      </p>
    </div>
  );
}

export function SystemStatusPanel({ mood, isRunning }) {
  return (
    <div className="glass-panel rounded-2xl p-4 transition-all duration-300 hover:shadow-xl">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-violet-600 uppercase">
          <Cpu className="h-3.5 w-3.5" />
          System Status
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Online
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl bg-white/70 p-2.5 ring-1 ring-slate-200/70">
          <p className="text-[10px] font-medium text-slate-400 uppercase">
            Engine
          </p>
          <p className="mt-0.5 font-semibold text-slate-800">
            {isRunning ? 'Executing' : '3D Ready'}
          </p>
        </div>
        <div className="rounded-xl bg-white/70 p-2.5 ring-1 ring-slate-200/70">
          <p className="text-[10px] font-medium text-slate-400 uppercase">
            API Security
          </p>
          <p className="mt-0.5 inline-flex items-center gap-1 font-semibold text-slate-800">
            <ShieldCheck className="h-3.5 w-3.5 text-sky-500" />
            Proxy
          </p>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-slate-500">
        Expression: <span className="font-medium capitalize text-slate-700">{mood}</span>
      </p>
    </div>
  );
}

export function TaskProgressPanel({ progress, currentStep, isRunning, mood }) {
  return (
    <div className="glass-panel rounded-2xl p-4 transition-all duration-300 hover:shadow-xl">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-sky-600 uppercase">
          {isRunning ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : mood === 'error' ? (
            <AlertTriangle className="h-3.5 w-3.5 text-rose-500" />
          ) : (
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
          )}
          Task Progress
        </span>
        <span className="font-mono text-xs font-semibold text-slate-700">
          {progress}%
        </span>
      </div>

      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            mood === 'error'
              ? 'bg-rose-500'
              : 'bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-2 text-xs text-slate-600">{currentStep}</p>
    </div>
  );
}

export function ActivityHistoryPanel({ historyTasks, onReviewTask }) {
  return (
    <div className="glass-panel rounded-2xl p-4 transition-all duration-300 hover:shadow-xl">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-violet-600 uppercase">
          <History className="h-3.5 w-3.5" />
          Activity History
        </span>
        <span className="text-[11px] text-slate-400">
          {historyTasks.length} logged
        </span>
      </div>

      <ul className="mt-2.5 space-y-2">
        {historyTasks.slice(0, 3).map((task) => (
          <li key={task.id}>
            <button
              type="button"
              onClick={() => onReviewTask(task)}
              className="flex w-full items-center justify-between gap-2 rounded-xl bg-white/75 px-3 py-2 text-left text-xs ring-1 ring-slate-200/70 transition-all hover:bg-white hover:ring-sky-300"
            >
              <span className="truncate font-medium text-slate-800">
                {task.title}
              </span>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  task.status === 'Stopped'
                    ? 'bg-rose-100 text-rose-600'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                {task.status === 'Stopped' ? 'Stopped' : 'Review'}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
