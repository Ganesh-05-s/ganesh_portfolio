import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ChevronRight } from 'lucide-react';

// Color map for tech tags
const techColors = {
  'React.js': 'bg-blue-50 text-blue-700',
  'Node.js': 'bg-green-50 text-green-700',
  'Firebase': 'bg-orange-50 text-orange-700',
  'Firestore': 'bg-amber-50 text-amber-700',
  'Flutter': 'bg-cyan-50 text-cyan-700',
  'Dart': 'bg-sky-50 text-sky-700',
  'Tailwind CSS': 'bg-teal-50 text-teal-700',
  'JavaScript': 'bg-yellow-50 text-yellow-700',
  'CSS': 'bg-purple-50 text-purple-700',
  'AI Integration': 'bg-violet-50 text-violet-700',
};

const getTagClass = (tech) =>
  techColors[tech] || 'bg-gray-100 text-gray-600';

export default function ProjectCard({ project, onDetails }) {
  return (
    <motion.article
      className="bg-white border border-cool-gray rounded-xl overflow-hidden card-hover flex flex-col h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4 }}
    >
      {/* Color banner */}
      <div
        className="h-2 w-full"
        style={{ backgroundColor: project.color }}
      />

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-navy mb-1">{project.name}</h3>
        <p className="text-royal-blue text-sm font-medium mb-3">{project.tagline}</p>
        <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className={`text-xs font-medium px-2.5 py-1 rounded-full ${getTagClass(t)}`}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 border border-cool-gray px-3 py-1.5 rounded-lg hover:border-royal-blue hover:text-royal-blue transition-colors"
            aria-label={`View ${project.name} on GitHub`}
          >
            <Github size={14} />
            GitHub
          </a>
          {project.live && project.live !== '#' && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 border border-cool-gray px-3 py-1.5 rounded-lg hover:border-royal-blue hover:text-royal-blue transition-colors"
              aria-label={`View ${project.name} live demo`}
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
          <button
            onClick={() => onDetails(project)}
            className="inline-flex items-center gap-1 text-sm font-medium text-royal-blue hover:text-blue-700 transition-colors ml-auto"
            aria-label={`View details for ${project.name}`}
          >
            Details
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
