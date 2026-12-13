import { useEffect, useRef } from 'react';

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    let raf = 0;
    let pendingX = window.innerWidth / 2;
    let pendingY = window.innerHeight / 2;

    const handleMove = (e: MouseEvent) => {
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          el.style.setProperty('--cursor-x', `${pendingX}px`);
          el.style.setProperty('--cursor-y', `${pendingY}px`);
          raf = 0;
        });
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    el.classList.add('cursor-glow--active');

    return () => {
      window.removeEventListener('mousemove', handleMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}
