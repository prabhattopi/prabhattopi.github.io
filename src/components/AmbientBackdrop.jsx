import { useEffect, useRef } from 'react';

export default function AmbientBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    let rafId;
    let width = 0;
    let height = 0;
    let stars = [];

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 28 : 54;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.4,
        vy: -(Math.random() * 0.18 + 0.04),
        alpha: Math.random() * 0.55 + 0.15,
        hue: Math.random() > 0.7 ? '34, 211, 238' : Math.random() > 0.4 ? '167, 139, 250' : '245, 158, 11',
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        s.y += s.vy;
        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.hue}, ${s.alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };

    init();
    draw();
    window.addEventListener('resize', init, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', init);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#06070B]" aria-hidden="true">
      {/* Subtle architectural grid & dot matrix */}
      <div className="absolute inset-0 bg-grid opacity-55 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_40%,transparent_100%)]" />
      <div className="absolute inset-0 bg-noise opacity-60" />

      {/* GPU aurora orbs (transform + opacity only) */}
      <div
        className="animate-aurora absolute -top-36 -left-24 h-[420px] w-[420px] rounded-full blur-[110px] sm:h-[580px] sm:w-[580px]"
        style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.22) 0%, transparent 70%)' }}
      />
      <div
        className="animate-aurora absolute top-[22%] -right-28 h-[380px] w-[380px] rounded-full blur-[120px] sm:h-[540px] sm:w-[540px]"
        style={{
          background: 'radial-gradient(circle, rgba(124,92,255,0.22) 0%, transparent 70%)',
          animationDelay: '-5s',
        }}
      />
      <div
        className="animate-aurora absolute bottom-[-120px] left-[28%] h-[360px] w-[360px] rounded-full blur-[120px] sm:h-[480px] sm:w-[480px]"
        style={{
          background: 'radial-gradient(circle, rgba(245,158,11,0.16) 0%, transparent 70%)',
          animationDelay: '-9s',
        }}
      />

      {/* Featherlight starlight particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-75" />
    </div>
  );
}
