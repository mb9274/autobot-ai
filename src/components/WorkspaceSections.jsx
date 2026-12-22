import { FlaskConical, GitBranch, BookText } from 'lucide-react';
import {
  EXPERIMENTS_DATA,
  OPEN_SOURCE_PROJECTS,
  PROJECT_DOCS,
} from '../data/mockWorkspace';

export default function WorkspaceSections() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Experiments */}
      <section className="rounded-2xl border border-slate-800/90 bg-[#090f24]/90 p-5">
        <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3">
          <FlaskConical className="h-4 w-4 text-purple-400" />
          <h3 className="text-sm font-semibold text-white">Experiments</h3>
        </div>
        <div className="mt-4 space-y-3">
          {EXPERIMENTS_DATA.map((exp) => (
            <div
              key={exp.id}
              className="rounded-xl border border-slate-800/80 bg-[#050814]/80 p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-100">
                  {exp.name}
                </span>
                <span className="rounded-full bg-purple-500/15 px-2 py-0.5 text-[10px] font-medium text-purple-300">
                  {exp.metric}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Open-Source Projects */}
      <section className="rounded-2xl border border-slate-800/90 bg-[#090f24]/90 p-5">
        <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3">
          <GitBranch className="h-4 w-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white">
            Open-Source Projects
          </h3>
        </div>
        <div className="mt-4 space-y-3">
          {OPEN_SOURCE_PROJECTS.map((proj) => (
            <div
              key={proj.name}
              className="rounded-xl border border-slate-800/80 bg-[#050814]/80 p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-cyan-300">
                  {proj.name}
                </span>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                  {proj.status}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-purple-300">{proj.stack}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {proj.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Project Documentation */}
      <section className="rounded-2xl border border-slate-800/90 bg-[#090f24]/90 p-5">
        <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3">
          <BookText className="h-4 w-4 text-blue-400" />
          <h3 className="text-sm font-semibold text-white">
            Project Documentation
          </h3>
        </div>
        <div className="mt-4 space-y-3">
          {PROJECT_DOCS.map((doc) => (
            <div
              key={doc.title}
              className="rounded-xl border border-slate-800/80 bg-[#050814]/80 p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-100">
                  {doc.title}
                </span>
                <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-medium text-blue-300">
                  {doc.tag}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {doc.summary}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
