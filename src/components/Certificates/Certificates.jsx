import React from 'react';
import { 
  Award, 
  CheckCircle, 
  ExternalLink, 
  Sparkles,
  ShieldCheck,
  BadgeCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { certificationsData, socialLinks } from '../../data/portfolioData';
import './Certificates.css';

const Certificates = () => {
  const handleCredentialClick = () => {
    confetti({
      particleCount: 45,
      spread: 55,
      origin: { y: 0.7 }
    });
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
            Certifications & <span>Training</span>
          </h2>
          <p className="section-subtitle">
            Professional certifications and structured courses validating expertise in modern web frameworks and backend systems.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="certificates-grid">
          {certificationsData.map((cert) => (
            <div key={cert.id} className="certificate-card">
              <div className="cert-top-bar">
                <div className="cert-platform-pill">
                  <span className="platform-icon">🎓</span>
                  <span>{cert.issuer}</span>
                </div>
                {cert.verified && (
                  <div className="cert-verified-badge" title="Verified Certification">
                    <BadgeCheck size={16} />
                    <span>Verified</span>
                  </div>
                )}
              </div>

              <div className="cert-content">
                <h3 className="cert-title">{cert.title}</h3>

                <div className="cert-skills-wrap">
                  {cert.skills.map((skill, idx) => (
                    <span key={idx} className="cert-skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="cert-footer">
                <span className="cert-status-text">
                  <CheckCircle size={14} className="status-icon" />
                  {cert.date}
                </span>

                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-view-btn"
                  onClick={handleCredentialClick}
                  title="View Verified Credential"
                >
                  <span>Verified</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
