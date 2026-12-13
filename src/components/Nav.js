import React, { useEffect, useState } from 'react';
import { profile } from '../data/journey';

const LINKS = [
  ['about', 'About'],
  ['journey', 'Journey'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
];

export default function Nav() {
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand mono">
          <span className="brand-mark"><span>AH</span></span>
          {profile.handle}<span className="muted">()</span>
        </a>
        <button className="icon-btn nav-toggle" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <i className={`bi ${open ? 'bi-x-lg' : 'bi-list'}`} />
        </button>
        <div className={`nav-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
          <a className="btn primary sm" href={profile.resume} target="_blank" rel="noreferrer">
            <i className="bi bi-floppy" /> Résumé
          </a>
        </div>
      </div>
      <div className="run-progress" style={{ transform: `scaleX(${progress})` }} />
    </nav>
  );
}
