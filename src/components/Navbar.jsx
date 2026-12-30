import { useState, useEffect } from 'react';
import { m, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, Home, Briefcase, GraduationCap, Layers, FolderGit2, Trophy, Mail, FileDown } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'story', label: 'Work', icon: Briefcase },
  { id: 'academics', label: 'Study', icon: GraduationCap },
  { id: 'stack', label: 'Stack', icon: Layers },
  { id: 'projects', label: 'Builds', icon: FolderGit2 },
  { id: 'craft', label: 'Proof', icon: Trophy },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const MOBILE_ITEMS = NAV_ITEMS.filter((i) => i.id !== 'stack');

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let ticking = false;
    const updateActive = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setShowTop(y > 520);

      const probe = y + window.innerHeight * 0.36;
      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probe) {
          current = item.id;
        }
      }
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 60) {
        current = 'contact';
      }
      setActive(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActive);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateActive();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      {/* Razor-thin scroll progress bar */}
      <m.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400"
      />

      {/* Desktop Top Glass Pill Navbar */}
      <header className="fixed top-4 left-0 right-0 z-50 hidden justify-center px-4 md:flex pointer-events-none">
        <m.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto flex items-center gap-1 rounded-full px-2.5 py-2 transition-all duration-300 ${
            scrolled
              ? 'glass-strong shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
              : 'glass shadow-[0_6px_24px_rgba(0,0,0,0.25)]'
          }`}
        >
          <a
            href="#home"
            className="mr-2 flex items-center gap-2 rounded-full pl-1.5 pr-3 py-1 text-sm font-bold text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-indigo-500 to-amber-400 text-[11px] font-black text-slate-950">
              PR
            </span>
            <span className="hidden lg:inline font-display tracking-tight">Prabhat</span>
          </a>

          <div className="flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActive(item.id)}
                  className={`relative isolate rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId="desktop-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full bg-white/10 ring-1 ring-white/15"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          <a
            href={PROFILE.resumeUrl}
            download="Prabhat_Ranjan_Singh_Resume.pdf"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-transform hover:scale-[1.03] active:scale-[0.97]"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
        </m.nav>
      </header>

      {/* Mobile Compact Brand Chip (Top) */}
      <div className="fixed top-3 left-3 right-3 z-50 flex items-center justify-between md:hidden pointer-events-none">
        <a
          href="#home"
          className="pointer-events-auto glass flex items-center gap-2 rounded-full pl-1.5 pr-3 py-1 shadow-lg"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-indigo-500 to-amber-400 text-[10px] font-black text-slate-950">
            PR
          </span>
          <span className="text-xs font-semibold text-white">prabhattopi</span>
        </a>
        <a
          href={PROFILE.resumeUrl}
          download="Prabhat_Ranjan_Singh_Resume.pdf"
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-cyan-400/95 px-3 py-1.5 text-[11px] font-bold text-slate-950 shadow-lg active:scale-95 transition-transform"
        >
          <FileDown className="h-3.5 w-3.5" />
          <span>CV</span>
        </a>
      </div>

      {/* Mobile Native-Feel Floating Bottom Capsule Dock */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-3 left-1/2 z-50 flex w-[calc(100%-1.25rem)] max-w-[380px] -translate-x-1/2 items-center justify-between rounded-full glass-strong px-2 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.75)] md:hidden"
        style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActive(item.id)}
              className={`relative isolate flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full py-1.5 text-[10px] font-medium transition-colors ${
                isActive ? 'text-cyan-300' : 'text-slate-400'
              }`}
            >
              {isActive && (
                <m.span
                  layoutId="mobile-dock-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 z-0 rounded-full bg-cyan-400/15 ring-1 ring-cyan-400/30"
                />
              )}
              <Icon className="relative z-10 h-4 w-4" strokeWidth={isActive ? 2.4 : 1.8} />
              <span className="relative z-10 leading-none">{item.label}</span>
            </a>
          );
        })}
      </nav>

      {/* Desktop Smooth Back-to-Top Floating Button */}
      <AnimatePresence>
        {showTop && (
          <m.button
            type="button"
            initial={{ opacity: 0, scale: 0.7, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 12 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="glass-strong fixed bottom-6 right-6 z-50 hidden h-11 w-11 items-center justify-center rounded-full text-cyan-300 shadow-2xl transition-colors hover:border-cyan-400/50 hover:text-white md:flex"
          >
            <ArrowUp className="h-4 w-4" />
          </m.button>
        )}
      </AnimatePresence>
    </>
  );
}
