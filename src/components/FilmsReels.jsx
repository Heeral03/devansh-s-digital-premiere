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
    title: 'Yodha Mind Reel',
    badge: 'Yodha Mind Collab',
    permalink: 'https://www.instagram.com/p/Dbv8UFZobdp/',
  },
  {
    id: 'bigbreak-1',
    num: '05',
    instaId: 'DbscgyFzn1c',
    tag: 'BigBreak India',
    title: 'BigBreak Spotlight I',
    badge: 'BigBreak India',
    permalink: 'https://www.instagram.com/p/DbscgyFzn1c/',
  },
  {
    id: 'bigbreak-2',
    num: '06',
    instaId: 'DbvaJ2mzsYT',
    tag: 'BigBreak India',
    title: 'BigBreak Spotlight II',
    badge: 'BigBreak India',
    permalink: 'https://www.instagram.com/p/DbvaJ2mzsYT/',
  },
  {
    id: 'featured-monologue',
    num: '07',
    instaId: 'DEAiBtGSiGM',
    tag: 'Featured Monologue',
    title: 'Digital Performance Reel',
    badge: 'Performance Reel',
    permalink: 'https://www.instagram.com/p/DEAiBtGSiGM/',
  },
];

const FilmsReels = () => {
  const [filmIndex, setFilmIndex] = useState(0);

  const handleNextFilm = () => {
    setFilmIndex((prev) => (prev + 1) % films.length);
  };

  const handlePrevFilm = () => {
    setFilmIndex((prev) => (prev - 1 + films.length) % films.length);
  };

  const currentFilm = films[filmIndex];

  return (
    <section id="films" className="films-section">
      <div className="films-ambient" />
      <div className="container centered-films-container">

        {/* Center-Aligned Monologue Stage */}
        <div className="centered-monologue-stage fade-up">
          <div className="stage-info-header">
            <div className="stage-meta-badge">
              <span className="stage-num">{currentFilm.num} / 0{films.length}</span>
              <span className="stage-tag">{currentFilm.tag}</span>
            </div>

            <h3 className="stage-film-title">{currentFilm.title}</h3>
            <p className="stage-film-desc">{currentFilm.desc}</p>
          </div>

          <div className="stage-video-container">
            <button 
              className="stage-nav-arrow arrow-left"
              onClick={handlePrevFilm}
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
              <span className="fc tl" /><span className="fc tr" />
              <span className="fc bl" /><span className="fc br" />
            </div>

            <button 
              className="stage-nav-arrow arrow-right"
              onClick={handleNextFilm}
              aria-label="Next Monologue Video"
              title="Next Video"
            >
              ›
            </button>
          </div>

          <div className="stage-navigation-footer">
            <button className="stage-text-btn" onClick={handlePrevFilm}>
              ← PREV MONOLOGUE
            </button>

            <div className="stage-dots-group">
              {films.map((film, idx) => (
                <button
                  key={film.id}
                  className={`stage-dot ${idx === filmIndex ? 'active' : ''}`}
                  onClick={() => setFilmIndex(idx)}
                  title={film.title}
                />
              ))}
            </div>

            <button className="stage-text-btn" onClick={handleNextFilm}>
              NEXT MONOLOGUE →
            </button>
          </div>
        </div>

        {/* Section Divider */}
        <div className="films-divider fade-up">
          <span className="films-divider-label">Instagram Reels &amp; Collaborations</span>
        </div>

        {/* 4-Card Horizontal Reel Carousel Grid */}
        <div className="reels-horizontal-container fade-up">
          <div className="reels-horizontal-track">
            {reels.map((r) => (
              <div key={r.id} className="reel-mini-card">
                <div className="reel-mini-header">
                  <span className="reel-mini-num">{r.num}</span>
                  <div className="reel-mini-titles">
                    <span className="reel-mini-tag">{r.badge}</span>
                    <h4 className="reel-mini-title">{r.title}</h4>
                  </div>
                </div>

                <div className="reel-mini-embed">
                  <iframe
                    src={`https://www.instagram.com/reel/${r.instaId}/embed/`}
                    title={r.title}
                    className="instagram-iframe-mini"
                    scrolling="no"
                    allowTransparency="true"
                  />
                </div>

                <div className="reel-mini-footer">
                  <a 
                    href={r.permalink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="reel-mini-btn"
                  >
                    Instagram ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FilmsReels;
