import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  Award, 
  BookOpen, 
  Code, 
  BarChart3,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { educationData } from '../../data/portfolioData';
import './Education.css';

const Education = () => {
  return (
    <section id="education" className="education-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <GraduationCap size={14} />
            <span>Academic Qualifications</span>
          </div>
          <h2 className="section-title">
            Education & <span>Coding Metrics</span>
          </h2>
          <p className="section-subtitle">
            Formal computer applications degree completed in 2026 from Mysore University, complemented by rigorous real-world coding benchmarks.
          </p>
        </div>

        {/* Education Grid */}
        <div className="education-grid">
          {/* Left: University Degree Card */}
          <div className="degree-card">
            <div className="degree-image-wrapper">
              <img
                src={educationData.universityImg}
                alt={educationData.university}
                className="degree-banner-img"
              />
              <div className="degree-banner-overlay"></div>

              {/* Official University Crest Badge */}
              <div className="degree-logo-badge" title={`${educationData.university} Official Crest`}>
                <img
                  src={educationData.badgeImg}
                  alt={`${educationData.university} Logo`}
                  className="degree-logo-img"
                />
              </div>

              <div className="degree-status-pill grad-completed">
                <span className="degree-status-dot"></span>
                <span>Graduated 2026</span>
              </div>
            </div>

            <div className="degree-body">
              <div className="degree-date-row">
                <Calendar size={15} />
                <span>Class of 2026 • 3-Year Undergraduate Program</span>
              </div>

              <h3 className="degree-title">{educationData.degree}</h3>
              <div className="degree-institution-row">
                <h4 className="degree-institution">{educationData.university}</h4>
                <span className="degree-verified-tag">Affiliated & Recognized</span>
              </div>

              <p className="degree-description">
                {educationData.description}
              </p>

              <div className="degree-topics-list">
                <div className="topic-item">
                  <CheckCircle2 size={16} className="topic-icon" />
                  <span>Object-Oriented Programming (OOP) & Modern Web Tech</span>
                </div>
                <div className="topic-item">
                  <CheckCircle2 size={16} className="topic-icon" />
                  <span>Relational & NoSQL Database Management (MySQL & MongoDB)</span>
                </div>
                <div className="topic-item">
                  <CheckCircle2 size={16} className="topic-icon" />
                  <span>Data Structures, Algorithms & Software Engineering Lifecycle</span>
                </div>
                <div className="topic-item">
                  <CheckCircle2 size={16} className="topic-icon" />
                  <span>Real-World Web Capstone & Practical Lab Implementations</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Coding Statistics Card */}
          <div className="coding-stats-card">
            <div className="stats-header">
              <div className="stats-icon-box">
                <BarChart3 size={24} />
              </div>
              <div>
                <h3 className="stats-title">Practical Coding Proficiency</h3>
                <p className="stats-sub">Evaluated through 15+ projects and real development</p>
              </div>
            </div>

            <div className="stats-progress-list">
              {educationData.codingProficiency.map((item, index) => (
                <div key={index} className="proficiency-item">
                  <div className="proficiency-header">
                    <span className="proficiency-name">{item.name}</span>
                    <span className="proficiency-score">{item.percent}%</span>
                  </div>

                  <div className="proficiency-track">
                    <div
                      className="proficiency-fill"
                      style={{
                        width: `${item.percent}%`,
                        backgroundColor: item.color,
                        boxShadow: `0 0 12px ${item.color}55`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="stats-footer-quote">
              <div className="quote-badge">🚀 Fresher Superpower: Fast Ramp-Up</div>
              <p>
                "Ready to adapt to your company's tech stack, contribute clean Git pull requests, and learn from senior engineers to deliver high-quality features."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
