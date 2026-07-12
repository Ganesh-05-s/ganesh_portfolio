import React from 'react';
import { Linkedin, Github, Mail, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const socialLinks = [
  { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn', target: '_blank' },
  { icon: Github, href: personalInfo.github, label: 'GitHub', target: '_blank' },
  { icon: Mail, href: `https://mail.google.com/mail/?view=cm&to=${personalInfo.email}`, label: 'Email', target: '_blank' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-royal-blue flex items-center justify-center text-white font-bold text-sm">
              GS
            </div>
            <span className="font-bold text-lg">Ganesh S</span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, href, label, target }) => (
              <a
                key={label}
                href={href}
                target={target}
                rel={target === '_blank' ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="w-9 h-9 rounded-lg border border-white/20 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/60 hover:bg-white/10 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-gray-400 text-sm text-center">
            © 2026 Ganesh S. All Rights Reserved.
          </p>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-9 h-9 rounded-lg border border-white/20 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/60 hover:bg-white/10 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
