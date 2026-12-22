import { ShieldCheck, Server, KeyRound, Gauge } from 'lucide-react';

const SECURITY_PILLARS = [
  {
    title: 'Backend API Proxy (Zero Client Keys)',
    description:
      'The React frontend only calls /api/* on our backend gateway. Your organisation’s paid AI API key never enters browser bundles, localStorage, or network headers.',
    icon: Server,
  },
  {
    title: 'Environment & Secret Isolation',
    description:
      'Credentials live in server-side .env (excluded via .gitignore) or a cloud secrets manager in production. Only .env.example is committed.',
    icon: KeyRound,
  },
  {
    title: 'Spend Caps & Rate Limiting',
    description:
      'The backend gateway enforces per-user quotas, token budgets, and model allowlists before forwarding requests to your paid AI provider.',
    icon: Gauge,
  },
  {
    title: 'Human-in-the-Loop Guardrails',
    description:
      'Destructive file, browser, or OS actions require explicit user approval in the dashboard before execution.',
    icon: ShieldCheck,
  },
];

export default function SecurityPanel() {
  return (
    <section className="space-y-4">
      <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-5">
        <h3 className="text-sm font-semibold text-indigo-200">
          Organisation AI API Connection Architecture
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-indigo-200/80">
          Request flow: React Dashboard &rarr; Vite Proxy (/api) &rarr; FastAPI
          / Node Backend Gateway (attaches{' '}
          <code className="rounded bg-slate-900/80 px-1.5 py-0.5 text-indigo-300">
            process.env.AI_API_KEY
          </code>
          ) &rarr; Paid AI Provider.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {SECURITY_PILLARS.map(({ title, description, icon: Icon }) => (
          <div
            key={title}
            className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-5"
          >
            <div className="flex items-center gap-2.5">
              <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400 ring-1 ring-emerald-500/20">
                <Icon className="h-4 w-4" />
              </div>
              <h4 className="text-sm font-semibold text-white">{title}</h4>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
