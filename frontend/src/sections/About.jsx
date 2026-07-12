import React from 'react';
import { motion } from 'framer-motion';
import { Download, User } from 'lucide-react';
import { aboutInfo, personalInfo } from '../data/portfolioData';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';

export default function About() {
  return (
    <section id="about" className="section-padding bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="About Me"
          title="Passionate Developer, Lifelong Learner"
          subtitle="Engineering student turned full-stack developer, driven by a love for building real-world solutions."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Avatar placeholder + decorative box */}
          <motion.div
            className="flex justify-center lg:justify-start"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              {/* Main avatar */}
              <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 border border-cool-gray flex flex-col items-center justify-center shadow-card">
                <div className="w-24 h-24 bg-royal-blue rounded-2xl flex items-center justify-center text-white text-4xl font-extrabold mb-3">
                  GS
                </div>
                <p className="font-bold text-navy text-lg">Ganesh S</p>
                <p className="text-gray-500 text-sm mt-1">Full-Stack Developer</p>
              </div>

              {/* Floating experience badge */}
              <motion.div
                className="absolute -bottom-4 -right-4 bg-white border border-cool-gray rounded-xl px-4 py-3 shadow-card"
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
              >
                <p className="text-2xl font-extrabold text-royal-blue">3+</p>
                <p className="text-xs text-gray-500 leading-tight">Years of<br/>Coding</p>
              </motion.div>

              {/* Floating projects badge */}
              <motion.div
                className="absolute -top-4 -left-4 bg-white border border-cool-gray rounded-xl px-4 py-3 shadow-card"
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 0.8 }}
              >
                <p className="text-2xl font-extrabold text-indigo">4+</p>
                <p className="text-xs text-gray-500 leading-tight">Projects<br/>Built</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            {aboutInfo.description.map((para, i) => (
              <p key={i} className="text-gray-600 leading-relaxed">{para}</p>
            ))}

            {/* Interest chips */}
            <div className="flex flex-wrap gap-2 pt-2">
              {aboutInfo.interests.map((interest) => (
                <span
                  key={interest}
                  className="text-xs font-medium px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full border border-blue-100"
                >
                  {interest}
                </span>
              ))}
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {aboutInfo.details.map(({ label, value }) => (
                <div key={label} className="bg-white border border-cool-gray rounded-lg px-4 py-3">
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">{label}</p>
                  <p className="text-sm font-semibold text-navy">{value}</p>
                </div>
              ))}
            </div>

            {/* Download Resume */}
            <div className="pt-2">
              <Button href={personalInfo.resumeUrl} variant="primary" download>
                <Download size={16} />
                Download Resume
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
