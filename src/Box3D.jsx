import React, { useRef, useState } from 'react';

const sides = [['length', 'Length'], ['width', 'Width'], ['height', 'Height']];

// A 3D box drawn with CSS transforms, so it needs no extra library.
export default function Box3D({ onUse }) {
  const [size, setSize] = useState({ length: 40, width: 30, height: 25 });
  const [turn, setTurn] = useState({ x: -24, y: -34 });
  const [open, setOpen] = useState(false);
  const [colour, setColour] = useState('kraft');
  const drag = useRef(null);

  const scale = 240 / Math.max(size.length, size.width, size.height);
  const l = size.length * scale, d = size.width * scale, h = size.height * scale;
  const rotate = (dx, dy) => setTurn(t => ({ x: Math.max(-75, Math.min(15, t.x + dy)), y: t.y + dx }));

  function start(e) { drag.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }
  function move(e) {
    if (!drag.current) return;
    rotate((e.clientX - drag.current.x) * 0.5, (drag.current.y - e.clientY) * 0.3);
    drag.current = { x: e.clientX, y: e.clientY };
  }
  const stop = () => { drag.current = null; };
  function keys(e) {
    const step = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key];
    if (step) { e.preventDefault(); rotate(...step); }
  }

  const face = (w, ht, transform) => ({ width: w, height: ht, left: -w / 2, top: -ht / 2, transform });
  const flap = (w, depth, transform) => ({ width: w, height: depth, left: -w / 2, top: -depth, transform });
  const long = open ? -35 : 90;   // hinge angle of the two long flaps
  const short = open ? -55 : 90;

  return (
    <section className="studio" id="studio">
      <div className="container studio-grid">
        <div className="studio-stage" tabIndex="0" role="img"
          aria-label={`3D box, ${size.length} by ${size.width} by ${size.height} centimetres, flaps ${open ? 'open' : 'closed'}. Use arrow keys to turn it.`}
          onPointerDown={start} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} onKeyDown={keys}>
          <div className="studio-fit">
            <div className={`box3d box-${colour}`} style={{ transform: `rotateX(${turn.x}deg) rotateY(${turn.y}deg)` }}>
              <div className="shadow3d" style={face(l * 1.25, d * 1.25, `translateY(${h / 2 + 2}px) rotateX(90deg)`)} />
              <div className="face bottom" style={face(l, d, `translateY(${h / 2}px) rotateX(-90deg)`)} />
              <div className="face front" style={face(l, h, `translateZ(${d / 2}px)`)}><span>{size.length} × {size.height} cm</span></div>
              <div className="face back" style={face(l, h, `rotateY(180deg) translateZ(${d / 2}px)`)} />
              <div className="face right" style={face(d, h, `rotateY(90deg) translateZ(${l / 2}px)`)}><span>{size.width} cm</span></div>
              <div className="face left" style={face(d, h, `rotateY(-90deg) translateZ(${l / 2}px)`)} />
              <div className="face flap side" style={flap(d, Math.min(d, l) / 2, `translate3d(${l / 2}px,${-h / 2 + 1}px,0) rotateY(90deg) rotateX(${short}deg)`)} />
              <div className="face flap side" style={flap(d, Math.min(d, l) / 2, `translate3d(${-l / 2}px,${-h / 2 + 1}px,0) rotateY(-90deg) rotateX(${short}deg)`)} />
              <div className="face flap main" style={flap(l, d / 2, `translate3d(0,${-h / 2}px,${d / 2}px) rotateX(${long}deg)`)} />
              <div className="face flap main" style={flap(l, d / 2, `translate3d(0,${-h / 2}px,${-d / 2}px) rotateY(180deg) rotateX(${long}deg)`)} />
            </div>
          </div>
          <p>Drag to turn the box</p>
        </div>
        <div className="studio-panel">
          <h2>See your box in 3D</h2>
          <p>Set the inside size to check the shape before you ask for a quote.</p>
          {sides.map(([key, label]) => (
            <label key={key}><span>{label}<b>{size[key]} cm</b></span>
              <input type="range" min="10" max="80" value={size[key]} onChange={e => setSize({ ...size, [key]: Number(e.target.value) })} />
            </label>
          ))}
          <div className="box-colours" role="group" aria-label="Box colour">
            {['kraft', 'white', 'black'].map(c => <button key={c} type="button" aria-pressed={colour === c} onClick={() => setColour(c)}>{c[0].toUpperCase() + c.slice(1)}</button>)}
          </div>
          <div className="studio-actions">
            <button type="button" className="ghost" aria-pressed={open} onClick={() => setOpen(!open)}>{open ? 'Close flaps' : 'Open flaps'}</button>
            <button type="button" onClick={() => onUse(`${size.length} × ${size.width} × ${size.height} cm (inside)`)}>Use this size in my quote</button>
          </div>
        </div>
      </div>
    </section>
  );
}
