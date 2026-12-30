import { useEffect, useState, useRef } from 'react';
import { m, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, FileDown, Heart, MapPin, Sparkles, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GitHubMark, LinkedInMark, DevpostMark, LeetCodeMark, PayPalMark } from './BrandIcons';

export default function Hero({ repoCount }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % PROFILE.roles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const socials = [
    { label: 'GitHub', href: PROFILE.links.github, icon: GitHubMark, color: 'hover:text-white hover:border-white/30' },
    { label: 'LinkedIn', href: PROFILE.links.linkedin, icon: LinkedInMark, color: 'hover:text-sky-300 hover:border-sky-400/40' },
    { label: 'Devpost', href: PROFILE.links.devpost, icon: DevpostMark, color: 'hover:text-teal-300 hover:border-teal-400/40' },
    { label: 'LeetCode', href: PROFILE.links.leetcode, icon: LeetCodeMark, color: 'hover:text-amber-300 hover:border-amber-400/40' },
    { label: 'PayPal', href: PROFILE.links.paypal, icon: PayPalMark, color: 'hover:text-blue-300 hover:border-blue-400/40' },
  ];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] items-center pt-20 pb-16 sm:pt-28 lg:pt-24 lg:pb-20 overflow-hidden"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        {/* Storytelling Intro Column */}
        <m.div style={{ y: copyY }} className="relative z-10 min-w-0 text-center lg:text-left">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1.5 text-[11px] font-medium text-cyan-200 sm:px-3.5 sm:text-xs"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate">Open to Full-Stack &amp; AI Roles</span>
          </m.div>

          <m.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mb-2 flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-slate-400 lg:justify-start"
          >
            <MapPin className="h-3.5 w-3.5 text-amber-400" />
            <span>{PROFILE.location}</span>
          </m.p>

          <m.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.15rem]"
          >
            <span className="block text-slate-100">Prabhat Ranjan</span>
            <span className="block text-gradient-hero">Singh.</span>
          </m.h1>

          {/* Animated Role Ticker */}
          <div className="mt-4 flex h-9 items-center justify-center gap-2 overflow-hidden lg:justify-start">
            <Terminal className="h-4 w-4 shrink-0 text-cyan-400" />
            <AnimatePresence mode="wait">
              <m.span
                key={roleIdx}
                initial={{ y: 22, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -22, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-sm font-medium text-cyan-200 sm:text-base"
              >
                {PROFILE.roles[roleIdx]}
              </m.span>
            </AnimatePresence>
          </div>

          <m.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-base lg:mx-0"
          >
            {PROFILE.tagline}
          </m.p>

          {/* Primary CTAs */}
          <m.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_8px_30px_rgba(34,211,238,0.28)] transition-all hover:scale-[1.03] active:scale-[0.97]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Explore Live Builds</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download="Prabhat_Ranjan_Singh_Resume.pdf"
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition-all hover:border-cyan-400/40 hover:bg-white/10 active:scale-[0.97]"
            >
              <FileDown className="h-4 w-4 text-cyan-300" />
              <span>Resume PDF</span>
            </a>

            <a
              href={PROFILE.links.paypal}
              target="_blank"
              rel="noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full border-amber-400/25 px-4 py-3 text-sm font-medium text-amber-200 transition-all hover:border-amber-400/55 hover:bg-amber-400/10 active:scale-[0.97]"
            >
              <Heart className="h-4 w-4 fill-amber-400/80 text-amber-400" />
              <span>Support</span>
            </a>
          </m.div>

          {/* Social Links Dock */}
          <m.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start"
          >
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className={`glass inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-slate-300 transition-all hover:-translate-y-0.5 active:scale-95 ${s.color}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{s.label}</span>
                </a>
              );
            })}
          </m.div>
        </m.div>

        {/* Orbital Portrait Stage */}
        <m.div
          style={{ y: stageY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex w-full max-w-[330px] items-center justify-center sm:max-w-[390px] lg:max-w-[420px]"
        >
          {/* Glow Halo */}
          <div
            className="absolute inset-4 rounded-full blur-3xl opacity-60"
            style={{
              background:
                'conic-gradient(from 40deg, rgba(34,211,238,0.45), rgba(124,92,255,0.45), rgba(245,158,11,0.35), rgba(34,211,238,0.45))',
            }}
          />

          {/* Outer Spinning Orbital Ring */}
          <div className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-cyan-400/30">
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_14px_#22D3EE]" />
          </div>

          {/* Inner Reverse Ring */}
          <div className="animate-spin-reverse-slow absolute inset-6 rounded-full border border-indigo-400/25">
            <span className="absolute -bottom-1.5 right-[22%] h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_12px_#F59E0B]" />
          </div>

          {/* Portrait Container */}
          <div className="relative aspect-square w-[74%] overflow-hidden rounded-full border border-white/15 bg-gradient-to-b from-slate-800/70 via-[#0d1222]/90 to-[#06070B] shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:w-[78%]">
            <img
              src={PROFILE.portraitUrl}
              alt="Prabhat Ranjan Singh"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-top pt-2 scale-[1.02] contrast-[1.03] saturate-[1.04]"
            />
            <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_30px_10px_rgba(6,7,11,0.5)]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-[#06070B] via-[#06070B]/35 to-transparent" />
          </div>

          {/* Floating Live Story Badges */}
          <m.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-strong absolute left-0 top-[14%] rounded-2xl px-2.5 py-1.5 shadow-xl sm:-left-6 sm:px-3 sm:py-2"
          >
            <div className="font-display text-base font-bold leading-none text-cyan-300 sm:text-lg">{repoCount}+</div>
            <div className="mt-0.5 text-[9px] font-medium uppercase tracking-wider text-slate-400 sm:text-[10px]">GitHub Repos</div>
          </m.div>

          <m.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="glass-strong absolute right-0 top-[28%] rounded-2xl px-2.5 py-1.5 shadow-xl sm:-right-6 sm:px-3 sm:py-2"
          >
            <div className="font-display text-base font-bold leading-none text-amber-300 sm:text-lg">50+</div>
            <div className="mt-0.5 text-[9px] font-medium uppercase tracking-wider text-slate-400 sm:text-[10px]">Hackathons</div>
          </m.div>

          <div className="mt-2 h-0 lg:hidden" />
          <m.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
            className="glass-strong absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3.5 py-1.5 shadow-xl sm:bottom-[4%]"
          >
            <span className="text-[11px] font-semibold text-white">4+ yrs Experience</span>
            <span className="mx-1.5 text-slate-500">·</span>
            <span className="text-[11px] font-medium text-indigo-300">MCA @ MUJ</span>
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
