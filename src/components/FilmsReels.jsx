import React, { useState, useRef } from 'react';
import './FilmsReels.css';

const recentFilms = [
  {
    id: 'jhumka',
    ytId: 'h9FCaIO2Bg4',
    title: 'Jhumka',
  },
  {
    id: 'eddie-monologue',
    ytId: 'oMrEbUL_qfg',
    title: 'Eddie Monologue; from A view of the bridge',
  },
  {
    id: 'hamlet',
    ytId: '3g3MioCVho8',
    title: 'Hamlet',
  },
  {
    id: 'missed-call',
    ytId: 'btycjL05xGo',
    title: 'Missed Call !',
  },
  {
    id: 'her-name-was-gale',
    ytId: 'Wcna9rHm2To',
    title: 'Her name was gale',
  },
];

const otherFilms = [
  {
    id: 'pyasa-monologue',
    ytId: 's12wZIqclto',
    title: 'Pyasa Movie Monologue',
  },
  {
    id: 'never-posted',
    ytId: 'B9p_xqOTKFM',
    title: 'Unreleased Monologue',
  },
  {
    id: 'placement-season',
    ytId: 'D8ZD15NML7U',
    title: 'Placement Season',
  },
  {
    id: 'we-are-all-broken',
    ytId: 'LWF7ijSbgKs',
    title: 'We Are All Broken',
  },
];

const FilmsReels = () => {
  const [recentIndex, setRecentIndex] = useState(0);
  const [activeMobileOther, setActiveMobileOther] = useState(0);
  const mobileOtherRef = useRef(null);

  const handleNextRecent = () => {
    setRecentIndex((prev) => (prev + 1) % recentFilms.length);
  };

  const handlePrevRecent = () => {
    setRecentIndex((prev) => (prev - 1 + recentFilms.length) % recentFilms.length);
  };

  const currentRecentFilm = recentFilms[recentIndex];

  const handleMobileDotClick = (idx) => {
    setActiveMobileOther(idx);
    if (mobileOtherRef.current) {
      const cardWidth = mobileOtherRef.current.offsetWidth * 0.85 + 14;
      mobileOtherRef.current.scrollTo({
        left: idx * cardWidth,
        behavior: 'smooth'
      });
    }
  };

  const handleMobileScroll = () => {
    if (mobileOtherRef.current) {
      const scrollLeft = mobileOtherRef.current.scrollLeft;
      const cardWidth = mobileOtherRef.current.offsetWidth * 0.85 + 14;
      const newIdx = Math.round(scrollLeft / cardWidth);
      if (newIdx !== activeMobileOther && newIdx >= 0 && newIdx < otherFilms.length) {
        setActiveMobileOther(newIdx);
      }
    }
  };

  return (
    <section id="films" className="films-section">
      <div className="films-ambient" />
      <div className="container centered-films-container">

        {/* SUB-SECTION 1: RECENT WORK */}
        <div className="subsection-container recent-work-subsection fade-up">
          <div className="centered-monologue-stage">
            <div className="stage-info-header">
              <h3 className="stage-film-title">{currentRecentFilm.title}</h3>
            </div>

            <div className="stage-video-container">
              <button 
                className="stage-nav-arrow arrow-left"
                onClick={handlePrevRecent}
                aria-label="Previous Featured Video"
                title="Previous Video"
              >
                ‹
              </button>

              <div className="stage-video-frame">
                <iframe
                  key={currentRecentFilm.id}
                  src={`https://www.youtube.com/embed/${currentRecentFilm.ytId}?controls=1&rel=0&showinfo=0`}
                  title={currentRecentFilm.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
                <span className="fc tl" /><span className="fc tr" />
                <span className="fc bl" /><span className="fc br" />
              </div>

              <button 
                className="stage-nav-arrow arrow-right"
                onClick={handleNextRecent}
                aria-label="Next Featured Video"
                title="Next Video"
              >
                ›
              </button>
            </div>

            {/* Pagination Dots */}
            <div className="stage-navigation-footer">
              <div className="stage-dots-group">
                {recentFilms.map((film, idx) => (
                  <button
                    key={film.id}
                    className={`stage-dot ${idx === recentIndex ? 'active' : ''}`}
                    onClick={() => setRecentIndex(idx)}
                    title={film.title}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* SUB-SECTION DIVIDER */}
        <div className="films-divider fade-up">
          <span className="films-divider-label">More Films</span>
        </div>

        {/* SUB-SECTION 2: MORE FILMS */}
        <div className="subsection-container other-clips-subsection fade-up">
          
          {/* Desktop Grid Layout */}
          <div className="other-clips-grid desktop-only-films-grid">
            {otherFilms.map((film) => (
              <div key={film.id} className="other-clip-card">
                <h4 className="clip-title">{film.title}</h4>

                <div className="clip-video-frame">
                  <iframe
                    src={`https://www.youtube.com/embed/${film.ytId}?controls=1&rel=0&showinfo=0`}
                    title={film.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                  <span className="fc tl" /><span className="fc tr" />
                  <span className="fc bl" /><span className="fc br" />
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Dedicated Horizontal Touch Reel */}
          <div className="mobile-films-reel-wrapper mobile-only-films-reel">
            <div className="mobile-reel-hint">
              <span>FILM {String(activeMobileOther + 1).padStart(2, '0')} OF {String(otherFilms.length).padStart(2, '0')}</span>
              <span className="swipe-arrow">SWIPE ➔</span>
            </div>

            <div 
              className="mobile-films-reel"
              ref={mobileOtherRef}
              onScroll={handleMobileScroll}
            >
              {otherFilms.map((film) => (
                <div key={film.id} className="mobile-film-card">
                  <h4 className="mobile-film-title">{film.title}</h4>

                  <div className="mobile-film-video-frame">
                    <iframe
                      src={`https://www.youtube.com/embed/${film.ytId}?controls=1&rel=0&showinfo=0`}
                      title={film.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                    <span className="fc tl" /><span className="fc tr" />
                    <span className="fc bl" /><span className="fc br" />
                  </div>
                </div>
              ))}
            </div>

            {/* Step Navigation Dots for Mobile */}
            <div className="mobile-step-dots">
              {otherFilms.map((film, idx) => (
                <button
                  key={film.id}
                  className={`mobile-dot-btn ${activeMobileOther === idx ? 'active' : ''}`}
                  onClick={() => handleMobileDotClick(idx)}
                  aria-label={`Go to film ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default FilmsReels;
