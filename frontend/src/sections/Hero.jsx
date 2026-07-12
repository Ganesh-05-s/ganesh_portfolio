import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Github, Mail, ArrowDown, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import Button from '../components/Button';

const socialLinks = [
  { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn', target: '_blank' },
  { icon: Github, href: personalInfo.github, label: 'GitHub', target: '_blank' },
  { icon: Mail, href: `https://mail.google.com/mail/?view=cm&to=${personalInfo.email}`, label: 'Email', target: '_blank' },
];

// Tech icons to orbit — using emoji + label for zero dependencies
const techIcons = [
  { emoji: '⚛️', label: 'React', color: '#61DAFB' },
  { emoji: '🟩', label: 'Node.js', color: '#3C873A' },
  { emoji: '🐦', label: 'Flutter', color: '#54C5F8' },
  { emoji: '🔥', label: 'Firebase', color: '#FFA000' },
  { emoji: '☕', label: 'Java', color: '#E76F00' },
  { emoji: '🎨', label: 'Figma', color: '#A259FF' },
  { emoji: '🐙', label: 'GitHub', color: '#24292E' },
];

const TechOrbitScene = () => {
  const orbitRadius = 140;

  return (
    <div className="relative flex items-center justify-center" style={{ width: 340, height: 340 }}>
      {/* Glowing rings */}
      <div
        className="absolute rounded-full border border-blue-200/40"
        style={{ width: orbitRadius * 2 + 40, height: orbitRadius * 2 + 40 }}
      />
      <div
        className="absolute rounded-full border border-indigo-200/25"
        style={{ width: orbitRadius * 2 + 80, height: orbitRadius * 2 + 80 }}
      />

      {/* Rotating orbit track */}
      <motion.div
        className="absolute rounded-full border border-dashed border-blue-300/30"
        style={{ width: orbitRadius * 2, height: orbitRadius * 2 }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
      />

      {/* Orbiting tech icons */}
      {techIcons.map((tech, i) => {
        const angle = (i / techIcons.length) * 360;
        const delay = (i / techIcons.length) * -20; // spread them out evenly from start
        return (
          <motion.div
            key={tech.label}
            className="absolute flex items-center justify-center"
            style={{
              width: orbitRadius * 2,
              height: orbitRadius * 2,
              rotate: angle,
            }}
            animate={{ rotate: [angle, angle + 360] }}
            transition={{ repeat: Infinity, duration: 20, ease: 'linear', delay }}
          >
            {/* Icon pinned to the top of its rotated container */}
            <motion.div
              className="absolute -top-5 left-1/2 -translate-x-1/2"
              // Counter-rotate so icon stays upright
              animate={{ rotate: [-(angle), -(angle + 360)] }}
              transition={{ repeat: Infinity, duration: 20, ease: 'linear', delay }}
            >
              <div
                className="flex flex-col items-center gap-1 bg-white border border-cool-gray rounded-xl px-3 py-1.5 shadow-lg hover:scale-110 transition-transform cursor-default select-none"
                style={{ borderColor: tech.color + '44' }}
              >
                <span className="text-lg leading-none">{tech.emoji}</span>
                <span className="text-[10px] font-bold text-navy">{tech.label}</span>
              </div>
            </motion.div>
          </motion.div>
        );
      })}

      {/* Centre: GS Logo */}
      <motion.div
        className="relative z-10 rounded-full overflow-hidden shadow-2xl border-4 border-white"
        style={{ width: 140, height: 140, boxShadow: '0 0 40px rgba(37,99,235,0.25), 0 0 0 6px rgba(37,99,235,0.08)' }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.3, type: 'spring', stiffness: 180 }}
        whileHover={{ scale: 1.06 }}
      >
        <img
          src="/logo.jpg"
          alt="Ganesh S Logo"
          className="w-full h-full object-cover"
          draggable={false}
        />
      </motion.div>
    </div>
  );
};

// Stagger animation for container children
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-16 bg-white section-padding"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Eyebrow */}
            <motion.div variants={itemVariants} className="mb-4">
              <span className="inline-flex items-center gap-2 text-royal-blue text-sm font-semibold tracking-wide">
                <Code2 size={16} />
                Full-Stack Developer &amp; Engineering Student
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy leading-tight mb-5"
            >
              Hi, I'm{' '}
              <span className="gradient-text">Ganesh S</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-gray-500 text-lg leading-relaxed mb-8 max-w-xl"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-8">
              <Button href="#projects" variant="primary">
                View My Projects
              </Button>
              <Button href="#contact" variant="secondary">
                Contact Me
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <span className="text-sm text-gray-400 mr-1">Find me on</span>
              {socialLinks.map(({ icon: Icon, href, label, target }) => (
                <a
                  key={label}
                  href={href}
                  target={target}
                  rel={target === '_blank' ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-cool-gray flex items-center justify-center text-gray-500 hover:text-royal-blue hover:border-royal-blue transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal-blue"
                >
                  <Icon size={16} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: 3D Logo + Tech Orbit */}
          <div className="hidden lg:flex justify-center items-center">
            <TechOrbitScene />
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="flex justify-center mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="flex flex-col items-center gap-2 text-gray-400 hover:text-royal-blue transition-colors"
          >
            <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            >
              <ArrowDown size={18} />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
