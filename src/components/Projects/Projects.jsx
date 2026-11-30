import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Sparkles, 
  Layers, 
  ArrowUpRight,
  Code,
  Globe,
  CheckCircle2
} from 'lucide-react';
import { Github } from '../UI/BrandIcons';
import { projectsData, socialLinks } from '../../data/portfolioData';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Full Stack', 'Backend & API', 'React App', 'Admin & Tools', 'Portfolio'];

  const filteredProjects = filter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <FolderGit2 size={14} />
            <span>Curated Portfolio</span>
          </div>
          <h2 className="section-title">
            Featured <span>Projects & Innovations</span>
          </h2>
          <p className="section-subtitle">
            A showcase of practical web applications, tools, and user-centric software built with modern React patterns, clean code, and responsive design.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="projects-filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`project-filter-pill ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat === 'All' && <Sparkles size={13} className="pill-icon" />}
              <span>{cat}</span>
              <span className="filter-count">
                {cat === 'All' ? projectsData.length : projectsData.filter(p => p.category === cat).length}
              </span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className={`projects-grid ${filteredProjects.length === 1 ? 'single-card-view' : ''}`}>
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              {/* macOS Window Header */}
              <div className="project-window-header">
                <div className="window-dots">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                </div>
                <div className="window-url-bar" title={project.demoLink}>
                  <Globe size={11} className="url-icon" />
                  <span>{project.demoLink.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                </div>
                <span className="window-category-tag">
                  {project.category}
                </span>
              </div>

              {/* Image banner */}
              <div className="project-image-box">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-img"
                  loading="lazy"
                />
                <div className="project-overlay">
                  <div className="project-overlay-links">
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="overlay-circle-btn"
                      title="Live Demo Preview"
                    >
                      <ExternalLink size={18} />
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="overlay-circle-btn"
                      title="View GitHub Repository"
                    >
                      <Github size={18} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="project-body">
                <div className="project-header-row">
                  <h3 className="project-title">{project.title}</h3>
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-corner-arrow"
                    title="Open Live Project"
                  >
                    <ArrowUpRight size={20} />
                  </a>
                </div>

                <p className="project-description">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="project-tech-tags">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Card Action Footer */}
                <div className="project-card-footer">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn-github"
                  >
                    <Github size={15} />
                    <span>Source Code</span>
                  </a>

                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn-demo"
                  >
                    <span>Live Preview</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More on GitHub Banner */}
        <div className="more-projects-banner">
          <div className="banner-content">
            <div className="banner-icon-box">
              <Github size={28} />
            </div>
            <div className="banner-text">
              <h3>Looking for more projects and source code?</h3>
              <p>Explore my GitHub profile containing 15+ repositories, experiments, and code samples.</p>
            </div>
          </div>
          <a
            href={socialLinks.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-github-banner"
          >
            <span>Visit GitHub Repositories</span>
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
