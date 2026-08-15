import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Showreel from './components/Showreel';
import Headshots from './components/Headshots';
import FilmsReels from './components/FilmsReels';
import Work from './components/Work';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Scroll window/overlay to top when section changes
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal');
        }
      });
    }, { threshold: 0.05 });

    const elements = document.querySelectorAll('.fade-up');
    elements.forEach(el => observer.observe(el));

    return () => elements.forEach(el => observer.unobserve(el));
  }, [activeSection]);

  const renderSectionComponent = () => {
    switch (activeSection) {
      case 'about':
        return <About />;
      case 'showreel':
        return <Showreel />;
      case 'headshots':
        return <Headshots />;
      case 'films':
        return <FilmsReels />;
      case 'work':
        return <Work />;
      case 'gallery':
        return <Gallery />;
      case 'contact':
        return <Contact onNavigateSection={setActiveSection} />;
      default:
        return null;
    }
  };

  const getSectionTitle = (sectionKey) => {
    const titles = {
      about: 'About Devansh',
      showreel: 'Showreel',
      headshots: 'The Portraits',
      films: 'Films & Reels',
      work: 'The Stage',
      gallery: 'The Archive',
      contact: 'Contact'
    };
    return titles[sectionKey] || 'Section';
  };

  return (
    <div className="app-container">
      <Navbar activeSection={activeSection} onSelectSection={setActiveSection} />
      
      <main>
        {activeSection === 'home' ? (
          <Hero onNavigateSection={setActiveSection} />
        ) : (
          <div className="section-overlay">
            <div className="section-content-body">
              {renderSectionComponent()}
            </div>

            <div className="section-footer-bar">
              <button 
                className="back-to-home-btn"
                onClick={() => setActiveSection('home')}
              >
                ← Back to Main
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
