import React, { useState, useEffect, useRef, useCallback } from 'react';
import LightboxModal from './LightboxModal';
import { full, mid } from '../images';
import './Orbit.css';

const DEG = Math.PI / 180;

/**
 * Portraits orbiting a centre point. Drag, scroll, use the arrows or click a
 * portrait to bring it to the front; click the front one to see it full screen.
 */
const Orbit = ({ id, title, subtitle, images, altPrefix }) => {
  const n = images.length;
  const step = 360 / n;
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(null);
  const s = useRef({ angle: 0, vel: 0, target: null, drag: false, hover: false, paused: false, moved: 0, active: 0, w: 0, r: 0, h: 0 });
  const reduced = useRef(false);

  useEffect(() => { s.current.paused = open !== null; }, [open]);

  useEffect(() => {
    const st = s.current;
    const stage = stageRef.current;
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const measure = () => {
      const W = stage.clientWidth;
      const small = W < 700;
      st.w = small ? W * 0.46 : Math.min(210, W * 0.17);
      st.h = st.w * 1.3;
      st.r = small ? W * 0.5 : Math.min(W * 0.4, st.w * 2.7);
      stage.style.setProperty('--w', `${st.w}px`);
      stage.style.setProperty('--r', `${st.r}px`);
    };
    measure();
    window.addEventListener('resize', measure);

    const place = () => {
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const t = (i * step - st.angle) * DEG;
        const depth = (Math.cos(t) + 1) / 2;            // 1 in front, 0 at the back
        const x = Math.sin(t) * st.r;
        const y = (1 - depth) * -st.h * 0.5;           // far side rides higher: an ellipse seen from above
        const z = Math.cos(t) * st.r * 0.4;
        const scale = 0.55 + 0.45 * depth;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) scale(${scale.toFixed(3)})`;
        el.style.opacity = (0.3 + 0.7 * depth).toFixed(3);
        el.style.zIndex = Math.round(depth * 100);
        el.style.pointerEvents = depth > 0.4 ? 'auto' : 'none';
      });
      const a = ((Math.round(st.angle / step) % n) + n) % n;
      if (a !== st.active) { st.active = a; setActive(a); }
    };

    let raf, last = performance.now();
    const tick = (now) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      if (!st.drag && !st.paused) {
        if (st.target !== null) {
          st.angle += (st.target - st.angle) * Math.min(1, dt * 8);
          if (Math.abs(st.target - st.angle) < 0.05) { st.angle = st.target; st.target = null; }
        } else if (Math.abs(st.vel) > 2) {
          st.angle += st.vel * dt;
          st.vel *= Math.pow(0.04, dt);
          if (Math.abs(st.vel) <= 2) { st.vel = 0; st.target = Math.round(st.angle / step) * step; }
        } else if (!st.hover && !reduced.current) {
          st.angle += dt * 7;                              // slow idle drift
        }
      }
      place();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Pointer drag
    let lastX = 0, lastT = 0;
    const down = (e) => {
      st.drag = true; st.moved = 0; st.target = null; st.vel = 0;
      lastX = e.clientX; lastT = e.timeStamp;
    };
    const move = (e) => {
      if (!st.drag) return;
      const dx = e.clientX - lastX;
      const dt = Math.max(e.timeStamp - lastT, 1);
      st.moved += Math.abs(dx);
      const dAngle = -dx * 0.32;
      st.angle += dAngle;
      st.vel = (dAngle / dt) * 1000 * 0.6 + st.vel * 0.4;
      lastX = e.clientX; lastT = e.timeStamp;
    };
    const up = () => {
      if (!st.drag) return;
      st.drag = false;
      if (Math.abs(st.vel) <= 2) st.target = Math.round(st.angle / step) * step;
    };
    const wheel = (e) => {
      e.preventDefault();
      st.target = null;
      st.angle += (e.deltaX || e.deltaY) * 0.12;
      st.vel = 0;
      clearTimeout(st.wheelT);
      st.wheelT = setTimeout(() => { st.target = Math.round(st.angle / step) * step; }, 140);
    };
    stage.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    stage.addEventListener('wheel', wheel, { passive: false });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(st.wheelT);
      window.removeEventListener('resize', measure);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      stage.removeEventListener('wheel', wheel);
      stage.removeEventListener('pointerdown', down);
    };
  }, [n, step]);

  // Nearest equivalent angle so the ring takes the short way round
  const bringToFront = useCallback((i) => {
    const st = s.current;
    const base = Math.round(st.angle / step);
    let k = i - (((base % n) + n) % n);
    if (k > n / 2) k -= n;
    if (k < -n / 2) k += n;
    st.vel = 0;
    st.target = (base + k) * step;
  }, [n, step]);

  const turn = (dir) => bringToFront((((active + dir) % n) + n) % n);

  useEffect(() => {
    const onKey = (e) => {
      if (open !== null) return;
      if (e.key === 'ArrowRight') turn(1);
      if (e.key === 'ArrowLeft') turn(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const onCardClick = (i) => {
    if (s.current.moved > 6) return;                      // it was a drag
    if (i === active) setOpen(i); else bringToFront(i);
  };

  return (
    <section id={id} className="page orbit-page">
      <div className="page-head fade-up">
        <h2 className="page-title">{title}</h2>
        <p className="page-note">{subtitle}</p>
      </div>

      <div
        className="orbit fade-up"
        ref={stageRef}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') s.current.hover = true; }}
        onPointerLeave={() => { s.current.hover = false; }}
      >
        <div className="orbit-track" aria-hidden="true"><i /><i /></div>
        <div className="orbit-glow" aria-hidden="true" />

        {images.map((img, i) => (
          <button
            type="button"
            key={img.src}
            ref={(el) => (cardRefs.current[i] = el)}
            className={`orbit-card ${i === active ? 'front' : ''}`}
            onClick={() => onCardClick(i)}
            onDragStart={(e) => e.preventDefault()}
            aria-label={i === active ? `Open ${altPrefix} ${i + 1} full screen` : `Bring ${altPrefix} ${i + 1} to the front`}
          >
            <img src={mid(img.src)} alt={`${altPrefix} ${i + 1}`} draggable="false" decoding="async" />
          </button>
        ))}
      </div>

      <div className="orbit-controls">
        <button type="button" onClick={() => turn(-1)} aria-label="Previous portrait">←</button>
        <span>{String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
        <button type="button" onClick={() => turn(1)} aria-label="Next portrait">→</button>
      </div>
      <p className="orbit-hint">Drag to spin · click to bring forward</p>

      <LightboxModal
        isOpen={open !== null}
        images={images.map((img) => ({ ...img, src: full(img.src) }))}
        currentIndex={open ?? 0}
        onClose={() => setOpen(null)}
        onNavigate={(i) => { setOpen(i); bringToFront(i); }}
      />
    </section>
  );
};

export default Orbit;
