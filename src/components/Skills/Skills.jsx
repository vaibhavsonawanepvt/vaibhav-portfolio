import React, { useState } from 'react';
import { 
  Code2, 
  Smartphone, 
  Server, 
  Database, 
  Layers, 
  Cpu, 
  CheckCircle,
  Terminal,
  Sparkles,
  Cloud,
  FileCode,
  Layout,
  Globe,
  GitBranch,
  Zap,
  Send
} from 'lucide-react';
import { FlutterIcon, PostgresIcon, CloudHostingIcon, ReactIcon } from '../UI/BrandIcons';
import { skillsData } from '../../data/portfolioData';
import './Skills.css';

const renderSkillIcon = (iconType, color) => {
  switch (iconType) {
    case 'flutter':
      return <FlutterIcon size={18} />;
    case 'postgres':
      return <PostgresIcon size={18} />;
    case 'react':
    case 'reactnative':
      return <ReactIcon size={18} />;
    case 'hosting':
      return <CloudHostingIcon size={18} />;
    case 'node':
      return <Server size={17} style={{ color }} />;
    case 'mongo':
    case 'mysql':
      return <Database size={17} style={{ color }} />;
    case 'js':
      return <FileCode size={17} style={{ color }} />;
    case 'html':
      return <Layout size={17} style={{ color }} />;
    case 'redux':
      return <Layers size={17} style={{ color }} />;
    case 'git':
      return <GitBranch size={17} style={{ color }} />;
    case 'vite':
      return <Zap size={17} style={{ color }} />;
    case 'postman':
      return <Terminal size={17} style={{ color }} />;
    case 'forms':
      return <Send size={17} style={{ color }} />;
    default:
      return <Code2 size={17} style={{ color }} />;
  }
};

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredCategories = selectedCategory === 'all'
    ? skillsData.categories
    : skillsData.categories.filter(cat => cat.id === selectedCategory);

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Cpu size={14} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="section-title">
            Skills & <span>Technology Stack</span>
          </h2>
          <p className="section-subtitle">
            Specialized in Frontend, Cross-Platform Mobile (Flutter & React Native), Backend with PostgreSQL/Node.js, and live Cloud Hosting.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="skills-filter-container">
          <button
            type="button"
            className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All Tech Stack
          </button>
          <button
            type="button"
            className={`filter-btn ${selectedCategory === 'frontend' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('frontend')}
          >
            Frontend
          </button>
          <button
            type="button"
            className={`filter-btn ${selectedCategory === 'mobile' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('mobile')}
          >
            Mobile (Flutter & RN)
          </button>
          <button
            type="button"
            className={`filter-btn ${selectedCategory === 'backend_db' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('backend_db')}
          >
            Backend & PostgreSQL
          </button>
          <button
            type="button"
            className={`filter-btn ${selectedCategory === 'cloud_tools' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('cloud_tools')}
          >
            Cloud & Hosting
          </button>
        </div>

        {/* Categories Display */}
        <div className={`skills-categories-grid ${filteredCategories.length === 1 ? 'single-card-view' : ''}`}>
          {filteredCategories.map((category) => (
            <div key={category.id} className="skills-category-card">
              <div className="category-header">
                <div className="category-icon-box">
                  {category.id === 'frontend' && <Layout size={22} />}
                  {category.id === 'mobile' && <Smartphone size={22} />}
                  {category.id === 'backend_db' && <Database size={22} />}
                  {category.id === 'cloud_tools' && <Cloud size={22} />}
                </div>
                <div className="category-title-wrap">
                  <h3 className="category-title">{category.title}</h3>
                  <p className="category-desc">{category.description}</p>
                </div>
                <span className="skills-count-badge">{category.skills.length} skills</span>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-top-row">
                      <div className="skill-name-wrap">
                        <div className="skill-icon-embed">
                          {renderSkillIcon(skill.iconType, skill.color)}
                        </div>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <div className="skill-meta">
                        <span className="skill-experience-pill">{skill.experience}</span>
                        <span className="skill-percent">{skill.level}%</span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="skill-progress-track">
                      <div
                        className="skill-progress-bar"
                        style={{
                          width: `${skill.level}%`,
                          backgroundColor: skill.color,
                          boxShadow: `0 0 10px ${skill.color}55`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
