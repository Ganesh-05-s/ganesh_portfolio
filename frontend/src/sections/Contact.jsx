import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import SectionTitle from '../components/SectionTitle';

// Contact info items
const contactItems = [
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href: `https://mail.google.com/mail/?view=cm&to=${personalInfo.email}`,
    target: '_blank',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Ganesh S',
    href: personalInfo.linkedin,
    target: '_blank',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Contact"
          title="Let's Work Together"
          subtitle="Have a project idea, collaboration opportunity, or just want to connect? Feel free to reach out."
        />

        <div className="max-w-3xl mx-auto items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <p className="text-gray-600 leading-relaxed text-lg">
              I'm currently open to freelance projects, internships, and full-time opportunities.
              Whether you have a project in mind or just want to say hello — my inbox is always open!
            </p>

            <div className="grid sm:grid-cols-3 gap-4 text-left">
              {contactItems.map(({ icon: Icon, label, value, href, target }) => (
                <a
                  key={label}
                  href={href}
                  target={target}
                  rel={target === '_blank' ? 'noopener noreferrer' : undefined}
                  className="flex flex-col items-center justify-center text-center gap-3 p-6 bg-light-bg border border-cool-gray rounded-xl hover:border-royal-blue hover:bg-blue-50/50 transition-all duration-200 group"
                >
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-royal-blue group-hover:bg-royal-blue group-hover:text-white transition-colors duration-200">
                    <Icon size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">{label}</p>
                    <p className="text-sm font-semibold text-navy break-all">{value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Availability note */}
            <div className="flex items-center justify-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl max-w-sm mx-auto mt-8">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <p className="text-sm text-green-700 font-medium">
                Available for new projects and opportunities
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
