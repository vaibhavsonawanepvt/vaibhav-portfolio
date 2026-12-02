import React, { useState } from 'react';
import { 
  Send, 
  MapPin, 
  Mail, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  Sparkles,
  Copy,
  Check,
  User,
  Tag,
  Loader2,
  Calendar
} from 'lucide-react';
import { Github, Linkedin } from '../UI/BrandIcons';
import confetti from 'canvas-confetti';
import { personalData, socialLinks, web3FormsConfig } from '../../data/portfolioData';
import './Contact.css';

const INQUIRY_TOPICS = [
  { id: 'fulltime', label: '💼 Full-Time Hiring', subject: 'Full-Time Hiring Opportunity for Vaibhav' },
  { id: 'project', label: '🚀 Freelance Project', subject: 'New Web/React Project Inquiry' },
  { id: 'internship', label: '🎓 Junior Role', subject: 'Junior Frontend Role Opportunity' },
  { id: 'networking', label: '👋 General Networking', subject: 'Connecting with Vaibhav' }
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [activeTopic, setActiveTopic] = useState('');
  const [copiedField, setCopiedField] = useState(null);

  const [formStatus, setFormStatus] = useState({
    submitting: false,
    success: false,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTopicSelect = (topic) => {
    setActiveTopic(topic.id);
    setFormData(prev => ({
      ...prev,
      subject: topic.subject
    }));
  };

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitting: true, success: false, error: null });

    try {
      const payload = new FormData();
      payload.append('access_key', web3FormsConfig.accessKey);
      payload.append('name', formData.name);
      payload.append('email', formData.email);
      payload.append('phone', formData.phone || 'Not provided');
      payload.append('subject', formData.subject || 'Portfolio Inquiry');
      payload.append('message', formData.message);
      payload.append('from_name', 'Vaibhav Portfolio Visitor');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload
      });

      const data = await response.json();

      if (data.success) {
        setFormStatus({ submitting: false, success: true, error: null });
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setActiveTopic('');

        // Trigger celebratory confetti
        confetti({
          particleCount: 100,
          spread: 75,
          origin: { y: 0.6 }
        });
      } else {
        setFormStatus({
          submitting: false,
          success: false,
          error: data.message || 'Failed to send message. Please try again or email directly.'
        });
      }
    } catch (err) {
      setFormStatus({
        submitting: false,
        success: false,
        error: 'Network error. Please check your connection or contact via direct email.'
      });
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <MessageSquare size={14} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">
            Let's Discuss <span>Your Next Project or Hire</span>
          </h2>
          <p className="section-subtitle">
            Whether you have an open frontend position, a project proposal, or just want to connect with a passionate 2026 BCA graduate, I'm just a message away.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="contact-grid">
          {/* Left: Contact Info & Channels */}
          <div className="contact-info-panel">
            <div className="panel-badge-top">
              <span className="dot-radar"></span>
              <span>Open to Immediate Opportunities</span>
            </div>

            <h3 className="contact-panel-title">Direct Contact Channels</h3>
            <p className="contact-panel-desc">
              Feel free to call, email, or message me directly. One-tap copy makes it fast and effortless.
            </p>

            <div className="contact-cards-stack">
              {/* Email Card with Copy Button */}
              <div className="contact-channel-card">
                <div className="channel-icon-box">
                  <Mail size={22} />
                </div>
                <div className="channel-info">
                  <span className="channel-label">Email Address</span>
                  <a href={socialLinks.email} className="channel-value">{personalData.email}</a>
                </div>
                <button
                  type="button"
                  className="channel-copy-btn"
                  onClick={() => copyToClipboard(personalData.email, 'email')}
                  title="Copy Email Address"
                  aria-label="Copy Email"
                >
                  {copiedField === 'email' ? <Check size={16} className="text-emerald" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Phone Card with Copy Button */}
              <div className="contact-channel-card">
                <div className="channel-icon-box">
                  <Phone size={22} />
                </div>
                <div className="channel-info">
                  <span className="channel-label">Phone & WhatsApp</span>
                  <a href={socialLinks.phone} className="channel-value">{personalData.phone}</a>
                </div>
                <button
                  type="button"
                  className="channel-copy-btn"
                  onClick={() => copyToClipboard(personalData.phoneRaw, 'phone')}
                  title="Copy Phone Number"
                  aria-label="Copy Phone"
                >
                  {copiedField === 'phone' ? <Check size={16} className="text-emerald" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Location Card */}
              <div className="contact-channel-card no-hover">
                <div className="channel-icon-box">
                  <MapPin size={22} />
                </div>
                <div className="channel-info">
                  <span className="channel-label">Current Location</span>
                  <span className="channel-value">{personalData.location}</span>
                </div>
                <span className="channel-extra-tag">Open to Relocation</span>
              </div>
            </div>

            {/* Availability Banner */}
            <div className="availability-card">
              <div className="avail-header">
                <span className="avail-pulse-dot"></span>
                <strong>Status: BCA 2026 Graduate • Immediate Joiner</strong>
              </div>
              <p>
                Ready to join on-site, hybrid, or remote developer teams across India or global tech organizations.
              </p>
              <div className="avail-quick-promise">
                <Clock size={14} />
                <span>Guaranteed response within 12 hours</span>
              </div>
            </div>

            {/* Social handles */}
            <div className="contact-social-row">
              <span className="social-row-label">Professional Profiles:</span>
              <div className="social-pills">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="social-pill-btn"
                  title="GitHub Profile"
                >
                  <Github size={18} />
                  <span>GitHub</span>
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="social-pill-btn"
                  title="LinkedIn Profile"
                >
                  <Linkedin size={18} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive Contact Form */}
          <div className="contact-form-panel">
            <div className="form-badge-top">
              <Sparkles size={13} />
              <span>Direct Inbox • Fast Response</span>
            </div>
            <h3 className="form-title">Send Me a Direct Message</h3>
            <p className="form-subtitle">Choose an inquiry topic below or drop your custom message.</p>

            {/* Inquiry Topic Selection Chips */}
            <div className="topic-chips-wrapper">
              <span className="topic-chips-label">Quick Inquiry Type:</span>
              <div className="topic-chips-grid">
                {INQUIRY_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    className={`topic-chip ${activeTopic === topic.id ? 'active' : ''}`}
                    onClick={() => handleTopicSelect(topic)}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            {formStatus.success ? (
              <div className="form-success-box">
                <div className="success-icon-wrap">
                  <CheckCircle2 size={54} className="success-icon" />
                </div>
                <h4>Message Delivered Successfully!</h4>
                <p>Thank you for reaching out, {formData.name || 'friend'}. Your message has been sent directly to my primary inbox. I will review it and get back to you promptly.</p>
                <button
                  type="button"
                  className="btn-send-another"
                  onClick={() => setFormStatus({ submitting: false, success: false, error: null })}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                {formStatus.error && (
                  <div className="form-error-banner">
                    <AlertCircle size={18} />
                    <span>{formStatus.error}</span>
                  </div>
                )}

                <div className="form-row-two">
                  <div className="form-group">
                    <label htmlFor="name">
                      <User size={15} />
                      <span>Your Full Name *</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">
                      <Mail size={15} />
                      <span>Email Address *</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. rahul@company.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-row-two">
                  <div className="form-group">
                    <label htmlFor="phone">
                      <Phone size={15} />
                      <span>Phone / WhatsApp (Optional)</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">
                      <Tag size={15} />
                      <span>Subject</span>
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Frontend Developer Role"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <div className="message-label-row">
                    <label htmlFor="message">
                      <MessageSquare size={15} />
                      <span>Your Message *</span>
                    </label>
                    <span className="char-count">{formData.message.length}/500</span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    maxLength={500}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your team, role requirements, or project goals..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus.submitting}
                  className="btn-submit-message"
                >
                  {formStatus.submitting ? (
                    <>
                      <Loader2 size={18} className="spinner" />
                      <span>Sending your message...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Message</span>
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
