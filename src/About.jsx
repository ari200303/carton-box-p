import React from 'react';
import useReveal from './useReveal';
import Board3D from './Board3D';

export default function About() {
  const [ref, seen] = useReveal();
  function tilt(e) {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * 22}deg`);
    e.currentTarget.style.setProperty('--rx', `${-((e.clientY - box.top) / box.height - 0.5) * 16}deg`);
  }
  function rest(e) { e.currentTarget.style.removeProperty('--ry'); e.currentTarget.style.removeProperty('--rx'); }

  return (
    <section className={seen ? 'story in' : 'story'} id="about" ref={ref}>
      <div className="container story-grid">
        <div className="story-scene" onPointerMove={tilt} onPointerLeave={rest}>
          <div className="story-card">
            <div className="story-back" />
            <img src="/images/factory.webp" srcSet="/images/factory-sm.webp 720w, /images/factory.webp 1200w" sizes="(max-width: 860px) 100vw, 440px" alt="AI-generated realistic illustration of corrugated cardboard manufacturing equipment" loading="lazy" />
            <span className="story-badge">Crafted for real-world needs</span>
            <div className="story-board"><Board3D ply={3} /></div>
          </div>
        </div>
        <div className="story-copy">
          <h2>Good packaging is <em>good for business.</em></h2>
          <p>First impressions matter. So does what happens after a parcel leaves your hands. We help you explore corrugated box options for safe handling, efficient storage and a polished unboxing experience.</p>
          <p>From everyday shipping cartons to boxes made around your product, start with the right packaging conversation.</p>
          <ul><li>Safe handling</li><li>Efficient storage</li><li>Polished unboxing</li></ul>
          <a href="#contact">Let's talk about your requirements <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}
