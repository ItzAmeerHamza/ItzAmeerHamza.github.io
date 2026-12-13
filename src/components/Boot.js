import React, { useEffect, useState } from 'react';
import { pipeline, profile } from '../data/journey';
import { useReducedMotion } from '../hooks';

const edu = pipeline.find((p) => p.kind === 'trigger');

const LINES = [
  `AH-BIOS v${profile.yearsExperience}.0  (C) 2019-${new Date().getFullYear()} ${profile.name.toUpperCase()}`,
  '',
  `Main Processor  : ${edu.title}, ${edu.org}`,
  `Memory Test     : ${edu.period.replace(/\s/g, '')} ........ OK`,
  'Detecting IDE   : full-stack.sys ........ OK',
  'Detecting IDE   : data_pipelines.dll .... OK',
  'Loading         : neural_weights.safetensors',
  '%PROGRESS%',
  '',
  'All systems nominal. Starting workstation...',
];

// Shown once per session: a BIOS POST that hands over to the site.
export default function Boot() {
  const still = useReducedMotion();
  const [show, setShow] = useState(() => {
    try { return !sessionStorage.getItem('ah-booted'); } catch (_) { return true; }
  });
  const [n, setN] = useState(0);
  const [pct, setPct] = useState(0);
  const [off, setOff] = useState(false);

  const done = () => {
    try { sessionStorage.setItem('ah-booted', '1'); } catch (_) {}
    setOff(true);
    setTimeout(() => setShow(false), 650);
  };

  useEffect(() => {
    if (!show) return;
    if (still) { done(); return; }
    const timers = [];
    LINES.forEach((_, i) => timers.push(setTimeout(() => setN(i + 1), 160 + i * 170)));
    const pStart = 160 + 7 * 170;
    for (let k = 1; k <= 20; k++) timers.push(setTimeout(() => setPct(k * 5), pStart + k * 45));
    timers.push(setTimeout(done, 160 + LINES.length * 170 + 900));
    const skip = () => done();
    window.addEventListener('keydown', skip);
    return () => { timers.forEach(clearTimeout); window.removeEventListener('keydown', skip); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!show) return null;
  const bar = '█'.repeat(pct / 5) + '░'.repeat(20 - pct / 5);

  return (
    <div className={`boot ${off ? 'boot-off' : ''}`} onClick={done} role="presentation">
      <div className="boot-inner">
        <div className="boot-logo" aria-hidden="true">
          <span>AH</span>
          <small>COFFEE<br />POWERED</small>
        </div>
        {LINES.slice(0, n).map((l, i) => (
          <div key={i} className="boot-line">
            {l === '%PROGRESS%' ? `                  [${bar}] ${pct}%` : l || ' '}
          </div>
        ))}
        <div className="boot-line boot-hint">Press any key or click to skip<span className="boot-cursor">_</span></div>
      </div>
      <div className="crt-scan" aria-hidden="true" />
    </div>
  );
}
