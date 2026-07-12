import React, { useState } from 'react';
import { certificates, certificateCategories } from '../data/portfolioData';
import SectionTitle from '../components/SectionTitle';
import CertificateCard from '../components/CertificateCard';
import CertificateModal from '../components/CertificateModal';

export default function Certificates() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCert, setSelectedCert] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? certificates
      : certificates.filter((c) => c.category === activeCategory);

  return (
    <section id="certificates" className="section-padding bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Certificates"
          title="Achievements & Recognitions"
          subtitle="Certifications and recognitions that reflect my commitment to continuous learning and participation."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {certificateCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal-blue ${
                activeCategory === cat
                  ? 'bg-royal-blue text-white border-royal-blue shadow-sm'
                  : 'bg-white text-gray-600 border-cool-gray hover:border-royal-blue hover:text-royal-blue'
              }`}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certificate Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((cert, index) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              index={index}
              onView={setSelectedCert}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-gray-400 py-12">
            No certificates in this category yet.
          </p>
        )}
      </div>

      {/* Certificate Modal Viewer */}
      {selectedCert && (
        <CertificateModal
          certificate={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </section>
  );
}
