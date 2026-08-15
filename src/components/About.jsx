import React, { useState } from 'react';
import './About.css';

const workshopPhotos = [
  { id: 'saurabh', type: 'portrait', src: '/devansh/ActorsTruth/Saurabh.jpeg', alt: 'Actor\'s Truth Workshop with Saurabh Sachdeva' },
  { id: 'mentor', type: 'portrait', src: '/devansh/ActorsTruth/Mentor.jpeg', alt: 'Actor\'s Truth Workshop Session' },
  { id: 'group', type: 'landscape', src: '/devansh/ActorsTruth/Group.jpeg', alt: 'Actor\'s Truth Workshop Group' },
  { id: 'group2', type: 'landscape', src: '/devansh/ActorsTruth/Group2.jpeg', alt: 'Actor\'s Truth Workshop Exercises' },
  { id: 'fancydress', type: 'landscape', src: '/devansh/ActorsTruth/FancyDress.jpeg', alt: 'Actor\'s Truth Character Exploration' }
];

const About = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [showIntroVideo, setShowIntroVideo] = useState(false);

  return (
    <section id="about" className="section bg-secondary">
      <div className="container">

        <div className="about-grid">
          <div className="about-image-col fade-up">
            <img
              src="/devansh/Headshots/FK004457.JPG"
              alt="Devansh Portrait"
              className="about-image"
            />
          </div>

          <div className="about-text-col fade-up" style={{ transitionDelay: '0.2s' }}>
            <h2 className="section-title">
              About Me
            </h2>

            <div className="about-body">
              <p>
                I am an actor driven by absolute surrender to the craft—whether embodying complex dramatic roles or leading raw ensemble performances.
              </p>
              <p>
                As Coordinator of <strong>Rendition</strong> (my college's premier acting club), I focus on shaping powerful narratives, directing energy, and pushing creative boundaries.
              </p>

              <div className="about-actions">
                <button 
                  onClick={() => setShowIntroVideo(true)} 
                  className="btn btn-primary intro-video-btn"
                >
                  ▶ Watch Introduction Video
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Unlabeled Photo Collage Section */}
        <div className="actors-truth-section fade-up">
          <div className="actors-truth-header">
            <span className="actors-truth-badge">TRAINING</span>
            <h3 className="actors-truth-title">
              The Actor's Truth Workshop
            </h3>
            <p className="actors-truth-desc">
              I recently attended the intensive acting workshop by <strong>The Actor's Truth</strong>, led by mentor <strong>Saurabh Sachdeva</strong>—focused on breaking inhibitions, discovering raw emotional truthfulness, and mastering character embodiment.
            </p>
          </div>

          {/* Seamless Aspect-Ratio Aware Photo Collage */}
          <div className="workshop-collage-grid">
            {workshopPhotos.map((photo) => (
              <div 
                key={photo.id} 
                className={`collage-item type-${photo.type} item-${photo.id}`}
                onClick={() => setSelectedImage(photo)}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <div className="collage-overlay">
                  <span>🔍 View</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Image Lightbox Modal */}
      {selectedImage && (
        <div className="workshop-modal-backdrop" onClick={() => setSelectedImage(null)}>
          <div className="workshop-modal-content collage-modal" onClick={(e) => e.stopPropagation()}>
            <button className="workshop-modal-close" onClick={() => setSelectedImage(null)}>
              ✕
            </button>
            <div className="modal-img-container">
              <img src={selectedImage.src} alt={selectedImage.alt} className="workshop-modal-img" />
            </div>
          </div>
        </div>
      )}

      {/* Introduction Video Modal */}
      {showIntroVideo && (
        <div className="workshop-modal-backdrop" onClick={() => setShowIntroVideo(false)}>
          <div className="intro-video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="workshop-modal-close" onClick={() => setShowIntroVideo(false)}>
              ✕
            </button>
            <div className="modal-video-wrapper">
              <iframe
                src="https://www.youtube.com/embed/JNMSnsb30Q4?autoplay=1"
                title="Devansh Pareek Introduction Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default About;
