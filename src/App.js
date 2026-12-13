import React from 'react';
import Boot from './components/Boot';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Manual from './components/Manual';
import Journey from './components/Journey';
import Attention from './components/Attention';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Boot />
      <div className="bg-grid" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Manual />
        <Journey />
        <Attention />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
