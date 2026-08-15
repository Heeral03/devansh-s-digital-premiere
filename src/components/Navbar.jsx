import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = ({ activeSection = 'home', onSelectSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);

    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  const navLinks = [
    { num: '01', name: 'Home', id: 'home' },
    { num: '02', name: 'About', id: 'about' },
    { num: '03', name: 'Portraits', id: 'headshots' },
    { num: '04', name: 'Films & Reels', id: 'films' },
    { num: '05', name: 'Stage', id: 'work' },
    { num: '06', name: 'Gallery', id: 'gallery' },
    { num: '07', name: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (e, id) => {
    e.preventDefault();
    if (onSelectSection) {
      onSelectSection(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar-header ${scrolled || activeSection !== 'home' ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Brand Logo */}
        <div className="nav-brand">
          <a href="#home" onClick={(e) => handleNavClick(e, 'home')}>
            DEVANSH <span>PAREEK</span>
          </a>
        </div>

        {/* Desktop Top Links */}
        <div className="desktop-nav-links">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={activeSection === link.id ? 'active' : ''}
              onClick={(e) => handleNavClick(e, link.id)}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Trigger */}
        <button 
          className="mobile-menu-trigger" 
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open Navigation Menu"
        >
          <span>MENU</span>
          <div className="hamburger-lines">
            <span></span>
            <span></span>
          </div>
        </button>
      </div>

      {/* Mobile Full-Screen Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-fullscreen-overlay">
          <div className="mobile-overlay-header">
            <div className="nav-brand">
              <a href="#home" onClick={(e) => handleNavClick(e, 'home')}>
                DEVANSH <span>PAREEK</span>
              </a>
            </div>
            <button 
              className="mobile-overlay-close"
              onClick={() => setMobileMenuOpen(false)}
            >
              CLOSE [X]
            </button>
          </div>

          <div className="mobile-overlay-body">
            <div className="mobile-nav-list">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`mobile-nav-item ${activeSection === link.id ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                >
                  <span className="mobile-num">{link.num}</span>
                  <span className="mobile-text">{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="mobile-overlay-footer">
            <a 
              href="https://www.instagram.com/pareekdevansh_" 
              target="_blank" 
              rel="noreferrer"
              className="mobile-social"
            >
              INSTAGRAM @pareekdevansh_
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
