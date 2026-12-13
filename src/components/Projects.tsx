import { useMemo, useRef, useState, useEffect } from 'react';
import {
  Github,
  ExternalLink,
  FileText,
  Briefcase,
  Search,
  Globe,
  Factory,
  MessageSquare,
  PenTool,
  Activity,
  ShoppingBag,
  BarChart,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  LucideIcon,
} from 'lucide-react';
import { projects, Project } from '../data';
import { useInView } from '../hooks/useInView';

const iconMap: Record<string, LucideIcon> = {
  briefcase: Briefcase,
  search: Search,
  globe: Globe,
  factory: Factory,
  'message-square': MessageSquare,
  'pen-tool': PenTool,
  activity: Activity,
  'shopping-bag': ShoppingBag,
  'bar-chart': BarChart,
  'book-open': BookOpen,
};

type Filter = 'all' | 'professional' | 'academic';

const filters: { id: Filter; label: string }[] = [
  { id: 'professional', label: 'Professional & Enterprise' },
  { id: 'academic', label: 'Academic & Independent' },
  { id: 'all', label: 'All Projects' },
];

function ProjectCard({ project }: { project: Project }) {
  const Icon = (project.icon && iconMap[project.icon]) || Briefcase;
  const isPro = project.type === 'professional';

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  const visibleHighlights = project.highlights.slice(0, 3);
  const visibleTech = project.techStack.slice(0, 6);
  const extraTech = project.techStack.length - visibleTech.length;

  return (
    <article
      onMouseMove={handleMouseMove}
      className="project-card project-card--glow p-5 flex flex-col h-full"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center flex-none ${
            isPro
              ? 'bg-gradient-to-br from-primary to-secondary text-white shadow-md shadow-primary/20'
              : 'bg-tint dark:bg-gray-800 text-primary dark:text-secondary'
          }`}
        >
          <Icon size={20} />
        </div>
        {project.category && (
          <span className="text-[10px] font-semibold uppercase tracking-wider text-primary/80 dark:text-secondary/90 bg-tint dark:bg-gray-800 px-2 py-0.5 rounded-full text-right leading-tight max-w-[55%]">
            {project.category}
          </span>
        )}
      </div>

      {project.thumbnail && (
        <div className="rounded-lg overflow-hidden mb-3 border border-gray-100 dark:border-gray-700">
          <img src={project.thumbnail} alt="" className="w-full h-32 object-cover" loading="lazy" />
        </div>
      )}

      <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug line-clamp-2">
        {project.title}
      </h3>

      {project.company && (
        <p className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mt-0.5 mb-2">
          <span className="text-primary dark:text-secondary">●</span> {project.company}
        </p>
      )}

      <p className="text-gray-600 dark:text-gray-300 mb-3 text-[13px] leading-relaxed line-clamp-3">
        {project.description}
      </p>

      <ul className="space-y-1 mb-3 flex-grow">
        {visibleHighlights.map((h, i) => (
          <li key={i} className="flex items-start gap-2 text-[12.5px] text-gray-600 dark:text-gray-300 leading-snug line-clamp-2">
            <span className="text-primary dark:text-secondary mt-1 flex-none">▸</span>
            <span className="line-clamp-2">{h}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1 mb-3">
        {visibleTech.map((tech, i) => (
          <span key={i} className="skill-chip text-[10.5px] py-0.5 px-2 leading-tight">
            {tech}
          </span>
        ))}
        {extraTech > 0 && (
          <span className="text-[10.5px] py-0.5 px-2 leading-tight rounded-full font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800">
            +{extraTech}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-gray-100 dark:border-gray-700">
        {project.appUrl && (
          <a href={project.appUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-primary rounded-md hover:bg-primary-hover transition-all duration-200 shadow-sm">
            <ExternalLink size={14} /> View Application
          </a>
        )}
        {project.performanceReviewUrl && (
          <a href={project.performanceReviewUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-primary rounded-md hover:bg-primary-hover transition-all duration-200 shadow-sm">
            <FileText size={14} /> View Performance Review
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-gray-800 rounded-md hover:bg-primary hover:text-white transition-all duration-200 border border-gray-200 dark:border-gray-700">
            <Github size={14} /> Repo
          </a>
        )}
        {project.demoUrl && (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-primary rounded-md hover:bg-primary-hover transition-all duration-200 shadow-sm">
            <ExternalLink size={14} /> {project.demoUrl2 ? 'Demo 1' : 'Demo'}
          </a>
        )}
        {project.demoUrl2 && (
          <a href={project.demoUrl2} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-primary rounded-md hover:bg-primary-hover transition-all duration-200 shadow-sm">
            <ExternalLink size={14} /> Demo 2
          </a>
        )}
      </div>
    </article>
  );
}

function HorizontalRow({ items, label }: { items: Project[]; label: string }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const update = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    update();
    const el = scrollerRef.current;
    if (!el) return;
    const onScroll = () => update();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, [items.length]);

  const scrollBy = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const firstCard = el.querySelector('[data-card]') as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : 400;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div className="relative" aria-label={label}>
      {/* Arrows */}
      <button
        onClick={() => scrollBy(-1)}
        disabled={!canLeft}
        className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-20 w-11 h-11 hidden md:flex items-center justify-center rounded-full bg-white dark:bg-canvas-darkAlt border border-gray-200 dark:border-gray-700 shadow-lg text-primary dark:text-secondary transition-all duration-200 ${
          canLeft ? 'opacity-100 hover:bg-tint dark:hover:bg-gray-700' : 'opacity-0 pointer-events-none'
        }`}
        aria-label={`Scroll ${label} left`}
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => scrollBy(1)}
        disabled={!canRight}
        className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-20 w-11 h-11 hidden md:flex items-center justify-center rounded-full bg-white dark:bg-canvas-darkAlt border border-gray-200 dark:border-gray-700 shadow-lg text-primary dark:text-secondary transition-all duration-200 ${
          canRight ? 'opacity-100 hover:bg-tint dark:hover:bg-gray-700' : 'opacity-0 pointer-events-none'
        }`}
        aria-label={`Scroll ${label} right`}
      >
        <ChevronRight size={20} />
      </button>

      {/* Scroller */}
      <div
        ref={scrollerRef}
        className="h-scroller flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
      >
        {items.map((p) => (
          <div
            key={p.title}
            data-card
            className="snap-start flex-none w-[80vw] sm:w-[55vw] lg:w-[44%] xl:w-[40%] max-w-[460px] min-h-[440px] sm:h-[460px]"
          >
            <ProjectCard project={p} />
          </div>
        ))}
        {/* trailing spacer so last card can snap fully left */}
        <div aria-hidden="true" className="flex-none w-1" />
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref, isVisible } = useInView();
  const [filter, setFilter] = useState<Filter>('professional');

  const professional = useMemo(() => projects.filter(p => p.type === 'professional'), []);
  const academic = useMemo(() => projects.filter(p => p.type === 'academic'), []);

  const showPro = filter === 'professional' || filter === 'all';
  const showAcad = filter === 'academic' || filter === 'all';

  return (
    <section
      id="projects"
      className="section-divided py-20 bg-canvas-alt dark:bg-canvas-dark"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 id="projects-heading" className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-2">
            Featured <span className="text-primary dark:text-secondary">Projects</span>
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 text-center mb-8">
            Real enterprise applications, industrial AI deployments and research-driven work
          </p>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist" aria-label="Project categories">
            {filters.map(f => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${
                  filter === f.id
                    ? 'bg-primary text-white border-primary shadow-md shadow-primary/25'
                    : 'bg-white dark:bg-canvas-darkAlt text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-primary hover:text-primary dark:hover:text-secondary dark:hover:border-secondary'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {showPro && (
            <div className="mb-14 project-group" key={`pro-${filter}`}>
              <div className="flex items-baseline justify-between mb-6 border-l-4 border-primary dark:border-secondary pl-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                    Professional & Enterprise Projects
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    End-to-end AI systems delivered in industrial and enterprise settings
                  </p>
                </div>
                <span className="text-xs text-gray-400 dark:text-gray-500 md:hidden">
                  Swipe →
                </span>
                <span className="hidden md:block text-xs text-gray-400 dark:text-gray-500">
                  Scroll →
                </span>
              </div>
              <HorizontalRow items={professional} label="Professional projects" />
            </div>
          )}

          {showAcad && (
            <div className="project-group" key={`acad-${filter}`}>
              <div className="flex items-baseline justify-between mb-6 border-l-4 border-secondary dark:border-primary pl-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                    Academic & Independent Projects
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Research, coursework and self-directed engineering projects
                  </p>
                </div>
                <span className="text-xs text-gray-400 dark:text-gray-500 md:hidden">
                  Swipe →
                </span>
                <span className="hidden md:block text-xs text-gray-400 dark:text-gray-500">
                  Scroll →
                </span>
              </div>
              <HorizontalRow items={academic} label="Academic projects" />
            </div>
          )}

          <div className="flex justify-center mt-12">
            <a href="https://github.com/ihabiba" target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm px-6 py-2.5">
              <Github size={16} />
              More projects on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
