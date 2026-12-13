import { useEffect, useRef, useState } from 'react';

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);
  return reduced;
}

export default function GlobalBackground() {
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    if (!root) return;
    const isCoarsePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(hover: none)').matches;
    if (isCoarsePointer) return;

    let raf = 0;
    let targetX = 0.5;
    let targetY = 0.5;
    let x = 0.5;
    let y = 0.5;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX / window.innerWidth;
      targetY = e.clientY / window.innerHeight;
    };

    const tick = () => {
      x += (targetX - x) * 0.05;
      y += (targetY - y) * 0.05;
      root.style.setProperty('--mx', x.toFixed(4));
      root.style.setProperty('--my', y.toFixed(4));
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <div ref={rootRef} className="global-bg" aria-hidden="true">
      {/* Aurora mesh — smoothly evolving ambient gradients */}
      <div className="global-bg__aurora" />
      <div className="global-bg__aurora global-bg__aurora--alt" />

      {/* Iridescent glass sculptures */}
      <svg
        className="global-bg__glass"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Rim gradients — iridescent chromatic edges */}
          <linearGradient id="rim-warm" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="25%"  stopColor="#f3d4e2" stopOpacity="0.75" />
            <stop offset="55%"  stopColor="#A3678A" stopOpacity="0.6" />
            <stop offset="85%"  stopColor="#66023C" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#66023C" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="rim-cool" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="30%"  stopColor="#d4a8c4" stopOpacity="0.6" />
            <stop offset="65%"  stopColor="#66023C" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3D0124" stopOpacity="0" />
          </linearGradient>

          {/* Orb — directional radial, highlight top-left */}
          <radialGradient id="orb-fill" cx="32%" cy="28%" r="78%">
            <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.75" />
            <stop offset="18%"  stopColor="#f6dbe8" stopOpacity="0.4" />
            <stop offset="55%"  stopColor="#A3678A" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#3D0124" stopOpacity="0.4" />
          </radialGradient>

          {/* Specular highlight (soft white blob on the orb) */}
          <radialGradient id="orb-spec" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="60%"  stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="crescent-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="45%"  stopColor="#e8b4cc" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#66023C" stopOpacity="0" />
          </linearGradient>

          <filter id="soft-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" />
          </filter>

          <filter id="shape-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        {/* Ring 1 — large soft circle, top-left */}
        <g className="glass-shape glass-shape--ring1">
          <circle cx="280" cy="340" r="190" fill="none" stroke="url(#rim-warm)"
                  strokeWidth="26" filter="url(#soft-blur)" />
          <circle cx="280" cy="340" r="190" fill="none" stroke="#ffffff"
                  strokeWidth="1.5" opacity="0.5" />
        </g>

        {/* Ring 2 — elliptical, tilted, right side */}
        <g className="glass-shape glass-shape--ring2">
          <ellipse cx="1320" cy="260" rx="230" ry="120" fill="none"
                   stroke="url(#rim-cool)" strokeWidth="22"
                   filter="url(#soft-blur)" transform="rotate(-18 1320 260)" />
          <ellipse cx="1320" cy="260" rx="230" ry="120" fill="none"
                   stroke="#ffffff" strokeWidth="1" opacity="0.4"
                   transform="rotate(-18 1320 260)" />
        </g>

        {/* Orb — glass sphere, bottom-centre-right */}
        <g className="glass-shape glass-shape--orb">
          <circle cx="980" cy="720" r="150" fill="url(#orb-fill)"
                  filter="url(#shape-blur)" />
          {/* specular */}
          <ellipse cx="930" cy="670" rx="48" ry="26" fill="url(#orb-spec)" />
          {/* rim light */}
          <circle cx="980" cy="720" r="150" fill="none" stroke="url(#rim-warm)"
                  strokeWidth="1.5" opacity="0.7" />
        </g>

        {/* Crescent — curved sculptural blade, bottom-left */}
        <g className="glass-shape glass-shape--crescent">
          <path
            d="M 140 640 Q 380 500 620 620 Q 460 760 140 760 Z"
            fill="url(#crescent-fill)"
            filter="url(#shape-blur)"
          />
          <path
            d="M 140 640 Q 380 500 620 620"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.25"
            opacity="0.5"
          />
        </g>

        {/* Small ring — accent, upper-right-ish */}
        <g className="glass-shape glass-shape--ring3">
          <circle cx="1080" cy="180" r="70" fill="none" stroke="url(#rim-warm)"
                  strokeWidth="14" filter="url(#soft-blur)" opacity="0.8" />
        </g>
      </svg>
    </div>
  );
}
