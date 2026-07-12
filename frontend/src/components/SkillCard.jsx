import React from 'react';
import { motion } from 'framer-motion';
import {
  Monitor, Server, Code2, Smartphone, Database, Wrench,
  CheckCircle2,
} from 'lucide-react';

const iconMap = { Monitor, Server, Code2, Smartphone, Database, Wrench };

export default function SkillCard({ category, skills, icon, index }) {
  const Icon = iconMap[icon] || Code2;

  return (
    <motion.div
      className="bg-white border border-cool-gray rounded-xl p-6 card-hover"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-royal-blue">
          <Icon size={20} />
        </div>
        <h3 className="font-bold text-navy text-base">{category}</h3>
      </div>

      {/* Skills list */}
      <ul className="space-y-2">
        {skills.map((skill) => (
          <li key={skill} className="flex items-center gap-2.5 text-sm text-gray-600">
            <CheckCircle2 size={14} className="text-royal-blue flex-shrink-0" />
            {skill}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
