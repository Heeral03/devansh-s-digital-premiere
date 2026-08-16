import React, { useState, useRef } from 'react';
import './Work.css';

const characterRoles = [
  {
    num: '01',
    name: 'Sunny',
    desc: 'A playful, witty, and funny character radiating chaotic charm and lighthearted energy.'
  },
  {
    num: '02',
    name: 'Mime Act — TEDxLNMIIT',
    desc: 'A funny and expressive physical comedy performance delivered on the TEDxLNMIIT stage using non-verbal comedic timing.'
  },
  {
    num: '03',
    name: 'ACP Pradhyuman',
    desc: 'A funny and witty character portrayal filled with humorous mannerisms, playful dialogue, and comedic timing.'
  },
  {
    num: '04',
    name: 'Mime Act — Loss & Realization',
    desc: 'A poignant silent theatre performance following a son who loses his father, coming to understand the true depth of paternal love later in life.'
  },
  {
    num: '05',
    name: 'Dev',
    desc: 'A deeply vulnerable portrait of a child abandoned by his mother, navigating grief, longing, and identity.'
  },
  {
    num: '06',
    name: 'Raheem',
    desc: 'A complex character arc tracing the journey of a warm, friendly neighbour who slowly transforms into a bitter, calculating enemy.'
  },
  {
    num: '07',
    name: 'Lord Krishna',
    desc: 'A divine, regal, and philosophical portrayal—embodying cosmic wisdom, poise, and moral leadership from the Mahabharat.'
  },
  {
    num: '08',
    name: 'Kishan',
    desc: 'A poignant character study of a poor farmer processing quiet grief, resilience, and despair after losing his wife.'
  },
  {
    num: '09',
    name: 'Mayank',
    desc: 'A tragic aspiring writer burdened by relentless financial hardships. Driven into marital conflict, he begins hallucinating a dark manifestation named Maya—ultimately succumbing to her evil influence in a catastrophic psychological downfall.'
  }
];

const videos = [
  {
    id: 'krishna',
    ytId: 'ymV2yaColF4',
    num: '01',
    tag: 'Stage Play',
    title: 'Krishna',
    desc: 'A divine, regal, and philosophical portrayal—embodying cosmic wisdom, poise, and moral leadership from the Mahabharat.'
  },
  {
    id: 'kishan',
    ytId: 'cUkCAEDES-c',
    num: '02',
    tag: 'Monoact',
    title: 'Kishan',
    desc: 'A poignant character study of a poor farmer processing quiet grief, resilience, and despair after losing his wife.'
  },
  {
    id: 'mime',
    ytId: '42wG6idkOCA',
    num: '03',
    tag: 'Mime Act',
    title: 'Silence',
    desc: 'An expressive physical comedy and poignant silent performance exploring non-verbal dramatic timing.'
  },
  {
    id: 'maya',
    ytId: 'Uey2mgTkwAw',
    num: '04',
    tag: 'Stage Play',
    title: 'Maya',
    desc: 'A psychological tragedy tracking an aspiring writer burdened by financial hardship and marital conflict.'
  }
];

const Work = () => {
  const [videoIndex, setVideoIndex] = useState(0);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);
  const mobileReelRef = useRef(null);

  const handleNextVideo = () => {
    setVideoIndex((prev) => (prev + 1) % videos.length);
  };

  const handlePrevVideo = () => {
    setVideoIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

  const currentVideo = videos[videoIndex];

  const handleMobileDotClick = (idx) => {
    setActiveMobileIndex(idx);
    if (mobileReelRef.current) {
      const cardWidth = mobileReelRef.current.offsetWidth * 0.85 + 16;
      mobileReelRef.current.scrollTo({
        left: idx * cardWidth,
        behavior: 'smooth'
      });
    }
  };

  const handleMobileScroll = () => {
    if (mobileReelRef.current) {
      const scrollLeft = mobileReelRef.current.scrollLeft;
      const cardWidth = mobileReelRef.current.offsetWidth * 0.85 + 16;
      const newIdx = Math.round(scrollLeft / cardWidth);
      if (newIdx !== activeMobileIndex && newIdx >= 0 && newIdx < characterRoles.length) {
        setActiveMobileIndex(newIdx);
      }
    }
  };

  return (
    <section id="work" className="section bg-tertiary">
      <div className="container centered-films-container">
        
        {/* Section Header */}
        <div className="section-header fade-up" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="section-title">THE STAGE</h2>
          <p className="section-subtitle">
            Theatre is a living, breathing entity. The energy exchanged in the room cannot be faked.
          </p>
        </div>

        {/* 1. Stage Performance Recordings (Carousel Stage matching Films) */}
        <div className="centered-monologue-stage fade-up">
          <div className="stage-info-header">
            <div className="stage-meta-badge">
              <span className="stage-num">{currentVideo.num} / 0{videos.length}</span>
              <span className="stage-tag">{currentVideo.tag}</span>
            </div>

            <h3 className="stage-film-title">{currentVideo.title}</h3>
            <p className="stage-film-desc">{currentVideo.desc}</p>
          </div>

          <div className="stage-video-container">
            <button 
              className="stage-nav-arrow arrow-left"
              onClick={handlePrevVideo}
              aria-label="Previous Stage Video"
              title="Previous Video"
            >
              ‹
            </button>

            <div className="stage-video-frame">
              <iframe
                key={currentVideo.id}
                src={`https://www.youtube.com/embed/${currentVideo.ytId}?controls=1&rel=0&showinfo=0`}
                title={currentVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
              <span className="fc tl" /><span className="fc tr" />
              <span className="fc bl" /><span className="fc br" />
            </div>

            <button 
              className="stage-nav-arrow arrow-right"
              onClick={handleNextVideo}
              aria-label="Next Stage Video"
              title="Next Video"
            >
              ›
            </button>
          </div>

          {/* Clean Pagination Dots */}
          <div className="stage-navigation-footer">
            <div className="stage-dots-group">
              {videos.map((vid, idx) => (
                <button
                  key={vid.id}
                  className={`stage-dot ${idx === videoIndex ? 'active' : ''}`}
                  onClick={() => setVideoIndex(idx)}
                  title={vid.title}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 2. Character Roles Timeline Section */}
        <div className="character-timeline-section fade-up" style={{ width: '100%' }}>
          <div className="timeline-header">
            <span className="timeline-badge">CHARACTER REPERTOIRE</span>
            <h3 className="timeline-main-title">Roles & Dramatic Exploration</h3>
            <p className="timeline-sub-desc">
              A chronological portfolio of psychological depth, physical theatre, and emotional range across stage & screen.
            </p>
          </div>

          {/* Desktop Timeline Layout */}
          <div className="roles-timeline-container desktop-only-timeline">
            <div className="timeline-central-line"></div>

            {characterRoles.map((role, idx) => (
              <div 
                key={role.num} 
                className={`timeline-role-item ${idx % 2 === 0 ? 'item-left' : 'item-right'} fade-up`}
                style={{ animationDelay: `${(idx % 3) * 0.08}s` }}
              >
                <div className="timeline-node-marker">
                  <span className="node-number">{role.num}</span>
                </div>

                <div className="role-glass-card">
                  <h4 className="role-title-text">{role.name}</h4>
                  <p className="role-desc-text">{role.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Dedicated Mobile Phone Layout */}
          <div className="mobile-character-reel-wrapper mobile-only-timeline">
            <div className="mobile-reel-hint">
              <span>ROLE {String(activeMobileIndex + 1).padStart(2, '0')} OF {String(characterRoles.length).padStart(2, '0')}</span>
              <span className="swipe-arrow">SWIPE ➔</span>
            </div>

            <div 
              className="mobile-character-reel"
              ref={mobileReelRef}
              onScroll={handleMobileScroll}
            >
              {characterRoles.map((role, idx) => (
                <div key={role.num} className="mobile-role-card">
                  <div className="mobile-card-top">
                    <span className="mobile-role-num">#{role.num}</span>
                  </div>
                  <h4 className="mobile-role-title">{role.name}</h4>
                  <p className="mobile-role-desc">{role.desc}</p>
                </div>
              ))}
            </div>

            {/* Interactive Step Navigation Dots */}
            <div className="mobile-step-dots">
              {characterRoles.map((role, idx) => (
                <button
                  key={role.num}
                  className={`mobile-dot-btn ${activeMobileIndex === idx ? 'active' : ''}`}
                  onClick={() => handleMobileDotClick(idx)}
                  aria-label={`Go to role ${role.num}`}
                >
                  {role.num}
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Work;
