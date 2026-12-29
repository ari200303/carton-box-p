import React, { useEffect, useState } from 'react';

// Phones get the smaller copies of the photos.
const small = window.matchMedia('(max-width: 720px)').matches ? '-sm' : '';

// Backgrounds behind the home page. They change every few seconds; add or remove entries here.
const shade = 'linear-gradient(90deg,#050d0bf2 0%,#050d0bcc 50%,#050d0b80 100%)';
const scenes = [
  { name: 'Ocean studio', image: 'radial-gradient(ellipse at 75% 40%,#1596ad 0,#06303f 55%,#031b24 100%)' },
  { name: 'Emerald studio', image: 'radial-gradient(ellipse at 75% 40%,#1f8a67 0,#0b2b24 55%,#061a15 100%)' },
  { name: 'Factory floor', image: `${shade},url(/images/factory${small}.webp)` },
  { name: 'Midnight blue', image: 'radial-gradient(ellipse at 75% 40%,#3c5cc4 0,#0c1530 55%,#060b1c 100%)' },
  { name: 'Warehouse', image: `${shade},url(/images/dispatch${small}.webp)` },
  { name: 'Royal plum', image: 'radial-gradient(ellipse at 75% 40%,#9b3fae 0,#2a1138 55%,#160720 100%)' },
];

export default function HeroBackground() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [seen, setSeen] = useState([0]);
  useEffect(() => { setSeen(s => s.includes(active) ? s : [...s, active]); }, [active]);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setActive(a => (a + 1) % scenes.length), 6000);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <>
      <div className="hero-scenes" aria-hidden="true">
        {scenes.map((s, i) => <div key={s.name} className={i === active ? 'on' : ''} style={{ backgroundImage: seen.includes(i) || i === active ? s.image : 'none' }} />)}
      </div>
      <div className="hero-picker container" role="group" aria-label="Home page background">
        {scenes.map((s, i) => (
          <button key={s.name} type="button" aria-label={s.name} title={s.name} aria-pressed={i === active}
            onClick={() => { setActive(i); setPlaying(false); }}><i /></button>
        ))}
      </div>
    </>
  );
}
