import React, { useState } from 'react';
import './FilmsReels.css';

const films = [
  {
    id: 'pyasa-monologue',
    ytId: 's12wZIqclto',
    num: '01',
    tag: 'Featured Monologue',
    title: 'Pyasa Movie Monologue',
    desc: 'A raw moral statement on loneliness, cruelty, and systemic hypocrisy — prepared & shot in just 4 hours.',
  },
  {
    id: 'hamlet',
    ytId: '3g3MioCVho8',
    num: '02',
    tag: 'Shakespeare',
    title: 'Hamlet',
    desc: 'Stripping away theatricality to find truth in the prince\'s mind.',
  },
  {
    id: 'never-posted',
    ytId: 'B9p_xqOTKFM',
    num: '03',
    tag: 'Classical Verse',
    title: 'Unreleased Monologue',
    desc: 'A raw, unpolished performance held back until now.',
  },
];

const reels = [
  {
    id: 'yodha-mind',
    num: '04',
    instaId: 'Dbv8UFZobdp',
    tag: 'Yodha Mind Collaboration',
    
    badge: 'Collaboration Reel with Yodha Mind',
    
    permalink: 'https://www.instagram.com/p/Dbv8UFZobdp/',
  },
  {
    id: 'bigbreak-1',
    num: '05',
    instaId: 'DbscgyFzn1c',
    tag: 'BigBreak India',
    title: 'BigBreak India Spotlight I',
    badge: 'Accepted for Collaboration with BigBreak India',
    permalink: 'https://www.instagram.com/p/DbscgyFzn1c/',
  },
  {
    id: 'bigbreak-2',
    num: '06',
    instaId: 'DbvaJ2mzsYT',
    tag: 'BigBreak India',
    title: 'BigBreak India Spotlight II',
    badge: 'Accepted for Collaboration with BigBreak India',
    permalink: 'https://www.instagram.com/p/DbvaJ2mzsYT/',
  },
  {
    id: 'featured-monologue',
    num: '07',
    instaId: 'DEAiBtGSiGM',
    tag: 'Featured Monologue',
    title: 'Digital Performance Reel',
    permalink: 'https://www.instagram.com/p/DEAiBtGSiGM/',
  },
];

const FilmsReels = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % films.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + films.length) % films.length);
  };

  const currentFilm = films[currentIndex];

  return (
    <section id="films" className="films-section">
      <div className="films-ambient" />
      <div className="container centered-films-container">

        {/* Center-Aligned Monologue Stage */}
        <div className="centered-monologue-stage fade-up">
          
          {/* Header Info Above Video */}
          <div className="stage-info-header">
            <div className="stage-meta-badge">
              <span className="stage-num">{currentFilm.num} / 0{films.length}</span>
              <span className="stage-tag">{currentFilm.tag}</span>
            </div>

            <h3 className="stage-film-title">{currentFilm.title}</h3>
            <p className="stage-film-desc">{currentFilm.desc}</p>
          </div>

          {/* Large Video Frame Container */}
          <div className="stage-video-container">
            <button 
              className="stage-nav-arrow arrow-left"
              onClick={handlePrev}
              aria-label="Previous Monologue Video"
              title="Previous Video"
            >
              ‹
            </button>

            <div className="stage-video-frame">
              <iframe
                key={currentFilm.id}
                src={`https://www.youtube.com/embed/${currentFilm.ytId}?controls=1&rel=0&showinfo=0`}
                title={currentFilm.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
              {/* Cinematic corner markers */}
              <span className="fc tl" /><span className="fc tr" />
              <span className="fc bl" /><span className="fc br" />
            </div>

            <button 
              className="stage-nav-arrow arrow-right"
              onClick={handleNext}
              aria-label="Next Monologue Video"
              title="Next Video"
            >
              ›
            </button>
          </div>

          {/* Navigation Bar & Indicators */}
          <div className="stage-navigation-footer">
            <button 
              className="stage-text-btn"
              onClick={handlePrev}
            >
              ← PREV MONOLOGUE
            </button>

            <div className="stage-dots-group">
              {films.map((film, idx) => (
                <button
                  key={film.id}
                  className={`stage-dot ${idx === currentIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                  title={film.title}
                />
              ))}
            </div>

            <button 
              className="stage-text-btn"
              onClick={handleNext}
            >
              NEXT MONOLOGUE →
            </button>
          </div>

        </div>

        {/* Section Divider */}
        <div className="films-divider fade-up">
          <span className="films-divider-label">Instagram Reels &amp; Collaborations</span>
        </div>

        {/* Premium Instagram Reels Grid */}
        <div className="reels-grid fade-up">
          {reels.map((r) => (
            <div key={r.id} className="reel-card-item">
              <div className="reel-card-header">
                <div className="reel-num-badge">{r.num}</div>
                <div className="reel-header-text">
                  <span className="reel-tag-label">{r.tag}</span>
                  {r.title && <h4 className="reel-card-title">{r.title}</h4>}
                </div>
              </div>

              {r.badge && (
                <div className="reel-collab-badge">
                  ★ {r.badge}
                </div>
              )}

              {r.desc && (
                <p className="reel-card-desc">{r.desc}</p>
              )}

              <div className="reel-embed-frame">
                <iframe
                  src={`https://www.instagram.com/reel/${r.instaId}/embed/`}
                  title={r.title || r.tag}
                  className="instagram-iframe"
                  scrolling="no"
                  allowTransparency="true"
                />
              </div>

              <div className="reel-card-footer">
                <a 
                  href={r.permalink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="reel-link-btn"
                >
                  Watch on Instagram ↗
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FilmsReels;
