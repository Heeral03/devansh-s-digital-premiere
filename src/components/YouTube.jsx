import React, { useState } from 'react';
import './YouTube.css';

/**
 * Shows only the thumbnail until clicked: the YouTube player is several
 * hundred KB of scripts, too slow to load just for opening a section.
 * Give it a `key` per video so switching videos resets it.
 */
const YouTube = ({ id, title }) => {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="yt-player"
        src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button type="button" className="yt-poster" onClick={() => setPlaying(true)} aria-label={`Play ${title}`}>
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" />
      <span className="yt-play" aria-hidden="true">▶</span>
    </button>
  );
};

export default YouTube;
