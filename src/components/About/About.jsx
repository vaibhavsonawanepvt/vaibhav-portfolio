import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  Mail, 
  Phone, 
  GraduationCap, 
  Briefcase, 
  Code2, 
  Download, 
  ExternalLink,
  Sparkles,
  Zap,
  CheckCircle2,
  Rocket
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalData, educationData, socialLinks } from '../../data/portfolioData';
import './About.css';

const About = () => {
  const [activeTab, setActiveTab] = useState('summary');

  const triggerConfetti = () => {
    confetti({
      particleCount: 75,
      spread: 65,
      origin: { y: 0.6 }
    });
  };

  return (
    <section id="about" className="about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <User size={14} />
            <span>About The Candidate</span>
          </div>
          <h2 className="section-title">
            Passionate Developer & <span>2026 BCA Graduate</span>
          </h2>
          <p className="section-subtitle">
            Solid foundations in computer applications, hands-on production code with React.js, and high adaptability to hit the ground running from Day 1.
          </p>
        </div>

        {/* Content Layout */}
        <div className="about-grid">
          {/* Left: Profile Card with Real Photo */}
          <div className="about-card-left">
            <div className="profile-image-wrapper">
              <div className="profile-image-container">
                <img
                  src={personalData.profileImage}
                  alt="Vaibhav Sonawane Portrait - Software & Full-Stack Developer"
                  className="profile-photo"
                />
              </div>
              <div className="profile-location-pill">
                <MapPin size={14} className="location-icon" />
                <span>{personalData.location}</span>
              </div>
              <p className="profile-location-bio">
                Open to on-site, hybrid, & remote developer opportunities. Available for immediate joining with flexible relocation to Pune, Mumbai, Bangalore, or remote.
              </p>
            </div>

            <div className="profile-card-details">
              <div className="profile-grad-badge">
                <GraduationCap size={14} />
                <span>Class of 2026 Graduate</span>
              </div>

              <h3 className="profile-name">{personalData.name}</h3>
              <p className="profile-role">{personalData.headline}</p>

              <div className="profile-quick-meta">
                <div className="meta-item">
                  <GraduationCap size={16} className="meta-icon" />
                  <span>{educationData.university} (BCA '26)</span>
                </div>
                <div className="meta-item">
                  <Mail size={16} className="meta-icon" />
                  <a href={socialLinks.email}>{personalData.email}</a>
                </div>
                <div className="meta-item">
                  <Phone size={16} className="meta-icon" />
                  <a href={socialLinks.phone}>{personalData.phone}</a>
                </div>
              </div>

              <div className="profile-actions">
                <a
                  href={personalData.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-download-cv"
                  onClick={triggerConfetti}
                >
                  <Download size={16} />
                  <span>Download Resume (CV)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Detailed Tabs & Story */}
          <div className="about-card-right">
            {/* Tab navigation */}
            <div className="about-tabs-nav">
              <button
                type="button"
                className={`tab-btn ${activeTab === 'summary' ? 'active' : ''}`}
                onClick={() => setActiveTab('summary')}
              >
                <User size={16} />
                <span>Professional Summary</span>
              </button>

              <button
                type="button"
                className={`tab-btn ${activeTab === 'why-hire' ? 'active' : ''}`}
                onClick={() => setActiveTab('why-hire')}
              >
                <Rocket size={16} />
                <span>Why Hire Me (Fresher)</span>
              </button>

              <button
                type="button"
                className={`tab-btn ${activeTab === 'tech' ? 'active' : ''}`}
                onClick={() => setActiveTab('tech')}
              >
                <Code2 size={16} />
                <span>Tech Strengths</span>
              </button>
            </div>

            {/* Tab 1: Summary */}
            {activeTab === 'summary' && (
              <div className="tab-pane fade-in">
                <p className="about-paragraph highlight-paragraph">
                  {personalData.detailedBio}
                </p>

                <div className="highlights-grid">
                  <div className="highlight-box">
                    <div className="highlight-icon">⚡</div>
                    <h4>Fast Execution & Learning</h4>
                    <p>Highly energetic, proactive in picking up new technologies, libraries, and internal workflows.</p>
                  </div>

                  <div className="highlight-box">
                    <div className="highlight-icon">📱</div>
                    <h4>Modern Component UI</h4>
                    <p>Pixel-perfect, responsive design experience with React 19, CSS modules, and React Native.</p>
                  </div>

                  <div className="highlight-box">
                    <div className="highlight-icon">🧩</div>
                    <h4>Computer Science Base</h4>
                    <p>Strong knowledge of Data Structures, OOP, SQL/NoSQL databases, and Software Architecture.</p>
                  </div>

                  <div className="highlight-box">
                    <div className="highlight-icon">🤝</div>
                    <h4>Team Collaboration</h4>
                    <p>Disciplined version control with Git & GitHub, eager to learn from senior engineers and code reviews.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Why Hire Me (Fresher Strengths) */}
            {activeTab === 'why-hire' && (
              <div className="tab-pane fade-in">
                <p className="about-paragraph">
                  As an entry-level software engineer, I bring unbridled curiosity, up-to-date knowledge of the React ecosystem, and the drive to solve real problems without legacy habits.
                </p>

                <div className="fresher-strengths-grid">
                  {personalData.fresherHighlights.map((item, index) => (
                    <div key={index} className="strength-card">
                      <div className="strength-icon-box">
                        <CheckCircle2 size={20} />
                      </div>
                      <div className="strength-text">
                        <h5>{item.title}</h5>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Tech Strengths */}
            {activeTab === 'tech' && (
              <div className="tab-pane fade-in">
                <p className="about-paragraph">
                  Focused on building clean, modular, and maintainable software that scales smoothly.
                </p>

                <div className="principles-list">
                  <div className="principle-card">
                    <div className="principle-num">01</div>
                    <div className="principle-content">
                      <h5>Component-Driven Architecture</h5>
                      <p>Creating modular, decoupled UI components with clear props and zero state pollution.</p>
                    </div>
                  </div>

                  <div className="principle-card">
                    <div className="principle-num">02</div>
                    <div className="principle-content">
                      <h5>Modern Hooks & State Management</h5>
                      <p>Utilizing React Hooks (useState, useEffect, custom hooks) and Redux Toolkit effectively.</p>
                    </div>
                  </div>

                  <div className="principle-card">
                    <div className="principle-num">03</div>
                    <div className="principle-content">
                      <h5>REST API & Backend Integration</h5>
                      <p>Seamlessly wiring frontends to Node.js, Express, and database models with robust error handling.</p>
                    </div>
                  </div>
                </div>

                <div className="about-cta-footer">
                  <a href="#projects" className="link-inline-cta">
                    <span>Inspect Projects & Code Samples</span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
