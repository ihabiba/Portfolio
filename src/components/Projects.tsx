import { useMemo, useState } from 'react';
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

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = (project.icon && iconMap[project.icon]) || Briefcase;
  const isPro = project.type === 'professional';

  return (
    <article
      className="project-card p-6 flex flex-col h-full"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Icon + Category */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center flex-none ${
            isPro
              ? 'bg-gradient-to-br from-primary to-secondary text-white shadow-md shadow-primary/20'
              : 'bg-tint dark:bg-gray-800 text-primary dark:text-secondary'
          }`}
        >
          <Icon size={22} />
        </div>
        {project.category && (
          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary/80 dark:text-secondary/90 bg-tint dark:bg-gray-800 px-2.5 py-1 rounded-full text-right leading-tight">
            {project.category}
          </span>
        )}
      </div>

      {/* Optional thumbnail */}
      {project.thumbnail && (
        <div className="rounded-lg overflow-hidden mb-4 border border-gray-100 dark:border-gray-700">
          <img src={project.thumbnail} alt="" className="w-full h-40 object-cover" loading="lazy" />
        </div>
      )}

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 leading-snug">
        {project.title}
      </h3>

      {/* Company attribution */}
      {project.company && (
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">
          <span className="text-primary dark:text-secondary">●</span> {project.company}
        </p>
      )}

      {/* Description */}
      <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
        {project.description}
      </p>

      {/* Highlights */}
      <ul className="space-y-2 mb-4 flex-grow">
        {project.highlights.map((h, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed"
          >
            <span className="text-primary dark:text-secondary mt-1.5 flex-none">▸</span>
            {h}
          </li>
        ))}
      </ul>

      {/* Tech badges */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.techStack.map((tech, i) => (
          <span key={i} className="skill-chip text-xs py-1 px-2.5">
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex flex-wrap gap-2 mt-auto pt-3 border-t border-gray-100 dark:border-gray-700">
        {project.appUrl && (
          <a
            href={project.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-primary rounded-lg hover:bg-primary-hover transition-all duration-200 shadow-sm"
          >
            <ExternalLink size={14} /> View Application
          </a>
        )}
        {project.performanceReviewUrl && (
          <a
            href={project.performanceReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-primary rounded-lg hover:bg-primary-hover transition-all duration-200 shadow-sm"
          >
            <FileText size={14} /> View Performance Review
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-primary hover:text-white transition-all duration-200 border border-gray-200 dark:border-gray-700"
          >
            <Github size={14} /> Repo
          </a>
        )}
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-primary rounded-lg hover:bg-primary-hover transition-all duration-200 shadow-sm"
          >
            <ExternalLink size={14} /> {project.demoUrl2 ? 'Demo 1' : 'Demo'}
          </a>
        )}
        {project.demoUrl2 && (
          <a
            href={project.demoUrl2}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-primary rounded-lg hover:bg-primary-hover transition-all duration-200 shadow-sm"
          >
            <ExternalLink size={14} /> Demo 2
          </a>
        )}
      </div>
    </article>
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
      className="py-20 bg-canvas-alt dark:bg-canvas-dark"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2
            id="projects-heading"
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-2"
          >
            Featured <span className="text-primary dark:text-secondary">Projects</span>
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 text-center mb-8">
            Real enterprise applications, industrial AI deployments and research-driven work
          </p>

          {/* Category Tabs */}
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

          {/* Professional Projects */}
          {showPro && (
            <div className="mb-16 project-group" key={`pro-${filter}`}>
              <div className="flex items-baseline justify-between mb-6 border-l-4 border-primary dark:border-secondary pl-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                    Professional & Enterprise Projects
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    End-to-end AI systems delivered in industrial and enterprise settings
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {professional.map((p, i) => (
                  <div
                    key={p.title}
                    className="project-reveal"
                    style={{ animationDelay: `${i * 90}ms` }}
                  >
                    <ProjectCard project={p} index={i} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Academic Projects */}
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
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {academic.map((p, i) => (
                  <div
                    key={p.title}
                    className="project-reveal"
                    style={{ animationDelay: `${i * 70}ms` }}
                  >
                    <ProjectCard project={p} index={i} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* GitHub CTA */}
          <div className="flex justify-center mt-12">
            <a
              href="https://github.com/ihabiba"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm px-6 py-2.5"
            >
              <Github size={16} />
              More projects on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
