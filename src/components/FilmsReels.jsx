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
  {
    id: 'missed-call',
    ytId: 'btycjL05xGo',
    num: '04',
    tag: 'Dramatic Short',
    title: 'Missed Call !',
    desc: 'A dramatic piece exploring subtle tension, raw emotion, and unresolved connections.',
  },
  {
    id: 'placement-season',
    ytId: 'D8ZD15NML7U',
    num: '05',
    tag: 'Contemporary Drama',
    title: 'Placement Season',
    desc: 'A realistic narrative on the pressures, anxieties, and unwritten realities of engineering college placements.',
  },
  {
    id: 'we-are-all-broken',
    ytId: 'LWF7ijSbgKs',
    num: '06',
    tag: 'Poetic Performance',
    title: 'We Are All Broken',
    desc: 'A deep emotional exploration of vulnerability, inner scars, and finding light through performance.',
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
              <span className="stage-num">{currentFilm.num} / {String(films.length).padStart(2, '0')}</span>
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

          {/* Clean Pagination Dots (Text Monologue Buttons Removed) */}
          <div className="stage-navigation-footer">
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
          </div>
        </div>

      </div>
    </section>
  );
};

export default FilmsReels;
