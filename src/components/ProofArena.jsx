import { m } from 'framer-motion';
import { ArrowUpRight, Calendar, Flame, Heart, Radio, Trophy } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GitHubMark, DevpostMark, LeetCodeMark, PayPalMark } from './BrandIcons';

const LANG_COLORS = {
  TypeScript: 'bg-cyan-400',
  JavaScript: 'bg-amber-400',
  Python: 'bg-indigo-400',
  HTML: 'bg-orange-400',
  CSS: 'bg-pink-400',
};

const PULSE_CELLS = [
  1, 2, 0, 3, 2, 1, 4, 2, 3, 1, 2, 4,
  0, 3, 2, 4, 3, 2, 1, 3, 4, 2, 3, 2,
  2, 1, 3, 2, 4, 3, 2, 0, 2, 4, 3, 4,
];
const PULSE_TONES = [
  'bg-white/[0.05]',
  'bg-cyan-500/20',
  'bg-cyan-400/40',
  'bg-cyan-400/70',
  'bg-emerald-400/90',
];

export default function ProofArena({ profile, languages, leetcode, projectCount, syncedAt }) {
  const totalLang = languages.reduce((sum, l) => sum + l.count, 0) || 1;
  const lc = leetcode || {
    ranking: 100801,
    totalSolved: 709,
    totalQuestions: 4157,
    easySolved: 462,
    easyTotal: 983,
    mediumSolved: 202,
    mediumTotal: 2168,
    hardSolved: 45,
    hardTotal: 1006,
    streak: 154,
    activeDays: 225,
    submissions: 1447,
  };

  const lcBars = [
    { label: 'Easy', solved: lc.easySolved, total: lc.easyTotal, color: 'bg-emerald-400', text: 'text-emerald-300' },
    { label: 'Medium', solved: lc.mediumSolved, total: lc.mediumTotal, color: 'bg-amber-400', text: 'text-amber-300' },
    { label: 'Hard', solved: lc.hardSolved, total: lc.hardTotal, color: 'bg-rose-400', text: 'text-rose-300' },
  ];

  const syncedDate = syncedAt
    ? new Date(syncedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'Daily Auto-Sync';

  return (
    <section id="craft" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300">
            <Radio className="h-3 w-3" />
            Live Proof of Work
          </span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-5xl">
            Live stats, <span className="text-gradient-hero">real momentum.</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-xs text-slate-400 sm:text-sm">
            GitHub &amp; LeetCode metrics auto-sync every day via GitHub Actions · Last synced <strong className="text-slate-200">{syncedDate}</strong>.
          </p>
        </m.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {/* GitHub Live Pulse */}
          <m.a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            className="glass group flex flex-col justify-between rounded-3xl p-6 transition-all hover:border-cyan-400/35 lg:col-span-7"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                  <GitHubMark className="h-5 w-5 text-white" />
                </span>
                <div>
                  <div className="text-sm font-bold text-white">GitHub Live Pulse</div>
                  <div className="font-mono text-xs text-slate-400">@{PROFILE.handle}</div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
            </div>

            <div className="my-5 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-black/35 p-3.5 ring-1 ring-white/5">
                <div className="font-display text-2xl font-bold text-cyan-300 sm:text-3xl">{profile.publicRepos}</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Public Repos</div>
              </div>
              <div className="rounded-2xl bg-black/35 p-3.5 ring-1 ring-white/5">
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">{profile.followers}</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Followers</div>
              </div>
              <div className="rounded-2xl bg-black/35 p-3.5 ring-1 ring-white/5">
                <div className="font-display text-2xl font-bold text-amber-300 sm:text-3xl">{profile.following}</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Following</div>
              </div>
            </div>

            <div className="mb-5 grid grid-cols-12 gap-1.5 rounded-2xl bg-black/25 p-3 ring-1 ring-white/5">
              {PULSE_CELLS.map((lvl, i) => (
                <m.span
                  key={i}
                  initial={{ opacity: 0.2, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: (i % 12) * 0.025 }}
                  className={`aspect-square rounded-[4px] ${PULSE_TONES[lvl]}`}
                />
              ))}
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-slate-400">
                <span>Top Languages (Live)</span>
                <span>TypeScript &amp; JS Core</span>
              </div>
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                {languages.map((lang) => (
                  <m.div
                    key={lang.name}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    style={{ width: `${(lang.count / totalLang) * 100}%`, transformOrigin: 'left' }}
                    className={LANG_COLORS[lang.name] || 'bg-slate-400'}
                  />
                ))}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-300">
                {languages.map((l) => (
                  <span key={l.name} className="inline-flex items-center gap-1.5">
                    <span className={`h-2 w-2 rounded-full ${LANG_COLORS[l.name] || 'bg-slate-400'}`} />
                    {l.name}
                  </span>
                ))}
              </div>
            </div>
          </m.a>

          {/* Devpost Trophy Wall */}
          <m.a
            href={PROFILE.links.devpost}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.06 }}
            whileHover={{ y: -4 }}
            className="glass group flex flex-col justify-between rounded-3xl bg-gradient-to-br from-teal-500/18 via-emerald-500/5 to-transparent p-6 transition-all hover:border-teal-400/40 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-400/15 ring-1 ring-teal-400/30">
                <DevpostMark className="h-5 w-5 text-teal-300" />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[10px] font-bold text-amber-200">
                <Trophy className="h-3 w-3" />
                <span>Global Hacker</span>
              </span>
            </div>

            <div className="my-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-black/30 p-3.5 ring-1 ring-teal-400/15">
                <div className="font-display text-2xl font-bold text-teal-300 sm:text-3xl">50+</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Hackathons</div>
              </div>
              <div className="rounded-2xl bg-black/30 p-3.5 ring-1 ring-teal-400/15">
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">{projectCount || 26}+</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Showcased Apps</div>
              </div>
            </div>

            <div className="mb-5 flex flex-wrap gap-1.5">
              {['AI & Agents', 'Cybersecurity', 'Fintech', 'Civic-Tech', '3D WebGL', 'Edge CV', 'EdTech', 'Climate ESG'].map((tag) => (
                <span key={tag} className="rounded-full bg-black/30 px-2.5 py-1 font-mono text-[10px] text-teal-200/90 ring-1 ring-teal-400/20">
                  {tag}
                </span>
              ))}
            </div>

            <div>
              <p className="text-sm leading-relaxed text-slate-300/90">
                Consistent shipping across global AI, cybersecurity, fintech, and sustainability hackathons on Devpost.
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-teal-300">
                <span>devpost.com/prabhattopi</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </m.a>

          {/* LeetCode Live Stats Card */}
          <m.a
            href={PROFILE.links.leetcode}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="glass group flex flex-col justify-between rounded-3xl bg-gradient-to-br from-amber-500/15 via-transparent to-transparent p-6 transition-all hover:border-amber-400/40 lg:col-span-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400/15 ring-1 ring-amber-400/30">
                  <LeetCodeMark className="h-5 w-5 text-amber-300" />
                </span>
                <div>
                  <div className="text-sm font-bold text-white">LeetCode Live Stats</div>
                  <div className="font-mono text-[11px] text-amber-300/80">Rank #{lc.ranking.toLocaleString('en-IN')}</div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-200">
                <Flame className="h-3 w-3 text-amber-400" />
                {lc.streak}d streak
              </span>
            </div>

            <div className="my-5 grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl bg-black/35 p-3 ring-1 ring-white/5">
                <div className="font-display text-2xl font-bold text-white">{lc.totalSolved}</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Solved</div>
              </div>
              <div className="rounded-2xl bg-black/35 p-3 ring-1 ring-white/5">
                <div className="font-display text-2xl font-bold text-amber-300">{lc.submissions.toLocaleString('en-IN')}</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Accepted</div>
              </div>
              <div className="rounded-2xl bg-black/35 p-3 ring-1 ring-white/5">
                <div className="inline-flex items-center gap-1 font-display text-2xl font-bold text-emerald-300">
                  <Calendar className="h-4 w-4 shrink-0" />
                  {lc.activeDays}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Active Days</div>
              </div>
            </div>

            {/* Easy / Medium / Hard Live Bars */}
            <div className="space-y-2.5 rounded-2xl bg-black/25 p-3.5 ring-1 ring-white/5">
              {lcBars.map((b) => (
                <div key={b.label}>
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className={`font-semibold ${b.text}`}>{b.label}</span>
                    <span className="font-mono text-slate-300">
                      <strong className="text-white">{b.solved}</strong> / {b.total}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <m.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                      style={{ width: `${Math.min(100, (b.solved / b.total) * 100)}%`, transformOrigin: 'left' }}
                      className={`h-full rounded-full ${b.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-300">
              <span>View LeetCode Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </m.a>

          {/* PayPal Support / Sponsor Card */}
          <m.a
            href={PROFILE.links.paypal}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.14 }}
            whileHover={{ y: -4 }}
            className="glass group flex flex-col justify-between rounded-3xl bg-gradient-to-br from-blue-500/18 via-indigo-500/10 to-transparent p-6 transition-all hover:border-blue-400/40 lg:col-span-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-400/15 ring-1 ring-blue-400/30">
                  <PayPalMark className="h-5 w-5 text-blue-300" />
                </span>
                <div>
                  <div className="text-sm font-bold text-white">Fuel My Next Build</div>
                  <div className="font-mono text-[11px] text-blue-300/80">paypal.me/prabhat14022003</div>
                </div>
              </div>
              <m.span
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Heart className="h-5 w-5 fill-pink-400/80 text-pink-400" />
              </m.span>
            </div>

            <div className="my-5 grid grid-cols-3 gap-2.5 text-center">
              {[
                { amt: '$5', lbl: 'Chai & Code' },
                { amt: '$15', lbl: 'API Credits' },
                { amt: '$50', lbl: 'Sponsor Build' },
              ].map((tier) => (
                <div
                  key={tier.amt}
                  className="rounded-2xl bg-black/35 px-2 py-4 ring-1 ring-blue-400/20 transition-colors group-hover:ring-blue-400/45"
                >
                  <div className="font-display text-xl font-bold text-blue-200">{tier.amt}</div>
                  <div className="mt-0.5 text-[10px] text-slate-400">{tier.lbl}</div>
                </div>
              ))}
            </div>

            <p className="text-sm leading-relaxed text-slate-300/90">
              Loved an open-source tool, Mohra chess lab, or hackathon build? Fuel late-night servers, API credits, and the next wild experiment directly via PayPal.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-blue-300">
              <span>Tip on PayPal</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </m.a>
        </div>
      </div>
    </section>
  );
}
