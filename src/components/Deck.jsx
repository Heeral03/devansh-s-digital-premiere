import React, { useState, useEffect, useRef, useCallback } from 'react';
import LightboxModal from './LightboxModal';
import { full, mid } from '../images';
import './Orbit.css';
import './Deck.css';

const VISIBLE = 5;
const scatter = (i) => ({
  x: ((i * 53) % 9 - 4) * 9,
  y: ((i * 31) % 7 - 3) * 6,
  r: ((i * 37) % 11 - 5) * 1.3,
});

/** A pile of prints. Fling the top one away (drag, swipe, arrows); click it to see it large. */
const Deck = ({ id, title, subtitle, images, altPrefix }) => {
  const n = images.length;
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(null);
  const topRef = useRef(null);
  const busy = useRef(false);
  const drag = useRef(null);

  const next = useCallback(() => {
    const el = topRef.current;
    if (busy.current || !el) return;
    busy.current = true;
    const dir = el.dataset.dir === '-1' ? -1 : 1;
    el.style.transition = 'transform 0.42s cubic-bezier(0.5, 0, 0.8, 0.4), opacity 0.42s';
    el.style.transform = `translate(calc(-50% + ${dir * 1300}px), calc(-50% - 80px)) rotate(${dir * 38}deg)`;
    el.style.opacity = '0';
    setTimeout(() => { setIndex((i) => (i + 1) % n); busy.current = false; }, 360);
  }, [n]);

  const prev = useCallback(() => {
    if (busy.current) return;
    setIndex((i) => (i - 1 + n) % n);
  }, [n]);

  useEffect(() => {
    const onKey = (e) => {
      if (open !== null) return;
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, open]);

  const down = (e) => {
    if (busy.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0, vx: 0, moved: 0 };
    e.currentTarget.style.transition = 'none';
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    d.vx = (dx - d.dx) / Math.max(e.timeStamp - d.t, 1);
    d.dx = dx; d.t = e.timeStamp; d.moved = Math.max(d.moved, Math.abs(dx) + Math.abs(dy));
    e.currentTarget.dataset.dir = dx < 0 ? '-1' : '1';
    e.currentTarget.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy * 0.4}px)) rotate(${dx * 0.06}deg)`;
  };
  const up = (e) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const el = e.currentTarget;
    if (d.moved < 6) { el.style.transition = ''; el.style.transform = ''; setOpen(index); return; }
    if (Math.abs(d.dx) > 110 || Math.abs(d.vx) > 0.6) next();
    else { el.style.transition = ''; el.style.transform = ''; }
  };

  const cards = Array.from({ length: Math.min(VISIBLE, n) }, (_, o) => (index + o) % n);

  return (
    <section id={id} className="page deck-page">
      <div className="page-head fade-up">
        <h2 className="page-title">{title}</h2>
        <p className="page-note">{subtitle}</p>
      </div>

      <div className="deck fade-up">
        {cards.map((imgIndex, o) => {
          const sc = scatter(imgIndex);
          const isTop = o === 0;
          return (
            <figure
              key={imgIndex}
              ref={isTop ? topRef : null}
              className={`deck-card ${isTop ? 'top' : ''}`}
              style={{
                '--x': `${o === 0 ? 0 : sc.x}px`,
                '--y': `${o === 0 ? 0 : sc.y - o * 4}px`,
                '--r': `${o === 0 ? sc.r / 3 : sc.r}deg`,
                '--s': 1 - o * 0.04,
                '--dim': o * 0.16,
                zIndex: VISIBLE - o,
              }}
              onPointerDown={isTop ? down : undefined}
              onPointerMove={isTop ? move : undefined}
              onPointerUp={isTop ? up : undefined}
              onPointerCancel={isTop ? up : undefined}
            >
              <img src={mid(images[imgIndex].src)} alt={`${altPrefix} ${imgIndex + 1}`} draggable="false" />
              <figcaption>No. {String(imgIndex + 1).padStart(2, '0')}</figcaption>
            </figure>
          );
        })}
      </div>

      <div className="orbit-controls">
        <button type="button" onClick={prev} aria-label="Previous photo">←</button>
        <span>{String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
        <button type="button" onClick={next} aria-label="Next photo">→</button>
      </div>
      <p className="orbit-hint">Fling a print away · click one to enlarge</p>

      <LightboxModal
        isOpen={open !== null}
        images={images.map((img) => ({ ...img, src: full(img.src) }))}
        currentIndex={open ?? 0}
        onClose={() => setOpen(null)}
        onNavigate={(i) => { setOpen(i); setIndex(i); }}
      />
    </section>
  );
};

export default Deck;
