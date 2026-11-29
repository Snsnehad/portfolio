import type { StationId } from './types';

/** Fixed objects around the universe. Copy only; facts come from profile/experience. */
export const stations: Record<StationId, { label: string; kicker: string; say: string }> = {
  about: { label: 'About', kicker: 'ABOUT · IN MY WORDS', say: "Hi, I'm Sneha. Click anything that glows." },
  experience: { label: 'Experience', kicker: 'EXPERIENCE · COMET TRAIL', say: 'The trail runs from ZA Charity Feed to Yenta.' },
  education: { label: 'Education', kicker: 'EDUCATION · MOON', say: 'Electrical engineering first. Then backend systems.' },
  resume: { label: 'Resume', kicker: 'RESUME · DATA CRYSTAL', say: 'The whole record, as a PDF.' },
  github: { label: 'GitHub', kicker: 'GITHUB · SATELLITE', say: 'GitHub satellite. The code lives here.' },
  linkedin: { label: 'LinkedIn', kicker: 'LINKEDIN · SATELLITE', say: 'LinkedIn satellite. The professional record.' },
  contact: { label: 'Contact', kicker: 'CONTACT · BEACON', say: "Beacon on. I'm taking freelance work." },
};
