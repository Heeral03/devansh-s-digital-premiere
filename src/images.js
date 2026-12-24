// Web-sized copies of the originals, made by scripts/optimize-images.py
const variant = (size) => (src) =>
  src.replace('/devansh/', `/img/${size}/`).replace(/\.(jpe?g|png)$/i, '.webp');

export const mid = variant('mid');
export const full = variant('full');
export const thumb = variant('thumb');
