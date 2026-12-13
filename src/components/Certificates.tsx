import { Award, ExternalLink } from 'lucide-react';
import { certificates } from '../data';
import { useInView } from '../hooks/useInView';

export default function Certificates() {
  const { ref, isVisible } = useInView();

  return (
    <section
      id="certificates"
      className="py-20"
      aria-labelledby="certificates-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 id="certificates-heading" className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-2">
            <span className="text-primary dark:text-secondary">Certificates</span>
          </h2>
          <p className="text-base md:text-lg text-gray-500 dark:text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Professional certifications and achievements
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certificates.map((cert, index) => (
              <article
                key={index}
                className="glass-card rounded-2xl p-6 flex flex-col group stagger-reveal"
                style={{ animationDelay: `${index * 70}ms` }}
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
        </div>
      </div>
    </section>
  );
}
