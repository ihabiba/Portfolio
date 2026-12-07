import { GraduationCap, Calendar, Award, BookOpen, Trophy, Star } from 'lucide-react';
import { education } from '../data';
import { useInView } from '../hooks/useInView';

export default function Education() {
  const { ref, isVisible } = useInView();

  return (
    <section
      id="education"
      className="py-20 bg-gray-50 dark:bg-canvas-dark"
      aria-labelledby="education-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 id="education-heading" className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-2">
            <span className="text-primary dark:text-secondary">Education</span>
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 text-center mb-12">
            Academic foundation complementing applied engineering practice
          </p>

          <div className="relative group">
            {/* Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />

            <div className="relative bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-10
                          shadow-xl border border-white/20 dark:border-gray-700
                          hover:-translate-y-1 transition-all duration-300">

              <div className="flex flex-col md:flex-row gap-8 items-start">

                {/* Icon */}
                <div className="bg-gradient-to-br from-primary/10 to-purple-100 dark:from-gray-700 dark:to-gray-600 p-5 rounded-2xl shadow-inner shrink-0 hidden md:block">
                  <GraduationCap size={40} className="text-primary dark:text-secondary" />
                </div>

                {/* Mobile Icon */}
                <div className="md:hidden flex items-center gap-4 mb-2">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <GraduationCap size={28} className="text-primary" />
                  </div>
                  <span className="text-sm font-semibold text-primary bg-primary/5 px-3 py-1 rounded-full">
                    {education.period}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-grow space-y-5">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                        {education.institution}
                      </h3>
                      <p className="text-lg md:text-xl text-primary dark:text-secondary font-medium mt-1">
                        {education.degree}
                      </p>
                      {education.specialisation && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          Specialisation in <span className="font-semibold text-gray-800 dark:text-gray-200">{education.specialisation}</span>
                        </p>
                      )}
                    </div>

                    <div className="hidden md:flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700/50 px-4 py-1.5 rounded-full border border-gray-200 dark:border-gray-600 shrink-0">
                      <Calendar size={14} />
                      {education.period}
                    </div>
                  </div>

                  {/* Highlight grid: CGPA + Classification */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative overflow-hidden rounded-xl p-4 bg-gradient-to-br from-primary to-primary-hover text-white shadow-md">
                      <div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-80 mb-1">
                        <Award size={14} /> Final CGPA
                      </div>
                      <div className="text-3xl font-black tracking-tight">{education.cgpa}</div>
                    </div>
                    {education.classification && (
                      <div className="relative overflow-hidden rounded-xl p-4 bg-gradient-to-br from-secondary to-primary text-white shadow-md">
                        <div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-80 mb-1">
                          <Trophy size={14} /> Classification
                        </div>
                        <div className="text-2xl font-black tracking-tight">{education.classification}</div>
                      </div>
                    )}
                  </div>

                  {/* Achievements */}
                  {education.achievements && education.achievements.length > 0 && (
                    <div className="pt-4 border-t border-gray-100 dark:border-gray-700 space-y-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                        Academic Achievements
                      </h4>
                      {education.achievements.map((a, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <Star size={18} className="text-yellow-500 mt-0.5 shrink-0" />
                          <span className="text-sm md:text-base text-gray-800 dark:text-gray-200 font-medium">{a}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Coursework */}
                  {education.coursework && (
                    <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                      <div className="flex items-start gap-3">
                        <BookOpen size={20} className="text-primary dark:text-secondary mt-1 shrink-0" />
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
                            Relevant Coursework
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                            {education.coursework}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
