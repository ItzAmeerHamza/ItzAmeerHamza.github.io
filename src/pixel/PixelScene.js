import React, { useEffect, useRef } from 'react';
import { createScene } from './engine';
import { useReducedMotion } from '../hooks';

export default function PixelScene({ level = 1, label = true }) {
  const ref = useRef(null);
  const engine = useRef(null);
  const still = useReducedMotion();

  useEffect(() => {
    engine.current = createScene(ref.current, { level, still, label });
    return () => engine.current.destroy();
    // the engine owns its own level after creation
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still, label]);

  useEffect(() => {
    if (engine.current) engine.current.setLevel(level);
  }, [level]);

  return (
    <canvas
      ref={ref}
      className="pixel-canvas"
      role="img"
      aria-label="Pixel-art animation of Ameer at his desk: typing, sipping coffee and stretching, with a cat asleep under the desk"
    />
  );
}
