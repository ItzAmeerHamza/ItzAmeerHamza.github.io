import React from 'react';
import { profile } from '../data/journey';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner mono">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="muted">exit 0 · hand-drawn pixels, dithered by hand, denoised by math ☕</span>
      </div>
    </footer>
  );
}
