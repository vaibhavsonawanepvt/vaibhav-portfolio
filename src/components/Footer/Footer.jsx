import React from 'react';
import { 
  Mail, 
  Phone, 
  MapPin
} from 'lucide-react';
import { Github, Linkedin } from '../UI/BrandIcons';
import { personalData, socialLinks } from '../../data/portfolioData';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="container footer-container">
        {/* Top footer row */}
        <div className="footer-top-grid">
          {/* Brand Col */}
          <div className="footer-brand-col">
            <a href="#home" className="footer-logo">
              <div className="footer-logo-avatar-box">
                <img 
                  src={personalData.dpImage} 
                  alt={personalData.name} 
                  className="footer-logo-avatar-img"
                />
              </div>
              <span className="footer-logo-text">
                Vaibhav <span className="footer-logo-surname">Sonawane</span>
              </span>
            </a>

            <p className="footer-tagline">
              Frontend & Full-Stack React Developer specializing in React.js, React Native, and Node.js. Crafting modern digital products with high performance.
            </p>

            <div className="footer-social-links">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="me noopener noreferrer"
                className="footer-social-btn"
                title="GitHub"
                aria-label="Vaibhav Sonawane GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
                className="footer-social-btn"
                title="LinkedIn"
                aria-label="Vaibhav Sonawane LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={socialLinks.email}
                className="footer-social-btn"
                title="Email"
              >
                <Mail size={18} />
              </a>
              <a
                href={socialLinks.phone}
                className="footer-social-btn"
                title="Phone"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Nav links Col */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Quick Navigation</h4>
            <ul className="footer-nav-list">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Me</a></li>
              <li><a href="#skills">Skills & Stack</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#education">Education & Metrics</a></li>
              <li><a href="#certifications">Certifications</a></li>
              <li><a href="#contact">Contact Me</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="footer-contact-col">
            <h4 className="footer-col-title">Get In Touch</h4>
            <div className="footer-contact-items">
              <div className="f-contact-item">
                <Mail size={16} className="f-icon" />
                <a href={socialLinks.email}>{personalData.email}</a>
              </div>
              <div className="f-contact-item">
                <Phone size={16} className="f-icon" />
                <a href={socialLinks.phone}>{personalData.phone}</a>
              </div>
              <div className="f-contact-item">
                <MapPin size={16} className="f-icon" />
                <span>{personalData.location}</span>
              </div>
            </div>

            <div className="footer-resume-box">
              <a
                href={personalData.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-btn-resume"
              >
                <span>View My Resume</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="footer-bottom-row">
          <p className="copyright-text">
            &copy; {currentYear} {personalData.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
