import React, { useState, useEffect, useRef } from 'react';
import YouTube from './YouTube';
import './FilmsReels.css';

/** One large player with a row of posters under it. Give it a `key` per list. */
const Showcase = ({ videos, label = 'Scene', variant = 'film' }) => {
  const [index, setIndex] = useState(0);
  const reelRef = useRef(null);
  const video = videos[index];

  // Slide the strip so the chosen poster sits in the middle
  useEffect(() => {
    const reel = reelRef.current;
    const item = reel && reel.children[index];
    if (item) reel.scrollTo({ left: item.offsetLeft - reel.clientWidth / 2 + item.offsetWidth / 2, behavior: 'smooth' });
  }, [index]);

  return (
    <div className={`showcase ${variant} fade-up`}>
      <div className="showcase-screen">
        <YouTube key={video.ytId} id={video.ytId} title={video.title} />
      </div>

      <div className="showcase-now">
        <div className="showcase-info">
          <div className="slate" key={video.ytId} aria-hidden="true">
            <i className="slate-arm" />
            <b>{label} {String(index + 1).padStart(2, '0')}</b>
            <span>Take 1</span>
          </div>
          <h3 className="showcase-title">{video.title}</h3>
        </div>
        {video.desc && <p className="showcase-desc">{video.desc}</p>}
      </div>

      <ul className="showcase-reel" ref={reelRef}>
        {videos.map((v, i) => (
          <li key={v.ytId}>
            <button
              type="button"
              data-tilt
              className={`showcase-poster ${i === index ? 'active' : ''}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <img src={`https://i.ytimg.com/vi/${v.ytId}/mqdefault.jpg`} alt="" loading="lazy" />
              <em>{label} {String(i + 1).padStart(2, '0')}</em>
              <span>{v.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Showcase;
