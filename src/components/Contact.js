import React, { useState } from 'react';
import { profile } from '../data/journey';

const SUGGEST = [
  'We need an AI agent in production',
  'Help us build a data pipeline',
  'Full-stack build, AI inside',
  'Just saying hi 👋',
];

// A chat box in a terminal: typing a prompt opens an email draft.
export default function Contact() {
  const [msg, setMsg] = useState('');
  const send = (e) => {
    e.preventDefault();
    const body = msg.trim() || 'Hi Ameer,';
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Hello from your portfolio')}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-head center">
          <span className="mono kicker">04 · ask_ameer</span>
          <h2>The next level is <span className="grad">your prompt.</span></h2>
        </div>

        <div className="chat">
          <div className="chat-head mono">
            <span className="dots"><i /><i /><i /></span>
            <span>ameer@workstation: ~/inbox</span>
            <span className="pill ok"><span className="pulse" /> online</span>
          </div>
          <div className="chat-log">
            <div className="chat-msg sys mono">&gt; CONNECTED. Accepting new prompts: AI products, data platforms, full-stack builds.</div>
            <div className="chat-msg me">
              <span className="prompt-avatar">AH</span>
              <p>Hi! Tell me what you're building. Sending this opens an email draft to me, and I reply to every one.</p>
            </div>
          </div>
          <div className="chat-suggest">
            {SUGGEST.map((s) => <button key={s} type="button" onClick={() => setMsg(s)}>{s}</button>)}
          </div>
          <form className="chat-input" onSubmit={send}>
            <span className="mono c-ok">&gt;</span>
            <input value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Describe your project…" aria-label="Your message" />
            <button className="prompt-send" type="submit" aria-label="Send as email"><i className="bi bi-arrow-up" /></button>
          </form>
        </div>

        <div className="socials">
          <a href={`mailto:${profile.email}`} aria-label="Email" title={profile.email}><i className="bi bi-envelope" /></a>
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}><i className={`bi bi-${s.icon}`} /></a>
          ))}
        </div>
      </div>
    </section>
  );
}
