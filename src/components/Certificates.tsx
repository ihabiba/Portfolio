import { useCallback, useEffect, useRef, useState } from 'react';
import { Award, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { certificates } from '../data';
import { useInView } from '../hooks/useInView';

export default function Certificates() {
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
    <section id="certificates" className="py-16" aria-labelledby="certificates-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <h2 id="certificates-heading" className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-2">
            <span className="text-primary dark:text-secondary">Certificates</span>
          </h2>
          <p className="text-base md:text-lg text-gray-500 dark:text-gray-400 text-center mb-8 max-w-2xl mx-auto">
            Professional certifications and achievements
          </p>

          <div className="relative" onKeyDown={onKeyDown}>
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={atStart}
              aria-label="Previous certificate"
              className="carousel-arrow carousel-arrow--left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={atEnd}
              aria-label="Next certificate"
              className="carousel-arrow carousel-arrow--right"
            >
              <ChevronRight size={20} />
            </button>

            <div
              ref={scrollerRef}
              className="snap-scroller"
              role="region"
              aria-label="Certificates carousel"
              tabIndex={0}
            >
              {certificates.map((cert, index) => (
                <article
                  key={index}
                  data-carousel-card
                  className="snap-card glass-card rounded-2xl p-6 flex flex-col group stagger-reveal"
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-2.5 bg-tint dark:bg-white/5 rounded-xl flex-none transition-colors group-hover:bg-primary">
                      <Award size={22} className="text-primary dark:text-secondary transition-colors group-hover:text-white" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-gray-900 dark:text-white leading-snug mb-1">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{cert.issuer}</p>
                      <p className="text-xs font-semibold text-primary dark:text-secondary mt-0.5">{cert.year}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4 flex-grow">
                    {cert.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center px-2 py-[2px] text-[10.5px] leading-none font-medium rounded bg-tint/70 dark:bg-white/5 text-primary dark:text-gray-200 border border-primary/10 dark:border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary dark:text-secondary hover:text-primary-hover dark:hover:text-white transition-colors pt-3 border-t border-gray-200/70 dark:border-gray-700/60 mt-auto"
                  >
                    View Certificate
                    <ExternalLink size={14} />
                  </a>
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
