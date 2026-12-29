import React, { useEffect, useRef, useState } from 'react';

const steps = [
  ['Your brief', 'Tell us the essentials.', 'Share the box type, dimensions, approximate quantity and where the boxes will be used.'],
  ['The options', 'Refine the details.', 'Discuss material, printing, inserts and any extra protection your products might need.'],
  ['The next step', 'Request your quote.', 'Confirm the specifications and ask the supplier about pricing, volume and next steps.'],
  ['The check', 'Check a sample.', 'Ask for a sample so you can test the fit and strength with your own product.'],
  ['The approval', 'Confirm the order.', 'Agree the final size, material, print, quantity, price and delivery date in writing.'],
  ['The handover', 'Plan delivery.', 'Share the delivery address and unloading needs, then check the boxes on arrival.'],
];
const checklist = ['Internal size: length × width × height', 'Weight of the packed product', 'Quantity for this order', 'Printing or logo file', 'Delivery location', 'Date you need the boxes'];

export default function Journey() {
  const track = useRef(null);
  const [reached, setReached] = useState(0);
  const [ticked, setTicked] = useState([]);

  // Move the box down the line and light up the steps it has passed.
  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const el = track.current, box = el.getBoundingClientRect();
      const line = window.innerHeight * 0.6;
      el.style.setProperty('--travel', `${Math.max(0, Math.min(box.height, line - box.top))}px`);
      setReached([...el.querySelectorAll('li')].filter(li => li.getBoundingClientRect().top + 40 < line).length);
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); };
  }, []);

  // Slide each card in the first time it scrolls into view.
  const section = useRef(null);
  useEffect(() => {
    const root = section.current;
    if (!('IntersectionObserver' in window)) return;
    const watcher = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.dataset.in = '';
      watcher.unobserve(entry.target);
    }), { threshold: 0.2 });
    root.dataset.anim = '';
    root.querySelectorAll('.road-track li, .road-ready').forEach(el => watcher.observe(el));
    return () => watcher.disconnect();
  }, []);

  const done = ticked.length === checklist.length;
  const toggle = item => setTicked(t => t.includes(item) ? t.filter(x => x !== item) : [...t, item]);

  return (
    <section className="road" id="process" ref={section}>
      <div className="container">
        <header className="road-head">
          <h2>From your idea <em>to the right box.</em></h2>
          <p>Six simple steps from your first enquiry to delivery. No guesswork needed to begin.</p>
        </header>
        <div className="road-track" ref={track}>
          <div className="road-line" aria-hidden="true"><i /><span className="road-box" /></div>
          <ol>
            {steps.map(([tag, title, text], i) => (
              <li key={title} className={i < reached ? 'lit' : ''}>
                <span className="road-num" aria-hidden="true">{i + 1}</span>
                <div className="road-card"><small>{tag}</small><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <div className={done ? 'road-ready done' : 'road-ready'}>
          <div>
            <h3>Keep these details ready</h3>
            <p aria-live="polite">{done ? 'All set. Ready to send!' : `${ticked.length} of ${checklist.length} ready`}</p>
            <progress value={ticked.length} max={checklist.length} aria-label="Details ready" />
            <a href="#contact">Let's get started <span aria-hidden="true">→</span></a>
          </div>
          <ul>
            {checklist.map(item => (
              <li key={item}><label><input type="checkbox" checked={ticked.includes(item)} onChange={() => toggle(item)} />{item}</label></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
