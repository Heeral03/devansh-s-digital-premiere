import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = ({ onNavigateSection }) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  const words = ['an Actor.', 'a Performer.', 'an Artist.'];

  useEffect(() => {
    let timer = setTimeout(() => {
      handleType();
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum]);

  const handleType = () => {
    const i = loopNum % words.length;
    const fullText = words[i];

    setText(
      isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1)
    );

    if (!isDeleting && text === fullText) {
      setTimeout(() => setIsDeleting(true), 2000);
      setTypingSpeed(40);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setTypingSpeed(100);
    } else {
      setTypingSpeed(isDeleting ? 40 : 100);
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-overlay"></div>

      <div className="hero-content z-10">
        
        <h1 className="hero-title fade-up" style={{ transitionDelay: '0.1s' }}>
          Devansh Pareek.
        </h1>
        <p className="hero-subtitle fade-up" style={{ transitionDelay: '0.2s' }}>
          I am <span className="typing-text">{text}</span>
          <span className="cursor">|</span>
        </p>
      </div>

      <div className="hero-visual z-0 fade-up">
        <img
          src="/devansh/Headshots/hero.jpeg"
          alt="Devansh Pareek"
          className="hero-image"
        />
        <div className="hero-gradient"></div>
      </div>

      <div className="explore-hint fade-up" style={{ transitionDelay: '0.6s' }}>
        <span>Use top menu bar to explore sections</span>
      </div>
    </section>
  );
};

export default Hero;
