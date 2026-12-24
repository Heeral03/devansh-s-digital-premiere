import React from 'react';
import Orbit from './Orbit';

const headshots = [
  '/devansh/Headshots/FK003970.JPG',
  '/devansh/Headshots/1000082892.jpg',
  '/devansh/Headshots/IMG_3527.JPG',
  '/devansh/Headshots/IMG_3567.JPG',
  '/devansh/Headshots/97B90BB3-6ED8-4544-8F15-57A76DCD275A_1_105_c.jpeg',
  '/devansh/Headshots/Trek2.jpeg',
  '/devansh/Headshots/Viva1.jpeg',
  '/devansh/Headshots/Plinth1.jpeg',
  '/devansh/Headshots/Trek.jpeg',
  '/devansh/Headshots/FK004457.JPG',
  '/devansh/Headshots/1e1f072a-346a-4e17-804d-1a6880ccd9c9.jpeg',
  '/devansh/Headshots/hero.jpeg'
].map((src) => ({ src }));

const Headshots = () => (
  <Orbit
    id="headshots"
    title="The Portraits"
    subtitle="A face is a canvas — the first point of truth between character and audience."
    images={headshots}
    altPrefix="Devansh portrait"
  />
);

export default Headshots;
