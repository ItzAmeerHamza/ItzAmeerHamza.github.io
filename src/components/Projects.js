import React, { useEffect, useRef, useState } from 'react';
import { projects, TRACKS } from '../data/journey';
import { useReveal } from '../hooks';

const FILTERS = [['all', 'All disks'], ...Object.entries(TRACKS).map(([k, t]) => [k, t.label])];

// Draws the screenshot at 32px wide so it shows as chunky pixels; hovering
// "upscales" it to the real image, like a super-resolution model.
function PixelThumb({ src, alt }) {
  const ref = useRef(null);
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const c = ref.current;
      const g = c && c.getContext && c.getContext('2d');
      if (!g) return;
      const w = 32, h = Math.max(1, Math.round((img.height / img.width) * 32));
      c.width = w; c.height = h;
      g.fillStyle = '#f3f4f7';
      g.fillRect(0, 0, w, h);
      g.drawImage(img, 0, 0, w, h);
    };
    img.src = src;
  }, [src]);
  return (
    <div className="thumb">
      <canvas ref={ref} className="thumb-px" aria-hidden="true" />
      <img src={src} alt={alt} className="thumb-hd" loading="lazy" />
      <span className="thumb-tag mono">↑ upscaled ×8 · neural</span>
    </div>
  );
}

function Disk({ p, onOpen, i }) {
  const [ref, visible] = useReveal();
  return (
    <button ref={ref} className={`disk reveal ${visible ? 'is-visible' : ''}`}
      style={{ '--c': TRACKS[p.track].color, transitionDelay: `${(i % 3) * 70}ms` }} onClick={() => onOpen(p)}>
      <span className="disk-shutter" aria-hidden="true"><i /></span>
      <span className="disk-notch" aria-hidden="true" />
      <span className="disk-label">
        <PixelThumb src={p.images[0]} alt={`${p.title} preview`} />
        <span className="disk-title">{p.title}</span>
        <span className="disk-track mono">{TRACKS[p.track].label} · 1.44 MB</span>
      </span>
      <span className="disk-blurb">{p.blurb}</span>
      <span className="stack-chips">{p.tech.map((t) => <span key={t} className="tech">{t}</span>)}</span>
    </button>
  );
}

function Modal({ p, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <div className="modal-back" onClick={onClose} role="dialog" aria-modal="true" aria-label={p.title}>
      <div className="modal win w95" onClick={(e) => e.stopPropagation()}>
        <div className="w95-title">
          <span><i className="bi bi-floppy" /> A:\{p.title.toUpperCase().replace(/\s/g, '_')}</span>
          <button className="w95-x" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="w95-body">
          <p>{p.blurb}</p>
          <div className="w95-status static">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
          {p.url && <a className="w95-button" href={p.url} target="_blank" rel="noreferrer">Open website…</a>}
          <div className="gallery">
            {p.images.map((src, i) => <img key={i} src={src} alt={`${p.title} screenshot ${i + 1}`} loading="lazy" />)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);
  const [showSide, setShowSide] = useState(false);
  const main = projects.filter((p) => !p.side);
  const side = projects.filter((p) => p.side);
  const list = filter === 'all' ? main : main.filter((p) => p.track === filter);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-head">
          <span className="mono kicker">03 · A:\projects</span>
          <h2>The disk box.</h2>
          <p className="muted">The main products I've shipped in industry, each on a floppy. Hover to upscale a preview. Click to open it.</p>
        </div>
        <div className="filters" role="tablist">
          {FILTERS.map(([k, label]) => (
            <button key={k} role="tab" aria-selected={filter === k} className={`filter ${filter === k ? 'on' : ''}`}
              style={k !== 'all' ? { '--c': TRACKS[k].color } : undefined} onClick={() => setFilter(k)}>
              {label}
              <span className="count">{k === 'all' ? main.length : main.filter((p) => p.track === k).length}</span>
            </button>
          ))}
        </div>
        <div className="disks">
          {list.map((p, i) => <Disk key={p.title} p={p} i={i} onOpen={setOpen} />)}
        </div>

        {side.length > 0 && (
          <div className="side-dir">
            <button className="side-toggle mono" aria-expanded={showSide} onClick={() => setShowSide((v) => !v)}>
              <span className="muted">C:\&gt;</span> dir side-projects {showSide ? '' : <span className="caret" />}
              <i className={`bi bi-chevron-${showSide ? 'up' : 'down'}`} />
            </button>
            {showSide && (
              <div className="side-list mono">
                <div className="side-meta muted"> Directory of C:\SIDE-PROJECTS (smaller and academic projects)</div>
                {side.map((p) => (
                  <button key={p.title} className="side-row" onClick={() => setOpen(p)}>
                    <span className="side-name">{p.title.toUpperCase().replace(/\s+/g, '_').slice(0, 26)}</span>
                    <span className="side-tag" style={{ color: TRACKS[p.track].color }}>&lt;{TRACKS[p.track].label}&gt;</span>
                    <span className="side-blurb">{p.blurb}</span>
                  </button>
                ))}
                <div className="side-meta muted"> {side.length} file(s) · click one to open it</div>
              </div>
            )}
          </div>
        )}
      </div>
      {open && <Modal p={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
