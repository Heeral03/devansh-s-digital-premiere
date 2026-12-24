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
import Spotlight from './components/Spotlight';
import './App.css';

const VALID_SECTIONS = ['home', 'about', 'showreel', 'headshots', 'films', 'work', 'gallery', 'contact'];

const getInitialSection = () => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem('devansh_active_section');
    } catch (e) {
      // Ignore storage restrictions
    }
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (VALID_SECTIONS.includes(hash)) {
      return hash;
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
      if (section === 'home') {
        window.history.replaceState(null, '', window.location.pathname);
      } else {
        window.history.replaceState(null, '', `#${section}`);
      }
    } catch (e) {
      console.warn('History update restricted:', e);
    }
  };


  // Cards lean toward the mouse: any element with data-tilt
  useEffect(() => {
    let current = null;
    const reset = (el) => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      const el = e.target.closest && e.target.closest('[data-tilt]');
      if (current && current !== el) reset(current);
      current = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', `${(px * 10).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-py * 10).toFixed(2)}deg`);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => {
    // Scroll window/overlay to top when section changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  useEffect(() => {
    const handleHashOrPopState = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (VALID_SECTIONS.includes(hash)) {
        setActiveSection(hash);
      } else if (!hash) {
        setActiveSection('home');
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
      <Spotlight />
      {activeSection === 'home' && <div className="page-line" aria-hidden="true" />}
      <Navbar activeSection={activeSection} onSelectSection={handleSelectSection} />
      
      <main>
        {activeSection === 'home' ? (
          <Hero onNavigateSection={handleSelectSection} />
        ) : (
          <div className="section-overlay">
            <div className="section-content-body">
              {renderSectionComponent()}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
