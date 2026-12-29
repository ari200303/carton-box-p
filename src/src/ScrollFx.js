import { useEffect } from 'react';

// Scroll effects: progress line, compact header and a gentle drift on the hero photo.
export default function useScrollFx() {
  useEffect(() => {
    const root = document.documentElement;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    function update() {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty('--progress', max > 0 ? Math.min(1, window.scrollY / max) : 0);
      root.style.setProperty('--drift', still.matches ? '0px' : `${Math.min(window.scrollY, 700) * 0.08}px`);
      root.classList.toggle('scrolled', window.scrollY > 40);
      root.classList.toggle('at-top', window.scrollY < 200);
      const form = document.getElementById('contact').getBoundingClientRect();
      root.classList.toggle('at-form', form.top < window.innerHeight * 0.7 && form.bottom > window.innerHeight * 0.3);
      // White menu text while a dark section is behind the header
      const dark = [...document.querySelectorAll('.hero, .value-strip, .studio, .materials-hero, .dispatch, .helper, .contact, .footer')]
        .some(el => { const r = el.getBoundingClientRect(); return r.top <= 45 && r.bottom > 45; });
      root.classList.toggle('nav-dark', dark);
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);
}
