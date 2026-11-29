import type { StationId } from './types';

/** Fixed objects around the universe. Copy only; facts come from profile/experience. */
export const stations: Record<StationId, { label: string; kicker: string; say: string }> = {
  about: { label: 'About', kicker: 'ABOUT · NYRA SPEAKING', say: "Hi, I'm Nyra. I keep Sneha's index. Click anything that glows." },
  experience: { label: 'Experience', kicker: 'EXPERIENCE · COMET TRAIL', say: 'The trail runs from ZA Charity Feed to Yenta.' },
  education: { label: 'Education', kicker: 'EDUCATION · MOON', say: 'Electrical engineering first. Then backend systems.' },
  resume: { label: 'Resume', kicker: 'RESUME · DATA CRYSTAL', say: 'The whole record, as a PDF.' },
  github: { label: 'GitHub', kicker: 'GITHUB · SATELLITE', say: 'GitHub satellite. Its link is still on its way.' },
  linkedin: { label: 'LinkedIn', kicker: 'LINKEDIN · SATELLITE', say: 'LinkedIn satellite. Its link is still on its way.' },
  contact: { label: 'Contact', kicker: 'CONTACT · BEACON', say: 'Beacon on. Sneha reads these.' },
};
