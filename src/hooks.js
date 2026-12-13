import { useEffect, useRef, useState } from 'react';

export function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

// Returns the index of the element that currently crosses the viewport's
// activation line (40% from the top).
export function useActiveIndex(count) {
  const refs = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.45;
      let idx = 0;
      refs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < line) idx = i;
      });
      setActive(idx);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [count]);

  const setRef = (i) => (el) => {
    refs.current[i] = el;
  };
  return [active, setRef];
}

// Adds `is-visible` once an element scrolls into view.
export function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}

// Estimated cups of coffee since the career started (2 per working day),
// ticking up while the page is open.
export function useCoffeeCount(since) {
  const calc = () => {
    const days = (Date.now() - new Date(since).getTime()) / 86400000;
    return Math.floor(days * (5 / 7) * 2);
  };
  const [n, setN] = useState(calc);
  useEffect(() => {
    const t = setInterval(() => setN((v) => v + 1), 10000); // one sip-cycle
    return () => clearInterval(t);
  }, []);
  return n;
}
