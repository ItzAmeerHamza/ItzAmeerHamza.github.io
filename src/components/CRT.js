import React from 'react';

// A monitor whose casing modernises with the level: beige plastic → graphite → glass.
export default function CRT({ level = 1, children, controls, compact = false }) {
  return (
    <div className={`crt crt-lvl-${level} ${compact ? 'crt-compact' : ''}`}>
      <div className="crt-bezel">
        <div className="crt-screen">
          {children}
          <div className="crt-scan" aria-hidden="true" />
          <div className="crt-glare" aria-hidden="true" />
        </div>
      </div>
      <div className="crt-chin">
        <span className="crt-brand">AH-5000</span>
        <div className="crt-controls">{controls}</div>
        <span className="crt-led" aria-hidden="true" />
      </div>
    </div>
  );
}
