import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, ArrowRight, Sparkles } from 'lucide-react';
import { personalData } from '../../data/portfolioData';
import './Navbar.css';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' }
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check current section in viewport
      const sections = ['home', 'about', 'skills', 'projects', 'education', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-container">
          {/* Brand Logo */}
          <a href="#home" className="navbar-logo" onClick={closeMobileMenu}>
            <div className="logo-avatar-box">
              <img 
                src={personalData.dpImage} 
                alt={personalData.name} 
                className="logo-avatar-img"
              />
            </div>
            <span className="logo-text">
              Vaibhav <span className="logo-surname">Sonawane</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="navbar-nav desktop-nav">
            <ul className="nav-list">
              {navItems.map((item) => (
                <li key={item.name} className="nav-item">
                  <a
                    href={item.href}
                    className={`nav-link ${activeSection === item.href.slice(1) ? 'active' : ''}`}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Actions (Resume + Hire Me + Mobile Hamburger) */}
          <div className="navbar-actions">
            <a
              href={personalData.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-resume desktop-only"
              title="Open Resume"
            >
              <FileText size={16} />
              <span>Resume</span>
            </a>

            <a href="#contact" className="btn-hire-me desktop-only">
              <span>Hire Me</span>
              <ArrowRight size={15} />
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              className="mobile-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation (outside header so it has true 100vw x 100vh viewport) */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-overlay" onClick={closeMobileMenu}></div>
        <div className="mobile-drawer-content">
          <div className="mobile-drawer-header">
            <div className="navbar-logo">
              <div className="logo-avatar-box">
                <img 
                  src={personalData.dpImage} 
                  alt={personalData.name} 
                  className="logo-avatar-img"
                />
              </div>
              <span className="logo-text">
                Vaibhav <span className="logo-surname">Sonawane</span>
              </span>
            </div>
            <button 
              type="button" 
              className="drawer-close-btn" 
              onClick={closeMobileMenu}
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          <ul className="mobile-nav-list">
            {navItems.map((item) => (
              <li key={item.name} className="mobile-nav-item">
                <a
                  href={item.href}
                  className={`mobile-nav-link ${activeSection === item.href.slice(1) ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer-footer">
            <a
              href={personalData.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-btn-resume"
              onClick={closeMobileMenu}
            >
              <FileText size={18} />
              <span>View Resume</span>
            </a>

            <a
              href="#contact"
              className="mobile-btn-contact"
              onClick={closeMobileMenu}
            >
              <span>Get In Touch</span>
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
