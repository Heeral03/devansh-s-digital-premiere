import React, { useState, useEffect } from 'react';

const SCRIPT = 'https://www.instagram.com/embed.js';

/**
 * A reel that costs nothing until clicked: Instagram's embed script is heavy,
 * so it is only fetched when someone presses play.
 */
const InstagramReel = ({ permalink }) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) return;
    if (window.instgrm) {
      window.instgrm.Embeds.process();
    } else if (!document.querySelector(`script[src="${SCRIPT}"]`)) {
      const s = document.createElement('script');
      s.src = SCRIPT;
      s.async = true;
      document.body.appendChild(s);
    }
  }, [loaded]);

  if (loaded) {
    return (
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={permalink}
        data-instgrm-version="14"
        style={{ background: '#fff', border: 0, margin: 0, maxWidth: 540, minWidth: 280, width: '100%' }}
      >
        <a href={permalink} target="_blank" rel="noreferrer">View this reel on Instagram</a>
      </blockquote>
    );
  }

  return (
    <button type="button" className="intro-video-btn" onClick={() => setLoaded(true)}>
      <span aria-hidden="true">▶</span> Watch the latest reel
    </button>
  );
};

export default InstagramReel;
