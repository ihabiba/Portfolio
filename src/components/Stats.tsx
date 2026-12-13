import { useEffect, useRef, useState } from 'react';
import { Factory, Rocket, GraduationCap, FolderGit2 } from 'lucide-react';
import { useInView } from '../hooks/useInView';

interface Stat {
  label: string;
  value: number;
  suffix?: string;
  decimals?: number;
  icon: typeof Factory;
}

const stats: Stat[] = [
  { label: 'Industrial AI Projects', value: 20, suffix: '+', icon: Factory },
  { label: 'Enterprise AI Platforms', value: 3, suffix: '', icon: Rocket },
  { label: 'Final CGPA (First Class)', value: 3.85, decimals: 2, icon: GraduationCap },
  { label: 'Featured Projects', value: 10, suffix: '+', icon: FolderGit2 },
];

function CountUp({
  target,
  decimals = 0,
  start,
}: {
  target: number;
  decimals?: number;
  start: boolean;
}) {
  const [val, setVal] = useState(0);
  const raf = useRef<number>();

  useEffect(() => {
    if (!start) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVal(target);
      return;
    }
    const duration = 1400;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [start, target]);

  return <>{val.toFixed(decimals)}</>;
}

export default function Stats() {
  const { ref, isVisible } = useInView(0.2);

  return (
    <section
      aria-label="Key metrics"
      className="section-divided py-14 bg-canvas-alt dark:bg-canvas-darkMid"
    >
      <div ref={ref} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 place-items-stretch">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className={`stat-card transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="stat-icon">
                  <Icon size={20} />
                </div>
                <div className="stat-value">
                  <CountUp
                    target={s.value}
                    decimals={s.decimals ?? 0}
                    start={isVisible}
                  />
                  {s.suffix && <span className="stat-suffix">{s.suffix}</span>}
                </div>
                <div className="stat-label">{s.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
