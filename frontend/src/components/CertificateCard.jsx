import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const categoryColors = {
  Workshops: 'bg-blue-50 text-blue-700 border-blue-200',
  'Campus Ambassador': 'bg-purple-50 text-purple-700 border-purple-200',
  Hackathons: 'bg-orange-50 text-orange-700 border-orange-200',
  'Technical Courses': 'bg-green-50 text-green-700 border-green-200',
};

export default function CertificateCard({ certificate, index, onView }) {
  const tagClass = categoryColors[certificate.category] || 'bg-gray-50 text-gray-600 border-gray-200';

  return (
    <motion.article
      className="bg-white border border-cool-gray rounded-xl p-6 card-hover flex flex-col gap-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      {/* Icon */}
      <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-royal-blue">
        <Award size={24} />
      </div>

      {/* Content */}
      <div className="flex-1">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${tagClass}`}>
          {certificate.category}
        </span>
        <h3 className="text-base font-bold text-navy mt-3 mb-1">{certificate.title}</h3>
        <p className="text-sm text-gray-500">{certificate.organization}</p>
        <p className="text-xs text-gray-400 mt-1">{certificate.date}</p>
      </div>

      {/* Action */}
      <button
        onClick={() => onView(certificate)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-royal-blue hover:text-blue-700 transition-colors self-start"
        aria-label={`View certificate: ${certificate.title}`}
      >
        <ExternalLink size={14} />
        View Certificate
      </button>
    </motion.article>
  );
}
