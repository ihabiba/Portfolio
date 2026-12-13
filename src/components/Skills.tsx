import { useCallback, useEffect, useRef, useState } from 'react';
import { Brain, Database, Server, Layout, Cloud, Wrench, Cpu, ChevronLeft, ChevronRight } from 'lucide-react';
import { skills } from '../data';
import { useInView } from '../hooks/useInView';

const categoryIcons: Record<string, React.ReactNode> = {
  'AI & Machine Learning':        <Brain size={22} />,
  'Data Engineering & Analytics': <Database size={22} />,
  'Backend & API Development':    <Server size={22} />,
  'Frontend Development':         <Layout size={22} />,
  'Databases & Cloud':            <Cloud size={22} />,
  'Tools & Platforms':            <Wrench size={22} />,
  'Tools & DevOps':               <Wrench size={22} />,
  'IoT & Embedded Systems':       <Cpu size={22} />,
};

export default function Skills() {
  const { ref, isVisible } = useInView();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? el.scrollLeft / max : 0;
    setProgress(p);
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= max - 2);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [update]);

  const scrollByCard = useCallback((dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-carousel-card]');
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); scrollByCard(1); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); scrollByCard(-1); }
  };

  return (
    <section id="skills" className="py-16" aria-labelledby="skills-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <h2 id="skills-heading" className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-2">
            Technical <span className="text-primary dark:text-secondary">Skills</span>
          </h2>
          <p className="text-base md:text-lg text-gray-500 dark:text-gray-400 text-center mb-8 max-w-2xl mx-auto">
            Technologies and tools I work with
          </p>

          <div className="relative" onKeyDown={onKeyDown}>
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={atStart}
              aria-label="Previous skills"
              className="carousel-arrow carousel-arrow--left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={atEnd}
              aria-label="Next skills"
              className="carousel-arrow carousel-arrow--right"
            >
              <ChevronRight size={20} />
            </button>

            <div
              ref={scrollerRef}
              className="snap-scroller"
              role="region"
              aria-label="Skills carousel"
              tabIndex={0}
            >
              {skills.map((group, index) => (
                <article
                  key={group.category}
                  data-carousel-card
                  className="snap-card glass-card rounded-2xl p-6 flex flex-col gap-4 stagger-reveal"
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-200/70 dark:border-gray-700/60">
                    <div className="w-11 h-11 rounded-xl bg-tint dark:bg-white/5 flex items-center justify-center text-primary dark:text-secondary flex-none">
                      {categoryIcons[group.category] ?? <Wrench size={22} />}
                    </div>
                    <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white leading-tight">
                      {group.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-md bg-tint/70 dark:bg-white/5 text-primary dark:text-gray-200 border border-primary/10 dark:border-white/10"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="carousel-progress" aria-hidden="true">
              <div className="carousel-progress__bar" style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
