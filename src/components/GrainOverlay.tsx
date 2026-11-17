'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GrainOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const generateNoise = () => {
      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) return;
      const idata = ctx.createImageData(w, h);
      const buffer32 = new Uint32Array(idata.data.buffer);
      const len = buffer32.length;
      for (let i = 0; i < len; i++) {
        if (Math.random() < 0.12) {
          const gray = Math.floor(Math.random() * 255);
          buffer32[i] = (40 << 24) | (gray << 16) | (gray << 8) | gray;
        }
      }
      ctx.putImageData(idata, 0, 0);
    };

    generateNoise();

    let frameCount = 0;
    let animId: number;
    const loopGrain = () => {
      frameCount++;
      if (frameCount % 6 === 0) {
        generateNoise();
      }
      animId = requestAnimationFrame(loopGrain);
    };
    animId = requestAnimationFrame(loopGrain);

    gsap.to(canvas, {
      opacity: 0.18,
      duration: 2.2,
      ease: 'power2.out',
    });

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <canvas id="grain-canvas" ref={canvasRef} />
      <div className="film-grain" />
    </>
  );
}

