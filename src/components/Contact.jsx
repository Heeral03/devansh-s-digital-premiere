import React from 'react';
import './Contact.css';

const Contact = ({ onNavigateSection }) => {
  const handleNav = (e, sectionId) => {
    e.preventDefault();
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    }
  };

  return (
    <section id="contact" className="section bg-secondary">
      <div className="container">
        
        <div className="contact-layout">
          <div className="contact-text fade-up">
            <h2 className="contact-title">
              LET'S CREATE<br/>
              SOMETHING<br/>
              TRUE.
            </h2>
            <p className="contact-desc">
              For casting, collaborations, or artistic inquiries,
              the stage is always open. Let's tell a story together.
            </p>
            
            <div className="contact-links">
              <a 
                href="https://www.instagram.com/pareekshares_/" 
                target="_blank" 
                rel="noreferrer" 
                className="contact-link"
              >
                <span className="link-label">INSTAGRAM</span>
                <span className="link-value">@pareekshares_</span>
              </a>
              <a 
                href="tel:+917677333444" 
                className="contact-link"
              >
                <span className="link-label">PHONE</span>
                <span className="link-value">+91-7677333444</span>
              </a>
              <a 
                href="mailto:devpareek2004@gmail.com" 
                className="contact-link"
              >
                <span className="link-label">EMAIL</span>
                <span className="link-value">devpareek2004@gmail.com</span>
              </a>
            </div>
          </div>
          
          <div className="contact-brand fade-up" style={{ transitionDelay: '0.2s' }}>
            <h1 className="brand-watermark">ACT.</h1>
          </div>
        </div>
        
      </div>
      
      <footer className="footer fade-up" style={{ transitionDelay: '0.4s' }}>
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              DEVANSH PAREEK
            </div>
            
            <div className="footer-nav">
              <a href="#home" onClick={(e) => handleNav(e, 'home')}>Home</a>
              <a href="#about" onClick={(e) => handleNav(e, 'about')}>About</a>
              <a href="#headshots" onClick={(e) => handleNav(e, 'headshots')}>Portraits</a>
              <a href="#films" onClick={(e) => handleNav(e, 'films')}>Films</a>
              <a href="#work" onClick={(e) => handleNav(e, 'work')}>Stage</a>
              <a href="#gallery" onClick={(e) => handleNav(e, 'gallery')}>Gallery</a>
            </div>
            
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} DEVANSH PAREEK.</span>
              <span>THE ACTOR'S PORTFOLIO.</span>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;