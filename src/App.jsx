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

const VALID_SECTIONS = ['home', 'about', 'showreel', 'headshots', 'films', 'work', 'gallery', 'contact'];

const getInitialSection = () => {
  if (typeof window !== 'undefined') {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (VALID_SECTIONS.includes(hash)) {
      return hash;
    }
    const saved = localStorage.getItem('devansh_active_section');
    if (saved && VALID_SECTIONS.includes(saved)) {
      return saved;
    }
  }
  return 'home';
};

function App() {
  const [activeSection, setActiveSection] = useState(getInitialSection);

  const handleSelectSection = (section) => {
    if (!VALID_SECTIONS.includes(section)) return;
    setActiveSection(section);
    try {
      localStorage.setItem('devansh_active_section', section);
      if (section === 'home') {
        window.history.replaceState(null, '', window.location.pathname);
      } else {
        window.history.replaceState(null, '', `#${section}`);
      }
    } catch (e) {
      console.warn('Storage or history update restricted:', e);
    }
  };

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

  useEffect(() => {
    const handleHashOrPopState = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (VALID_SECTIONS.includes(hash)) {
        setActiveSection(hash);
        localStorage.setItem('devansh_active_section', hash);
      } else if (!hash) {
        setActiveSection('home');
        localStorage.setItem('devansh_active_section', 'home');
      }
    };

    window.addEventListener('hashchange', handleHashOrPopState);
    window.addEventListener('popstate', handleHashOrPopState);

    return () => {
      window.removeEventListener('hashchange', handleHashOrPopState);
      window.removeEventListener('popstate', handleHashOrPopState);
    };
  }, []);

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
        return <Contact onNavigateSection={handleSelectSection} />;
      default:
        return null;
    }
  };

  const getSectionTitle = (sectionKey) => {
    const titles = {
      about: 'About Devansh',
      showreel: 'Showreel',
      headshots: 'The Portraits',
      films: 'Films',
      work: 'The Stage',
      gallery: 'The Archive',
      contact: 'Contact'
    };
    return titles[sectionKey] || 'Section';
  };

  return (
    <div className="app-container">
      <Navbar activeSection={activeSection} onSelectSection={handleSelectSection} />
      
      <main>
        {activeSection === 'home' ? (
          <Hero onNavigateSection={handleSelectSection} />
        ) : (
          <div className="section-overlay">
            <div className="section-content-body">
              {renderSectionComponent()}
            </div>

            <div className="section-footer-bar">
              <button 
                className="back-to-home-btn"
                onClick={() => handleSelectSection('home')}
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
