import React, { useEffect, useRef, useState } from 'react';
import { contexts, skills, TRACKS } from '../data/journey';
import { useReveal } from '../hooks';

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const HEX = { fullstack: '#38bdf8', data: '#f5a524', ai: '#a78bfa' };

// A heat-map cell drawn as an ordered-dither pattern: 1990s print shading
// showing a 2020s attention weight.
function Cell({ w, track, on, dim, onEnter, label }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const g = c.getContext && c.getContext('2d');
    if (!g) return;
    g.clearRect(0, 0, 8, 8);
    g.fillStyle = HEX[track];
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      if (BAYER[(y & 3) * 4 + (x & 3)] / 16 < w * 0.98) g.fillRect(x, y, 1, 1);
    }
  }, [w, track]);
  return (
    <td className={`att-cell ${on ? 'on' : ''} ${dim ? 'dim' : ''}`} onMouseEnter={onEnter} onFocus={onEnter} tabIndex={0} aria-label={label}>
      <canvas ref={ref} width="8" height="8" />
    </td>
  );
}

const HEADS = [['all', 'all heads'], ['fullstack', 'head 1 · full-stack'], ['data', 'head 2 · data'], ['ai', 'head 3 · ai']];

export default function Attention() {
  const [head, setHead] = useState('all');
  const [hover, setHover] = useState({ r: 11, c: 5 });
  const [ref, visible] = useReveal();
  const rows = skills.map((s, i) => ({ ...s, i })).filter((s) => head === 'all' || s.track === head);
  const q = skills[hover.r];
  const sum = q.w.reduce((a, b) => a + b, 0) || 1;

  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-head">
          <span className="mono kicker">02 · skills.attention()</span>
          <h2>Skills, as an attention map.</h2>
          <p className="muted">
            Each skill is a query that attends over where I used it. Read left to right and the
            weight drifts from Rails to BigQuery to LLMs, and lands on lakehouses and AI agents. The shading is 1990s ordered dithering.
            Hover any cell.
          </p>
        </div>

        <div ref={ref} className={`att reveal ${visible ? 'is-visible' : ''}`}>
          <div className="att-heads" role="tablist">
            {HEADS.map(([k, l]) => (
              <button key={k} role="tab" aria-selected={head === k} className={`filter ${head === k ? 'on' : ''}`}
                style={k !== 'all' ? { '--c': TRACKS[k].color } : undefined} onClick={() => setHead(k)}>
                {l}
              </button>
            ))}
          </div>

          <div className="att-grid">
            <div className="att-table-wrap">
              <table className="att-table" onMouseLeave={() => {}}>
                <thead>
                  <tr>
                    <th className="mono muted att-corner">Q ╲ K</th>
                    {contexts.map((c, ci) => (
                      <th key={c.id} className={`mono ${hover.c === ci ? 'on' : ''}`}>
                        <span>{c.label}</span><small>{c.year}</small>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((s) => (
                    <tr key={s.name} className={hover.r === s.i ? 'on' : ''}>
                      <th className="att-q" style={{ '--c': TRACKS[s.track].color }}>{s.name}</th>
                      {s.w.map((w, ci) => (
                        <Cell key={ci} w={w} track={s.track}
                          on={hover.r === s.i && hover.c === ci}
                          dim={hover.r !== s.i && hover.c !== ci}
                          onEnter={() => setHover({ r: s.i, c: ci })}
                          label={`${s.name} at ${contexts[ci].label}: ${w.toFixed(2)}`} />
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <aside className="att-readout" style={{ '--c': TRACKS[q.track].color }}>
              <div className="mono muted">query</div>
              <div className="att-qname">{q.name}</div>
              <div className="mono muted">softmax(QKᵀ) over contexts</div>
              <div className="att-bars">
                {contexts.map((c, ci) => (
                  <div key={c.id} className={`att-bar ${hover.c === ci ? 'on' : ''}`}>
                    <span className="mono">{c.label}</span>
                    <i><b style={{ width: `${(q.w[ci] / sum) * 100}%` }} /></i>
                    <span className="mono">{((q.w[ci] / sum) * 100).toFixed(0)}%</span>
                  </div>
                ))}
              </div>
              <div className="att-legend mono">
                <span className="dither-key" /> denser dither = stronger attention
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
