import React, { useState } from 'react';
import useReveal from './useReveal';
import Board3D, { Fold3D } from './Board3D';

const short = ['3 Ply', '5 Ply', '7 Ply', 'Die-Cut'];
const layers = [3, 5, 7, 0]; // 0 = die-cut, shown as a folding box

export default function Products({ products, Price, onQuote }) {
  const [active, setActive] = useState(0);
  const [ref, seen] = useReveal();
  const item = products[active];
  return (
    <section className={seen ? 'shelf in' : 'shelf'} id="products" ref={ref}>
      <div className="container">
        <header className="shelf-head">
          <h2>One size doesn't <span>fit every business.</span></h2>
          <p>Find the right starting point for your product, shipment and storage requirements.</p>
        </header>
        <div className="shelf-tabs" role="group" aria-label="Choose a box type">
          <i className="shelf-slider" aria-hidden="true" style={{ '--at': active }} />
          {products.map((p, i) => (
            <button key={p.title} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
              <b>{short[i]}</b><small>{p.tag}</small>
            </button>
          ))}
        </div>
        <article className="shelf-stage" key={item.title}>
          <div className="shelf-photo"><img src={item.image} srcSet={`${item.image.replace('.webp', '-sm.webp')} 400w, ${item.image} 640w`} sizes="(max-width: 760px) 90vw, 360px" alt={`AI-generated realistic product concept for ${item.title}`} /></div>
          <div className="shelf-info">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <Price title={item.title} />
            <a href="#contact" onClick={() => onQuote(item.title)}>Get a quote for {short[active]} boxes</a>
          </div>
          <figure className="shelf-model">
            {layers[active] ? <Board3D ply={layers[active]} /> : <Fold3D />}
            <figcaption>{layers[active] ? `${layers[active]} layers of board` : 'Cut and creased to your shape'}</figcaption>
          </figure>
        </article>
        <p className="shelf-note">Prices and discounts depend on approved rates, dimensions, materials and quantities.</p>
      </div>
    </section>
  );
}
