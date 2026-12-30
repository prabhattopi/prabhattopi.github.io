import { m } from 'framer-motion';
import { Bot, Compass, Layers, ShieldCheck } from 'lucide-react';
import { PILLARS } from '../data/profile';

const ICONS = [Layers, Compass, Bot, ShieldCheck];
const TONES = {
  cyan: { ring: 'border-cyan-400/20 hover:border-cyan-400/45', glow: 'from-cyan-500/12', icon: 'text-cyan-300 bg-cyan-400/10 ring-cyan-400/25', pill: 'text-cyan-200 bg-cyan-400/10' },
  emerald: { ring: 'border-emerald-400/20 hover:border-emerald-400/45', glow: 'from-emerald-500/12', icon: 'text-emerald-300 bg-emerald-400/10 ring-emerald-400/25', pill: 'text-emerald-200 bg-emerald-400/10' },
  amber: { ring: 'border-amber-400/20 hover:border-amber-400/45', glow: 'from-amber-500/12', icon: 'text-amber-300 bg-amber-400/10 ring-amber-400/25', pill: 'text-amber-200 bg-amber-400/10' },
  indigo: { ring: 'border-indigo-400/20 hover:border-indigo-400/45', glow: 'from-indigo-500/12', icon: 'text-indigo-300 bg-indigo-400/10 ring-indigo-400/25', pill: 'text-indigo-200 bg-indigo-400/10' },
};

export default function ImpactStrip({ repoCount, leetcodeSolved }) {
  const stats = [
    { label: 'Experience', value: '4+', suffix: 'yrs', note: 'Across 3 Companies' },
    { label: 'GitHub Repos', value: String(repoCount || 264), suffix: '+', note: '234 Original Builds' },
    { label: 'LeetCode Solved', value: String(leetcodeSolved || 709), suffix: '+', note: '154-Day Streak' },
    { label: 'Hackathons', value: '50', suffix: '+', note: 'Devpost & Global AI' },
  ];

  return (
    <section className="relative py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Bold Metrics Bar */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
          className="glass grid grid-cols-2 divide-x divide-y divide-white/[0.07] overflow-hidden rounded-3xl sm:grid-cols-4 sm:divide-y-0"
        >
          {stats.map((s) => (
            <div key={s.label} className="group flex flex-col items-center justify-center px-4 py-5 text-center transition-colors hover:bg-white/[0.03] sm:py-6">
              <div className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
                <span>{s.value}</span>
                <span className="text-cyan-300">{s.suffix}</span>
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-200">{s.label}</div>
              <div className="mt-0.5 font-mono text-[10px] text-slate-500">{s.note}</div>
            </div>
          ))}
        </m.div>

        {/* Engineering Pillars Bento */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const t = TONES[p.accent] || TONES.cyan;
            return (
              <m.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className={`glass flex flex-col rounded-3xl border bg-gradient-to-b ${t.glow} via-transparent to-transparent p-5 transition-all ${t.ring}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ring-1 ${t.icon}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${t.pill}`}>
                    {p.metric}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-white">{p.title}</h3>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">{p.tag}</div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300/90">{p.desc}</p>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
