import React, { useEffect, useState } from 'react';

const palettes = [['ocean', 'Ocean', '#06303f'], ['emerald', 'Emerald', '#0b2b24'], ['midnight', 'Midnight', '#0c1530'], ['plum', 'Plum', '#2a1138']];

export function PalettePicker() {
  const [palette, setPalette] = useState(() => {
    try { const saved = localStorage.getItem('palette-v4'); if (palettes.some(p => p[0] === saved)) return saved; } catch {}
    return 'ocean';
  });
  useEffect(() => {
    document.documentElement.dataset.palette = palette;
    try { localStorage.setItem('palette-v4', palette); } catch {}
  }, [palette]);
  return (
    <div className="palette" role="group" aria-label="Site colour">
      {palettes.map(([id, name, colour]) => (
        <button key={id} type="button" title={name} aria-label={`${name} colour`} aria-pressed={palette === id}
          style={{ background: colour }} onClick={() => setPalette(id)} />
      ))}
    </div>
  );
}

export function Cube({ className }) {
  return <span className={`cube ${className}`} aria-hidden="true"><div><i/><i/><i/><i/><i/><i/></div></span>;
}

// Cards lean toward the mouse. Skipped on touch screens and when motion is reduced.
export function useTilt() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const cards = document.querySelectorAll('.photo-product-card, .use-card, .detail-card');
    const move = e => {
      const card = e.currentTarget, box = card.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width - 0.5, y = (e.clientY - box.top) / box.height - 0.5;
      card.style.transition = 'transform .1s linear';
      card.style.transform = `perspective(900px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg) translateY(-8px)`;
    };
    const leave = e => { e.currentTarget.style.transition = ''; e.currentTarget.style.transform = ''; };
    cards.forEach(c => { c.addEventListener('pointermove', move); c.addEventListener('pointerleave', leave); });
    return () => cards.forEach(c => { c.removeEventListener('pointermove', move); c.removeEventListener('pointerleave', leave); });
  }, []);
}
