import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Mic2, Zap } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import SectionTitle from '../components/SectionTitle';

const iconMap = { Trophy, Mic2, Zap };

const typeColors = {
  Hackathon: 'bg-orange-50 text-orange-700 border-orange-200',
  Competition: 'bg-blue-50 text-blue-700 border-blue-200',
  Experience: 'bg-green-50 text-green-700 border-green-200',
};

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Experience"
          title="Hackathons & Competitions"
          subtitle="Real-world challenges that shaped my problem-solving mindset and teamwork skills."
        />

        <div className="max-w-3xl mx-auto">
          <ol className="relative" aria-label="Experience timeline">
            {experiences.map((exp, index) => {
              const Icon = iconMap[exp.icon] || Trophy;
              const tagClass = typeColors[exp.type] || 'bg-gray-50 text-gray-600 border-gray-200';
              const isLast = index === experiences.length - 1;

              return (
                <motion.li
                  key={exp.id}
                  className={`relative flex gap-5 pb-10 ${!isLast ? 'timeline-line' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {/* Icon circle */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-50 border-2 border-royal-blue flex items-center justify-center text-royal-blue z-10">
                    <Icon size={18} />
                  </div>

                  {/* Content card */}
                  <div className="flex-1 bg-white border border-cool-gray rounded-xl p-5 shadow-sm hover:shadow-card transition-shadow duration-200">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-bold text-navy text-lg leading-tight">{exp.title}</h3>
                        <p className="text-gray-500 text-sm mt-0.5">{exp.organization}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${tagClass}`}>
                          {exp.type}
                        </span>
                        <span className="text-xs text-gray-400 font-medium bg-light-bg px-2.5 py-1 rounded-full border border-cool-gray">
                          {exp.period}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed mb-3">{exp.description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-1 bg-light-bg text-gray-600 rounded-full border border-cool-gray"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
