import { m } from 'framer-motion';
import { Cpu, Database, Cloud, Smartphone } from 'lucide-react';
import { MARQUEE_ROW_1, MARQUEE_ROW_2, SKILL_GROUPS } from '../data/profile';

const ICONS = [Smartphone, Database, Cpu, Cloud];
const STYLES = {
  cyan: 'from-cyan-500/15 to-transparent border-cyan-400/20 text-cyan-300',
  indigo: 'from-indigo-500/15 to-transparent border-indigo-400/20 text-indigo-300',
  amber: 'from-amber-500/15 to-transparent border-amber-400/20 text-amber-300',
  emerald: 'from-emerald-500/15 to-transparent border-emerald-400/20 text-emerald-300',
};

export default function TechArsenal() {
  return (
    <section id="stack" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">Engineering Arsenal</span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-5xl">
            Built for <span className="text-gradient-hero">speed &amp; scale.</span>
          </h2>
        </m.div>
      </div>

      {/* Pure-CSS GPU-Accelerated Dual Infinite Marquee */}
      <div className="marquee-wrapper relative my-6 space-y-3 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="animate-marquee-left flex gap-3">
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, i) => (
            <span
              key={`r1-${i}`}
              className="glass whitespace-nowrap rounded-full px-5 py-2 font-mono text-xs font-medium text-slate-200 sm:text-sm"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="animate-marquee-right flex gap-3">
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, i) => (
            <span
              key={`r2-${i}`}
              className="glass whitespace-nowrap rounded-full px-5 py-2 font-mono text-xs font-medium text-cyan-200/90 sm:text-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Bento Skill Matrix */}
      <div className="mx-auto mt-12 grid max-w-6xl gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {SKILL_GROUPS.map((group, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          const tone = STYLES[group.accent] || STYLES.cyan;
          return (
            <m.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.48, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className={`glass rounded-3xl bg-gradient-to-b p-5 transition-colors hover:border-white/25 ${tone}`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-white">{group.title}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-black/30 px-2 py-1 text-[11px] font-medium text-slate-300 ring-1 ring-white/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </m.div>
          );
        })}
      </div>
    </section>
  );
}
