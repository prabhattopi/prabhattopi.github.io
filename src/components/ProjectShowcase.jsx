import { useEffect, useMemo, useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, RefreshCw, Sparkles, X, Radio, Code2 } from 'lucide-react';
import { GitHubMark, DevpostMark } from './BrandIcons';

const FILTERS = ['All', 'Featured', 'AI & Agents', 'Civic & Social', '3D & Web', 'Fintech & Web3', 'Live Sync'];

const FALLBACK_GRADIENTS = {
  cyan: 'from-cyan-500/30 via-sky-500/15 to-[#0B0E18]',
  indigo: 'from-indigo-500/30 via-purple-500/15 to-[#0B0E18]',
  amber: 'from-amber-500/30 via-orange-500/15 to-[#0B0E18]',
  emerald: 'from-emerald-500/30 via-teal-500/15 to-[#0B0E18]',
};

function ProjectCover({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
      />
    );
  }

  const grad = FALLBACK_GRADIENTS[project.accent] || FALLBACK_GRADIENTS.indigo;
  return (
    <div className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br p-5 ${grad}`}>
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15 backdrop-blur">
          <Code2 className="h-4 w-4 text-white" />
        </span>
        {project.pushedAt && (
          <span className="font-mono text-[10px] text-white/70">{project.pushedAt}</span>
        )}
      </div>
      <div className="relative">
        <div className="font-display text-2xl font-bold tracking-tight text-white/95 line-clamp-1">
          {project.title}
        </div>
        <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
          {project.tech?.slice(0, 2).join(' · ') || 'Open Source'}
        </div>
      </div>
    </div>
  );
}

export default function ProjectShowcase({ projects, syncing, source, syncedAt, refresh }) {
  const [filter, setFilter] = useState('Featured');
  const [selected, setSelected] = useState(null);

  // Lock background page & pause Lenis whenever Case Study modal is open
  useEffect(() => {
    if (!selected) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.__lenis?.start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  const visibleProjects = useMemo(() => {
    if (filter === 'All') return projects;
    if (filter === 'Featured') return projects.filter((p) => p.featured);
    if (filter === 'Live Sync') return projects.filter((p) => p.autoSynced);
    return projects.filter((p) => p.category === filter);
  }, [projects, filter]);

  const syncedLabel = syncedAt
    ? new Date(syncedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
    : 'Today';

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading + Live Sync Control */}
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
              <Sparkles className="h-3 w-3" />
              Project Vault · Auto-Synced
            </span>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-5xl">
              Selected <span className="text-gradient-hero">builds &amp; stories.</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
              Real hackathon &amp; production apps pulled from GitHub &amp; Devpost. Push a new repo and it appears here automatically.
            </p>
          </m.div>

          {/* Auto-Sync Live Pill */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs text-slate-300">
              <Radio className={`h-3.5 w-3.5 ${source === 'live' ? 'text-emerald-400' : 'text-cyan-400'}`} />
              <span>
                {source === 'live' ? 'Live GitHub Sync' : 'Auto-Sync Ready'} · <strong className="text-white">{syncedLabel}</strong>
              </span>
            </div>
            <button
              type="button"
              onClick={refresh}
              disabled={syncing}
              className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-cyan-200 transition-all hover:border-cyan-400/40 active:scale-95 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} />
              <span>{syncing ? 'Syncing…' : 'Sync'}</span>
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Mobile-Friendly Filter Pills */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`relative shrink-0 isolate rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active ? 'text-slate-950' : 'glass text-slate-300 hover:text-white'
                }`}
              >
                {active && (
                  <m.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-300 shadow-[0_4px_18px_rgba(34,211,238,0.28)]"
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <m.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.18), ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelected(project)}
                className="glass group flex cursor-pointer flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/35 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                {/* Media Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <ProjectCover project={project} />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0E18]/90 via-transparent to-transparent" />

                  <div className="absolute right-3 top-3 flex flex-wrap justify-end gap-1.5">
                    {project.hackathon && (
                      <span className="rounded-full border border-white/20 bg-black/75 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                        {project.hackathon}
                      </span>
                    )}
                    {(project.isNew || project.autoSynced) && (
                      <span className="rounded-full border border-emerald-400/40 bg-emerald-500/25 px-2 py-0.5 text-[10px] font-bold text-emerald-200 backdrop-blur-md">
                        SYNCED
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-white transition-colors group-hover:text-cyan-300">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-400">{project.subtitle}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                  </div>

                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-300/85">
                    {project.solution}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-slate-300 ring-1 ring-white/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center gap-3 pt-4 text-xs font-medium text-slate-300">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 hover:text-white"
                    >
                      <GitHubMark className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    <span className="ml-auto font-mono text-[10px] text-slate-500">Story →</span>
                  </div>
                </div>
              </m.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Cinematic Case-Study Story Modal */}
      <AnimatePresence>
        {selected && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            data-lenis-prevent
            className="fixed inset-0 z-[80] flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-6"
          >
            <m.div
              initial={{ y: 48, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 48, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              className="glass-strong relative max-h-[88svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-3xl border border-white/15 shadow-2xl sm:rounded-3xl"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
                className="fixed right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/80 text-white backdrop-blur transition-colors hover:bg-white/25 sm:sticky sm:float-right sm:mr-3 sm:mt-3 sm:-mb-12"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900 sm:aspect-[16/8.2]">
                <ProjectCover project={selected} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0C14] via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                    {selected.category}
                  </span>
                  {selected.hackathon && (
                    <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200">
                      {selected.hackathon}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">{selected.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{selected.subtitle}</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-amber-300">The Problem</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{selected.problem}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">What I Built</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{selected.solution}</p>
                  </div>
                </div>

                {selected.impact && (
                  <div className="mt-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">Impact &amp; Outcome</div>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-100/90">{selected.impact}</p>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selected.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-slate-200 ring-1 ring-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {selected.live && (
                    <a
                      href={selected.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 px-5 py-2.5 text-xs font-bold text-slate-950 transition-transform hover:scale-[1.03]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open Live Demo</span>
                    </a>
                  )}
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noreferrer"
                    className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white hover:border-white/30"
                  >
                    <GitHubMark className="h-3.5 w-3.5" />
                    <span>View GitHub Repo</span>
                  </a>
                  {selected.devpost && (
                    <a
                      href={selected.devpost}
                      target="_blank"
                      rel="noreferrer"
                      className="glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-teal-200 hover:border-teal-400/40"
                    >
                      <DevpostMark className="h-3.5 w-3.5" />
                      <span>Devpost</span>
                    </a>
                  )}
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
