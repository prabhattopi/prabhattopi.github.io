import { useRef } from 'react';
import { m, useScroll, useSpring } from 'framer-motion';
import { Briefcase, CheckCircle2, GraduationCap, MapPin, TrendingUp } from 'lucide-react';
import { WORK_EXPERIENCE, EDUCATION_JOURNEY, PROFILE } from '../data/profile';
import { LinkedInMark } from './BrandIcons';

const ACCENT_MAP = {
  amber: {
    dot: 'bg-amber-400 shadow-[0_0_16px_#F59E0B]',
    badge: 'text-amber-300 border-amber-400/25 bg-amber-400/10',
    chip: 'border-amber-400/20 text-amber-200/90',
    glow: 'from-amber-500/10',
  },
  indigo: {
    dot: 'bg-indigo-400 shadow-[0_0_16px_#818CF8]',
    badge: 'text-indigo-300 border-indigo-400/25 bg-indigo-400/10',
    chip: 'border-indigo-400/20 text-indigo-200/90',
    glow: 'from-indigo-500/10',
  },
  cyan: {
    dot: 'bg-cyan-400 shadow-[0_0_16px_#22D3EE]',
    badge: 'text-cyan-300 border-cyan-400/25 bg-cyan-400/10',
    chip: 'border-cyan-400/20 text-cyan-200/90',
    glow: 'from-cyan-500/10',
  },
  emerald: {
    dot: 'bg-emerald-400 shadow-[0_0_16px_#34D399]',
    badge: 'text-emerald-300 border-emerald-400/25 bg-emerald-400/10',
    chip: 'border-emerald-400/20 text-emerald-200/90',
    glow: 'from-emerald-500/10',
  },
};

export function WorkExperience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 78%', 'end 65%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="story" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-col items-center text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-300">
            <Briefcase className="h-3 w-3" />
            Work Experience · 3 Companies
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-5xl">
            Where I&apos;ve <span className="text-gradient-hero">shipped impact.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            From QA automation to building AI learning platforms for Australia and shipping Google Play mobile apps in India.
          </p>
        </m.div>

        <div ref={ref} className="relative pl-7 sm:pl-12">
          <div className="absolute left-[11px] top-2 bottom-2 w-[2px] rounded-full bg-white/10 sm:left-[19px]" />
          <m.div
            style={{ scaleY }}
            className="absolute left-[11px] top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-emerald-400 via-cyan-400 to-indigo-400 sm:left-[19px]"
          />

          <div className="space-y-7 sm:space-y-8">
            {WORK_EXPERIENCE.map((item, idx) => {
              const a = ACCENT_MAP[item.accent] || ACCENT_MAP.cyan;
              return (
                <m.article
                  key={item.id}
                  initial={{ opacity: 0, x: 18, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <span
                    className={`absolute -left-[22px] top-6 h-3.5 w-3.5 rounded-full ring-4 ring-[#06070B] sm:-left-[34px] ${a.dot}`}
                  />

                  <div className={`glass group rounded-3xl bg-gradient-to-br ${a.glow} via-transparent to-transparent p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 sm:p-7`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${a.badge}`}>
                        {item.badge}
                      </span>
                      <span className="font-mono text-xs text-slate-400">{item.era}</span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-white sm:text-2xl">{item.role}</h3>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm font-semibold text-cyan-200">
                          <span>{item.company}</span>
                          <span className="text-slate-600">·</span>
                          <span className="inline-flex items-center gap-1 text-xs font-normal text-slate-400">
                            <MapPin className="h-3 w-3" />
                            {item.place}
                          </span>
                        </p>
                      </div>
                      <span className="rounded-full bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] text-slate-300 ring-1 ring-white/10">
                        {item.mode}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300/90">{item.story}</p>

                    {/* Role Progression Sub-Timeline (for Xdojo promotion) */}
                    {item.progression && (
                      <div className="mt-4 space-y-2.5 rounded-2xl border border-cyan-400/15 bg-black/25 p-4">
                        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                          <TrendingUp className="h-3.5 w-3.5" />
                          <span>Career Progression at {item.company}</span>
                        </div>
                        {item.progression.map((step) => (
                          <div key={step.title} className="border-l-2 border-cyan-400/40 pl-3">
                            <div className="flex flex-wrap items-baseline justify-between gap-1">
                              <span className="text-xs font-bold text-white">{step.title}</span>
                              <span className="font-mono text-[10px] text-slate-400">{step.period}</span>
                            </div>
                            <p className="mt-0.5 text-[11px] leading-relaxed text-slate-300/80">{step.note}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <ul className="mt-4 space-y-1.5">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.highlights.map((h) => (
                        <span
                          key={h}
                          className={`rounded-full border bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium ${a.chip}`}
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </m.article>
              );
            })}
          </div>
        </div>

        <div className="mt-8 text-center">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-sky-200 transition-all hover:border-sky-400/40 hover:bg-sky-400/10"
          >
            <LinkedInMark className="h-3.5 w-3.5" />
            <span>View Full Experience on LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function AcademicsSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 78%', 'end 65%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="academics" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-col items-center text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-400/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-indigo-300">
            <GraduationCap className="h-3.5 w-3.5" />
            Academics &amp; Education
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-5xl">
            The learning <span className="text-gradient-hero">backbone.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Strong computer science fundamentals paired with relentless hands-on shipping — from Masai School bootcamp sprints to BCA and now MCA at Manipal University of Jaipur.
          </p>
        </m.div>

        <div ref={ref} className="relative pl-7 sm:pl-12">
          <div className="absolute left-[11px] top-2 bottom-2 w-[2px] rounded-full bg-white/10 sm:left-[19px]" />
          <m.div
            style={{ scaleY }}
            className="absolute left-[11px] top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-amber-400 via-indigo-400 to-cyan-400 sm:left-[19px]"
          />

          <div className="space-y-6 sm:space-y-7">
            {EDUCATION_JOURNEY.map((edu, idx) => {
              const a = ACCENT_MAP[edu.accent] || ACCENT_MAP.indigo;
              return (
                <m.article
                  key={edu.id}
                  initial={{ opacity: 0, x: 18, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.48, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <span
                    className={`absolute -left-[22px] top-6 h-3.5 w-3.5 rounded-full ring-4 ring-[#06070B] sm:-left-[34px] ${a.dot}`}
                  />

                  <div className={`glass group rounded-3xl bg-gradient-to-br ${a.glow} via-transparent to-transparent p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 sm:p-6`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${a.badge}`}>
                        {edu.badge}
                      </span>
                      <span className="font-mono text-xs text-slate-400">{edu.era}</span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-white sm:text-xl">{edu.degree}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-slate-300">
                      <span className="font-semibold text-indigo-200">{edu.school}</span>
                      <span className="text-slate-600">·</span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <MapPin className="h-3 w-3" />
                        {edu.place}
                      </span>
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300/90">{edu.story}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {edu.highlights.map((h) => (
                        <span
                          key={h}
                          className={`rounded-full border bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium ${a.chip}`}
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </m.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
