import React, { useState } from 'react';

const loads = [
  { id: 'light', label: 'Light items', ply: '3 Ply Corrugated Boxes', why: '3 ply suits light items.' },
  { id: 'medium', label: 'Medium to heavy goods', ply: '5 Ply Corrugated Boxes', why: '5 ply suits medium to heavy goods.' },
  { id: 'heavy', label: 'Heavy loads', ply: '7 Ply Corrugated Boxes', why: '7 ply suits heavy loads.' },
];

export default function BoxHelper({ onUse }) {
  const [load, setLoad] = useState('medium');
  const [size, setSize] = useState({ length: '', width: '', height: '' });
  const pick = loads.find(l => l.id === load);
  const values = [size.length, size.width, size.height].map(Number);
  const complete = values.every(v => Number.isFinite(v) && v > 0);
  const litres = complete ? (values[0] * values[1] * values[2]) / 1000 : 0;

  function use(e) {
    e.preventDefault();
    onUse(pick.ply, complete ? `${values.join(' × ')} cm (inside)` : '');
  }

  return (
    <section className="helper" id="helper">
      <div className="container helper-grid">
        <div>
          <h2>Not sure which box?</h2>
          <p>Choose what you are packing and add the inside size. We will carry both into your quote request.</p>
        </div>
        <form className="helper-card" onSubmit={use}>
          <fieldset>
            <legend>What are you packing?</legend>
            <div className="helper-loads">
              {loads.map(l => (
                <label key={l.id} className={load === l.id ? 'chosen' : ''}>
                  <input type="radio" name="load" checked={load === l.id} onChange={() => setLoad(l.id)} />
                  {l.label}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Inside size in cm (optional)</legend>
            <div className="helper-size">
              {['length', 'width', 'height'].map(key => (
                <label key={key}>{key[0].toUpperCase() + key.slice(1)}
                  <input type="number" inputMode="decimal" min="0.1" step="any" value={size[key]}
                    onChange={e => setSize({ ...size, [key]: e.target.value })} />
                </label>
              ))}
            </div>
          </fieldset>
          <output className="helper-result" aria-live="polite">
            <strong>Start with {pick.ply.replace(' Corrugated Boxes', '')}</strong>
            <span>{pick.why}{complete && ` Inside volume: ${litres.toLocaleString('en-IN', { maximumFractionDigits: 1 })} litres.`}</span>
          </output>
          <button type="submit">Use this in my quote</button>
          <small>This is a general guide. Stacking and transport also matter, so confirm the board with your supplier.</small>
        </form>
      </div>
    </section>
  );
}
