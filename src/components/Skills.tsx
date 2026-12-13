import { Brain, Database, Server, Layout, Cloud, Wrench, Cpu } from 'lucide-react';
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

  return (
    <section
      id="skills"
      className="py-20"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 id="skills-heading" className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-2">
            Technical <span className="text-primary dark:text-secondary">Skills</span>
          </h2>
          <p className="text-base md:text-lg text-gray-500 dark:text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Technologies and tools I work with
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.map((group, index) => (
              <article
                key={group.category}
                className="glass-card rounded-2xl p-6 flex flex-col gap-4 stagger-reveal"
                style={{ animationDelay: `${index * 80}ms` }}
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
        </div>
      </div>
    </section>
  );
}
