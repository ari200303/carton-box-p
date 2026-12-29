import React from 'react';

// A 3D model of corrugated board: flat liners with zig-zag flutes between them.
export default function Board3D({ ply = 3 }) {
  const flutes = (ply - 1) / 2;
  const layers = [];
  for (let i = 0; i <= flutes; i++) {
    layers.push('liner');
    if (i < flutes) layers.push('flute');
  }
  const middle = (layers.length - 1) / 2;
  return (
    <div className="b3" role="img" aria-label={`3D model of ${ply} ply corrugated board`}>
      <div className="b3-rig">
        {layers.map((kind, i) => (
          <div key={i} className="b3-layer" style={{ '--k': i - middle, '--y': `${(i - middle) * (flutes > 2 ? 17 : 22)}px` }}>
            {kind === 'liner'
              ? <><i className="b3-top" /><i className="b3-front" /><i className="b3-side" /></>
              : Array.from({ length: 12 }, (_, n) => (
                  <i key={n} className={n % 2 ? 'b3-rib alt' : 'b3-rib'} style={{ '--x': `${(n - 5.5) * 17}px` }} />
                ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// A die-cut box whose flaps fold open and closed.
export function Fold3D() {
  return (
    <div className="b3" role="img" aria-label="3D die-cut box folding open and closed">
      <div className="b3-rig fold">
        <i className="f front" /><i className="f back" /><i className="f left" /><i className="f right" /><i className="f base" />
        <i className="f lid front-lid" /><i className="f lid back-lid" />
      </div>
    </div>
  );
}
