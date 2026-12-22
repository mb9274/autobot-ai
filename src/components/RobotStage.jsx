import {
  Globe,
  AppWindow,
  BookOpen,
  FileSpreadsheet,
  FolderKanban,
  FlaskConical,
  Square,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import RobotCharacter from './RobotCharacter';

const MOOD_LABELS = {
  idle: {
    badge: 'Idle · Ready',
    color: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
  },
  listening: {
    badge: 'Listening · Receiving Input',
    color: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
  },
  thinking: {
    badge: 'Thinking · Planning Steps',
    color: 'border-purple-400/40 bg-purple-500/15 text-purple-200',
  },
  working: {
    badge: 'Working · Executing',
    color: 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200',
  },
  successful: {
    badge: 'Successful · Completed',
    color: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200',
  },
  error: {
    badge: 'Error · Needs Attention',
    color: 'border-rose-400/40 bg-rose-500/15 text-rose-200',
  },
};

const ACTIVITY_ICONS = {
  'Browsing the internet': Globe,
  'Opening applications': AppWindow,
  'Reading documents': BookOpen,
  'Creating reports': FileSpreadsheet,
  'Organising files': FolderKanban,
  'Running experiments': FlaskConical,
};

export default function RobotStage({
  mood,
  onSelectMood,
  liveMessage,
  currentActivity,
  currentStep,
  isRunning,
  onStopTask,
}) {
  const moodMeta = MOOD_LABELS[mood] ?? MOOD_LABELS.idle;
  const ActivityIcon = ACTIVITY_ICONS[currentActivity] ?? Sparkles;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-indigo-500/25 bg-gradient-to-br from-[#070d20] via-[#0b132b] to-[#12102e] p-6 shadow-2xl shadow-indigo-950/40">
      {/* Subtle grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(0,212,255,0.10),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.12),transparent_45%)]"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Left/Center: Large Animated 3D-Style Robot */}
        <div className="flex flex-col items-center justify-center lg:col-span-5">
          <RobotCharacter mood={mood} />

          {/* Expression Preview Switcher */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
            {Object.keys(MOOD_LABELS).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => onSelectMood(key)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium capitalize transition-all ${
                  mood === key
                    ? 'bg-gradient-to-r from-cyan-500/30 to-purple-500/30 text-white ring-1 ring-cyan-400/50'
                    : 'bg-slate-900/70 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {key}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Live Activity Message & Current Status Beside the Robot */}
        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${moodMeta.color}`}
            >
              <span className="h-2 w-2 rounded-full bg-current" />
              {moodMeta.badge}
            </span>

            {isRunning && (
              <button
                type="button"
                onClick={onStopTask}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-1.5 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/25"
              >
                <Square className="h-3.5 w-3.5 fill-current" />
                Stop Current Task
              </button>
            )}
          </div>

          {/* Live Speech / Activity Bubble */}
          <div className="rounded-xl border border-cyan-500/25 bg-slate-950/70 p-4 backdrop-blur">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 p-2 text-cyan-300 ring-1 ring-cyan-500/30">
                {mood === 'successful' ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                ) : mood === 'error' ? (
                  <AlertTriangle className="h-5 w-5 text-rose-400" />
                ) : (
                  <ActivityIcon className="h-5 w-5" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold tracking-wider text-cyan-400 uppercase">
                  Current Activity · {currentActivity}
                </p>
                <p className="mt-1 text-base font-medium text-white">
                  {liveMessage}
                </p>
                {currentStep && (
                  <p className="mt-1.5 text-xs text-slate-400">{currentStep}</p>
                )}
              </div>
            </div>
          </div>

          {/* Quick Office Activity Status Strip */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {[
              { label: 'Browsing the internet', icon: Globe },
              { label: 'Opening applications', icon: AppWindow },
              { label: 'Reading documents', icon: BookOpen },
              { label: 'Creating reports', icon: FileSpreadsheet },
              { label: 'Organising files', icon: FolderKanban },
              { label: 'Running experiments', icon: FlaskConical },
            ].map(({ label, icon: Icon }) => {
              const active = currentActivity === label && isRunning;
              return (
                <div
                  key={label}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs transition-all ${
                    active
                      ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-200 shadow-sm shadow-cyan-500/20'
                      : 'border-slate-800/80 bg-slate-900/50 text-slate-400'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-purple-400" />
                  <span className="truncate">{label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
