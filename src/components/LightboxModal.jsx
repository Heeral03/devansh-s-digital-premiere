import React, { useEffect, useState, useCallback } from 'react';
import ReactDOM from 'react-dom';
import './LightboxModal.css';

const LightboxModal = ({ isOpen, images = [], currentIndex = 0, onClose, onNavigate }) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  const currentItem = typeof images[currentIndex] === 'string' 
    ? { src: images[currentIndex] } 
    : images[currentIndex] || {};

  const total = images.length;

  const handlePrev = useCallback((e) => {
    if (e) e.stopPropagation();
    setIsZoomed(false);
    if (onNavigate && total > 0) {
      onNavigate((currentIndex - 1 + total) % total);
    }
  }, [currentIndex, total, onNavigate]);

  const handleNext = useCallback((e) => {
    if (e) e.stopPropagation();
    setIsZoomed(false);
    if (onNavigate && total > 0) {
      onNavigate((currentIndex + 1) % total);
    }
  }, [currentIndex, total, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    // Prevent background body scroll when lightbox is open
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || !currentItem.src) return null;

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartX - touchEndX;

    if (diffX > 50) {
      handleNext();
    } else if (diffX < -50) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  const modalContent = (
    <div 
      className="lightbox-portal-overlay"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Image Lightbox Preview"
    >
      {/* Top Header Bar */}
      <div className="lightbox-portal-header" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-meta">
          <span className="lightbox-count">{String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
          {currentItem.category && <span className="lightbox-tag">{currentItem.category}</span>}
          {currentItem.title && <span className="lightbox-title">{currentItem.title}</span>}
        </div>
        
        <button 
          className="lightbox-portal-close" 
          onClick={onClose}
          aria-label="Close Lightbox"
        >
          <span>CLOSE</span> [X]
        </button>
      </div>

      {/* Navigation Controls */}
      {total > 1 && (
        <>
          <button 
            className="lightbox-nav-btn prev-btn"
            onClick={handlePrev}
            aria-label="Previous Image"
          >
            &#8592;
          </button>
          <button 
            className="lightbox-nav-btn next-btn"
            onClick={handleNext}
            aria-label="Next Image"
          >
            &#8594;
          </button>
        </>
      )}

      {/* Main Image Stage */}
      <div className="lightbox-portal-stage" onClick={(e) => e.stopPropagation()}>
        <div className={`lightbox-image-wrapper ${isZoomed ? 'zoomed' : ''}`}>
          <img 
            src={currentItem.src} 
            alt={currentItem.title || `Gallery view ${currentIndex + 1}`}
            className="lightbox-portal-img"
            onClick={() => setIsZoomed(!isZoomed)}
            title="Click to toggle zoom"
          />
        </div>
        {currentItem.caption && (
          <p className="lightbox-caption">{currentItem.caption}</p>
        )}
      </div>

      {/* Bottom Hint */}
      <div className="lightbox-portal-footer" onClick={(e) => e.stopPropagation()}>
        <span className="lightbox-hint">Use &#8592; &#8594; keys to navigate • Esc to close • Click image to zoom</span>
      </div>
    </div>
  );

  return ReactDOM.createPortal(modalContent, document.body);
};

export default LightboxModal;
