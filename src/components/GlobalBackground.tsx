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

  const animateRibbon = (values: string, dur: string) =>
    reduced ? null : (
      <animate attributeName="d" dur={dur} repeatCount="indefinite" values={values} />
    );

  return (
    <div ref={rootRef} className="global-bg" aria-hidden="true">
      {/* Layer 1 — soft drifting blobs (CSS animated; reduced-motion handled by @media) */}
      <div className="global-bg__shape global-bg__shape--a" />
      <div className="global-bg__shape global-bg__shape--b" />
      <div className="global-bg__shape global-bg__shape--c" />

      {/* Layer 2 — silk ribbons */}
      <svg
        className="global-bg__ribbons"
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ribbon-a" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#66023C" stopOpacity="0" />
            <stop offset="45%" stopColor="#A3678A" stopOpacity="0.6" />
            <stop offset="55%" stopColor="#d4a8c4" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#66023C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ribbon-b" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A3678A" stopOpacity="0" />
            <stop offset="50%" stopColor="#66023C" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#A3678A" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          className="global-bg__ribbon global-bg__ribbon--a"
          stroke="url(#ribbon-a)"
          fill="none"
          d="M-100,320 C300,180 600,480 900,300 S1400,200 1800,380"
        >
          {animateRibbon(
            'M-100,320 C300,180 600,480 900,300 S1400,200 1800,380;M-100,380 C320,540 640,220 940,420 S1420,560 1800,320;M-100,320 C300,180 600,480 900,300 S1400,200 1800,380',
            '22s'
          )}
        </path>

        <path
          className="global-bg__ribbon global-bg__ribbon--b"
          stroke="url(#ribbon-b)"
          fill="none"
          d="M-100,620 C280,480 620,780 920,560 S1420,520 1800,680"
        >
          {animateRibbon(
            'M-100,620 C280,480 620,780 920,560 S1420,520 1800,680;M-100,560 C300,760 620,440 940,700 S1440,780 1800,540;M-100,620 C280,480 620,780 920,560 S1420,520 1800,680',
            '28s'
          )}
        </path>

        <path
          className="global-bg__ribbon global-bg__ribbon--c"
          stroke="url(#ribbon-a)"
          fill="none"
          d="M-100,180 C360,360 680,60 980,240 S1480,420 1800,120"
        >
          {animateRibbon(
            'M-100,180 C360,360 680,60 980,240 S1480,420 1800,120;M-100,240 C400,80 700,420 1000,180 S1480,20 1800,260;M-100,180 C360,360 680,60 980,240 S1480,420 1800,120',
            '34s'
          )}
        </path>
      </svg>
    </div>
  );
}
