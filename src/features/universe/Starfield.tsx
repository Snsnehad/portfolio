import { useEffect, useRef } from 'react';

/** Drawn once per resize onto a canvas; a handful of DOM stars twinkle via CSS. */
function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const TWINKLES = (() => {
  const r = rng(29);
  return Array.from({ length: 16 }, (_, i) => ({
    left: `${(r() * 100).toFixed(2)}%`,
    top: `${(r() * 100).toFixed(2)}%`,
    delay: `${(i * 0.55).toFixed(2)}s`,
    size: r() > 0.6 ? 2 : 1.5,
  }));
})();

export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let t = 0;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const r = rng(7);
      const count = Math.round((w * h) / 9000);
      for (let i = 0; i < count; i++) {
        const x = r() * w;
        const y = r() * h;
        const size = r() * 1.1 + 0.3;
        const a = r() * 0.55 + 0.12;
        ctx.fillStyle = i % 9 === 0 ? `rgba(242, 199, 126,${a})` : `rgba(238, 231, 219,${a})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const onResize = () => {
      window.clearTimeout(t);
      t = window.setTimeout(draw, 150);
    };
    draw();
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div className="starfield" aria-hidden="true">
      <canvas ref={ref} />
      {TWINKLES.map((s, i) => (
        <span key={i} className="twinkle" style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay }} />
      ))}
    </div>
  );
}
