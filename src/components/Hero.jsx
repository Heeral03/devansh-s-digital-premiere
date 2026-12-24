import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = ({ onNavigateSection }) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // The photo drifts against the mouse
  useEffect(() => {
    const el = document.getElementById('hero');
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    const move = (e) => {
      el.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3));
      el.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3));
    };
    el.addEventListener('pointermove', move, { passive: true });
    return () => el.removeEventListener('pointermove', move);
  }, []);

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
        
        <h1 className="hero-title fade-up" style={{ animationDelay: '0.05s' }}>
          Devansh Pareek.
        </h1>
        <p className="hero-subtitle fade-up" style={{ animationDelay: '0.1s' }}>
          I am <span className="typing-text">{text}</span>
          <span className="cursor">|</span>
        </p>
      </div>

      <div className="hero-visual z-0 fade-up">
        <img
          src="/img/full/Headshots/hero.webp"
          fetchpriority="high"
          alt="Devansh Pareek"
          className="hero-image"
        />
        <div className="hero-gradient"></div>
      </div>

      
        
    </section>
  );
};

export default Hero;
