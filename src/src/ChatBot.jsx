import React, { useEffect, useRef, useState } from 'react';
import { site } from './site';

// The bot answers from this list. It runs in the browser: no server, AI service or stored messages.
// Edit the answers to match your business. "keys" are the words that select an answer.
const topics = [
  { label: 'Which ply?', keys: /\b(ply|strength|strong|heavy|light|weight)\b/i, text: '3 ply suits light items, 5 ply medium to heavy goods and 7 ply heavy loads. Stacking and transport also matter.', link: ['#helper', 'Try the box helper'] },
  { label: 'Price', keys: /\b(price|prices|cost|rate|rates|quote|quotation|discount)\b/i, text: 'Price depends on size, material, quantity and printing. Send your details for a quote.', link: ['#contact', 'Request a quote'] },
  { label: 'How to buy', keys: /\b(buy|order|purchase|ecommerce|e-commerce|mailer|shop)\b/i, text: 'Add quantities in the buying section and send your order. No payment is taken on this site.', link: ['#shop', 'Go to buying'] },
  { label: 'Custom size', keys: /\b(custom|size|sizes|dimension|dimensions|measure|die-?cut)\b/i, text: 'Yes, you can ask for custom sizes. Measure the inside length, width and height, allowing space for cushioning.', link: ['#contact', 'Send your size'] },
  { label: 'Logo printing', keys: /\b(logo|print|printing|printed|artwork)\b/i, text: 'You can ask about printing. Describe your artwork in your enquiry or order notes.', link: ['#contact', 'Ask about printing'] },
  { label: 'Sample', keys: /\b(sample|samples)\b/i, text: 'You can request a sample. Availability, cost and timing need to be confirmed with the supplier.', link: ['#contact', 'Ask for a sample'] },
  { label: 'Delivery', keys: /\b(delivery|deliver|shipping|dispatch|time|days)\b/i, text: 'Send your delivery location and the date you need. The supplier will confirm timing and charges.', link: ['#contact', 'Send delivery details'] },
  { label: 'Contact', keys: /\b(contact|phone|call|email|address|location|where|whatsapp)\b/i, text: [`We are based in ${site.address}.`, site.phone && `Phone: ${site.phone}.`, site.email && `Email: ${site.email}.`].filter(Boolean).join(' '), link: ['#contact', 'Open the enquiry form'] },
];
const fallback = { text: "I don't have an answer for that. Choose a topic below, or send your question through the enquiry form.", link: ['#contact', 'Ask the supplier'] };
const greeting = { from: 'bot', text: 'Hi. I can answer common questions about our boxes. Pick a topic or type your question.' };

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([greeting]);
  const [text, setText] = useState('');
  const log = useRef(null);
  const input = useRef(null);
  const toggle = useRef(null);

  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [messages, open]);
  useEffect(() => { if (open) input.current?.focus({ preventScroll: true }); }, [open]);

  function ask(question, topic) {
    const answer = topic || topics.find(t => t.keys.test(question)) || fallback;
    setMessages(m => [...m, { from: 'user', text: question }, { from: 'bot', text: answer.text, link: answer.link }]);
    setText('');
  }
  function close() { setOpen(false); toggle.current?.focus(); }

  return (
    <div className="chat" onKeyDown={e => e.key === 'Escape' && open && close()}>
      {open && (
        <div className="chat-panel" id="chat-panel" role="dialog" aria-label="Chat with us">
          <div className="chat-head"><strong>Box assistant</strong><button type="button" onClick={close} aria-label="Close chat">✕</button></div>
          <div className="chat-log" ref={log} role="log">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.from}`}>
                {m.text}
                {m.link && <a href={m.link[0]} onClick={() => setOpen(false)}>{m.link[1]}</a>}
              </div>
            ))}
          </div>
          <div className="chat-topics">{topics.map(t => <button type="button" key={t.label} onClick={() => ask(t.label, t)}>{t.label}</button>)}</div>
          <form className="chat-form" onSubmit={e => { e.preventDefault(); if (text.trim()) ask(text.trim()); }}>
            <input ref={input} value={text} onChange={e => setText(e.target.value)} placeholder="Type your question" aria-label="Your question" maxLength="300" />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
      <button ref={toggle} type="button" className="chat-toggle" aria-expanded={open} aria-controls="chat-panel" onClick={() => setOpen(!open)}>{open ? 'Close chat' : 'Chat with us'}</button>
    </div>
  );
}
