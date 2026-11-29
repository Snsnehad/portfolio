import { useEffect, useState } from 'react';

/** Scale factor that fits a fixed-size composition into the viewport. */
export function useFitScale(baseW: number, baseH: number | null, maxScale = 1.6) {
  const compute = () => {
    const kw = window.innerWidth / baseW;
    const kh = baseH ? window.innerHeight / baseH : Infinity;
    return Math.min(kw, kh, maxScale);
  };
  const [k, setK] = useState(compute);
  useEffect(() => {
    const onResize = () => setK(compute());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseW, baseH, maxScale]);
  return k;
}
