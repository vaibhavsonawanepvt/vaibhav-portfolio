import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Education from './components/Education/Education';
import Certificates from './components/Certificates/Certificates';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import BackToTop from './components/UI/BackToTop';
import CursorGlow from './components/UI/CursorGlow';
import './App.css';

function App() {
  return (
    <div className="portfolio-app">
      {/* Ambient Mouse Spotlight & Follower */}
      <CursorGlow />

      {/* Fixed Navigation Header */}
      <Navbar />

      {/* Main Portfolio Sections */}
      <main className="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certificates />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Floating Back to Top Button */}
      <BackToTop />
    </div>
  );
}

export default App;
