import { CheckCircle2, Clock, Layers, Shield } from 'lucide-react';

export default function MetricCards({ tasks }) {
  const completed = tasks.filter((t) => t.status === 'Completed').length;
  const active = tasks.filter(
    (t) => t.status === 'In Progress' || t.status === 'Queued'
  ).length;

  const metrics = [
    {
      label: 'Tasks Completed',
      value: String(completed),
      subtext: 'Verified execution logs',
      icon: CheckCircle2,
      accent: 'text-emerald-400 bg-emerald-500/10 ring-emerald-500/20',
    },
    {
      label: 'Active Queue',
      value: String(active),
      subtext: active === 0 ? 'Idle & ready' : 'Running autonomously',
      icon: Clock,
      accent: 'text-amber-400 bg-amber-500/10 ring-amber-500/20',
    },
    {
      label: 'Enabled Modules',
      value: '5 / 6',
      subtext: 'Browser, Files, Docs, Research, OS',
      icon: Layers,
      accent: 'text-indigo-400 bg-indigo-500/10 ring-indigo-500/20',
    },
    {
      label: 'API Key Exposure',
      value: '0%',
      subtext: 'Server-side proxy enforced',
      icon: Shield,
      accent: 'text-sky-400 bg-sky-500/10 ring-sky-500/20',
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map(({ label, value, subtext, icon: Icon, accent }) => (
        <div
          key={label}
          className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-4 transition-colors hover:border-slate-700"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400">{label}</p>
              <p className="mt-1.5 text-2xl font-semibold tracking-tight text-white">
                {value}
              </p>
            </div>
            <div className={`rounded-lg p-2 ring-1 ${accent}`}>
              <Icon className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2 text-xs text-slate-500">{subtext}</p>
        </div>
      ))}
    </section>
  );
}
