import { useEffect } from 'react';
import { LazyMotion, domAnimation, MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import AmbientBackdrop from './components/AmbientBackdrop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImpactStrip from './components/ImpactStrip';
import { WorkExperience, AcademicsSection } from './components/StoryTimeline';
import TechArsenal from './components/TechArsenal';
import ProjectShowcase from './components/ProjectShowcase';
import ProofArena from './components/ProofArena';
import ContactStudio from './components/ContactStudio';
import { useLiveProjects } from './hooks/useLiveProjects';

export default function App() {
  const { projects, profile, languages, leetcode, syncedAt, syncing, source, refresh } = useLiveProjects();

  // Silky Lenis inertia scroll on desktop pointers only (keeps native butter momentum on mobile touch!)
  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    window.__lenis = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      delete window.__lenis;
      lenis.destroy();
    };
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <AmbientBackdrop />
        <Navbar />
        <main className="pb-safe-dock relative">
          <Hero repoCount={profile.publicRepos || 264} />
          <ImpactStrip repoCount={profile.publicRepos || 264} leetcodeSolved={leetcode?.totalSolved || 709} />
          <WorkExperience />
          <AcademicsSection />
          <TechArsenal />
          <ProjectShowcase
            projects={projects}
            syncing={syncing}
            source={source}
            syncedAt={syncedAt}
            refresh={refresh}
          />
          <ProofArena
            profile={profile}
            languages={languages}
            leetcode={leetcode}
            projectCount={projects.length}
            syncedAt={syncedAt}
          />
          <ContactStudio />
        </main>
      </MotionConfig>
    </LazyMotion>
  );
}
