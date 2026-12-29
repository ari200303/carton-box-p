import React, { useEffect, useMemo, useRef, useState } from 'react';
import { makeTextures } from './boxTextures';

const L = 310, H = 220, D = 230;               // box size on screen, in pixels
const views = { Front: [-8, 0], Side: [-8, -90], Back: [-8, -180], Top: [-90, 0], Bottom: [90, 0] };
const home = [-22, -34];
const light = [-0.35, -0.65, 0.68];
const rad = a => a * Math.PI / 180;

export default function HeroBox() {
  const textures = useMemo(() => makeTextures(L, H, D), []);
  const [open, setOpen] = useState(false);
  const [spin, setSpin] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const stage = useRef(null), rig = useRef(null), angle = useRef([...home]), drag = useRef(null), openRef = useRef(false);
  openRef.current = open;

  // Turn the box and light each face according to the direction it points.
  function paint() {
    const [rx, ry] = angle.current;
    const el = rig.current;
    if (!el) return;
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    el.querySelector('.hb-shadow').style.opacity = rx > 0 ? 0 : 1;
    el.querySelectorAll('[data-n]').forEach(face => {
      let [x, y, z] = face.dataset.n.split(',').map(Number);
      const hinge = face.dataset.hinge;
      if (hinge) { // normal of a flap depends on whether it is open
        const t = rad(openRef.current ? (hinge === 'long' ? -35 : -55) : 90), s = Math.sin(t), c = Math.cos(t);
        const sign = face.dataset.inner ? -1 : 1;
        [x, y, z] = [x * c * sign, -s * sign, z * c * sign];
      }
      const cy = Math.cos(rad(ry)), sy = Math.sin(rad(ry)), cx = Math.cos(rad(rx)), sx = Math.sin(rad(rx));
      const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
      const y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
      const dot = x1 * light[0] + y2 * light[1] + z2 * light[2];
      face.style.filter = `brightness(${(0.62 + 0.5 * Math.max(0, dot)).toFixed(3)})`;
    });
  }

  useEffect(paint, [open]);
  useEffect(() => {
    const el = stage.current;
    const fit = () => {
      const compact = el.clientWidth < 520 || el.clientHeight < 400;
      el.style.setProperty('--fit', Math.min(1.15, el.clientWidth / (compact ? 460 : 560), el.clientHeight / (compact ? 400 : 520)));
    };
    const watch = new ResizeObserver(fit);
    watch.observe(el); fit();
    return () => watch.disconnect();
  }, []);
  useEffect(() => {
    if (!spin) return;
    let frame, last;
    const step = now => {
      if (last && !drag.current) { angle.current[1] -= Math.min(now - last, 50) * 0.016; paint(); }
      last = now; frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [spin]);

  function turnTo(rx, ry) {
    setSpin(false);
    rig.current.classList.add('smooth');
    angle.current = [rx, ry];
    paint();
  }
  function turnBy(dx, dy) {
    angle.current = [Math.max(-90, Math.min(90, angle.current[0] + dy)), angle.current[1] + dx];
    paint();
  }
  function down(e) {
    drag.current = [e.clientX, e.clientY];
    e.currentTarget.setPointerCapture(e.pointerId);
    rig.current.classList.remove('smooth');
    setSpin(false);
  }
  function move(e) {
    if (!drag.current) return;
    turnBy((e.clientX - drag.current[0]) * 0.55, (drag.current[1] - e.clientY) * 0.45);
    drag.current = [e.clientX, e.clientY];
  }
  const up = () => { drag.current = null; };
  function keys(e) {
    const step = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, -15], ArrowDown: [0, 15] }[e.key];
    if (step) { e.preventDefault(); setSpin(false); turnBy(...step); }
  }

  const size = (w, h, transform) => ({ width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2, transform });
  const wall = (name, w, h, transform, n) => (
    <div className="hb-part" style={size(w, h, transform)}>
      <i data-n={n} style={{ backgroundImage: textures[name] }} />
      <i className="hb-inner" data-n={n.split(',').map(v => -v).join(',')} style={{ backgroundImage: textures.inside }} />
    </div>
  );
  const flap = (name, w, transform, n, hinge) => (
    <div className="hb-part hb-flap" style={{ width: w, height: D / 2, marginLeft: -w / 2, marginTop: -D / 2, transform }}>
      <i data-n={n} data-hinge={hinge} style={{ backgroundImage: textures[name] }} />
      <i className="hb-inner" data-n={n} data-hinge={hinge} data-inner="1" style={{ backgroundImage: textures.inside }} />
    </div>
  );
  const long = open ? -35 : 90, short = open ? -55 : 90;

  return (
    <div className="hero-art hb">
      <div className={open ? 'hb-stage open' : 'hb-stage'} ref={stage} tabIndex="0" role="img"
        aria-label={`3D cardboard box, flaps ${open ? 'open' : 'closed'}. Drag or use arrow keys to see every side.`}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={keys}>
        <div className="hb-scale">
          <div className="hb-rig" ref={rig}>
            <div className="hb-shadow" style={size(L * 1.6, D * 1.6, `translateY(${H / 2 + 24}px) rotateX(90deg)`)} />
            {wall('front', L, H, `translateZ(${D / 2}px)`, '0,0,1')}
            {wall('back', L, H, `rotateY(180deg) translateZ(${D / 2}px)`, '0,0,-1')}
            {wall('right', D, H, `rotateY(90deg) translateZ(${L / 2}px)`, '1,0,0')}
            {wall('left', D, H, `rotateY(-90deg) translateZ(${L / 2}px)`, '-1,0,0')}
            {wall('bottom', L, D, `translateY(${H / 2}px) rotateX(-90deg)`, '0,1,0')}
            {flap('sideFlap', D, `translate3d(${L / 2}px,${-H / 2 + 1.5}px,0) rotateY(90deg) rotateX(${short}deg)`, '1,0,0', 'short')}
            {flap('sideFlap', D, `translate3d(${-L / 2}px,${-H / 2 + 1.5}px,0) rotateY(-90deg) rotateX(${short}deg)`, '-1,0,0', 'short')}
            {flap('frontFlap', L, `translate3d(0,${-H / 2}px,${D / 2}px) rotateX(${long}deg)`, '0,0,1', 'long')}
            {flap('backFlap', L, `translate3d(0,${-H / 2}px,${-D / 2}px) rotateY(180deg) rotateX(${long}deg)`, '0,0,-1', 'long')}
          </div>
        </div>
      </div>
      <p className="hb-hint">Drag the box to see every side</p>
      <div className="hb-controls" role="group" aria-label="Box view">
        {Object.entries(views).map(([name, v]) => <button type="button" key={name} onClick={() => turnTo(...v)}>{name}</button>)}
        <button type="button" className="hb-main" aria-pressed={open} onClick={() => setOpen(!open)}>{open ? 'Close box' : 'Open box'}</button>
        <button type="button" onClick={() => { rig.current.classList.remove('smooth'); setSpin(!spin); }}>{spin ? 'Pause' : 'Rotate'}</button>
      </div>
    </div>
  );
}
