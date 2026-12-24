import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import LightboxModal from './LightboxModal';
import InstagramReel from './InstagramReel';
import './About.css';
import { full } from '../images';

const workshopPhotos = [
  { id: 'saurabh', type: 'portrait', src: '/devansh/ActorsTruth/Saurabh.jpeg' },
  { id: 'mentor', type: 'portrait', src: '/devansh/ActorsTruth/Mentor.jpeg' },
  { id: 'group', type: 'landscape', src: '/devansh/ActorsTruth/Group.jpeg' },
  { id: 'group2', type: 'landscape', src: '/devansh/ActorsTruth/Group2.jpeg' },
  { id: 'fancydress', type: 'landscape', src: '/devansh/ActorsTruth/FancyDress.jpeg' }
];

const mainBioPhoto = {
  id: 'main-bio',
  src: '/devansh/Headshots/FK004457.JPG'
};

const ROT = ['-5deg', '3deg', '-2deg', '5deg', '-4deg'];
const DY = ['0px', '22px', '-10px', '16px', '4px'];

const allAboutPhotos = [mainBioPhoto, ...workshopPhotos];

const About = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [showIntroVideo, setShowIntroVideo] = useState(false);

  // The portrait drifts against the mouse
  useEffect(() => {
    const el = document.querySelector('.about-hero');
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    const move = (e) => {
      el.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3));
      el.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3));
    };
    el.addEventListener('pointermove', move, { passive: true });
    return () => el.removeEventListener('pointermove', move);
  }, []);

  const openLightboxForPhoto = (photoObj) => {
    const idx = allAboutPhotos.findIndex((p) => p.id === photoObj.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
    setLightboxOpen(true);
  };

  return (
    <section id="about" className="about-section">
      <div className="about-page">

        <div className="about-hero">
          <button
            type="button"
            className="about-photo bleed fade-up"
            aria-label="Enlarge portrait of Devansh Pareek"
            onClick={() => openLightboxForPhoto(mainBioPhoto)}
          >
            <img src={full(mainBioPhoto.src)} alt="Devansh Pareek" />
          </button>

          <div className="about-copy fade-up" style={{ animationDelay: '0.08s' }}>
           
            <h2 className="page-title">About me.</h2>
            <p className="about-lede" aria-label="Driven by absolute surrender to the craft.">
              {'Driven by absolute surrender to the craft.'.split(' ').map((w, i) => (
                <span key={i} aria-hidden="true" style={{ animationDelay: `${0.25 + i * 0.12}s` }}>{w}{' '}</span>
              ))}
            </p>
            <div className="about-body-text">
              <p>
                I am an actor driven by absolute surrender to the craft—whether embodying complex dramatic roles or leading raw ensemble performances.
              </p>
              
            </div>


            <button type="button" onClick={() => setShowIntroVideo(true)} className="intro-video-btn">
              <span aria-hidden="true">▶</span> Watch introduction video
            </button>
          </div>
        </div>

        <div className="latest fade-up">
          <div className="latest-main">
            <span className="about-kicker">Latest</span>
            <h3 className="training-title">First round, cleared.</h3>
            <p className="latest-lead">
              I have cleared the first screening round of the <strong>Juilliard MFA</strong>.
            </p>
            <p className="latest-note">
              I also create content on Instagram,{' '}
              <a href="https://www.instagram.com/pareekshares_/" target="_blank" rel="noreferrer">@pareekshares_ ↗</a>
            </p>
            <InstagramReel permalink="https://www.instagram.com/reel/DgLLljKTeze/" />
          </div>

          <div className="collage">
            <figure className="postcard">
              <img src={full('/devansh/About/juilliard.png')} alt="The Juilliard School building at dusk, New York" />
            </figure>
            <figure className="print">
              <img src={full('/devansh/About/devansh.png')} alt="Devansh Pareek" />
            </figure>
            <svg className="stamp" viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="stampRing" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
              </defs>
              <circle cx="60" cy="60" r="57" className="stamp-disc" />
              <circle cx="60" cy="60" r="55" className="stamp-line" />
              <text className="stamp-text">
                <textPath href="#stampRing" textLength="262" lengthAdjust="spacing">JUILLIARD MFA · ROUND ONE ·</textPath>
              </text>
              <path d="M46 61 l10 10 l19 -22" className="stamp-check" />
            </svg>
          </div>
        </div>

        <div className="training fade-up">
          <div className="training-text">
          
            <h3 className="training-title">The Actor’s Truth Workshop</h3>
            <p className="training-desc">
              I recently attended the intensive acting workshop by <strong>The Actor’s Truth</strong>, led by mentor <strong>Saurabh Sachdeva</strong>—focused on breaking inhibitions, discovering raw emotional truthfulness, and mastering character embodiment.
            </p>
          </div>

          <div className="bento">
            {workshopPhotos.map((photo, i) => (
              <button
                type="button"
                key={photo.id}
                className={`bento-item bento-${photo.id}`}
                style={{ '--rot': ROT[i], '--dy': DY[i] }}
                aria-label="Enlarge workshop photo"
                onClick={() => openLightboxForPhoto(photo)}
              >
                <img src={full(photo.src)} alt="The Actor’s Truth workshop" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Viewport-Fixed Reusable Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={allAboutPhotos.map((p) => ({ ...p, src: full(p.src) }))}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />

      {/* Viewport-Fixed Introduction Video Modal Portal */}
      {showIntroVideo && ReactDOM.createPortal(
        <div className="workshop-modal-backdrop" onClick={() => setShowIntroVideo(false)}>
          <div className="intro-video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button type="button" aria-label="Close video" className="workshop-modal-close" onClick={() => setShowIntroVideo(false)}>
              ✕
            </button>
            <div className="modal-video-wrapper">
              <iframe
                src="https://www.youtube.com/embed/AKUaGAfUoHk?autoplay=1"
                title="Devansh Pareek Introduction Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};

export default About;
