import { useEffect, useId, useRef } from 'react';
import { useGaze } from './useGaze';
import './avatar.css';

/**
 * Sneha's avatar: hand-built SVG stand-in (v2). Groups mirror the layers in CHARACTER_BRIEF.md
 * so final illustrated art can replace them one to one. All motion is CSS (avatar.css).
 *
 * The sphere she holds sits at (200, 395) in the 400×600 viewBox; the home page centres
 * the orbit system on that point.
 */
type Crop = 'full' | 'bust' | 'face';
const VIEWBOX: Record<Crop, string> = { full: '0 0 400 600', bust: '108 44 188 282', face: '142 92 120 120' };

const MOTES = [
  { x: 120, y: 330, r: 1.6, d: 0 }, { x: 290, y: 300, r: 1.2, d: 1.4 }, { x: 160, y: 460, r: 1.4, d: 2.6 },
  { x: 250, y: 470, r: 1.8, d: 0.8 }, { x: 330, y: 400, r: 1.2, d: 3.4 }, { x: 74, y: 420, r: 1.4, d: 2 },
  { x: 214, y: 350, r: 1, d: 4.2 }, { x: 186, y: 440, r: 1.2, d: 1.1 },
];

/** Drawn as the viewer's-right eye (lash flick on the +x, outer side); the left eye is mirrored. */
function Eye({ uid, irisId, flip }: { uid: string; irisId: string; flip?: boolean }) {
  const clip = `eyeclip-${uid}`;
  return (
    <g className={`avatar-eye ${flip ? 'avatar-eye--r' : ''}`}>
      <defs>
        <clipPath id={clip}>
          <path d="M-17 1 C-12 -10 10 -13 17 -4 C12 9 -8 12 -17 1 Z" />
        </clipPath>
      </defs>
      <path d="M-17 1 C-12 -10 10 -13 17 -4 C12 9 -8 12 -17 1 Z" fill="#F1F2FF" />
      <path d="M-17 1 C-12 -10 10 -13 17 -4 C10 -6 -8 -6 -17 1 Z" fill="#C9C8EE" opacity=".6" />
      <g clipPath={`url(#${clip})`}>
        <g className="avatar-iris">
          <ellipse cx="1" cy="-0.5" rx="8.6" ry="10" fill={`url(#${irisId})`} />
          <ellipse cx="1" cy="-0.5" rx="5.6" ry="6.6" fill="none" stroke="#E2D8FF" strokeOpacity=".45" strokeWidth=".8" />
          <ellipse cx="1" cy="0" rx="3.2" ry="4.2" fill="#120c33" />
          <circle cx="4.6" cy="-5" r="2.6" fill="#fff" />
          <circle cx="-3" cy="3.6" r="1.2" fill="#fff" opacity=".85" />
          <path d="M-5 6 C-1 8.5 4 8.5 7 6" stroke="#CDBBFF" strokeOpacity=".7" strokeWidth="1.2" fill="none" />
        </g>
      </g>
      <path d="M-19 0 C-13 -13 11 -16 19 -5 L23 -9 C14 -20 -13 -19 -20 -3 Z" fill="#0b0d1c" />
      <path d="M19 -5 L25 -10 L21 -3 Z" fill="#0b0d1c" />
      <path d="M8 9 C11 8 13 7 15 5" stroke="#4a3d6a" strokeWidth="1.1" strokeLinecap="round" fill="none" />
    </g>
  );
}

export function Avatar({ className, crop = 'full', reactKey }: { className?: string; crop?: Crop; reactKey?: string | null }) {
  const ref = useRef<SVGSVGElement>(null);
  useGaze(ref);

  // A short reaction (the sphere flares) whenever reactKey changes.
  useEffect(() => {
    const svg = ref.current;
    if (!svg || reactKey === undefined) return;
    svg.classList.remove('is-reacting');
    void svg.getBoundingClientRect();
    svg.classList.add('is-reacting');
    const t = window.setTimeout(() => svg.classList.remove('is-reacting'), 700);
    return () => window.clearTimeout(t);
  }, [reactKey]);
  const uid = useId().replace(/:/g, '');
  const u = (n: string) => `${n}-${uid}`;
  const hair = `url(#${u('hair')})`;

  return (
    <svg
      ref={ref}
      className={`avatar ${className ?? ''}`}
      viewBox={VIEWBOX[crop]}
      role="img"
      aria-label="Sneha's illustrated avatar: long navy hair fading to electric-blue tips, violet eyes, a high-collared charcoal coat, holding a glowing sphere"
    >
      <defs>
        <linearGradient id={u('hair')} x1="0" y1="46" x2="0" y2="600" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#232a66" />
          <stop offset=".3" stopColor="#161c47" />
          <stop offset=".62" stopColor="#1c2563" />
          <stop offset=".8" stopColor="#2e44a8" />
          <stop offset=".96" stopColor="#3DD9FF" />
        </linearGradient>
        <linearGradient id={u('tip')} x1="0" y1="380" x2="0" y2="600" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3DD9FF" stopOpacity="0" />
          <stop offset="1" stopColor="#B4F2FF" stopOpacity=".95" />
        </linearGradient>
        <linearGradient id={u('coat')} x1="0" y1="330" x2="0" y2="600" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#20253f" />
          <stop offset="1" stopColor="#0b0d1b" />
        </linearGradient>
        <linearGradient id={u('sleeve')} x1="0" y1="410" x2="0" y2="540" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#262b48" />
          <stop offset="1" stopColor="#12152a" />
        </linearGradient>
        <linearGradient id={u('skin')} x1="0" y1="76" x2="0" y2="258" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F8EDF0" />
          <stop offset="1" stopColor="#EED7DE" />
        </linearGradient>
        <linearGradient id={`iris-${uid}`} x1="0" y1="-10" x2="0" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2a1c80" />
          <stop offset=".55" stopColor="#7457f0" />
          <stop offset="1" stopColor="#C9B6FF" />
        </linearGradient>
        <radialGradient id={u('orb')} cx=".38" cy=".36" r=".7">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".3" stopColor="#B9F5FF" />
          <stop offset=".62" stopColor="#3DD9FF" />
          <stop offset="1" stopColor="#6B4CFF" />
        </radialGradient>
        <radialGradient id={u('glow')}>
          <stop offset="0" stopColor="#3DD9FF" stopOpacity=".55" />
          <stop offset=".5" stopColor="#6B4CFF" stopOpacity=".18" />
          <stop offset="1" stopColor="#6B4CFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={u('under')} cx=".5" cy=".7" r=".6">
          <stop offset="0" stopColor="#3DD9FF" stopOpacity=".32" />
          <stop offset="1" stopColor="#3DD9FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className="avatar-float">
        {/* back hair */}
        <g className="avatar-hair-back">
          <path
            d="M202 48 C130 46 92 110 96 200 C98 290 76 390 40 500 L30 548 L56 520 L50 566 L80 528 L84 572 L108 520 C124 480 140 440 146 400 L150 250 L254 250 L258 400 C264 440 280 480 296 520 L320 572 L324 528 L354 566 L348 520 L374 548 L364 500 C328 390 306 290 308 200 C312 110 274 50 202 48 Z"
            fill={hair}
          />
          <path d="M120 160 C112 260 100 360 70 480 M136 210 C130 300 120 400 96 500 M284 160 C292 260 304 360 334 480 M268 210 C274 300 284 400 308 500" stroke="#4660d0" strokeOpacity=".32" strokeWidth="1.2" fill="none" />
          <path d="M300 170 C306 260 320 380 360 500" stroke="#3DD9FF" strokeOpacity=".45" strokeWidth="1.2" fill="none" />
        </g>

        {/* neck */}
        <path d="M186 234 L184 300 C194 310 210 310 220 300 L218 234 Z" fill="#E6CAD3" />
        <path d="M186 236 C196 256 208 256 218 236 L218 264 C208 274 196 274 186 264 Z" fill="#C9A3B2" opacity=".6" />

        {/* coat */}
        <g className="avatar-body">
          <path d="M40 600 C50 470 104 380 178 342 L226 342 C300 380 354 470 364 600 Z" fill={`url(#${u('coat')})`} />
          <path d="M120 402 C140 382 160 368 178 360 M284 402 C264 382 244 368 226 360" stroke="#3a4066" strokeWidth="1.2" fill="none" />
          <path d="M150 520 C156 560 158 580 160 600 M254 520 C248 560 246 580 244 600 M202 380 L202 600" stroke="#2c3152" strokeWidth="1.2" fill="none" />
          <path className="avatar-circuit" d="M108 478 L138 458 L138 426 L160 410 M296 478 L266 460 L266 430 L244 414 M138 458 L116 458 M202 440 L202 600" stroke="#3DD9FF" strokeWidth="1.1" fill="none" />
          <circle cx="160" cy="410" r="2.2" fill="#3DD9FF" opacity=".8" />
          <circle cx="244" cy="414" r="2.2" fill="#3DD9FF" opacity=".8" />
          <circle cx="116" cy="458" r="2" fill="#3DD9FF" opacity=".6" />
          {/* collar */}
          <path d="M190 300 L202 376 L214 300 Z" fill="#6B4CFF" opacity=".6" />
          <path d="M156 298 C170 288 182 286 190 288 L200 382 L166 404 C158 372 154 330 156 298 Z" fill="#1f2340" />
          <path d="M248 298 C234 288 222 286 214 288 L204 382 L238 404 C246 372 250 330 248 298 Z" fill="#1f2340" />
          <path d="M190 288 L200 382 M214 288 L204 382" stroke="#7FE3FF" strokeOpacity=".75" strokeWidth="1.1" />
          <path d="M156 298 C154 330 158 372 166 404 M248 298 C250 330 246 372 238 404" stroke="#6B4CFF" strokeOpacity=".8" strokeWidth="1" fill="none" />
          <path d="M166 316 L178 310 L184 362 M238 316 L226 310 L220 362" stroke="#3DD9FF" strokeOpacity=".35" strokeWidth="1" fill="none" />
        </g>

        {/* face */}
        <path d="M154 138 C152 186 170 228 194 252 C199 257 205 257 210 252 C234 228 252 186 250 138 C250 98 228 76 202 76 C176 76 154 98 154 138 Z" fill={`url(#${u('skin')})`} />
        <path d="M236 150 C246 190 236 222 214 248 C230 226 242 196 240 160 Z" fill="#DDBFC9" opacity=".55" />
        <path d="M154 138 C154 98 176 76 202 76 C228 76 250 98 250 138 C244 150 230 160 202 160 C174 160 160 150 154 138 Z" fill="#151a45" opacity=".82" />
        <path d="M156 150 C180 164 224 164 248 150 L248 166 C224 176 180 176 156 166 Z" fill="#C9A3B2" opacity=".45" />
        <ellipse cx="172" cy="212" rx="11" ry="4.5" fill="#FF6FAE" opacity=".18" />
        <ellipse cx="232" cy="212" rx="11" ry="4.5" fill="#FF6FAE" opacity=".18" />

        <g transform="translate(178 186) scale(-1.05 1.05)"><Eye uid={`${uid}l`} irisId={`iris-${uid}`} flip /></g>
        <g transform="translate(226 186) scale(1.05)"><Eye uid={`${uid}r`} irisId={`iris-${uid}`} /></g>

        <path d="M204 206 C203 211 201 214 199 215" stroke="#C9A3B2" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        <path d="M197 233 Q202.5 236.5 208 233" stroke="#A85E78" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M199 237.5 Q202.5 239 206 237.5" stroke="#E7B5C4" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity=".7" />

        {/* bangs */}
        <path
          d="M150 148 C144 98 170 62 204 62 C240 62 262 98 256 148 C252 136 246 124 238 116 L242 160 C234 138 226 126 218 120 L214 150 C208 132 204 124 198 118 L194 166 C188 140 182 128 176 122 L172 156 C166 140 160 132 156 128 L160 170 C154 160 152 154 150 148 Z"
          fill={hair}
        />
        <path d="M164 96 L172 90 L176 98 L184 86 L190 96 L198 84 L204 94 L212 84 L218 96 L226 88 L232 98 L240 94 C232 82 220 74 204 74 C188 74 172 82 164 96 Z" fill="#9db2ff" opacity=".38" />
        <path d="M190 70 C186 92 188 112 194 160 M216 70 C220 92 220 108 216 146 M176 82 C168 100 166 118 172 150" stroke="#0e1236" strokeOpacity=".55" strokeWidth="1" fill="none" />
        <path d="M168 160 C175 155 186 155 193 158 M211 158 C218 155 229 155 236 160" stroke="#2a2350" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity=".55" />

        {/* front locks */}
        <g className="avatar-lock-l">
          <path d="M156 130 C140 230 132 340 106 470 L96 560 L112 532 L114 590 L128 540 C140 480 148 440 152 400 C160 320 162 240 166 170 Z" fill={hair} />
          <path d="M150 200 C144 280 136 360 118 460" stroke="#4660d0" strokeOpacity=".4" strokeWidth="1" fill="none" />
          <path className="avatar-tip" d="M106 470 L96 560 L112 532 L114 590 L128 540 C140 480 148 440 152 400 C140 430 124 452 106 470 Z" fill={`url(#${u('tip')})`} />
        </g>
        <g className="avatar-lock-r">
          <path d="M248 130 C264 230 272 340 298 470 L308 560 L292 532 L290 590 L276 540 C264 480 256 440 252 400 C244 320 242 240 238 170 Z" fill={hair} />
          <path d="M254 200 C260 280 268 360 286 460" stroke="#4660d0" strokeOpacity=".4" strokeWidth="1" fill="none" />
          <path d="M262 180 C268 260 276 340 294 440" stroke="#3DD9FF" strokeOpacity=".4" strokeWidth="1" fill="none" />
          <path className="avatar-tip avatar-tip--late" d="M298 470 L308 560 L292 532 L290 590 L276 540 C264 480 256 440 252 400 C264 430 280 452 298 470 Z" fill={`url(#${u('tip')})`} />
        </g>

        {/* arms holding the sphere */}
        <g className="avatar-arms">
          <path d="M100 520 C120 470 150 440 176 414 L190 428 C168 452 140 486 126 532 Z" fill={`url(#${u('sleeve')})`} stroke="#6B4CFF" strokeOpacity=".35" strokeWidth="1" />
          <path d="M300 520 C280 470 250 440 224 414 L210 428 C232 452 260 486 274 532 Z" fill={`url(#${u('sleeve')})`} stroke="#6B4CFF" strokeOpacity=".35" strokeWidth="1" />
          <path d="M176 414 L190 428 L184 434 L170 420 Z M224 414 L210 428 L216 434 L230 420 Z" fill="#6B4CFF" opacity=".75" />
          <path d="M182 420 C190 411 200 409 206 413 C204 424 196 430 186 430 Z" fill="#EFD9E0" />
          <path d="M218 420 C210 411 200 409 194 413 C196 424 204 430 214 430 Z" fill="#E8CFD8" />
        </g>

        {/* light from the sphere */}
        <ellipse cx="200" cy="380" rx="110" ry="90" fill={`url(#${u('under')})`} style={{ mixBlendMode: 'screen' }} />
        <g className="avatar-orb">
          <circle cx="200" cy="395" r="70" fill={`url(#${u('glow')})`} />
          <circle cx="200" cy="395" r="14" fill={`url(#${u('orb')})`} />
          <circle cx="200" cy="395" r="20" fill="none" stroke="#B9F5FF" strokeOpacity=".35" strokeWidth=".8" />
        </g>

        {/* ear cuff */}
        <ellipse className="avatar-hud" cx="260" cy="172" rx="27" ry="7" transform="rotate(-14 260 172)" fill="none" stroke="#3DD9FF" strokeWidth="1.2" strokeDasharray="10 5" opacity=".85" />
        <circle cx="251" cy="178" r="2.6" fill="#FF6FAE" />

        {MOTES.map((m, i) => (
          <circle key={i} className="avatar-mote" cx={m.x} cy={m.y} r={m.r} fill={i % 3 === 0 ? '#FFC2DC' : '#B9F5FF'} style={{ animationDelay: `${m.d}s` }} />
        ))}
      </g>
    </svg>
  );
}
