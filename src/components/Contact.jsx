import React from 'react';
import { full } from '../images';
import './Contact.css';

const Contact = () => (
  <section id="contact" className="contact">
    <div className="contact-photo bleed fade-up">
      <img src={full('/devansh/Act_Pictures/1000065357.JPG')} alt="Devansh Pareek on stage" />
    </div>

    <div className="contact-text fade-up" style={{ animationDelay: '0.08s' }}>
      <h2 className="page-title contact-title">Let's create something true.</h2>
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
          href="mailto:devpareek2004@gmail.com" 
          className="contact-link"
        >
          <span className="link-label">EMAIL</span>
          <span className="link-value">devpareek2004@gmail.com</span>
        </a>
      </div>
    </div>

    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <span key={k}>Actor ✦ Mime ✦ Monoact ✦ Stage ✦ Screen ✦ Storyteller ✦&nbsp;</span>
        ))}
      </div>
    </div>

    <p className="contact-foot">© {new Date().getFullYear()} Devansh Pareek</p>
  </section>
);

export default Contact;
