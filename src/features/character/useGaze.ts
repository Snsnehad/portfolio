import { useEffect, type RefObject } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

/**
 * Moves the avatar's irises toward the pointer by setting --gx / --gxr / --gy on the svg.
 * Works for any crop: the eye position is measured from the rendered eye itself.
 * One pointermove listener, at most one style write per animation frame.
 */
export function useGaze(svgRef: RefObject<SVGSVGElement | null>, max = 2.6) {
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || reduced) return;
    let frame = 0;
    let px = 0;
    let py = 0;
    const apply = () => {
      frame = 0;
      const eye = svg.querySelector('.avatar-eye');
      if (!eye) return;
      const b = eye.getBoundingClientRect();
      const dx = px - (b.left + b.width);
      const dy = py - (b.top + b.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 300) * max; // in viewBox units
      const gx = (dx / d) * k;
      svg.style.setProperty('--gx', `${gx.toFixed(2)}px`);
      svg.style.setProperty('--gxr', `${(-gx).toFixed(2)}px`);
      svg.style.setProperty('--gy', `${((dy / d) * k * 0.7).toFixed(2)}px`);
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [svgRef, reduced, max]);
}
