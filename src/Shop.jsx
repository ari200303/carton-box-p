import React, { useState } from 'react';
import { shopItems } from './shopItems';
import { site } from './site';

const money = v => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(v);
const emptyBuyer = { name: '', phone: '', address: '', notes: '' };

export default function Shop() {
  const [order, setOrder] = useState({}); // id -> { qty, size }
  const [buyer, setBuyer] = useState(emptyBuyer);
  const [error, setError] = useState('');
  const [manual, setManual] = useState('');
  const [copied, setCopied] = useState(false);

  const reset = () => { setError(''); setManual(''); setCopied(false); };
  const setLine = (id, patch) => { setOrder(o => ({ ...o, [id]: { qty: '', size: '', ...o[id], ...patch } })); reset(); };
  const setField = (key, value) => { setBuyer(b => ({ ...b, [key]: value })); reset(); };

  const lines = shopItems
    .map(item => ({ ...item, qty: Math.floor(Number(order[item.id]?.qty) || 0), size: order[item.id]?.size || '' }))
    .filter(l => l.qty > 0);
  const priced = lines.length > 0 && lines.every(l => l.price > 0);
  const total = priced ? lines.reduce((sum, l) => sum + l.qty * l.price, 0) : 0;

  const message = () => [
    "Hello, I'd like to order packaging.",
    ...lines.map(l => `- ${l.name}: ${l.qty} ${l.unit}(s), size: ${l.size || 'to be confirmed'}`),
    priced ? `Estimated total: ${money(total)} (before tax and delivery)` : 'Please send me the price.',
    `Name: ${buyer.name}`, `Phone: ${buyer.phone}`, `Delivery address: ${buyer.address}`,
    `Notes: ${buyer.notes || 'None'}`,
  ].join('\n');

  async function submit(e) {
    e.preventDefault();
    const via = e.nativeEvent.submitter?.value;
    if (!lines.length) { setError('Add a quantity to at least one item.'); return; }
    const text = message();
    if (via === 'whatsapp') { window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); return; }
    if (via === 'email') { window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Packaging order request')}&body=${encodeURIComponent(text)}`; return; }
    try { await navigator.clipboard.writeText(text); setCopied(true); }
    catch { setManual(text); }
  }

  return (
    <section className="shop" id="shop">
      <div className="container">
        <h2>Buy e-commerce packaging</h2>
        <p className="shop-intro">Enter how many you need, then send your order. You pay nothing on this site; the price and delivery are confirmed with you first.</p>
        <form className="shop-grid" onSubmit={submit}>
          <ul className="shop-items">
            {shopItems.map(item => (
              <li key={item.id} className={lines.some(l => l.id === item.id) ? 'added' : ''}>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
                <b>{item.price > 0 ? `${money(item.price)} per ${item.unit}` : 'Price on request'}</b>
                <div className="shop-fields">
                  <label>Quantity
                    <input type="number" inputMode="numeric" min="0" max="1000000" step="1" placeholder="0"
                      value={order[item.id]?.qty || ''} onChange={e => setLine(item.id, { qty: e.target.value })} />
                  </label>
                  <label>Size (L × W × H)
                    <input placeholder="e.g. 20 × 15 × 5 cm" value={order[item.id]?.size || ''} onChange={e => setLine(item.id, { size: e.target.value })} />
                  </label>
                </div>
              </li>
            ))}
          </ul>
          <div className="shop-order">
            <h3>Your order</h3>
            {lines.length === 0
              ? <p className="shop-empty">No items yet. Add a quantity to start.</p>
              : <ul>{lines.map(l => (
                  <li key={l.id}><span>{l.name} × {l.qty.toLocaleString('en-IN')}</span>
                    <button type="button" aria-label={`Remove ${l.name}`} onClick={() => setLine(l.id, { qty: '' })}>Remove</button></li>
                ))}</ul>}
            {lines.length > 0 && <p className="shop-total">{priced ? `Estimated total ${money(total)}, before tax and delivery` : 'Total will be confirmed with your price'}</p>}
            <label>Your name<input required autoComplete="name" value={buyer.name} onChange={e => setField('name', e.target.value)} /></label>
            <label>Phone number<input required type="tel" autoComplete="tel" pattern="[0-9+ \-]{8,16}" title="8 to 16 digits" value={buyer.phone} onChange={e => setField('phone', e.target.value)} /></label>
            <label>Delivery address<textarea required rows="3" autoComplete="street-address" value={buyer.address} onChange={e => setField('address', e.target.value)} /></label>
            <label>Order notes<textarea rows="2" value={buyer.notes} onChange={e => setField('notes', e.target.value)} /></label>
            {error && <p className="shop-error" role="alert">{error}</p>}
            {site.whatsapp && <button className="shop-send" type="submit" value="whatsapp">Send order on WhatsApp</button>}
            {site.email && <button className="shop-send" type="submit" value="email">Send order by email</button>}
            {!site.whatsapp && !site.email && <button className="shop-send" type="submit" value="copy">Copy order details</button>}
            {copied && <p className="shop-done" role="status">Order copied. Paste it into a message to your supplier to send it.</p>}
            {manual && <label>Copy this order and send it to your supplier<textarea readOnly rows="8" value={manual} onFocus={e => e.target.select()} /></label>}
          </div>
        </form>
      </div>
    </section>
  );
}
