import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Download, 
  Mail, 
  Phone, 
  Code, 
  Sparkles,
  CheckCircle2,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Github, Linkedin, FlutterIcon, PostgresIcon, CloudHostingIcon, ReactIcon } from '../UI/BrandIcons';
import { personalData, socialLinks } from '../../data/portfolioData';
import './Hero.css';

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(110);

  // Typewriter effect
  useEffect(() => {
    const currentRole = personalData.roles[roleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentRole.substring(0, displayedText.length + 1));
        if (displayedText === currentRole) {
          setTimeout(() => setIsDeleting(true), 1600);
          setTypingSpeed(50);
        }
      } else {
        setDisplayedText(currentRole.substring(0, displayedText.length - 1));
        if (displayedText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % personalData.roles.length);
          setTypingSpeed(90);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, typingSpeed]);

  const handleResumeClick = () => {
    confetti({
      particleCount: 85,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        {/* Left Column: Introduction */}
        <div className="hero-content">
          {/* Status Badge: Targeted for HRs & Recruiters */}
          <div className="hero-badge">
            <span className="pulse-dot">
              <span className="pulse-ring"></span>
            </span>
            <span>BCA Graduate (2026) • Available for Immediate Joining</span>
          </div>

          <h1 className="hero-title">
            Hi There, I'm{' '}
            <span className="hero-name-gradient">{personalData.name}</span>
          </h1>

          <div className="hero-roles">
            <span className="role-prefix">Passionate </span>
            <span className="role-typed-text">{displayedText}</span>
            <span className="cursor-blink">|</span>
          </div>

          <p className="hero-description">
            {personalData.shortBio}
          </p>

          {/* Quick Fresher Signals */}
          <div className="fresher-signals-row">
            <div className="signal-chip">
              <GraduationCap size={15} />
              <span>Mysore University '26</span>
            </div>
            <div className="signal-chip">
              <Briefcase size={14} />
              <span>Full-Time / Junior Roles</span>
            </div>
            <div className="signal-chip">
              <span className="dot-green"></span>
              <span>Immediate Joiner</span>
            </div>
          </div>

          {/* Call to Actions */}
          <div className="hero-cta-group">
            <a href="#projects" className="btn-primary">
              <span>View My Projects</span>
              <ArrowRight size={18} />
            </a>

            <a
              href={personalData.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              onClick={handleResumeClick}
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="hero-social-links">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="social-icon-btn"
              aria-label="GitHub Profile"
              title="GitHub Profile"
            >
              <Github size={20} />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={socialLinks.email}
              className="social-icon-btn"
              aria-label="Email Me"
              title="Email Me"
            >
              <Mail size={20} />
            </a>
            <a
              href={socialLinks.phone}
              className="social-icon-btn"
              aria-label="Call Me"
              title="Call Me"
            >
              <Phone size={20} />
            </a>
          </div>
        </div>

        {/* Right Column: Profile Image & Floating Cards */}
        <div className="hero-visual">
          <div className="image-aura-container">
            {/* Ambient Animated Rings */}
            <div className="glow-aura"></div>
            <div className="orbit-ring"></div>

            {/* Profile Avatar Card */}
            <div className="avatar-frame">
              <img
                src={personalData.dpImage}
                alt="Vaibhav Sonawane - Full-Stack, React.js & Flutter Developer"
                className="hero-avatar"
              />
            </div>

            {/* Floating Tech Chips */}
            <div className="floating-badge badge-react">
              <span className="badge-icon-wrap"><ReactIcon size={18} /></span>
              <div className="badge-info">
                <strong>React.js</strong>
                <small>SPA Architecture</small>
              </div>
            </div>

            <div className="floating-badge badge-mobile">
              <span className="badge-icon-wrap"><FlutterIcon size={18} /></span>
              <div className="badge-info">
                <strong>Flutter & RN</strong>
                <small>Mobile Apps</small>
              </div>
            </div>

            <div className="floating-badge badge-node">
              <span className="badge-icon-wrap"><PostgresIcon size={18} /></span>
              <div className="badge-info">
                <strong>PostgreSQL</strong>
                <small>Relational DB</small>
              </div>
            </div>

            <div className="floating-badge badge-code">
              <span className="badge-icon-wrap"><CloudHostingIcon size={18} /></span>
              <div className="badge-info">
                <strong>Cloud & Node</strong>
                <small>Vercel / Netlify</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Counter Bar */}
      <div className="container hero-stats-container">
        <div className="stats-glass-grid">
          {personalData.stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
