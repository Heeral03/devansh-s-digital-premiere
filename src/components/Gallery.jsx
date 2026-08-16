import React, { useState } from 'react';
import LightboxModal from './LightboxModal';
import './Gallery.css';

const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const images = [
    "1000065356.JPG", "1000065357.JPG", "1000065364.JPG", "1000088571.JPG", 
    "1000088574.JPG", "1000088577.JPG", "1000096028.JPG", "1000096029.JPG", 
    "1000096032.JPG", "1000108495.JPG", "1000108496.JPG", "1000108500.JPG", 
    "1000108502.JPG", "1000113353.JPG", "1000113429.JPG", "696f723a-e2bc-4342-a49d-574fe11700fb.jpg",
    "Copy of DSC03240.JPEG", "Copy of DSC09648.JPEG", "Copy of DSC09861.JPEG", "Copy of DSC_0371.JPEG", 
    "Copy of DSC_0886.JPEG", "Copy of DSC_0897.JPEG", "Copy of DSC_0898.JPEG", "Copy of DSC_0948.JPEG", 
    "Copy of DSC_0953.JPEG", "IMG_4937.JPEG", "IMG_4944.JPEG", "IMG_4956.JPEG", 
    "IMG_5156.JPEG", "IMG_5168.JPEG", "IMG_5218.jpg", "IMG_6385.jpg"
  ];

  const lightboxImages = images.map(src => ({
    src: `/devansh/Act_Pictures/${src}`
  }));

  const openLightbox = (index) => {
    setCurrentImgIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="gallery" className="section gallery-section bg-secondary">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header fade-up">
          <h2 className="section-title">THE ARCHIVE</h2>
          <p className="section-subtitle">
            A comprehensive exhibition of instances, raw emotions, and pure reactions.
          </p>
        </div>

        {/* Aspect-Preserving Column Masonry Grid (Zero Cropping) */}
        <div className="archive-masonry-container">
          {images.map((src, idx) => (
            <div 
              key={idx}
              className="archive-masonry-card fade-up"
              onClick={() => openLightbox(idx)}
              style={{ animationDelay: `${(idx % 3) * 0.06}s` }}
            >
              <div className="archive-card-frame">
                <img src={`/devansh/Act_Pictures/${src}`} alt={`Archive image ${idx + 1}`} loading="lazy" />
                <div className="archive-hover-glow"></div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Viewport-fixed Lightbox Portal */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={lightboxImages}
        currentIndex={currentImgIndex}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIdx) => setCurrentImgIndex(newIdx)}
      />
    </section>
  );
};

export default Gallery;
