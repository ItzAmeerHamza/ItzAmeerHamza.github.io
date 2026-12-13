import React, { useEffect, useRef, useState } from 'react';
import CRT from './CRT';
import PixelScene from '../pixel/PixelScene';
import Blueprint from './Blueprint';
import { ERAS } from '../pixel/engine';
import { pipeline, TRACKS } from '../data/journey';
import { useActiveIndex, useReducedMotion, useReveal } from '../hooks';

const TOTAL = pipeline.filter((p) => p.kind === 'level').length;
const levelAt = (i) => {
  let lvl = 1;
  for (let k = 0; k <= i; k++) if (pipeline[k].kind === 'level') lvl = pipeline[k].level;
  return lvl;
};

/* ───────── pinned workstation + HUD ───────── */
// Every stop adds its skills to the inventory; it only ever grows.
function Inventory({ active }) {
  const seen = pipeline.slice(0, active + 1).filter((p) => p.gain);
  const all = seen.flatMap((p) => p.gain).reverse(); // newest first
  const newest = seen.length ? seen[seen.length - 1] : null;
  return (
    <div className="inv" aria-live="polite">
      <div className="inv-row mono">
        <span className="muted">INVENTORY</span>
        <span><b key={all.length} className="inv-n">{all.length}</b> skills collected</span>
      </div>
      <div className="inv-chips">
        {all.map((g) => (
          <span key={g} className={newest && newest.gain.includes(g) ? 'new' : ''}
            style={{ '--c': TRACKS[pipeline.find((p) => p.gain && p.gain.includes(g)).track].color }}>{g}</span>
        ))}
      </div>
    </div>
  );
}

function Hud({ active }) {
  const lvl = levelAt(active);
  const current = pipeline.find((p) => p.level === lvl);
  const [toast, setToast] = useState(null);
  const prev = useRef(lvl);

  useEffect(() => {
    if (lvl > prev.current && current) {
      setToast(current.unlock);
      const t = setTimeout(() => setToast(null), 2600);
      prev.current = lvl;
      return () => clearTimeout(t);
    }
    prev.current = lvl;
  }, [lvl, current]);

  return (
    <div className="hud">
      <div className="hud-crt">
        <CRT level={lvl} compact>
          <PixelScene level={lvl} />
        </CRT>
        {toast && (
          <div className="levelup" key={toast}>
            <span className="levelup-k">LEVEL UP!</span>
            <span className="levelup-v">{toast}</span>
          </div>
        )}
      </div>
      <div className="hud-meta">
        <div className="hud-row mono">
          <span className="muted">PLAYER 1 · LV {lvl}/{TOTAL}</span>
          <span style={{ color: ERAS[lvl].ink }}>{ERAS[lvl].year} {ERAS[lvl].name}</span>
        </div>
        <div className="hud-stage">{current.stage}</div>
        <Inventory active={active} />
        <div className="xp-blocks" aria-label={`Level ${lvl} of ${TOTAL}`}>
          {Array.from({ length: 20 }, (_, i) => (
            <span key={i} className={i < Math.round(((active + 1) / pipeline.length) * 20) ? 'on' : ''} />
          ))}
        </div>
      </div>
      <Blueprint level={Math.max(1, Math.min(4, lvl))} compact />
    </div>
  );
}

/* ───────── shared bits ───────── */
// A product mark next to its name, e.g. the Tavilo or Alyson logo.
const Lockup = ({ mark, name, className = '' }) => (
  <span className={`lockup ${className}`}><img src={mark} alt="" /><span>{name}</span></span>
);

const Org = ({ item }) => (
  <>
    {item.orgUrl ? <a href={item.orgUrl} target="_blank" rel="noreferrer">{item.org}</a> : item.org}
    {item.location && <span className="o-loc"> · {item.location}</span>}
  </>
);

/* ───────── era windows ───────── */
// First-person story told in stanzas (blank lines separate verses).
// Lines type in one after another when the verse scrolls into view.
const Verse = ({ text }) => {
  const [ref, visible] = useReveal();
  let n = 0;
  return (
    <div ref={ref} className={`verse ${visible ? 'is-visible' : ''}`}>
      {text.split(/\n\s*\n/).map((stanza, i) => (
        <p key={i}>
          {stanza.split('\n').map((l, j) => (
            <span key={j} className="vl" style={{ transitionDelay: `${(n++) * 70}ms` }}>{l}</span>
          ))}
        </p>
      ))}
    </div>
  );
};

// "Chapter II · Long Stack Overflow Threads" plus a one-line code epigraph.
const ChapterHead = ({ item }) =>
  item.chapter ? (
    <div className="chapter">
      <div className="chapter-k">Chapter {item.chapter.num}</div>
      <div className="chapter-t">{item.chapter.title}</div>
      {item.epigraph && <code className="chapter-epi">{item.epigraph}</code>}
    </div>
  ) : null;

function Bios({ item }) {
  return (
    <div className="win bios">
      <div className="bios-head">
        <span>AH-BIOS SETUP UTILITY</span>
        <span>EDUCATION</span>
      </div>
      <div className="bios-body">
        {item.wordmark && <div className="bios-vendor"><img src={item.wordmark} alt={`${item.org} logo`} /></div>}
        <div className="bios-row"><span>Institution</span><b><Org item={item} /></b></div>
        <div className="bios-row"><span>Degree</span><b>{item.title}</b></div>
        <div className="bios-row"><span>Period</span><b>{item.period}</b></div>
        <div className="bios-sep">─── Favourite modules detected ───</div>
        {item.modules.map((m) => (
          <div className="bios-row" key={m}><span>{m}</span><b className="ok">[ OK ]</b></div>
        ))}
        {item.bootOrder && (
          <>
            <div className="bios-sep">─── Boot device priority ───</div>
            {item.bootOrder.map((d, i) => (
              <div className="bios-row" key={d}><span>{['1st', '2nd', '3rd', '4th', '5th'][i]} Boot Device</span><b>{d}</b></div>
            ))}
          </>
        )}
        {item.story ? <div className="bios-note"><ChapterHead item={item} /><Verse text={item.story} /></div> : <p className="bios-note">{item.summary}</p>}
      </div>
      <div className="bios-foot">↑↓ Select · Enter: Boot career · F10: Save &amp; Exit</div>
    </div>
  );
}

function Mac({ item }) {
  return (
    <div className="win mac">
      <div className="mac-title"><span className="mac-close" /><span className="mac-name">{item.org} — Level {item.level}</span></div>
      <div className="mac-body">
        {item.eraNote && (
          <div className="mac-alert" role="note">
            <span className="mac-alert-icon" aria-hidden="true">!</span>
            <p>{item.eraNote}</p>
            <div className="mac-alert-btns" aria-hidden="true">
              <span>Search Stack Overflow</span>
              <span className="default">OK</span>
            </div>
          </div>
        )}
        <div className="mac-head">
          {item.logo && <img src={item.logo} alt="" className="logo" />}
          <div>
            <h3>{item.title}</h3>
            <div className="mac-org"><Org item={item} /> · {item.period}{item.duration && ` · ${item.duration}`}</div>
          </div>
        </div>
        <ChapterHead item={item} />
        {item.story && <Verse text={item.story} />}
        {item.ownedProject ? (
          <div className="mac-folder">
            <div className="mac-folder-tab">
              <span className="mac-tab-label">
                📁 Owned: <a href={item.ownedProject.url} target="_blank" rel="noreferrer">{item.ownedProject.name}</a> · {item.ownedProject.blurb}
              </span>
            </div>
            {item.ownedProject.wordmark && (
              <a className="mac-folder-logo" href={item.ownedProject.url} target="_blank" rel="noreferrer">
                <img src={item.ownedProject.wordmark} alt={`${item.ownedProject.name} logo`} />
              </a>
            )}
            <ul className="mac-list">{item.shipped.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        ) : (
          <ul className="mac-list">{item.shipped.map((s) => <li key={s}>{s}</li>)}</ul>
        )}
        {item.farewell && <Verse text={item.farewell} />}
        <div className="mac-label">Lessons learned:</div>
        <div className="mac-btns">{item.learned.map((s) => <span key={s}>{s}</span>)}</div>
        {item.meters && (
          <div className="mac-info">
            <div className="mac-label">Get Info:</div>
            {item.meters.map(([k, v, note]) => (
              <div className="mac-meter" key={k}>
                <span>{k}</span>
                <i><b style={{ width: `${v * 100}%` }} /></i>
                <em>{note}</em>
              </div>
            ))}
          </div>
        )}
        <div className="mac-stack">{item.stack.join(' · ')}</div>
      </div>
    </div>
  );
}

function Dos({ item }) {
  return (
    <div className="win dos">
      <div className="dos-frame">
        <div className="dos-title">[■] RESEARCH.EXE — {item.stage.toUpperCase()}</div>
        <div className="dos-line"><span className="y">C:\BRANCH&gt;</span> run {item.title.toLowerCase().replace(/\s/g, '_')} --parallel</div>
        <div className="dos-line"><span className="y">PERIOD </span> {item.period}</div>
        <p className="dos-text">{item.summary}</p>
        <div className="dos-line">
          <span className="y">MODULES</span> {item.stack.map((s) => <span key={s} className="dos-chip">{s}</span>)}
        </div>
        <div className="dos-keys"><span>F1</span>Help <span>F3</span>View <span>F10</span>Merge later</div>
      </div>
    </div>
  );
}

function Win95({ item }) {
  const Bullets = ({ list }) => <ul>{list.map((s) => <li key={s}>{s}</li>)}</ul>;
  return (
    <div className="win w95">
      <div className="w95-title">
        <span><i className="bi bi-window" /> {item.org}.exe — Level {item.level}</span>
        <span className="w95-btns"><b>_</b><b>□</b><b>×</b></span>
      </div>
      <div className="w95-menu"><u>F</u>ile <u>E</u>dit <u>Q</u>uery <u>H</u>elp</div>
      <div className="w95-body">
        {item.eraNote && (
          <div className="w95-dialog" role="note">
            <div className="w95-title sm"><span>System Information</span><span className="w95-btns"><b>×</b></span></div>
            <div className="w95-dialog-body">
              <span className="w95-info" aria-hidden="true">i</span>
              <p>{item.eraNote}</p>
            </div>
            <div className="w95-dialog-btns" aria-hidden="true"><span className="w95-button">OK</span></div>
          </div>
        )}
        <div className="w95-head">
          {item.logo && <img src={item.logo} alt="" className="logo" />}
          <div>
            <h3>{item.title}</h3>
            <div><Org item={item} /> · {item.period}</div>
          </div>
          {item.wordmark && <img src={item.wordmark} alt={`${item.org} logo`} className="w95-wordmark" />}
        </div>
        {item.story && (
          <div className="w95-notepad">
            <div className="w95-title sm plain"><span>📝 chapter-{(item.chapter?.num || '').toLowerCase()}.txt - Notepad</span></div>
            <div className="w95-notepad-body"><ChapterHead item={item} /><Verse text={item.story} /></div>
          </div>
        )}
        <fieldset className="w95-group">
          <legend>
            {item.client ? (
              <>Client: <a href={item.client.url} target="_blank" rel="noreferrer">{item.client.name}</a></>
            ) : 'Shipped'}
          </legend>
          {item.client && (
            <div className="w95-client">
              {item.client.wordmark && <img src={item.client.wordmark} alt={`${item.client.name} logo`} />}
              <div className="w95-sub">{item.client.blurb}</div>
            </div>
          )}
          <Bullets list={item.shipped} />
        </fieldset>
        {item.alsoShipped && (
          <fieldset className="w95-group">
            <legend>Also at {item.org}</legend>
            <Bullets list={item.alsoShipped} />
          </fieldset>
        )}
        {item.farewell && (
          <div className="w95-notepad">
            <div className="w95-title sm plain"><span>📝 2024.txt - Notepad</span></div>
            <div className="w95-notepad-body"><Verse text={item.farewell} /></div>
          </div>
        )}
        <fieldset className="w95-group">
          <legend>Learned</legend>
          <div className="w95-checks">{item.learned.map((s) => <label key={s}><span className="w95-check">✓</span>{s}</label>)}</div>
        </fieldset>
      </div>
      <div className="w95-status">{item.stack.map((s) => <span key={s}>{s}</span>)}</div>
    </div>
  );
}

// Text streams in token by token, like model output.
function useTokenStream(text, start) {
  const still = useReducedMotion();
  const tokens = text.split(/(\s+)/);
  const [n, setN] = useState(still ? tokens.length : 0);
  useEffect(() => {
    if (!start || still) return;
    const t = setInterval(() => setN((v) => (v >= tokens.length ? v : v + 2)), 28);
    return () => clearInterval(t);
  }, [start, still, tokens.length]);
  return [tokens.slice(0, n).join(''), n >= tokens.length];
}

function Neural({ item, state }) {
  const [started, setStarted] = useState(false);
  useEffect(() => { if (state !== 'queued') setStarted(true); }, [state]);
  const full = item.story || item.shipped.join('\n');
  const [out, done] = useTokenStream(full, started);
  const stanzas = out.split(/\n\s*\n/);

  return (
    <div className="win neural">
      <div className="neural-head">
        <span className="neural-model"><span className="pulse" /> {item.org.toLowerCase().replace(/\s/g, '-')}/level-{item.level}</span>
        <span className="mono muted">{done ? 'done' : 'streaming…'} · temp 0.2</span>
      </div>
      <div className="neural-body">
        {item.eraNote && (
          <div className="neural-sys mono"><span>system ›</span> {item.eraNote}</div>
        )}
        <div className="neural-prompt mono"><span className="muted">user ›</span> tell me about your time at {item.org}, {item.period}</div>
        <div className="neural-out">
          {item.logo && <img src={item.logo} alt="" className="logo" />}
          <div className="neural-text">
            <div className="neural-org">
              <Org item={item} />
              {item.parent && (
                <span className="o-loc"> · by <a href={item.parent.url} target="_blank" rel="noreferrer">{item.parent.name}</a></span>
              )}
              <span className="o-loc"> · {item.title}</span>
            </div>
            <ChapterHead item={item} />
            <div className="neural-story">
              {stanzas.map((st, i) => (
                <p key={i}>
                  {st.split('\n').map((l, j, arr) => (
                    <React.Fragment key={j}>{l}{j < arr.length - 1 && <br />}</React.Fragment>
                  ))}
                  {i === stanzas.length - 1 && !done && <span className="caret" />}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className={`neural-extra ${done ? 'in' : ''}`}>
          {item.story && item.shipped && (
            <>
              <div className="mono muted">built</div>
              <ul className="neural-built">{item.shipped.map((s) => <li key={s}>{s}</li>)}</ul>
            </>
          )}
          {item.calls && (
            <div className="neural-calls">
              {item.calls.map(([fn, text], i) => (
                <div key={fn} className="tool-call" style={{ transitionDelay: `${i * 160}ms` }}>
                  <div className="tool-sig mono">
                    <i className="bi bi-lightning-charge-fill" /> <b>{fn}</b>()
                    <span className="tool-ok">✓ shipped</span>
                  </div>
                  <div className="tool-desc">{text}</div>
                </div>
              ))}
            </div>
          )}
          <div className="mono muted">embeddings · learned</div>
          <div className="neural-chips">{item.learned.map((s) => <span key={s}>{s}</span>)}</div>
          <div className="stack-chips">{item.stack.map((s) => <span key={s} className="tech">{s}</span>)}</div>
          {item.merge && <div className="merge mono"><i className="bi bi-sign-merge-left" /> merged: research-branch → main</div>}
          {item.farewell && (
            <div className="neural-farewell">
              <div className="mono muted">assistant › and then?</div>
              <Verse text={item.farewell} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 2025+: a lakehouse notebook. Story in a markdown cell, the medallion flow,
// then the work as a query result.
function Lakehouse({ item }) {
  return (
    <div className="win lake">
      <div className="lake-bar">
        <span className="lake-dots"><i /><i /><i /></span>
        <span className="lake-file mono">alyson / unified_zone.ipynb</span>
        <span className="lake-kernel mono"><span className="pulse" /> lakehouse · iceberg</span>
      </div>
      <div className="lake-body">
        <div className="lake-head">
          {item.logo && <img src={item.logo} alt="" className="logo" />}
          <div>
            <h3>{item.title}</h3>
            <div><Org item={item} /> · {item.period}</div>
          </div>
          <div className="lake-logos">
            {item.wordmark && <img src={item.wordmark} alt={`${item.org} logo`} />}
            {item.product?.mark && (
              <a href={item.product.url} target="_blank" rel="noreferrer" aria-label={`${item.product.name} website`}>
                <Lockup mark={item.product.mark} name={item.product.label} className="lockup-alyson" />
              </a>
            )}
          </div>
        </div>

        {item.eraNote && <div className="lake-banner"><i className="bi bi-info-circle" /> {item.eraNote}</div>}

        <div className="cell">
          <div className="cell-gutter mono">[md]</div>
          <div className="cell-body"><ChapterHead item={item} /><Verse text={item.story} /></div>
        </div>

        {item.flow && (
          <div className="cell">
            <div className="cell-gutter mono">[1]</div>
            <div className="cell-body">
              <div className="medallion" aria-label="Medallion architecture">
                {item.flow.map(([name, sub], i) => (
                  <React.Fragment key={name}>
                    <div className={`med-node med-${i}`}><b>{name}</b><span>{sub}</span></div>
                    {i < item.flow.length - 1 && (
                      <div className="med-pipe" aria-hidden="true"><i /><i /><i /><em className="mono">{i === 0 ? 'onboard' : i === 1 ? 'ELT' : 'serve'}</em></div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="cell">
          <div className="cell-gutter mono">[2]</div>
          <div className="cell-body">
            <pre className="cell-code mono">SELECT work FROM ameer.shipped WHERE company = '{item.org}';</pre>
            <table className="cell-result">
              <thead><tr><th>#</th><th>work</th></tr></thead>
              <tbody>{item.shipped.map((w, i) => <tr key={w}><td className="mono">{i + 1}</td><td>{w}</td></tr>)}</tbody>
            </table>
            <div className="cell-meta mono">{item.shipped.length} rows · 0.04s</div>
          </div>
        </div>

        {item.client && (
          <div className="lake-client">
            <div className="lake-client-head">
              <span className="mono muted">client</span>
              {item.client.wordmark ? (
                <a href={item.client.url} target="_blank" rel="noreferrer"><img src={item.client.wordmark} alt={`${item.client.name} logo`} /></a>
              ) : <b>{item.client.name}</b>}
              <span className="muted">{item.client.blurb}</span>
            </div>
            <ul>{item.client.work.map((w) => <li key={w}>{w}</li>)}</ul>
          </div>
        )}

        <div className="mono muted lake-label">learned</div>
        <div className="neural-chips">{item.learned.map((s) => <span key={s}>{s}</span>)}</div>
        <div className="stack-chips">{item.stack.map((s) => <span key={s} className="tech">{s}</span>)}</div>
      </div>
    </div>
  );
}

// Tavilo: an Electron-style desktop app window, in Tavilo's own colours.
function Tavilo({ item }) {
  return (
    <div className="win tav">
      <div className="tav-bar">
        <span className="lake-dots"><i /><i /><i /></span>
        <span className="tav-bar-t mono">Tavilo</span>
        <span className="tav-bar-r mono">electron · serverless</span>
      </div>
      <div className="tav-app">
        <div className="tav-side">
          <Lockup mark={item.logo} name="Tavilo" className="lockup-tavilo" />
          <ul aria-label="Integrations">
            {item.integrations.map(([icon, name]) => (
              <li key={name}><i className={`bi bi-${icon}`} /> {name} <span className="tav-dot" /></li>
            ))}
          </ul>
          <a className="tav-site mono" href={item.url} target="_blank" rel="noreferrer">tavilo.ai <i className="bi bi-arrow-up-right" /></a>
        </div>

        <div className="tav-main">
          <div className="tav-head">
            <div>
              <h3>{item.title}</h3>
              <div className="muted">An internal tool for <Org item={item} />, now a platform product</div>
            </div>
            <span className="tav-badge"><i className="bi bi-person-fill-check" /> {item.role}</span>
          </div>

          <ChapterHead item={item} />
          <Verse text={item.story} />

          <div className="tav-swap">
            <div className="tav-swap-h">
              <span className="tav-old">{item.swap.from}</span>
              <i className="bi bi-arrow-right" />
              <Lockup mark={item.logo} name="Tavilo" className="lockup-tavilo sm" />
            </div>
            {item.swap.rows.map(([a, b]) => (
              <div key={a} className="tav-swap-row">
                <span className="tav-x"><i className="bi bi-x-lg" /> {a}</span>
                <span className="tav-ok"><i className="bi bi-check-lg" /> {b}</span>
              </div>
            ))}
          </div>

          <div className="tav-arch" aria-label="Serverless architecture">
            {item.arch.map(([name, sub], i) => (
              <React.Fragment key={name}>
                <div className="tav-arch-n"><b>{name}</b><span>{sub}</span></div>
                {i < item.arch.length - 1 && <div className="med-pipe" aria-hidden="true"><i /><i /><i /></div>}
              </React.Fragment>
            ))}
          </div>

          <div className="tav-features">
            {item.features.map(([icon, name, text]) => (
              <div key={name} className="tav-card">
                <i className={`bi ${icon}`} />
                <b>{name}</b>
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div className="tav-platform">
            <i className="bi bi-rocket-takeoff" />
            <p>{item.platform}</p>
          </div>

          {item.stackGroups ? (
            <dl className="tav-stack">
              {item.stackGroups.map(([group, list]) => (
                <div key={group}>
                  <dt className="mono">{group}</dt>
                  <dd className="stack-chips">{list.map((s) => <span key={s} className="tech">{s}</span>)}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <div className="stack-chips">{item.stack.map((s) => <span key={s} className="tech">{s}</span>)}</div>
          )}
        </div>
      </div>
    </div>
  );
}

function Prompt({ item }) {
  return (
    <div className="win prompt">
      <div className="prompt-msg">
        <span className="prompt-avatar">AH</span>
        <div>
          <div className="prompt-who mono">{item.stage.toLowerCase()} <span className="pill warn"><span className="pulse" /> awaiting input</span></div>
          <h3>{item.title}</h3>
          <p>{item.summary}</p>
          <div className="stack-chips">{item.stack.map((s) => <span key={s} className="tech">{s}</span>)}</div>
        </div>
      </div>
      <a className="prompt-box" href="#contact">
        <span className="muted">Message Ameer about your next project…</span>
        <span className="prompt-send"><i className="bi bi-arrow-up" /></span>
      </a>
    </div>
  );
}

const UI = { bios: Bios, mac: Mac, dos: Dos, win95: Win95, neural: Neural, lakehouse: Lakehouse, tavilo: Tavilo, prompt: Prompt };

function Step({ item, state, innerRef }) {
  const View = UI[item.ui];
  const kind = item.kind === 'trigger' ? 'BOOT' : item.kind === 'branch' ? 'SIDE QUEST' : item.kind === 'next' ? 'NEXT' : item.kind === 'launch' ? 'SHIPPED' : `LEVEL ${item.level}`;
  return (
    <li ref={innerRef} id={`step-${item.id}`} className={`step step-${item.kind} is-${state}`} style={{ '--c': TRACKS[item.track].color }}>
      <div className="step-tag mono">
        <span className="step-dot" />
        {kind} <span className="muted">· {item.period}</span>
      </div>
      <View item={item} state={state} />
    </li>
  );
}

// The whole route at a glance: every stop, the year, and what it unlocked.
function RouteMap({ active }) {
  const stops = pipeline.filter((p) => p.gain);
  const idx = (id) => pipeline.findIndex((p) => p.id === id);
  const go = (id) => (e) => {
    e.preventDefault();
    document.getElementById(`step-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <nav className="route" aria-label="Career route">
      <div className="route-line" aria-hidden="true" />
      <ol>
        {stops.map((p) => {
          const i = idx(p.id);
          const year = (p.period.match(/\d{4}/) || ['Now'])[0];
          return (
            <li key={p.id} className={`route-stop ${i < active ? 'done' : i === active ? 'here' : ''} ${p.kind}`}
              style={{ '--c': TRACKS[p.track].color }}>
              <a href={`#step-${p.id}`} onClick={go(p.id)}>
                <span className="route-pin">{p.chapter?.num || (p.kind === 'branch' ? '+' : '·')}</span>
                <span className="route-year mono">{p.period === 'Present' ? 'Now' : year}</span>
                <span className="route-name">{p.short || p.org}</span>
                <span className="route-gain">{p.gain.map((g) => <em key={g}>{g}</em>)}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

// Between two stops: why I moved on, and what I carried into the next role.
const Bridge = ({ item, next, reached }) => (
  <li className={`bridge ${reached ? 'reached' : ''}`} style={{ '--c': TRACKS[next.track].color }} aria-hidden={false}>
    <span className="bridge-node" />
    <p className="bridge-text">{item.bridge.text}</p>
    {item.bridge.carry && (
      <div className="bridge-carry mono">
        <span className="muted">carried forward</span>
        <span className="bc-from">{item.bridge.carry.from}</span>
        <i className="bi bi-arrow-right" />
        <span className="bc-to">{item.bridge.carry.to}</span>
      </div>
    )}
  </li>
);

export default function Journey() {
  const [active, setRef] = useActiveIndex(pipeline.length);
  const listRef = useRef(null);
  // Fill the track line down to the active stop.
  useEffect(() => {
    const ol = listRef.current;
    const el = ol && ol.querySelector(`#step-${pipeline[active].id}`);
    if (el) ol.style.setProperty('--fill', `${el.offsetTop + 24}px`);
  }, [active]);
  return (
    <section className="section journey" id="journey">
      <div className="container">
        <div className="section-head">
          <span className="mono kicker">01 · career.exe</span>
          <h2>From a simple web app to enterprise AI &amp; data platforms.</h2>
          <p className="muted">
            Six chapters, each one adding new expertise on top of the last. Every role is rendered in
            its own era, from green phosphor to a lakehouse notebook. Scroll to play, or jump to a stop.
          </p>
        </div>
        <RouteMap active={active} />
        <div className="journey-grid">
          <aside className="journey-sticky"><Hud active={active} /></aside>
          <ol className="pipeline" ref={listRef}>
            {pipeline.map((item, i) => (
              <React.Fragment key={item.id}>
                <Step item={item} innerRef={setRef(i)} state={i < active ? 'done' : i === active ? 'active' : 'queued'} />
                {item.bridge && pipeline[i + 1] && <Bridge item={item} next={pipeline[i + 1]} reached={i < active} />}
              </React.Fragment>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
