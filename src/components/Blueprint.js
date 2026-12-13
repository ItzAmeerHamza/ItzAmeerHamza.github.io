import React from 'react';
import { useReducedMotion } from '../hooks';

// An engineering blueprint of the systems I build. It grows with each level,
// from a three-box web app to an enterprise AI & data platform.

const COL = [58, 162, 266, 370, 474];
const ROW = [50, 122, 194];

// kind: what the box counts as on the complexity meter.
const NODES = [
  // Level 1: a simple web app
  { id: 'browser', lvl: 1, x: COL[0], y: ROW[1], t: 'Browser', s: 'HTML · JS', kind: 'client', track: 'fullstack' },
  { id: 'app', lvl: 1, x: COL[1], y: ROW[1], t: 'Rails app', s: 'MVC · REST', kind: 'service', track: 'fullstack',
    by: { 3: { t: 'FastAPI', s: 'services', track: 'ai' }, 4: { t: 'CDP platform', s: 'alyson.ai', track: 'data' } } },
  { id: 'db', lvl: 1, x: COL[2], y: ROW[1], t: 'PostgreSQL', s: 'CRUD', kind: 'store', track: 'fullstack' },
  { id: 'rt', lvl: 1, x: COL[1], y: ROW[0], t: 'Realtime', s: 'chat · calls', kind: 'service', track: 'fullstack',
    by: { 4: { t: 'Tavilo app', s: 'Electron', track: 'ai' } } },
  // Level 2: a data platform
  { id: 'scrape', lvl: 2, x: COL[0], y: ROW[2], t: 'Scrapers', s: 'Python · shell', kind: 'pipeline', track: 'data',
    by: { 4: { t: '30+ connectors', s: 'SMS · email' } } },
  { id: 'etl', lvl: 2, x: COL[1], y: ROW[2], t: 'Airflow', s: 'ETL DAGs', kind: 'pipeline', track: 'data',
    by: { 4: { t: 'Landing zone', s: 'Kinesis · S3' } } },
  { id: 'dwh', lvl: 2, x: COL[2], y: ROW[2], t: 'BigQuery', s: 'warehouse', kind: 'store', track: 'data',
    by: { 4: { t: 'Unified zone', s: 'Glue · Iceberg' } } },
  { id: 'bi', lvl: 2, x: COL[3], y: ROW[2], t: 'Retool', s: 'dashboards', kind: 'client', track: 'data',
    by: { 4: { t: 'Analysts', s: 'Athena · BQ' } } },
  { id: 'iam', lvl: 2, x: COL[3], y: ROW[1], t: 'IAM', s: 'data access', kind: 'governance', track: 'data',
    by: { 4: { t: 'State machines', s: 'EventBridge' } } },
  // Level 3: AI automation
  { id: 'integ', lvl: 3, x: COL[0], y: ROW[0], t: 'Integrations', s: 'Google · MCP', kind: 'integration', track: 'ai',
    by: { 4: { s: 'GitHub · Jira' } } },
  { id: 'queue', lvl: 3, x: COL[2], y: ROW[0], t: 'Celery', s: 'task queue', kind: 'pipeline', track: 'ai',
    by: { 4: { t: 'API Gateway', s: 'Lambda' } } },
  { id: 'llm', lvl: 3, x: COL[3], y: ROW[0], t: 'LLMs', s: 'chat · semantics', kind: 'ai', track: 'ai',
    by: { 4: { t: 'AI assistant', s: 'productivity' } } },
  { id: 'trig', lvl: 3, x: COL[4], y: ROW[0], t: 'Bots', s: 'triggers · replies', kind: 'pipeline', track: 'ai' },
  // Level 4: enterprise AI & data
  { id: 'agents', lvl: 4, x: COL[4], y: ROW[1], t: 'n8n', s: 'automations', kind: 'pipeline', track: 'ai' },
  { id: 'rag', lvl: 3, x: COL[4], y: ROW[2], t: 'Embeddings', s: 'vector store', kind: 'store', track: 'ai',
    by: { 4: { t: 'RAG', s: 'pgvector' } } },
];

const EDGES = [
  ['browser', 'app', 1], ['app', 'db', 1], ['browser', 'rt', 1], ['rt', 'app', 1],
  ['scrape', 'etl', 2], ['etl', 'dwh', 2], ['dwh', 'bi', 2], ['db', 'etl', 2], ['iam', 'dwh', 2],
  ['integ', 'app', 3], ['app', 'queue', 3], ['queue', 'llm', 3], ['trig', 'llm', 3],
  ['llm', 'agents', 4], ['agents', 'rag', 4], ['dwh', 'rag', 3, 'under'], ['llm', 'rag', 3, 'under-r'], ['agents', 'iam', 4],
];

const CAPTION = {
  1: 'A simple web app: a browser, an MVC monolith and one database.',
  2: 'A data platform: scrapers, orchestrated ETL, a warehouse, dashboards and access control, in the cloud.',
  3: 'AI automation: chat apps, bots, LLM integrations, vector embeddings, Google and MCP integrations, OWASP-certified, on AWS with CI/CD.',
  4: 'Enterprise data platform: 30+ connectors, a medallion lakehouse with Iceberg tables, event-driven pipelines, state machines, n8n automations, and Tavilo: an AI-native Electron app on serverless AWS. SOC 2 compliant.',
};

const STAGE = { 1: 'WEB APP', 2: 'DATA PLATFORM', 3: 'AI AUTOMATION', 4: 'ENTERPRISE DATA' };
const BW = 92;
const BH = 34;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

// Right-angled wire between two boxes, like a drafted schematic.
function wire(a, b, route) {
  if (route === 'under-r') {
    const y = a.y + BH / 2 + 19;
    return `M${a.x} ${a.y + BH / 2} V${y} H527 V${b.y} H${b.x + BW / 2}`;
  }
  if (route === 'under') {
    const y = Math.max(a.y, b.y) + BH / 2 + 6;
    return `M${a.x} ${a.y + BH / 2} V${y} H${b.x} V${b.y + BH / 2}`;
  }
  const dx = b.x - a.x, dy = b.y - a.y;
  if (Math.abs(dy) < 1) {
    const s = Math.sign(dx);
    return `M${a.x + (s * BW) / 2} ${a.y} H${b.x - (s * BW) / 2}`;
  }
  if (Math.abs(dx) < 1) {
    const s = Math.sign(dy);
    return `M${a.x} ${a.y + (s * BH) / 2} V${b.y - (s * BH) / 2}`;
  }
  const mx = a.x + dx / 2;
  return `M${a.x + (Math.sign(dx) * BW) / 2} ${a.y} H${mx} V${b.y} H${b.x - (Math.sign(dx) * BW) / 2}`;
}

export default function Blueprint({ level = 1, compact = false }) {
  const still = useReducedMotion();
  const nodes = NODES.filter((n) => n.lvl <= level).map((n) => ({ ...n, ...((n.by && n.by[level]) || (n.by && level > 3 && n.by[3]) || {}) }));
  const visible = new Set(nodes.map((n) => n.id));
  const edges = EDGES.filter(([a, b, l]) => l <= level && visible.has(a) && visible.has(b));
  const count = (k) => nodes.filter((n) => n.kind === k).length;
  const complexity = Math.round(((nodes.length + edges.length) / (NODES.length + EDGES.length)) * 100);

  return (
    <figure className={`blueprint bp-lvl-${level} ${compact ? 'bp-compact' : ''}`} aria-label={`System blueprint, level ${level}: ${CAPTION[level]}`}>
      <div className="bp-head">
        <span>system.blueprint</span>
        <span className="bp-stage">{STAGE[level]}</span>
        <span className="bp-meter" title="System complexity">
          <i><b style={{ width: `${complexity}%` }} /></i> {complexity}%
        </span>
      </div>
      <svg viewBox="0 0 532 262" className="bp-svg" role="presentation">
        <defs>
          <pattern id="bp-grid" width="13" height="13" patternUnits="userSpaceOnUse">
            <path d="M13 0H0V13" fill="none" className="bp-grid-line" />
          </pattern>
        </defs>
        <rect width="532" height="262" fill="url(#bp-grid)" />

        {/* cloud boundary from level 2 */}
        <g className={`bp-zone ${level >= 2 ? 'on' : ''}`}>
          <rect x="6" y="170" width={level >= 3 ? 520 : 418} height="52" rx="6" />
          <text x="12" y="232">CLOUD · GCP · AWS · K8S</text>
        </g>
        {/* enterprise band from level 4 */}
        <g className={`bp-band ${level >= 4 ? 'on' : ''}`}>
          <rect x="6" y="236" width="520" height="20" rx="3" />
          <text x="266" y="250">SOC 2 COMPLIANCE · CI/CD · ACCESS CONTROL</text>
        </g>

        {edges.map(([a, b, , route]) => {
          const d = wire(byId[a], byId[b], route);
          return (
            <g key={`${a}-${b}`} className="bp-edge">
              <path d={d} />
              {!still && (
                <circle r="2.6" className="bp-packet">
                  <animateMotion dur={`${2 + ((a.length + b.length) % 3) * 0.6}s`} repeatCount="indefinite" path={d} />
                </circle>
              )}
            </g>
          );
        })}

        {nodes.map((n) => (
          <g key={n.id} transform={`translate(${n.x - BW / 2} ${n.y - BH / 2})`}>
            <g className={`bp-node t-${n.track}`}>
              <rect width={BW} height={BH} rx="3" />
              <text x={BW / 2} y="14" className="bp-t">{n.t}</text>
              <text x={BW / 2} y="27" className="bp-s">{n.s}</text>
            </g>
          </g>
        ))}

        {/* drafting title block */}
        {!compact && (
          <g className="bp-title" transform="translate(408 4)">
            <rect width="118" height="22" />
            <text x="6" y="9">DRAWN: A. HAMZA</text>
            <text x="6" y="18">REV {level} · SCALE 1:{['', '1', '10', '100', '1000'][level]}</text>
          </g>
        )}
      </svg>
      <figcaption className="bp-foot">
        <span className="bp-caption">{CAPTION[level]}</span>
        <span className="bp-counts mono">
          {plural(nodes.length, 'component')} · {plural(count('store'), 'data store')} · {plural(count('pipeline'), 'pipeline')} · {count('ai')} AI
        </span>
      </figcaption>
    </figure>
  );
}
