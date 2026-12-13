import React from 'react';
import { profile } from '../data/journey';
import { useReveal } from '../hooks';

// The "learned engineer" pitch, written as a UNIX manual page.
// Principles are the lessons from each chapter, in my own words.
const PRINCIPLES = [
  ['--never-lose-hope', 'Never lose hope in debugging. Every bug has a bottom, like every rabbit hole.'],
  ['--clean-code', 'Clean code is more important than writing long essays of code.'],
  ['--convention', 'Convention over configuration.'],
  ['--prove-it', 'Prove your code with test cases and mathematical expressions.'],
  ['--logic', 'Syntax is cheap, logic is precious.'],
  ['--data-first', 'Access control is important not only for features, but also for data.'],
];

const EVOLUTION = [
  ['2021', 'fullstack', 'Web apps', 'MVC, REST APIs, CRUD, real-time messaging, browser-to-browser calls'],
  ['2023', 'data', 'Data platforms', 'Scrapers, ETL, Airflow, BigQuery warehouses, dashboards, data access'],
  ['2025', 'ai', 'AI automation', 'Chat apps, bots, LLM integrations, vector embeddings, MCP, on AWS with CI/CD'],
  ['NOW', 'data', 'Enterprise data platforms', 'A CDP with 30+ connectors, a medallion lakehouse, Iceberg tables, event-driven pipelines, SOC 2'],
];

export default function Manual() {
  const [ref, visible] = useReveal();
  return (
    <section className="section manual-section" id="about">
      <div className="container">
        <div className="section-head">
          <span className="mono kicker">00 · $ man ameer</span>
          <h2>A learned engineer, built the hard way.</h2>
          <p className="muted">
            I learned to build software before AI could write it for me. That is why I understand the
            systems I build today, from the first HTTP request to the last row in the warehouse.
          </p>
        </div>

        <div className="manual-grid">
          <article ref={ref} className={`manpage ${visible ? 'is-visible' : ''}`}>
            <header className="man-top"><span>AMEER(1)</span><span>Engineers' Manual</span><span>AMEER(1)</span></header>

            <h4>NAME</h4>
            <p className="man-ind"><b>{profile.handle}</b> — {profile.title.toLowerCase()}</p>

            <h4>SYNOPSIS</h4>
            <p className="man-ind mono-blk">
              <b>ameer</b> [--web-app] [--data-platform] [--ai-automation] <u>problem</u>
            </p>

            <h4>DESCRIPTION</h4>
            <p className="man-ind">
              Takes a <u>problem</u> and returns a working system. Started in {new Date(profile.careerStart).getFullYear()} building
              full-stack web apps the old way, through long Stack Overflow threads and GitHub issues. Grew into data
              engineering, then AI-native development and automation, and now enterprise data platforms. Each stage was learned from the ground up, not copied.
            </p>

            <h4>OPTIONS</h4>
            <dl className="man-ind man-opts">
              {PRINCIPLES.map(([flag, text]) => (
                <div key={flag}><dt>{flag}</dt><dd>{text}</dd></div>
              ))}
            </dl>

            <h4>EXIT STATUS</h4>
            <p className="man-ind"><b>0</b> when the problem is solved. Never gives up before that.</p>

            <h4>SEE ALSO</h4>
            <p className="man-ind"><a href="#journey">journey(5)</a>, <a href="#skills">skills(7)</a>, <a href="#projects">projects(8)</a></p>
          </article>

          <div className="evolution">
            <div className="evo-label mono">{"// the systems I build grew with me"}</div>
            <ol className="evo-list">
              {EVOLUTION.map(([year, track, name, what], i) => (
                <li key={name} style={{ '--tc': `var(--c-${track})` }}>
                  <span className="evo-year mono">{year}</span>
                  <div>
                    <div className="evo-name">{name}</div>
                    <div className="evo-what">{what}</div>
                  </div>
                  <div className="evo-bar" aria-hidden="true"><b style={{ width: `${[22, 55, 78, 100][i]}%` }} /></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
