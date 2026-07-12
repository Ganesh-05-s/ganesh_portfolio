import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, ExternalLink } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          {/* Top decorative bar */}
          <div className="h-1.5 bg-royal-blue" />

          {/* Header */}
          <div className="flex items-center justify-between p-6 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-royal-blue">
                <Award size={22} />
              </div>
              <h2 id="cert-modal-title" className="text-lg font-bold text-navy">Certificate Details</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-gray-400 hover:text-navy hover:bg-light-bg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal-blue"
              aria-label="Close certificate viewer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Certificate Preview Placeholder */}
          <div className="mx-6 bg-light-bg border border-cool-gray rounded-xl flex flex-col items-center justify-center py-14 gap-3">
            <Award size={48} className="text-cool-gray" />
            <p className="text-sm text-gray-400">Certificate Preview</p>
            <p className="text-xs text-gray-300">Add your certificate image to display here</p>
          </div>

          {/* Info */}
          <div className="p-6 space-y-2">
            <h3 className="text-xl font-bold text-navy">{certificate.title}</h3>
            <p className="text-royal-blue font-medium">{certificate.organization}</p>
            <p className="text-sm text-gray-400">Issued: {certificate.date}</p>
            {certificate.description && (
              <p className="text-gray-600 text-sm leading-relaxed pt-2">{certificate.description}</p>
            )}

            <div className="pt-4">
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-royal-blue text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <ExternalLink size={15} />
                View Credential
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
