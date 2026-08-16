import React, { useState } from 'react';
import LightboxModal from './LightboxModal';
import './Headshots.css';

const Headshots = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const headshots = [
    { src: '/devansh/Headshots/FK003970.JPG' },
    { src: '/devansh/Headshots/1000082892.jpg' },
    { src: '/devansh/Headshots/IMG_3527.JPG' },
    { src: '/devansh/Headshots/IMG_3567.JPG' },
    { src: '/devansh/Headshots/97B90BB3-6ED8-4544-8F15-57A76DCD275A_1_105_c.jpeg' },
    { src: '/devansh/Headshots/Trek2.jpeg' },
    { src: '/devansh/Headshots/Viva1.jpeg' },
    { src: '/devansh/Headshots/Plinth1.jpeg' },
    { src: '/devansh/Headshots/Trek.jpeg' },
    { src: '/devansh/Headshots/FK004457.JPG' },
    { src: '/devansh/Headshots/1e1f072a-346a-4e17-804d-1a6880ccd9c9.jpeg' },
    { src: '/devansh/Headshots/hero.jpeg' }
  ];

  const openLightbox = (index) => {
    setCurrentImgIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="headshots" className="section headshots-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header fade-up">
          <h2 className="section-title">THE PORTRAITS</h2>
          <p className="section-subtitle">
            A face is a canvas. It is the first point of truth between the character and the audience.
          </p>
        </div>

        {/* Aspect-Preserving Masonry Grid (Zero Cropping) */}
        <div className="portrait-masonry-container">
          {headshots.map((item, idx) => (
            <div 
              key={idx}
              className="portrait-masonry-card fade-up"
              onClick={() => openLightbox(idx)}
              style={{ animationDelay: `${(idx % 3) * 0.08}s` }}
            >
              <div className="portrait-card-frame">
                <img src={item.src} alt={`Devansh Portrait ${idx + 1}`} loading="lazy" />
                <div className="portrait-hover-glow"></div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Viewport-fixed Lightbox Portal */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={headshots}
        currentIndex={currentImgIndex}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIdx) => setCurrentImgIndex(newIdx)}
      />
    </section>
  );
};

export default Headshots;
