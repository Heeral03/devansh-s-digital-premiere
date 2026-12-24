import { useEffect } from 'react';
import './Spotlight.css';

/** A thin trailing ring that follow the mouse. Mouse devices only. */
const Spotlight = () => {
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || still) return;

    const ring = document.createElement('div');
    ring.className = 'stage-ring';
    document.body.append(ring);

    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0;
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.style.transform = `translate3d(${rx - 16}px, ${ry - 16}px, 0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      ring.style.opacity = 1;
      ring.classList.toggle('hot', !!e.target.closest('a, button, [role="tab"]'));
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => { ring.style.opacity = 0; };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      ring.remove();
    };
  }, []);
  return null;
};

export default Spotlight;
