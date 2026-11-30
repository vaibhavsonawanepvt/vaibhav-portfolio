import React, { useState, useEffect } from 'react';
import { 
  Award, 
  ExternalLink, 
  BadgeCheck,
  Eye,
  FileText,
  X,
  Calendar
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { certificationsData, socialLinks } from '../../data/portfolioData';
import './Certificates.css';

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  // Close modal on Escape key and handle scroll lock
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    if (selectedCert) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  const handleConfetti = () => {
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.7 }
    });
  };

  const handlePreview = (cert) => {
    handleConfetti();
    setSelectedCert(cert);
  };

  return (
    <section id="certifications" className="certifications-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Award size={14} />
            <span>Verified Credentials</span>
          </div>
          <h2 className="section-title">
            Certifications & <span>Achievements</span>
          </h2>
          <p className="section-subtitle">
            Industry-recognized certifications, hackathon victories, and structured training validating hands-on engineering capability.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="certificates-grid">
          {certificationsData.map((cert) => (
            <div key={cert.id} className="certificate-card">
              {/* Card Top Platform Bar */}
              <div className="cert-top-bar">
                <div className="cert-platform-pill">
                  <span className="platform-icon">{cert.platformIcon || '🎓'}</span>
                  <span>{cert.issuer}</span>
                </div>
                {cert.verified && (
                  <div className="cert-verified-badge" title="Verified Certification">
                    <BadgeCheck size={16} />
                    <span>Verified</span>
                  </div>
                )}
              </div>

              {/* Certificate Media Banner / Thumbnail */}
              <div 
                className={`cert-media-banner ${cert.file ? 'has-media' : 'no-media'}`}
                onClick={() => cert.file && handlePreview(cert)}
                role={cert.file ? "button" : undefined}
                tabIndex={cert.file ? 0 : undefined}
                title={cert.file ? "Click to preview certificate" : undefined}
              >
                {cert.file ? (
                  cert.isPdf ? (
                    <div className="cert-pdf-preview">
                      <div className="pdf-preview-icon-box">
                        <FileText size={36} className="pdf-icon" />
                      </div>
                      <div className="pdf-preview-details">
                        <span className="pdf-badge">Official PDF Document</span>
                        <span className="pdf-name">{cert.issuer} Credential</span>
                      </div>
                    </div>
                  ) : (
                    <div className="cert-img-wrapper">
                      <img 
                        src={cert.file} 
                        alt={cert.title} 
                        className="cert-thumbnail-img" 
                        loading="lazy" 
                      />
                    </div>
                  )
                ) : (
                  <div className="cert-placeholder-banner">
                    <Award size={34} className="placeholder-icon" />
                    <span>Structured Curriculum</span>
                  </div>
                )}

                {cert.file && (
                  <div className="cert-media-overlay">
                    <span className="overlay-btn-preview">
                      <Eye size={15} />
                      <span>Quick Preview</span>
                    </span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="cert-content">
                <div className="cert-type-tag">
                  {cert.type || 'Certification'}
                </div>

                <h3 className="cert-title">{cert.title}</h3>

                {cert.credentialNote && (
                  <p className="cert-note">
                    {cert.credentialNote}
                  </p>
                )}

                {cert.verificationCode && (
                  <div className="cert-code-row">
                    <span className="code-label">Verification:</span>
                    <span className="code-value">{cert.verificationCode}</span>
                  </div>
                )}

                <div className="cert-skills-wrap">
                  {cert.skills.map((skill, idx) => (
                    <span key={idx} className="cert-skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="cert-footer">
                <span className="cert-status-text">
                  <Calendar size={13} className="status-icon" />
                  {cert.date}
                </span>

                <div className="cert-action-btns">
                  {cert.file ? (
                    <>
                      <button
                        type="button"
                        className="btn-cert-preview"
                        onClick={() => handlePreview(cert)}
                        title="Interactive Preview Modal"
                      >
                        <Eye size={13} />
                        <span>Preview</span>
                      </button>
                      <a
                        href={cert.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-cert-download"
                        onClick={handleConfetti}
                        title="Open Certificate in New Tab"
                      >
                        <span>View</span>
                        <ExternalLink size={13} />
                      </a>
                    </>
                  ) : (
                    <a
                      href={socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cert-download"
                      onClick={handleConfetti}
                      title="View on LinkedIn"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Certificate Lightbox Modal */}
      {selectedCert && (
        <div className="cert-modal-backdrop" onClick={() => setSelectedCert(null)}>
          <div className="cert-modal-dialog" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="cert-modal-header">
              <div className="cert-modal-header-info">
                <div className="cert-modal-platform">
                  <span className="platform-icon">{selectedCert.platformIcon || '🎓'}</span>
                  <span>{selectedCert.issuer}</span>
                  <span className="cert-modal-verified-badge">
                    <BadgeCheck size={14} /> Verified
                  </span>
                </div>
                <h3 className="cert-modal-title">{selectedCert.title}</h3>
              </div>
              <button
                type="button"
                className="cert-modal-close-btn"
                onClick={() => setSelectedCert(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="cert-modal-body">
              {selectedCert.isPdf ? (
                <div className="cert-modal-pdf-container">
                  <iframe 
                    src={`${selectedCert.file}#toolbar=0`} 
                    title={selectedCert.title} 
                    className="cert-modal-iframe"
                  />
                </div>
              ) : (
                <div className="cert-modal-img-container">
                  <img
                    src={selectedCert.file}
                    alt={selectedCert.title}
                    className="cert-modal-full-img"
                  />
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="cert-modal-footer">
              <div className="cert-modal-meta">
                <span className="cert-modal-date">
                  <Calendar size={14} /> {selectedCert.date}
                </span>
                {selectedCert.verificationCode && (
                  <span className="cert-modal-code">
                    ID: {selectedCert.verificationCode}
                  </span>
                )}
              </div>
              <div className="cert-modal-actions">
                <a
                  href={selectedCert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-modal-open-btn"
                  onClick={handleConfetti}
                >
                  <span>Open Full Document</span>
                  <ExternalLink size={14} />
                </a>
                <button
                  type="button"
                  className="cert-modal-done-btn"
                  onClick={() => setSelectedCert(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
