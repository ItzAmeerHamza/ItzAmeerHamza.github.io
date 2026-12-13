import React, { useEffect, useState } from 'react';
import CRT from './CRT';
import PixelScene from '../pixel/PixelScene';
import Blueprint from './Blueprint';
import { ERAS } from '../pixel/engine';
import { profile, projects, pipeline } from '../data/journey';
import { useCoffeeCount, useReducedMotion } from '../hooks';

export default function Hero() {
  const coffees = useCoffeeCount(profile.careerStart);
  const companies = pipeline.filter((p) => p.kind === 'level' && !p.pending).length;
  const still = useReducedMotion();
  const [era, setEra] = useState(1);
  const [auto, setAuto] = useState(true);

  // Cycle through the eras until the visitor takes the controls.
  useEffect(() => {
    if (!auto || still) return;
    const t = setInterval(() => setEra((e) => (e % 4) + 1), 6500);
    return () => clearInterval(t);
  }, [auto, still]);

  const pick = (e) => { setAuto(false); setEra(e); };

  return (
    <header className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pill ok"><span className="pulse" /> available for new work</span>
          </div>
          <h1>
            I started by pushing <span className="px-word">pixels</span>.
            <br />
            Now I push <span className="grad shimmer">parameters</span>.
          </h1>
          <p className="lead">
            I'm {profile.name}, a learned engineer. I learned to build software before AI could write it,
            and over {profile.yearsExperience} years my systems grew from a simple web app into enterprise
            AI &amp; data platforms. <strong>Press a button on the monitor</strong> and watch the blueprint grow.
          </p>
          <div className="cta-row">
            <a className="btn primary" href="#journey"><i className="bi bi-play-fill" /> Run the journey</a>
            <a className="btn ghost" href={profile.resume} target="_blank" rel="noreferrer">
              <i className="bi bi-floppy" /> Résumé
            </a>
          </div>
          <dl className="stats">
            <div><dt>{profile.yearsExperience}+</dt><dd>years shipping</dd></div>
            <div><dt>{companies}</dt><dd>companies levelled</dd></div>
            <div><dt>{projects.length}</dt><dd>products built</dd></div>
            <div><dt>{coffees.toLocaleString()}</dt><dd>coffees (est.) ☕</dd></div>
          </dl>
        </div>

        <div className="hero-visual">
          <CRT
            level={era}
            controls={[1, 2, 3, 4].map((e) => (
              <button
                key={e}
                className={`era-btn ${era === e ? 'on' : ''}`}
                onClick={() => pick(e)}
                aria-pressed={era === e}
                title={`${ERAS[e].year} · ${ERAS[e].name}`}
              >
                {ERAS[e].year === 'NOW' ? 'NOW' : `'${ERAS[e].year.slice(2)}`}
              </button>
            ))}
          >
            <PixelScene level={era} />
          </CRT>
          <Blueprint level={era} />
        </div>
      </div>
    </header>
  );
}
